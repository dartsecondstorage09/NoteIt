import { Router } from 'express';
import { listReceipts, findReceipt, createReceipt } from '../data/receiptStore.js';
import { validateReceipt } from '../validation/validateReceipt.js';

const router = Router();

// GET /api/receipts            -> every receipt, newest first
// GET /api/receipts?year=2026  -> only that year
router.get('/', (req, res) => {
  const { year } = req.query;
  if (year !== undefined && !/^\d{4}$/.test(year)) {
    return res.status(400).json({ error: 'year must be a 4-digit year like 2026.' });
  }
  res.json(listReceipts({ year }));
});

// GET /api/receipts/2
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'id must be a positive whole number.' });
  }
  const receipt = findReceipt(id);
  if (!receipt) return res.status(404).json({ error: 'Receipt not found.' });
  res.json(receipt);
});

// POST /api/receipts  body: a NewReceipt (no id)
router.post('/', (req, res) => {
  const error = validateReceipt(req.body);
  if (error) return res.status(400).json({ error });

  // Copy only the fields we expect: an "id" or any extra field in the body is ignored
  const { merchant, purchaseDate, category, totalCents, paymentMethod, confirmed } = req.body;
  const saved = createReceipt({
    merchant: merchant.trim(),
    purchaseDate,
    category,
    totalCents,
    paymentMethod,
    confirmed,
  });
  res.status(201).json(saved);
});

export default router;
