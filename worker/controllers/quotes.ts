import { Hono } from "hono";
import { z } from "zod";

import { validateJson } from "../utils/validation";

import type { Quote, QuoteItem } from "../../shared/schemas/Quote";

const itemSchema = z.object({
    productId: z.number().int().nullable(),
    course: z.enum(["cocktail", "beverage", "appetizer", "starter", "main", "dessert"]).optional(),
    quantity: z.number().min(0),
    unitPrice: z.number().min(0).nullable(),
});

const quoteSchema = z.object({
    clientName: z.string().min(1),
    clientPhone: z.string().min(6),
    venueId: z.number().int(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Formato AAAA-MM-DD"),
    startTime: z.string().regex(/^\d{2}:\d{2}$/, "Formato HH:MM"),
    endTime: z.string().regex(/^\d{2}:\d{2}$/, "Formato HH:MM"),
    eventType: z.string().min(1),
    guestCount: z.number().int().min(1),
    pricePerPerson: z.number().min(0),
    status: z.enum(["draft", "confirmed"]),
    notes: z.string().optional(),
    items: z.array(itemSchema),
});

const QUOTE_COLUMNS = `
    q.id, q.venue_id AS venueId, q.layout_id AS layoutId, q.client_id AS clientId,
    q.date, q.start_time AS startTime, q.end_time AS endTime, q.event_type AS eventType,
    q.status, q.guest_count AS guestCount, q.price_per_person AS pricePerPerson,
    q.total, q.notes
`;

const ITEM_COLUMNS = `
    id, course, product_id AS productId, quantity, a_la_carte AS aLaCarte,
    unit_cost AS unitCost, unit_price AS unitPrice
`;

type QuoteListRow = Omit<Quote, "items"> & { clientName: string; venueName: string };
type ItemRow = Omit<QuoteItem, "aLaCarte"> & { aLaCarte: number };

export const quotesRouter = new Hono<{ Bindings: Env }>()
    .get("/", async (c) =>
    {
        const from = c.req.query("from");
        const to = c.req.query("to");
        const status = c.req.query("status");

        const conditions: string[] = [];
        const params: string[] = [];

        if (from)
        {
            conditions.push("q.date >= ?");
            params.push(from);
        }
        if (to)
        {
            conditions.push("q.date <= ?");
            params.push(to);
        }
        if (status)
        {
            conditions.push("q.status = ?");
            params.push(status);
        }

        const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

        const result = await c.env.DB.prepare(`
            SELECT ${QUOTE_COLUMNS}, c.name AS clientName, v.name AS venueName
            FROM quotes q
            JOIN clients c ON c.id = q.client_id
            JOIN venues v ON v.id = q.venue_id
            ${where}
            ORDER BY q.date, q.start_time
        `).bind(...params).all<QuoteListRow>();

        return c.json(result.results, 200);
    })
    .get("/:id", async (c) =>
    {
        const id = Number(c.req.param("id"));
        const db = c.env.DB;

        const results = await db.batch([
            db.prepare(`
                SELECT ${QUOTE_COLUMNS}, c.name AS clientName, c.phone AS clientPhone, v.name AS venueName
                FROM quotes q
                JOIN clients c ON c.id = q.client_id
                JOIN venues v ON v.id = q.venue_id
                WHERE q.id = ?
            `).bind(id),
            db.prepare(`SELECT ${ITEM_COLUMNS} FROM quote_items WHERE quote_id = ?`).bind(id),
        ]);

        const quote = results[0].results[0] as (QuoteListRow & { clientPhone: string }) | undefined;
        if (!quote)
            return c.json({ error: "Proforma no encontrada" }, 404);

        const items: QuoteItem[] = [];
        for (const row of results[1].results as ItemRow[])
            items.push({ ...row, aLaCarte: row.aLaCarte === 1 });

        return c.json({ ...quote, items: items }, 200);
    })
    .post("/", validateJson(quoteSchema), async (c) =>
    {
        const body = c.req.valid("json");
        const db = c.env.DB;

        let extrasTotal = 0;
        for (const item of body.items)
        {
            if (item.unitPrice !== null)
                extrasTotal += item.unitPrice * item.quantity;
        }
        const total = body.guestCount * body.pricePerPerson + extrasTotal;

        const statements = [
            db.prepare(`
                INSERT INTO clients (name, phone) VALUES (?, ?)
                ON CONFLICT (phone) DO NOTHING
            `).bind(body.clientName, body.clientPhone),
            db.prepare(`
                INSERT INTO quotes (venue_id, client_id, date, start_time, end_time, event_type,
                                    status, guest_count, price_per_person, total, notes)
                VALUES (?, (SELECT id FROM clients WHERE phone = ?), ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `).bind(body.venueId, body.clientPhone, body.date, body.startTime, body.endTime, body.eventType,
                    body.status, body.guestCount, body.pricePerPerson, total, body.notes ?? null),
        ];

        for (const item of body.items)
        {
            if (item.productId === null)
            {
                statements.push(db.prepare(`
                    INSERT INTO quote_items (quote_id, course, product_id, quantity, a_la_carte, unit_cost, unit_price)
                    VALUES ((SELECT MAX(id) FROM quotes), ?, NULL, ?, 1, NULL, NULL)
                `).bind(item.course ?? "main", item.quantity));
                continue;
            }

            statements.push(db.prepare(`
                INSERT INTO quote_items (quote_id, course, product_id, quantity, a_la_carte, unit_cost, unit_price)
                VALUES (
                    (SELECT MAX(id) FROM quotes),
                    COALESCE((SELECT course FROM products WHERE id = ?), 'main'),
                    ?, ?, 0,
                    (SELECT COALESCE(SUM(pi.quantity * i.unit_cost), 0)
                     FROM product_items pi JOIN inventory_items i ON i.id = pi.item_id
                     WHERE pi.product_id = ?),
                    ?
                )
            `).bind(item.productId, item.productId, item.quantity, item.productId, item.unitPrice));
        }

        statements.push(db.prepare(`
            SELECT ${QUOTE_COLUMNS} FROM quotes q WHERE q.id = (SELECT MAX(id) FROM quotes)
        `));

        const results = await db.batch<Omit<Quote, "items">>(statements);
        const quote = results[results.length - 1].results[0];

        if (!quote)
            return c.json({ error: "No se pudo crear la proforma" }, 500);

        return c.json(quote, 201);
    });