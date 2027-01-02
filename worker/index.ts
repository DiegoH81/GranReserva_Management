import { Hono } from "hono";
import { logger } from "hono/logger";
import { notFound, errorHandler } from "./utils/middleware";

import { usersRouter } from "./controllers/users";
import { clientsRouter } from "./controllers/clients";

const app = new Hono<{ Bindings: Env }>();

app.use(logger());

const routes = app
    .get("/api/health", (c) => c.json({ ok: true }, 200))
    .route("/api/users", usersRouter)
    .route("/api/clients", clientsRouter);

app.notFound(notFound);
app.onError(errorHandler);

export type AppType = typeof routes;
export default app;