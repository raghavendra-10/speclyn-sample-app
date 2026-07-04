# Speclyn End-to-End Testing Guide (with TripVista)

How to verify every Speclyn feature against this app, in order, with the **expected result** for each step so you can compare with what you actually see.

**Before starting:**
1. Deploy this repo to Vercel → note the URL (assumed: `https://speclyn-sample-app.vercel.app`).
2. Verify the target works: open `https://speclyn-sample-app.vercel.app/api/health` → you should see `{"status":"ok","service":"tripvista","version":"2.0.0"}`.
3. Make sure the latest Speclyn (API + web + workers) is deployed.

**Demo credentials used throughout:**
- Login: `demo@tripvista.com` / `password123`
- Bearer token: `demo-token-123`
- API key: `demo-api-key-456`

---

## 1. Setup Wizard

**Steps:** Speclyn → Projects → New Project.
1. Step 1: name `TripVista Demo`, any description → **Create Project**.
2. Step 2 (Documents): add URL `https://speclyn-sample-app.vercel.app/openapi.json` (type Auto or Swagger). Also paste the full text of `SRS.md` as a text document named `TripVista SRS`.
3. Step 3 (Environments): add environment `Production` = `https://speclyn-sample-app.vercel.app`. Add credential `Demo API Key`, type **API Key**, value `demo-api-key-456`. Add credential `Demo Bearer`, type **Bearer Token**, value `demo-token-123`.
4. Step 4: Review → Open Project.

**Expected:**
- ✅ Project is created immediately after step 1 (URL shows `?projectId=...&step=2`); refreshing the page keeps your progress.
- ✅ Both documents appear with status `pending` → `parsing…` → `done` within ~1–2 minutes (poll updates automatically).
- ✅ The SRS document shows a requirement count (~14: FR-1…FR-12 + NFR-1…2) once done.
- ✅ Review page shows 2 documents, 1 environment, 2 credentials.

## 2. Requirement Extraction (Requirements page)

**Steps:** Project → Requirements.

**Expected:**
- ✅ ~14 requirements in **accordions grouped by type** (e.g. functional / non_functional), largest group open by default, high-priority counts on group headers.
- ✅ Groups show 10 rows + "Show more" if larger; a "Load more" button appears only if you exceed 50 total.
- ✅ Semantic search for `authentication` returns FR-7 (login) and FR-8 (protected bookings) with similarity %.
- ✅ Titles match the SRS: health check, list trips, create trip validation, etc.

## 3. Endpoint Discovery from Spec (Endpoints page)

**Steps:** Project → Endpoints (after documents finish parsing).

**Expected:**
- ✅ 9 endpoints discovered from openapi.json: `GET /api/health`, `GET+POST /api/trips`, `GET+PUT+DELETE /api/trips/{id}`, `POST /api/auth/login`, `GET /api/bookings`, `GET /api/flaky`, `GET /api/buggy-price`, `GET /api/slow`.

## 4. Repository Connect + Repo Analysis

**Steps:** Project → Repositories → **Connect GitHub** → authorize → pick `speclyn-sample-app` → Connect. (Or Manual Token with the repo URL + a GitHub PAT.)

**Expected:**
- ✅ OAuth redirects back to Speclyn with a repo picker; connected repo shows status `pending` → `analyzing` → `connected`.
- ✅ Stack detected: TypeScript / Next.js.
- ✅ Endpoint count on the repo row roughly matches the 9 API routes (route extraction from `app/api/**/route.ts`).

## 5. API Test Run (Execute page — the big one)

**Steps:** Project → Execute → API Tests tab.

**Expected before running:**
- ✅ Base URL is **prefilled with `https://speclyn-sample-app.vercel.app`** (your default environment) — NOT jsonplaceholder.

**Run:** click **Run Tests**.

**Expected during the run:**
- ✅ Status `generating` with an indeterminate bar (test generation takes a few minutes on first run).
- ✅ When execution starts, the counter shows a **stable total from the first second** (e.g. `0/18`), not a creeping `10/11 → 11/12`.
- ✅ Steps appear ~4 at a time (parallel execution), each flipping from spinner → ✓/✗ with duration.
- ✅ **Navigate to another page and come back mid-run** → the full log is still there (restored from the server), same counts, and live updates continue. This was the old "stream disappeared" bug.
- ✅ Run History shows the running row with a spinner and live counts like `7/18 done · 6 passed · 1 failed` — NOT `0 tests 0 passed 0 failed`.

**Expected results when finished:**
- ✅ Most tests pass (health, trips CRUD, login, bookings with credentials).
- ❌ Tests against `/api/buggy-price` **fail** (string price / wrong discount 162 ≠ 180) — this is correct behavior; the app is buggy on purpose.
- ❓ Tests against `/api/flaky` fail ~30% of the time — rerun and watch it flip.
- ✅ Failed steps expand on click to show the error message.
- ✅ Contract check lines (`[Contract] ...`) appear; `/api/buggy-price` shows **non-compliant** (price type mismatch).

