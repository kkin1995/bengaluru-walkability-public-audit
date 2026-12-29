---
phase: 05
phase_name: "UAT Stabilisation"
project: "Bengaluru Walkability Public Audit"
generated: "2026-12-25"
counts:
  decisions: 9
  lessons: 8
  patterns: 7
  surprises: 6
missing_artifacts: []
---

# Phase 05 Learnings: UAT Stabilisation

## Decisions

### Bake EXIF orientation into pixels before stripping EXIF
`bake_orientation` runs before `strip_exif`, re-encodes at JPEG quality 85, and returns the input unchanged when orientation is 1 or absent. New uploads only.

**Rationale:** Stripping EXIF also removes the orientation tag. Skipping the no-op case avoids an unnecessary decode and re-encode.
**Source:** 05-01-PLAN.md

---

### Hand-written orientation tag parser
A small TIFF IFD0 parser reads tag 0x0112 in both byte orders instead of adding an `exif` crate. The `image` crate was added for decode and rotate.

**Rationale:** Avoids another dependency for a single tag.
**Source:** 05-01-SUMMARY.md

---

### Filter public status history at the SQL layer only
The public query excludes `acknowledged` rows and notes beginning `Auto-assigned`. Writes and the admin history are unchanged.

**Rationale:** Citizens see one Open entry while admins keep the full audit trail.
**Source:** 05-01-PLAN.md

---

### Add new location_source values and keep the old ones
`GPS_API`, `EXIF_GPS` and `MANUAL_ADJUST` were added and existing rows converted. `manual_pin` and `exif` remain in the enum but are not emitted.

**Rationale:** PostgreSQL does not support dropping enum values.
**Source:** 05-01-PLAN.md

---

### Date-based today counter
`today_count` counts reports by `created_at::date = CURRENT_DATE`, independent of status. The status cards were not changed.

**Rationale:** The counter had been derived from the submitted-status count.
**Source:** 05-01-PLAN.md, 05-03-PLAN.md

---

### Inline MapSizeUpdater in each map component
The `invalidateSize` helper is duplicated in `LocationMap.tsx` and `ReportsMap.tsx`.

**Rationale:** It is 8 lines, and keeping it inline keeps each fix self-contained.
**Source:** 05-02-SUMMARY.md

---

### Navigation choice lives in the caller
"Report another" was changed in `report/page.tsx` through the callback prop, leaving `SuccessCard` untouched.

**Rationale:** Mirrors the existing `onClose` handler.
**Source:** 05-02-PLAN.md

---

### Inject BUILD_HASH through the Vercel build command
`NEXT_PUBLIC_BUILD_HASH=$(git rev-parse --short HEAD) npm run build`, documented in `deploy.yml`.

**Rationale:** The frontend deploys to Vercel, not the LXC Docker stack, and the value must change on every deploy (D-28).
**Source:** 05-04-PLAN.md, 05-04-SUMMARY.md

---

### Defer the admin scroll-trap root cause
The `overflow: hidden` wrapper in `admin/layout.tsx` was recorded but not fixed within the phase, and verification passed with an override.

**Rationale:** The file was outside the plan's scope and affects every admin page.
**Source:** 05-03-SUMMARY.md, 05-VERIFICATION.md

---

## Lessons

### A new enum value cannot be used in the transaction that adds it
Migration 015 crashed the backend at startup with PostgreSQL 55P04. It had to be split into 015 (add values) and 016 (update rows), commit f5b9914.

**Context:** The `sqlx:noTransaction` pragma the plan and summaries relied on does not exist in SQLx 0.7.
**Source:** 05-UAT.md

---

### Passing tests and static verification did not prove the app boots
The summary reported 249 passing tests and verification marked the migration VERIFIED by reading its text. The first cold start failed.

**Context:** No database was available during execution or verification, so migrations never ran. Run them against a real database before marking them done.
**Source:** 05-01-SUMMARY.md, 05-VERIFICATION.md, 05-UAT.md

---

### Check who navigates to a route before redirecting it
The permanent `/report` to `/` redirect also intercepted `router.push('/report')`, silently sending users home after choosing a photo. The `/report` redirect was removed (c165e67).

**Context:** The page was treated as deprecated but was still the live report form. Plan, summary and verification all passed it.
**Source:** 05-02-PLAN.md, 05-UAT.md

---

### Acceptance criteria limited to named files can pass while the bug remains
FIX-09's grep checks on `admin/page.tsx` and `admin.css` passed, but the trap was in `admin/layout.tsx`.

