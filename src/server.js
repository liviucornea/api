const express = require('express');
const cors = require('cors');
const { reportsRouter } = require('./routes/reports.routes');
const { env } = require('./config/env');

const app = express();
const PORT = env.port;

app.use(cors());
app.use(express.json());


app.get('/health', (_req, res) => {
  res.json({
    success: true,
    message: 'API is healthy',
    mode: env.useMock ? 'mock' : 'bigquery'
  });
});

app.use('/reports', reportsRouter);
app.use('/api/reports', reportsRouter);

app.get('/clients', (req, res) => {
  res.json({
    success: true,
    data: [
      { id: 1, name: 'Acme Corp', city: 'Toronto' },
      { id: 2, name: 'Northwind Ltd', city: 'Mississauga' }
    ]
  });
});

app.get('/invoices', (req, res) => {
  res.json({
    success: true,
    data: [
      { id: 101, clientId: 1, amount: 1250.5, status: 'OPEN' },
      { id: 102, clientId: 2, amount: 800, status: 'PAID' }
    ]
  });
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});