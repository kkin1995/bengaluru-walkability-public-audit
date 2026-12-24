# Bengaluru Walkability Public Audit

## What This Is

A civic-tech platform where citizens photograph and geolocate subpar pedestrian infrastructure in Bengaluru. Reports are automatically ward-tagged, visible on a public map, and feed into a full government triage workflow (GBA / BBMP corporations) for resolution. Admins get a redesigned analytics dashboard with ward choropleth, corporation resolution rates, and streaming export. Long-term, the accumulated data will power a Priority Walking Network (PWN) algorithm to guide infrastructure investment toward maximum public transit ridership impact.

## Core Value

Citizens can report a broken footpath in 60 seconds and the government can act on it — every report is a data point that builds the case for systemic walkability investment.

## Current Milestone: v1.2 Org Scoping Security

**Goal:** Make organisation scoping a real access-control boundary, so a user sees and changes only the reports of their own organisation and those under it.

**Target features:**
- Working org-scoped report list and counts
- Scope enforced on report detail, exports, duplicates list and every report change
- Scoped admins cannot unscope themselves or create global accounts
- Accounts with no organisation get no access; only super-admins are global
- Scoped users reassign reports only within their own subtree
- Org assignment audit log and working assignment UI
- Org-scoped stats and analytics; deactivated users cut off immediately
- Public ward boundaries endpoint rate limited or cached
- Resolve-endpoint CSRF and admin security headers verified, and fixed if confirmed

Source: `01-SECURITY.md` (Phase 1 audit, 12 open threats, 6 high).

## Requirements

### Validated

**Phase 1 — Ward Foundation (2026-03-12):**
- ✓ Citizen can submit a photo report with GPS coordinates (EXIF auto-extracted or manual pin) — Phase 1
- ✓ Report categories and severity levels captured at submission — Phase 1
- ✓ EXIF GPS extracted client-side (privacy-respecting; raw GPS never sent to server) — Phase 1
- ✓ EXIF metadata stripped server-side before image stored — Phase 1
- ✓ Location privacy: lat/lng rounded to 3 decimal places (~111m) in public API — Phase 1
- ✓ Bengaluru bounding-box validated server-side (no out-of-city submissions) — Phase 1
- ✓ PostGIS spatial storage (GEOGRAPHY type, ST_SetSRID trigger) — Phase 1
- ✓ Admin dashboard with JWT auth for report management — Phase 1
- ✓ Public map showing submitted reports — Phase 1
- ✓ Ward boundary data for Bengaluru imported into PostGIS (369 wards) — Phase 1
- ✓ Reports automatically assigned to correct ward via ST_Within query — Phase 1 (WARD-01)
- ✓ Organizations table with self-referential hierarchy (GBA → corporation → ward office) — Phase 1 (WARD-02)
- ✓ Admin org assignment controls report visibility via recursive CTE — Phase 1 + Phase 04.1 (WARD-03) — ⚠ not holding: see Phase 1 security audit, reopened in v1.2

**Phase 2 — Anti-Abuse & Data Quality (2026-03-13 / gap closure 2026-05-20):**
- ✓ Super-admin protection (deactivation guard, is_super_admin flag) — Phase 2
- ✓ Admin audit trail (status_history table) — Phase 2
- ✓ Nginx reverse proxy with rate limiting and CSP hardening — Phase 2
- ✓ CI/CD pipeline (GitHub Actions: frontend + backend + Docker build) — Phase 2
- ✓ Structured logging with request ID propagation (tracing + json) — Phase 2
- ✓ Per-IP geohash-6 rate limiting (governor crate, 2 reports/IP/cell/hour) — Phase 2 (ABUSE-01)
- ✓ CSS-offset honeypot with fake-200, no error signal — Phase 2 (ABUSE-02)
- ✓ Proximity duplicate detection (ST_DWithin 50m, async 5-min poll) — Phase 2 (ABUSE-03/04)
- ✓ SHA256 photo dedup (before EXIF strip; silent reject) — Phase 2 (ABUSE-05)
- ✓ duplicate_count visible in admin triage queue — Phase 2 (ABUSE-06)

**Phase 02.1 — OWASP Hardening (2026-04-20):**
- ✓ submitter_name absent from public API at struct level (compile-time) — Phase 02.1 (SEC-01)
- ✓ Single canonical require_role with admin-is-superset semantics — Phase 02.1 (SEC-02)
- ✓ No .unwrap() on serde_json serialization in production handlers — Phase 02.1 (SEC-03)
- ✓ COOKIE_SECURE defaults to true in production; explicit false override for dev — Phase 02.1 (SEC-04)
- ✓ CSP style-src without unsafe-inline; TLS termination documented in nginx — Phase 02.1 (SEC-05)
- ✓ Login page never surfaces raw server error messages (A07 hardening) — Phase 02.1 (SEC-06)
- ✓ Password validation threshold aligned frontend/backend (12 chars); CI runs cargo audit + npm audit — Phase 02.1 (SEC-07)

