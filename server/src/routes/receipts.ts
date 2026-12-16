import express from 'express';
import { pool } from '../db/index.ts';
const router = express.Router();

const CATEGORIES = ['groceries','dining','transportation','shopping','health','bills','entertainment','travel','work','charity','other'];
const PAYMENT_METHODS = ['cash','card','check'];

function validateReceipt(body:{merchant:string,totalCents:number,purchaseDate:string,category:string,paymentMethod:string}){
    const errors = [];
    const {merchant,purchaseDate,category,totalCents,paymentMethod} = body;
    if(typeof merchant !=='string' || !merchant.trim()) errors.push('merchant is required');
    if(Number.isNaN(Date.parse(purchaseDate))) errors.push('Purchase Date must be a valid date');
    if(!CATEGORIES.includes(category)) errors.push('Invalid Category');
    if(!Number.isInteger(totalCents) || totalCents <=0) errors.push('Amount must be a non-negative integer');
    if(!PAYMENT_METHODS.includes(paymentMethod)) errors.push('Invalid Payment Method');

    return errors;
}
router.post('/', async(req:express.Request,res:express.Response) =>{
    const errors = validateReceipt(req.body);
    if(errors.length) return res.status(400).json({errors});

    const receipt ={
        merchant: req.body.merchant.trim(),
        purchaseDate : req.body.purchaseDate,
        category: req.body.category,
        totalCents: req.body.totalCents,
        paymentMethod: req.body.paymentMethod,
        confirmed: false,
        createdBy: new Date()
    };
    try{
        const saved = await pool.query('INSERT INTO receipts(merchant, purchase_date,category,total_cents,payment_method,confirmed) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id, merchant, purchase_date as "purchaseDate", category, total_cents as "totalCents", payment_method as "paymentMethod", confirmed', [receipt.merchant, receipt.purchaseDate, receipt.category, receipt.totalCents, receipt.paymentMethod, receipt.confirmed]);
        return res.status(201).json(saved.rows[0]);
    }catch(err){
        console.error(err);
        return res.status(500).json({error:'could not save receipt'});
    }
});
router.patch('/:id/confirm', async (req:express.Request,res:express.Response) =>{
    const updated = await pool.query('UPDATE receipts SET confirmed=true WHERE id=$1 RETURNING id, merchant, purchase_date as "purchaseDate", category, total_cents as "totalCents", payment_method as "paymentMethod", confirmed', [req.params.id]);
    
    try{
        res.json(updated.rows[0]);
    }catch(err){
        console.error(err);
        return res.status(400).json({error:'could not confirm receipt'});
    }
});
export default router;