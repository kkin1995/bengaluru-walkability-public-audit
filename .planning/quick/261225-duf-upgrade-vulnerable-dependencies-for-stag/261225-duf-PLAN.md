---
phase: quick-261225-duf
plan: 01
type: execute
wave: 1
depends_on: []
files_modified:
  - backend/Cargo.toml
  - backend/Cargo.lock
  - backend/.cargo/audit.toml
  - backend/Dockerfile
  - backend/src/db/admin_queries.rs
  - backend/src/handlers/admin.rs
  - .github/workflows/ci.yml
  - frontend/package.json
  - frontend/package-lock.json
  - frontend/tsconfig.json
  - frontend/next-env.d.ts
  - frontend/app/reports/[id]/page.tsx
  - frontend/app/reports/[id]/__tests__/page.test.tsx
  - frontend/app/admin/reports/[id]/page.tsx
  - frontend/app/admin/reports/[id]/__tests__/page.test.tsx
  - frontend/app/admin/reports/page.tsx
  - frontend/app/admin/users/page.tsx
  - frontend/app/admin/components/*.tsx
  - README.md
  - CONTRIBUTING.md
  - docs/TESTING.md
  - docs/GETTING-STARTED.md
autonomous: true
requirements: [QUICK-261225-duf]

must_haves:
  truths:
    - "cargo audit exits 0 with an empty ignore list in backend/.cargo/audit.toml"
    - "npm audit --audit-level=critical exits 0 from a lockfile that npm 10 can npm ci"
    - "The new backend starts on a database migrated by the current staging code, and on an empty one"
    - "Citizens can submit a photo report and open its public page; admins can log in and open every admin page"
    - "All three CI jobs pass on the PR into staging, with no CI check removed or loosened"
  artifacts:
    - path: "backend/Cargo.toml"
      provides: "sqlx 0.9.1 with explicit rustls/ring features; argon2 std feature"
      contains: "tls-rustls-ring-webpki"
    - path: "backend/.cargo/audit.toml"
      provides: "Empty advisory ignore list"
    - path: "frontend/package.json"
      provides: "next 15.5.31, react 19, react-leaflet 5"
      contains: "15.5.31"
  key_links:
    - from: "backend/Dockerfile"
      to: ".github/workflows/ci.yml"
      via: "same Rust version, 1.94.1"
      pattern: "1\\.94\\.1"
    - from: "frontend/app/reports/[id]/page.tsx"
      to: "backend GET /api/reports/:id"
      via: "awaited params promise supplies the id"
      pattern: "await params"
---

<objective>
Upgrade the vulnerable frontend and backend dependencies so CI goes green on staging, and open a PR into staging.

Purpose: CI on staging is red because `cargo audit` reports 11 vulnerabilities and `npm audit` reports 1 critical.
Output: four code commits plus one docs commit on fix/deps-audit-upgrade, a PR into staging with green CI, and a browser checklist.
</objective>

<decision_to_surface>
**sqlx goes to 0.9.1, not the 0.8 the user named. The user has not confirmed this.**

- sqlx 0.8.6 (the last 0.8) requires `libsqlite3-sys ^0.30.1`. RUSTSEC-2026-0459 needs >= 0.39.0. On 0.8 `cargo audit` still fails with that one vulnerability, and trimming sqlx features does not take it out of Cargo.lock.
- sqlx 0.9.1 resolves `libsqlite3-sys` 0.40.0. It needs Rust >= 1.94, so the pin moves 1.88 -> 1.94.1 in backend/Dockerfile and ci.yml together.
- It also makes all 6 existing entries in backend/.cargo/audit.toml unnecessary.
- If the user wants 0.8 only: CI stays red on RUSTSEC-2026-0459, because suppressing it is ruled out.

State this in the PR description and the SUMMARY. The sqlx change is its own commit so it can be reviewed or reverted alone.
</decision_to_surface>

<execution_context>
@~/.claude/gsd-core/workflows/execute-plan.md
@~/.claude/gsd-core/templates/summary.md
</execution_context>

<context>
@CLAUDE.md
@.github/workflows/ci.yml

Checkout root: /home/karankinariwala/KARAN/1-Projects/Active/bwpa-deps-upgrade. Paths below are relative to it, and commands assume it is the cwd.

**Observed while planning, in throwaway copies (nothing in the worktree was changed):**
- Baseline: backend 251 lib + 251 bin + 24 integration tests pass; frontend 933 tests pass.
- Lockfile bumps alone do not clear `cargo audit`; the rustls, webpki and sqlite findings come from sqlx.
- With sqlx 0.9.1 on Rust 1.94.1: clippy clean, same test counts pass, `cargo audit` reports 0 vulnerabilities with no ignore list.
- With next 15.5.31 / react 19 / react-leaflet 5: lint passes, the critical audit gate passes, and 2 of 933 tests fail until Task 2's test fix.
- Next 15 behaviour checked at runtime: /admin/login returns 200 (no redirect loop), and all admin pages return 200 after login.

**Tools already set up in P=/tmp/claude-1000/s/257406605344/scratchpad:**
- `. $P/rust-env.sh` puts cargo on PATH, with toolchains 1.88.0, 1.94.1 (clippy) and stable, plus cargo-audit.
- `$P/mamba/root/envs/pg` is a rootless PostgreSQL 16 + PostGIS 3.4 from conda-forge.
- `$P/plan-probe/db-check.sh <new-server-binary> <repo-root> [keep]` migrates a fresh DB with the origin/staging binary (`server-old`), starts the new binary on it, submits a photo, then compares 23 GET/login checks across both binaries by status and response size. It does not compare content, and it does not cover admin writes. `keep` leaves Postgres on 55432 and the API on 3101 running. Admin login there: admin@example.com / probe-password-123.

**/tmp is a small tmpfs with a quota that planning hit twice.** Keep build output on disk: use the default backend/target and frontend/.next (both gitignored), and do not set CARGO_TARGET_DIR to /tmp. On "Disk quota exceeded", delete only files you created.

