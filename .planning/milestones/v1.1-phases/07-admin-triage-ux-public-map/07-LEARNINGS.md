---
phase: 07
phase_name: "Admin Triage UX + Public Map"
project: "Bengaluru Walkability Public Audit"
generated: "2026-11-13"
counts:
  decisions: 10
  lessons: 9
  patterns: 9
  surprises: 6
missing_artifacts: []
---

# Phase 07 Learnings: Admin Triage UX + Public Map

## Decisions

### Corporation filter uses a subquery, not a JOIN
`corporation_id` filters with `reports.ward_id IN (SELECT id FROM wards WHERE org_id = $N)`.

**Rationale:** Keeps `build_report_where_clause` simple and composable, and stays additive to the existing `org_id` recursive-CTE scoping. Out-of-scope wards yield zero rows for scoped admins.
**Source:** 07-01-SUMMARY.md

---

### Filter IDs typed as `Option<Uuid>` at the Axum boundary
`ward_id`, `corporation_id` and `corp_id` are `Option<Uuid>`, so non-UUID input is rejected with 422 at deserialization. All SQL uses `$N` bound parameters.

**Rationale:** Input validation without explicit code (T-07-02, ASVS V5).
**Source:** 07-01-SUMMARY.md

---

### Export filtering by ward/corp is out of scope
`build_export_where_clause()` passes `None, None` for ward/corp.

**Rationale:** Deferred per D-04; this phase only covers the queue and list views.
**Source:** 07-01-SUMMARY.md

---

### Custom popover for corp/ward selects, `position: absolute`, no third-party library
The corp select and searchable ward popover are built from React primitives. They use `position: absolute` inside a relative wrapper rather than `fixed`.

**Rationale:** Avoids a new supply-chain dependency (T-07-SC) and the iOS Safari fixed-position scroll-offset bug.
**Source:** 07-04-SUMMARY.md

---

### Public ward boundary endpoint is separate from the admin one
Admin route renamed to `/api/admin/wards/boundaries` (still auth-gated). New public `GET /api/wards/boundaries` returns only `ward_name`, `ward_number` and geometry, with `Cache-Control: public, max-age=86400` and no rate limit.

**Rationale:** Resolves the route conflict. The public payload omits `unresolved_count` and internal UUIDs (T-07-04). 24h nginx and Cloudflare edge caching makes a rate limit unnecessary (D-23).
**Source:** 07-02-SUMMARY.md

---

### Status bucketing lives in one shared helper, `publicStatusMatches`
Both the chip counts and the map render filter delegate to `publicStatusMatches(status, bucket)`, which delegates to `publicStatusLabel`. Open = open/acknowledged/assigned; In progress = in_progress; Resolved = resolved/closed.

**Rationale:** Prevents the two call sites drifting apart again (the TRIAGE-03 defect).
**Source:** 07-11-SUMMARY.md, 07-UAT.md

---

### `WardBoundaryLayer` stays inside `ReportsMap.tsx`, with the stroke colour resolved at render time
The layer sits inside the `ssr:false` boundary. The stroke colour is read via `getComputedStyle` with an oklch fallback.

**Rationale:** Leaflet touches `window`, and Leaflet SVG does not inherit CSS custom properties.
**Source:** 07-05-SUMMARY.md

---

### Responsive before/after photo grid uses an inline `<style>` with a media query, not a JS width check
`.ba-grid` switches at `@media (min-width: 768px)`.

**Rationale:** The page is a Next.js server component, so there is no `window` at render time and the layout must be SSR-safe.
**Source:** 07-06-SUMMARY.md

---

### Test TEST-01 with a 1/4-scale proxy image
The `bake_orientation_6_iphone_portrait_dimensions` test uses 756×1008 instead of 3024×4032.

**Rationale:** The rotation math is scale-independent, and the proxy avoids a ~35 MB allocation in debug builds. The doc-comment records the relationship.
**Source:** 07-03-SUMMARY.md

---

### TrendChart measures its own width and renders `LineChart` only when width > 0
`ResponsiveContainer` was removed in favour of `useRef` + `ResizeObserver` + `useState`.

**Rationale:** Gives Recharts concrete geometry on first paint, which `ResponsiveContainer` could not guarantee on mobile.
**Source:** 07-13-SUMMARY.md

---

## Lessons

### `overflow-x: auto` silently forces `overflow-y: auto` and clips absolute popovers
The corp popover was unclickable and the ward list was fully clipped.