**Context:** Criteria should test the behaviour, or the file list should cover the whole container chain.
**Source:** 05-03-PLAN.md, 05-03-SUMMARY.md, 05-VERIFICATION.md

---

### Enumerate every emitter when renaming a value
The plan listed three `location_source` assignments and missed the map-pin drag callback.

**Context:** Caught during execution and set to `MANUAL_ADJUST`.
**Source:** 05-02-SUMMARY.md

---

### A fix on one page does not cover other consumers of the same field
The photo URL fix applied to `reports/[id]`; UAT then noticed no photo in the `/map` popup.

**Context:** Resolved as not a bug: the GeoJSON endpoint omits `image_url` by design (WR-04).
**Source:** 05-UAT.md

---

### A real-device upload does not prove the rotate path ran
The iPhone photo was stored upright but at 4032×3024, so the orientation-6 branch was not confirmed exercised.

**Context:** Closing this needs a raw JPEG verified to carry orientation 6 before upload. Still recorded as partial.
**Source:** 05-UAT.md

---

### Operator configuration needs its own post-deploy check
The repository could not show whether the Vercel build command was set.

**Context:** Confirmed on 2026-06-24: the staging footer showed `61acdfb`.
**Source:** 05-VERIFICATION.md, 05-HUMAN-UAT.md

---

## Patterns

### Orientation then strip upload pipeline
Validate, hash, bbox and rate limit, bake orientation, strip EXIF, write.

**When to use:** Any change to image processing on upload.
**Source:** 05-01-SUMMARY.md

---

### MapSizeUpdater child component
`useMap()` plus a 100 ms `setTimeout` calling `invalidateSize()`, cleared on unmount.

**When to use:** Leaflet maps that render with grey or partial tiles after mount.
**Source:** 05-02-PLAN.md

---

### Rebuild public image URLs from the filename
`API_BASE_URL + "/uploads/" + image_url.split("/uploads/").pop()`.

**When to use:** The browser receives a URL containing an internal Docker hostname.
**Source:** 05-02-SUMMARY.md

---

### Label map with legacy fallbacks
A record plus a helper (`getLocationSourceLabel`, mirroring `getCategoryLabel`) that also maps old values and falls back to the raw string.

**When to use:** Displaying enum values, especially during a rename.
**Source:** 05-03-PLAN.md, 05-03-SUMMARY.md

---

### Group backend and migration fixes in one plan
Four fixes needing Rust compilation or a migration shared one plan; file ownership kept the other plans from overlapping.

**When to use:** Batches of small bug fixes executed in parallel.
**Source:** 05-01-PLAN.md, 05-02-PLAN.md, 05-03-PLAN.md

---

### Blocking decision checkpoint for deploy-path ambiguity
Execution paused for the user to choose the build-hash injection point before editing files.

**When to use:** Options that need different files or dashboard access.
**Source:** 05-04-PLAN.md

---

### Cold start as the first UAT test
`docker compose up --build` from scratch caught the migration blocker.

**When to use:** Any phase with migrations or startup changes.
**Source:** 05-UAT.md

---

## Surprises

### The migration stopped the backend from starting
A change reported complete and verified was a startup blocker.

**Impact:** Extra migration (016) and a fix commit during UAT.
**Source:** 05-UAT.md

---

### One of the redirect fixes broke the core reporting flow
Adding the `/report` redirect made photo selection loop back to home.

**Impact:** Blocker found in UAT; the redirect was removed while `/reports` kept its redirect.
**Source:** 05-UAT.md

---

### The frontend does not deploy through the CI pipeline
Production frontend builds happen on Vercel; `deploy.yml` builds only the backend.

**Impact:** Build-hash injection became dashboard configuration that the repo cannot verify.
**Source:** 05-04-PLAN.md

---

### The scroll bug was not where the plan looked
The trap was in `admin/layout.tsx`, outside the plan's files.

**Impact:** FIX-09 was deferred despite the phase passing verification.
**Source:** 05-03-SUMMARY.md

---

### iPhone upload may arrive already rotated
Stored dimensions were landscape for a test expected to be portrait; iOS may have pre-rotated, or the shot was landscape.

**Impact:** The rotate path remains unconfirmed on a real device.
**Source:** 05-UAT.md

---

### The build hash needed no change in the end
The Vercel build command was already configured when checked.

**Impact:** The open FIX-11 item closed without further work.
**Source:** 05-HUMAN-UAT.md
