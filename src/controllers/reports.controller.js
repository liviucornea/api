const { validateCouponsForecast, validateCouponInfoQuery } = require('../validators/report.validator');
const { executeCouponsForecast, executeCouponInfoByDate } = require('../services/reports.service');

// @ts-ignore
async function runCouponsForecast(req, res, next) {
  try {
    const input = validateCouponsForecast(req.body);
    console.log('Received input for coupons forecast:', input);
    const result = await executeCouponsForecast(input);

    res.status(200).json({
      success: true,
      message: 'Coupons forecast executed successfully',
      data: result
    });
  } catch (error) {
    // @ts-ignore
    if (error.name === 'ZodError') {
      // @ts-ignore
      console.error('Validation error in reports controller:', error.issues);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        // @ts-ignore
        errors: error.issues
      });
    }

    next(error);
  }
}

// @ts-ignore
async function getCuponInfo(req, res, next) {
  try {
    const input = validateCouponInfoQuery(req.query);
    console.log('Received cupon-info request:', input);
    const result = await executeCouponInfoByDate(input.cuponDate);

    res.status(200).json({
      success: true,
      message: 'Cupon info retrieved successfully',
      data: result
    });
  } catch (error) {
    // @ts-ignore
    if (error.name === 'ZodError') {
      // @ts-ignore
      console.error('Validation error in reports controller:', error.issues);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        // @ts-ignore
        errors: error.issues
      });
    }

    next(error);
  }
}

module.exports = { runCouponsForecast, getCuponInfo };