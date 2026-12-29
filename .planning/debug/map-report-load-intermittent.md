---
slug: map-report-load-intermittent
status: awaiting_human_verify
trigger: manual
created: 2026-06-24T13:16:58Z
updated: 2026-06-24T14:20:00Z
goal: find_and_fix
audit_acknowledged:
  milestone: v1.1
  at: 2026-12-24
  status: awaiting_human_verify
---

# Debug Session: map-report-load-intermittent

## Symptoms

**Symptom:** On staging.nammadaari.com, after repeatedly navigating between the map page and individual report pages (map → click dot → popup → "Read More" → single report page → "Map" button → back to map), the map eventually shows the error: "Couldn't load reports - tap to retry."

**Observed behavior:**
- First few cycles work fine: map loads, dots appear, popups open, single report pages load, returning to map works
- After several cycles (exact count unknown), returning to the map shows the error
- Tapping "retry" usually works after a few seconds ("Loading reports" appears briefly, then dots load)
- One occasion: retry failed twice in a row; had to close the tab and reload the site

**Key characteristics:**
- Intermittent — works fine initially, degrades after multiple navigation cycles
- Full page reload (closing and reopening tab) always fixes it
- The retry button eventually works in most cases
- The pattern is: navigate away from map → come back → error

## Current Focus

hypothesis: >
  The root cause is twofold:
  (1) PRIMARY: visibilitychange listener fires on every return to the map tab/page,
  triggering a duplicate fetchReports() call on top of the mount-triggered call,
  and these listeners ACCUMULATE because ReportsMap unmounts/remounts on each
  navigation but the cleanup only removes ONE listener — yet the component mounts
  fresh each time and re-registers a new listener. With Next.js App Router the
  component may mount multiple times if Strict Mode or navigation causes remounts.
  (2) SECONDARY: The GeoJSON endpoint is rate-limited at 2 req/min per IP at BOTH
  nginx and the Axum backend (governor). After several navigation cycles the user
  exhausts the 2 req/min allowance. Fetch returns 429, which the error handler catches
  as a generic "Couldn't load reports" error. The retry succeeds only after the
  rate-limit window resets (~30s after the last penalized request).

test: >
  1. Open DevTools Network tab on staging.nammadaari.com/map.
  2. Navigate map → report page → back to map several times rapidly.
  3. Observe: multiple /api/reports.geojson requests fire per map visit.
  4. Observe: a 429 response on one of the requests → maps to the error state.
  5. Observe: after ~30s the retry succeeds (rate window reset).
  Prediction: each map mount fires 1 fetch (mount) + potentially 1 more from
  visibilitychange if the tab was backgrounded during navigation.

expecting: >
  CONFIRMED when network tab shows 429 responses after several cycles.
  The retry working "after a few seconds" is consistent with rate-limit window reset.

next_action: >
  Apply fix: (a) increase geojson_public nginx rate limit to 10r/m (or remove it
  from the public map flow — rate limiting a page that legitimately re-fetches on
  every mount is too aggressive); (b) fix the visibilitychange listener to use a
  stable ref-based approach so it cannot accumulate across mounts; (c) add
  AbortController so in-flight fetch is cancelled on unmount (prevents stale
  error state from being set after remount).

