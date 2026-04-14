const { env } = require('../config/env');
const { runCouponsForecastQuery, runCouponInfoByDateQuery } = require('./bigquery.service');
const cuponsForecastInfoMock = require('../../src/mockDB/cuponsForecast');
const couponForecastList = require('../../src/mockDB/cuponForecastList');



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

// @ts-ignore
async function executeCouponInfoByDate(cuponDate) {
  if (env.useMock) {
    return couponForecastList;
  }

  const rows = await runCouponInfoByDateQuery(cuponDate);

  return {
    mode: 'bigquery',
    paramsReceived: { cuponDate },
    rows
  };
}

module.exports = { executeCouponsForecast, executeCouponInfoByDate };