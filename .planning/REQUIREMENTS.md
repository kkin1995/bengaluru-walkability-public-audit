# Requirements: v1.1.1 Citizen Redesign

**Defined:** 2026-12-29
**Core value:** Citizens can report a broken footpath in 60 seconds and the government can act on it

Design truth: `.claude/skills/sketch-findings-namma-daari/`. Accountability facts: `.planning/research/ACCOUNTABILITY.md`.

## v1.1.1 Requirements

### Design system
- [ ] **DSGN-01**: Citizen screens use the baseline tokens, type and components; admin screens look unchanged
- [ ] **DSGN-02**: Every citizen label is shown in English and Kannada
- [ ] **DSGN-03**: Citizen screens pass the baseline QA checks for narrow and wide phones, text zoom, keyboard, screen reader labels and bottom safe area

### Home and map
- [ ] **HOME-01**: Citizen lands on one map fitted to their ward, or a city overview with search and retry when location is denied, unavailable or outside GBA
- [ ] **HOME-02**: Citizen sees total and resolved counts for the selected geography, covering all reports in it
- [ ] **HOME-03**: Citizen can search by ward or place (English or Kannada) and pick a corporation and ward
- [ ] **HOME-04**: Citizen can switch All / Unresolved (default) / Resolved and filter by category and age
- [ ] **HOME-05**: Citizen can toggle ward outlines and names, read the map key, and preview a report from its marker
- [ ] **HOME-06**: Ward, filters and viewport persist after opening a report and returning; existing public links still work

### Reporting
- [ ] **RPT-01**: Citizen can report via camera or gallery, category, confirmation and success, keeping photo and note on back navigation
- [ ] **RPT-02**: Location comes from photo GPS, else phone GPS, showing source, pin, ward and corporation, with correction when weak, missing or outside GBA
- [ ] **RPT-03**: Citizen sees success only after the server confirms, with report ID, copy and link; a failed submit keeps their input
- [ ] **RPT-04**: Existing safeguards (rate limit, honeypot, photo and proximity dedup, EXIF strip) still apply

### Report detail
- [ ] **DTL-01**: Citizen can open a report by direct link, see its evidence and history, share it and copy its ID
- [ ] **DTL-02**: Citizen can tell why a report is Resolved (admin or resident)

### Resident follow-ups
- [ ] **FLW-01**: Citizen can post Still there / Partially fixed / Cleared with a photo and optional note; it appears immediately
- [ ] **FLW-02**: Follow-ups are rate-limited, honeypot-protected, deduplicated by photo and EXIF-stripped
- [ ] **FLW-03**: A report is Resolved when an admin resolves it or the latest visible follow-up is Cleared; a later Still there reopens it
- [ ] **FLW-04**: Admin can hide or restore a follow-up, and the public status recalculates

### Accountability
- [ ] **ACC-01**: Citizen sees the footpath chain for the report's location, grouped Engineering, Administration and Elected, with Ward Engineer most prominent
- [ ] **ACC-02**: Each name shows its source and date; missing names (including AEE and EE) read "name not yet verified"; vacant posts say so
- [ ] **ACC-03**: Ward-level AE and revenue officer names are labelled "Listed for this area, not yet verified", and the citizen can flag a wrong one
- [ ] **ACC-04**: Officials are stored with source, status and effective date, and can be re-imported without a code change to the page
- [ ] **ACC-05**: The 21 wards with wrong or misspelled MLA/MP data are corrected
- [ ] **ACC-06**: The city officials dataset is credited (CC BY 4.0); no officials' phone numbers or personal emails are published

## Future Requirements
- RTI requests to the five corporations for EE, AEE and ward AE names
- Verified ward-level engineer names
- Auto-assign report to the ward's corporation
- Email notifications (weekly digest; reporter status changes)

## Out of Scope
| Feature | Reason |
|---------|--------|
| Production deployment | Staging only for this milestone |
| Admin redesign | Baseline covers citizen screens |
| List view, carousel, "My Reports", face/plate blurring | Excluded by the design spec |
| Filing complaints with GBA or assigning work | The app documents and identifies; it does not file |
| Heatmap layer on the public map | Not in the design |
| Redesign of the stats page | Not in the design; the existing page stays |

## Traceability
| Requirement | Phase | Status |
|-------------|-------|--------|
