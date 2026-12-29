# TypeScript Analytics Dashboard

Type-safe analytics dashboard with KPI computation, filtering, and a static live demo deployable to GitHub Pages.

![Project screenshot](assets/screenshot.svg)

## Architecture
TypeScript domain model (`src/analytics.ts`) → compiled browser bundle (`app.js`) → accessible dashboard UI. Demo data is clearly labelled.

## Run
```bash
Open index.html, or serve: python3 -m http.server 8000
```

## Test
```bash
node --test tests/*.test.js
```

## What this demonstrates
- Production-style structure, validation and error handling
- Automated tests with no paid service required for the demo
- Clear configuration through environment variables where applicable
- Honest scope: demo data is labelled and no fake customers or metrics are claimed

Built by Muhammad Umer Mubarik.