**Phase 02.2 — Staging Deployment (2026-04-22):**
- ✓ Cross-domain admin auth (SameSite=None cookie + Next.js rewrite proxy for /api/admin/*) — Phase 02.2 (STAGING-01)
- ✓ Public report submission works on staging — Phase 02.2 (STAGING-02)
- ✓ CI-gated staging smoke tests (deploy.yml: /health retry loop, /api/reports check, Vercel HTTP 200) — Phase 02.2 (STAGING-03)
- ✓ STAGING-SETUP.md operational runbook — Phase 02.2 (STAGING-04)
- ✓ cargo test + npm run build pass with cross-domain auth changes — Phase 02.2 (STAGING-05)

**Phase 02.3 — UAT Bug Fixes (2026-04-24):**
- ✓ Admin category labels show human-readable text (getCategoryLabel from translations.ts) — Phase 02.3 (BUG-01)
- ✓ iOS camera UX: separate "Take Photo" (camera) and "Upload from Gallery" (library) buttons — Phase 02.3 (BUG-02)
- ✓ Admin reports table mobile scroll gradient — Phase 02.3 (UX-01)
- ✓ Admin sidebar extracted to AdminSidebar.tsx with mobile hamburger drawer — Phase 02.3 (UX-02)
- ✓ Consistent category labels across admin table, map legend, and map popup — Phase 02.3 (UX-03)

**Phase 02.3.1 — Walkable BLR UI Redesign (2026-04-25):**
- ✓ CSS variable design system (--color-*, --font-*, --radius-* tokens) — Phase 02.3.1
- ✓ UI primitives: Bi, Icon, Btn, Pill, SectionLabel components — Phase 02.3.1
- ✓ Redesigned Home page (/) and Map page (/map) overlay — Phase 02.3.1
- ✓ Redesigned 2-step report flow (Category → Confirm → Success) with CategoryGrid, SeverityGrid, SuccessCard — Phase 02.3.1
- ✓ Contact accordion, photo-store singleton, browser geolocation fallback, ward lookup display — Phase 02.3.1

**Phase 02.3.2 — Frontend Gap-fill (2026-04-25):**
- ✓ Gallery escape hatch on home page (ReportCTA.tsx) — Phase 02.3.2
- ✓ CategoryGrid 2-col × 3-row with privacy notice — Phase 02.3.2
- ✓ Map filter chip strip with 7 chips + per-category counts — Phase 02.3.2

**Phase 02.4 — Self-Hosted Infrastructure (2026-05-20):**
- ✓ Rust/Axum backend + PostGIS on Arch Linux desktop via Docker Compose + docker-compose.server.yml — Phase 02.4 (INFRA-01)
- ✓ Cloudflare tunnel (cloudflared systemd service) routes public HTTPS to nginx:80 — Phase 02.4 (INFRA-02)
- ✓ GitHub Actions self-hosted runner deploys on every push to main — Phase 02.4 (INFRA-03)
- ✓ Vercel frontend calls backend through Cloudflare tunnel URL — Phase 02.4 (INFRA-04)
- ✓ End-to-end admin login + report submission via Vercel ↔ Cloudflare ↔ desktop backend — Phase 02.4 (INFRA-05)

**Phase 02.4.1 — Security Hardening (2026-05-20):**
- ✓ JPEG magic-bytes guard (POST /api/reports with non-JPEG returns HTTP 400) — Phase 02.4.1
- ✓ Admin logout cookie SameSite=None + conditional Secure fix — Phase 02.4.1
- ✓ nginx Content-Type override on /uploads/ in both nginx configs — Phase 02.4.1
- ✓ Weekly pg_dump + uploads backup with systemd timer, 10KB size validation, 30-day retention — Phase 02.4.1
- ✓ DEPLOYMENT.md §10 Secret Rotation + §11 Backup and Restore — Phase 02.4.1
- ✓ External uptime monitor (UptimeRobot) polling /health on 5-min cadence — Phase 02.4.1

**Phase 02.5 — Admin Portal UI Redesign (2026-05-22):**
- ✓ admin.css CSS variable layer — single source of truth for all admin-portal colors/fonts/radii/shadows — Phase 02.5
- ✓ Hybrid design system: Direction-B teal palette, JetBrains Mono chrome, Direction-A card structure — Phase 02.5
- ✓ Light + dark mode (toggled by .dark class on <html>, no flash-of-wrong-theme) — Phase 02.5
- ✓ All admin screens (Login, Dashboard, Reports, Report detail, Map, Users, Orgs, Profile, Empty/Error) — Phase 02.5
- ✓ WCAG 1.4.1: severity never color-only (bars + text + color) — Phase 02.5
- ✓ ≥44px tap targets on mobile — Phase 02.5

**Phase 02.6 — Build Metadata (2026-05-25):**
- ✓ NEXT_PUBLIC_APP_VERSION injected from package.json at build time (next.config.mjs) — Phase 02.6
- ✓ Citizen footer and admin console brand string both show APP_VERSION — Phase 02.6
- ✓ Sticky-footer layout + admin logout hard-navigation (window.location.replace) — Phase 02.6

**Phase 3 — Government Triage Workflow (2026-05-31):**
- ✓ 6-state status lifecycle: Open → Acknowledged → Assigned → In Progress → Resolved → Closed — Phase 3 (WFLOW-01)
- ✓ status_history records every transition with timestamp and acting admin user ID — Phase 3 (WFLOW-02)
- ✓ Admin can assign a report to any organization in the hierarchy — Phase 3 (WFLOW-03)
- ✓ Admin can add resolution notes when closing a report — Phase 3 (WFLOW-04)
- ✓ Admin can upload a resolution photo when marking a report as Resolved — Phase 3 (WFLOW-05)
- ✓ Public map pins color-coded by status — Phase 3 (MAP-01)
- ✓ Report status visible in map popup — Phase 3 (MAP-03)

**Phase 3.1 — Split Layout (2026-05-26):**
- ✓ /admin/reports/[id] two-column split layout: left (photo + metadata, sticky) + right (action panels, independently scrollable) — Phase 3.1
- ✓ GbaHierarchyPanel display bugs ISSUE-01/03/04/05 resolved — Phase 3.1
- ✓ Status timeline dot color map ISSUE-06 resolved — Phase 3.1

**Phases 3.2, 3.3, 3.4 — Admin UAT Gap Fixes (2026-05-30 – 2026-06-01):**
- ✓ 7D/14D/30D intake chart period filter wired (dashboard updates chart on period selection) — Phase 3.2
- ✓ Real status history timestamps and admin attribution (COALESCE display_name, email) — Phase 3.2 + 3.3
- ✓ Real per-day intake endpoint (GET /api/admin/stats/intake?days=N, clamp [1,90]) replacing STUB_SPARKBARS — Phase 3.3
- ✓ Auto-assign corporation org from ward geography at report creation time — Phase 3.4
- ✓ CORP column in admin reports list shows organisation name (not raw ward geography) — Phase 3.4
- ✓ Mobile compact-row cards fully tappable (sr-only anchor + window.location.assign + stopPropagation on action buttons) — Phase 3.4

**Phase 4 — Export + Public Analytics (2026-05-31):**
- ✓ Streaming CSV export with DD/MM/YYYY dates, ward name column, category labels — Phase 4 (EXPORT-01)
- ✓ Streaming GeoJSON export (admin-filtered, no memory buffering) — Phase 4 (EXPORT-02)
- ✓ Public unauthenticated GeoJSON endpoint (3dp coords, no PII, rate-limited 2 req/min) — Phase 4 (EXPORT-03)
- ✓ Public stats page (total reports, resolved count, top 3 categories) via materialized view — Phase 4 (ANALYTICS-01)
- ✓ Admin analytics: top 10 wards by unresolved count — Phase 4 (ANALYTICS-02)
- ✓ Admin analytics: corporation resolution rate (resolved/total) per BBMP corporation — Phase 4 + 04.1 (ANALYTICS-03)
- ✓ Admin analytics: 12-week trend chart (reports/week, filterable by category) with recharts — Phase 4 (ANALYTICS-04)
- ✓ Admin analytics: ward choropleth (fill by unresolved density, click-to-drilldown) — Phase 4 (ANALYTICS-05)
- ✓ Toggleable issue-density heatmap on public /map (leaflet.heat, open reports only) — Phase 4 (MAP-02)

**Phase 04.1 — Ward-Org Link Gap Closure (2026-06-01):**
- ✓ Migration 014 links all 369 wards to parent corporation via ILIKE (idempotent) — Phase 04.1 (NF-04.1-A)
- ✓ SQL-string unit tests guard ILIKE pattern drift + ::float8 cast in CORP_ANALYTICS_SQL — Phase 04.1 (NF-04.1-B)
- ✓ AdminReport TypeScript interface: corporation: string | null field, no as-unknown-as cast — Phase 04.1 (NF-04.1-C)

**v1.1 — Stabilise, Launch, and Triage (shipped 2026-06-24):**

*Phase 5 — UAT Stabilisation (13 field-test bugs from live iPhone UAT):*
- ✓ Public report detail page renders submitted photo for unauthenticated users — v1.1 (FIX-01)
- ✓ "Report another" CTA and map FAB route to `/` instead of deprecated `/report` — v1.1 (FIX-02/03)
- ✓ Leaflet tiles load in iOS Safari on citizen Step 2 and admin detail (nginx CSP img-src/connect-src for OSM) — v1.1 (FIX-04/05)
- ✓ EXIF orientation baked into pixels before EXIF strip (upright photos in admin) — v1.1 (FIX-06)
- ✓ Exactly one "Open" entry in public STATUS HISTORY; shared `publicStatusMatches()` bucket helper — v1.1 (FIX-07)
- ✓ Admin "+N today" counter is date-based, independent of current status — v1.1 (FIX-08)
- ✓ Admin dashboard scrolls on iOS Safari without rubber-banding — v1.1 (FIX-09)
- ✓ GPS shown to submitter at 3dp (~111m) — v1.1 (FIX-10)
- ✓ Admin footer BUILD_HASH wired to NEXT_PUBLIC_BUILD_HASH — v1.1 (FIX-11; Vercel build command is an operator config step)
- ✓ Ward attribution label "Auto-detected" consistent across citizen flow — v1.1 (FIX-12)
- ✓ LOCATION_SRC uses GPS_API / MANUAL_ADJUST / EXIF_GPS (migrations 015/016) — v1.1 (FIX-13)

*Phase 6 — Production Launch + Git Branching Workflow:*
- ✓ nammadaari.com coming-soon page with @nammadaariblr Instagram CTA — v1.1 (LAUNCH-01)
- ✓ `main` auto-deploys to nammadaari.com via Cloudflare Tunnel + GitHub Actions — v1.1 (LAUNCH-02)
- ✓ `staging` auto-deploys to staging.nammadaari.com; staging stack isolated on port 3011 — v1.1 (LAUNCH-03)
- ✓ Branching workflow documented in DEPLOYMENT.md (feature/fix → staging → main at milestone close) — v1.1 (LAUNCH-04)
- ✓ GSD branching config: `fix/*`/`feat/*` default, direct commits to main/staging guarded — v1.1 (LAUNCH-05)

*Phase 7 — Admin Triage UX + Public Map:*
- ✓ Admin queue filter by ward or corporation (searchable popovers, 369 wards) — v1.1 (TRIAGE-01)
- ✓ Public `/map` category and status filter chips with AND logic — v1.1 (TRIAGE-02/03)
- ✓ Toggleable ward boundary overlay on public `/map` (public `/api/wards/boundaries`, 24h edge cache) — v1.1 (TRIAGE-04)
- ✓ Before/after resolution photo on public report detail page — v1.1 (TRIAGE-05)
- ✓ Mobile Safari admin layout and analytics chart fixes; `bake_orientation` unit test — v1.1

### Active

v1.2 Org Scoping Security — see Current Milestone above; detail in `.planning/REQUIREMENTS.md`.

#### Future — Notifications
- [ ] Weekly email digest to GBA admins: new report count in their ward/corporation
- [ ] Reporter email notification when report status changes

### Out of Scope

- PWN algorithm — future milestone after minimum 6–12 months of real report data
- External government system integration (BBMP/GBA APIs) — pending GBA engagement via Walkaluru / Arun Pai
- SMS/WhatsApp reporter notifications — may add post-launch based on GBA requirements
- Native mobile app — web PWA is sufficient for MVP
- Citizen accounts / login — reports stay anonymous by default
- Real-time collaborative features — not needed at this scale
- ML-based spam detection — rule-based rate limiting sufficient at MVP scale

## Context

**Current codebase state (v1.1):**
- Backend: ~11,400 lines of Rust (Axum, SQLx, PostGIS, Argon2id, tower-http)
- Frontend: ~31,400 lines of TypeScript/TSX (Next.js 14 App Router, Leaflet, recharts)
- 16 PostgreSQL migrations (through 016_rename_location_source_data.sql)
- 792 git commits (2026-03-04 → 2026-06-24)
- Live at nammadaari.com (coming-soon page); full citizen app on staging.nammadaari.com until staging → main merge
- Self-hosted: Arch Linux desktop + Cloudflare Tunnel + Vercel frontend

**Stakeholder path to launch:** Soft launch planned alongside Walkaluru (started by Arun Pai) which has GBA support. MVP shipped and ready for GBA presentation. Multi-tier government workflow is live; GBA org structure TBD pending engagement with Arun Pai.

**GBA context:** BBMP has been dissolved; the Greater Bengaluru Authority (GBA) now oversees the 5 city corporations. Government workflow is live and flexible — organizations table is data-configurable, not hardcoded.

**Data downstream use:** Reports feed three audiences — GBA planners (budget/repair prioritization via admin analytics), Walkaluru advocates (press, lobbying via public stats/GeoJSON export), and the future PWN algorithm (routing optimization using complaints + BMTC bus stops + Namma Metro stops).

**Known tech debt (carried into next milestone):**
- Dedup job excludes `resolved` but not `closed` from matching pool (dedup_job.rs:19)
- Dashboard activity feed hardcoded — no activity log API (intentional per D-13)
- 7 v1.0-era phases at `human_needed` verification status, plus stale UAT files and 1 debug session (map-report-load-intermittent) — acknowledged and deferred at v1.1 close (see STATE.md Deferred Items)
- FIX-11 BUILD_HASH needs the Vercel build command configured by the operator
- staging → main merge pending: replaces the coming-soon page with the full citizen app
- AdminReport.image_url type mismatch vs backend image_path; fallback in reports/[id]/page.tsx:75 prevents crash

## Constraints

- **Tech stack**: Rust/Axum + Next.js 14 + PostGIS + Docker Compose — locked, no changes
- **Privacy**: Reports anonymous by default; location data rounded before public exposure; EXIF stripped
- **Security**: Public-facing app with anonymous submissions — must withstand spam and scraping
- **Stakeholder alignment**: Government workflow must remain flexible until GBA engagement completes
- **Infrastructure**: Single self-hosted Arch Linux desktop + Cloudflare Tunnel + Vercel

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Anonymous-by-default reporting | Lowers barrier to submission; protects reporters; Bengaluru civic context | ✓ Good — no abuse spike at MVP scale |
| Rust/Axum backend | Type-safe, low memory, self-hostable — good fit for resource-constrained civic deployment | ✓ Good |
| PostGIS for spatial storage | Enables ward-level queries, proximity dedup, future PWN algorithm input | ✓ Good |
| Multi-tier gov routing (flexible org table) | GBA structure not yet confirmed — build adaptable workflow, not hardcoded org chart | ✓ Good — wards linked to corps geographically via Phase 04.1 |
| Self-hosted on Arch Linux + Cloudflare Tunnel | Railway subscription expired; Cloudflare free tier + home desktop avoids recurring infra cost | ✓ Good |
| Soft launch with Walkaluru/GBA | External credibility and immediate real-world data vs. solo launch | — Pending (coming-soon live; full launch awaits staging → main merge) |
| PWN algorithm deferred | Need minimum 6–12 months of real report data to make algorithm meaningful | ✓ Good — data collection begins at soft launch |
| geohash precision=6 for rate limiting | ~1.2km × 0.6km cells — allows walking citizen to report multiple issues while throttling same-location floods | ✓ Good |
| SHA256 before EXIF strip for dedup | Re-uploads of same photo match regardless of client-side EXIF handling | ✓ Good |
| plain REFRESH MATERIALIZED VIEW (not CONCURRENTLY) | Constant-expression index incompatible with CONCURRENTLY; <50ms lock at MVP scale is acceptable | ✓ Good |
| main/staging/feature branching with staging port isolation (3011) | Test releases on a live stack without touching production; merge to main only at milestone close | ✓ Good — live-verified in Phase 6 |
| Coming-soon page on production before public launch | Secure the domain and Instagram CTA while GBA engagement continues | ✓ Good |
| Bake EXIF orientation into pixels before stripping EXIF | Privacy-preserving strip must not lose rotation | ✓ Good — unit-tested (TEST-01) |
| Single `publicStatusMatches()` helper for status buckets | Eliminates count/render drift between public views | ✓ Good |
| Accounts with no organisation get no access; only super-admins are global | Default-global silently unscoped new and orphaned accounts (T-01-09) | — Pending |
| Report scope follows the assigned organisation, falling back to the ward's | Reassignment then actually hands a report over | — Pending |
| Scoped users reassign only within their own subtree | Org scope is an access-control boundary | — Pending |
| Public `/api/wards/boundaries` with 24h nginx + Cloudflare caching | 369 polygons are static; avoids repeated heavy payloads | ✓ Good |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-12-25 after starting milestone v1.2*
