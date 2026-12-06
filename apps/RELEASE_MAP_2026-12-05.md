# Workform — Release Evidence Map

**Review date:** 6 December 2026
**Repository:** `jemueldaniel/danielcodes`
**Working branch:** `feat/workform-shared-ask-dark-20261205`
**Reviewed source baseline before this documentation-only update:** `fa66c2d3597ae67ee0302cabde9cdaf4f36a9880`
**Classification:** development-branch evidence record; not a declaration that all ten applications are production complete.

## December 6 current production readback — authoritative

This section supersedes older hosting/version statements below for the current deployment snapshot. The older entries are retained as historical audit records.

### GitHub source state
- At audit start, PR #18 was open, draft, unmerged; no submitted reviews or review threads were returned at that checkpoint.
- PR #17 was open, draft, unmerged; it contains the Agent V18 source-only handoff.
- PR #18 has no reported commit status checks at this checkpoint. A draft and a mergeable flag do not constitute approval or release qualification.

### Current route and Worker readback
- `/` and `/apps/`: `jemuel-workform-prism-v2`, version `6be3f9ec-81b5-448d-b7b2-f43069432b6d`.
- `/apps/api/*` and `/apps/live/*`: `jemuel-workform-live-v1`, version `8956c2b0-8928-40b0-b1fe-d262ac9f6269`, retaining D1 database binding `542fad73-d389-4f0d-944d-80c218e5795f`.
- `/apps/agent/*`: `jemuel-workform-agent-public`, version `e8366845-3021-4716-aa74-b1cebebc56b9` (V7 remains public).
- `/apps/workbench/*`: `jemuel-workform-developer-workbench`, version `55d70174-58a1-4def-b2f9-a21cee892dda`.
- `/apps/contract/*`, `/apps/social/*`, `/apps/code/*`, `/apps/project/*`, and `/apps/interface/*`: `jemuel-workform-microapps-v2`, version `251276bb-495c-4af2-8fc3-0af224b818f7`.
- `/apps/evidence/*`: `jemuel-workform-evidence-mono-v3`, version `c32a3a83-5694-43b4-b1ab-a28405a8d95d`.
- Generic `/apps/*` fallback: `jemuel-workform-showcase-preview`, version `c463b44a-f501-4348-8660-39fc1ba005ec`. The current route table does not expose a separate Pay Worker route.
- Résumé and cover-letter fallback: `jemuel-daniel-portfolio`, version 18 `64579cb4-7e55-4526-a8fb-6cd4c5a0667b`, deployment `1fc2be3a-8ca9-4af4-91e2-ccbb84084ae5`, 100% traffic. The `AI` binding and compatibility date `2026-10-06` remain intact.

### Current verification
- The full Node test run executed **29 test files** and passed **142/142**.
- A fresh live HTTP smoke run returned **15/15 HTTP 200** for the homepage, catalog, ten app destinations, résumé, cover letter, and API health.
- A fresh Microsoft Edge run checked homepage/catalog at 320, 390, 768, and 1440 CSS px. **8/8** Ask Daniel interactions passed: launcher visible and fixed near lower-left; popup open; focus received; `aria-modal="false"`; no horizontal overflow; Escape close; full-color portrait loaded at 640px with no CSS filter; no page errors.
- Expanded Edge route/viewport sweep: **56/56** views (14 HTML routes × four widths) returned HTTP 200, with no horizontal overflow, uncaught page errors, or `aria-modal="true"` surfaces. The shared Ask Daniel script/launcher is present on **12/14** route templates; it is absent on `/apps/live/` and `/apps/pay/` at all tested widths. Both presentation releases remain held; these public-route gaps remain open rather than being routed around.
- The December 6 résumé/cover-letter release separately passed **79/79** documented production Edge assertions at four viewport widths, including both PDF endpoints. That release changed only the two document HTML constants in the portfolio Worker.

### Publication holds and claims boundary
- Enhanced Workflow/Knowledge presentation and enhanced Pay presentation remain held.
- Agent V18 remains source-only in PR #17; public Agent V7 remains deployed. Do not retry or bypass the denied Edge/D1 qualification.
- Code Lab V19 and Project Workspace V11 remain held.
- The ten applications are a mixed ecosystem of server-backed services, independently routed Workers, and browser-local or synthetic demos. Do not call all ten production-complete.
- Daniel Coins are fictional, non-monetary demo units. Workbench is an HTTP/JSON inspector, not a packaged SDK/MCP product.
- The independent security scanner previously denied access. Local Node and browser checks do not amount to a full penetration test. SSL mode remains Full until all routed origin certificates are independently validated.
- The scheduler cannot support hourly recurrence; the saved hourly task remains paused.

