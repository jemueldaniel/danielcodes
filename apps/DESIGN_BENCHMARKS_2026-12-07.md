# Workform Open-Source UI Benchmark — 7 December 2026

**Scope:** interaction patterns, accessibility, architecture fit, dependency cost and license review for the ten Workform applications.

**Review boundary:** this is a source and design decision record. No third-party code was copied, no package was installed, and no production Worker was changed by this review.

## Executive decision

Keep Workform's current first-party HTML/CSS/JavaScript Worker architecture for the next source increments. Adopt proven interaction principles, not entire React component stacks. Reconsider a library only when an application has a concrete gap that native controls and the current code cannot address, and when the app has a reproducible bundling, version-pinning, license and browser-test path.

## Benchmark matrix

| Project | What the project documents | Useful Workform pattern | Fit / decision | License and source |
|---|---|---|---|---|
| xyflow / React Flow | Node-based editors with pan/zoom, single and multi-selection, keyboard shortcuts, custom node/edge types and supporting canvas controls. | Workflow Studio: typed nodes and edges, explicit connection handles, keyboard-first selection/connection, zoom/pan limits, clear selected-node inspector, and an optional minimap only when the graph warrants it. | **Pattern reference only for now.** The upstream library is React-based while current Workform app Workers are first-party static HTML/JS. Do not add a React runtime just to acquire a canvas. Revisit a narrow dependency or custom SVG/DOM graph implementation only after Workflow/Knowledge qualification and a separate design review. | MIT. [Repository](https://github.com/xyflow/xyflow) · [React Flow feature overview](https://github.com/xyflow/xyflow/tree/main/packages/react) |
| CodeMirror 6 | Extensible DOM editor with language packages, syntax highlighting, line numbers, completion, folding and search/replace. The project page describes screen-reader and keyboard-only use and mobile-native text selection. | Code Lab: preserve ordinary text editing, keyboard/IME correctness, selection, diagnostics with source offsets, and progressive enhancement; syntax presentation must remain separate from the bounded interpreter and must never execute arbitrary JavaScript. | **Future candidate, not installed.** The current implementation does not have a package build/bundle path suitable for shipping CodeMirror safely. The GitHub development repository was archived after moving to the maintainer's Codeberg host; the npm package page currently lists `@codemirror/view` 6.44.2 and MIT. Re-check the canonical source, exact package versions, transitive dependency tree, payload, CSP and mobile/IME tests before any adoption. | MIT. [Current package](https://www.npmjs.com/package/@codemirror/view) · [Project page](https://codemirror.net/) · [Current changelog](https://codemirror.net/docs/changelog/) |
| Radix Primitives | Low-level composable UI primitives with an emphasis on accessibility, customization and developer experience. | Shared Workform system: explicit labels, focus management, keyboard semantics, status announcement, nonmodal popouts, and disclosure patterns; keep behavior and styling separate. | **Pattern reference only.** Radix is React-oriented; do not add React/Radix to static Worker pages. Prefer native `details`, `button`, `input`, `form`, `dialog` only where appropriate and existing nonmodal chat patterns. Test the actual keyboard flow. | MIT. [Repository and license](https://github.com/radix-ui/primitives) |
| TanStack Table | Headless table core and framework adapters for sorting, filtering, grouping, aggregation, selection, virtualization and server-side use. | Workbench, transaction history and execution receipts: semantic table markup, explicit sort state, stable row identity, useful empty/loading/error states, server-side paging when the service exposes it. | **No dependency now.** Native semantic tables fit the current small bounded lists and keep markup/accessibility direct. Revisit only when real row volume, virtualisation or complex server-side filtering justifies a framework adapter. | MIT. [Repository](https://github.com/TanStack/table) · [License](https://github.com/TanStack/table/blob/main/LICENSE) |

## Architecture findings and implementation decisions

### 1. Workflow Studio

Borrow the graph editor's *interaction model*, not its React component tree:

- Give every node a stable ID, explicit type, bounded configuration and visible state.
- Model edges as explicit source/target references; validate missing endpoints and unsupported cycles before save or execution.
- Keep node selection and inspector state observable and keyboard-operable.
- Separate viewport state from persisted workflow data.
- Constrain pan/zoom and make reset-to-fit discoverable.
- Never use graph appearance to claim that a server operation ran; execution status remains server-observed.

The active publication hold on the enhanced Workflow/Knowledge presentation remains in place. These are design/source requirements, not deployment permission.

### 2. Code Lab

Treat the editor and the interpreter as separate subsystems. An editor may supply highlighting, keyboard editing and source ranges; only the existing bounded parser/runtime may determine execution results. No `eval()`, `new Function()`, dynamic script injection or remote source execution is introduced.

CodeMirror 6 is a credible MIT-licensed option, but it is not automatically a good fit for a small static Worker bundle. The upstream GitHub development repository now points to the maintainer's Codeberg host, while npm publishes the packages separately. Pin the exact package set and verify the full dependency graph and generated asset size before considering a Code Lab proposal. Do not treat the old GitHub mirror as the canonical development source.

### 3. Shared accessible controls

The most reusable Radix lesson is to treat behavior, semantics and visual skin as separate concerns. Workform can apply that without adding a React component library:

- Use real labels and native constraints for forms.
- Use a native disclosure for optional advanced controls.
- Keep live-region messages concise and tied to actual state transitions.
- Keep focus visible, restore focus after closing an in-page panel, and respect reduced motion.
- Do not introduce a focus trap or blocking backdrop for Ask Daniel.

### 4. Data-heavy inspectors

Use native semantic tables for bounded lists today. Add sorting, filter state and paging only when each action has a defined data contract and a testable result. Do not add a headless table dependency as a cosmetic upgrade, and do not present pagination controls that merely change labels.

## License and dependency hygiene

- The reviewed repositories/packages are MIT-licensed in the cited sources. MIT requires preservation of its copyright and permission notice when distributing substantial portions of the licensed software.
- No code was copied and no runtime dependency was added during this benchmark, so there are no new third-party notices or package-lock changes associated with it.
- Before any future adoption: verify the actual package tarball's license, exact version, dependency tree, repository origin, release health and security advisories; retain notices; pin versions; run the existing dependency audit; compare bundle size; and add behavior-specific browser tests.
- Avoid copying layouts or brand assets. Extract general interaction principles and implement them in Workform's own visual language.

## Prioritized follow-up backlog

1. **Workflow graph model and interaction contract:** stable node/edge schema, cycle policy, keyboard operations, viewport separation, validation receipts. Keep the current presentation hold.
2. **Interface Lab browser acceptance:** expand the native testbench disclosure, verify the form appears, test valid and invalid values, verify native validation feedback and the live status event.
3. **Code Lab editor evaluation:** compare the current bounded editor with a pinned CodeMirror 6 candidate using keyboard/IME, mobile selection, syntax mapping, CSP, bundle-size and dependency-audit gates. No install until these pass.
4. **Workbench large-result plan:** retain semantic native tables now; define server-side paging and filtering contracts before considering virtualization or TanStack Table.
5. **Cross-app accessible-control audit:** validate keyboard, focus restoration, reduced motion and live-region changes in a real browser across the nine required viewport widths.

## External references reviewed

- [xyflow / React Flow](https://github.com/xyflow/xyflow) — current upstream repository, MIT license and node-editor capabilities.
- [CodeMirror 6 package: @codemirror/view](https://www.npmjs.com/package/@codemirror/view) — package version, package origin and MIT license.
- [CodeMirror project page](https://codemirror.net/) — documented editing, keyboard, screen-reader and mobile behavior.
- [Radix Primitives](https://github.com/radix-ui/primitives) — composable accessibility-focused primitives and MIT license.
- [TanStack Table](https://github.com/TanStack/table) — headless table capabilities and framework adapters.
- [TanStack Table MIT license](https://github.com/TanStack/table/blob/main/LICENSE).

**Status:** research completed; design decisions recorded; no dependency or production change. The browser and release gates remain separate.
