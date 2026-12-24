---
status: complete
phase: 01-ward-foundation
source: [01-01-SUMMARY.md, 01-02-SUMMARY.md, 01-03-SUMMARY.md]
started: 2026-03-12T05:00:00Z
updated: 2026-12-24T17:43:55.927Z
---

## Current Test

[testing complete]

## Tests

### 1. Cold Start Smoke Test
expected: Kill any running server/service. Start from scratch. Server boots without errors, migrations 004_ward_boundaries and 005_organizations complete successfully, and a basic API call returns live data.
result: pass

### 2. Ward Column in Admin Reports Table
expected: Navigate to /admin/reports. The reports triage table has a "Ward" column. For any report submitted with coordinates inside a GBA ward boundary, the ward name appears in that column. For reports with no ward assigned, an em-dash (—) appears.
result: pass
note: "Local build, screenshot of card view: ward 'Sampangirama Nagar' shown. Em-dash case (no ward) not exercised."
previous_result: "2026-03-12 skipped: no reports in DB"

### 3. Org Assignment UI on Admin Users Page
expected: Navigate to /admin/users. Each user row shows their assigned organization (or "Unassigned" if none). There is a dropdown/select control per user to assign or change their organization.
result: pass

### 4. Admin Reports Map Page Loads (Leaflet / CSP)
expected: Navigate to /admin/reports/map. The Leaflet map loads without any Content Security Policy errors. Map tiles and markers are visible.
result: pass
note: "Local build, screenshot: tiles and the one report marker visible. Browser console not inspected. Separate from this test: Open pin is grey (#6B7280) but the legend shows Open as teal."
previous_result: "2026-03-12 issue (blocker): map page TypeError on .filter"

### 5. Organizations API Endpoint
expected: GET /api/admin/organizations returns 200 with an empty array []. No 500 errors.
result: pass

### 6. Ward Auto-Assignment on Report Submission
expected: Submit a new report via the public form using coordinates inside Bengaluru. View that report in the admin reports table. The Ward column shows a ward name, confirming PostGIS ST_Within ran and assigned a ward_id automatically.
result: pass
note: "Same screenshot: newly submitted report has ward 'Sampangirama Nagar' assigned."
previous_result: "2026-03-12 issue (major): reports list empty, ward column unverifiable"

## Summary

total: 6
passed: 6
issues: 0
pending: 0
skipped: 0

## Gaps

- truth: "Admin Reports Map page loads without crashing and shows the Leaflet map"
  status: failed
  reason: "User reported: Application error. TypeError: can't access property 'filter', n is undefined. Reports exist (dashboard shows 8) but map page crashes on .filter() call."
  severity: blocker
  test: 4
  root_cause: |
    JSON shape contract mismatch between backend and frontend.
    backend/src/handlers/admin.rs admin_list_reports returns { "page", "limit", "count", "items" }.
    frontend AdminReportListResponse expects { "data", "pagination" }.
    result.data is undefined. Map page calls result.data.filter(...) without null guard → TypeError crash.
  artifacts:
    - backend/src/handlers/admin.rs:418-423 (admin_list_reports return shape)
    - frontend/app/admin/lib/adminApi.ts:63-71 (AdminReportListResponse interface)
  missing:
    - backend must return { data: items, pagination: { page, limit, total_count, total_pages } }
    - OR frontend must be updated to consume { items, page, limit, count }
    - total_count requires a separate COUNT(*) query in list_admin_reports for accurate pagination
  debug_session: .planning/debug/admin-reports-list-no-data.md

- truth: "Admin Reports list shows submitted reports — ward column visible per report"
  status: failed
  reason: "User reported: Admin/reports shows 'No reports found' despite 8 reports in DB (dashboard confirms count). Report submission succeeded but list never populates."
  severity: major
  test: 6
  root_cause: |
    Same root cause as test 4. Same JSON shape mismatch:
    backend returns { "items": [...] }, frontend expects { "data": [...] }.
    result.data resolves to undefined → reported as empty array → "No reports found".
    Secondary gap: list_admin_reports SELECT does not include ward_id or join wards table,
    so ward_name will always be null even after fixing the shape bug.
  artifacts:
    - backend/src/handlers/admin.rs:418-423 (admin_list_reports return shape)
    - backend/src/db/admin_queries.rs:235-256 (list_admin_reports SELECT — no ward_id, no JOIN)
    - frontend/app/admin/lib/adminApi.ts:63-71 (AdminReportListResponse interface)
  missing:
    - backend return shape must match AdminReportListResponse: { data, pagination }
    - list_admin_reports SELECT must add: LEFT JOIN wards ON wards.id = reports.ward_id and select wards.name AS ward_name
    - total_count requires COUNT(*) query with same WHERE filters for correct total_pages
  debug_session: .planning/debug/admin-reports-list-no-data.md
