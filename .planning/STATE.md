---
gsd_state_version: "1.0"
milestone: v1.2
milestone_name: Org Scoping Security
current_phase: 8
current_phase_name: Organisation-Scoped Report Views
status: planning
stopped_at: v1.2 roadmap written, awaiting approval (not committed)
last_updated: "2026-12-24T19:03:44.683Z"
last_activity: 2026-12-25
last_activity_desc: v1.2 roadmap created (Phases 8-12, 17/17 requirements mapped)
state_head: 546d9f4c8fe5dd0caf4447ad38e424bad357b601
progress:
  total_phases: 6
  completed_phases: 0
  total_plans: 0
  completed_plans: 0
  percent: 0
---

# Project State

## Project Reference

See: .planning/PROJECT.md (updated 2026-12-25)

**Core value:** Citizens can report a broken footpath in 60 seconds and the government can act on it
**Current focus:** Phase 8 — Organisation-Scoped Report Views

## Current Position

Phase: 8 of 12 (Organisation-Scoped Report Views)
Plan: —
Status: Ready to plan
Last activity: 2026-12-25 — v1.2 roadmap created (Phases 8-12, 17/17 requirements mapped)

Progress: [░░░░░░░░░░] 0%

## Performance Metrics

**Velocity (v1.0 reference):**

- Total plans completed (v1.0): 59
- Average duration: ~15 min/plan

**By Phase (v1.2):**

| Phase | Plans | Total | Avg/Plan |
|-------|-------|-------|----------|
| - | - | - | - |

*Updated after each plan completion*

## Accumulated Context

### Decisions

Full log in PROJECT.md Key Decisions. Recent ones affecting v1.2:

- [v1.2]: Accounts with no organisation get no access; only super-admins are global
- [v1.2]: Scoped users reassign reports only within their own subtree
- [v1.2 roadmap]: Account assignment (Phase 10) lands before default deny (Phase 11)
- [Phase 07-01]: corporation_id filter is additive on the org_id CTE scoping; exports do not pass ward/corporation filters (D-04)

### Pending Todos

None.

### Blockers/Concerns

- [Phase 8] Report scope follows `reports.assigned_org_id`, falling back to the ward's organisation (`wards.org_id`) when none is assigned. Current scoped queries use only the ward's.
- [Phase 8] The real-database test harness needs PostGIS in CI; the backend CI job runs `cargo test` with no database service.
- [Phase 11] Confirm an active super-admin exists in staging and production before deploy. Unknown: the audit ran no database, and migration 003 did not backfill the flag.
- [Phase 11] The single staging to main merge delivers assignment and lockout together unless Phase 10 is merged first.

### Roadmap Evolution

- Phase 8.1 inserted after Phase 8: Close v1.1 audit gaps (URGENT)

## Deferred Items

Items carried forward from v1.0 close (2026-06-01):

| Category | Item | Status | Note |
|----------|------|--------|------|
| tech_debt | Dedup job excludes resolved but not closed (WARNING-01) | deferred | Out of scope v1.1 per REQUIREMENTS.md |
| tech_debt | AdminReport.image_url vs image_path type mismatch (WARNING-02/03) | deferred | Fallback in reports/[id]/page.tsx:75 prevents crash; may surface in FIX-01 |
| verification_gap | 6 phases at human_needed status | deferred | Live-deploy UAT outstanding from v1.0 |

Items acknowledged and deferred at v1.1 milestone close (2026-12-24):

| Category | Item | Status | Deferred At | Milestone |
|----------|------|--------|-------------|-----------|
| debug_sessions | map-report-load-intermittent | awaiting_human_verify | 2026-12-24 | v1.1 |
| todos | auto-assign-org-from-ward.md | (presence-only) | 2026-12-24 | v1.1 |
| uat_gaps | 02.5/02.5-HUMAN-UAT.md | passed | 2026-12-24 | v1.1 |
| uat_gaps | 02.5/02.5-STAGING-UAT-2026-05-24.md | open | 2026-12-24 | v1.1 |
| uat_gaps | 03/03-UAT-ISSUES.md | unknown | 2026-12-24 | v1.1 |
| uat_gaps | 03.1/03.1-UAT-ISSUES.md | open | 2026-12-24 | v1.1 |
| uat_gaps | 03.3/03.3-UAT-ISSUES.md | open | 2026-12-24 | v1.1 |
| uat_gaps | 07/07-UAT-CHECKLIST.md | unknown | 2026-12-24 | v1.1 |
| verification_gaps | 02.2/02.2-VERIFICATION.md | human_needed | 2026-12-24 | v1.1 |
| verification_gaps | 02.4/02.4-VERIFICATION.md | human_needed | 2026-12-24 | v1.1 |
| verification_gaps | 02.6/02.6-VERIFICATION.md | human_needed | 2026-12-24 | v1.1 |
| verification_gaps | 03.2/03.2-VERIFICATION.md | human_needed | 2026-12-24 | v1.1 |
| verification_gaps | 03.3/03.3-VERIFICATION.md | human_needed | 2026-12-24 | v1.1 |
| verification_gaps | 03.4/03.4-VERIFICATION.md | human_needed | 2026-12-24 | v1.1 |
| verification_gaps | 04.1/04.1-VERIFICATION.md | human_needed | 2026-12-24 | v1.1 |

## Session Continuity

Last session: 2026-12-25
Stopped at: v1.2 roadmap written, awaiting approval (not committed)
Resume file: None

## Operator Next Steps

- Run `/gsd-discuss-phase 8`
