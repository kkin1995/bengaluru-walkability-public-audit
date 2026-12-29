# Roadmap: Bengaluru Walkability Public Audit

## Milestones

- ✅ **v1.0 MVP** — Phases 1–4 + 10 insertions (shipped 2026-06-01) — [archive](milestones/v1.0-ROADMAP.md)
- ✅ **v1.1 Stabilise, Launch, and Triage** — Phases 5–7 (shipped 2026-06-24) — [archive](milestones/v1.1-ROADMAP.md)
- 🚧 **v1.2 Org Scoping Security** — Phases 8–12 (in progress)

---

## Phases

<details>
<summary>✅ v1.0 MVP (Phases 1–4 + 10 insertions) — SHIPPED 2026-06-01</summary>

- [x] Phase 1: Ward Foundation (6/6 plans) — completed 2026-03-12
- [x] Phase 2: Anti-Abuse and Data Quality (3/3 plans) — completed 2026-03-13 / gap closure 2026-05-20
- [x] Phase 02.1: OWASP Hardening (2/2 plans, INSERTED) — completed 2026-04-20
- [x] Phase 02.2: Vercel Staging Deployment (3/3 plans, INSERTED) — completed 2026-04-22
- [x] Phase 02.3: UAT Bug Fixes (3/3 plans, INSERTED) — completed 2026-04-24
- [x] Phase 02.3.1: Walkable BLR UI Redesign (4/4 plans, INSERTED) — completed 2026-04-25
- [x] Phase 02.3.2: Frontend Gap-fill (3/3 plans, INSERTED) — completed 2026-04-25
- [x] Phase 02.4: Self-Hosted Infrastructure (4/4 plans, INSERTED) — completed 2026-05-20
- [x] Phase 02.4.1: Security Hardening (3/3 plans, INSERTED) — completed 2026-05-20
- [x] Phase 02.5: Admin Portal UI Redesign (4/4 plans, INSERTED) — completed 2026-05-22
- [x] Phase 02.6: Build Metadata & Version Stamping (3/3 plans, INSERTED) — completed 2026-05-25
- [x] Phase 3: Government Triage Workflow (5/5 plans) — completed 2026-05-31
- [x] Phase 3.1: Admin Report Detail Split Layout (1/1 plan, INSERTED) — completed 2026-05-26
- [x] Phase 3.2: Dashboard Chart Period Filter + Status History Attribution (2/2 plans, INSERTED) — completed 2026-05-30
- [x] Phase 3.3: Intake Chart Real Data + Attribution Fallback (2/2 plans, INSERTED) — completed 2026-05-30
- [x] Phase 3.4: Org Auto-Assignment + Compact-Row Navigation (2/2 plans, INSERTED) — completed 2026-06-01
- [x] Phase 4: Export and Public Analytics (5/5 plans) — completed 2026-05-31
- [x] Phase 04.1: Ward-Org Link Gap Closure (4/4 plans, INSERTED) — completed 2026-06-01

Total: 18 substantive phases, 59/59 plans — **48/48 v1 requirements satisfied**

</details>

<details>
<summary>✅ v1.1 Stabilise, Launch, and Triage (Phases 5–7) — SHIPPED 2026-06-24</summary>

- [x] Phase 5: UAT Stabilisation (4/4 plans) — completed 2026-06-05
- [x] Phase 6: Production Launch + Git Branching Workflow (5/5 plans) — completed 2026-06-22
- [x] Phase 7: Admin Triage UX + Public Map (13/13 plans) — completed 2026-06-23

Total: 3 phases, 22/22 plans — **23/23 v1.1 requirements satisfied**

</details>

### 🚧 v1.2 Org Scoping Security (In Progress)

**Milestone Goal:** Organisation scoping is a real access-control boundary. A user sees and changes only the reports of their own organisation and those under it ("in scope"), and only super-admins are global.

- [ ] **Phase 8: Organisation-Scoped Report Views** - Every list, export and count built from report data shows a scoped user only their own organisation's reports
- [ ] **Phase 08.1: Close v1.1 audit gaps**
- [ ] **Phase 9: Protected Report Changes** - Report changes are refused outside the user's organisation and cannot be forged by another website
- [ ] **Phase 10: Organisation Assignment and Account Controls** - Admins see and set organisations within their own reach, every change is recorded, unassigned accounts can be cleared
- [ ] **Phase 11: No Access Without an Organisation** - Accounts with no organisation and deactivated accounts reach nothing
- [ ] **Phase 12: Public Endpoint and Admin Page Hardening** - The public ward boundaries endpoint withstands floods and production admin pages send security headers

**Ordering and rollout notes:**

- Until Phase 11 lands, a non-super-admin with no organisation is still global. Phases 8-10 should work out what an account can reach in one place, so Phase 11 changes a single rule.
- Merging to `staging` deploys staging; the milestone merge to `main` delivers every phase to production at once. For unassigned accounts to be assigned before they lose access there, either merge Phase 10 to `main` first, or assign them immediately after the single deploy.
- Only the initial seed sets the super-admin flag, and migration 003 defaulted accounts that already existed to not super-admin. Confirm an active super-admin in each environment before Phase 11 is deployed.
- Phase 12 shares no scoping logic and can run in parallel or be pulled forward.
- Decided: a report is in scope by its assigned organisation, falling back to its ward's organisation when none is assigned. The current code uses only the ward's, so Phase 8 changes this.

## Phase Details

