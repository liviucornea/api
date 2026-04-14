// @ts-nocheck
const { z } = require('zod');

const couponsForecastSchema = z.object({
  new_coupon: z.string().min(1, 'new_coupon_code is required').optional(),
  new_coupon_descr_placeholder: z
    .string()
    .min(1, 'new_coupon_descr_placeholder is required'),
  new_coupon_start_date: z.string().min(1, 'new_coupon_start_date is required'),
  new_coupon_end_date: z.string().min(1, 'new_coupon_end_date is required'),
  new_coupon_threshold: z.string().min(1, 'new_coupon_threshold is required'),
  new_coupon_discount: z.string().min(1, 'new_coupon_discount is required'),
  new_coupon_pref_only: z.boolean(),
  new_coupon_trend_factor: z
    .string()
    .min(1, 'new_coupon_trend_factor is required'),
  new_coupon_trend_notes: z
    .string()
    .min(1, 'new_coupon_trend_notes is required'),
  model_coupon_code: z.string().min(1, 'model_coupon_code is required'),
  model_start_date: z.string().min(1, 'model_start_date is required'),
  model_end_date: z.string().min(1, 'model_end_date is required'),
  model_threshold: z.string().min(1, 'model_threshold is required'),
  model_cap: z.string().min(1, 'model_cap is required'),
  model_coupon_pref_only: z.boolean(),
  model_coupon_email_only: z.boolean(),
});

const cuponInfoQuerySchema = z.object({
  cuponDate: z.string().min(1, 'cuponDate is required'),
});

const updateCuponSchema = z.object({
  new_coupon_code: z.string().min(1, 'new_coupon_code is required'),
  fcst_version: z.string().min(1, 'fcst_version is required'),
  new_coupon_approved: z.boolean(),
});

const updateCuponPayloadSchema = z
  .array(updateCuponSchema)
  .min(1, 'update cupon payload must contain at least one item');

function validateCouponsForecast(payload) {
  return couponsForecastSchema.parse(payload);
}

function validateCouponInfoQuery(payload) {
  return cuponInfoQuerySchema.parse(payload);
}

function validateUpdateCuponPayload(payload) {
  return updateCuponPayloadSchema.parse(payload);
}

module.exports = {
  validateCouponsForecast,
  validateCouponInfoQuery,
  validateUpdateCuponPayload,
};
