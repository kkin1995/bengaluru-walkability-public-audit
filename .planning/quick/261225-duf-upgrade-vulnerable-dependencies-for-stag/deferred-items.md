# Deferred items (found during 261225-duf, out of scope)

## Admin proxy turns backend 204 into 500 (confirmed bug, pre-existing)

- File: `frontend/app/api/admin/[...path]/route.ts`, the final `new NextResponse(await backendRes.arrayBuffer(), ...)`.
- Error: `TypeError: Response constructor: Invalid response status code 204`.
- Affects: delete report, deactivate user, change a user's organisation. The backend action succeeds; the browser receives 500.
- Reproduced locally on both this branch (Next 15) and `origin/staging` (Next 14.2.35). Not checked on the deployed staging site.
- Likely fix: pass `null` as the body when the backend status is 204, plus a test.

## Smaller items

- 184 type errors in frontend `__tests__` files under `tsc --noEmit`; same count on `origin/staging`. CI does not run `tsc` separately.
- `next lint` is deprecated and goes away in Next 16.
- `CLAUDE.md` still says "Next.js 14" (not edited, by instruction).
- GitHub reports 82 Dependabot alerts on the default branch (`main`), which this PR does not change.
