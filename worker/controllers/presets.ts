import { Hono } from "hono";
import { z } from "zod";

import { validateJson } from "../utils/validation";

import type { Preset } from "../../shared/schemas/Preset";

const presetSchema = z.object({
    name: z.string().min(1),
    pricePerPerson: z.number().min(0),
    productIds: z.array(z.number().int()),
});

const PRESET_COLUMNS = `
    id, name, price_per_person AS pricePerPerson, active
`;

type PresetRow = Omit<Preset, "active" | "productIds"> & { active: number };
type PresetProductRow = { presetId: number; productId: number };

function toPreset(row: PresetRow, productIds: number[]): Preset
{
    return { ...row, productIds: productIds, active: row.active === 1 };
}

export const presetsRouter = new Hono<{ Bindings: Env }>()
    .get("/", async (c) =>
    {
        const db = c.env.DB;

        const results = await db.batch([
            db.prepare(`SELECT ${PRESET_COLUMNS} FROM presets WHERE active = 1 ORDER BY name`),
            db.prepare("SELECT preset_id AS presetId, product_id AS productId FROM preset_products"),
        ]);

        const rows = results[0].results as PresetRow[];
        const links = results[1].results as PresetProductRow[];

        const presets: Preset[] = [];
        for (const row of rows)
        {
            const productIds: number[] = [];
            for (const link of links)
            {
                if (link.presetId === row.id)
                    productIds.push(link.productId);
            }
            presets.push(toPreset(row, productIds));
        }

        return c.json(presets, 200);
    })
    .post("/", validateJson(presetSchema), async (c) =>
    {
        const body = c.req.valid("json");
        const db = c.env.DB;

        const statements = [
            db.prepare("INSERT INTO presets (name, price_per_person) VALUES (?, ?)")
                .bind(body.name, body.pricePerPerson),
        ];

        for (const productId of body.productIds)
        {
            statements.push(db.prepare(`
                INSERT INTO preset_products (preset_id, product_id)
                VALUES ((SELECT MAX(id) FROM presets), ?)
            `).bind(productId));
        }

        statements.push(db.prepare(`SELECT ${PRESET_COLUMNS} FROM presets WHERE id = (SELECT MAX(id) FROM presets)`));

        const results = await db.batch<PresetRow>(statements);
        const row = results[results.length - 1].results[0];

        if (!row)
            return c.json({ error: "No se pudo crear el preset" }, 500);

        return c.json(toPreset(row, body.productIds), 201);
    })
    .put("/:id", validateJson(presetSchema), async (c) =>
    {
        const id = Number(c.req.param("id"));
        const body = c.req.valid("json");
        const db = c.env.DB;

        const exists = await db.prepare("SELECT id FROM presets WHERE id = ?").bind(id).first();
        if (!exists)
            return c.json({ error: "Preset no encontrado" }, 404);

        const statements = [
            db.prepare("UPDATE presets SET name = ?, price_per_person = ? WHERE id = ?")
                .bind(body.name, body.pricePerPerson, id),
            db.prepare("DELETE FROM preset_products WHERE preset_id = ?").bind(id),
        ];

        for (const productId of body.productIds)
        {
            statements.push(db.prepare("INSERT INTO preset_products (preset_id, product_id) VALUES (?, ?)")
                .bind(id, productId));
        }

        statements.push(db.prepare(`SELECT ${PRESET_COLUMNS} FROM presets WHERE id = ?`).bind(id));

        const results = await db.batch<PresetRow>(statements);
        const row = results[results.length - 1].results[0];

        return c.json(toPreset(row, body.productIds), 200);
    })
    .post("/:id/deactivate", async (c) =>
    {
        const id = Number(c.req.param("id"));

        const row = await c.env.DB.prepare(`
            UPDATE presets SET active = 0
            WHERE id = ?
            RETURNING ${PRESET_COLUMNS}
        `).bind(id)
        .first<PresetRow>();

        if (!row)
            return c.json({ error: "Preset no encontrado" }, 404);

        return c.json(toPreset(row, []), 200);
    });