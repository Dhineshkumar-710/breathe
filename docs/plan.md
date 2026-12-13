# Breathe implementation plan

## Understand: model interrogation and failure cases

Breathe stores PM concentrations in µg/m³. It never stores AQI as a source value. Inhaled dose is `concentration × minute ventilation × duration × 1e-3`, producing mg. The activity lookup is rest 6, walking 25, easy run 55, hard run/intervals 105, cycling 70 L/min. Training load is `RPE × duration`; ACWR is the mean of the most recent 7 daily loads divided by the mean of the most recent 28 daily loads, and is unavailable before 28 days.

Concrete failures exercised by the design:

1. A PM2.5 concentration of 35 µg/m³ during a 45-minute easy run is `35 × 55 × 45 × .001 = 86.625 mg`; treating AQI 101 as concentration would produce 249.975 mg, almost 3× too high.
2. A 7-day history with daily loads 30, 0, 20, 0, 15, 0, 10 must report ACWR unavailable, not divide by a fabricated 28-day average.
3. Twenty-eight days with all chronic loads zero must raise `ZeroChronicLoadError`, not return Infinity, NaN, or a capped value.
4. An hourly feed missing 14:00 must render a visible gap and must not interpolate a concentration for dose pricing.
5. A reading timestamped 36 hours ago may still be cached but must be labelled stale; it cannot silently appear current.
6. `2026-11-01T05:00:00Z` converted in a New York locale is 01:00 EDT, while `2026-11-01T06:00:00Z` is 01:00 EST; grouping by UTC hour would merge two local hours around DST.
7. A fixed 105 L/min lookup cannot model two athletes doing the same interval session; the UI must call it an estimate and never imply physiological precision.
8. A 0-minute session, negative concentration, negative duration, or non-finite RPE is invalid and must raise a typed error rather than produce zero by accident, NaN, Infinity, or a clamp.
9. A 200 response containing `{}` or arrays of unequal lengths is malformed and must raise a typed data error.
10. A timeout or 500 response is a fetch failure and must preserve the last valid cached data while surfacing its age.
11. ACWR exactly 0.8 and exactly 1.5 are boundary values; they must map deterministically to the documented band, not be affected by floating-point string parsing.
12. An AQI band is display-only: the same PM concentration must map to a concentration-domain band using the selected PM2.5 standard, and the dose formula must not consume the band number.

## Boundaries and exported signatures

`src/lib/types.ts`

- branded units: `Concentration`, `Minutes`, `MinuteVentilation`, `DoseMg`, `Rpe`, `TrainingLoad`, `UtcMs`, `LocalHour`, plus `Activity` and data records
- `BreatheError`, `InvalidInputError`, `InsufficientHistoryError`, `ZeroChronicLoadError`, `AirQualityHttpError`, `AirQualityTimeoutError`, `AirQualityParseError`, `StorageValidationError`

`src/lib/dose.ts`

- `ventilationFor(activity: Activity): MinuteVentilation`
- `calculateDose(input: DoseInput): DoseMg`
- `estimateSessionCost(concentration: Concentration, activity: Activity, duration: Minutes): DoseMg`

`src/lib/load.ts`

- `sessionLoad(rpe: Rpe, duration: Minutes): TrainingLoad`
- `rollingMean(loads: readonly TrainingLoad[], days: number): number`
- `calculateAcwr(dailyLoads: readonly TrainingLoad[]): number`
- `acwrBand(acwr: number): AcwrBand`

`src/lib/aqi.ts`

- `pm25Band(concentration: Concentration): AirBand`
- `bandLabel(band: AirBand): string`

`src/lib/time.ts`

- `utcToLocalHour(timestamp: UtcMs, timeZone: string): LocalHour`
- `dayWindow(anchor: UtcMs, timeZone: string): { start: UtcMs; end: UtcMs }`
- `findHourlyGaps(readings: readonly HourlyReading[]): UtcMs[]`
- `readingAge(now: UtcMs, observedAt: UtcMs): Minutes`

