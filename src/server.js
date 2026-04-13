const express = require('express');
const cors = require('cors');
const { reportsRouter } = require('./routes/reports.routes');
const { env } = require('./config/env');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());


app.get('/health', (_req, res) => {
  res.json({ success: true, message: 'API is healthy' });
});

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

app.post('/run-script', (req, res) => {
  const params = req.body;
  console.log('request body is:', req.body);
  //console.log('Received payload from Angular:', params);
  res.json({
    success: true,
    message: 'Mock script executed successfully',
    receivedParams: params,
    result: {
      totalCoupons: 245,
      forecastMonth: '2026-04',
      status: 'DONE'
    }
  });
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});