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
    active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE product_items (
    product_id INTEGER FOREIGN KEY,
    item_id INTEGER FOREIGN KEY,
    quantity INTEGER NOT NULL
);