**Git:** follow the CLAUDE.md preflight and pre-commit checklist. Stage files by name. Do not commit anything under .planning; the orchestrator does that. Do not edit CLAUDE.md, .github/workflows/deploy.yml, or any docker-compose file.
</context>

<tasks>

<task type="auto">
  <name>Task 1: Clear cargo audit (lockfile bumps, then sqlx 0.9.1 on Rust 1.94.1)</name>
  <files>backend/Cargo.toml, backend/Cargo.lock, backend/.cargo/audit.toml, backend/Dockerfile, backend/src/db/admin_queries.rs, backend/src/handlers/admin.rs, .github/workflows/ci.yml</files>
  <action>
**Commit 1, lockfile only, still on Rust 1.88.0 and sqlx 0.7.** Use targeted updates, not a blanket `cargo update`, to keep the diff reviewable. First `cargo update --precise 2.5.9 url` (a plain `-p url` leaves it at 2.5.8 without an error). Then `cargo update` naming: cookie, crossbeam-epoch, serde_json, anyhow, rustix, tokio, pin-project-lite, spin@0.9.8, rand@0.9.2, futures, futures-util. Run clippy and tests with `cargo +1.88.0 ... --locked`. If a bumped crate needs a newer compiler, hold that one back with `--precise` to the newest version that builds, and move the rest of its bump into commit 2.

