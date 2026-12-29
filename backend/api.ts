// Node API sketch: GET /api/metrics returns funnel, cohort, forecast, anomalies (see src/analytics.ts).
import {forecast} from '../src/analytics';
console.log(forecast([8200,9100,8800,10400]));
