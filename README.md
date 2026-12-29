# Revenue Leak Analytics

![screenshot](assets/screenshot.svg)

## Industry problem
Teams see vanity totals but miss funnel leakage, churn risk and revenue anomalies until the month is already lost.

## Solution
TypeScript analytics engine with funnel conversion, cohort retention, linear-regression forecast and anomaly detection in a live dashboard.

## Architecture
TypeScript engine (forecast/funnel/anomaly) + canvas dashboard + API layer.

## Run
```bash
node tests/analytics.test.js
# open index.html
```

## Live app
GitHub Pages (enable Settings → Pages → Deploy from branch → main / root): https://umerhamodi.github.io/typescript-analytics-dashboard/

## Research references
- Sample data labelled in UI; forecast method is ordinary least squares.

Working tool: real inputs, browser-local save/history, JSON/CSV export, file import. Backend code included for server deployment. MIT License.

## Published industry research
- Anthropic: integration 46%, cost 43%, data 42% barriers
- Boomi: 61% data failures
- Frends: only 25.5% see real impact
- Freshworks: 25% complexity barrier

This project addresses these with runnable frontend+backend, tests and traceable output.
