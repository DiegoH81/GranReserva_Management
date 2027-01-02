import { Hono } from "hono";
import { z } from "zod";

import { validateJson } from "../utils/validation";

import type { Product, ProductItem } from "../../shared/schemas/Inventory";

const productSchema = z.object({
    name: z.string().min(1),
    kind: z.enum(["dish", "drink"]),
    course: z.enum(["cocktail", "beverage", "appetizer", "starter", "main", "dessert"]).optional(),
    price: z.number().min(0),
    recipe: z.array(z.object({
        itemId: z.number().int(),
        quantity: z.number().min(0),
    })),
});

const PRODUCT_COLUMNS = `
    id, name, kind, course, price, active
`;

type ProductRow = Omit<Product, "active"> & { active: number };

function toProduct(row: ProductRow): Product
{
    return { ...row, active: row.active === 1 };
}

export const productsRouter = new Hono<{ Bindings: Env }>()
    .get("/", async (c) =>
    {
        const result = await c.env.DB.prepare(`SELECT ${PRODUCT_COLUMNS} FROM products WHERE active = 1 ORDER BY name`)
            .all<ProductRow>();
        return c.json(result.results.map(toProduct), 200);
    })
    .get("/:id", async (c) =>
    {
        const id = Number(c.req.param("id"));

        const row = await c.env.DB.prepare(`SELECT ${PRODUCT_COLUMNS} FROM products WHERE id = ?`)
            .bind(id)
            .first<ProductRow>();

        if (!row)
            return c.json({ error: "Plato no encontrado" }, 404);

        const recipe = await c.env.DB.prepare(`
            SELECT product_id AS productId, item_id AS itemId, quantity
            FROM product_items WHERE product_id = ?
        `).bind(id).all<ProductItem>();

        return c.json({ ...toProduct(row), recipe: recipe.results }, 200);
    })
    .post("/", validateJson(productSchema), async (c) =>
    {
        const body = c.req.valid("json");
        const db = c.env.DB;

        const statements = [
            db.prepare(`
                INSERT INTO products (name, kind, course, price)
                VALUES (?, ?, ?, ?)
            `).bind(body.name, body.kind, body.course ?? null, body.price),
        ];

        for (const line of body.recipe)
        {
            statements.push(db.prepare(`
                INSERT INTO product_items (product_id, item_id, quantity)
                VALUES ((SELECT MAX(id) FROM products), ?, ?)
            `).bind(line.itemId, line.quantity));
        }

        statements.push(db.prepare(`SELECT ${PRODUCT_COLUMNS} FROM products WHERE id = (SELECT MAX(id) FROM products)`));

        const results = await db.batch<ProductRow>(statements);
        const row = results[results.length - 1].results[0];

        if (!row)
            return c.json({ error: "No se pudo crear el plato" }, 500);

        return c.json(toProduct(row), 201);
    })
    .put("/:id", validateJson(productSchema), async (c) =>
    {
        const id = Number(c.req.param("id"));
        const body = c.req.valid("json");
        const db = c.env.DB;

        const exists = await db.prepare("SELECT id FROM products WHERE id = ?").bind(id).first();
        if (!exists)
            return c.json({ error: "Plato no encontrado" }, 404);

        const statements = [
            db.prepare(`
                UPDATE products SET name = ?, kind = ?, course = ?, price = ?
                WHERE id = ?
            `).bind(body.name, body.kind, body.course ?? null, body.price, id),
            db.prepare("DELETE FROM product_items WHERE product_id = ?").bind(id),
        ];

        for (const line of body.recipe)
        {
            statements.push(db.prepare(`
                INSERT INTO product_items (product_id, item_id, quantity)
                VALUES (?, ?, ?)
            `).bind(id, line.itemId, line.quantity));
        }

        statements.push(db.prepare(`SELECT ${PRODUCT_COLUMNS} FROM products WHERE id = ?`).bind(id));

        const results = await db.batch<ProductRow>(statements);
        const row = results[results.length - 1].results[0];

        return c.json(toProduct(row), 200);
    })
    .post("/:id/deactivate", async (c) =>
    {
        const id = Number(c.req.param("id"));

        const row = await c.env.DB.prepare(`
            UPDATE products SET active = 0
            WHERE id = ?
            RETURNING ${PRODUCT_COLUMNS}
        `).bind(id)
        .first<ProductRow>();

        if (!row)
            return c.json({ error: "Plato no encontrado" }, 404);

        return c.json(toProduct(row), 200);
    });