No production Worker, route, D1 binding, application data, or DNS mapping was changed during this read-only deployment audit and documentation reconciliation.

---

## Historical hosting and production readback — 5 December 2026

Cloudflare verification confirmed the personal account has the active `jemueldaniel.website` zone, and the production Worker Domain maps the apex hostname to `jemuel-daniel-portfolio`. No application Worker was uploaded, changed, or deployed during this review; Cloudflare zone-level transport, managed-WAF, and rate-limit settings were hardened separately and are recorded in the 5 December hardening follow-up below.

Live HTTPS GET smoke checks returned HTTP 200 for:

- `/` — portfolio homepage
- `/apps/` — Workform application catalog
- `/apps/agent/` — public Daniel Agent
- `/apps/workbench/` — Developer Workbench
- `/apps/live/` — Workflow + Knowledge Lab
- `/apps/api/health` — guest API health
- `/assets/portrait.jpg` — original JPEG portrait
- `/resume/` and `/cover-letter/` — hiring documents

The guest API health response reported `ok: true`, `databaseReady: true`, `realPersistence: true`, and `financialValue: "none"`. This is a service-health/HTTP readback, not a full end-to-end browser acceptance for every route.

Cloudflare's deployment API reported 100% traffic on the following latest Worker versions at the time of inspection:

| Worker | Latest 100% version | What this establishes |
|---|---|---|
| `jemuel-daniel-portfolio` | `2436f55d-b1ed-421c-bf07-94298873bad7` | Existing production portfolio Worker |
| `jemuel-workform-agent-public` | `e8366845-3021-4716-aa74-b1cebebc56b9` | Public Agent V7, not V18 |
| `jemuel-workform-developer-workbench` | `55d70174-58a1-4def-b2f9-a21cee892dda` | Live HTTP Developer Workbench |
| `jemuel-workform-live-v1` | `8956c2b0-8928-40b0-b1fe-d262ac9f6269` | Live guest Workflow/Knowledge service |
| `jemuel-workform-microapps-v2` | `251276bb-495c-4af2-8fc3-0af224b818f7` | Published Workform micro-app release |
| `jemuel-workform-prism-v2` | `6be3f9ec-81b5-448d-b7b2-f43069432b6d` | Published Prism/motion release |
| `jemuel-workform-evidence-mono-v3` | `c32a3a83-5694-43b4-b1ab-a28405a8d95d` | Published evidence/monochrome service |

The 100% values describe Cloudflare deployment allocations; they do not by themselves prove every feature passed a live browser journey.

## Ten-app capability and release boundaries

| Application | Verified scope | Honest release status |
|---|---|---|
| Daniel Workflow Studio | Guest workspace, bounded workflow operations, persisted runs and receipts | Live guest service; enhanced V12 presentation remains on hold |
| Daniel Knowledge & Evaluation Lab | Document/search/evaluation API paths and workflow-artifact integration | Live service/API; broader enhanced presentation remains on hold |
| Daniel Agent | Existing bounded V7 D1-backed guest workflow and evidence inspector | V7 public; V18 cockpit is source-only |
| Daniel Social | Synthetic-persona social interactions and the V15 interface release | Prior V15 live release recorded; no new Social deployment in this review |
| Daniel Pay | Session-local fictional Daniel Coin ledger with replay/conservation checks | Browser-local demo; zero monetary value, no wallet or chain; enhanced presentation held |
| Daniel Developer Workbench | Same-origin HTTP/JSON inspector with guest operations and real responses | Live at `/apps/workbench/`; not a packaged SDK/MCP implementation |
| Daniel Code Lab | Browser-local compiler/runtime exercise in the catalog | Local preview only; the separate V19 compiler-adapter attempt is blocked and must not be republished or worked around |
| Daniel Contract Lab | Pinned offline EVM scenario/test harness in the existing release record | V10 live release recorded; this review did not repeat its browser acceptance |
| Daniel Interface Lab | Responsive component and interaction-state inspector | V17 live release recorded in the micro-app deployment history |
| Daniel Project Workspace | Browser-local file/version/diff/restore exercise | Local preview; enhanced V11 presentation release remains on hold |

Ask Daniel's full-color portrait and nonmodal popup are part of the existing portfolio release record. The homepage and portrait asset both returned HTTP 200 in this review. The homepage and catalog declare a dark theme at initial render; this HTTP check does not replace keyboard, focus, or assistive-technology testing.

