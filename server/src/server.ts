import {env} from './config/env.ts';
import express from 'express';
import {apiLimiter} from './middleware/rateLimit.ts';
import type {Request, Response} from 'express';
import receiptsRouter from './routes/receipts.ts';
import authRoute from './routes/auth.ts';
import {query} from './db/index.ts';
import { errorHandler } from './middleware/errorHandler.ts';
import { requireAuth } from './middleware/auth.ts';

const app = express();
app.disable('x-powered-by'); //security
app.use(express.json({limit:'10kb'}));
app.get('/api/health', async (req:Request,res:Response) =>{
    try{
        await query('SELECT 1'); //check if database is available
        res.json({status:'ok'});
    }
    catch{
        res.status(503).json({status:'database unavailable'});
    }   
});
app.use('/api', apiLimiter);
app.use('/api/auth', authRoute);
app.use('/api/receipts',requireAuth, receiptsRouter);
app.use('/api', (req:Request,res:Response) => res.status(404).json({error:'Not found'}));
app.use(errorHandler);
app.listen(env.port, () => console.log(`Listening on ${env.port}`))