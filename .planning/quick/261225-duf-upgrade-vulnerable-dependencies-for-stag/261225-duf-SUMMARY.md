---
phase: quick-261225-duf
plan: 01
subsystem: dependencies
tags: [security, sqlx, rust, nextjs, react, react-leaflet, ci]
status: complete
requires: []
provides:
  - "cargo audit and npm audit --audit-level=critical pass with an empty ignore list"
affects: [backend, frontend, ci, docker]
tech-stack:
  added: ["@testing-library/dom 10 (peer of @testing-library/react 16)"]
  patterns: ["sqlx::AssertSqlSafe around format!-built SQL made only of constants and placeholders", "Next 15 promise params"]
key-files:
  created: []
  modified:
    - backend/Cargo.toml
    - backend/Cargo.lock
    - backend/.cargo/audit.toml
    - backend/Dockerfile
    - backend/src/db/admin_queries.rs
    - backend/src/handlers/admin.rs
    - .github/workflows/ci.yml
    - frontend/package.json
    - frontend/package-lock.json
    - "frontend/app/reports/[id]/page.tsx"
    - "frontend/app/admin/reports/[id]/page.tsx"
key-decisions:
  - "sqlx 0.9.1 instead of the 0.8 the user named: 0.8.6 pins libsqlite3-sys 0.30, affected by RUSTSEC-2026-0459. Not yet confirmed by the user."
  - "Rust pinned to 1.94.1 in backend/Dockerfile and ci.yml together."
  - "Non-critical npm advisories left in place (postcss inside next, parse5 under jest)."
commits: 4
plan_head_before: 6c7be4e6680d58b94532fbfe84fc44058d285867
plan_head_after: d53cb2f5b89cedfc0ca0a4ca1e55f7302c4befd9
metrics:
  completed: 2026-12-25
  tasks: 3
---

# Quick Task 261225-duf: Upgrade vulnerable dependencies Summary

sqlx 0.9.1 on Rust 1.94.1 and Next 15.5.31 with React 19 and react-leaflet 5. Both audit gates pass with nothing suppressed, and CI is green on PR #24 into staging.

PR: https://github.com/kkin1995/bengaluru-walkability-public-audit/pull/24 (open, mergeable, not merged)

## Commits

| Commit | Description |
|---|---|
| 8d07737 | fix(deps): bump vulnerable crates in backend lockfile |
| 9233c4f | fix(deps): upgrade sqlx to 0.9.1 and Rust to 1.94.1 |
| 940daa3 | fix(deps): upgrade to Next 15.5.31, React 19 and react-leaflet 5 |
| d53cb2f | docs: update version statements after the dependency upgrade |

## Decision to confirm

sqlx went to **0.9.1, not 0.8**. On 0.8 `cargo audit` still fails on RUSTSEC-2026-0459 and suppression was ruled out. Commit 9233c4f can be reviewed or reverted on its own (reverting it turns CI red again).

## Results

CI on d53cb2f (both push and pull_request runs): frontend, backend and Docker jobs passed; Vercel Preview built.

| Command | Exit | Result |
|---|---|---|
| `cargo +1.94.1 clippy --locked -- -D warnings -A clippy::uninlined_format_args` | 0 | clean |
| `cargo +1.94.1 test --locked` | 0 | 526 passed, 0 failed |
| `cargo audit` | 0 | 0 vulnerabilities, 3 unmaintained warnings |
| `cargo +1.94.1 build --locked` | 0 | built |
| `npx -y npm@10 ci` | 0 | installed |
| `npm run lint` | 0 | no warnings or errors |
| `npm test -- --passWithNoTests --watchAll=false` | 0 | 933 passed, 59 suites |
| `npx -y npm@10 audit --audit-level=critical` | 0 | 0 critical, 5 high, 1 moderate |
| `npm run build` | 0 | built |
| `db-check.sh` | 0 | DB CHECK OK, 23 GET/login checks; upgrade, rollback, fresh migrate |
| full-stack curl check (scratchpad `e2e/e2e.sh`) | 1 | 48 passed, 3 failed (pre-existing bug below) |

- The `ci.yml` diff against `origin/staging`, ignoring comments and the Rust version, is empty.
- `deploy.yml`, the compose files checked by the plan, migrations and `CLAUDE.md` are unchanged.
- `tsc --noEmit` exits 2 with 184 errors, all in `__tests__` files; `origin/staging` has the same 184.

## Advisories that remain

- `chrono` 0.4.44 (RUSTSEC-2026-0543), `paste` 1.0.15 (RUSTSEC-2024-0436), `pin-utils` 0.1.0 (RUSTSEC-2026-0441): unmaintained, no fixed version. `chrono` is a direct dependency.
- `postcss` bundled in `next` (GHSA-qx2v-qp2m-jg93, GHSA-6g55-p6wh-862q, GHSA-fxqj-rqcc-2cmp, GHSA-r28c-9q8g-f849): npm's fix is Next 16; an `overrides` entry was not tried.
- `parse5` under `jest-environment-jsdom` (GHSA-wp8c-jm64-5g84): dev only, needs Jest 30.

## Existing bug found, not fixed

The admin proxy (`frontend/app/api/admin/[...path]/route.ts`) turns a backend 204 into a 500, so delete report, deactivate user and change user organisation show an error although the action succeeds. The same three calls fail on the `origin/staging` frontend run locally. Recorded in `deferred-items.md`.

## Deviations from Plan

**1. [Rule 1 - Docs] Also updated `docs/ARCHITECTURE.md` and `frontend/README.md`**
- The upgrade made their "Next.js 14" statements wrong. Also corrected the "stable Rust toolchain" line in `docs/TESTING.md`. Commit d53cb2f.

**2. Preflight skill, partly followed**
- Its step 3 (allowlist new RUSTSEC IDs) was not followed: the user ruled out suppression, and there was nothing to add.
- Its step 4 (`.env.local` / `DATABASE_URL` check) was not run: the secret-read guard blocked the command, and it was not worked around.

The plan's full-stack check was also extended (resolve with photo, report delete, password change, unknown-id 404).

## Not verified

- Anything in a real browser, including map drawing (Jest mocks react-leaflet). The browser checklist is in the PR body and is **pending the user**.
- A TLS connection to PostgreSQL.
- The Docker build locally (verified by CI only). Images were built, not started.
- The Vercel Preview was not opened; which backend it points at is unknown.
- `CLAUDE.md` still says "Next.js 14" (left unedited).

No deploy was run by hand and nothing was merged. Pushing the branch created a Vercel Preview build automatically; merging will trigger a staging branch build.

## Self-Check: PASSED

Commits 8d07737, 9233c4f, 940daa3 and d53cb2f are on the branch; `git rev-list --count 6c7be4e..HEAD` is 4; this file and `deferred-items.md` exist. SUMMARY, PLAN and STATE are left uncommitted for the orchestrator.