The DanielWorks repository remains separate from DanielCodes. Public DanielWorks proof links may be referenced from Workform, but the repositories must not be merged into one source tree or expose private Caster/company data, secrets, job-tracker records, employer correspondence, or customer information.

## Test evidence from this working tree

- Earlier checkpoint: **135/135** Node tests passed across the discovered `apps/**/*.test.mjs` suite.
- **6/6** targeted V18 Agent tests passed at that checkpoint.
- Latest expanded Node regression after the security-hardening tests: **142/142 PASS**; see the 5 December hardening follow-up below.
- Coverage includes the original Agent V7 API contracts, Cloudflare guest-session/API contracts, Workflow/Knowledge persistence and isolation, Pay ledger contracts, Contract Engine tests, Social/Interface/Prism checks, Workbench checks, and public-site structural checks.
- The full Node suite does not establish the blocked V18 Edge/D1 browser acceptance, native mobile-device acceptance, or production release readiness.

## Explicit publication holds

- **Do not deploy V18.** The independent Edge/D1 browser qualification was platform-safety blocked. Do not retry it through another tool, account, route, or equivalent workaround. V18 remains a local/source-only candidate; V7 stays public.
- **Do not bypass** the publication holds on enhanced V11 Project Workspace, V12 Workflow/Knowledge presentation, or Pay presentation.
- **Do not retry or route around** the blocked V19 Code Lab compiler adapter. Existing browser-local Code Lab material must remain labeled as a local preview.
- Do not claim ten production-complete apps, packaged SDK/MCP support, financial value for Daniel Coins, or employment outcomes.

## Build scheduling

The saved **Workform Hourly Build** task is currently paused. The scheduling service does not support hourly recurring schedules, so the paused hourly task cannot be described as enabled or reactivated as hourly. Its saved prompt already contains the scope and safety boundaries summarized in this file.

## Release discipline

Keep the current production Worker versions intact. Before any later approved release, reconcile the exact reviewed source bytes with the target Worker, inspect bindings/settings and deployment history, run the permitted regression gates, and independently read back the published version and public HTTPS behavior. A local test, Git commit, PR, deployment allocation, HTTP 200, and complete browser acceptance are separate evidence levels.


## 5 December 2026 — latest local source-only UI consistency work

- Updated the Workflow/Knowledge local page template to default to dark, use the shared charcoal/navy/ice-blue palette, expose the right theme-toggle state, and load the existing first-party Ask Daniel V9 widget from `/ui-20261011/chat-widget-v9.js`.
- Updated local résumé and cover-letter pages to include the exact same-origin popup. The résumé remains a white, print-friendly document on a charcoal browser canvas; its portrait has no grayscale filter. The cover letter now has a dark compact shell, readable blue actions, retained PDF/Word links, and reduced-motion support.
- Kept `page.mjs` and `client.mjs` synchronized with their human-editable HTML/JS sources. Added `apps/tests/shared-ask-route-contract.test.mjs`.
- Targeted Workflow/Knowledge + shared page tests: **12/12 PASS**. Full discovered Node regression: **140/140 PASS**.
- The existing live page was not changed during this session. The local Ask/dark patch is **not deployed**; the Cloudflare Workers and route allocation inventory remains unchanged. Do not describe these pages as live until an approved publication and independent readback succeeds.

- The local Pay wallet preview now also uses the shared Ask Daniel V9 popup, has no duplicate grayscale avatar button or old gold color tokens, and uses the same dark-first navy/ice-blue theme. Its ledger engine was not altered; the Pay design + ledger suite passed **20/20**. This is a source-only improvement; production `/apps/pay/` remains on its currently published older presentation because the enhanced Pay release is still held.

## 14-route public HTTP smoke audit — 5 December 2026

All 14 requested public routes returned HTTP 200: homepage, catalog, the ten app routes, résumé, and cover letter. Static markup inspection found no blocking modal marker. The shared popup script was present on 10/14 routes; the gaps were `/apps/live/`, `/apps/pay/`, `/resume/`, and `/cover-letter/`. Local source changes have now added the V9 same-origin popup and aligned dark-first styling for all four, but the live HTML remains unchanged until its applicable releases are approved. The shared widget asset read back as HTTP 200 (40,129 bytes).

## Local Edge acceptance of shared Ask/dark page changes — 5 December 2026

