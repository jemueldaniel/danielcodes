# Jemuel Daniel — Engineering Portfolio & Workform

Engineering AI systems and full-stack products with observable behavior, bounded execution, and evidence that can be inspected.

This repository contains the public portfolio source and selected Workform application surfaces. It is intentionally evidence-led: a browser-local prototype, a live guest service, a deployed Worker, and a fully browser-accepted product are different statuses and are labeled separately.

## Explore

- **Portfolio:** https://jemueldaniel.website/
- **Workform app catalog:** https://jemueldaniel.website/apps/
- **Workflow + Knowledge Lab:** https://jemueldaniel.website/apps/live/
- **Daniel Agent:** https://jemueldaniel.website/apps/agent/
- **Developer Workbench:** https://jemueldaniel.website/apps/workbench/
- **Résumé:** https://jemueldaniel.website/resume/
- **Cover letter:** https://jemueldaniel.website/cover-letter/
- **DanielWorks engineering showcase:** https://github.com/jemueldaniel/danielworks

## What this codebase demonstrates

Workform is a set of differentiated engineering demonstrations: workflow execution and evidence, retrieval/evaluation, bounded agent operations, synthetic social behavior, a fictional-value ledger, HTTP/API inspection, compiler/runtime exercises, offline contract scenarios, responsive interface states, and versioned project files.

Not every app is a standalone production service. Read the per-app status and evidence limits before treating a demo as production capability.

## Verification

Run the Node test suite from a Windows PowerShell checkout:

```powershell
$tests = Get-ChildItem apps -Recurse -File -Filter '*.test.mjs' |
  ForEach-Object { $_.FullName }
node --test $tests
```

Read [the release evidence map](apps/RELEASE_MAP_2026-12-05.md) and [the app status ledger](apps/STATUS.md) for verified deployments, test coverage, security-hardening changes, limitations, and publication holds.

## Safety and privacy

The public portfolio assistant is limited to public portfolio material. Private job-search records, employer correspondence, credentials, customer data, and private Caster/company IP do not belong in the public retrieval corpus.

Daniel Coins are fictional, non-redeemable, and have no monetary value. A local preview or deterministic demo must never be described as a real payment, wallet, chain, or human social network.

## Developer Workbench V10 theme — production Worker V11

The live [Developer Workbench](https://jemueldaniel.website/apps/workbench/) includes a bounded, read-only response comparison. It compares the two latest confirmed same-origin HTTP JSON responses, identifies added/removed/changed paths, and keeps only two snapshots in tab memory. It does not add an API endpoint, persistent storage, external request, arbitrary-URL access, packaged SDK, or protocol-level MCP.

The dark-first navy / ice-blue theme with the final cascade correction is live on Cloudflare Worker version 11 at 100% traffic (deployment 550888fa-d722-4fce-9ae8-8fa0f3ed1452). The existing /apps/workbench/* route, compatibility date, and zero-binding configuration are preserved. The corrected source commit is 670d2106a432be3defe905597b298a80ccec96d8; its Git blob SHA matches the deployed version annotation.

GitHub Actions runs #111 (push) and #112 (PR) on the application/test source checkpoint `930e0b3619b29e4c6f307a48de61a8cf0b0b4461` passed **154/154 Node tests across 32 files**; the subsequent PR-head change only updates README documentation. Generated `page.mjs` and `client.mjs` both reported SYNC, and the 18-package dependency audit found 0 vulnerabilities. Native Microsoft Edge acceptance of the current PR Workbench source passed **172/172** assertions across nine viewport widths. The live production Workbench was separately checked at 390 and 1440 CSS px for dark navy, shared Ask Daniel open/Escape behavior, no overflow, and no page errors; screenshots were visually reviewed. This was a source/test and documentation increment only—Worker V11 remains the deployed production version. See [the Workbench V10 theme and V11 release record](apps/workbench/WORKBENCH_V10_THEME.md) and [the current app status ledger](apps/STATUS.md).
## Repeatable source regression

The Workform branch has a GitHub Actions Node regression workflow. It installs the pinned offline EVM dependencies, syntax-checks Workform modules, verifies the generated Workflow/Knowledge Worker modules against their editable sources, and runs all `apps/**/*.test.mjs` tests. Exact-head PR run #112 and push run #111 passed **154/154** tests across 32 files on `930e0b3619b29e4c6f307a48de61a8cf0b0b4461`. Generated modules synchronized, and the 18-package dependency audit found 0 vulnerabilities. Windows verification additionally passed 74 module syntax checks and `git diff --check`. A new regression proves generated-source checks accept LF/CRLF checkouts but continue to fail on actual content drift. This is hosted CI and local Edge acceptance, not complete live-D1 qualification or a security penetration test. See [the app status ledger](apps/STATUS.md) for exact evidence and limitations.


## Per-app source and verification

The Workform catalog source branch now exposes pinned source and test links on all ten app cards. It distinguishes the live Agent V7 from held Agent V18, the active Microapps V2, the Workbench V11 production release, the recovered Live V1 production source snapshot, the offline EVM engine, and the browser-only fictional Pay ledger. The catalog source-link change is branch-only and is not yet deployed to the Prism homepage/catalog Worker. See [the app status ledger](apps/STATUS.md) and [Prism source notes](apps/prism/README.md).


## Production source snapshot regression

The exact recovered Workform Live V1 Worker snapshot is kept under [`apps/cloud-live/deployed-v1/`](apps/cloud-live/deployed-v1/). Its in-process route/security regression is part of the full CI suite; the 7 December 2026 run passed **150/150** Node tests. This is source-reference validation, not a D1 mutation test or new production release.