**Context:** CSS spec: if one overflow axis is non-visible, the other can't stay visible. The geo filter bar had `overflow-x: auto`. The fix removed it and added an `onKeyDown` Enter handler to the ward search (Enter selected nothing before).
**Source:** 07-UAT.md (Gap for test 1)

---

### Inline padding shorthand overrode the `admin-safe-bottom` class
MOB-01/02/03/05 failed UAT after plan 07-07 even though the class was applied.

**Context:** Fixed in a93a19b during the UAT session, before sign-off.
**Source:** 07-08-SUMMARY.md

---

### The real bottom-nav height was ~67px, not the 56px in UI-SPEC, and `env(safe-area-inset-bottom)` can be 0
Without `viewport-fit: cover`, iOS Safari returns 0 for the safe-area inset. Effective padding was only 56px, hiding ~11px of the last item.

**Context:** Re-fixed to `calc(76px + env(safe-area-inset-bottom, 0px))` (67px nav + 9px buffer, explicit `0px` fallback).
**Source:** 07-10-SUMMARY.md

---

### Two divergent bucketing functions caused count/render drift
Chip counts used `publicStatusLabel` (acknowledged → Open). The render filter put acknowledged/assigned under In progress. An acknowledged report showed on the map under an "In progress · 0" chip.

**Context:** An earlier fix (bc568ee) was reported as done but did not fix the render path. Re-verify UAT caught it, and 07-11 fixed the root cause. `statusMatch()` in `map/page.tsx` was also dead code that was never called.
**Source:** 07-11-SUMMARY.md, 07-REVERIFY-UAT.md

---

### SVG hit-testing order: later elements win, so async-loaded polygons swallowed marker clicks
Ward GeoJSON loads asynchronously, so its paths were appended after the CircleMarker paths. The transparent `fillOpacity: 0` fill sat on top and swallowed clicks.

**Context:** Found at the 07-12 checkpoint, not in plan or UAT. Fixed with a dedicated `wardBoundaryPane` at z-index 390 (overlayPane is 400).
**Source:** 07-12-SUMMARY.md

---

### Making polygons hoverable also made them focusable
`fill: true, fillOpacity: 0` (needed so the interior catches hover) turned each ward into a focusable SVG path, and clicking showed a black default focus rectangle.

**Context:** Fixed with `.leaflet-interactive:focus { outline: none }` in `globals.css` plus a `_path.blur()` click handler.
**Source:** 07-12-SUMMARY.md, 07-REVERIFY-UAT.md

---

### `isAnimationActive={false}` did not fix the blank MOB-03 chart
Two independent root causes were needed: a zero-width race in `ResponsiveContainer` (fixed via measured width), and sparse category data. With `dot={false}`, Recharts needs at least two points to draw a segment, and categories appeared in only 1–2 of 12 weeks.

**Context:** The width fix alone was necessary but not sufficient. `transformTrendData` now zero-fills every (category, week) pair.
**Source:** 07-REVERIFY-UAT.md, 07-13-SUMMARY.md

---

### A parallel worktree based on `main` lacked earlier plans' changes
Plan 07-09 expected a Legend formatter from 07-07 that wasn't in its base, so it had to add it.

**Context:** Gap-closure plans that depend on earlier plans' commits need the right base branch.
**Source:** 07-09-SUMMARY.md

---

### `cargo sqlx prepare` finds nothing here because the project uses runtime queries
`.sqlx/` is intentionally empty and offline builds are unaffected.

**Context:** The plan said to commit updated `.sqlx/` files. No metadata is needed for runtime `sqlx::query()` strings.
**Source:** 07-01-SUMMARY.md

---

## Patterns

### Recharts on mobile: explicit measured width, zero-filled series
Measure the container with `ResizeObserver`, render the chart only when width > 0, and normalize sparse series to a full grid of zeros.

**When to use:** Any Recharts line chart that renders blank or axes-only on iOS or mobile viewports.
**Source:** 07-13-SUMMARY.md

---

### Delegate to one shared predicate to prevent count/render drift
Export a single helper and make every call site (chip counts, marker filter) use it. Back it with regression-guard tests that encode the exact defect.

**When to use:** Whenever the same categorization feeds both a displayed count and a filtered list.
**Source:** 07-11-SUMMARY.md

---

### Dedicated Leaflet pane for z-order control
Create a custom pane below `overlayPane` in a `useEffect` and render overlay GeoJSON into it.

**When to use:** Any async-loaded or transparent overlay that must not intercept clicks on markers.
**Source:** 07-12-SUMMARY.md

---

### Defence-in-depth focus suppression for Leaflet SVG paths
Combine a global `outline: none` rule on `.leaflet-interactive` with a programmatic `blur()` on click.

