---
phase: "01"
slug: "ward-foundation"
status: blocked
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (the blocking gate)
threats_open: 6
asvs_level: 1
created: "2026-12-25"
---

# Phase 01 — Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

The register was built retroactively (no Phase 01 plan has a threat model) and judged against the code on `fix/01-uat-records`, including changes made by later phases. The audit read code only: the app and database were not run, and it is not known whether any account currently has `org_id` set.

Org scoping is treated as an access-control boundary, based on `.planning/milestones/v1.0-REQUIREMENTS.md:16`.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| TB-1 | Anonymous internet to public API | Report submissions, list, detail, ward lookup, GeoJSON |
| TB-2 | Admin or reviewer browser to `/api/admin/*` | JWT cookie, report data, submitter contact |
| TB-3 | One organisation's users to another organisation's reports (introduced by Phase 01) | Names, contact details, exact coordinates |
| TB-4 | Reviewer to admin, and org-scoped admin to global admin | Privileged actions |
| TB-5 | API to PostgreSQL/PostGIS | Queries with user-supplied values |
| TB-6 | Third-party ward data (KML) into a committed SQL migration | Ward names and geometry |
| TB-7 | Database strings and CDN assets into the browser | Rendered text, stylesheets |

---

## Threat Register

Paths: `handlers/`, `db/`, `models/`, `middleware/`, `main.rs`, `errors.rs` are under `backend/src/`; `004`, `005`, `010` are in `backend/migrations/`; frontend admin files are under `frontend/app/admin/`.

