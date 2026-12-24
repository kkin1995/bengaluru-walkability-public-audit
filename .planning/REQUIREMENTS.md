# Requirements: Bengaluru Walkability Public Audit — v1.2 Org Scoping Security

**Defined:** 2026-12-25
**Core Value:** Citizens can report a broken footpath in 60 seconds and the government can act on it
**Source:** `.planning/milestones/v1.0-phases/01-ward-foundation/01-SECURITY.md` (threat IDs in brackets)

"In scope" means reports whose organisation is the user's own or one under it. A report's organisation is its assigned organisation, or its ward's organisation when none is assigned. Super-admins see everything.

## v1.2 Requirements

### Report scoping

- [ ] **SCOPE-01**: A scoped user can load the report list and counts without errors, showing only in-scope reports (T-01-06)
- [ ] **SCOPE-02**: A user cannot open an out-of-scope report by its ID (T-01-01)
- [ ] **SCOPE-03**: A user cannot change status, resolve, reassign or delete an out-of-scope report (T-01-02)
- [ ] **SCOPE-04**: CSV and GeoJSON exports contain only in-scope reports (T-01-03)
- [ ] **SCOPE-05**: The duplicates list shows only in-scope reports (T-01-04)
- [ ] **SCOPE-06**: A scoped user can reassign a report only to their own organisation or one under it
- [ ] **SCOPE-07**: Dashboard stats, intake chart, analytics and ward boundary counts cover only in-scope reports (T-01-12)

### Accounts and access

- [ ] **ACC-01**: A non-super-admin with no organisation can see and change no reports or accounts (T-01-09)
- [ ] **ACC-02**: A scoped admin cannot clear their own organisation, create an unscoped account, or manage accounts outside their subtree (T-01-05)
- [ ] **ACC-03**: A deactivated user loses access on their next request (T-01-10)
- [ ] **ACC-04**: An admin can see and assign a user's organisation on the Users page, and sees an error if it fails (T-01-08)
- [ ] **ACC-05**: A super-admin can find and assign all unassigned accounts before they lose access at rollout

### Audit

- [ ] **AUDIT-01**: Every change to a user's organisation records who made it, when, and the old and new values (T-01-07)

### Hardening

- [ ] **HARD-01**: The public ward boundaries endpoint is rate limited or cached at the origin (T-01-11)
- [ ] **HARD-02**: A forged cross-site request cannot resolve a report
- [ ] **HARD-03**: Admin pages in production send CSP and `X-Frame-Options` headers

### Verification

- [ ] **VER-01**: Automated tests run the real queries and endpoints against a database with two organisations and show that cross-organisation reads and writes are refused

## Out of Scope

| Feature | Reason |
|---------|--------|
| Managing the organisation tree in the app | No write path exists today; not needed to enforce scoping |
| Database row-level security | Checks are enforced in the application |
| Other carried-over tech debt (dedup `closed` status, image URL type, old UAT records) | Unrelated to org scoping |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| SCOPE-01 | Phase 8 | Pending |
| SCOPE-02 | Phase 8 | Pending |
| SCOPE-03 | Phase 9 | Pending |
| SCOPE-04 | Phase 8 | Pending |
| SCOPE-05 | Phase 8 | Pending |
| SCOPE-06 | Phase 9 | Pending |
| SCOPE-07 | Phase 8 | Pending |
| ACC-01 | Phase 11 | Pending |
| ACC-02 | Phase 10 | Pending |
| ACC-03 | Phase 11 | Pending |
| ACC-04 | Phase 10 | Pending |
| ACC-05 | Phase 10 | Pending |
| AUDIT-01 | Phase 10 | Pending |
| HARD-01 | Phase 12 | Pending |
| HARD-02 | Phase 9 | Pending |
| HARD-03 | Phase 12 | Pending |
| VER-01 | Phase 9 | Pending |

**Coverage:** 17 v1.2 requirements, 17 mapped to phases, 0 unmapped.

---
*Requirements defined: 2026-12-25*
*Traceability updated: 2026-12-25 (roadmap created, Phases 8-12)*
