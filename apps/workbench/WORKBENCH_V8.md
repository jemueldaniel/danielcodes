# Workform V8 — Developer Workbench JSON response explorer

Adds an original, dark-first monochrome product interface to the existing **real same-origin HTTP Workbench**, without changing its fixed API allowlist or guest D1 backend. Interactive API key-path search, copyable JSON paths, observed method/route/client latency/field count, accurate HTTP rejection and `replayed:true` recognition. All displayed fields derive from the genuine existing output JSON through a read-only MutationObserver. The frontend does not simulate HTTP responses or imply a packaged SDK or real protocol-level MCP.

Uses textContent and bounded traversal (64 leaf paths, maximum depth 6), no untrusted HTML injection, no blocking overlays, no third-party dependencies; preserved lower-left Ask Daniel button, focus visibility and reduced-motion. Existing raw JSON remains available.

Tests: `node --test apps/workbench/*.test.mjs`; `node apps/workbench/workbench-v8.browser.cjs` tests 320/390/768/1440 responsive UI with isolated synthetic fixture responses (UI proof only). `node apps/workbench/workbench-v8.live.cjs` qualifies actual production D1 actions only after release verification, with cleanup where possible. Keep Studio/Pay held publication untouched, preserve Cloudflare bindings/settings, and do not claim full SDK/MCP from API-only integration.

## October 12, 2026 — verified public Cloudflare release and real D1 browser evidence

- Personal Cloudflare account `thisisdanielsph@gmail.com`; existing independent Workbench Worker `jemuel-workform-developer-workbench`. Before upload the Worker source was hash-verified against Git blob `6daf43370131c46b57c044d276e58a4ab8ce0937`.
- Uploaded source Git blob `aac4c9bca15e3065bfe915089eed4cb2f4cb8c82` (33,937 UTF-8 bytes); independent Cloudflare Worker download confirmed the same exact hash after publication. Bindings remain empty, compatibility date unchanged `2026-10-11`, original D1 guest API/route untouched.
- Cloudflare deployment `7887798f-d75a-4474-a675-9b1e9c9e49d1`, version `3fd1f304-8849-43af-8ceb-062e334d8c09`, active **100%**.
- **72/72** complete Node regressions passed, **57/57** real Edge browser UI assertions passed with isolated synthetic JSON fixtures at 320/390/768/1440px; fixtures alone are not backend evidence.
- **14/14 live Microsoft Edge checks passed against the public HTTPS Workbench and real D1 guest API:** session POST, actual workflow save, saved run, document import, lexical search fields, stored evaluation, server-confirmed exact replay, evaluation readback, live JSON field filtering, no 390px overflow/page JavaScript errors, and deletion of the synthetic test workspace (HTTP 200 with `deleted:true`).
- Reproduce actual public test with `node apps/workbench/workbench-v8.live.cjs` (Microsoft Edge + Playwright Core installed); this script uses only the fixed owner domain and attempts guest cleanup in `finally` if an intermediate test fails.

**Truthful scope:** HTTP API operations are genuine. No packaged SDK, full MCP interoperability, real funds, production account identities, full offline EVM or private corporate source is claimed. The existing Studio/Pay publication safety holds were not retried or bypassed.

## December 6, 2026 — V9 bounded response comparison

Adds a read-only response-to-response comparison to the existing same-origin Workbench V8 product surface. It compares the two most recent confirmed HTTP JSON responses already observed by the page. Added, removed, and changed JSON paths are identified with previous/current operation and status labels.

- Canonical client source: `response-compare-v9.js`; the reproducible generator `build-response-compare-v9.cjs` embeds those exact bytes in the Workbench Worker and adds the same-origin `/apps/workbench/response-compare.js` GET route.
- The feature adds no API endpoint, D1 binding, new persistence, external request, third-party dependency, or arbitrary URL capability. It keeps only two snapshots in tab memory and clears them when the current transport result is unconfirmed, invalid JSON, or larger than 64 KB.
- Traversal is bounded to 64 paths and depth 6, and at most 48 diff rows are rendered. It uses DOM text nodes/textContent for untrusted values. No `innerHTML`, eval, localStorage, sessionStorage, or IndexedDB is used.
- The control remains disabled until two confirmed responses have been observed. Initial, insufficient-data, invalid-response, and uncertain-transport states are explicit. The component has an accessible title/status, visible keyboard focus and a responsive layout that respects reduced motion.
- Verification in this source increment: Workbench Node tests **5/5**, V9 Edge UI checks **118/118** at 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS px; full Workform Node regression **146/146** across 30 test files. Existing V8 Edge regression **57/57** still passes.
- Cloudflare currently has the Workbench workers.dev subdomain and Preview URLs disabled. No new preview hostname was enabled. The V9 script has not been uploaded or deployed yet. The existing Workbench Worker version **55d70174-58a1-4def-b2f9-a21cee892dda** and deployment **367c0cd6-cc8e-4599-ac47-bbeee97da572** remain the live baseline. Compatibility date `2026-10-11`, standard usage model and empty bindings are preserved in the current deployment.
- The live D1 acceptance script was extended to assert V9 behavior using two real responses (guest session and workflow save), then continue run/import/search/evaluate/replay/readback and cleanup. It must only be run after the V9 Worker release is active. A pre-deployment run correctly failed fast at the unavailable control and confirmed its temporary guest workspace was deleted (`200`, `deleted:true`). The prior V8 live D1 acceptance remains **14/14 passed** before this V9 change; no V9 live-D1 acceptance is claimed yet.

