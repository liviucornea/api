const { z } = require('zod');

const couponsForecastSchema = z.object({
  parameter1: z.string().min(1, 'parameter1 is required'),
  parameter2: z.string().min(1, 'parameter2 is required'),
  parameter3: z.string().min(1, 'parameter3 is required')
});

function validateCouponsForecast(payload) {
  return couponsForecastSchema.parse(payload);
}

module.exports = { validateCouponsForecast };