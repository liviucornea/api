const { env } = require('../config/env');
const { runCouponsForecastQuery } = require('./bigquery.service');

async function executeCouponsForecast(input) {
  if (env.useMock) {
    return {
      mode: 'mock',
      paramsReceived: input,
      rows: [
        {
          couponType: 'A',
          forecastMonth: '2026-04',
          forecastValue: 125
        },
        {
          couponType: 'B',
          forecastMonth: '2026-04',
          forecastValue: 310
        }
      ]
    };
  }

  const rows = await runCouponsForecastQuery(input);

  return {
    mode: 'bigquery',
    paramsReceived: input,
    rows
  };
}

module.exports = { executeCouponsForecast };