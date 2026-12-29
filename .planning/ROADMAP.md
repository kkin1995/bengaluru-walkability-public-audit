# Roadmap: Bengaluru Walkability Public Audit

## Milestones

- ✅ **v1.0 MVP** — Phases 1–4 + 10 insertions (shipped 2026-06-01) — [archive](milestones/v1.0-ROADMAP.md)
- ✅ **v1.1 Stabilise, Launch, and Triage** — Phases 5–7 (closed 2026-12-29, on staging; not merged to main) — [archive](milestones/v1.1-ROADMAP.md)
- 🚧 **v1.1.1 Citizen Redesign** — Phases 8–11 (in progress)

## Overview

v1.1.1 rebuilds the citizen-facing app to the Namma Daari V13 baseline and wires it to the real backend. The order follows the data. Reporting comes first: it runs largely on today's API and carries the design foundation. Report detail and resident follow-ups come next, because follow-ups change what "Resolved" means. The map-first home follows, since its markers, filters and totals read that status. Public accountability is last, on the new report detail page.

Constraints: staging only, no production deployment. Admin screens keep their design apart from follow-up moderation. Design truth is `.claude/skills/sketch-findings-namma-daari/`; accountability facts are in `.planning/research/ACCOUNTABILITY.md`.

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
<summary>✅ v1.1 Stabilise, Launch, and Triage (Phases 5–7) — on staging</summary>

- [x] Phase 5: UAT Stabilisation (4/4 plans) — completed 2026-06-05
- [x] Phase 6: Production Launch + Git Branching Workflow (5/5 plans) — completed 2026-06-22
- [x] Phase 7: Admin Triage UX + Public Map (13/13 plans) — completed 2026-06-24

</details>

### 🚧 v1.1.1 Citizen Redesign

- [ ] **Phase 8: Design Foundation and Reporting Flow** - Residents report a footpath problem in the new bilingual design
- [ ] **Phase 9: Report Detail and Resident Follow-ups** - Anyone can open a report and add what they see now
- [ ] **Phase 10: Map-First Home** - Residents land on their own ward and see what is unresolved
- [ ] **Phase 11: Public Accountability** - Residents see who answers for the footpath, and how far each name can be trusted

## Phase Details

### Phase 8: Design Foundation and Reporting Flow
**Goal**: A resident can report a footpath problem in the new bilingual Namma Daari design, on the real backend. The tokens and components built here carry every later citizen screen.
**Depends on**: Nothing
**Requirements**: DSGN-01, DSGN-02, RPT-01, RPT-02, RPT-03, RPT-04, ACC-05
**Success Criteria** (what must be TRUE):
  1. A resident can report from camera or gallery through category, confirmation and success, and going back keeps the photo and note
  2. Confirmation shows the location source (photo GPS, else phone GPS), a map pin, ward and corporation; a weak, missing or outside-GBA location can be corrected, and nothing is published without a point inside GBA
  3. Success appears only after the server confirms, with report ID, copy action and link; a failed submit keeps everything entered for retry
  4. Rate limit, honeypot, photo and proximity dedup, and EXIF stripping still apply to submitted reports
  5. Reporting screens use the baseline tokens, type and components with every label in English and Kannada, and admin screens look unchanged
  6. The 21 wards with wrong or misspelled MLA/MP data show the correct representatives

**Planning notes**:
- Kannada ward names are in `data/gba_wards_2025.geojson` (`ward_name_kn`) but not in the database; they need a migration.
- Decided: a duplicate photo reads "already reported" with a link to the original (today `backend/src/handlers/reports.rs` returns a nil ID).
- Fix MLA/MP data with a new migration, not by editing 009.

**Plans**: TBD
**UI hint**: yes

