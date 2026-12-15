import {env} from './config/env.ts';
import express from 'express';
import receiptsRouter from './routes/receipts.ts';

const app = express();
app.use(express.json());
app.get('/api/health', (req:express.Request,res:express.Response) =>{
    res.json({status:'ok'});
});
app.use('/api/receipts', receiptsRouter);
app.listen(env.port, () => console.log(`Listening on ${env.port}`))