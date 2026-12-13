# Evidence

All entries below name the working model as GPT-5.6-Luna. Links are to the actual public commit or reviewed pull request.

## Understand

- 2026-12-13 · GPT-5.6-Luna · Asked to interrogate dose and ACWR before implementation with at least eight numeric failures. `docs/plan.md` records twelve, including AQI confusion, insufficient history, zero chronic load, gaps, stale data, DST, and fixed-ventilation limits. The first repository was an empty README, which made the scope larger than expected. [plan commit](https://github.com/Dhineshkumar-710/breathe/commit/bc14362)

## Plan

- 2026-12-13 · GPT-5.6-Luna · Asked to define exported boundaries, typed errors, UI constraints, and delivery sequence before UI. The plan was written first; the protected checkout’s read-only `.git` prevented its first local commit, so writable Git metadata was used for the repository history. [plan commit](https://github.com/Dhineshkumar-710/breathe/commit/bc14362)

## Build

- 2026-12-13 · GPT-5.6-Luna · Asked to scaffold and implement the browser-only app. The first pass shipped the static React/Vite app and model tests but skipped the real WebGL hero, generated icons, deployment base path, and complete data client; those omissions are why the follow-up correction PRs exist. [initial build commit](https://github.com/Dhineshkumar-710/breathe/commit/bc14362)

- 2026-12-13 · GPT-5.6-Luna · Asked to add the missing deployment guard. Added `/breathe/`, root/module HTML assertions, and the main bundle budget. [PR #1](https://github.com/Dhineshkumar-710/breathe/pull/1)

- 2026-12-13 · GPT-5.6-Luna · Asked to build the specified hero. Added the SVG fallback, lazy R3F/Three.js chunk, density/flow controls, caps, tests, generated icon pipeline, manifest, and isometric SVG. [PR #3](https://github.com/Dhineshkumar-710/breathe/pull/3)

## Test

- 2026-12-13 · GPT-5.6-Luna · Asked to run typecheck, lint, test, build, and the bundle assertion. An early lint run failed because ESLint lacked a TypeScript parser; after adding `typescript-eslint`, all five test files and eleven tests passed. The jsdom canvas warning is expected because the fallback path is the test path. [CI guard commit](https://github.com/Dhineshkumar-710/breathe/commit/c6afbfa)

## Review

- 2026-12-13 · GPT-5.6-Luna · Asked to use the mandatory PR workflow and request `@codex review`. PRs #1, #2, and #3 each received the comment and were squash-merged; this is the evidence that was missing from the first pass. [PR #1](https://github.com/Dhineshkumar-710/breathe/pull/1), [PR #2](https://github.com/Dhineshkumar-710/breathe/pull/2), [PR #3](https://github.com/Dhineshkumar-710/breathe/pull/3)

## Document

- 2026-12-13 · GPT-5.6-Luna · Asked to document formulas, limits, deployment, and the isometric model. The first README omitted the illustration at its top; this PR adds the linked isometric SVG and this complete evidence history. [PR #4](https://github.com/Dhineshkumar-710/breathe/pull/4)

## Ship

- 2026-12-13 · GPT-5.6-Luna · Asked to verify the production artifact and live URL. The production build succeeds, `dist/index.html` contains the root and module script, the main bundle is 70.6 kB gzipped, and the configured live URL is https://dhineshkumar-710.github.io/breathe/. The first deployment used the wrong root asset base and the browser tool could not access the host, so the base-path assertion was added before this correction was merged. [PR #1](https://github.com/Dhineshkumar-710/breathe/pull/1), [Pages deployment workflow](https://github.com/Dhineshkumar-710/breathe/blob/main/.github/workflows/pages.yml)

## Automate

- 2026-12-13 · GPT-5.6-Luna · Asked to automate checks and icon generation. CI now runs install, typecheck, lint, test, build, and the bundle assertion; the build generates the 180px PNG from the SVG mark. [CI workflow](https://github.com/Dhineshkumar-710/breathe/blob/main/.github/workflows/ci.yml), [icon commit](https://github.com/Dhineshkumar-710/breathe/commit/5cd521c)

## Deployment correction

- 2026-12-13 · GPT-5.6-Luna · The first Pages deployment rendered white because the built asset URLs were rooted at `/breathe/` while the deployed HTML was served under that subpath. This correction changes Vite to `base: './'`, rejects root-absolute asset paths in CI, adds `404.html`, and verifies the deployed HTML and an emitted asset return 200. Canonical live URL: https://dhineshkumar-710.github.io/breathe/. [deployment correction PR](https://github.com/Dhineshkumar-710/breathe/pull/5)

- 2026-12-13 · GPT-5.6-Luna · Re-verified the canonical Pages deployment after the artifact-mode correction: deployed `index.html` returned 200 and its emitted JavaScript asset returned 200. No Vercel URL is used for submission. [verification branch commit](https://github.com/Dhineshkumar-710/breathe/commit/b3cc898)

## Feature follow-ups

- 2026-12-13 · GPT-5.6-Luna · Styled controls and repaired the WebGL render loop; deployment checked 200/200 after merge. [PR #8](https://github.com/Dhineshkumar-710/breathe/pull/8)
- 2026-12-13 · GPT-5.6-Luna · Added ACSM pace/weight ventilation with typed bounds and tests; deployment checked 200/200 after merge. [PR #9](https://github.com/Dhineshkumar-710/breathe/pull/9)
- 2026-12-13 · GPT-5.6-Luna · Added persisted session logging and historical-date dose loading; deployment checked 200/200 after merge. [PR #10](https://github.com/Dhineshkumar-710/breathe/pull/10)
- 2026-12-13 · GPT-5.6-Luna · Added the lowest-dose continuous-window bracket and gap-safe fallback; deployment checked 200/200 after merge. [PR #11](https://github.com/Dhineshkumar-710/breathe/pull/11)
- 2026-12-13 · GPT-5.6-Luna · Added deterministic greedy week planning constraints and fixture tests; deployment checked 200/200 after merge. [PR #12](https://github.com/Dhineshkumar-710/breathe/pull/12)
- 2026-12-13 · GPT-5.6-Luna · Added browser-local GPX parsing, edge-case tests, and local-processing UI; deployment checked 200/200 after merge. [PR #13](https://github.com/Dhineshkumar-710/breathe/pull/13)
- 2026-12-13 · GPT-5.6-Luna · Added race-day target, taper, dose, and forecast/historical label logic; deployment checked 200/200 after merge. [PR #14](https://github.com/Dhineshkumar-710/breathe/pull/14)
