const express = require('express');
const {
  runCouponsForecast,
  getCuponInfo,
  updateCupon,
} = require('../controllers/reports.controller');

const reportsRouter = express.Router();

reportsRouter.post('/coupons-forecast', runCouponsForecast);
reportsRouter.get('/cupon-info', getCuponInfo);
reportsRouter.post('/update-cupon', updateCupon);

module.exports = { reportsRouter };
