import express from 'express';
import receiptsRouter from './routes/receipts.js';

const app = express();
const PORT = 3001;

// Turn JSON request bodies into req.body; refuse anything over 10 KB (a receipt is ~200 bytes)
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (req, res) => {
  res.json({ status: 'working' });
});

app.use('/api/receipts', receiptsRouter);

// Any other /api address: JSON 404 instead of Express's HTML page
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'Not found.' });
});

// Error handler: 4 parameters is how Express knows it's one. Always answers in JSON,
// and never sends server internals (stack traces) to the client.
app.use((err, req, res, next) => {
  const status = err.status ?? err.statusCode ?? 500;
  let message = 'Something went wrong on the server.';
  if (err.type === 'entity.parse.failed') message = 'The request body is not valid JSON.';
  else if (err.type === 'entity.too.large') message = 'The request body is too large.';
  else if (status >= 500) console.error(err);
  res.status(status).json({ error: message });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
