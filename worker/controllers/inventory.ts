import { Hono } from "hono";
import { z } from "zod";

import { validateJson } from "../utils/validation";

import type { InventoryItem } from "../../shared/schemas/Inventory";

const updateSchema = z.object({
    name: z.string().min(1),
    category: z.enum(["food", "liquor", "beverage"]),
    unit: z.enum(["kg", "l", "bottle", "unit"]),
    unitCost: z.number().min(0),
    minStock: z.number().min(0),
});

const createSchema = updateSchema.extend({
    currentStock: z.number().min(0),
});

const INVENTORY_COLUMNS = `
    id, name, category, unit, unit_cost AS unitCost,
    min_stock AS minStock, current_stock AS currentStock,
    active
`;

type InventoryRow = Omit<InventoryItem, "active"> & { active: number };

function toItem(row: InventoryRow): InventoryItem
{
    return { ...row, active: row.active === 1 };
}

export const inventoryRouter = new Hono<{ Bindings: Env }>()
    .get("/", async (c) =>
    {
        const result = await c.env.DB.prepare(`SELECT ${INVENTORY_COLUMNS} FROM inventory_items WHERE active = 1 ORDER BY name`)
            .all<InventoryRow>();
        return c.json(result.results.map(toItem), 200);
    })
    .get("/:id", async (c) =>
    {
        const id = Number(c.req.param("id"));
        const row = await c.env.DB.prepare(`SELECT ${INVENTORY_COLUMNS} FROM inventory_items WHERE id = ?`)
            .bind(id)
            .first<InventoryRow>();

        if (!row)
            return c.json({ error: "Ingrediente no encontrado" }, 404);

        return c.json(toItem(row), 200);
    })
    .post("/", validateJson(createSchema), async (c) =>
    {
        const body = c.req.valid("json");

        const row = await c.env.DB.prepare(`
            INSERT INTO inventory_items (name, category, unit, unit_cost, min_stock, current_stock)
            VALUES (?, ?, ?, ?, ?, ?)
            RETURNING ${INVENTORY_COLUMNS}
        `).bind(body.name, body.category, body.unit,
                body.unitCost, body.minStock, body.currentStock)
        .first<InventoryRow>();

        if (!row)
            return c.json({ error: "No se pudo crear el ingrediente" }, 500);

        return c.json(toItem(row), 201);
    })
    .put("/:id", validateJson(updateSchema), async (c) =>
    {
        const id = Number(c.req.param("id"));
        const body = c.req.valid("json");

        const row = await c.env.DB.prepare(`
            UPDATE inventory_items
            SET name = ?, category = ?, unit = ?, unit_cost = ?, min_stock = ?
            WHERE id = ?
            RETURNING ${INVENTORY_COLUMNS}
        `).bind(body.name, body.category, body.unit,
                body.unitCost, body.minStock,
                id)
        .first<InventoryRow>();

        if (!row)
            return c.json({ error: "Ingrediente no encontrado" }, 404);

        return c.json(toItem(row), 200);
    })
    .post("/:id/deactivate", async (c) =>
    {
        const id = Number(c.req.param("id"));

        const row = await c.env.DB.prepare(`
            UPDATE inventory_items SET active = 0
            WHERE id = ?
            RETURNING ${INVENTORY_COLUMNS}
        `).bind(id)
        .first<InventoryRow>();

        if (!row)
            return c.json({ error: "Ingrediente no encontrado" }, 404);

        return c.json(toItem(row), 200);
    });