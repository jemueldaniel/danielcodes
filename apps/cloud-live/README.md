# Daniel Workflow + Knowledge Studio — server-backed guest sandbox

Public demo: https://jemueldaniel.website/apps/live/

This is a **real, bounded, deterministic** Cloudflare Worker + D1 app with a small API. It is independent of the original portfolio Worker and its preexisting `jemuel-workflow-studio` database. No external AI model, private source corpus, wallet, accounts or blockchain are used.

## What works

- Edit, reorder, save and version up to 10 linear text workflows (8 allowlisted operations each).
- Execute on the server and inspect persisted step outputs, input fingerprints and run receipts. Repeated operation IDs return the persisted result, not another execution.
- Save up to 25 text documents in a private guest session, or import the text output from a previously saved workflow run by its server-side ID.
- Retrieve scored lexical matches with exact source quotations, UTF-16 text offsets, and SHA-256 hashes; run and persist up to 10 evaluation cases per batch.
- HTTP-only SameSite=Strict secure guest cookie (256-bit random capability, SHA-256 stored in D1), same-origin CSRF check, prepared SQL, bounded inputs, quota per guest, data deletion and 24-hour guest expiry.
- No account sign-in; visitors should not enter confidential or personally identifiable material.

## Deployment layout

- Cloudflare Worker: `jemuel-workform-live-v1` (module files `worker.mjs`, `page.mjs`, `client.mjs`). D1 binding name: `DB`. The `page.mjs` and `client.mjs` files are serialized from `page.html` and `client.js`, respectively. The Worker also implements an idempotent scheduled expiry-cleanup handler, but registration of an hourly Cloudflare cron trigger is blocked by missing account `workers.dev` initialization (API error 10063); only lazy new-session cleanup currently runs.
- Scoped production routing: `jemueldaniel.website/apps/api/*` (API) and `/apps/live/*` (UI).
- D1 schema: `schema.sql`. It belongs only to the new guest sandbox. Do **not** execute this SQL against the existing portfolio/workflow D1 database.
- Original homepage Worker, its Workers AI binding and all old `/api/*` routes remain separate. The `apps/*` catalog stays on its own Worker.

## Verifications (11 October 2026)

- `node --test worker.test.mjs`: 7/7 API contract tests against `node:sqlite` with foreign keys enabled.
- Independent real public HTTPS tests from a connected Windows machine: 16/16, including guest sessions, D1 save/readback, workflow -> document -> search -> evaluation, replay, origin rejection, tenant isolation and reset. Ephemeral test data was removed.
- Real Microsoft Edge/Chromium acceptance at 320/390/768/1440 CSS widths: 14/14 app journey checks, and 16/16 public route/catalog/navigation checks. No application JavaScript errors. Cloudflare's optional analytics beacon is intentionally blocked by the app's restrictive CSP.

## Important limits

This does not establish that all ten planned Workform apps are complete. The other six browser-local demos are not backed by this D1 database; Contract Lab still needs pinned offline Solidity/EVM runtime qualification. Guest authorization expires after 24 hours. Database expiry cleanup is currently lazy on each new session; the hourly cron trigger is NOT active because the Cloudflare account lacks a workers.dev subdomain. Bulk backup erasure/retention guarantees are not independently audited. Each mutation is authorized by the guest's browser-bound cookie, not a registered human identity. API cost and per-IP global rate limits need operational monitoring before broad recruitment campaigns.

No private job records, access tokens, customer data or other startup source files are included. Public test source is sanitized and independent of the private v17 Node/SQLite checkpoint.

## Exact production V1 source snapshot — 7 December 2026

The active `jemuel-workform-live-v1` production module set has been recovered read-only from Cloudflare and preserved, separately from the newer held presentation candidate, in [`deployed-v1/`](deployed-v1/).

- Active version: `8956c2b0-8928-40b0-b1fe-d262ac9f6269`; active deployment: `fdc30d32-9086-4f09-b56b-4a620c374e30`; 100% traffic.
- `deployed-v1/worker.mjs` is byte-exact to the deployed module (18,934 exact UTF-8 source bytes are recorded by GitHub blob `1882724886558356c7e94bc2246edeee2ef01f9b`).
- `deployed-v1/page.mjs` and `deployed-v1/client.mjs` match their deployed module Git blobs `0a5901f2ab83d1e788df3d1a6122908217385203` and `a5997ea71b37c2283c731883dfd04731b113fe35`.
- All three files are a self-contained reference copy; relative imports resolve within the snapshot. See its README for provenance and boundaries.

The parent directory still contains a newer source candidate, including a dark-first UI and additional Worker request hardening. That candidate is not the active production Worker and remains under the existing Workflow/Knowledge presentation hold. The recovered snapshot is not a deployment instruction.
