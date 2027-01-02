import { Hono } from "hono";

import type { Payment } from "../../shared/schemas/Quote";

const PAYMENT_COLUMNS = `
    id, quote_id AS quoteId, method, amount, date,
    created_at AS createdAt, created_by AS createdBy,
    voided_at AS voidedAt, voided_by AS voidedBy, void_reason AS voidReason
`;

export const paymentsRouter = new Hono<{ Bindings: Env }>()
    .get("/", async (c) =>
    {
        const quoteId = c.req.query("quoteId");

        if (!quoteId)
        {
            const result = await c.env.DB.prepare(`SELECT ${PAYMENT_COLUMNS} FROM payments ORDER BY date DESC LIMIT 100`)
                .all<Payment>();
            return c.json(result.results, 200);
        }

        const result = await c.env.DB.prepare(`
            SELECT ${PAYMENT_COLUMNS} FROM payments
            WHERE quote_id = ?
            ORDER BY date
        `).bind(Number(quoteId)).all<Payment>();

        return c.json(result.results, 200);
    })
    .get("/:id", async (c) =>
    {
        const id = Number(c.req.param("id"));

        const row = await c.env.DB.prepare(`SELECT ${PAYMENT_COLUMNS} FROM payments WHERE id = ?`)
            .bind(id)
            .first<Payment>();

        if (!row)
            return c.json({ error: "Pago no encontrado" }, 404);

        return c.json(row, 200);
    });