**Commit 2, sqlx and Rust together** (sqlx 0.9 does not build on 1.88):
- backend/Cargo.toml: sqlx to "0.9.1" with features postgres, runtime-tokio, tls-rustls-ring-webpki, uuid, chrono. The combined runtime-tokio-rustls feature no longer exists. Choose the ring variant because the Dockerfile is already set up to compile ring with clang.
- backend/Cargo.toml: argon2 gains the "std" feature. Without it `OsRng` no longer resolves in admin_seed.rs and handlers/admin.rs, since sqlx used to switch it on indirectly. This keeps the same OS random source.
- sqlx 0.9 rejects non-static SQL strings unless wrapped in `sqlx::AssertSqlSafe`. Nine call sites pass a `format!`-built string: seven in admin_queries.rs, two in handlers/admin.rs. Before wrapping each one, read how its string is built and confirm that only constants, fixed fragments and `$n` placeholders go into it, with every user value bound. If any site interpolates user input, do not wrap it: rewrite it to use a bind and report it as a finding. Leave a one-line comment at each site saying why it is safe.
- backend/.cargo/audit.toml: remove all six ignore entries and their explanations, leaving an empty ignore list and the header that explains the format. If `cargo audit` then fails, fix the dependency; do not put an entry back.
- backend/Dockerfile: base image rust:1.94.1-slim-bookworm.
- .github/workflows/ci.yml: toolchain action ref and step name to 1.94.1. Correct the two comments that cite sqlx 0.7.4 and Rust 1.88. Leave every `run:` command as it is.

Run `cargo update -w` under 1.94.1 so the lockfile picks up only what the manifest change needs.
  </action>
  <verify>
    <automated>. /tmp/claude-1000/s/257406605344/scratchpad/rust-env.sh && (cd backend && cargo +1.94.1 clippy --locked -- -D warnings -A clippy::uninlined_format_args && cargo +1.94.1 test --locked && cargo audit && cargo +1.94.1 build --locked) && bash /tmp/claude-1000/s/257406605344/scratchpad/plan-probe/db-check.sh "$PWD/backend/target/debug/server" "$PWD"</automated>
    <automated>test "$(grep -cE '^\s*"RUSTSEC' backend/.cargo/audit.toml)" = 0   # [HEAD=6 EXPECT==0]</automated>
    <automated>grep -q '1\.94\.1' backend/Dockerfile && test "$(grep -c 'rust-toolchain@1\.94\.1' .github/workflows/ci.yml)" = 1   # [HEAD=0 EXPECT==1]</automated>
  </verify>
  <done>Clippy, all 526 backend tests and cargo audit pass on 1.94.1 with an empty ignore list. db-check.sh prints "DB CHECK OK". The Rust version matches in the Dockerfile and ci.yml. Two commits exist. chrono, paste and pin-utils remain as "unmaintained" warnings, which do not fail CI; record them.</done>
</task>

