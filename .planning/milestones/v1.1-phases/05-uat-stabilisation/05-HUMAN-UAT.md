---
status: complete
phase: 05-uat-stabilisation
source: [05-VERIFICATION.md]
started: 2026-06-05T12:45:00Z
updated: 2026-06-24T12:00:00Z
---

## Current Test

[testing complete]

## Tests

### 1. FIX-11 — NEXT_PUBLIC_BUILD_HASH shows real SHA in admin footer (not 0000000)

expected: After setting the Vercel Build Command to `NEXT_PUBLIC_BUILD_HASH=$(git rev-parse --short HEAD) npm run build` in the Vercel dashboard, the admin login footer on staging.nammadaari.com shows a non-zero git short SHA that matches the deployed commit's `git rev-parse --short HEAD`.
result: pass
note: "Confirmed 2026-06-24 — admin footer on staging.nammadaari.com/admin shows '61acdfb' (real git SHA). Vercel build command was already configured correctly; no change needed."

## Summary

total: 1
passed: 1
issues: 0
pending: 0
skipped: 0
blocked: 0

## Gaps
