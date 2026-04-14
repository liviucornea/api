function cuponsForecastList(input = {}) {
  return {
    mode: 'mock',
    paramsReceived: input,
    rows: [
      {
        couponType: 'A',
        forecastMonth: '2026-04',
        forecastValue: 125
      },
      {
        couponType: 'B',
        forecastMonth: '2026-04',
        forecastValue: 310
      }
    ]
  };
}

module.exports = cuponsForecastList;