### Phase 9: Report Detail and Resident Follow-ups
**Goal**: Anyone can open a report, see what has happened to it, and add what they see on the ground now.
**Depends on**: Phase 8
**Requirements**: DTL-01, DTL-02, FLW-01, FLW-02, FLW-03, FLW-04, FLW-05
**Success Criteria** (what must be TRUE):
  1. A resident can open a report by direct link, see its evidence and history, share it and copy its ID
  2. A resident can post Still there, Partially fixed or Cleared with a photo and optional note, and it appears on the report immediately
  3. The newest action decides status: admin resolved or closed, or a Cleared follow-up, reads Resolved and says which; a later Still there or Partially fixed reopens it; stats and export agree
  4. Follow-ups are rate-limited, honeypot-protected, refused when the photo is a repeat, and served without EXIF
  5. An admin can hide or restore a follow-up, and the public status recalculates

**Planning notes**:
- Follow-ups do not exist yet: storage, public endpoints and admin moderation are all new.
- Status rule is decided (criterion 3).

**Plans**: TBD
**UI hint**: yes

### Phase 10: Map-First Home
**Goal**: A resident lands on a map of their own ward and can see what is unresolved and what has been resolved.
**Depends on**: Phase 9
**Requirements**: HOME-01, HOME-02, HOME-03, HOME-04, HOME-05, HOME-06
**Success Criteria** (what must be TRUE):
  1. The map opens fitted to the resident's ward; with location denied, unavailable or outside GBA it shows a city overview with search and retry
  2. The selected geography shows total and resolved counts covering all its reports, and a resident can change it by searching a ward or place in English or Kannada, or by picking corporation and ward
  3. A resident can switch All / Unresolved (default) / Resolved and filter by category and age; pins change to match while the totals stay the same
  4. A resident can toggle ward outlines and names, read a map key that tells states apart by shape and label, and preview a report from its marker
  5. Returning from a report restores ward, filters and viewport, and existing public links still work

**Planning notes**:
- Public APIs have no geography aggregates today, and the report list is paginated, so totals must be counted server side.
- Markers, filters and totals use the same public status rule as report detail.

**Plans**: TBD
**UI hint**: yes

### Phase 11: Public Accountability
**Goal**: A resident can see which offices and representatives answer for the footpath at a report, and how far each name can be trusted.
**Depends on**: Phase 9, Phase 10
**Requirements**: ACC-01, ACC-02, ACC-03, ACC-04, ACC-06, DSGN-03
**Success Criteria** (what must be TRUE):
  1. Report detail shows the footpath chain for the report's location, grouped Engineering, Administration and Elected, with Ward Engineer most prominent
  2. Every name shows its source and date; missing names (including AEE and EE) read "name not yet verified", vacant posts say so, and ward-level AE and revenue officer names read "Listed for this area, not yet verified" with a way to flag a wrong one
  3. Re-importing a reviewed officials file changes the names on the page with no code change, and each entry keeps its source, status and effective date
  4. The city officials dataset is credited (CC BY 4.0), and no officials' phone numbers or personal emails appear on any public page or API
  5. All citizen screens pass the baseline QA checks for narrow and wide phones, text zoom, keyboard, screen reader labels and bottom safe area

**Planning notes**:
- Ward-level names in the source are keyed "number: name", and ward numbers repeat across corporations. The join must resolve to (corporation, ward_number) and report every unmatched or ambiguous row.
- Research data files are git-ignored. The reviewed, contact-free import file must be committed somewhere tracked.
- Decided: cite the city officials dataset with its retrieval date; Ward Engineer is the road maintenance AE, else road infrastructure AE, and electrical AE for lighting; flags go to an admin-viewable list.

**Plans**: TBD
**UI hint**: yes

## Progress

**Execution Order:** 8 → 9 → 10 → 11

| Phase | Milestone | Plans Complete | Status | Completed |
|-------|-----------|----------------|--------|-----------|
| 8. Design Foundation and Reporting Flow | v1.1.1 | 0/TBD | Not started | - |
| 9. Report Detail and Resident Follow-ups | v1.1.1 | 0/TBD | Not started | - |
| 10. Map-First Home | v1.1.1 | 0/TBD | Not started | - |
| 11. Public Accountability | v1.1.1 | 0/TBD | Not started | - |
