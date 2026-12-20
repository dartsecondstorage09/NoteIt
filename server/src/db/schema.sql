CREATE TABLE IF NOT EXISTS users(
    id  SERIAL PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS receipts(
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    merchant TEXT NOT NULL,
    total_cents INTEGER NOT NULL CHECK (total_cents >= 0),
    category TEXT NOT NULL CHECK(category IN ('groceries','dining','travel','utilities','work','charity','other')),
    payment_method TEXT NOT NULL CHECK(payment_method IN ('cash','card','check')),
    purchase_date DATE NOT NULL,
    confirmed BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_receipts_user_id ON receipts(user_id);