This is an incremental Workbench feature candidate, not an SDK/MCP implementation, not a change to the D1 API, and not a release of any held Studio/Pay/Agent/Code/Project application.

## 6 December 2026 — Developer Workbench V9 production release and live acceptance

This addendum supersedes the earlier V9 candidate statement above. At the earlier candidate checkpoint, V9 had not yet been uploaded; the subsequent Cloudflare readback now confirms the V9 source is the active production Workbench release.

### Exact Cloudflare release readback
- Public route: `https://jemueldaniel.website/apps/workbench/`; zone route remains `jemueldaniel.website/apps/workbench/*` → `jemuel-workform-developer-workbench`.
- Cloudflare Worker release number **8** (this is the Worker version number, not the Workform UI version) is version ID `866eff3d-8f38-49c4-a3e6-f044d2b3b134`, deployed at **100% traffic** by deployment `cdeed934-8154-4776-97a0-8b389fbf91de` on `2026-12-06T03:32:24Z`.
- Deployment annotations identify commit `b354410fe1e1cc7d74e93ccc73c431db2d3acff1` and message “Deploy Workbench V9 pending snapshot state correction”.
- The downloaded live `worker.mjs` is **48,368 bytes** and its Git blob SHA-1 `99a45fccf12925eff3217a1fa0b8a81ed70c12a1` exactly matches the current public branch source. SHA-256: `241b419ed51e53d2e0556c00c9babdc030f28281ddea44fde1711e4727927168`.
- Compatibility date `2026-10-11`, standard usage model, and empty Worker binding set remain unchanged. The Workbench Worker itself has no D1 binding; its approved same-origin API continues through the separate `jemuel-workform-live-v1` Worker and existing D1 binding.
- Workers.dev and Preview URLs remain disabled; no temporary preview hostname, route, or alternate Worker was created.

### Live browser acceptance — Cloudflare Browser Run / Playwright
- **153/153 UI assertions passed** against the live Workbench route at **320, 360, 390, 430, 768, 1024, 1280, 1440, and 1920 CSS px**.
- The test verified HTTP 200, the V9 script and accessible compare control, the initial disabled state, pending-request behavior, an observed two-response comparison, added/removed/changed JSON paths, operation/status labels, text-only rendering of an HTML-looking untrusted value, unconfirmed-transport reset, no horizontal overflow, and no page errors.
- These UI fixtures were synthetic DOM responses. They did not call the production API or mutate D1.
- The browser was Cloudflare Browser Run's managed Chromium with Playwright, not Microsoft Edge. The authorized Windows workstation was offline during this re-verification, so no new Edge result is claimed.

### Live guest D1 acceptance
- **21/21 checks passed** in a separate live browser run at 390 CSS px.
- A fresh synthetic guest session performed workflow save, workflow run, document import, lexical search, evaluation, exact replay, saved-evaluation readback, and comparison of the two actual initial API responses (session and workflow save).
- The temporary guest workspace was explicitly reset. The reset endpoint returned HTTP **200** with `deleted: true`; this is direct cleanup confirmation.
- No real user/customer workspace or private corpus was used. No schema, binding, API route, or permanent application data was changed.
- One Cloudflare Insights beacon request was blocked by the existing page CSP; it was treated as the expected analytics-policy behavior, not as an application/API failure. There were zero application page errors or failed application/API requests.

### Scope and limitations
- V9 is a read-only comparison of the two latest confirmed same-origin HTTP JSON responses. It adds no backend endpoint, persistence, external request, arbitrary URL capability, SDK, or protocol-level MCP implementation.
- The source-branch verification record for this increment reports Workbench Node tests **5/5** and full Workform Node regression **146/146 across 30 files**. Those Node tests were not rerun in this browser-only re-verification.
- This release is limited to the independently routed Developer Workbench. It does not change, approve, or release the held Workflow/Knowledge presentation, Pay presentation, Agent V18, Code Lab V19, or Project Workspace V11.
