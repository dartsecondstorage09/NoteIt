# Build the Receipts API (server)

**Goal:** the server can **receive** receipts from the client, **check** them, **store** them, and **send them back**. No database yet: receipts live in the server's memory, so a restart resets them to the starting data. That's fine for now. A database replaces one file later.

**Where:** everything is in `server/src/` except Part 7, which is one change in `client/vite.config.js`.

**What you have now:** `server/src/index.js` with one route, `GET /api/health`. The server runs with `npm run dev` inside `server/` and restarts itself when you save (`node --watch`).

**Good to know about this server:**

- It uses **ES modules** (`"type": "module"` in `package.json`), so use `import` / `export`, and **include `.js` at the end of your own imports**: `'./routes/receipts.js'`, not `'./routes/receipts'`. Node won't guess the extension the way Vite does.
- It uses **Express 5**.
- No new packages are needed.

When you want feedback, ask me to **check my server progress**, and I'll go through these one by one.

---

## Part 1: Folders and files

The idea: **each file has one job**, the same way you split `utils/` on the client.

1. Inside `server/src/`, create three folders: `routes`, `data` and `validation`.
2. Create these files (they can start empty):
   - `src/routes/receipts.js`: the web addresses (URLs) for receipts
   - `src/data/seedReceipts.js`: the starting receipts
   - `src/data/receiptStore.js`: where receipts are kept, and the only place that touches them
   - `src/validation/validateReceipt.js`: the rules a receipt must pass
3. The routes file is **plural** (`receipts.js`) because it handles the `/api/receipts` address, which is a collection of many receipts.

## Part 2: The starting data (`data/seedReceipts.js`)

4. It should export an array named `seedReceipts`.
5. The array should hold the same 13 receipts as `client/src/data/sampleReceipts.ts`, with the same fields and values. This is a plain `.js` file, so leave out the TypeScript type.

## Part 3: The store (`data/receiptStore.js`)

Routes never touch the array directly. They call these functions. Later, only this file changes when you switch to a real database.

6. The store should keep its own **copy** of the seed receipts in an array that isn't exported, so nothing outside this file can reach it directly.
7. It should export a function `listReceipts` that takes an object with an optional `year` and returns receipts:
   - with no year, **all** receipts
   - with `year: '2026'`, only receipts whose `purchaseDate` is in 2026
   - **newest first** (by `purchaseDate`)
8. It should export a function `findReceipt(id)` that returns the receipt with that `id` (a number), or `null` if there isn't one.
9. It should export a function `createReceipt(newReceipt)` that:
   - gives the receipt the **next id**: one more than the highest id so far (14 after the seed data). **The store picks the id, never the client.**
   - adds it to the array
   - returns the saved receipt, **including its id**
10. Code outside the store must not be able to change stored receipts by accident. Whatever the functions return should be **copies**, not the stored objects themselves. Hint: you used the spread operator for the same reason in your form's state updates.

## Part 4: The rules (`validation/validateReceipt.js`)

This is your form's validation again, on the server, and stricter. The form only protects people using your app. **Anyone can send anything to your server without using your form.**

11. It should export a function `validateReceipt(body)` that returns an **error message string** for the first problem it finds, or `null` if everything is fine. That's the same guard-clause pattern as your form's `handleSubmit`.
12. If `body` isn't a plain object (for example it's missing, `null`, or an array), return `Send the receipt as a JSON object.`
13. **merchant:** must be a string that isn't empty after trimming → otherwise `merchant is required.`
14. **merchant:** after trimming, must be 100 characters or fewer → otherwise `merchant must be 100 characters or fewer.`
15. **purchaseDate:** must be a string in `YYYY-MM-DD` form **and** a real day. `2026-02-30` has the right shape but isn't a real date → otherwise `purchaseDate must be a real date like 2026-11-18.` Hint: build a `Date` from it and check that it converts back to the same text.
16. **category:** must be one of `groceries`, `dining`, `transportation`, `shopping`, `health`, `bills`, `entertainment`, `travel`, `work`, `charity`, `other` → otherwise `category must be one of: groceries, dining, transportation, shopping, health, bills, entertainment, travel, work, charity, other.` Keep the allowed values in an exported array, not typed out twice.
17. **totalCents:** must be a **whole number**, more than 0, and at most `10000000` ($100,000, so a typo like an extra four zeros is caught) → otherwise `totalCents must be a whole number of cents above 0.` `12.5` must fail, because the client should send `1250`.
18. **paymentMethod:** must be one of `card`, `cash`, `check` → otherwise `paymentMethod must be one of: card, cash, check.`
19. **confirmed:** must be the boolean `true` or `false`. The string `"yes"` must fail → `confirmed must be true or false.`
20. The checks run in the order of stories 12–19, and only the first problem is reported.

## Part 5: The routes (`routes/receipts.js`)

21. The file should create an Express **Router** and make it the file's **default export**.
22. It should use the store's functions and `validateReceipt`, and never reach into the data array itself.

**GET: send receipts back**

