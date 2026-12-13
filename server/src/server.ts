import express from 'express';
import receiptsRouter from './routes/receipts.ts';
const app = express();
app.use(express.json());
const PORT = Number(process.env.PORT) || 3001

app.get('/api/health', (req:express.Request,res:express.Response) =>{
    res.json({status:'ok'});
});
app.use('/api/receipts', receiptsRouter);
app.listen(PORT, () => console.log(`Listening on ${PORT}`))