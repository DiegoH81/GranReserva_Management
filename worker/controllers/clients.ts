import { Hono } from "hono";
import { z } from "zod";

import { validateJson } from "../utils/validation";

import type { Client } from "../../shared/schemas/Client";

const clientSchema = z.object({
    name: z.string().min(1),
    phone: z.string().min(6),
    document: z.string().optional(),
    contactName: z.string().optional(),
    address: z.string().optional(),
});

const CLIENT_COLUMNS = `
    id, name, phone, document, contact_name AS contactName, address
`;

export const clientsRouter = new Hono<{ Bindings: Env }>()
    .get("/", async(c) => 
    {
        const result = await c.env.DB.prepare(`SELECT ${CLIENT_COLUMNS} FROM clients ORDER BY name`).all<Client>();
        return c.json(result.results, 200);
    })
    .get("/:id", async(c) =>
    {
        const id = Number(c.req.param("id"));
        const row = await c.env.DB.prepare(`SELECT ${CLIENT_COLUMNS} FROM clients WHERE id = ?`)
            .bind(id)
            .first<Client>();
        
        if (!row)
            return c.json({error: "Cliente no encontrado"}, 404);

        return c.json(row, 200);
    })
    .post("/", validateJson(clientSchema), async (c) => 
    {
        const body = c.req.valid("json");

        const row = await c.env.DB.prepare(`
            INSERT INTO clients (name, phone, document, contact_name, address)
            VALUES (?, ?, ?, ?, ?)
            RETURNING ${CLIENT_COLUMNS}
        `).bind(body.name, body.phone, body.document ?? null,
                body.contactName ?? null, body.address ?? null)
        .first<Client>();

        if (!row)
            return c.json({ error: "No se pudo crear el cliente" }, 500);

        return c.json(row, 201);
    })
    .put("/:id", validateJson(clientSchema), async (c) => 
    {
        const id = Number(c.req.param("id"));
        const body = c.req.valid("json");

        const row = await c.env.DB.prepare(`
            UPDATE clients
            SET name = ?, phone = ?, document = ?, contact_name = ?, address = ?
            WHERE id = ?
            RETURNING ${CLIENT_COLUMNS}
        `).bind(body.name, body.phone, body.document ?? null,
                body.contactName ?? null, body.address ?? null,
                id)
        .first<Client>();

        if (!row)
            return c.json({ error: "Cliente no encontrado" }, 404);

        return c.json(row, 200);
    });