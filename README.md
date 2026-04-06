# Playwright automation

TypeScript end-to-end tests with [Playwright](https://playwright.dev/) and [Yarn](https://yarnpkg.com/).

## Structure

| Path | Purpose |
| --- | --- |
| `tests/` | Spec files (`*.spec.ts`) |
| `fixtures/` | Shared `test.extend` fixtures and exports used by specs |
| `pages/` | Page Object Model base and per-page classes |
| `playwright.config.ts` | Playwright configuration |

## Prerequisites

- Node.js (LTS recommended)
- [Corepack](https://nodejs.org/api/corepack.html) enabled: `corepack enable`

## Setup

```bash
yarn install
yarn playwright install
```

## Scripts

| Command | Description |
| --- | --- |
| `yarn test` | Run all tests |
| `yarn test:ui` | Interactive UI mode |
| `yarn test:headed` | Run with visible browser |
| `yarn test:debug` | Step through with Playwright Inspector |
| `yarn report` | Open the last HTML report |
| `yarn codegen` | Launch codegen to record selectors |

## CI

GitHub Actions runs tests on push and pull requests to `main` / `master` (see `.github/workflows/playwright.yml`).
