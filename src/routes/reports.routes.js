const express = require('express');
const { runCouponsForecast } = require('../controllers/reports.controller');

const reportsRouter = express.Router();

reportsRouter.post('/coupons-forecast', runCouponsForecast);

module.exports = { reportsRouter };