const { BigQuery } = require('@google-cloud/bigquery');
const { env } = require('../config/env');

const bigquery = new BigQuery({
  projectId: env.gcpProjectId || undefined
});

/**
 * @param {{ parameter1: any; parameter2: any; parameter3: any; }} input
 */
async function runCouponsForecastQuery(input) {
  const query = `
    SELECT
      @parameter1 AS parameter1,
      @parameter2 AS parameter2,
      @parameter3 AS parameter3,
      '2026-04' AS forecastMonth,
      999 AS forecastValue
  `;

  const [rows] = await bigquery.query({
    query,
    location: env.bigQueryLocation,
    params: {
      parameter1: input.parameter1,
      parameter2: input.parameter2,
      parameter3: input.parameter3
    }
  });

  return rows;
}

module.exports = { runCouponsForecastQuery };