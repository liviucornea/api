// @ts-nocheck
const { z } = require('zod');

const couponsForecastSchema = z.object({
  parameter1: z.string().min(1, 'parameter1 is required'),
  parameter2: z.string().min(1, 'parameter2 is required'),
  parameter3: z.string().min(1, 'parameter3 is required'),
  parameter4: z.string().min(1, 'parameter4 is required'),
  parameter5: z.string().min(1, 'parameter5 is required'),
  parameter6: z.string().min(1, 'parameter6 is required'),
  parameter7: z.string().min(1, 'parameter7 is required'),
  parameter8: z.string().min(1, 'parameter8 is required'),
  parameter9: z.string().min(1, 'parameter9 is required'),
});

function validateCouponsForecast(payload) {
  return couponsForecastSchema.parse(payload);
}

module.exports = { validateCouponsForecast };