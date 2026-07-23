# Wave 1 Integration and Codex Handoff v1

**Status:** Work-approved publishing and review instruction / 2026-07-23  
**Repository:** `daigo-hrym/FuturisticWallPaper`  
**Work role:** Author, Integrator, Approver  
**Codex role:** Git Publisher and Technical Feasibility Reviewer

## 1. Integration outcome

Work has integrated the Wave 1 specialist outputs. The approved baseline remains a low-resource, mostly static Lively Wallpaper scene: one SVG/CSS 2D/2.5D Weather Globe is the sole Hero; system status is textual; production background artwork remains a later independent asset; and no real system metrics, live weather provider, WebGL, or 3D engine is in scope.

### Integrated decisions

| ID | Decision |
| --- | --- |
| W1-D01 | MVP default city order is **Tokyo → London → New York** (`tokyo-jp`, `london-gb`, `new-york-us`). |
| W1-D02 | Hero presents one current Celsius value, not high/low forecasts. |
| W1-D03 | MVP Top Status Band shows only the local clock in `Asia/Tokyo`; city-local clocks are deferred. |
| W1-D04 | Normal loaded status is `WEATHER SNAPSHOT LOADED`; a sample fixture does not claim a live provider. |
| W1-D05 | City rotation is every 25 minutes, derived from a local-day 00:00 epoch. Recovery renders the current final city directly and never replays missed events. |
| W1-D06 | MVP has no time-of-day scene variants or special night cadence. |
| W1-D07 | Proposed numeric performance thresholds are not frozen until target-PC / Lively measurement validates them. |

## 2. Approved files for Git publication

Codex must publish exactly these Work-approved documents.

| Source / target path | Purpose |
| --- | --- |
| `docs/concept-document-v1.md` | Approved project concept and MVP scope |
| `docs/screen-layout-v1.md` | Approved spatial, safe-zone, responsive, and layer rules |
| `docs/work-codex-governance-v1.md` | Work/Subagent/Codex/GitHub operating model |
| `docs/component-catalog-v1.md` | Component contracts and acceptance criteria |
| `docs/motion-scene-performance-v1.md` | Motion language, scene rotation, and performance rules |
| `docs/architecture-data-contracts-v1.md` | Layer boundaries, lifecycle contract, normalized snapshot/settings schemas |
| `docs/wave1-codex-handoff.md` | This approved publishing/review instruction |

## 3. Git publication request

| Field | Instruction |
| --- | --- |
| Base branch | `main` |
| Target branch | Create `design/v1` from the current `main` head. |
| Commit message | `docs: publish approved v1 design baseline` |
| Required new file | Create `docs/index.md` that links the approved files in the reading order below. |
| Content-change permission | **None.** Do not rewrite, condense, reinterpret, or otherwise change approved document text. |
| Formatting-only permission | Correct broken relative Markdown links or path references only when necessary; preserve meaning. `docs/index.md` is a new navigation file and may contain only title, reading order, short one-line descriptions, and this document’s status. |
| Stop conditions | Stop and report if `main` is not the expected base, `design/v1` already has divergent content, any required document is missing, a path collision occurs, or a substantive contradiction is found. Do not self-resolve a contradiction. |

### Required `docs/index.md` reading order

1. `concept-document-v1.md`
2. `screen-layout-v1.md`
3. `component-catalog-v1.md`
4. `motion-scene-performance-v1.md`
5. `architecture-data-contracts-v1.md`
6. `work-codex-governance-v1.md`
7. `wave1-codex-handoff.md`

### Codex Git publishing prompt

```text
You are the Git Publisher for daigo-hrym/FuturisticWallPaper.

Publish the Work-approved design baseline exactly as provided. This is a documentation-publishing task, not an implementation or design task.

1. Inspect the repository and confirm that main is the expected base.
2. Create branch design/v1 from current main.
3. Add the seven approved documents at the exact paths listed in docs/wave1-codex-handoff.md.
4. Create docs/index.md with only the required reading order and one-line descriptions.
5. Validate Markdown links, duplicate paths, and JSON code-block syntax where practical.
6. Commit with exactly: docs: publish approved v1 design baseline
7. Push design/v1.

Do not alter the semantic content of any approved document. You may correct only a broken relative Markdown link or path reference necessary for navigation. If a document is missing, an existing branch diverges, an instruction conflicts, or a substantive technical issue is found, stop without substituting your own decision and report it.
```

## 4. Technical Feasibility Review request

This review begins only after `design/v1` has been published. It is not permission to implement, change design documents, or add an application scaffold.

