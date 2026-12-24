# Milestones — Bengaluru Walkability Public Audit

## v1.1 Stabilise, Launch, and Triage (Shipped: 2026-12-24)

**Phases completed:** 3 phases, 22 plans, 31 tasks

**Shipped:** v1.1 work landed 2026-06-05 → 2026-06-24; milestone closed 2026-12-24
**Closeout type:** override_closeout (15 open items acknowledged — see below)
**Requirements:** 23/23 (FIX-01..13, LAUNCH-01..05, TRIAGE-01..05). FIX checkboxes were stale in REQUIREMENTS.md and ticked at close, backed by the verified v1.1 audit.
**Git range:** Phase 5 PR #19 (2f1a35e) → 033d8e2 | **Codebase:** ~11,400 Rust + ~31,400 TypeScript, 16 migrations

### Known verification overrides
Known verification overrides: 15 newly acknowledged, 0 carried forward
- Debug session: map-report-load-intermittent (awaiting_human_verify)
- UAT files: 02.5-HUMAN-UAT, 02.5-STAGING-UAT-2026-05-24, 03-UAT-ISSUES, 03.1-UAT-ISSUES, 03.3-UAT-ISSUES, 07-UAT-CHECKLIST
- human_needed verification reports (v1.0-era): 02.2, 02.4, 02.6, 03.2, 03.3, 03.4, 04.1
- Todo: auto-assign-org-from-ward (low)
- Note: Phase 03-VERIFICATION.md status normalised from `complete` to `passed` (5/5 verified) so the audit tool could run.
- Caveats: FIX-09 was deferred in Phase 5 and satisfied in Phase 7; FIX-11 BUILD_HASH needs the Vercel build command set by the operator.

**Key accomplishments:**
- EXIF orientation baking via image crate (FIX-06), exact-one-Open public status history via dual SQL filter (FIX-07), date-based today_count stat (FIX-08), and GPS_API/EXIF_GPS canonical location_source migration (FIX-13)
- Real Leaflet map in admin report detail (FIX-05), date-based today counter (FIX-08), iOS scroll audit (FIX-09), BUILD_HASH config wiring (FIX-11), and canonical LOCATION_SRC labels via getLocationSourceLabel (FIX-13)
- nginx public `location /` now sends a CSP that allows OSM tiles in both img-src and connect-src, fixing iOS Safari tile blocking (FIX-04); FIX-11 build-hash injection paused at checkpoint:decision.
- Remote staging branch pushed to GitHub at main HEAD (2dc8560) — GitHub manual setup (runner label, Environments, branch protection) awaiting human completion
- Staging infrastructure isolated from production via port 3011, independent nginx config (upstream backend:3011), and separate named volumes (postgres_staging_data, uploads_staging).
- DEPLOYMENT.md updated with three-tier branching model, staging stack setup, Cloudflare Tunnel two-ingress config, and nammadaari.com domain topology; `.planning/config.json` branching section added so `/gsd-ship` routes PRs to `staging`.
- Ward and corporation filter params wired end-to-end: two new admin-gated endpoints for filter options + ward_id/corporation_id filtering on the existing report list/count queries.
- Public `GET /api/wards/boundaries` serving all 369 ward polygons as GeoJSON with 24h nginx + Cloudflare edge caching, resolving the admin route conflict that blocked the public map overlay
- Corp select + searchable ward popover wired inline in the admin reports filter bar, narrowing by geography via Plan 01 backend endpoints.
- Client-side status chip row (4 chips, AND logic, colored dots) + lazy-fetched, cached, stroke-only ward GeoJSON overlay with silent fail on the public map.
- Responsive before/after photo layout on the public report detail page: two-column desktop grid + stacked mobile via CSS media query, with floating RESOLUTION badge and Docker-safe URL extraction
- Seven admin portal mobile Safari bugs fixed via CSS safe-area utilities, explicit Recharts chart heights, getCategoryLabel legend formatter, and Leaflet choropleth wrapper sizing — no behavior or data changes.
- TRIAGE-02 category chips confirmed present (no code change); all 13 Phase 7 requirements verified PASS on 2026-06-23 after bug-fix commits a93a19b and 28b892a
- iOS Safari chart rendering fixed completely — ResponsiveContainer uses string height to prevent zero-height collapse, all Lines have animation disabled to prevent stroke-dashoffset stall, and both Tooltip and Legend show human-readable English category labels via getCategoryLabel.
- Single `publicStatusMatches()` helper eliminates count/render drift — acknowledged/assigned now correctly in Open bucket everywhere.
- Leaflet SVG focus-outline artifact removed via CSS `outline:none` on `.leaflet-interactive` + programmatic `blur()` on ward polygon click, with ward hover tooltip intact (TRIAGE-04b closed)
- Fixed analytics chart invisible lines on mobile via two root-cause fixes: explicit measured width via useRef+ResizeObserver (eliminates zero-width race), and zero-fill normalization for sparse category data in transformTrendData (eliminates invisible single-point segments) — human-verified as working.

