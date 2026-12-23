CREATE TABLE IF NOT EXISTS users(
    id  SERIAL PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
--work in progress : the design for the finished tables, not what is running yet
CREATE TABLE IF NOT EXISTS receipts(
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    merchant TEXT NOT NULL CHECK(length(trim(merchant)) BETWEEN 1 AND 100),
    total_cents INTEGER NOT NULL CHECK (total_cents > 0),
    category TEXT NOT NULL CHECK(category IN ('groceries','dining','transportation','shopping','health','bills','entertainment','travel','work','charity','other') DEFAULT 'other'),
    payment_method TEXT NOT NULL CHECK(payment_method IN ('cash','card','check')),
    purchase_date DATE NOT NULL,
    confirmed BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_receipts_user_id ON receipts(user_id);