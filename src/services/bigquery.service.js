// @ts-nocheck
const { BigQuery } = require('@google-cloud/bigquery');
const { env } = require('../config/env');

const bigquery = new BigQuery({
  projectId: env.gcpProjectId || undefined,
});

async function runCouponsForecastQuery(input) {
  const query = `
    SELECT
      @new_coupon_code AS new_coupon_code,
      @new_coupon_descr_placeholder AS new_coupon_descr_placeholder,
      @new_coupon_start_date AS new_coupon_start_date,
      @new_coupon_end_date AS new_coupon_end_date,
      @new_coupon_threshold AS new_coupon_threshold,
      @new_coupon_discount AS new_coupon_discount,
      @new_coupon_pref_only AS new_coupon_pref_only,
      @new_coupon_trend_factor AS new_coupon_trend_factor,
      @new_coupon_trend_notes AS new_coupon_trend_notes,
      @model_coupon_code AS model_coupon_code,
      @model_start_date AS model_start_date,
      @model_end_date AS model_end_date,
      @model_threshold AS model_threshold,
      @model_cap AS model_cap,
      @model_coupon_pref_only AS model_coupon_pref_only,
      @model_coupon_email_only AS model_coupon_email_only,
      '2026-04' AS forecastMonth,
      999 AS forecastValue
  `;

  const [rows] = await bigquery.query({
    query,
    location: env.bigQueryLocation,
    params: {
      new_coupon_code: input.new_coupon_code,
      new_coupon_descr_placeholder: input.new_coupon_descr_placeholder,
      new_coupon_start_date: input.new_coupon_start_date,
      new_coupon_end_date: input.new_coupon_end_date,
      new_coupon_threshold: input.new_coupon_threshold,
      new_coupon_discount: input.new_coupon_discount,
      new_coupon_pref_only: input.new_coupon_pref_only,
      new_coupon_trend_factor: input.new_coupon_trend_factor,
      new_coupon_trend_notes: input.new_coupon_trend_notes,
      model_coupon_code: input.model_coupon_code,
      model_start_date: input.model_start_date,
      model_end_date: input.model_end_date,
      model_threshold: input.model_threshold,
      model_cap: input.model_cap,
      model_coupon_pref_only: input.model_coupon_pref_only,
      model_coupon_email_only: input.model_coupon_email_only,
    },
  });

  return rows;
}

async function runCouponInfoByDateQuery(cuponDate) {
  const procedureName = env.dataset
    ? env.gcpProjectId
      ? `\`${env.gcpProjectId}.${env.dataset}.GetCuponInfoByDate\``
      : `\`${env.dataset}.GetCuponInfoByDate\``
    : 'GetCuponInfoByDate';

  const query = `CALL ${procedureName}(@cuponDate);`;

  const [rows] = await bigquery.query({
    query,
    location: env.bigQueryLocation,
    params: { cuponDate },
  });

  return rows;
}

async function runUpdateCuponDataQuery(input) {
  const procedureName = env.dataset
    ? env.gcpProjectId
      ? `\`${env.gcpProjectId}.${env.dataset}.UpdateCUponData\``
      : `\`${env.dataset}.UpdateCUponData\``
    : 'UpdateCUponData';

  const query = `CALL ${procedureName}(@payload);`;

  const [rows] = await bigquery.query({
    query,
    location: env.bigQueryLocation,
    params: {
      payload: input,
    },
  });

  return rows;
}

module.exports = {
  runCouponsForecastQuery,
  runCouponInfoByDateQuery,
  runUpdateCuponDataQuery,
};
