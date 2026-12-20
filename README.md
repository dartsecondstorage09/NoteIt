# NoteIt

A mobile-first receipt tracker for tax season. Snap or type in a receipt, sort it into a category, and at the end of the year export everything you need in one file.

I'm building NoteIt for my family to use, and as a way to learn full-stack development properly: a React front end, an Express API and a PostgreSQL database, with security and privacy treated as features rather than afterthoughts.

> **Status: in active development.** The front end works with sample data. The server and database are being connected now, and sign-in is in progress. See [Current status](#current-status).

<!-- Add a screenshot: save one as docs/screenshot.png, then remove these comment marks.
![NoteIt on a phone, showing the year's total and receipts grouped by month](docs/screenshot.png)
-->

## Features

**Working now (front end, with sample data)**

- The year's total spending, with receipts grouped by month and a total for each month
- Search across store names and categories
- Quick filters: All, Cash, Card and Unconfirmed
- Add a receipt by hand, with validation and clear error messages
- Eleven categories, including **Work**, **Charity** and **Health** for tax time
- Mark receipts as checked against the paper copy, so unverified ones stand out
- Export a year's receipts to CSV for whoever does your taxes
- A bottom navigation bar built for phones, which opens the camera on mobile

**In progress**

- Saving and loading receipts through the API instead of sample data
- Accounts with sign-up and login, so each family member only sees their own receipts

**Planned**

- Reading receipt photos with AI, with every result reviewed by a person before it's saved
- Storing the original photo privately, with location data removed
- A public demo account with made-up data

## Tech stack

| Layer | Tools |
|---|---|
| Front end | React 19, TypeScript, Vite, plain CSS |
| API | Node.js 24, Express 5, TypeScript (run directly by Node, no build step) |
| Database | PostgreSQL 18, queried with `pg` (no ORM) |
| Auth | bcrypt password hashing, JSON Web Tokens |

## Design decisions

- **Money is stored as whole cents.** `$12.50` is saved as `1250`, which avoids the rounding errors you get when adding decimals in JavaScript.
- **Dates are plain `YYYY-MM-DD` text.** A purchase date is a calendar day, not a moment in time, so it never shifts across time zones. A receipt from January 1 stays in the right tax year.
- **Receipts are checked twice.** The API validates every receipt and returns clear messages. The database has its own `CHECK` rules too, so bad data is refused even if a bug gets past the API.
- **The server uses a limited database user.** It connects as a user that can read and write rows but can't change or drop tables. If its credentials ever leaked, the damage would be limited.
- **SQL always uses placeholders** (`$1`, `$2`, ...), never values joined into the query text, which prevents SQL injection.
- **Errors don't leak details.** Unknown `/api` addresses return a JSON 404, request bodies are capped at 10 KB, and the health check reports whether the database is reachable without revealing why.
- **Secrets stay out of Git.** Settings come from `.env`, which is ignored. `.env.example` lists what's needed with placeholder values, and the server refuses to start if a required setting is missing.
- **Small, single-purpose files.** Formatting, filtering, grouping and CSV export each live in their own utility, so the components only deal with what's on screen.

## Current status

| Part | Status |
|---|---|
| Front end with sample data | Working |
| Server setup: config, database connection, health check, JSON 404 | Working |
| Database tables for receipts and users | Created |
| Saving and confirming receipts | SQL matches the table. Error handling and the list route are next |
| Sign-up, login and token checking | Written, not yet wired to the receipts routes |
| Front end loading from the API | Not started |

Work happens on feature branches and is merged into `main` through pull requests.

## Running it locally

You'll need **Node.js 24** and **PostgreSQL**.

### 1. Database

As the Postgres admin user, create a database and a limited user for the app:

```sql
CREATE ROLE noteit_app WITH LOGIN PASSWORD 'choose-a-password';
CREATE DATABASE note_it_db;
```

Then connect to `note_it_db` and give the app user access:

```sql
GRANT CONNECT ON DATABASE note_it_db TO noteit_app;
GRANT USAGE ON SCHEMA public TO noteit_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO noteit_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT USAGE, SELECT ON SEQUENCES TO noteit_app;
```

<details>
<summary>Create the tables</summary>

```sql
CREATE TABLE receipts (
  id             INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  merchant       TEXT    NOT NULL CHECK (length(trim(merchant)) BETWEEN 1 AND 100),
  purchase_date  DATE    NOT NULL,
  category       TEXT    NOT NULL DEFAULT 'other'
                 CHECK (category IN ('groceries','dining','transportation','shopping',
                                     'health','bills','entertainment','travel',
                                     'work','charity','other')),
  total_cents    INTEGER NOT NULL CHECK (total_cents > 0),
  payment_method TEXT    NOT NULL CHECK (payment_method IN ('card','cash','check')),
  confirmed      BOOLEAN NOT NULL DEFAULT false,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE users (
  id            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

</details>

### 2. Server

```bash
cd server
npm install
cp .env.example .env
```

Fill in `.env`:

- `DATABASE_URL`: `postgres://noteit_app:YOUR-PASSWORD@localhost:5432/note_it_db`
- `JWT_SECRET`: a long random value. One way to make one:
  `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- `PORT`: `3001`

Then start it:

```bash
npm run dev
```

Check it at <http://localhost:3001/api/health>. It should show `{"status":"ok"}`.

### 3. Client

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open <http://localhost:5173>.

## Project structure

```
client/                 React front end
  src/components/       Screens and UI pieces
  src/utils/            Money, dates, filtering, grouping, CSV export
  src/types/            The Receipt type and translations
  src/data/             Sample receipts (made-up data)
server/                 Express API
  src/server.ts         Starts the app and connects the routes
  src/config/env.ts     Loads and checks settings from .env
  src/db/index.ts       Shared PostgreSQL connection pool
  src/routes/           Receipts and auth endpoints
  src/middleware/       Token checking for protected routes
```

## API

| Method | Path | Status |
|---|---|---|
| `GET` | `/api/health` | Working |
| `POST` | `/api/receipts` | Working against the database, error handling in progress |
| `PATCH` | `/api/receipts/:id/confirm` | Working, 404 for unknown ids planned |
| `GET` | `/api/receipts` | Planned |
| `POST` | `/api/auth/signup` | Written, being tested |
| `POST` | `/api/auth/login` | Written, being tested |