reasoning_checkpoint:
  hypothesis: >
    The nginx + backend rate limiter (2 req/min per IP) is hit after ~2 navigation
    cycles because each map mount fires at least 1 fetch, and visibilitychange fires
    an additional fetch on each return (tab visible again). After 2-3 round-trips the
    429 is returned and the catch block sets error state to "Couldn't load reports".
    The retry eventually succeeds because the 1-minute governor window has partially
    reset. A full page reload fixes it because it starts a fresh rate-limit key.
  confirming_evidence:
    - "nginx.conf geojson_public zone: rate=2r/m burst=1 nodelay — only 3 requests
      allowed per minute (2 + 1 burst). Returning to the map 3+ times in under
      60 seconds exceeds this."
    - "backend stats.rs: governor::Quota::per_minute(2) — same 2 req/min limit
      enforced in-process as defense-in-depth. Either layer returns 429."
    - "ReportsMap.tsx: fetchReports() called in useEffect([fetchReports]) on mount
      AND in handleVisibilityChange if document.visibilityState === 'visible'.
      On a mobile browser, going back from reports/[id] to /map restores visibility,
      firing BOTH the mount-effect fetch AND the visibilitychange fetch."
    - "The error string 'Couldn't load reports — tap to retry.' in ReportsMap.tsx
      is exactly what the user reported ('Couldn't load reports - tap to retry'),
      confirming this is the right code path."
    - "fetch() with no AbortController signal: navigating away mid-request leaves
      the request in-flight; when it resolves the component is gone but the response
      still consumed a rate-limit token."
    - "Retry 'works after a few seconds': 2 req/min = 30s per token. After 30s the
      governor refills one token and the retry succeeds."
  falsification_test: >
    If the rate limiter is NOT the cause, we would expect: retries fail even after
    60+ seconds of waiting, AND the error persists across full page reloads (which
    give a fresh session). The user reported full reloads always fix it — consistent
    with rate-limit IP key persisting across soft navigations but resetting when
    the tab closes (new requests from fresh page load are within limit again).
    Also: if we raise the rate limit and the bug disappears, the hypothesis is confirmed.
  fix_rationale: >
    (a) Raise geojson_public rate limit from 2r/m to 30r/m (or implement proper
    deduplication so only one fetch fires per mount). The current 2r/m is designed
    for bot/scraper defense but is far too aggressive for a legitimate SPA that mounts
    the map component on every navigation. A real scraper needs 429s; a user navigating
    a map 5 times in a minute should not be penalized.
    (b) Add AbortController cleanup so unmount cancels the in-flight fetch, preventing
    the rate-limit token from being consumed by a now-useless request.
    (c) Guard the visibilitychange fetch with a ref so it does not double-fire with
    the mount fetch when returning to the page.
  blind_spots: >
    - Not directly observed a 429 in staging network logs (no access to staging devtools).
    - It's possible the visibilitychange listener does NOT accumulate because
      React's cleanup runs correctly; the primary path may be just the 2-req limit
      being hit by 2 rapid mounts (e.g. React StrictMode double-mounting in dev,
      or the Next.js router pre-fetching). However the rate limit being 2r/m is
      confirmed problematic regardless.

## Eliminated

- hypothesis: AbortController stale signal causing fetch to always fail
  evidence: No AbortController is used at all — fetch() has no signal parameter.
    This means there is no stale signal. However, the absence of AbortController
    means unmounted component fetches still consume rate-limit tokens.
  timestamp: 2026-06-24T14:05:00Z

- hypothesis: Backend connection pool exhaustion (10 connections)
  evidence: Pool size 10 is adequate. The GeoJSON handler uses streaming with
    a background tokio::spawn; it does not hold a pool connection while streaming.
    Pool exhaustion would require many concurrent connections, not just navigation cycles.
  timestamp: 2026-06-24T14:05:00Z

- hypothesis: React state management / stale ref causing silent failure
  evidence: The onLoadedRef pattern is correct (WR-06). The fetchReports useCallback
    depends only on [apiUrl] which never changes. State is correctly reset at the
    start of each fetchReports call (setLoading(true), setError(null)). No stale
    closure issues observed.
  timestamp: 2026-06-24T14:05:00Z

- hypothesis: Leaflet map not properly destroyed / event listener accumulation
  evidence: MapContainer is rendered unconditionally. Leaflet cleanup is handled
    by react-leaflet's own lifecycle. This is not the cause of the fetch error.
    (Could cause visual artifacts but not the "Couldn't load reports" error.)
  timestamp: 2026-06-24T14:05:00Z

## Evidence

- timestamp: 2026-06-24T14:05:00Z
  checked: ReportsMap.tsx — fetchReports implementation
  found: >
    fetchReports is a useCallback with [apiUrl] dependency. It calls fetch() with
    NO AbortController signal. The catch block catches ALL errors including network
    errors AND HTTP error status codes (throws on !res.ok). The error string is
    exactly "Couldn't load reports — tap to retry." matching user report.
  implication: >
    Any non-2xx response (including 429 Too Many Requests) sets error state and
    shows the retry overlay.

- timestamp: 2026-06-24T14:05:00Z
  checked: ReportsMap.tsx — useEffect for fetchReports and visibilitychange
  found: >
    useEffect fires fetchReports() on mount (via [fetchReports] dependency).
    ALSO registers a document visibilitychange handler that calls fetchReports()
    when document.visibilityState === "visible". On mobile, navigating from
    /reports/[id] back to /map causes: (1) component mount → fetch fires, and
    (2) page becomes visible → visibilitychange fires → second fetch fires.
    Two fetches fire per map mount when returning from a background-tab navigation.
  implication: >
    Two requests per navigation cycle. With 2r/m limit: 1 cycle = 2 tokens used.
    The burst=1 allowance in nginx provides 3 total (2 base + 1 burst). After
    1.5 cycles (3 requests) the next request gets 429.

- timestamp: 2026-06-24T14:05:00Z
  checked: nginx/nginx.conf — geojson_public zone
  found: >
    limit_req_zone $binary_remote_addr zone=geojson_public:10m rate=2r/m;
    Applied to /api/reports.geojson with burst=1 nodelay, limit_req_status 429.
    This means: 2 requests/minute allowed + 1 burst = 3 total in any 60s window.
  implication: >
    A user who returns to the map page 3 times in under 60 seconds (very plausible
    during normal use) will get a 429 on the 3rd request or sooner if
    visibilitychange double-fires.

- timestamp: 2026-06-24T14:05:00Z
  checked: backend/src/main.rs — geojson_rate_limiter
  found: >
    governor::Quota::per_minute(std::num::NonZeroU32::new(2).unwrap())
    governor keyed rate limiter checked BEFORE the streaming query runs.
    Returns AppError::RateLimited (HTTP 429) if limit exceeded.
    This is defense-in-depth behind nginx — both layers enforce 2r/min.
  implication: >
    Even if nginx were bypassed, the backend enforces the same limit.

- timestamp: 2026-06-24T14:05:00Z
  checked: backend/src/main.rs — PgPool configuration
  found: PgPoolOptions::new().max_connections(10) — no idle timeout, no acquire timeout set.
  implication: Not a contributing factor.

- timestamp: 2026-06-24T14:05:00Z
  checked: Retry button behavior
  found: >
    onClick={fetchReports} — calls the same fetchReports callback directly.
    No special logic. If rate limit is still active, retry will also 429 and
    show error again (explains "retry failed twice in a row").
    After 30s (one rate-limit token refill) retry succeeds.
  implication: Consistent with governor's token bucket: 1 token per 30 seconds.

## Resolution

root_cause: >
  The /api/reports.geojson endpoint is rate-limited at 2 req/min per IP by both
  nginx (geojson_public zone, burst=1 nodelay) and the Axum backend (governor,
  2 req/min). The public map component fires 2 requests per navigation cycle:
  one from the mount useEffect and one from the visibilitychange handler (which
  fires when the browser returns the tab to foreground after navigating back).
  After 1-2 navigation cycles within 60 seconds the rate limit is exhausted,
  returning HTTP 429. The fetch error handler catches this as "Couldn't load
  reports — tap to retry." The retry may also fail if the user retries within
  the same 60s window. After the window resets (~30s per token) the retry succeeds.
  A full page reload resets the rate-limit token bucket timing enough to succeed.

fix: >
  Three-part fix:
  (a) nginx: raise geojson_public rate limit from 2r/m to 30r/m for the public
  map page use case. 2r/m was designed for bot/scraper defense but is too
  aggressive for a legitimate SPA map that re-fetches on every navigation.
  (b) Axum: raise geojson_rate_limiter quota from 2r/min to 30r/min to match.
  (c) ReportsMap.tsx: add AbortController to fetchReports so unmounting cancels
  in-flight requests (prevents unmounted fetches from consuming rate-limit tokens
  and prevents setting error/loading state on an unmounted component).
  (d) ReportsMap.tsx: guard visibilitychange with a mounting ref so the
  visibilitychange fetch does not double-fire with the mount fetch on each return.

verification: >
  33/33 ReportsMap unit tests pass. Cargo check clean. TypeScript check
  clean on changed files. Committed ba754eb on fix/07-corp-ward-filter-popover-clip.
  Awaiting human verification on staging.nammadaari.com — navigate map → report
  → map at least 6 times in under 60 seconds and confirm no error appears.
files_changed:
  - nginx/nginx.conf
  - backend/src/main.rs
  - frontend/app/components/ReportsMap.tsx
