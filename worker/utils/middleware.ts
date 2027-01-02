import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";

export function notFound(c: Context)
{
    return c.json({ error: "Ruta no encontrada" }, 404);
}

export function errorHandler(err: Error, c: Context)
{
    if (err instanceof HTTPException)
        return c.json({ error: err.message }, err.status);

    if (err.message.includes("UNIQUE constraint failed"))
        return c.json({ error: "Ya existe un registro con ese valor" }, 409);

    if (err.message.includes("FOREIGN KEY constraint failed"))
        return c.json({ error: "El registro hace referencia a otro que no existe" }, 409);

    if (err.message.includes("CHECK constraint failed"))
        return c.json({ error: "Algún valor no es válido" }, 400);

    console.error(err);
    return c.json({ error: "Error interno del servidor" }, 500);
}