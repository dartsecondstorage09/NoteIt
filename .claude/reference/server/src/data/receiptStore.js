import { seedReceipts } from './seedReceipts.js';

// In memory only: every server restart goes back to the seed data.
// Routes only talk to these functions, so swapping in a database later
// means rewriting this file and nothing else.
const receipts = seedReceipts.map((receipt) => ({ ...receipt }));

// Newest first; optional year filter ('2026')
export function listReceipts({ year } = {}) {
  const matching = year
    ? receipts.filter((receipt) => receipt.purchaseDate.startsWith(`${year}-`))
    : receipts;
  return matching
    .map((receipt) => ({ ...receipt }))
    .sort((a, b) => b.purchaseDate.localeCompare(a.purchaseDate) || b.id - a.id);
}

export function findReceipt(id) {
  const receipt = receipts.find((r) => r.id === id);
  return receipt ? { ...receipt } : null;
}

// The store picks the id, never the client
export function createReceipt(newReceipt) {
  const receipt = { ...newReceipt, id: Math.max(0, ...receipts.map((r) => r.id)) + 1 };
  receipts.push(receipt);
  return { ...receipt };
}
