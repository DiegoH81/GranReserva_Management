CREATE TABLE clients (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL UNIQUE,
    document TEXT,
    contact_name TEXT,
    address TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    first_name TEXT NOT NULL,
    last_name TEXT,
    username TEXT NOT NULL UNIQUE,
    email TEXT UNIQUE,
    phone TEXT,
    role TEXT NOT NULL CHECK (role IN ('user', 'admin', 'superAdmin')),
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE inventory_items (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('food', 'liquor', 'beverage')),
    unit TEXT NOT NULL CHECK (unit IN ('kg', 'l', 'bottle', 'unit')),
    unit_cost REAL NOT NULL,
    min_stock REAL NOT NULL,
    current_stock REAL NOT NULL,
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE product_items (
    product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    item_id INTEGER NOT NULL REFERENCES inventory_items(id),
    quantity REAL NOT NULL CHECK (quantity >= 0),
    PRIMARY KEY (product_id, item_id)
);

CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    kind TEXT NOT NULL CHECK (kind IN ('dish', 'drink')),
    course TEXT CHECK (course IN ('cocktail', 'beverage', 'appetizer', 'starter', 'main', 'dessert')),
    price REAL NOT NULL,
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE stock_movements (
    id INTEGER PRIMARY KEY,
    item_id INTEGER NOT NULL REFERENCES inventory_items(id),
    type TEXT NOT NULL CHECK (type IN ('purchase', 'consumption', 'waste', 'adjustment')),
    quantity REAL NOT NULL,
    date TEXT NOT NULL,
    quote_id INTEGER REFERENCES quotes(id),
    notes TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    created_by INTEGER NOT NULL REFERENCES users(id)
)