23. `GET /` should respond with **status 200** and a JSON **array** of receipts from `listReceipts`. Inside the router, `/` means `/api/receipts` once it's mounted in Part 6.
24. `GET /?year=2026` should return only that year's receipts. Hint: the `?year=` part arrives in `req.query`.
25. If `year` is given but isn't exactly 4 digits (for example `?year=26`), respond with **status 400** and `{ "error": "year must be a 4-digit year like 2026." }`
26. `GET /:id` should respond with **200** and that one receipt. Hint: the `:id` part arrives in `req.params` **as text**.
27. If the id isn't a positive whole number (for example `/abc`), respond with **400** and `{ "error": "id must be a positive whole number." }`
28. If no receipt has that id (for example `/999`), respond with **404** and `{ "error": "Receipt not found." }`

**POST: receive a receipt from the client**

29. `POST /` should check `req.body` with `validateReceipt`. If there's a problem, respond with **400** and `{ "error": "<the message>" }`, and **don't save anything**.
30. If it passes, save it with `createReceipt` and respond with **status 201** ("Created") and the saved receipt, **including its new id**.
31. The `merchant` that gets saved should be **trimmed**.
32. **Only the six expected fields** should be saved: `merchant`, `purchaseDate`, `category`, `totalCents`, `paymentMethod`, `confirmed`. If the body also contains `id: 1` or `admin: true`, those must be **ignored**. Hint: don't spread `req.body` into the new receipt; pick each field out by name. Copying everything the client sends is a real security mistake, called **mass assignment**.
33. Every error response, from any route, has the same shape: `{ "error": "..." }`. Then the client always knows where to find the message.

## Part 6: Wiring it together (`src/index.js`)

34. Before any routes, `index.js` should turn JSON request bodies into `req.body`, **refusing bodies larger than 10 KB**. One receipt is about 200 bytes, so this blocks someone sending a huge body to slow your server down. Hint: `express.json` takes options.
35. `GET /api/health` should still work.
36. The receipts router should be **mounted** at `/api/receipts`.
37. Any **other** address starting with `/api` (for example `/api/nope`) should respond with **404** and `{ "error": "Not found." }` instead of Express's default HTML page. It must come **after** the real routes.
38. Add an **error-handling middleware** as the very last `app.use`. Express recognises one because it has **four** parameters: `(err, req, res, next)`. It should:
    - respond with the error's own status if it has one (`err.status`), otherwise **500**
    - for broken JSON (`err.type === 'entity.parse.failed'`), send `{ "error": "The request body is not valid JSON." }` (status 400)
    - for a body over the limit (`err.type === 'entity.too.large'`), send `{ "error": "The request body is too large." }` (status 413)
    - for anything else, send `{ "error": "Something went wrong on the server." }`, and log the real error with `console.error` on the server only
39. The error handler must **never send the real error message or stack trace** to the client. Those can reveal file paths and code details to an attacker.

## Part 7: Let the client reach the server (`client/vite.config.js`)

The client runs on port **5173** and the server on **3001**. Browsers treat those as different sites (different **origins**) and block requests between them unless you set up CORS. In development, a **proxy** is simpler: the client calls its own `/api/...`, and Vite passes the request on to the server.

40. In `client/vite.config.js`, inside `server`, add a `proxy` that forwards every path starting with `/api` to `http://localhost:3001`.
41. After restarting the client's `npm run dev`, opening `http://localhost:5173/api/health` in the browser should show `{"status":"working"}` (you're on the client's port, but the server answered).

---

## Done? Try it yourself

Run the **server** (`npm run dev` in `server/`) and the **client** (`npm run dev` in `client/`).

**In the browser address bar:**

- [ ] `http://localhost:3001/api/receipts` shows all 13 receipts, newest first.
- [ ] `http://localhost:3001/api/receipts?year=2025` shows only Neighborhood Church.
- [ ] `http://localhost:3001/api/receipts?year=26` shows the 4-digit-year error.
- [ ] `http://localhost:3001/api/receipts/2` shows City Pharmacy.
- [ ] `http://localhost:3001/api/receipts/999` shows `Receipt not found.`
- [ ] `http://localhost:3001/api/nope` shows `Not found.`
- [ ] `http://localhost:5173/api/receipts` (through the proxy) shows the same 13 receipts.

**Sending a receipt.** Open the client at `http://localhost:5173`, press F12 to open the **Console**, paste this and press Enter:

```js
await fetch('/api/receipts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ id: 1, merchant: '  Test Bakery  ', purchaseDate: '2026-12-08',
    category: 'groceries', totalCents: 1250, paymentMethod: 'cash', confirmed: false }),
}).then(async (r) => [r.status, await r.json()]);
```

- [ ] It answers `201` with `merchant: "Test Bakery"` (trimmed) and **`id: 14`**, not 1.
- [ ] `/api/receipts/14` now shows Test Bakery.
- [ ] Changing `totalCents` to `12.5` gives `400` with the totalCents message, and nothing is saved.
- [ ] Changing `purchaseDate` to `'2026-02-30'` gives `400` with the date message.
- [ ] Replacing the `body` line with `body: '{bad',` gives `400` and `The request body is not valid JSON.`
- [ ] Saving any server file (which restarts it) brings back the original 13 receipts. That's expected until there's a database.

**Not in this assignment (coming later):** changing `receiptList.tsx` to load from and save to the server instead of `sampleReceipts`, the loading and error states, editing and deleting, the database, and sign-in.
