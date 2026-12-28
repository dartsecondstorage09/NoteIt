import express from 'express';
import { query } from '../db/index.ts';
import {validateReceipt} from '../validation/receipt.ts';
import {validateFilters} from '../validation/receiptFilters.ts';

const RECEIPT_COLUMNS = `id, merchant, purchase_date AS "purchaseDate", category,
    total_cents AS "totalCents", payment_method AS "paymentMethod", confirmed`;
const router = express.Router();
router.get('/',async (req:express.Request,res:express.Response) =>{
    const errors = validateFilters(req.query);
    if(errors.length) return res.status(400).json({errors});
    const {date,month,merchant,category,paymentMethod} = req.query as Record<string, string | undefined>;
    const values: unknown[] = [req.userId];
    const where = ['user_id=$1']; // always: only your own receipts
    if(date) where.push(`purchase_date=$${values.push(date)}`);
    if(month){
        const n = values.push(`${month}-01`);
        where.push(`purchase_date >= $${n}::date AND purchase_date < $${n}::date + INTERVAL '1 month'`);
    }
    if(merchant){
        const safe = merchant.replace(/[\\%_]/g,'\\$&');
        where.push(`merchant ILIKE $${values.push('%'+safe+'%')}`)
    }
    if(category) where.push(`category=$${values.push(category)}`);
    if(paymentMethod) where.push(`payment_method=$${values.push(paymentMethod)}`);
    const result = await query(`SELECT ${RECEIPT_COLUMNS} FROM receipts WHERE ${where.join(' AND ')} ORDER BY purchase_date DESC, id DESC`,values);
    res.json(result.rows);
});
router.post('/', async(req:express.Request,res:express.Response) =>{
    const errors = validateReceipt(req.body);
    if(errors.length) return res.status(400).json({errors});
    const {merchant, purchaseDate,category,totalCents,paymentMethod,confirmed} = req.body;
    const saved = await query(`INSERT INTO receipts(user_id,merchant,purchase_date,category,total_cents,payment_method,confirmed) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING ${RECEIPT_COLUMNS}`,[req.userId,merchant.trim(),purchaseDate,category,totalCents,paymentMethod,confirmed??false]);
    res.status(201).json(saved.rows[0]);
});
router.delete('/:id', async (req:express.Request,res:express.Response) =>{
    const id = Number(req.params.id);
    if(!Number.isInteger(id) || id < 1) return res.status(400).json({error:'Invalid receipt id'});
    const deleted = await query(`DELETE FROM receipts WHERE id=$1 AND user_id=$2 RETURNING id`, [id,req.userId]);
    if(deleted.rows.length === 0) return res.status(404).json({error:'Receipt not found'});
    res.status(204).end();
});
router.patch('/:id/confirm', async (req:express.Request,res:express.Response) =>{
    const id = Number(req.params.id);
    if(!Number.isInteger(id) || id < 1) return res.status(400).json({error:'Invalid receipt id'});   
    const updated = await query(`UPDATE receipts SET confirmed=true WHERE id=$1 AND user_id=$2 RETURNING ${RECEIPT_COLUMNS}`, [id,req.userId]);
    if(updated.rows.length === 0) return res.status(404).json({error:'Receipt not found'});
    res.json(updated.rows[0]);
});
export default router;