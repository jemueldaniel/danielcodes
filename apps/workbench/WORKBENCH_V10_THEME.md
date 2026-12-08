# Developer Workbench V10 — dark-first theme candidate

**Date:** 7 December 2026  
**Repository:** `jemueldaniel/danielcodes`  
**Branch:** `feat/workform-shared-ask-dark-20261205`  
**Scope:** first-party Workbench page CSS and theme regression coverage only.

## Change summary

The existing public Workbench V9 UI uses a separate Worker and remains independently routed. Its base page previously declared `color-scheme: light dark`, used a warm light background and brown accent, and contained an operating-system dark-mode override. Its older V8 explorer enhancement also contained a separate OS dark preference override, which caused a second palette to replace the page tokens in dark OS settings.

This source-only candidate applies one deterministic initial theme:

- Initial browser color scheme: `dark`.
- Background: `#0b1119`.
- Foreground: `#eef4fb`.
- Panel: `#121b27`.
- Border: `#2b3b4f`.
- Secondary surface: `#1a2635`.
- Accent: `#9ecbff` (ice blue).
- Muted text: `#a7b8cc`.

It removes the warm/light page palette and both OS-preference palette overrides, so the initial Workbench surface stays dark and retains the same ice-blue tokens regardless of the visitor's operating-system color preference. Existing V8 explorer components continue to use their own intentionally dark monochrome component styles; the old root-level override that replaced theme tokens has been removed.

## Source and tests

| Item | Commit / reference |
|---|---|
| Workbench page root token change | `ea096d3bdf511bd48b63002ebbec32953b9dc535` |
| Remove legacy V8 OS-dark override | `9a858b626fb63382567edee5c94bf084d9c6f724` |
| Browser acceptance script theme assertions | `703b15d77576570d19c4bdfe84cf90992618bd15` |
| Browser script newline normalization | `93b91371be4c0e84d5b87b942da09b5a587b452d` |
| Workbench source blob at latest code head | `08580fd1e294aa188fb14d0d966154da89d8377e` |
| Node test blob | `858908842755bd821dff057f7f8aa07777af0e50` |
| Microsoft Edge browser script blob | `9f21b84d73908f7d1940aed4ee31a568907a6abf` |

The Node regression verifies the rendered page's color-scheme metadata, root theme tokens, absence of old warm palette tokens, absence of an OS-dependent dark-mode palette override, and presence of the first-party CSS.

The existing `apps/workbench/response-compare-v9.browser.cjs` Edge acceptance script now contains five theme assertions at each of nine viewport widths (320, 360, 390, 430, 768, 1024, 1280, 1440, and 1920 CSS px): dark metadata, computed dark scheme, computed navy background/token, active ice-blue accent, and no OS-dependent palette override.

## CI evidence

On exact application source/test head `93b91371be4c0e84d5b87b942da09b5a587b452d`:

- GitHub Actions PR run **#86** (`47744595545`), job `146383377846`: **152/152 passed** across 31 Node test files; zero failures, cancellations, or skips.
- GitHub Actions push run **#85** (`47744589219`), job `146383357453`: **152/152 passed** across 31 Node test files; zero failures, cancellations, or skips.
- Node 22 syntax checks passed.
- Generated `page.mjs` and `client.mjs` reported `SYNC`.
- `npm ci --prefix apps/contract-engine` audited 18 packages and reported 0 vulnerabilities.

An earlier CI attempt on the first theme patch correctly failed: a dark-preference override still embedded in the V8 explorer CSS superseded the new ice-blue root tokens. That override was removed and the exact-head CI runs above passed. The failure and correction are retained as engineering history, not hidden.

## Publication and verification boundary

**This is a source-only candidate. It has not been deployed.**

Cloudflare's last read-only configuration check confirmed:

- Route `/apps/workbench/*` still points to `jemuel-workform-developer-workbench`.
- Production Workbench version remains `866eff3d-8f38-49c4-a3e6-f044d2b3b134` (Worker version 8), deployment `cdeed934-8154-4776-97a0-8b389fbf91de`, 100% allocation.
- Compatibility date remains `2026-10-11`; no Worker bindings are configured.
- No route, binding, D1 data, Worker deployment, or Cloudflare zone setting changed for this candidate.

The authorized Windows workstation `xlq` was offline at the most recent recheck. Thus the Microsoft Edge script has **not** been executed against this candidate; no visual acceptance, screenshot review, or Edge assertion total is claimed. The added Edge checks are committed and ready for the next authorized workstation session.

Do not deploy this candidate until the real Edge browser suite passes at the nine required widths, screenshots are visually reviewed, all Workbench API and response-comparison journeys remain valid, unrelated routes are rechecked, and the independent Workbench release preflight (exact source, settings, bindings, rollback version and staged preview) passes.

## Non-goals

This increment does not change the fixed same-origin API allowlist, HTTP methods, guest persistence, backend behavior, response-comparison algorithm, request size bounds, or any production configuration. It does not add a light-mode toggle or a new framework dependency. It does not claim an accessibility certification or an independent penetration test.


## Superseding production deployment — Workbench V11, 7 December 2026

This addendum supersedes the earlier candidate-only publication statement above. The dark-first V10 theme source was corrected for CSS cascade order and then published to the existing independent Workbench Worker as version 11.

- Worker: jemuel-workform-developer-workbench.
- Production version: 11, ID e52fd5b9-aa73-42c5-aa4e-7c1b984ccaa0.
- Production deployment: 550888fa-d722-4fce-9ae8-8fa0f3ed1452, 100% traffic.
- Corrected Worker source commit: 670d2106a432be3defe905597b298a80ccec96d8. The branch file blob SHA 55b08216d691833bddc6ef2aad22d16c99d5d011 matches the deployed version's recorded commit and was read back from GitHub.
- The existing route /apps/workbench/* is unchanged. Compatibility date 2026-10-11, empty compatibility flags, standard usage model, and zero bindings are preserved. No D1, DNS, or zone settings were changed for this release.
- Previous Worker version 10 and Worker version 8 remain in version history for rollback.
- GitHub Actions runs #106 (PR) and #105 (push) on parent PR head `8245fbb277451356e704fd852d5afc544ef6cbdc` passed 153/153 Node tests across 31 files. The follow-on Windows source/test increment passed 154/154 Node tests across 32 files locally; syntax checks, generated-module synchronization, and the 18-package audit (0 vulnerabilities) passed.
- Live production Microsoft Edge readback on 8 December returned HTTP 200 at 390 × 900 and 1440 × 900. Both widths computed the dark navy background (`rgb(11, 17, 25)`), showed the shared V9 Ask Daniel launcher at lower-left, opened a nonmodal panel, and closed it on Escape. Neither width had horizontal overflow or uncaught page errors. Screenshots `D:/user/workform-live-workbench-390.png` and `D:/user/workform-live-workbench-1440.png` were captured and visually reviewed; the legacy `.wb-ask-circle` selector is intentionally hidden by the shared popup implementation.
- On 8 December, native Microsoft Edge acceptance against the current PR Workbench source passed **172/172** assertions across nine widths (320, 360, 390, 430, 768, 1024, 1280, 1440, 1920). This includes all 45 dark-theme/cascade assertions (five per width) plus the bounded response-comparison, pending/unknown transport, XSS-safe text rendering, and viewport-fit journey. No production Worker was changed by this test.
- This is a Workbench-only UI release. It does not qualify or release Workflow/Knowledge presentation, Pay presentation, Agent V18, Code Lab V19, or Project Workspace V11.

The V10 candidate source, tests, and first deployment remain documented above as engineering history. For current production state, use this V11 addendum and the 8 December app status/release map.