## 6. Defects page

**Steps:** Project → Defects, after a run with failures.

**Expected:**
- ✅ A defect exists for the buggy-price failure with an AI classification (product bug / assertion failure category, not "environment issue").
- ✅ Flaky endpoint failures classified differently (transient/infra-style category).

## 7. Coverage page

**Steps:** Project → Coverage, after at least one full run.

**Expected:**
- ✅ Summary cards: total/covered/failing/gaps; coverage bar with %.
- ✅ Requirements Matrix is **paginated (15/page)** with a status filter dropdown.
- ✅ FR-9 (pricing/discount) shows **Failing** (red); most others **Covered** (green).
- ✅ Requirements with tests show a **"Run tests" button on hover** → click it → banner "Test run started" with a **Watch live →** link → the Execute page shows a run with only that requirement's tests (small total, no regeneration wait).
- ✅ After 2+ runs: Pass Rate Trend chart renders; `/api/flaky`'s test eventually appears under **Flaky Tests**.
- ✅ Gap analysis lists requirements without tests (e.g. UI-only ones like FR-12), capped at 8 with Show more.

## 8. Browser Tests

**Steps:** Execute → Browser Tests tab.
1. Base URL should already be prefilled.
2. Click **Discover pages**.
3. Run Browser Tests.

**Expected:**
- ✅ Discover fills the textarea with `/`, `/trips`, `/login`, `/about` (from sitemap.xml + homepage nav links; "N from your repo" appears if the GitHub repo is connected).
- ✅ Run generates Playwright tests (AI explores each page) — slower than API runs; steps stream in the same log.
- ✅ Login-page tests pass using data-testids (`email-input`, `password-input`, `login-submit`, `login-message`); trips page asserts 4 trips render.

## 9. Performance (k6)

**Steps:** Execute → Performance tab → RPS 50, duration 30 → Generate k6 Script.

**Expected:**
- ✅ A k6 script covering the endpoints appears with a Download button. If you run it locally (`k6 run script.js`), `/api/slow` shows ~2.5s p95 while others are fast.

## 10. Analysis page (live progress)

**Steps A (code):** Project → Analysis → Code Analysis tab → language **TypeScript** → Analyze Code (repo must be connected).

**Expected:**
- ✅ A **live banner appears: "Analyzing repository — X of Y files" with a moving progress bar and "issues so far"** — updating in real time without refresh (this is the new live-analysis feature).
- ✅ Run completes with findings; expect it to flag things like the hardcoded demo token/API key in `lib/data.ts` (hardcoded_secret category).

**Steps B (schema):** Schema Analysis tab → paste the contents of `schema.sql` → Analyze Schema.

**Expected:**
- ✅ Findings include: plaintext `password` column, unencrypted `ssn` (PII/HIPAA), `bookings` missing primary key, missing foreign keys `trip_id`/`user_id`, missing indexes, `status` without constraint. Severity filters work.

## 11. Schedules

**Steps:** Project → Schedules → create a schedule (e.g. every day 09:00).

**Expected:** ✅ Schedule saved and listed; at the scheduled time a new run appears in Execute → Run History.

## 12. Outbound Webhooks

**Steps:** Project → Settings → Webhooks → add a URL from https://webhook.site, events `run_completed, defect_created`. Run tests again.

**Expected:** ✅ webhook.site receives a signed POST (`X-Speclyn-Event: run_completed`, HMAC signature header if you set a secret) with run summary JSON; a `defect_created` event arrives when the buggy-price defect is created.

## 13. Push-triggered runs (SCM webhook)

**Steps:** In the GitHub repo → Settings → Webhooks → add `https://<speclyn-api>/api/v1/webhooks/scm/github` (JSON). Push any commit (e.g. edit README).

**Expected:** ✅ Speclyn receives the push and triggers re-analysis/run for the connected project (check Activity/Run History for a new entry shortly after the push).

## 14. Dashboard & Activity

**Expected after all the above:** ✅ Dashboard cards populated (runs, pass rate, coverage trend sparkline); Activity feed lists document uploads, runs, analyses in order.

---

## Quick reference: intentional behaviors (don't "fix" these)

| Endpoint | Behavior | What it proves in Speclyn |
|---|---|---|
| `GET /api/buggy-price` | `price` is a string; `discountedPrice` = 162 (should be 180) | Contract violation + real defect + FR-9 failing coverage |
| `GET /api/flaky` | 500 on ~30% of calls | Flakiness detection over multiple runs |
| `GET /api/slow` | Always ~2.5s | Performance testing / NFR-1 |
| `GET /api/bookings` without auth | 401 | Credential injection works when tests pass with creds |
