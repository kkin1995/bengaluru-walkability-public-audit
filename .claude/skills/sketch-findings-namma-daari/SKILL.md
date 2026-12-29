---
name: sketch-findings-namma-daari
description: Locked design baseline (Namma Daari V13) for the citizen-facing app. Use for any UI spec, UI review or frontend work on citizen screens.
---

# Namma Daari design baseline

Scope: **citizen-facing screens only** (home/public map, reporting flow, report detail, and new citizen screens). Admin screens keep their own design.

These decisions are locked. Do not re-ask them or propose alternatives. It supersedes the older "Walkable BLR" tokens in `frontend/app/globals.css` for citizen screens.

## Sources, in order

1. `reference/SPEC.md`: intended production behaviour.
2. `reference/index.html`: runnable prototype, the visual and interaction truth. Open it in a browser (`python3 -m http.server --bind 127.0.0.1` from `reference/`). Do not read it into context; it embeds large assets.
3. `reference/ui.css`: read in order, later rules override earlier ones. `reference/ui.js`: interaction logic (sample data removed).
4. `reference/QA.md`: acceptance checks.

Project decisions override the prototype where they differ:
- Resolved = admin resolution **or** resident "Cleared"; the report page says which. A later "Still there" reopens it. (The prototype counts residents only.)
- Resident follow-ups publish instantly; admins can hide them.

## Tokens (verify against `ui.css`)

| Role | Value |
|---|---|
| Fonts | Inter, Noto Sans Kannada; base 15px/1.45 |
| Ink / secondary text | `#172f27` / `#485e55` |
| App surface | `#fffefa` |
| Primary | `#076346`, hover `#054c35` |
| Selected segment (All/Unresolved/Resolved) | `#075e43` on track `#e9efe9` |
| Selected tint | `#d7ebdd` with text `#095837` |
| Accountability lead card | `#084f3e`, white text |
| Unresolved marker | `#a94429` circle |
| Still there marker | `#996000` rounded square |
| Resolved marker | `#06654a` |
| Partially fixed marker | `#63469e` |
| Urgent | `#a43214` on `#fff0e9` |
| Warning | `#fff5dc`, border `#e2bd76` |
| Focus ring | 3px `#d58220` (map markers differ, see CSS) |
| Radii | buttons 12px, primary 15px, cards 14–18px, sheets 23px |
| Primary button height | 54px (50px on home) |

## Rules

- One map is the landing screen. No list view, carousel arrows, position counters or relative age in the map preview.
- Marker state is shown by shape, symbol and label, not colour alone.
- Ward Engineer is the most prominent accountability entry. Never show sample names or unverified officials as fact.
- Every label supports English and Kannada.
- No demo controls, fixtures or phone frame in production. Never interpolate user content into HTML.
- Missing data gets an honest unavailable state.

## New screens

Compose from these tokens and the existing patterns (bottom preview, dialog sheet, segmented control, expandable role groups). Flag anything the baseline does not cover instead of inventing a new style.
