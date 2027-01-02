import { Hono } from "hono";
import { z } from "zod";

import { validateJson } from "../utils/validation";

import type { InventoryItem, StockMovement } from "../../shared/schemas/Inventory";

const movementSchema = z.object({
    itemId: z.number().int(),
    type: z.enum(["purchase", "consumption", "waste", "adjustment"]),
    quantity: z.number().refine((value) => value !== 0, "La cantidad no puede ser 0"),
    quoteId: z.number().int().optional(),
    notes: z.string().optional(),
    createdBy: z.number().int(),
});

const MOVEMENT_COLUMNS = `
    id, item_id AS itemId, type, quantity, date,
    quote_id AS quoteId, notes, created_at AS createdAt, created_by AS createdBy
`;

const ITEM_COLUMNS = `
    id, name, category, unit, unit_cost AS unitCost,
    min_stock AS minStock, current_stock AS currentStock, active
`;

type ItemRow = Omit<InventoryItem, "active"> & { active: number };

export const movementsRouter = new Hono<{ Bindings: Env }>()
    .get("/", async (c) =>
    {
        const itemId = c.req.query("itemId");

        if (!itemId)
        {
            const result = await c.env.DB.prepare(`SELECT ${MOVEMENT_COLUMNS} FROM stock_movements ORDER BY created_at DESC LIMIT 100`)
                .all<StockMovement>();
            return c.json(result.results, 200);
        }

        const result = await c.env.DB.prepare(`
            SELECT ${MOVEMENT_COLUMNS} FROM stock_movements
            WHERE item_id = ?
            ORDER BY created_at DESC
        `).bind(Number(itemId)).all<StockMovement>();

        return c.json(result.results, 200);
    })
    .post("/", validateJson(movementSchema), async (c) =>
    {
        const body = c.req.valid("json");
        const db = c.env.DB;

        const item = await db.prepare("SELECT current_stock AS currentStock FROM inventory_items WHERE id = ?")
            .bind(body.itemId)
            .first<{ currentStock: number }>();

        if (!item)
            return c.json({ error: "Ingrediente no encontrado" }, 404);

        if (item.currentStock + body.quantity < 0)
            return c.json({ error: "El stock no puede quedar negativo" }, 400);

        const now = new Date().toISOString();

        const results = await db.batch([
            db.prepare(`
                INSERT INTO stock_movements (item_id, type, quantity, date, quote_id, notes, created_by)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                RETURNING ${MOVEMENT_COLUMNS}
            `).bind(body.itemId, body.type, body.quantity, now,
                    body.quoteId ?? null, body.notes ?? null, body.createdBy),
            db.prepare(`
                UPDATE inventory_items SET current_stock = current_stock + ?
                WHERE id = ?
                RETURNING ${ITEM_COLUMNS}
            `).bind(body.quantity, body.itemId),
        ]);

        const movement = results[0].results[0] as StockMovement;
        const itemRow = results[1].results[0] as ItemRow;

        return c.json({ movement: movement, item: { ...itemRow, active: itemRow.active === 1 } }, 201);
    });