**When to use:** Interactive Leaflet polygons that show a focus rectangle on click.
**Source:** 07-12-SUMMARY.md

---

### Public cached GeoJSON endpoint: header tuple plus exact-match nginx location
Return `([(CACHE_CONTROL, ...)], Json(body))` from the handler, add `location = /path` before the prefix `/api/` block, and skip `limit_req` on cached data. Strip sensitive fields from the public payload.

**When to use:** Static-ish geographic data served without auth.
**Source:** 07-02-SUMMARY.md

---

### Lazy fetch, cache in state, fail silently
The ward overlay fetches on first toggle, caches the GeoJSON, and treats an error as a dimmed button with no error text.

**When to use:** Optional decorative map layers that shouldn't block the primary UI.
**Source:** 07-05-SUMMARY.md

---

### Ref mirrors for state read inside `fetchReports`
`corpIdRef` / `wardIdRef` mirror the existing `categoryRef` / `statusRef` pattern to avoid stale closures. A corp change resets `wardId` before narrowing the ward list.

**When to use:** Filter bars where fetch callbacks are memoized but must read the latest filter state.
**Source:** 07-04-SUMMARY.md

---

### Deterministic two-row compact layout for mobile lists
`photo (flexShrink: 0) | column[row1, row2]`, with a `flex: 1` truncating sibling in each row, rather than `flexWrap: wrap`.

**When to use:** Dense list rows at 375px with badges and action buttons.
**Source:** 07-10-SUMMARY.md

---

### UAT in layers: per-requirement checklist, conversational UAT, then targeted re-verify loops
A signed checklist (07-UAT-CHECKLIST.md), then conversational UAT, then REVERIFY and REVERIFY2 re-testing only the failed gaps, then a human-verify pass on staging devices for items jsdom can't check.

**When to use:** Phases with visual or mobile-browser behaviour that unit tests can't assert.
**Source:** 07-UAT.md, 07-REVERIFY-UAT.md, 07-REVERIFY2-UAT.md, 07-HUMAN-VERIFY-UAT.md

---

## Surprises

### The signed UAT checklist passed 13/13, but conversational UAT found 8 issues
**What:** 07-08 recorded all 13 requirements PASS, verified on the local Docker stack. The later conversational UAT, with a note that it re-verifies the same requirements, found 8 issues (5 major).
**Impact:** Led to five gap-closure plans (07-09 through 07-13), taking the phase from 8 plans to 13.
**Source:** 07-08-SUMMARY.md, 07-UAT.md

---

### TRIAGE-03 failed twice
**What:** Bug fix bc568ee was reported as done, but re-verify showed Open reports still rendering under "In progress".
**Impact:** Required plan 07-11 to fix the actual render-path divergence.
**Source:** 07-UAT.md, 07-REVERIFY-UAT.md, 07-11-SUMMARY.md

---

### MOB-03 needed two separate root-cause fixes, and plan 07-09's fix didn't help
**What:** The `isAnimationActive={false}` re-fix was ineffective in Chrome simulated mobile. After the width fix, lines still didn't render on real data until sparse categories were zero-filled.
**Impact:** Three plans (07-07, 07-09, 07-13) touched the same chart.
**Source:** 07-REVERIFY-UAT.md, 07-13-SUMMARY.md

---

### Ward overlay swallowed marker clicks
**What:** With WARDS on, clicking a report marker did nothing, because of SVG paint order.
**Impact:** An extra commit (06f1398) and a new Leaflet pane were added after the checkpoint.
**Source:** 07-12-SUMMARY.md

---

### Test-count discrepancy: 22 pre-existing failures vs "933/933 pass"
**What:** 07-13 reports 22 pre-existing failing tests in 4 suites (page.dedup, reports-page, reports/[id], reports/map). 07-VERIFICATION.md reports the full frontend suite as 933/933 passing across 59 suites.
**Impact:** The two artifacts disagree on suite state. Re-run the suite before relying on either claim.
**Source:** 07-13-SUMMARY.md, 07-VERIFICATION.md

---

### Real-device testing was hard to arrange
**What:** A phone couldn't reach the local dev server on campus WiFi, so MOB-01/02 were first re-verified in a simulated 375px browser. iOS Safari also blocks the Analytics page offline, so the MOB-06 null-GeoJSON path couldn't be exercised that way.
**Impact:** Both were closed later on staging via real devices and DevTools request blocking. The staging single-day data also showed two dots with no connecting line, which was expected.
**Source:** 07-REVERIFY-UAT.md, 07-UAT.md, 07-HUMAN-VERIFY-UAT.md