---

---

## v1.0 MVP — SHIPPED 2026-06-01

**Name:** v1.0 MVP  
**Status:** ✅ Shipped  
**Shipped:** 2026-06-01  
**Timeline:** 2026-03-04 → 2026-06-01 (89 days)

**Phases:** 18 substantive (1, 2, 2.1, 2.2, 2.3, 2.3.1, 2.3.2, 2.4, 2.4.1, 2.5, 2.6, 3, 3.1, 3.2, 3.3, 3.4, 4, 4.1)  
**Plans:** 59  
**Commits:** 683 total | 377 feat/fix/chore  
**LOC:** ~10,725 Rust + ~29,415 TypeScript

**Delivered:**  
Full-stack civic reporting platform with ward-level routing, government triage workflow, OWASP-hardened security, self-hosted infrastructure (Arch Linux + Cloudflare Tunnel), admin analytics dashboard, public stats, CSV/GeoJSON export, and redesigned citizen UI — ready for GBA soft launch.

**Key Accomplishments:**

1. **Ward-level routing** — 369 Bengaluru ward boundaries imported into PostGIS; every report auto-tagged to ward via ST_Within; org-scoped admin visibility via recursive CTE; wards.org_id linked to BBMP corporations via ILIKE migration (Phase 1 + Phase 04.1)
2. **Government triage workflow** — 6-state status lifecycle (Open → Acknowledged → Assigned → In Progress → Resolved → Closed) with status_history audit trail, org assignment, resolution notes and after-photo upload; public map reflects status in real time (Phase 3)
3. **Anti-abuse hardening** — Per-IP geohash-6 rate limiting (governor), CSS-offset honeypot with fake-200, SHA256 photo dedup, proximity duplicate detection (ST_DWithin 50m, 5-min async job); all silent with no user-visible error signals (Phase 2)
4. **Self-hosted infra + OWASP security** — Decommissioned Railway; Arch Linux desktop backend via Docker Compose + Cloudflare Tunnel; JPEG magic-bytes guard, nginx Content-Type hardening, COOKIE_SECURE prod default, weekly pg_dump + uploads backup with systemd timer, UptimeRobot /health monitor (Phases 02.1, 02.4, 02.4.1)
5. **Admin analytics + export** — Streaming CSV/GeoJSON export, materialized view public stats, admin analytics (top-10 wards, corporation resolution rate, 12-week trend chart, PostGIS ward choropleth with click-to-drilldown), heatmap layer on public map (Phase 4)
6. **Redesigned UI (citizen + admin)** — Walkable BLR design system (CSS tokens, next/font, 5 primitives), 2-step citizen report flow, hybrid admin console (JetBrains Mono chrome, Direction-B teal palette, light+dark mode), two-column split report detail layout (Phases 02.3.1, 02.5, 03.1)

**Requirements:** 51/51 satisfied (48 verified in audit; 3 NF-04.1 added + satisfied at close)  
**E2E flows:** 8/8 wired  
**Blockers at close:** 0

**Known deferred items at close:** 18 (see STATE.md Deferred Items)

**Archives:**
- `.planning/milestones/v1.0-ROADMAP.md` — full phase archive
- `.planning/milestones/v1.0-REQUIREMENTS.md` — requirements with final traceability
- `.planning/milestones/v1.0-MILESTONE-AUDIT.md` — milestone audit report (tech_debt, no blockers)

---

*Next milestone: `/gsd-new-milestone` to define v1.1 scope*
