import { Hono } from "hono";
import { z } from "zod";

import { validateJson } from "../utils/validation";

import type { User } from "../../shared/schemas/User";

const userSchema = z.object({
    firstName: z.string().min(1),
    lastName: z.string().optional(),
    username: z.string().min(1),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    role: z.enum(["user", "admin", "superAdmin"]),
});

const USER_COLUMNS = `
    id, first_name AS firstName, last_name AS lastName,
    username, email, phone, role, active
`;

type UserRow = Omit<User, "active"> & { active: number };

function toUser(row: UserRow): User
{
    return { ...row, active: row.active === 1 };
}

export const usersRouter = new Hono<{ Bindings: Env }>()
    .get("/", async(c) => 
    {
        const result = await c.env.DB.prepare(`SELECT ${USER_COLUMNS} FROM users ORDER BY first_name`).all<UserRow>();
        return c.json(result.results.map(toUser), 200);
    })
    .get("/:id", async(c) =>
    {
        const id = Number(c.req.param("id"));
        const row = await c.env.DB.prepare(`SELECT ${USER_COLUMNS} FROM users WHERE id = ?`)
            .bind(id)
            .first<UserRow>();
        
        if (!row)
            return c.json({error: "Usuario no encontrado"}, 404);

        return c.json(toUser(row), 200);
    })
    .post("/", validateJson(userSchema), async (c) => 
    {
        const body = c.req.valid("json");

        const row = await c.env.DB.prepare(`
            INSERT INTO users (first_name, last_name, username, email, phone, role)
            VALUES (?, ?, ?, ?, ?, ?)
            RETURNING ${USER_COLUMNS}
        `).bind(body.firstName, body.lastName ?? null, body.username,
                body.email ?? null, body.phone ?? null, body.role)
        .first<UserRow>();

        if (!row)
            return c.json({ error: "No se pudo crear el usuario" }, 500);

        return c.json(toUser(row), 201);
    })
    .put("/:id", validateJson(userSchema), async (c) => 
    {
        const id = Number(c.req.param("id"));
        const body = c.req.valid("json");

        const row = await c.env.DB.prepare(`
            UPDATE users
            SET first_name = ?, last_name = ?, username = ?, email = ?, phone = ?, role = ?
            WHERE id = ?
            RETURNING ${USER_COLUMNS}
        `).bind(body.firstName, body.lastName ?? null, body.username,
                body.email ?? null, body.phone ?? null, body.role,
                id)
        .first<UserRow>();

        if (!row)
            return c.json({ error: "Usuario no encontrado" }, 404);

        return c.json(toUser(row), 200);
    });