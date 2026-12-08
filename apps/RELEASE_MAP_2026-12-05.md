# Workform — Release Evidence Map

**Review date:** 8 December 2026 (Asia/Manila)
**Repository:** jemueldaniel/danielcodes
**Working branch:** feat/workform-shared-ask-dark-20261205
**PR source/test increment:** Windows EOL portability fix based on parent PR head `8245fbb277451356e704fd852d5afc544ef6cbdc`
**Classification:** development-branch evidence record; not a declaration that all ten applications are production complete.

## 8 December current reconciliation — authoritative

This section supersedes the 7 December opening snapshot. It combines the 8 December GitHub/Cloudflare readback with a subsequent Windows/Edge verification of the current PR source. The source/test increment is based on exact PR head `8245fbb277451356e704fd852d5afc544ef6cbdc` and was verified in a separate Windows worktree before the non-force PR branch update. No production configuration, Worker, route, binding, or application data was changed.

### GitHub and CI
- PR #18 remains open, draft, and unmerged, based on feat/workform-agent-v18-source-only-20261012, with zero submitted reviews. The preceding exact-head PR run #106 (47966033464) and push run #105 (47966025220) both passed on PR head `8245fbb277451356e704fd852d5afc544ef6cbdc`: 153/153 Node tests across 31 files; syntax, generated-source sync, and dependency audit passed.
- On the follow-on Windows source/test increment, **154/154 Node tests passed across 32 files**, 74 `.mjs`/`.cjs` syntax checks passed, `page.mjs` and `client.mjs` both reported `SYNC`, and `git diff --check` passed. `npm ci --prefix apps/contract-engine` installed 17 packages, audited 18, and reported 0 vulnerabilities. The PR branch's exact-head GitHub Actions checks are linked from PR #18.
- Interface Lab native testbench coverage is structural Node verification. The actual browser journey for visible input, valid submission, invalid submission, and announced result remains unverified.
- Workbench V10's final cascade correction is deployed as Worker version 11. Exact source commit 670d2106a432be3defe905597b298a80ccec96d8; Git blob 55b08216d691833bddc6ef2aad22d16c99d5d011 matches the deployed version annotation. Native Microsoft Edge acceptance against the current PR Workbench source passed **172/172** assertions across 320, 360, 390, 430, 768, 1024, 1280, 1440, and 1920 CSS px; this includes the 45 theme assertions and the response-comparison behavior.
- Live production Edge acceptance passed **107/107** homepage/catalog assertions across 320, 390, 768, and 1440 CSS px. The live production Workbench was separately read at 390 and 1440 CSS px (HTTP 200): dark navy computed background, shared Ask Daniel V9 launcher visible at lower-left, panel initially closed, nonmodal open/Escape close, no horizontal overflow, and no page errors. Both screenshots were captured and visually reviewed.
- The shared Ask Daniel/dark-page source suite passed **172/172** at 320, 390, 768, and 1440 CSS px across Workflow/Knowledge, Pay, résumé and cover letter. Its Workflow/Knowledge journey used an in-memory SQLite/D1-compatible fixture, not production D1; the Pay journey tested only fictional units and idempotent replay. The authorized Windows workstation xlq is online.

### Cloudflare routes and active Workers
The current zone route table, deployment objects, Worker settings, and zone controls were re-read on 8 December 2026. All listed deployment allocations are 100%.

