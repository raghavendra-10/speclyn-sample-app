# TripVista — Speclyn Demo Target

A deliberately small Next.js full-stack app (4 pages + 9 API endpoints) built to exercise **every Speclyn feature**: spec import, requirement extraction, repo analysis, endpoint discovery, API test generation/execution, browser tests, contract checks, flakiness tracking, defects, coverage, performance, and schema analysis.

**Live:** https://speclyn-sample-app.vercel.app

## What's inside

| Piece | Purpose in Speclyn testing |
|---|---|
| `public/openapi.json` | Spec import via URL → endpoint discovery + contract checks |
| `SRS.md` | Paste as text document → requirement extraction (FR-1…FR-12, NFR-1…2) |
| `schema.sql` | Paste into Analysis → Schema Analysis (intentionally flawed) |
| `/`, `/trips`, `/login`, `/about` | Browser test targets; `sitemap.xml` + nav links for page discovery |
| `GET/POST /api/trips`, `GET/PUT/DELETE /api/trips/{id}` | CRUD + validation testing |
| `POST /api/auth/login` | Auth flow testing (demo@tripvista.com / password123) |
| `GET /api/bookings` | Protected endpoint — needs `Bearer demo-token-123` or `x-api-key: demo-api-key-456` |
| `GET /api/flaky` | **Intentional**: fails randomly ~30% → flakiness tracking |
| `GET /api/buggy-price` | **Intentional**: violates OpenAPI contract (string price) + wrong discount math → defects |
| `GET /api/slow` | ~2.5s response → performance testing |

The API is stateless on purpose (serverless-safe): POST/PUT/DELETE validate and echo without persisting, so generated tests are deterministic across runs.

⚠️ Do not "fix" `/api/flaky` or `/api/buggy-price` — they are the test fixtures.

## Run locally

```bash
npm install
npm run dev   # http://localhost:3000
```

## Deploy

Push to GitHub, then import the repo in [Vercel](https://vercel.com/new) — zero config needed. If your deployment URL differs from `speclyn-sample-app.vercel.app`, update `public/openapi.json` (servers) and `public/sitemap.xml`.

See **TESTING-GUIDE.md** for the step-by-step Speclyn test plan with expected results.