| Field | Instruction |
| --- | --- |
| Review branch | Create `review/codex-feasibility-v1` from `design/v1`. |
| Review artifact | `docs/reviews/codex-feasibility-v1.md` |
| Review PR | Open a PR from `review/codex-feasibility-v1` to `design/v1`. |
| Review categories | `BLOCKER`, `CONSTRAINT`, `VALIDATION NEEDED`, `OPEN QUESTION`, `NO ISSUE`. |
| Review rule | Report findings; do not modify approved documents or silently select an alternative design. |

### Required review topics

- Lively Wallpaper execution and lifecycle behavior for HTML/CSS/JavaScript wallpapers.
- Reliability of local packaged JSON/sample-data loading in the selected Lively mode.
- Available page-level signals for visibility, pause, full-screen, battery, and resume; safe fallback when signals are absent.
- Feasibility of the SVG/CSS 2D/2.5D Globe, finite event animation, and zero persistent rendering loop.
- Whether performance measurement can substantiate the proposed CPU/GPU/memory targets on the target PC.
- Validity of the proposed recovery model, including no missed-event replay.
- Future seam to a Windows Host and MSIX without prematurely selecting host technology.
- Testability of every MVP acceptance criterion at 1920×1200 and 1920×1080.

### Explicit questions for Codex

1. Which Lively lifecycle signals can the wallpaper page reliably observe, and what conservative Core behavior is appropriate when none are available?
2. Which asset/data-loading mechanism works reliably for packaged sample JSON without creating a future provider dependency in the renderer?
3. Can Lively or the embedded web runtime apply a reduced-motion preference directly, or must MVP use a validated manual/property setting?
4. Which Windows/Lively measurement method can attribute resting CPU/GPU/memory use well enough to validate the proposed performance targets?
5. Are any current acceptance criteria untestable as written? If so, identify the exact criterion and propose a testable wording—without editing it.

### Codex feasibility-review prompt

```text
You are the Technical Feasibility Reviewer for daigo-hrym/FuturisticWallPaper.

Read every document listed by docs/index.md on design/v1 before making findings. Do not implement the wallpaper and do not change any approved design document.

Create review/codex-feasibility-v1 from design/v1. Write docs/reviews/codex-feasibility-v1.md and open a PR back to design/v1.

Assess Lively Wallpaper lifecycle and local-asset behavior; HTML/CSS/JavaScript/SVG feasibility; no-continuous-rendering performance constraints; visibility/sleep recovery; testability; and the future Windows Host/MSIX seam. For each finding, use one category: BLOCKER, CONSTRAINT, VALIDATION NEEDED, OPEN QUESTION, or NO ISSUE. Cite the affected document and heading, explain the evidence/risk, and propose a non-binding resolution. Do not rewrite Concept, Screen Layout, MVP scope, component composition, Motion Language, Data Contracts, performance targets, or Host/MSIX direction.

If there are no blockers, say so explicitly and list the minimum validation spike needed before Phase 1 implementation.
```

## 5. Design items Codex must not change

- Concept, visual hierarchy, and the Weather Globe as the sole MVP Hero.
- Desktop Icon Safe Zone, Taskbar Safe Zone, Hero Observation Zone, Support Rail, bands, and Z-layer contract.
- MVP exclusion of real CPU/memory/battery/storage/network/app metrics.
- SVG/CSS 2D/2.5D Globe constraint; no WebGL/3D engine.
- Low-frequency finite-motion model; no always-on redraw or `requestAnimationFrame` heartbeat.
- MVP city set, 25-minute round-robin rotation, single Celsius-value display, and local-clock choice.
- Data-provider separation and sample-snapshot-first model.
- Lively-first / future Windows Host and MSIX direction.

## 6. Remaining Work-owned open items

| Item | Owner / stage |
| --- | --- |
| Production background asset selection or authoring against the negative-space contract | Work visual-design phase; required before visual MVP acceptance |
| Whether future Weather Globe shows high/low values | Work future-scope decision |
| Precise color, type, opacity, glow, and SVG asset rules | Visual Design Principles v1 |
| Lively lifecycle, local-data loading, reduced-motion input, and measurement tooling | Codex feasibility-review output; Work decides adoption |
| Numeric performance thresholds | Work after Codex validation on the target PC |

## 7. Design Freeze gate

Design Freeze is not yet authorized. It requires: approved visual-design principles and background brief, Codex feasibility review evaluated by Work, resolution of material technical questions, and confirmed performance acceptance thresholds. Only then may `design/v1` merge to `main` and establish the `design-v1.0` baseline.