Native Microsoft Edge/Playwright acceptance passed **172/172** at 320, 390, 768 and 1440 CSS px over the local candidate versions of `/apps/live/`, `/apps/pay/`, `/resume/`, and `/cover-letter/`. The test checked the shared V9 lower-left Ask launcher, default-closed nonmodal popup, focus and Escape, original-color portrait pixel decode, dark-first theme, viewport fit and zero horizontal scroll. At 390px it additionally tested recruiter-topic NLP, a workflow save/run and Knowledge save/search using an in-memory SQLite D1-compatible Worker fixture, and a fictional Pay transfer plus idempotent replay. The local fixture is not production D1. The production Cloudflare Workers remain unchanged; Workflow/Knowledge and Pay publication holds remain in force.

## 5 December 2026 — security hardening follow-up

- Current working branch: `feat/workform-shared-ask-dark-20261205`; latest hardening commit is recorded in draft PR #18.
- Latest full repository Node regression: **142/142 PASS**. The new cases verify API/page response security headers and prove oversized streamed bodies are cancelled after crossing the 10 KB byte limit. `node --check apps/cloud-live/worker.mjs` passed.
- Full `npm audit --audit-level=low`: **0 known vulnerabilities**.
- Local Microsoft Edge/Playwright acceptance of the shared Ask Daniel and dark-first candidate pages: **172/172 PASS** across 320, 390, 768, and 1440 CSS px. The Workflow/Knowledge journey used an in-memory SQLite D1-compatible fixture, not production D1.
- Worker source changes (not deployed): streaming 10 KB request-body bound with cancellation; malformed Content-Length and invalid UTF-8 rejection; deny-by-default CSP and same-origin CORP plus restrictive Permissions Policy on JSON/API responses; same-origin form-action and upgrade-insecure-requests on page CSP.
- Live Cloudflare zone changes: minimum TLS 1.2; Always Use HTTPS; HSTS max-age 15552000 seconds, apex only (no subdomain scope and no preload); the 44-rule Cloudflare Managed Free Ruleset executing in the managed-firewall phase; and one Free-plan rate-limit rule covering `/apps/api/` and `/api/chat/stream` at 50 requests per IP per 10 seconds with a 10-second mitigation timeout. The rate-limit counter includes Cloudflare colo ID, as required by the plan.
- Live readback: HTTPS 200 for homepage, catalog, Workflow/Knowledge page, API health, and Agent; plain HTTP homepage returns 301 to HTTPS. API health reports database ready and real persistence.
- No production application Worker version, Worker route, or D1 binding changed. The Worker code hardening remains source-only in open draft PR #18; prior Agent V18, enhanced Studio/Knowledge, Pay, Code Lab V19, and Project Workspace V11 publication holds remain in force.
- Residual transport item: the zone's SSL mode remains `Full`; strict origin certificate validation was not changed because origin-certificate coverage was not independently established for all routed origins. Do not switch to Full (strict) until every applicable origin certificate is verified.


## December 6, 2026 — live document-page deployment addendum

This addendum supersedes the December 5 document-route and Worker-version status above for `/resume/` and `/cover-letter/` only.

- The existing custom-domain fallback Worker `jemuel-daniel-portfolio` now serves version **18** (`64579cb4-7e55-4526-a8fb-6cd4c5a0667b`) at **100%**, deployment `1fc2be3a-8ca9-4af4-91e2-ccbb84084ae5`.
- Exactly the `RESUME_HTML` and `COVER_LETTER_HTML` constants were updated from the reviewed repository sources. The existing `AI` binding, compatibility date `2026-10-06`, PDF base64 assets, API handlers and route map were preserved. No DNS, route or D1 binding was changed.
- Live Microsoft Edge: **79/79** production assertions passed at 320, 390, 768 and 1440 CSS px: both pages HTTP 200, dark-first, no overflow, natural-color portrait, shared nonmodal Ask Daniel opens and closes with Escape, no page exceptions. Both PDF endpoints returned 200 with `application/pdf`.
- Post-deployment smoke: `/`, `/apps/`, `/apps/live/`, `/apps/agent/`, and `/apps/api/health` all returned HTTP 200. The homepage/catalog continue to use the existing Prism Worker; the app/API routes remain on their existing Workers.
- Source branch PR #18 now points to `97660037d51fe9037b11c19e804b883404270f0f`. Repaired source passes **142/142** Node tests and **172/172** local Edge assertions.

**Not included in this release:** `/apps/live/` and `/apps/pay/` presentation updates, Agent V18, Code Lab V19, and Project Workspace V11 remain under their recorded publication holds. This addendum does not change those holds or imply ten production-complete apps. PR #18 remains draft and unmerged.