### Phase 8: Organisation-Scoped Report Views
**Goal**: A user assigned to an organisation can work with reports again, and everything that reads report data shows only reports of that organisation and those under it. Super-admins still see everything. The broken scoped list query is repaired first because the other scope checks build on it, and the two-organisation real-database test harness used by later phases starts here.
**Depends on**: Nothing
**Requirements**: SCOPE-01, SCOPE-02, SCOPE-04, SCOPE-05, SCOPE-07
**Success Criteria** (what must be TRUE):
  1. A user assigned to an organisation opens the report list and it loads without errors, with the list and its counts covering only in-scope reports, while a super-admin still sees every report
  2. A scoped user who opens an out-of-scope report by its ID or URL is refused and receives none of its data
  3. CSV and GeoJSON exports downloaded by a scoped user contain only in-scope reports, so no submitter contact from another organisation appears
  4. The duplicates list of a report shows a scoped user only in-scope reports
  5. Dashboard stats, the intake chart, analytics and ward boundary counts shown to a scoped user total only in-scope reports
**Plans**: TBD
**UI hint**: yes

### Phase 08.1: Close v1.1 audit gaps (INSERTED)

**Goal:** [Urgent work - to be planned]
**Requirements**: TBD
**Depends on:** Phase 8
**Plans:** 0 plans

Plans:
- [ ] TBD (run /gsd-plan-phase 08.1 to break down)

### Phase 9: Protected Report Changes
**Goal**: A report changes only when the person behind the request is allowed to change it. Scoped users act only on in-scope reports and reassign only within their own subtree, and other websites cannot act on their behalf. With reads and writes both scoped, cross-organisation refusals are proven end to end by automated tests.
**Depends on**: Phase 8
**Requirements**: SCOPE-03, SCOPE-06, HARD-02, VER-01
**Success Criteria** (what must be TRUE):
  1. A scoped user who tries to change the status of, resolve, reassign or delete an out-of-scope report is refused, and the report is left unchanged
  2. A scoped user can reassign an in-scope report to their own organisation or one under it, and any other target is refused
  3. A forged request from another website cannot resolve a report, while a signed-in admin can still resolve reports from the admin app on the deployed split-domain setup
  4. The automated test run exercises the real queries and endpoints against a database with two organisations, in CI as well as locally, and fails if any cross-organisation read or write is allowed
**Plans**: TBD

### Phase 10: Organisation Assignment and Account Controls
**Goal**: Admins can see and set which organisation each account belongs to, only within their own reach and with every change on record, so that a super-admin can clear all unassigned accounts before such accounts lose access.
**Depends on**: Phase 8
**Requirements**: ACC-02, ACC-04, ACC-05, AUDIT-01
**Success Criteria** (what must be TRUE):
  1. An admin sees each user's organisation on the Users page, can assign it there, and sees an error message when the assignment fails
  2. A super-admin can find every account that has no organisation and assign each one, leaving none unassigned
  3. A scoped admin cannot clear their own organisation, create an account with no organisation, or manage accounts outside their subtree, whether through the Users page or by calling the API directly
  4. Every change to a user's organisation is recorded with who made it, when, and the old and new values
**Plans**: TBD
**UI hint**: yes

### Phase 11: No Access Without an Organisation
**Goal**: Access is denied by default and account changes take effect immediately. Only super-admins are global, an account with no organisation reaches nothing, and a deactivated account is shut out on its next request.
**Depends on**: Phase 9, Phase 10
**Requirements**: ACC-01, ACC-03
**Success Criteria** (what must be TRUE):
  1. A non-super-admin with no organisation, including a newly created account, gets no report data from the list, detail, duplicates, exports or stats, and can change no report or account, so they cannot assign themselves an organisation
  2. A user deactivated while signed in is refused on their very next request, without waiting for the session to expire
  3. After rollout, accounts assigned beforehand keep working with their organisation's reports, and at least one active super-admin in each environment can still sign in and see everything
**Plans**: TBD

### Phase 12: Public Endpoint and Admin Page Hardening
**Goal**: Hostile traffic cannot use the public ward boundaries endpoint to exhaust the server, and production admin pages carry headers that block framing and unapproved content. Production admin pages are served separately from the backend's nginx, so headers set only there do not cover them.
**Depends on**: Nothing
**Requirements**: HARD-01, HARD-03
**Success Criteria** (what must be TRUE):
  1. Rapid repeated requests for the public ward boundaries, sent straight to the origin, are throttled or answered from a cache instead of each one querying the database
  2. The ward boundary overlay on the public map still loads for ordinary visitors
  3. Admin pages on the production site return Content-Security-Policy and `X-Frame-Options` headers, and cannot be embedded in another site
  4. Admin pages still work with those headers in place: maps, charts and report photos load
**Plans**: TBD
**UI hint**: yes

## Progress

**Execution Order:** 8, 8.1, 9, 10, 11, 12 (Phase 12 has no dependency and may run earlier)

| Phase | Milestone | Plans Complete | Status | Completed |
|-------|-----------|----------------|--------|-----------|
| 8. Organisation-Scoped Report Views | v1.2 | 0/TBD | Not started | - |
| 08.1. Close v1.1 audit gaps (INSERTED) | v1.2 | 0/TBD | Not started | - |
| 9. Protected Report Changes | v1.2 | 0/TBD | Not started | - |
| 10. Organisation Assignment and Account Controls | v1.2 | 0/TBD | Not started | - |
| 11. No Access Without an Organisation | v1.2 | 0/TBD | Not started | - |
| 12. Public Endpoint and Admin Page Hardening | v1.2 | 0/TBD | Not started | - |

---

## Backlog (v1.1)

*(empty — all items promoted to Phase 7)*
