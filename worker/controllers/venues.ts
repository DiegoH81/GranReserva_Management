import { Hono } from "hono";

import type { Venue } from "../../shared/schemas/Venue";

type VenueRow = {
    id: number;
    floorId: number;
    name: string;
    capacity: number;
    active: number;
};

export const venuesRouter = new Hono<{ Bindings: Env }>()
    .get("/", async (c) =>
    {
        const result = await c.env.DB.prepare(`
            SELECT id, floor_id AS floorId, name, capacity, active
            FROM venues
            WHERE active = 1
            ORDER BY floor_id, name
        `).all<VenueRow>();

        const venues: Venue[] = [];
        for (const row of result.results)
            venues.push({ ...row, active: row.active === 1, outline: [], fixtures: [] });

        return c.json(venues, 200);
    });