| Threat ID | Category | Component | Severity | Disposition | Mitigation or gap, with evidence | Status |
|-----------|----------|-----------|----------|-------------|----------------------------------|--------|
| T-01-01 | Information disclosure | `GET /api/admin/reports/:id` | high | mitigate | No org check: `handlers/admin.rs:509-519`; `db/admin_queries.rs:551-596` filters on report ID only. Needs an org-scope check on fetch by ID. | open |
| T-01-02 | Elevation of privilege, Tampering | Status, resolve, assign-org, delete | high | mitigate | A scoped user can change any organisation's report: `handlers/admin.rs:522-560`, `564-573`, `637-784`, `793-821`. Needs the scope check before every mutation. | open |
| T-01-03 | Information disclosure | CSV and GeoJSON export (Phase 4) | high | mitigate | Exports never read `org_id`: `handlers/admin.rs:875-945`, `1031-1101`; `db/admin_queries.rs:1365-1377`. Includes `submitter_contact`. | open |
| T-01-04 | Information disclosure | `GET /api/admin/reports?duplicate_of_id=` (Phase 2) | high | mitigate | Returns before the `org_id` lookup: `handlers/admin.rs:440-453`; `db/admin_queries.rs:504-521`. | open |
| T-01-05 | Elevation of privilege | Org assignment and user creation | high | mitigate | A scoped admin can clear their own `org_id` or create an unscoped admin: `handlers/admin.rs:1226-1262`, `1412-1423`; `db/admin_queries.rs:1105-1121`. | open |
| T-01-06 | Denial of service (control broken) | Org-scoped list and count queries | high | mitigate | `\` line endings in `db/admin_queries.rs:277-292`, `376-391` join SQL tokens (`UNION ALLSELECT`, `wards wJOIN`), so scoped users get an error. Introduced by `a288e0d`. The test at `db/admin_queries.rs:2169` copies the SQL instead of calling the production code. | open |
| T-01-07 | Repudiation | Org assignment | medium | mitigate | No audit log: `handlers/admin.rs:1412-1423`. | open — below high threshold (non-blocking) |
| T-01-08 | Repudiation | Users UI and API | medium | mitigate | `org_id` is not serialised (`models/admin.rs:86-97`); assignment panel is `display: none` (`users/page.tsx:212-217`); errors swallowed (`:75-77`). | open — below high threshold (non-blocking) |
| T-01-09 | Elevation of privilege | NULL `org_id` means global access | medium | mitigate | New accounts see everything (`db/admin_queries.rs:392-394`); deleting an org unscopes its users (`005:23`). Documented design choice in `01-06-PLAN.md`, not accepted as a risk. | open — below high threshold (non-blocking) |
| T-01-10 | Elevation of privilege | Sessions on scoped endpoints | medium | mitigate | Deactivated users keep access until the JWT expires: `middleware/auth.rs:103-113`; `handlers/admin.rs:462-466`. Predates Phase 01. | open — below high threshold (non-blocking) |
| T-01-11 | Denial of service | Public `/api/wards/boundaries` (Phase 7) | medium | mitigate | No rate limit or origin cache: `handlers/wards.rs:62-100`; `nginx/nginx.conf:158-166`. Edge caching not verifiable from the repo. | open — below high threshold (non-blocking) |
| T-01-12 | Information disclosure | Stats, intake, analytics, admin boundaries | low | mitigate | Aggregates are not org-scoped: `handlers/admin.rs:827-856`, `1443-1525`. | open — below high threshold (non-blocking) |
| T-01-13 | Spoofing | New org endpoints | high | mitigate | Inside `require_auth`: `main.rs:247-248`, `272-275`; `middleware/auth.rs:52-66`, `103-113` | closed |
| T-01-14 | Elevation of privilege | Reviewer changing org assignment | high | mitigate | Role check: `handlers/admin.rs:1418-1419`; `middleware/auth.rs:82-90` | closed |
| T-01-15 | Tampering (CSRF) | `PATCH /users/:id/org` | high | mitigate | Preflight required; single CORS origin: `main.rs:166-184` | closed |
| T-01-16 | Tampering | Client spoofing ward or org | medium | mitigate | Not accepted from the form; derived server-side: `handlers/reports.rs:110-182`, `270-299` | closed |
| T-01-17 | Tampering (SQL injection) | Ward lookup, filters, assignment | critical | mitigate | Bound parameters: `db/queries.rs:17-69`; `db/admin_queries.rs:196-251`, `441-468`, `1110-1116` | closed |
| T-01-18 | Tampering (supply chain) | Ward data migration | high | mitigate | All 369 INSERTs in `004` match a strict pattern; `sqlx::migrate!` at `main.rs:98-101` | closed |
| T-01-19 | Information disclosure | Public endpoints after ward join | high | mitigate | Column whitelists: `db/queries.rs:197-213`, `344-371`, `475-490`; `models/report.rs:70-90`; `handlers/wards.rs:19-23`, `79-86` | closed |
| T-01-20 | Tampering (XSS) | Ward, org and report text in UI | high | mitigate | JSX escaping: `components/ReportsTable.tsx:333`, `users/page.tsx:251,275`, `reports/map/page.tsx:22-32,455-468` | closed |
| T-01-21 | Tampering (CDN) | unpkg in CSP | medium | mitigate | Stylesheet integrity hash `frontend/app/layout.tsx:56-61`; scripts not allowed `nginx/nginx.conf:220` | closed |
| T-01-22 | Denial of service | Ward lookup on submit, admin list | medium | mitigate | GIST index `004:17`; submit rate limit `handlers/reports.rs:256-266`; page clamp `handlers/admin.rs:456-457` | closed |
| T-01-23 | Information disclosure | Database error text | low | mitigate | Generic message: `errors.rs:55-61` | closed |
| T-01-24 | Denial of service | Ward lookup failure | low | mitigate | Non-fatal: `handlers/reports.rs:270-281` | closed |
| T-01-25 | Information disclosure | Repository contents | low | mitigate | `.gitignore:5,12-13,17,34-35` | closed |
| T-01-26 | Denial of service | Cycle in recursive org query | low | mitigate | No application write path to `organizations`; `010` seeds a two-level tree. The SQL has no cycle guard. | closed |

*Status: open · closed · open — below high threshold (non-blocking)*
*Severity: critical > high > medium > low — only open threats at or above high count toward threats_open*

**Fix order:** repairing T-01-06 alone makes the scoped list work but leaves T-01-01 to T-01-05 open.

---

## Accepted Risks Log

No accepted risks.

---

## Outside This Register

Found during the audit, not counted in `threats_open`, and not tested:

1. **Possible CSRF on `POST /api/admin/reports/:id/resolve` (Phase 03), rated high by the auditor.** The production cookie is `SameSite=None` (`handlers/admin.rs:353-355`), a multipart POST needs no preflight, and no Origin check was found.
2. **Admin page headers in production.** The production override mounts `nginx/nginx.server.conf` (backend only) and `frontend/next.config.mjs` sets no headers, so the CSP and `X-Frame-Options` in `nginx/nginx.conf` may not cover a separately hosted admin UI. Not checked against the live site.
3. **Stale UAT result.** `01-UAT.md` test 3 records a pass for the org dropdown, which the current code hides (T-01-08).

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-12-25 | 26 | 14 | 12 (6 blocking) | gsd-security-auditor |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log
- [ ] `threats_open: 0` confirmed
- [ ] `status: verified` set in frontmatter

**Approval:** pending
