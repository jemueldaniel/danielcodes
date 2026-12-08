# Recovered production source — Workform Live V1

This directory is a **read-only source snapshot** of the currently active Cloudflare Worker `jemuel-workform-live-v1`. It is preserved separately from the newer presentation candidate in the parent directory.

## Provenance

- Captured from the personal Cloudflare account's read-only deployed-script content endpoint on 7 December 2026.
- Active production Worker version: `8956c2b0-8928-40b0-b1fe-d262ac9f6269`.
- Active deployment: `fdc30d32-9086-4f09-b56b-4a620c374e30`, 100% traffic.
- Production routes: `jemueldaniel.website/apps/live/*` and `jemueldaniel.website/apps/api/*`.
- Existing D1 binding name: `DB`. The database identifier and any secret values are intentionally omitted.
- `worker.mjs` is byte-for-byte recovered from the deployed module. Its Git blob SHA-1 is `1882724886558356c7e94bc2246edeee2ef01f9b`, independently re-read from GitHub after upload.
- `page.mjs` is the exact deployed module represented by public commit `dfc42e052ec11fce7522192d64bdcf0294f57aa8` (blob `0a5901f2ab83d1e788df3d1a6122908217385203`).
- `client.mjs` is the exact deployed module represented by public commit `a14c32708f967571def3939542fab28733f644d1` (blob `a5997ea71b37c2283c731883dfd04731b113fe35`).
- The three files are stored together so the original relative imports resolve within this snapshot.

## Security review boundary

A narrow static pattern scan of the recovered `worker.mjs` found no PEM private key, GitHub token, AWS access key, Slack token, Cloudflare API token literal, generic secret assignment literal, or known private-history marker. This is not a complete independent security audit. No environment secret values were read.

## Important release boundary

This directory is a **historical production reference**, not the current editable candidate. The newer parent-directory source has a dark-first presentation update and additional request-hardening work; its Worker module is not byte-identical to this active production snapshot. Do not deploy this directory or replace the active Worker without a separate route/binding/source preflight, full tests, and an approved release gate. The existing Workflow/Knowledge presentation hold remains active.


## Snapshot regression coverage — 7 December 2026

The reference snapshot is imported by `worker-snapshot.test.mjs`. The test verifies that the recovered UI and same-origin JavaScript routes render from the recovered module pair, that the expected security headers are present, that paths outside the public app and unknown app paths return structured 404 errors, and that an unsupported PATCH method returns 405.

The test uses the in-process Worker module with no D1 binding and performs no database operation or production request. It is included in the full Workform Node regression suite.