`src/data/airQuality.ts`

- `lookupCity(fetcher: Fetcher, query: string): Promise<City[]>`
- `fetchAirQuality(fetcher: Fetcher, location: Location, range: DateRange): Promise<AirQualityResponse>`

`src/lib/storage.ts`

- `loadState(storage: StorageLike): AppState`
- `saveState(storage: StorageLike, state: AppState): void`
- `exportState(state: AppState): string`
- `importState(raw: string): AppState`

Invalid input is always a typed error. Fetchers are injected at `src/data/` so tests use recorded fixtures and never touch the network. Storage import validates before mutation. Cached readings retain `observedAt` and `fetchedAt` so age is visible.

## Decisions

- Use PM2.5 concentration as the primary air signal because it is the model input; AQI is derived only for a readable band label.
- Use local calendar hours for the day strip, but retain UTC timestamps for identity and gap detection; this makes DST repeated hours explicit rather than silently collapsing them.
- Treat missing hours as unknown, not safe or hazardous. Recommendations require a contiguous window of valid readings.
- Mark readings stale after 24 hours and show exact age; stale data can support a cautious cached view but never masquerades as live.
- ACWR requires 28 daily buckets and throws for a zero chronic mean. The UI explains that ACWR is contested and not a settled injury-risk rule.
- The fixed ventilation table is an intentionally transparent estimate. Activity switching changes the estimate, but the UI labels it as a lookup rather than a personal measurement.
- Static SVG is the complete first-paint hero. WebGL is lazy, optional, reduced-motion aware, visibility aware, and bounded to 30 fps / 2,000 small-screen or 5,000 large-screen particles.
- Keep the first implementation dependency-light: hand-rolled SVG and CSS; Three.js is isolated to the lazy hero chunk.

## Delivery sequence

1. Scaffold, CI, root instructions, and a rendering/build-size guard.
2. Types/time, dose, load, and AQI/data with fixtures and failure tests.
3. Versioned browser storage and import/export.
4. Fixture-first UI: verdict, day strip, cost, week view, static hero, illustration, icon.
5. Lazy WebGL enhancement, live-data wiring, README, evidence, production verification and automation.

Every feature lands with normal, boundary, and failure tests. The required checks are `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`.

## Session logging decision

Logged sessions persist their date, type, duration, pace, RPE, and computed inhaled dose. For today, the selected cached hourly series is used; for a past date, the same injected Open-Meteo client requests that date’s historical hourly series. Dose is the sum of each covered hour’s concentration multiplied by the session ventilation and minutes in that hour. A missing historical hour makes the session dose unavailable rather than inventing a safe value.

## Week planner decision

The week planner is deterministic greedy assignment: filter candidate days/hours by availability, hard-session adjacency, weekly-load cap, and dose threshold in that order, then choose the lowest-dose candidate with stable day/hour tie-breaking. Sessions that have no candidate are marked `move indoors` with a reason.

## Race-day advisor decision

Race outlook is forecast-labelled only when the race date is within the forecast response; otherwise it is historical-labelled and computed from supplied recent-year calendar-date averages. The advisor reports days remaining, two taper weeks, goal-pace dose, and key-session indoor flags without presenting historical averages as forecasts.

## Pace-based ventilation decision

Running ventilation now derives from pace and body weight using the ACSM running equation: `VO2 = 0.2 × speed_m_per_min + 0.9 × speed_m_per_min × grade + 3.5` ml/kg/min. Convert to absolute L/min by multiplying by kg / 1000, then use `VE = VO2_L_per_min × 25`. Pace is constrained to 2–15 min/km, weight to 35–180 kg, and grade to 0–0.3; invalid values raise `InvalidInputError`. Walking and cycling retain transparent lookup values. The ventilatory equivalent of 25 is explicitly an approximation that varies between people.