| Route / mapping | Worker | Active version | Deployment | Binding / compatibility |
|---|---|---|---|---|
| /, /apps/, /ui-20261011/* | jemuel-workform-prism-v2 | 14 · 2bbc7d66-a1da-413c-b7fd-4d9c4eef65b2 | 23c8239c-edd1-4e20-9c70-b444e26e3161 | no bindings; 2026-10-11 |
| /apps/api/*, /apps/live/* | jemuel-workform-live-v1 | 4 · 8956c2b0-8928-40b0-b1fe-d262ac9f6269 | fdc30d32-9086-4f09-b56b-4a620c374e30 | D1 DB; 2026-10-11 |
| /apps/agent/* | jemuel-workform-agent-public | 6 · e8366845-3021-4716-aa74-b1cebebc56b9 | 5eab62de-8b74-480b-9348-b22ca0fdad8e | no bindings; 2026-10-11; public V7 |
| /apps/workbench/* | jemuel-workform-developer-workbench | 11 · e52fd5b9-aa73-42c5-aa4e-7c1b984ccaa0 | 550888fa-d722-4fce-9ae8-8fa0f3ed1452 | no bindings; 2026-10-11 |
| Contract, Social, Code, Project, Interface routes | jemuel-workform-microapps-v2 | 9 · 251276bb-495c-4af2-8fc3-0af224b818f7 | 2fbe5db3-fa4a-4730-9436-7a550f8e8e5e | no bindings; 2026-10-11 |
| /apps/evidence/* | jemuel-workform-evidence-mono-v3 | 3 · c32a3a83-5694-43b4-b1ab-a28405a8d95d | 8f2678e0-0b94-4218-ac84-b8ed6c8cf5a5 | no bindings; 2026-10-11 |
| generic /apps/* fallback | jemuel-workform-showcase-preview | 3 · c463b44a-f501-4348-8660-39fc1ba005ec | da9561cf-3b40-45d1-9e0b-f3e17edf3d69 | no bindings; 2026-10-11 |
| résumé / cover-letter fallback | jemuel-daniel-portfolio | 18 · 64579cb4-7e55-4526-a8fb-6cd4c5a0667b | 1fc2be3a-8ca9-4af4-91e2-ccbb84084ae5 | existing AI binding; 2026-10-06 |

### Cloudflare security configuration
- TLS 1.2 minimum; TLS 1.3 enabled; Always Use HTTPS enabled.
- HSTS enabled for 15,552,000 seconds (six months), apex only, no subdomains and no preload.
- SSL remains Full; security level is medium. Do not change SSL mode until all applicable origins have been independently verified.
- Managed WAF phase entrypoint has one enabled execute rule referencing Cloudflare Managed Free Ruleset v89; all 44/44 rules in the referenced managed ruleset are enabled.
- Active http_ratelimit ruleset v2 has one enabled rule for /apps/api/* and /api/chat/stream: 50 requests per IP/colo per 10-second period, 10-second mitigation.
- The legacy rate_limits listing endpoint is deprecated (HTTP 410); the active limit was verified through the Rulesets API.

### Current release and verification boundaries
- No Worker upload/deployment, route or binding change, D1 mutation, DNS update, or Cloudflare zone write occurred during the 8 December readback.
- Workbench V11 is live at 100% on its existing independent route. The PR-source candidate passed 172/172 native Edge checks at nine widths. The live production page was separately checked at 390 and 1440 CSS px for computed dark navy, shared Ask Daniel nonmodal interaction, no overflow, and no page errors; screenshots at both widths were visually reviewed. No Worker upload or deployment occurred in this increment.
- PR #18 remains draft and unmerged. The homepage/catalog recruiter source-link improvements and other source-only PR changes have not been published to Prism by this review.
- Workflow/Knowledge presentation, Pay presentation, Agent V18, Code Lab V19, and Project Workspace V11 holds remain active. Public Agent remains V7. No alternate Worker, route, host, credential, or tool was used to route around a hold.
- Daniel Coins remain fictional and non-monetary. Workbench does not claim arbitrary URL access, packaged SDK functionality, or protocol-level MCP interoperability.
- The independent security-scanner access denial remains in force; no full penetration test is claimed.
- Hourly build automation remains paused because the scheduler does not support hourly recurrence.
## Historical production readback — 6 December 2026 (superseded by the 8 December section above)

This section records the production state as verified on 6 December 2026. It is retained as a historical audit record; the 8 December section above is the latest configuration readback.

### GitHub source state
- PR #18 remains open, draft, and unmerged. Immediately before this documentation update, its head was `1e7e4ac94e3f9ca99ef4a0c71f241d164889e687`; GitHub reported `mergeable: false`, zero submitted reviews, and zero combined commit statuses. Keep the PR draft and do not merge.
- PR #17 remains open, draft, and unmerged; it contains the Agent V18 source-only handoff.
- PR #18 has no reported commit status checks at the latest status readback. A draft and a mergeability flag do not constitute approval or release qualification.

### Current route and Worker readback
- `/` and `/apps/`: `jemuel-workform-prism-v2`, version 14 `2bbc7d66-a1da-413c-b7fd-4d9c4eef65b2`, deployment `23c8239c-edd1-4e20-9c70-b444e26e3161`, 100% traffic. Compatibility date `2026-10-11`, standard usage model and empty bindings are preserved. The homepage navigator is now injected into visible main content before the app showcase, and its evidence cards render in a dedicated one-card result region.
- `/apps/api/*` and `/apps/live/*`: `jemuel-workform-live-v1`, version `8956c2b0-8928-40b0-b1fe-d262ac9f6269`, retaining D1 database binding `542fad73-d389-4f0d-944d-80c218e5795f`.
- `/apps/agent/*`: `jemuel-workform-agent-public`, version `e8366845-3021-4716-aa74-b1cebebc56b9` (V7 remains public).
- `/apps/workbench/*`: `jemuel-workform-developer-workbench`, Worker version 8 `866eff3d-8f38-49c4-a3e6-f044d2b3b134`, deployment `cdeed934-8154-4776-97a0-8b389fbf91de`, 100% traffic; active source Git blob `99a45fccf12925eff3217a1fa0b8a81ed70c12a1`.
- `/apps/contract/*`, `/apps/social/*`, `/apps/code/*`, `/apps/project/*`, and `/apps/interface/*`: `jemuel-workform-microapps-v2`, version `251276bb-495c-4af2-8fc3-0af224b818f7`.
- `/apps/evidence/*`: `jemuel-workform-evidence-mono-v3`, version `c32a3a83-5694-43b4-b1ab-a28405a8d95d`.
- Generic `/apps/*` fallback: `jemuel-workform-showcase-preview`, version `c463b44a-f501-4348-8660-39fc1ba005ec`. The current route table does not expose a separate Pay Worker route.
- Résumé and cover-letter fallback: `jemuel-daniel-portfolio`, version 18 `64579cb4-7e55-4526-a8fb-6cd4c5a0667b`, deployment `1fc2be3a-8ca9-4af4-91e2-ccbb84084ae5`, 100% traffic. The `AI` binding and compatibility date `2026-10-06` remain intact.

### Current verification
- Full Node regression executed **29 test files** and passed **143/143**.
- The updated recruiter navigator Edge test passed **107/107** at 320, 390, 768 and 1440 CSS px. It covers all ten app options, truthful Pay and Contract limitations, source/destination links, result-card replacement, and Ask Daniel's shared nonmodal open/focus/Escape behavior.
- Live production homepage acceptance passed **117/117** checks across 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS px. The navigator is in visible main content; selection results are visible, focused and replace previous cards; the page has no horizontal overflow; Ask Daniel and the natural-color 640px portrait work.
- Live production smoke returned **14/14 HTTP 200** for homepage, catalog, ten app routes, résumé and cover letter; `/apps/api/health` separately returned HTTP 200.
- Post-deployment route acceptance passed **56/56** Edge views (14 HTML routes × 320, 390, 768 and 1440 CSS px), with no horizontal overflow, JavaScript page errors or blocking modal markers. Shared Ask Daniel remains present on **12/14** templates and absent on held `/apps/live/` and `/apps/pay/`; those public-route gaps remain open and were not bypassed.
- The December 6 résumé/cover-letter release separately passed **79/79** documented production Edge assertions at four viewport widths, including both PDF endpoints. That release changed only the two document HTML constants in the portfolio Worker.
- The Developer Workbench V9 release was independently read back at 100% traffic with exact source match. Cloudflare Browser Run / Playwright passed **153/153** UI fixture assertions across nine widths and **21/21** live guest D1 browser checks, including verified workspace deletion. These are managed Chromium results, not Microsoft Edge results.

### Publication holds and claims boundary
- Enhanced Workflow/Knowledge presentation and enhanced Pay presentation remain held.
- Agent V18 remains source-only in PR #17; public Agent V7 remains deployed. Do not retry or bypass the denied Edge/D1 qualification.
- Code Lab V19 and Project Workspace V11 remain held.
- The ten applications are a mixed ecosystem of server-backed services, independently routed Workers, and browser-local or synthetic demos. Do not call all ten production-complete.
- Daniel Coins are fictional, non-monetary demo units. Workbench is an HTTP/JSON inspector, not a packaged SDK/MCP product.
- The independent security scanner previously denied access. Local Node and browser checks do not amount to a full penetration test. SSL mode remains Full until all routed origin certificates are independently validated.
- The scheduler cannot support hourly recurrence; the saved hourly task remains paused.

The December 6 homepage navigator release changed only the existing Prism Worker module and did not change Worker routes, D1 bindings, application data, DNS, the portfolio/document Worker, or any independently managed app Worker. The two held page templates remain unchanged.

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
| `jemuel-workform-developer-workbench` | `866eff3d-8f38-49c4-a3e6-f044d2b3b134` | Live Workbench V9 response comparison, 100% traffic |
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
| Daniel Developer Workbench | Same-origin HTTP/JSON inspector plus bounded comparison of the two latest confirmed responses; real guest operations | Workbench V9 live at `/apps/workbench/`; Cloudflare Worker version 8 at 100%; not a packaged SDK/MCP implementation |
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

## December 6, 2026 — homepage recruiter navigator release

- Production Worker `jemuel-workform-prism-v2` version **14** (`2bbc7d66-a1da-413c-b7fd-4d9c4eef65b2`) is deployed at **100%** under deployment `23c8239c-edd1-4e20-9c70-b444e26e3161`.
- The exact production source was first downloaded and reconciled. Only the reviewed homepage navigator CSS/markup/script and `workformHiringHome` insertion helper were changed. The resulting module matched the tested local source byte-for-byte after line-ending normalization (225,500 bytes; SHA-256 `9a65861f567078669d042cf9fb1b4d1a44650a5fcebd706d09ea76b2da0a2400`).
- The navigator now renders inside visible homepage main content before the app showcase. Its results render in a dedicated visible container, are focused after selection, and replace the previous result card. The shared first-party Ask Daniel popup remains nonmodal.
- Version metadata readback confirms compatibility date `2026-10-11`, standard usage model, and no bindings. The existing `/` and `/apps/` routes still point to this Prism Worker. All independent app Worker routes and versions, the D1 binding, document Worker, and DNS/zone routes remain unchanged.
- Source/test commit: `08213f849c2d331cb6792089c24601856b2a1c03` on PR #18. Full Node suite **143/143 PASS**; recruiter Edge test **107/107 PASS**; production homepage navigator **117/117 PASS** across nine widths.
- Live acceptance after deployment: **14/14 HTTP 200** route smoke and **56/56** Edge route/viewport views across 14 HTML routes and four widths. No horizontal overflow, modal overlays, or uncaught browser errors were found. The shared Ask Daniel launcher is present on 12/14 templates; `/apps/live/` and `/apps/pay/` remain absent under their documented publication holds.

This is a narrow recruiter-navigation and visible-results fix, not a full portfolio rebuild or a declaration that all ten apps are production-complete.

## 6 December 2026 — independent re-verification

This is a new read-only evidence pass against the current branch and live production, not a new application release.

- The complete Node regression was rerun from the clean Windows worktree: **143/143 passed across 29 test files**.
- The homepage navigator Microsoft Edge test was run against the live HTTPS origin: **107/107 passed** across 320, 390, 768 and 1440 CSS px.
- The 14-route Microsoft Edge sweep passed **56/56 route/viewport visits** across the same four widths. All routes returned HTTP 200, with zero overflow, modal markers, or page errors. Twelve templates were dark-first and included the shared Ask Daniel launcher. The two recorded held pages, `/apps/live/` and `/apps/pay/`, remain light and omit the launcher.
- The independent HTTPS smoke pass returned **16/16 HTTP 200** responses for all 14 HTML routes, API health, and the original portrait.
- Cloudflare readback confirmed the active zone has 14 Worker route entries and the eight Workform/portfolio Workers listed in the status ledger are each at 100% traffic. Their deployment and version identifiers are recorded in the matching 6 December addendum in `apps/STATUS.md`.
- TLS/HTTPS/HSTS and SSL mode read back unchanged from the previously documented controls. The D1 and AI bindings and compatibility dates were preserved.

No Worker was uploaded or deployed, no route or binding was changed, and no production data was modified. All application publication holds remain active. The only repository changes in this verification pass are these release-document corrections and evidence updates.

### GitHub PR metadata refresh after this evidence update
- After publishing the two documentation-only commits, GitHub's latest PR #18 readback reported head `1a65a665eff8f02d49a94e15f6496eeb9188f1bd`, still open and draft, and `mergeable: false`. The earlier immediately pre-update readback had reported `mergeable: true`; the value changed after the branch update and is recorded here rather than assuming a stable merge state.
- The latest review list remains **0 submitted reviews**, and the latest combined commit-status readback remains **0 reported statuses**. Keep PR #18 draft and unmerged; do not try to merge while GitHub reports it non-mergeable.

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

## 6 December 2026 — homepage/catalog acceptance and source-link provenance

### Live homepage and catalog browser acceptance
- Cloudflare Browser Run / managed Chromium Playwright passed **261/261 UI assertions** across nine widths:
  - 320, 360, 390 CSS px: **87/87**
  - 430, 768, 1024 CSS px: **90/90**
  - 1280, 1440, 1920 CSS px: **84/84**
- The tested live URLs were `/` and `/apps/`. Assertions covered dark-first rendering; ten swipeable homepage app tiles; ten distinct catalog cards with 4 live and 6 browser-local statuses; both horizontal rails; homepage and catalog Ask Daniel nonmodal open/Escape behavior; DanielWorks' eight proof modules, 16 source/test links, category filters and retrieval search; catalog search, readiness filters, arrow and keyboard navigation; original-color decoded portrait; zero horizontal page overflow; and zero uncaught page errors.
- These are read-only UI journeys using Cloudflare Browser Run managed Chromium, not Microsoft Edge. No production API, D1, or permanent application data was modified.

### Recruiter source-link correction — source branch only
- Updated four homepage recruiter navigator links (Social, Code, Interface, Project) to the pinned source commit `bfa9a47d69c5804cf5550477014b4eda69629719` and `apps/prism/microapps-worker.mjs`. The pinned Git blob `a2dfcc1be376ed18ea141d150f515b2f68d08b68` byte-matches the active Microapps V2 Worker module in Cloudflare version `251276bb-495c-4af2-8fc3-0af224b818f7` (100% traffic).
- Updated the Developer Workbench navigator source link to source commit `b354410fe1e1cc7d74e93ccc73c431db2d3acff1` and `apps/workbench/worker.mjs`. Its pinned Git blob `99a45fccf12925eff3217a1fa0b8a81ed70c12a1` byte-matches active Cloudflare Workbench V9 version `866eff3d-8f38-49c4-a3e6-f044d2b3b134` (100% traffic).
- Added a regression in `apps/prism/prism.test.mjs` to require the four current Microapps links and one Workbench link and reject the old branch URLs. The test is committed but was **not executed** because the registered Windows workstation was offline.
- These are source-branch updates only. The production Prism Worker was **not** deployed or changed, so the live site's source links remain at their pre-correction values until an approved Prism release.

### Remaining source/proof gaps
- Workflow/Knowledge and Agent source links were deliberately left unchanged: the candidate source hashes inspected in GitHub did not exactly match the active Live V1 and Agent V7 Worker module bytes. Reconcile their authoritative deployed source without changing their publication holds before updating those links.
- Pay's ledger and Contract Lab's pinned EVM source hashes match their current branch source.
- The ten catalog cards provide a preview or real app destination, but do not each contain a direct source link. The recruiter navigator provides app-source links and the DanielWorks gallery provides per-module source/test links. A catalog-level per-app source/evidence action remains a backlog item.
- No production Worker, route, D1 binding, or data was changed in this increment. The existing Workflow/Knowledge, Pay, Agent V18, Code Lab V19 and Project Workspace V11 publication holds remain active.

## 6 December 2026 — live Microapps V2 interaction acceptance

This browser-only increment exercised the already deployed Social, Code Lab, Project Workspace, and Interface Lab routes. It did not upload or deploy a Worker and did not change D1 or other server data.

### Daniel Social — synthetic session
- **36/36 assertions passed** across 390 and 1440 CSS px.
- Verified forward and reverse follow edges, synthetic post creation, like, save, reply, Saved-feed filter, timeline search, and action-log entries.
- Reset requires a deliberate two-click confirmation. After confirmation, the original two-post synthetic sample returned, relationship edges returned to zero, and the action log cleared.
- All data remained inside a fresh browser tab's synthetic session storage; no real social account or backend write occurred.

### Daniel Code Lab — bounded language runtime
- **20/20 assertions passed** across 390 and 1440 CSS px.
- Verified the valid sample returns **42**, and that the expanded “View exact machine evidence” disclosure exposes actual lexer tokens, AST, IR and execution trace.
- The undefined identifier case was rejected with `UNBOUND_IDENTIFIER` and a source offset; the Reset action restored and re-executed the valid sample.
- No arbitrary JavaScript execution was used. There were no page errors or horizontal overflow.

### Daniel Project Workspace — browser-local revisions
- **18/18 assertions passed** across 390 and 1440 CSS px.
- Verified save revision 1, save revision 2, actual line diff, restore as new revision 3, previous content readback, and rejection of `../escape.txt` as `INVALID_VIRTUAL_NAME`.
- Revisions were isolated to the fresh browser's `sessionStorage`; no OS file or server data was touched.

### Daniel Interface Lab — responsive interaction controls
- **20/20 executed assertions passed** across 390 and 1440 CSS px: Systems tab, preview width control, Quiet motion, high-contrast preview, saved preview state, interaction run, measured tap-target output, and reduced-motion detection.
- The additional native validation-form journey was **not completed**: the browser tool resolved `#validatedText` but reported it non-visible during the fill attempt. No claim is made that this native form passed. This remains a targeted UI verification item.
- No page errors were observed before the form visibility blocker; no horizontal overflow was observed.

### Browser and release boundary
- Tests used Cloudflare Browser Run managed Chromium with Playwright, not Microsoft Edge.
- A later Browser Run request was rate-limited with an explicit extended cooldown. No retries or alternate browser accounts/paths were used after that response.
- These results validate bounded app behavior in isolated browser sessions; they do not establish independent penetration-test coverage or qualify any held release.
- No production Worker version, route, binding, database schema, zone setting, or application data changed. Workflow/Knowledge presentation, Pay presentation, Agent V18, Code Lab V19 and Project Workspace V11 publication holds remain active.


## 6 December 2026 — reproducible Node CI and generated-source repair

- Added `.github/workflows/workform-node-regression.yml` on the PR branch. The workflow runs on relevant `apps/**` pushes, pull requests and manual dispatch, with only `contents: read`, a 20-minute job limit, Node 22, and immutable full-SHA pins for the official checkout and setup-node actions.
- Added `apps/cloud-live/build-pages.mjs` as the canonical serializer for `page.html → page.mjs` and `client.js → client.mjs`. Its `--check` mode verifies exact generated bytes without rewriting files; the workflow runs this check before the full regression suite.
- The first CI execution exposed two defects: malformed RegExp escaping in the new Prism source-link regression, then stale generated Cloudflare modules with CRLF embedded output while their editable sources use LF. The test assertions were corrected, and both generated modules were regenerated from their authoritative source files. The byte-for-byte source contract remains intact; it was not weakened.
- **Final GitHub Actions run #12:** **147/147 Node tests passed**, zero failed, across the complete `apps/**/*.test.mjs` collection (30 test files). The application module syntax scan and generated-source `--check` both passed. `npm ci --prefix apps/contract-engine` installed the pinned offline EVM dependency tree and reported **0 known vulnerabilities** across its 18-package audit.
- This is Linux GitHub Actions / Node 22 evidence, not native Microsoft Edge, browser UI acceptance, D1 end-to-end, penetration testing, or Worker release qualification. The registered Windows workstation remains offline. Browser Run remains under its previously reported cooldown.
- No Cloudflare Worker, route, binding, D1 data, DNS record, zone security setting, or production application data changed. PR #18 remains open, draft, and unmerged. All existing Workflow/Knowledge, Pay, Agent V18, Code Lab V19 and Project Workspace V11 publication holds remain active.
- Source checkpoint before this documentation append: `c1c11f46f16f32b4bf8cfa6b67b0b586d65b5cc4`. CI run: `47663702396`.


## 7 December 2026 — exact source reconciliation and recruiter catalog traceability

This is a source-recovery and source-branch UX increment. It does not change production deployment state.

- Recovered the exact deployed Workform Live V1 worker.mjs, page.mjs and client.mjs into apps/cloud-live/deployed-v1/, with all three Git blob SHA-1 values matching read-only Cloudflare module downloads. Active version remains 8956c2b0-8928-40b0-b1fe-d262ac9f6269 / deployment fdc30d32-9086-4f09-b56b-4a620c374e30, 100%.
- Reconciled the active Agent V7 source to commit 4761b14190a5f7c4c8f71d069630b4a0ac72e846, blob d62953a88d2de4b6e44429c18d27da123ee0dc34, matching the deployed e8366845-3021-4716-aa74-b1cebebc56b9 module. This keeps V7 and held V18 clearly separate.
- Added pinned source and verification links to all ten Prism catalog cards. Each card now offers source/evidence appropriate to its scope; Pay remains clearly identified as a browser preview, and Contract links the actual offline EVM engine separately from its UI Worker.
- Added a regression requiring ten distinct, ordered source/evidence link groups and safe pinned GitHub destinations.
- GitHub Actions run #35 (47729329423) and PR run #36 (47729333928): 148/148 pass, 30 test files, zero failures; syntax scan, generated-source check and 18-package audit passed (0 known vulnerabilities).
- The new source and catalog work is not deployed. No Cloudflare Worker, route, binding, D1 data or zone setting changed. All prior publication holds remain active. No new Edge/browser visual pass is claimed.


## 7 December 2026 — recovered Live V1 snapshot regression

The recovered `apps/cloud-live/deployed-v1/` production reference now has an executable Node regression test. It verifies the original UI/script routes and security headers, structured not-found responses for paths outside the app, and 405 behavior for the unsupported PATCH method. It uses no D1 binding and performs no live write.

GitHub Actions run #50 (`47729822464`) on final code checkpoint `12bb095d546a2ece4a2f125889883b065347c11c` completed with **150/150 tests passed across 31 test files**, zero failures. The module syntax scan, generated-source `--check`, and 18-package dependency audit (0 known vulnerabilities) passed. This remains source-only; production deployments and all publication holds are unchanged.


## Production deployment — Developer Workbench V10, 7 December 2026

- Promoted the exact reviewed source at commit `bda0ec2f95b00dec99b721f131bb1c4936b0026d`, Worker blob `08580fd1e294aa188fb14d0d966154da89d8377e`, to the existing Cloudflare Worker `jemuel-workform-developer-workbench`.
- Cloudflare Worker version **10** is `d11c1db7-c34e-4356-8bf6-5f4d3f4bfc98`; production deployment is `ec985481-e5ca-4c3e-b313-f341ac5ada36`, with **100% traffic allocation**.
- The existing route `jemueldaniel.website/apps/workbench/*` still targets that Worker. Compatibility date `2026-10-11`, empty compatibility flags, standard usage model, and zero bindings are preserved. No DNS, zone, D1, route, or account subdomain setting was changed.
- Previous production Worker version 8 `866eff3d-8f38-49c4-a3e6-f044d2b3b134` and deployment `cdeed934-8154-4776-97a0-8b389fbf91de` remain available as rollback.
- Hosted GitHub Actions runs #91 and #92 on the source/docs checkpoint passed **152/152 Node tests** across 31 test files; syntax checks, generated-module synchronization, and the 18-package audit (0 known vulnerabilities) passed.
- Post-deploy Cloudflare Browser Rendering loaded `https://jemueldaniel.website/apps/workbench/` at a 390px mobile viewport with HTTP 200, correct page title, and the dark color-scheme metadata in the rendered HTML. The page's restrictive CSP blocked injected page assertion code, so this result does **not** establish computed-color assertions or interaction acceptance. A screenshot response was returned by the API but was not visually inspected in this checkpoint.
- The required Microsoft Edge suite (45 V10 theme checks across nine widths) remains **not executed** because the authorized Windows workstation `xlq` is offline. Do not represent the Browser Rendering HTML check as Edge acceptance or a completed visual review.
- This is a bounded Workbench theme release only. It does not remove or qualify any existing Workflow/Knowledge, Pay, Agent V18, Code Lab V19, or Project Workspace V11 publication hold.

## Superseding production release — Workbench V10 theme cascade correction, 7 December 2026

- The first V10 deployment (Worker version 10) exposed a source-level cascade gap: legacy workform-mono-v3 and workbench-dark-stage styles remained in the rendered page and could override the intended navy / ice-blue palette.
- Corrected the canonical Worker source with a final scoped theme layer emitted after the legacy Worker CSS. Added a stable wbV10Root page scope and final tokens / component overrides for navy background and panels, white text, ice-blue accent, controls, Explorer, and the natural-color Ask Daniel portrait.
- Added a regression test requiring the final theme layer to follow the legacy dark-stage CSS and contain the final navy / ice-blue rules.
- Worker source commit: 670d2106a432be3defe905597b298a80ccec96d8; Worker blob: 55b08216d691833bddc6ef2aad22d16c99d5d011. Test commit: 808bcbe78f99963ae0bb5e1575ce980ecc68358a.
- Hosted GitHub Actions push run 47757709164 and PR run 47757717733 both succeeded: 153/153 Node tests passed, zero failures/cancellations/skips; JavaScript syntax, generated-module synchronization, and the 18-package dependency audit (0 known vulnerabilities) passed.
- Corrected production Worker version 11: e52fd5b9-aa73-42c5-aa4e-7c1b984ccaa0. Production deployment: 550888fa-d722-4fce-9ae8-8fa0f3ed1452, 100% traffic. It supersedes V10 deployment ec985481-e5ca-4c3e-b313-f341ac5ada36.
- Existing route jemueldaniel.website/apps/workbench/* is unchanged. Compatibility date 2026-10-11, compatibility flags empty, standard usage model and no bindings are preserved. Prior V10 and V8 versions remain in Cloudflare version history.
- Post-deploy Cloudflare Browser Rendering loaded https://jemueldaniel.website/apps/workbench/ successfully at 390 × 900 (HTTP 200). The returned document contains id=wbV10Root and the final theme stylesheet after workbench-dark-stage, with the final navy background and ice-blue accent rules. This verifies emitted production HTML/CSS, not computed CSS or full interaction acceptance.
- The 45-check Microsoft Edge suite across nine viewport widths remains outstanding because the authorized Windows workstation xlq is offline. Do not report Edge acceptance or a completed visual screenshot review.
- This remains a Workbench-only UI release. All previously documented Workflow/Knowledge, Pay, Agent V18, Code Lab V19, and Project Workspace V11 publication holds remain unchanged.
