import express from 'express';
import { query } from '../db/index.ts';
import validateReceipt from '../validation/receipt.ts';

//reusable columns for queries
const RECEIPT_COLUMNS = `id, merchant, purchase_date AS "purchaseDate", category,
    total_cents AS "totalCents", payment_method AS "paymentMethod", confirmed`;
const router = express.Router();
router.get('/',async (req:express.Request,res:express.Response) =>{    
    const result = await query(`SELECT ${RECEIPT_COLUMNS} FROM receipts ORDER BY purchase_date DESC, id DESC`);
    res.json(result.rows);
});
router.post('/', async(req:express.Request,res:express.Response) =>{
    const errors = validateReceipt(req.body);
    if(errors.length) return res.status(400).json({errors});
    const {merchant, purchaseDate,category,totalCents,paymentMethod,confirmed} = req.body;
    const saved = await query(`INSERT INTO receipts(merchant,purchase_date,category,total_cents,payment_method,confirmed) VALUES ($1,$2,$3,$4,$5,$6) RETURNING ${RECEIPT_COLUMNS}`,[merchant.trim(),purchaseDate,category,totalCents,paymentMethod,confirmed??false]);
    res.status(201).json(saved.rows[0]);
});
router.patch('/:id/confirm', async (req:express.Request,res:express.Response) =>{
    const id = Number(req.params.id);
    if(!Number.isInteger(id) || id < 1) return res.status(400).json({error:'Invalid receipt id'});
    
    const updated = await query(`UPDATE receipts SET confirmed=true WHERE id=$1 RETURNING ${RECEIPT_COLUMNS}`, [id]);
    if(updated.rows.length === 0) return res.status(404).json({error:'Receipt not found'});
    res.json(updated.rows[0]);
});
export default router;