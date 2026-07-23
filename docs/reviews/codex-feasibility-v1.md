# Codex Technical Feasibility Review v1

**Project:** Living Holographic Observatory

**Review baseline:** `design/v1` at `910f9edc8def5ab5038b4bc40c05cc37d588b409`

**Review date:** 2026-07-23

**Reviewer:** Codex Technical Feasibility Reviewer

**Status:** Review for Work decision; not a design approval or Design Freeze

## Review Scope

This review evaluates the Work-approved Wave 1 design for:

- execution as an HTML/CSS/JavaScript/SVG web wallpaper in Lively Wallpaper;
- packaged local sample-data loading;
- page-visible and host-owned lifecycle behavior;
- reduced-motion input;
- finite SVG/CSS animation and low-frequency scheduling;
- CPU, GPU, memory, recovery, and responsive-layout testability; and
- preservation of the future Windows Host/MSIX seam.

It does not authorize implementation and does not change any approved design.

## Reviewed Documents

The following documents were read in the order defined by `docs/index.md`:

1. `docs/concept-document-v1.md`
2. `docs/screen-layout-v1.md`
3. `docs/component-catalog-v1.md`
4. `docs/motion-scene-performance-v1.md`
5. `docs/architecture-data-contracts-v1.md`
6. `docs/work-codex-governance-v1.md`
7. `docs/wave1-codex-handoff.md`

## Evidence Basis

