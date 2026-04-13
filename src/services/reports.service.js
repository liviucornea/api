const { env } = require('../config/env');
const { runCouponsForecastQuery } = require('./bigquery.service');
var cuponsForecastInfoMock = require('../../src/mockDB/cuponsForecast');


/**
 * @param {{ parameter1: any; parameter2: any; parameter3: any; }} input
 */
async function executeCouponsForecast(input) {
  if (env.useMock) {
    return cuponsForecastInfoMock;
  }

  const rows = await runCouponsForecastQuery(input);

  return {
    mode: 'bigquery',
    paramsReceived: input,
    rows
  };
}

module.exports = { executeCouponsForecast };