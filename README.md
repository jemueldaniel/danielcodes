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

## Developer Workbench V9 — live release

The live [Developer Workbench](https://jemueldaniel.website/apps/workbench/) includes a bounded, read-only response comparison. It compares the two latest confirmed same-origin HTTP JSON responses, identifies added/removed/changed paths, and keeps only two snapshots in tab memory. It does not add an API endpoint, persistent storage, external request, arbitrary-URL access, packaged SDK, or protocol-level MCP.

The current Worker release is Cloudflare version 8 at 100% traffic; exact deployment, source hashes, nine-width UI acceptance, live guest D1 journey, cleanup evidence, and limitations are recorded in [the Workbench release handoff](apps/workbench/WORKBENCH_V8.md) and [the app status ledger](apps/STATUS.md).

## Repeatable source regression

The Workform branch has a GitHub Actions Node regression workflow. It installs the pinned offline EVM dependencies, syntax-checks Workform modules, verifies the generated Workflow/Knowledge Worker modules against their editable sources, and runs all `apps/**/*.test.mjs` tests. The 6 December 2026 run passed **147/147** tests. See [the app status ledger](apps/STATUS.md) for the exact run, source checkpoint, and what this CI result does not verify.


## Per-app source and verification

The Workform catalog source branch now exposes pinned source and test links on all ten app cards. It distinguishes the live Agent V7 from held Agent V18, the active Microapps V2 and Workbench V9 sources, the recovered Live V1 production source snapshot, the offline EVM engine, and the browser-only fictional Pay ledger. The catalog change is branch-only and is not yet deployed. See [the app status ledger](apps/STATUS.md) and [Prism source notes](apps/prism/README.md).


## Production source snapshot regression

The exact recovered Workform Live V1 Worker snapshot is kept under [`apps/cloud-live/deployed-v1/`](apps/cloud-live/deployed-v1/). Its in-process route/security regression is part of the full CI suite; the 7 December 2026 run passed **150/150** Node tests. This is source-reference validation, not a D1 mutation test or new production release.