<task type="auto">
  <name>Task 2: Move the frontend to Next 15.5.31, React 19 and react-leaflet 5</name>
  <files>frontend/package.json, frontend/package-lock.json, frontend/tsconfig.json, frontend/next-env.d.ts, frontend/app/reports/[id]/page.tsx, frontend/app/reports/[id]/__tests__/page.test.tsx, frontend/app/admin/reports/[id]/page.tsx, frontend/app/admin/reports/[id]/__tests__/page.test.tsx, frontend/app/admin/reports/page.tsx, frontend/app/admin/users/page.tsx, frontend/app/admin/components/*.tsx, .github/workflows/ci.yml</files>
  <action>
**Packages.** Use `npx -y npm@10` for every install, because CI and the Dockerfile run Node 20 with npm 10. Never pass --force or --legacy-peer-deps.
- Dependencies: next 15.5.31 exact (15.5.31 is the current 15.x patch and meets the requested >=15.5.28), react and react-dom ^19, react-leaflet ^5 (it requires React 19).
- Dev dependencies: eslint-config-next 15.5.31 exact, @types/react and @types/react-dom ^19, @testing-library/react ^16, @testing-library/dom ^10 (now a required peer).
- Leave leaflet, leaflet.heat, recharts, lucide-react and jest alone; their peer ranges already accept React 19.
- Install in one pass so peers resolve together, then run a plain `npm audit fix` for in-range fixes.

**Code.** Next 15 passes `params` and `searchParams` as promises:
- app/reports/[id]/page.tsx (server component): type params as a Promise and await it before the fetch.
- app/admin/reports/[id]/page.tsx (client component): type params as a Promise and unwrap it with React's `use`.
- app/admin/reports/page.tsx and app/admin/users/page.tsx: change only the PageProps types to promises. Neither page reads those props.
- React 19 removed the global JSX namespace. In the 19 files under app/admin/components that use `JSX.Element`, add a type import of JSX from "react". Keep any "use client" line first.
- Keep the tsconfig.json and next-env.d.ts changes that Next writes itself.

No change is needed for `cookies()`/`headers()` (already awaited), the admin proxy route (already awaits params), or page fetch caching (the server pages already set `revalidate` or `no-store`). The admin proxy route sets neither; Next 15 does not cache such fetches by default, which is what admin data needs.

**Tests.** Keep every existing assertion.
- Both page test files: pass params as a resolved promise. For the client page, render inside an async `act` so `use` can resolve.
- Two hero-image tests in the public report page fail because newer Testing Library gives an `alt=""` image the role "presentation" instead of "img". Query that role; keep the src assertions unchanged, and leave the component's alt text alone.

**ci.yml.** Replace the npm audit comment that says the project is pinned to Next 14 with one describing what is left now. Keep the command and its level.

Build failures in `next/font` that mention Google Fonts were transient during planning: rerun before investigating.

Commit as one frontend commit, since the package and code changes do not build separately.
  </action>
  <verify>
    <automated>cd frontend && npx -y npm@10 ci && npm run lint && npm test -- --passWithNoTests --watchAll=false && npx -y npm@10 audit --audit-level=critical && NEXT_OUTPUT=standalone INTERNAL_API_URL=http://127.0.0.1:3101 npm run build</automated>
    <automated>cd frontend && T=$(mktemp) && { npx tsc --noEmit > "$T"; rc=$?; test $rc -eq 0 -o $rc -eq 2; } && ! grep 'error TS' "$T" | grep -v '__tests__'   # existing type errors in test files are out of scope</automated>
  </verify>
  <done>npm ci under npm 10, lint, all 933 tests, the critical audit gate and the production build pass. There are no type errors outside test files. Remaining non-critical npm advisories are recorded for the PR.</done>
</task>

<task type="auto">
  <name>Task 3: Run the full stack locally, correct the docs, open the PR and see CI green</name>
  <files>README.md, CONTRIBUTING.md, docs/TESTING.md, docs/GETTING-STARTED.md</files>
  <action>
**Local end-to-end run.** Start the API with `db-check.sh <binary> <repo> keep`. Start the standalone frontend build on port 3100 with INTERNAL_API_URL=http://127.0.0.1:3101, after copying frontend/.next/static into the standalone folder. Using curl through port 3100, confirm:
- /, /map, /report and /stats return 200; /reports redirects to /; /admin redirects to /admin/login, which returns 200.
- Login through /api/admin/auth/login sets the cookie, and each admin page then returns 200, including /admin/reports/[id] for a real report.
- The public page for a submitted report returns 200 and contains its photo URL; an unknown id returns 404.
- Admin writes, which db-check.sh does not cover: change a report's status to in_progress, create a user, change that user's organisation, deactivate the user, change the display name, export CSV. These run through the rewrapped queries and sqlx transactions.
Stop only the processes you started.

**Docs commit.** Correct the version statements: README.md (SQLx, Next.js, react-leaflet), CONTRIBUTING.md and docs/TESTING.md (the reason for the critical audit level), docs/GETTING-STARTED.md (minimum Rust, Next.js Node note). Leave historical documents alone. CLAUDE.md also says "Next.js 14"; do not edit it, just report it.

**PR.** Push fix/deps-audit-upgrade and open a PR with base `staging` using gh. The user asked for this PR. Do not merge it, and do not run the Deploy workflow. The PR body covers: what changed; the sqlx 0.9.1 decision and why 0.8 was not enough; advisories that remain, with the reason for each; what was tested locally and what was not; the browser checklist below; the attribution line from the session instructions.

Two things to state plainly in the PR body and SUMMARY:
- The repository's Vercel integration builds a Preview deployment on every push, so pushing this branch creates one without anyone deploying. Merging also triggers a build of the staging branch.
- The jest suite replaces react-leaflet with a mock, so no automated check draws a real map. The maps need the browser check.

**CI.** Wait for the run with `gh pr checks --watch`. The Docker build can only be verified here, because there is no local Docker access. Fix real failures at their cause. Never add an ignore, lower an audit level, skip a step or delete a test to get a pass. If an advisory published since this plan has no fix, stop and report it.

**Browser checklist** (Preview or staging; also check the console for errors):
- Maps: /map loads tiles and pins; popups open; heatmap and ward boundaries toggle; leaving and returning does not show "Map container is already initialized". Repeat on a phone.
- Report upload: a photo with GPS sets the pin; a photo without GPS lets you place one; dragging or tapping moves it; submitting shows the success card; the public report page shows the photo.
- Admin: log in, refresh and stay logged in, log out; list filters and pagination; report detail with its map; change status; resolve with a photo; assign an organisation; /admin/reports/map; analytics charts and ward map; create and deactivate a user; change password; CSV and GeoJSON export; dark mode.
  </action>
  <verify>
    <automated>B=$(mktemp) && git show origin/staging:.github/workflows/ci.yml > "$B" && diff <(grep -vE '^\s*#' "$B" | sed 's/1\.88\.0/RUST/; s/1\.88/RUST/') <(grep -vE '^\s*#' .github/workflows/ci.yml | sed 's/1\.94\.1/RUST/')</automated>
    <automated>git diff --quiet origin/staging -- .github/workflows/deploy.yml docker-compose.yml docker-compose.production-server.yml docker-compose.staging-server.yml backend/migrations CLAUDE.md</automated>
    <automated>gh pr checks fix/deps-audit-upgrade --watch</automated>
    <human-check>The user works through the browser checklist for maps, report upload and admin.</human-check>
  </verify>
  <done>A PR from fix/deps-audit-upgrade into staging is open and unmerged. The frontend, backend and Docker jobs are green. Apart from comments and the Rust version, ci.yml matches origin/staging. The PR body lists remaining advisories, the sqlx decision and the browser checklist.</done>
</task>

</tasks>

<threat_model>
## Trust Boundaries

| Boundary | Description |
|----------|-------------|
| browser -> Next.js / Axum | Untrusted uploads, filters and credentials |
| Axum -> PostgreSQL | SQL built partly with `format!` |
| package registries -> build | Third-party code enters the images |

## STRIDE Threat Register

| Threat ID | Category | Component | Severity | Disposition | Mitigation Plan |
|-----------|----------|-----------|----------|-------------|-----------------|
| T-duf-01 | Tampering | 9 `AssertSqlSafe` call sites | high | mitigate | Read how each string is built before wrapping; rewrite with binds if user input is interpolated |
| T-duf-02 | Denial of service | sqlx::migrate! on the existing staging DB | high | mitigate | db-check.sh starts the new binary on a DB migrated by the old one, then the old binary again |
| T-duf-03 | Spoofing | middleware.ts and admin layout under Next 15 | high | mitigate | Task 3 checks the unauthenticated redirect and the login flow against a production build |
| T-duf-04 | Tampering | Audit gates | high | mitigate | Ignore list emptied; ci.yml diffed against origin/staging |
| T-duf-05 | Information disclosure | Unmaintained crates and non-critical npm advisories | low | accept | Listed in the PR; they do not fail CI |
| T-duf-SC | Tampering | npm/cargo installs | high | mitigate | Upgrades of packages already in use; the only new direct entry is @testing-library/dom, the official peer of @testing-library/react. Lockfiles committed; CI installs with npm ci |
</threat_model>

<verification>
- Every `<automated>` command above passes from the checkout root.
- CI on the PR is green for all three jobs.
- `git status --short` shows no changes outside files_modified and .planning.
</verification>

<success_criteria>
- `cargo audit` and `npm audit --audit-level=critical` pass with no advisory suppressed.
- Tests, lint, frontend build, backend build and the Docker build pass.
- Nothing was deployed by hand or merged; production is untouched.
- The user has a browser checklist and a list of advisories that remain.
</success_criteria>

<output>
Create `.planning/quick/261225-duf-upgrade-vulnerable-dependencies-for-stag/261225-duf-SUMMARY.md` when done (the orchestrator commits it)
</output>
