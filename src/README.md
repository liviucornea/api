
## This API( BFF backend for front end) is intended to be used/consumed by project CouponsForecast (an UI project)

It can be used in mock mode or GCP mode ( connected to GSP) via `USE_MOCK=true` in file `.env`
In file `env.json`you have all settings for GCP connection.
in either .env or `env.js` you should have these setted up correctly:
`PORT=3001
USE_MOCK=true
GCP_PROJECT_ID=your-project-id
BQ_LOCATION=US
BQ_DATASET=your_dataset`

## To connect to GCP you might use ADC (Application Default Credentils) mechanism

👉 You don’t need to add anything for ADC if:

1. You run
 ```bash: 
    gcloud auth application-default login
```
2. The file exists in the default Windows location
`C:\Users\<User>\AppData\Roaming\gcloud\application_default_credentials.json`

👉 The BigQuery client will automatically pick it up.
If for some reason `ADC` is `NOT` picked up (rare), then you can explicitly in your `.env` set:
`GOOGLE_APPLICATION_CREDENTIALS=C:\Users\<User>\AppData\Roaming\gcloud\application_default_credentials.json`