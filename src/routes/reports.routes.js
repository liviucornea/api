const express = require('express');
const { runCouponsForecast, getCuponInfo } = require('../controllers/reports.controller');

const reportsRouter = express.Router();

reportsRouter.post('/coupons-forecast', runCouponsForecast);
reportsRouter.get('/cupon-info', getCuponInfo);

module.exports = { reportsRouter };