require('dotenv').config();

const env = {
  port: Number(process.env.PORT || 3001),
  gcpProjectId: process.env.GCP_PROJECT_ID || '',
  bigQueryLocation: process.env.BQ_LOCATION || 'US',
  dataset: process.env.BQ_DATASET || '',
  useMock: process.env.USE_MOCK !== 'false'
};

module.exports = { env };