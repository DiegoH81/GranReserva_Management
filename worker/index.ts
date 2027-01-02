import { Hono } from "hono";
import { logger } from "hono/logger";
import { notFound, errorHandler } from "./utils/middleware";

import { usersRouter } from "./controllers/users";
import { clientsRouter } from "./controllers/clients";
import { inventoryRouter } from "./controllers/inventory";
import { productsRouter } from "./controllers/product";
import { movementsRouter } from "./controllers/movements";
import { presetsRouter } from "./controllers/presets";
import { venuesRouter } from "./controllers/venues";
import { quotesRouter } from "./controllers/quotes";
import { paymentsRouter } from "./controllers/payments";

const app = new Hono<{ Bindings: Env }>();

app.use(logger());

const routes = app
    .get("/api/health", (c) => c.json({ ok: true }, 200))
    .route("/api/users", usersRouter)
    .route("/api/clients", clientsRouter)
    .route("/api/inventory", inventoryRouter)
    .route("/api/products", productsRouter)
    .route("/api/stock-movements", movementsRouter)
    .route("/api/presets", presetsRouter)
    .route("/api/venues", venuesRouter)
    .route("/api/quotes", quotesRouter)
    .route("/api/payments", paymentsRouter);

app.notFound(notFound);
app.onError(errorHandler);

export type AppType = typeof routes;
export default app;