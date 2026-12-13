# Breathe

Browser-only outdoor training planning around air quality. It answers: train outside now, move indoors, or back off.

![Air, breathing rate, duration and dose](docs/breathe-isometric.svg)

## Models

Inhaled dose (mg) = concentration (µg/m³) × minute ventilation (L/min) × duration (min) × 1e-3. Concentration is the source unit; AQI is derived only for display. Ventilation is a transparent fixed lookup estimate, not a physiological measurement.

Training load = RPE × duration. ACWR = 7-day mean / 28-day mean, unavailable until 28 days exist and invalid when chronic load is zero. ACWR is methodologically contested, so Breathe does not present it as a settled injury-risk rule.

## Run locally

Requires Node 24. Run `npm ci`, then `npm run dev`. Use `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build` for verification.

## Canonical live URL

GitHub Pages: https://dhineshkumar-710.github.io/breathe/
