import { Hono } from "hono";
import { logger } from "hono/logger";
import { notFound, errorHandler } from "./utils/middleware";

const app = new Hono<{ Bindings: Env }>();

app.use(logger());

const routes = app
    .get("/api/health", (c) => c.json({ ok: true }, 200));

app.notFound(notFound);
app.onError(errorHandler);

export type AppType = typeof routes;
export default app;