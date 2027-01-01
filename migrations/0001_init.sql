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
);

CREATE TABLE layouts (
    id INTEGER PRIMARY KEY,
    venue_id INTEGER NOT NULL REFERENCES venues(id),
    name TEXT NOT NULL,
    tables TEXT NOT NULL,
    is_preset INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE presets (
    id INTEGER PRIMARY kEY,
    name TEXT NOT NULL,
    price_per_person REAL NOT NULL CHECK (price_per_person >= 0),
    active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE preset_products (
    preset_id INTEGER NOT NULL REFERENCES presets(id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    PRIMARY KEY (preset_id, product_id)
);

CREATE TABLE quote_items (
    id INTEGER PRIMARY KEY,
    quote_id INTEGER NOT NULL REFERENCES quotes(id) ON DELETE CASCADE,
    course TEXT NOT NULL CHECK (course IN ('cocktail', 'beverage', 'appetizer', 'starter', 'main', 'dessert')),
    product_id INTEGER REFERENCES products(id),
    quantity REAL NOT NULL CHECK (quantity >= 0),
    a_la_carte INTEGER NOT NULL DEFAULT 0,
    unit_cost REAL,
    unit_price REAL
);

CREATE TABLE quotes (
    id INTEGER PRIMARY KEY,
    venue_id INTEGER NOT NULL REFERENCES venues(id),
    layout_id INTEGER REFERENCES layouts(id),
    client_id INTEGER NOT NULL REFERENCES clients(id),
    date TEXT NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    event_type TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status in ('draft', 'confirmed', 'completed', 'cancelled')),
    guest_count INTEGER NOT NULL,
    price_per_person REAL NOT NULL CHECK (price_per_person >= 0),
    total REAL NOT NULL CHECK (total >= 0),
    notes TEXT
);

CREATE TABLE payments (
    id INTEGER PRIMARY KEY,
    quote_id INTEGER NOT NULL REFERENCES quotes(id),
    method TEXT NOT NULL CHECK (method in ('cash', 'card', 'transfer', 'yape')),
    amount REAL NOT NULL CHECK (amount > 0),
    date TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    created_by INTEGER NOT NULL REFERENCES users(id),
    voided_at TEXT,
    voided_by INTEGER REFERENCES users(id),
    void_reason TEXT
);

CREATE TABLE quote_events (
    id INTEGER PRIMARY KEY,
    quote_id INTEGER NOT NULL REFERENCES quotes(id),
    user_id INTEGER NOT NULL REFERENCES users(id),
    action TEXT NOT NULL CHECK (action in ('created', 'updated', 'confirmed', 'completed', 'cancelled', 'payment_added', 'payment_voided', 'layout_changed')),
    details TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE floors (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    width REAL NOT NULL CHECK (width >= 0),
    height REAL NOT NULL CHECK (height >= 0)
);

CREATE TABLE venues (
    id INTEGER PRIMARY KEY,
    floor_id INTEGER NOT NULL REFERENCES floors(id),
    capacity INTEGER NOT NULL,
    active INTEGER NOT NULL DEFAULT 1,
    name TEXT NOT NULL
);