- [Lively Web Player](https://github.com/rocksdanister/lively/wiki/Web-Player) documents webpage wallpaper support and the WebView2 and CEF players.
- [Lively Performance](https://github.com/rocksdanister/lively/wiki/Performance) documents host-side pause behavior for fullscreen applications, application focus, and battery operation.
- [Lively Web Interaction](https://github.com/rocksdanister/lively/wiki/Web-Guide-IV-%3A-Interaction) documents persistent `LivelyProperties.json` settings and `livelyPropertyListener`.
- [Lively Wallpaper File](https://github.com/rocksdanister/lively/wiki/Lively-Wallpaper-File) documents import/export of wallpaper packages.
- [MDN: `visibilitychange`](https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilitychange_event) defines the page-observable visibility event and recommends stopping unwanted background work when hidden.
- [MDN: `prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion) documents the OS-derived reduced-motion media feature, including Windows settings.
- [MDN: Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) documents Fetch origin/CORS behavior.
- [Microsoft: Performance Monitor process analysis](https://learn.microsoft.com/en-us/troubleshoot/windows-server/performance/troubleshoot-performance-problems-in-windows) documents process CPU and working-set counters.
- [Microsoft: User-mode memory leak analysis](https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/using-performance-monitor-to-find-a-user-mode-memory-leak) documents per-process Private Bytes measurement.
- [Microsoft: CPU Analysis with WPT](https://learn.microsoft.com/en-us/windows-hardware/test/wpt/cpu-analysis) documents process/thread CPU analysis.
- [Microsoft: GPUView](https://learn.microsoft.com/en-us/windows-hardware/drivers/display/using-gpuview) documents ETW-based GPU/CPU activity analysis.

## Overall Feasibility Assessment

**Feasible with constraints and mandatory validation; no current BLOCKER identified.**

The approved architecture is compatible with a Lively webpage wallpaper. A static background, bounded DOM/SVG, finite CSS/WAAPI events, coarse semantic timers, and no persistent `requestAnimationFrame` loop are technically ordinary for WebView2/Chromium-class engines. The snapshot/provider separation also gives a credible path to a later Windows Host without selecting a host technology now.

The main uncertainty is not the visual implementation. It is the exact integration behavior of the selected Lively player and target PC: packaged JSON access, page-observable pause/resume signals, OS reduced-motion propagation, process attribution, and measurable visual acceptance. These require bounded validation spikes before Phase 1 implementation or Design Freeze.

## Findings Summary

| ID | Category | Severity | Summary | Owner |
| --- | --- | --- | --- | --- |
| CF-01 | `NO ISSUE` | Low | HTML/CSS/JavaScript/SVG implementation is supported and aligned with Lively web players. | Codex |
| CF-02 | `VALIDATION NEEDED` | High | Host pause policy exists, but page-level pause/fullscreen/battery notification is not documented as a reliable contract. | Codex |
| CF-03 | `VALIDATION NEEDED` | Medium | Relative `fetch()` of packaged JSON must be tested in the selected player/package path. | Codex |
| CF-04 | `OPEN QUESTION` | Medium | Reduced Motion needs an approved input precedence and a verified runtime path. | Work |
| CF-05 | `NO ISSUE` | Low | Finite SVG/CSS motion and a single coarse scheduler are feasible without a persistent render loop. | Codex |
| CF-06 | `VALIDATION NEEDED` | High | CPU/GPU/memory targets need a PID/process-tree-aware Windows measurement protocol. | Codex |
| CF-07 | `OPEN QUESTION` | High | Several visual and performance acceptance phrases lack objective pass/fail methods. | Work |
| CF-08 | `VALIDATION NEEDED` | Medium | Both approved resolutions require screenshot/geometry tests under actual Windows scaling and taskbar conditions. | Codex |
| CF-09 | `NO ISSUE` | Low | The normalized contracts preserve a viable future Windows Host/MSIX seam. | Work |

Counts: `BLOCKER` 0; `Critical` 0; `High` 3.

## Detailed Findings

### CF-01 — Lively web execution model

- **Category:** `NO ISSUE`
- **Severity:** Low
- **Affected design:** `concept-document-v1.md` §8 “Personal-use scope”; `architecture-data-contracts-v1.md` §1.1 “Architectural goals” and §2.4 “Host”
- **Technical basis:** Lively officially supports webpage wallpapers and currently documents WebView2 and CEF web players. HTML, CSS, JavaScript, SVG, media queries, DOM events, finite CSS animations, and ordinary browser timers fit that execution model.
- **Impact:** No platform-level redesign is indicated for the approved Lively-first MVP.
- **Recommended action:** Select and record the target Lively version and primary web player for validation. Treat WebView2 as the initial candidate unless Work has a reason to require CEF parity.
- **Owner:** Codex
- **Design change required:** No.

### CF-02 — Lifecycle signals and conservative recovery

- **Category:** `VALIDATION NEEDED`
- **Severity:** High
- **Affected design:** `motion-scene-performance-v1.md` §2.4 “Visibility, pause, and deterministic recovery”; `architecture-data-contracts-v1.md` §3 “Runtime states and lifecycle contract”
- **Technical basis:** Lively documents host-side pause behavior for fullscreen applications, application focus, and battery operation. The reviewed official web-wallpaper documentation does not define a corresponding page callback that identifies `paused-by-host`, fullscreen, or battery reason. Browser `visibilitychange` is standard, but whether Lively changes document visibility when it pauses a wallpaper must be verified in both the selected player and relevant playback settings.
- **Impact:** Core cannot claim direct knowledge of fullscreen or battery state. A frozen renderer may resume with expired timers, and `visibilitychange` alone may be absent.
- **Recommended action:** Validate `document.visibilityState`, `visibilitychange`, timer behavior, CSS animation state, and any Lively callback while triggering Grid/fullscreen, “other application focused,” battery pause, manual pause, display sleep, and system sleep/resume. Core fallback must be event-reason agnostic: on startup, any observed visibility return, and every delayed timer callback, compare wall-clock `now` with semantic deadlines, cancel transient presentation, derive the current 25-minute slot directly, render one settled state, and schedule only a future deadline. Never infer battery/fullscreen state or replay elapsed events.
- **Owner:** Codex
- **Design change required:** No for the conservative recovery model. Work action is required only if product wording promises page-observable pause reasons.

### CF-03 — Packaged local JSON loading

- **Category:** `VALIDATION NEEDED`
- **Severity:** Medium
- **Affected design:** `architecture-data-contracts-v1.md` §2.2 “Application Core”, §4.1 “Data ownership”, §6.1 “Initialization”, and OQ-ARC-05
- **Technical basis:** Lively packages and hosts webpage wallpaper files, but its reviewed documentation does not guarantee the origin assigned to local content or the behavior of `fetch("./weather.snapshot.v1.json")`. Fetch is origin/CORS-sensitive, and WebView2 and CEF may differ in local-file handling or configured schemes.
- **Impact:** Assuming relative Fetch without validation could leave the MVP without its fixture even though the file is packaged.
- **Recommended action:** Run a loader matrix in an exported/imported Lively package using the selected player: (A) relative Fetch of JSON, (B) same-package JavaScript/ES module exporting the exact canonical fixture, and (C) fixture injected into `BundledFixtureProvider` at build/package time. Require schema validation and the designed in-memory fallback in every case. Prefer relative JSON only if the packaged test passes consistently; otherwise choose module/injected data while retaining `SnapshotSource` and the canonical JSON-shaped contract.
- **Owner:** Codex
- **Design change required:** No. Work should approve the packaging mechanism if it changes the artifact form from a standalone JSON file.

### CF-04 — Reduced Motion input and precedence

- **Category:** `OPEN QUESTION`
- **Severity:** Medium
- **Affected design:** `motion-scene-performance-v1.md` §2.5 “Reduced Motion”; `architecture-data-contracts-v1.md` §3.1 “Presentation state” and §4.5 “Settings contract”
- **Technical basis:** Chromium-class browsers support `prefers-reduced-motion`, and Windows exposes an Animation Effects accessibility setting. Propagation into the selected Lively player still needs a target-runtime check. Lively also officially supports a persistent checkbox property delivered through `livelyPropertyListener`.
- **Impact:** Core behavior is specified, but the authoritative input and override semantics are not frozen.
- **Recommended action:** Work should choose one policy: recommended policy is OS media query as the default plus a Lively property with `host-default` / `full` / `reduced`, where explicit `reduced` always suppresses motion and `host-default` follows the OS signal. Validate live media-query changes and property initialization/change behavior. If OS propagation fails, ship the Lively property as the dependable MVP control.
- **Owner:** Work
- **Design change required:** Yes, a settings/input precedence decision must be recorded; no visual design change is required.

### CF-05 — SVG/CSS Globe, finite events, and scheduler

- **Category:** `NO ISSUE`
- **Severity:** Low
- **Affected design:** `screen-layout-v1.md` §4.2 “Weather Globe technology and visual construction”; `component-catalog-v1.md` C01, C09, C10; `motion-scene-performance-v1.md` §1 and §3.2
- **Technical basis:** A retained SVG tree with masks, gradients, path groups, opacity/transform animation, finite CSS/WAAPI sequences, and event/timer-driven state changes does not require WebGL, a 3D engine, canvas, video, or a persistent JavaScript frame loop.
- **Impact:** The core visual direction is feasible. Actual cost depends on SVG path count, affected pixel area, filters, layer promotion, and background size.
- **Recommended action:** Keep one stable SVG tree, precompute city transforms, animate bounded groups, avoid large animated blur/backdrop-filter regions, explicitly cancel/finish animations, and confirm zero recurring frame production after settlement in DevTools and Windows traces.
- **Owner:** Codex
- **Design change required:** No.

### CF-06 — CPU, GPU, and memory attribution

- **Category:** `VALIDATION NEEDED`
- **Severity:** High
- **Affected design:** `motion-scene-performance-v1.md` §3.3 “Measurable acceptance targets” and §3.4 “Test method”
- **Technical basis:** Lively correctly warns that Task Manager percentages can be misleading. WebView2/CEF may use a process tree, so one visible process row may not equal the wallpaper’s complete cost. Windows Performance Monitor can sample per-process CPU, Working Set, and Private Bytes; WPR/WPA can analyze process/thread CPU; GPUView/WPA can inspect ETW graphics activity. A blank Lively HTML wallpaper provides the required host/player baseline.
- **Impact:** The proposed CPU percentiles, memory-growth limit, and “no sustained GPU activity” cannot be accepted from Task Manager screenshots alone. Incorrect PID attribution could either hide cost or charge unrelated Lively/player work to this wallpaper.
- **Recommended action:** Record Lively version, player, Windows build, hardware, power mode, display configuration, refresh rate, and pause policy. Identify the wallpaper/player process tree by PID. Capture a blank static wallpaper baseline and the LHO prototype under identical conditions. Use 1-second PerfMon samples for `Process(*)\\% Processor Time`, Working Set, and Private Bytes; normalize CPU interpretation to logical processors and report both absolute and baseline delta. Use DevTools trace plus WPR/WPA or GPUView for recurring frame/GPU queue evidence. Preserve a 60-minute memory run and 12-hour functional soak as separate tests.
- **Owner:** Codex
- **Design change required:** No. Work must approve numerical gates only after target-PC evidence.

### CF-07 — Acceptance criteria requiring operational definitions

- **Category:** `OPEN QUESTION`
- **Severity:** High
- **Affected design:** `concept-document-v1.md` §11 “Success conditions”; `screen-layout-v1.md` §9 “Contrast and information-density rules” and §13 “Layout review”; `component-catalog-v1.md` C01, C03, C05, C07, C08 acceptance criteria; `motion-scene-performance-v1.md` §3.3
- **Technical basis:** The following phrases do not currently identify a measurement method, threshold, observer protocol, or reference image: “within a few seconds,” “reads as a globe,” “finished-looking,” “below 35% of the hero’s brightness or visual mass,” “imperceptible at normal desktop distance,” “no sustained high GPU engine activity,” “brief spike,” and “no system-impacting sustained usage.”
- **Impact:** These criteria can guide design review but cannot independently produce repeatable pass/fail evidence or support Design Freeze.
- **Recommended action:** Work should approve operational wording without editing the baseline in this review. Suggested testable formulations:
  - identity: at least 4 of 5 observers name the active city correctly within 3 seconds from a static capture at the target viewing distance;
  - globe recognition: at least 4 of 5 observers classify the Hero as a globe/world observation object without prompting;
  - protected zones: automated bounding-box/pixel-mask comparison confirms no functional text or transient effect intersects the approved coordinate masks;
  - relative brightness: define a screenshot luminance sampling method and numeric rail/Hero ratio, or explicitly classify the 35% rule as Work visual-review judgment;
  - GPU: no periodic GPU/render-event pattern after settlement and an approved baseline-delta threshold from the target-PC spike;
  - transition peak: define the sampling interval, process tree, peak statistic, and return-to-baseline tolerance.
- **Owner:** Work
- **Design change required:** Yes, acceptance-plan clarification is required before these statements become frozen pass/fail gates. The approved visual design itself need not change.

### CF-08 — Responsive and safe-zone testability

- **Category:** `VALIDATION NEEDED`
- **Severity:** Medium
- **Affected design:** `screen-layout-v1.md` §2, §3, §10, and §11; `motion-scene-performance-v1.md` P-06
- **Technical basis:** CSS viewport dimensions, Windows display scaling, taskbar size/auto-hide, Lively multi-monitor layout mode, and screenshot capture can affect the relation between physical output pixels and CSS pixels. Static checks alone do not prove that transient transforms, glow, clipping, or responsive reflow remain inside the protected masks.
- **Impact:** The two nominal resolutions are testable, but only after the test environment and coordinate mapping are fixed.
- **Recommended action:** At minimum, capture before/during/after states for every event at 1920×1200 and 1920×1080, 100% scaling, bottom non-auto-hidden taskbar, single-screen mode, and the selected Lively player. Overlay approved safe-zone masks and assert DOM/SVG bounds for all functional elements and Z40 effects. Work should state whether additional DPI, taskbar, or multi-monitor configurations are release requirements or compatibility observations.
- **Owner:** Codex
- **Design change required:** No for the two approved targets. Work scope clarification is needed for configurations beyond them.

### CF-09 — Future Windows Host/MSIX seam

- **Category:** `NO ISSUE`
- **Severity:** Low
- **Affected design:** `architecture-data-contracts-v1.md` §1, §2, §6.3, and §8
- **Technical basis:** `WeatherSnapshot`, `WallpaperSettings`, `HostPresentationState`, `SnapshotSource`, and `SettingsSource` separate rendering from acquisition, persistence, credentials, and host lifecycle. This is sufficient to defer selection of a Windows web surface and MSIX architecture.
- **Impact:** The MVP can remain Lively-only without foreclosing a future host.
- **Recommended action:** Keep browser globals and Lively callbacks behind the lifecycle/settings adapters. Do not add live provider calls, credentials, filesystem writes, or Windows APIs to visual components. Before the future phase, run a separate host-surface/MSIX spike and decide cache, bridge, process, packaging, and lifecycle policy.
- **Owner:** Work
- **Design change required:** No.

## Required Validation Spikes

### VS-01 — Lively execution and packaged fixture

- Use the target Lively release and selected WebView2/CEF player.
- Import an exported package, not only a source-folder preview.
- Confirm HTML/CSS/JS/SVG, relative assets, all four canonical JSON blocks, `Intl` with `Asia/Tokyo`, and the CF-03 loader matrix.
- Pass: cold launch and ten relaunches render the validated three-city fixture offline with no console error.

### VS-02 — Lifecycle and recovery matrix

- Observe page events, visibility state, timer delay, and animation state for manual pause, Grid/fullscreen pause, other-application pause, battery pause, display sleep, and system sleep.
- Interrupt a city event and resume after 5, 30, and 90 minutes.
- Pass: one correct current settled state appears within the proposed one-second recovery target; zero missed-event replay occurs even when no page-level pause reason is available.

### VS-03 — Reduced Motion

- Test Windows Animation Effects with `matchMedia("(prefers-reduced-motion: reduce)")`.
- Test a Lively property initialized at launch and changed while running.
- Pass: the approved precedence produces direct semantic updates with no prohibited token sequence.

### VS-04 — Resting performance and attribution

- Compare blank static Lively HTML and a representative bounded-SVG prototype on the same target PC.
- Collect PerfMon plus DevTools/WPR/WPA/GPU evidence with PID/process-tree mapping.
- Pass: evidence is sufficient for Work to approve or revise CPU, GPU, and memory gates; no persistent frame-production pattern exists at rest.

### VS-05 — Responsive geometry and visual acceptance

- Capture all settled/fallback/reduced states and every event at both approved resolutions.
- Apply safe-zone masks and the observer/rubric decisions from CF-07.
- Pass: no protected-zone intersection, no layout overflow, and repeatable evidence for every frozen acceptance criterion.

## Testability Assessment

| Area | Current status | Required evidence |
| --- | --- | --- |
| Offline canonical snapshot and schema fallback | Testable after loader selection | Valid, invalid, missing, stale, and sample fixtures |
| 25-minute deterministic city state | Testable | Injected clock at slot boundaries, midnight, sleep gaps, and invalid-city cases |
| No replay after recovery | Testable with target Lively | Event log plus final-state assertions across VS-02 |
| No persistent render loop | Testable | Source/static check, DevTools trace, WPR/WPA/GPU trace |
| Reduced Motion semantics | Testable after input policy | Media/property matrix and event log |
| 1920×1200 and 1920×1080 safe zones | Testable after environment fixation | DOM bounds, screenshot masks, before/during/after captures |
| CPU and memory proposals | Testable on target PC | PID-aware PerfMon and baseline-delta protocol |
| GPU proposal | Partially specified | DevTools plus ETW trace and a Work-approved quantitative/baseline rule |
| Subjective hierarchy/recognition criteria | Not repeatably testable as written | Work-approved observer protocol or explicit visual-review gate |
| Future Windows Host/MSIX | Not an MVP acceptance test | Separate future feasibility spike after product decision |

## Open Questions for Work

1. Is WebView2 the only required MVP web player, or must CEF also pass?
2. Should the packaged fixture remain a standalone JSON file if relative Fetch passes, or may packaging inject/export the same canonical data through a JavaScript module?
3. Should Reduced Motion use the recommended `host-default`/`full`/`reduced` precedence, and may explicit `full` override an OS-level reduce preference?
4. Which of the subjective statements in CF-07 become observer-tested gates, which receive numeric image-analysis definitions, and which remain Work visual-review judgments?
5. Are 100% scaling, a bottom non-auto-hidden taskbar, and single-screen Lively mode the complete MVP acceptance environment, or are additional configurations required?
6. After VS-04, which measured CPU/GPU/memory values will Work freeze as release thresholds?

## Recommended Next Step

Work should review CF-04 and CF-07 first, record the input-precedence and acceptance-method decisions, and authorize the five bounded validation spikes. If the spikes pass, Work can resolve the remaining lifecycle/loader/measurement questions and determine whether the Design Freeze prerequisites are satisfied.

There are no current BLOCKER findings. Phase 1 implementation should not begin until Work evaluates this review and the minimum platform spikes VS-01 through VS-04 have produced target-environment evidence. VS-05 is additionally required before visual MVP acceptance.

## Non-Changes Confirmed

- No approved design document was edited.
- Weather Globe remains the sole MVP Hero.
- Real CPU, memory, battery, storage, network, process, and app metrics remain excluded from MVP.
- The Globe remains SVG/CSS 2D/2.5D; no WebGL or 3D engine is proposed.
- No persistent render loop, video wallpaper, or continuous `requestAnimationFrame` heartbeat is proposed.
- Desktop Icon Safe Zone, Taskbar Safe Zone, Hero Observation Zone, Support Rail, bands, and Z-layer rules are unchanged.
- Tokyo → London → New York, the 25-minute local-day cadence, one Celsius value, and the `Asia/Tokyo` clock are unchanged.
- Lively remains the MVP host; the future Windows Host/MSIX direction remains undecided and unobstructed.
- No product code, package metadata, dependency, build configuration, Lively package, Design Freeze, merge, or implementation scaffold was created.
