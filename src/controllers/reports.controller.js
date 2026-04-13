const { validateCouponsForecast } = require('../validators/report.validator');
const { executeCouponsForecast } = require('../services/reports.service');

async function runCouponsForecast(req, res, next) {
  try {
    const input = validateCouponsForecast(req.body);

    const result = await executeCouponsForecast(input);

    res.status(200).json({
      success: true,
      message: 'Coupons forecast executed successfully',
      data: result
    });
  } catch (error) {
    if (error.name === 'ZodError') {
      console.error('Validation error in reports controller:', error.issues);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: error.issues
      });
    }

    next(error);
  }
}

module.exports = { runCouponsForecast };