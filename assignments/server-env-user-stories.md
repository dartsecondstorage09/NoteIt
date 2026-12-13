# Set up the server's `.env` file

**Goal:** the server gets its settings (the database address and password, and the port) from `server/.env` instead of from your code. The secret never reaches Git, and the same code can run on your PC now and on a host later.

**Where:** `server/.env` (already created, empty), `server/.env.example` (you create it), `server/package.json`, `server/src/db/index.ts` and `server/src/server.ts`.

**Before you start:** finish the six database steps (create `noteit_app` and the `noteit` database in psql). You need the `noteit_app` password you chose.

**Good to know:**

- Node 24 reads `.env` files by itself with the `--env-file` flag. **Don't install `dotenv`.**
- Your root `.gitignore` already ignores `.env` and allows `.env.example`.
- Everything in `process.env` is a **string** (or `undefined` if it's missing).

When you want feedback, ask me to **check my env progress**. I'll check everything except your password, which I won't read or ask for.

---

## Part 1: What goes in `server/.env`

1. `.env` should have **one setting per line**, written as `NAME=value`.
2. There should be **no spaces around `=`** and **no quotes** around values.
3. There should be a line named exactly **`DATABASE_URL`**. Names are case-sensitive: `database_url` is a different, unused setting.
4. `DATABASE_URL` should be a connection string with these parts, in this order:
   - the scheme `postgres://`
   - the user **`noteit_app`**, not `postgres`. Your server must never log in as the admin.
   - `:` then the password you gave `noteit_app` in psql
   - `@localhost`
   - `:5432` (your Postgres port)
   - `/noteit` (the database name)
5. The password should contain only **letters and numbers**. Characters like `@ : / # ?` have meanings inside a connection string and break it.
6. There should be a line named **`PORT`** with the value `3001`, the port your Vite proxy expects.
7. `.env` should have **no other settings yet**. Add settings when a feature needs them, not before.

## Part 2: `.env.example`, the committed version

8. Create `server/.env.example` next to `.env`.
9. It should have **the same setting names** as `.env`, in the same order.
10. It should have **no real secrets**. Write `CHANGE-ME` where the password goes, and keep the rest of the connection string so the format is clear.
11. `PORT` can keep its real value (`3001`), because a port isn't a secret.
12. Add a comment line at the top (lines starting with `#` are ignored) saying to copy this file to `.env` and fill in the password.

## Part 3: Make Git prove it's safe

13. Running `git status` from the NoteIt folder should list `server/.env.example` and **never** `server/.env`.
14. Running `git check-ignore -v server/.env` should print the `.gitignore` line that ignores it. If it prints nothing, **stop**: `.env` isn't protected.

## Part 4: Load the file when the server starts

15. In `server/package.json`, the `dev` script should run Node with **`--watch`** and **`--env-file=.env`**.
16. The `dev` script should start **`src/server.ts`**. It still points at `src/index.js`, which you deleted.
17. The `--env-file` path is **relative to where npm runs**, the `server/` folder, so it's `.env`, not `server/.env`.

## Part 5: Read the settings in code

### `src/db/index.ts`

18. Before creating anything, it should check that `process.env.DATABASE_URL` exists.
19. If it's missing, it should **throw an `Error`** with exactly:
    `DATABASE_URL is missing. Copy .env.example to .env and fill it in.`
    This is called "failing fast": the server refuses to start rather than failing later with a confusing database error.
20. It should **never print** the connection string or the password, including inside error messages.

### `src/server.ts`

21. It should read the port from `process.env.PORT` and turn it into a number with `Number(...)`.
22. If `PORT` is missing, it should **fall back to `3001`**, so the server still starts without it.
23. When the server starts, it should log `Server running on port 3001` (with the real port number), and nothing from `.env` except the port.
24. **No file in `src/` should contain** your password, `noteit_app:` or the full connection string. Settings come only from `process.env`.

---

## Try it

Run each of these in `server/` with `npm run dev`:

- [ ] With `.env` filled in, the server starts and logs the port.
- [ ] Rename `.env` to `.env.off` temporarily. The server **refuses to start** with the exact `DATABASE_URL is missing...` message. Rename it back.
- [ ] Remove the `PORT` line temporarily. The server still starts on `3001`. Put it back.
- [ ] Change `PORT` to `3002`. The log says `3002`. Change it back, otherwise the Vite proxy can't find the server.
- [ ] The connection string itself works. Paste your `DATABASE_URL` value into psql, and it should reach a `noteit=>` prompt:

```powershell
& 'C:\Program Files\PostgreSQL\18\bin\psql.exe' 'PASTE-YOUR-DATABASE_URL-HERE'
```

- [ ] `git status` from the NoteIt folder shows `.env.example` and not `.env`.

**Not in this assignment (coming later):** creating the `pg` Pool in `db/index.ts` and running queries. This assignment only gets the settings into your code safely.
