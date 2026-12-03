# CQC Task 2026 — UI Automation

Playwright + JavaScript test suite for [the-internet.herokuapp.com](https://the-internet.herokuapp.com), covering the 20-step CQC UI automation assignment.

## Project structure

```
data/      test data and expected values, one module per feature
fixtures/  custom test fixtures that inject page objects into tests
pages/     page objects, one class per application page
tests/     test scenarios grouped by feature
utils/     reporting helpers shared across tests
```

## Getting started

```
npm install
npx playwright install chromium
npm test
```

| Script                 | Purpose                            |
| ---------------------- | ---------------------------------- |
| `npm test`             | run the test suite (headless)      |
| `npm run test:headed`  | run the suite in a visible browser |
| `npm run report`       | open the last HTML report          |
| `npm run lint`         | run ESLint                         |
| `npm run format`       | format the sources with Prettier   |
| `npm run format:check` | verify formatting without writing  |

## Configuration

- `BASE_URL` environment variable overrides the default base URL.
- Tests run against Chromium only: the assignment does not require cross-browser coverage, and adding a browser is a one-line config change.
- `viewport: null` with `--start-maximized` fulfills the "maximize the browser window" requirement in headed runs; `--window-size` gives headless runs (where maximizing has no effect) a deterministic desktop-sized window.
- The `expect` timeout is raised to 10 s because the dynamic loading and dynamic controls pages finish their server-side delays in 3–5 s.
- The test timeout is raised to 60 s and local workers are capped at 4 because the target is a shared public demo instance with cold starts and limited capacity.

## Test case coverage

The assignment is written as a single manual test case with 20 steps, but the steps exercise fifteen independent pages that share no state. They are automated as isolated scenarios so that one failure never masks the remaining checks, tests can run in parallel, and each scenario stays readable. The only genuinely sequential steps — 2–4 (login flow) and 10–12 (same alerts page) — are kept together in their specs, and every expected result from the manual test case is asserted.

| Step  | Scenario                                                      |
| ----- | ------------------------------------------------------------- |
| 1     | `home.spec.js`                                                |
| 2–4   | `login.spec.js` (invalid login, valid login, logout)          |
| 5     | `checkboxes.spec.js`                                          |
| 6     | `dropdown.spec.js`                                            |
| 7     | `add-remove-elements.spec.js`                                 |
| 8     | `dynamic-loading.spec.js`                                     |
| 9     | `dynamic-controls.spec.js` (checkbox removal, input enabling) |
| 10–12 | `js-alerts.spec.js` (alert, confirm, prompt)                  |
| 13    | `nested-frames.spec.js`                                       |
| 14    | `windows.spec.js`                                             |
| 15    | `hovers.spec.js`                                              |
| 16    | `drag-and-drop.spec.js`                                       |
| 17    | `key-presses.spec.js`                                         |
| 18    | `tables.spec.js` (row lookup, sorting)                        |
| 19    | `upload.spec.js`                                              |
| 20    | `broken-images.spec.js`                                       |

## Conventions

- Tests contain no literals: inputs and expected values live in `data/`, routes and locators in `pages/`.
- Page objects expose locators for atomic interactions and provide methods for compound flows (login, dialog handling, bulk clicks) and for browser-level concerns (opening, counting and closing tabs), so tests contain no selectors, waits or browser plumbing; the only direct page usage in specs is web-first URL and title assertions, applied the same way everywhere.
- The flash notification locator lives in `BasePage` because the application renders the `#flash` component globally, not on one specific page.
- Assertion logic shared within a single spec lives in a local helper registered with the `playwright/expect-expect` lint rule (see `expectCheckboxStates`).
- All waiting is condition-based through web-first assertions; the suite contains no fixed timeouts or step counters.
- The upload scenario uses the fixture file committed at `data/files/test_upload.txt`; the expected uploaded name is derived from that path instead of being duplicated.
- The broken-images check polls image natural widths via `expect.poll`, making the assertion immune to image-loading races; the page screenshot is saved and attached to the HTML report by the `utils/` helper, which owns the report plumbing and derives the file name from the test title.
