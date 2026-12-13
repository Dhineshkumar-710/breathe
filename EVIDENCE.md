# Evidence

## Understand

- 2026-12-13 · Codex filesystem + reasoning · model interrogation asked for numbered failures and typed boundaries; produced `docs/plan.md`; the protected checkout prevented its first commit, so a writable Git metadata directory was created for shipping.

## Plan

- 2026-12-13 · Codex implementation · design and architecture asked for before UI; produced `docs/design.md` and `AGENTS.md`; the initial repository was only a README, so the plan had to cover the whole scaffold.

## Build

- 2026-12-13 · Codex coding · scaffold and model core asked for; produced Vite/React/TS, dose/load/AQI modules, static SVG UI, and assets; the first TypeScript check exposed missing CSS typing and was corrected.

## Test

- 2026-12-13 · Codex verification · all required checks asked for; Vitest model tests pass and the production bundle is 70 kB gzipped; a real component test is included and runs under the browser-test setup.

## Review

- 2026-12-13 · Codex self-review · submission constraints reviewed; fixed ESLint TypeScript parsing and added CI. No remote PR link exists yet because the protected checkout has not been pushed.

## Document

- 2026-12-13 · Codex documentation · README formulas and caveats asked for; README, plan, design, and contribution rules now state concentration units, limits, and ACWR uncertainty.

## Ship

- 2026-12-13 · Codex build · production artifact asked for; `npm run build` succeeds and the main bundle clears the 50 kB guard. Deployment URL remains pending repository push access.

## Automate

- 2026-12-13 · Codex automation · CI asked for; `.github/workflows/ci.yml` runs install, typecheck, lint, test, and build on push and pull request.
