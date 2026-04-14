const { env } = require('../config/env');
const { runCouponsForecastQuery } = require('./bigquery.service');
var cuponsForecastInfoMock = require('../../src/mockDB/cuponsForecast');



// @ts-ignore
async function executeCouponsForecast(input) {
  if (env.useMock) {
    return cuponsForecastInfoMock(input);
  }

  const rows = await runCouponsForecastQuery(input);

  return {
    mode: 'bigquery',
    paramsReceived: input,
    rows
  };
}

module.exports = { executeCouponsForecast };