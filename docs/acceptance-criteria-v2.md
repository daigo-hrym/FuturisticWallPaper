# Acceptance Criteria v2

**Status:** Project-owner approved / 2026-07-25

This document extends v1 acceptance from Weather-only Core to Personal Observatory.

## Global

- All approved components and six Living Scene modules are identifiable and reviewable.
- Weather is the primary/default Focus; all six modules retain readable compact state.
- Safe Zones pass coordinate/DOM/SVG/screenshot-mask checks at 1920×1200 and 1920×1080.
- No continuous render loop, repeating visual interval, infinite CSS animation, WebGL, video, external library, or unapproved dependency.
- Hidden/pause/resume paths directly reconcile current semantic state without replay.
- Reduced Motion directly settles within 500 ms.

## Living Scene V2 preview

- Six modules are simultaneously visible with compact readouts at both target resolutions.
- Exactly one module is Focused; Focus changes do not hide, inert, or accessibility-hide other modules.
- Normal Focus delay is 20–40 seconds and Normal micro-motion delay is 5–10 seconds.
- Validation completes a six-module Focus cycle in 48 seconds and requests events every two seconds.
- One finite event runs at a time; module/event history and cooldown prevent noisy repetition.
- Hidden/pause clears Focus, micro-motion, and finite-event timers/classes. Resume schedules future events without replay.
- Reduced Motion suppresses micro-motion while preserving six compact readouts.
- Orbital/Terrain invalid fixtures show unavailable without fabrication.
- Native tooltips are absent.
- Preview and PR disclose `VISUAL PREVIEW — ASSET PENDING`.

## Phase 4

- Hero schedule is `weather → weather → astro`, 10-minute slots from Tokyo midnight.
- Weather city schedule remains independent at 25 minutes.
- Astro shows Tokyo time without seconds, date, one of eight moon phases, approximate illumination, and a short label, no more than four factual values.
- Astro updates on activation and minute boundary only while active; hidden Astro has no visual timer.
- Handoff is finite and no longer than 4.5 seconds.
- Astro failure preserves its shell, shows unavailable without fabricated values, and permits direct Weather recovery.

## Phase 5

- Hero schedule is `weather → astro → weather → system → weather → astro` in 10-minute slots from Tokyo midnight.
- `Hero cadence` defaults to Normal (10-minute slots). The Phase 5 1-minute Validation sequence is superseded by the Phase 6 Validation contract below. Changing cadence reconciles the current Tokyo-time slot directly without replay.
- System shows exactly CPU, memory, and battery integer percentages from a validated fixture profile.
- The inner CPU, middle MEMORY, and outer BATTERY arcs use matching metric colors and render their validated percentages as arc length.
- `SYSTEM SNAPSHOT // SIMULATED` is readable and values are never represented as live telemetry.
- Invalid fixture data preserves the shell, displays unavailable, and shows no fabricated values.
- `nominal`, `focus`, and `reserve` selection is deterministic; query overrides are non-persistent and invalid values fall back to normal resolution.
- System has no timer or continuous animation. Its optional entry treatment is no longer than 2 seconds and is suppressed by Reduced Motion.
- Weather state remains available and visually secondary during System display.
- Weather city rotation, Astro calculation, Hero handoff, lifecycle, and no-replay contracts remain unchanged.
- Weather, Astro, System, three profiles, unavailable state, and Reduced Motion have headless evidence at the required resolutions.

## Phase 6

- Normal is `weather → astro → weather → system → weather → app` in 10-minute slots from Tokyo midnight, retaining a 60-minute cycle and 50% Weather share.
- Validation is `weather → astro → system → app` in 15-second slots from Tokyo midnight, showing each Hero once in a 60-second cycle.
- Cadence changes reconcile directly to the current slot without replay. Query Hero override remains authoritative.
- App shows at most seven fixed nodes and twelve edges, exactly one `FOCUS APP`, and readable `APP FIELD // SIMULATED` and `WORKFLOW LINKS // SIMULATED` disclosures.
- App nodes represent fixture applications. Edges represent simulated workflow relationships and are not presented as running state, process links, traffic, or communication.
- App Snapshot validation rejects duplicate node IDs, missing active references, invalid edge references, self edges, duplicate edges, and count-limit violations without repair.
- `build`, `research`, and `organize` selection is deterministic; query overrides are non-persistent and invalid values fall back to normal resolution.
- Invalid fixture data preserves the App shell, displays unavailable, and fabricates no nodes or edges.
- App has no timer or continuous animation. Its optional entry treatment is no longer than 1.8 seconds and is suppressed by Reduced Motion.
- Weather state remains available and visually secondary during App display.
- Weather city rotation, Weather refresh, Astro calculation, System and App profiles, Signal/Holo cadence, lifecycle, and no-replay contracts remain unchanged.
- Weather, Astro, System, App, three App profiles, unavailable state, Reduced Motion, handoff states, and both approved resolutions have headless evidence.

## Phase 7

- A single registry owns all four Hero panels, field labels, activation render/start hooks, and deactivation stop hooks.
- Normal and Validation schedules remain unchanged, and a valid query Hero override disables Hero boundary switching.
- Before handoff, lower-priority events settle. During handoff, no third panel is visible. After settle, exactly one panel is active/readable, all other panels are `aria-hidden`, inert, pointer-disabled, and free of transition classes.
- Astro owns one minute-boundary visual timer only while active. Weather, System, and App own no Hero-specific visual timer. No non-active Hero periodically redraws.
- Resolving the same Hero, a stale target, initial load, cadence change, Reduced Motion, visibility recovery, or Lively resume directly reconciles current semantic state without replay.
- Lifecycle suspension during handoff clears finite timers and classes. Recovery directly restores current Hero, city, Astro, System, App, field label, and semantic dim state.
- Hero handoff outranks Weather city transition, which outranks Signal/Holo. Near-coincident boundaries do not create overlapping transitions.
- All Normal and Validation transition pairs, query override, cadence change, Reduced Motion, pause/visibility recovery, both resolutions, existing Hero content, timer uniqueness, DOM/SVG counts, package size, and available process-memory samples have evidence.

## Final Acceptance

Record Lively smoke tests, lifecycle tests, network/cache/fallback tests, comparative idle/event CPU/GPU/memory, 60-minute memory observation, 12-hour soak, and resolution screenshots. Unexecuted environment-specific tests are `NOT RUN`, never inferred PASS.

## Phase 9

- Normal schedules remain unchanged: 10-minute Hero slots, 25-minute Weather city rotation, and 5/8/10-minute Holo/Neural/Signal cadence.
- Normal Holo is 0.7-second materialize, 8-second dwell, and 0.9-second dissolve. Validation Holo is 0.5/6.5/0.5 seconds and settles 2.5 seconds before the next slot.
- Neural and Signal finite motion lasts 2.6 and 2.8 seconds respectively, leaves no residual class, and remains suppressed or directly settled under Reduced Motion.
- Weather geometry is unchanged. Astro/System/App parity and semantic label readability improve inside their existing envelopes.
- Support Rail structure remains unchanged and visually secondary to the active Hero; existing overlays attenuate the right-side background without modifying PNG assets.
- DOM, SVG, and timer inventories do not increase. Safe Zones, Hero schedules, Weather/provider/cache contracts, fixtures, and data contracts remain unchanged.
- Headless evidence covers all four Heroes and support-event contexts at 1920×1200 and 1920×1080. Installed-Lively lifecycle and CPU/GPU/memory checks remain required for Acceptance.
- App handoff entry never replaces a node group's SVG placement transform; all three fixture profiles enter without an isolated origin node.
- Astro's existing shadow path distinguishes all eight phases: New is dark, Full has no terminator, quarters show half illumination, and waxing/waning illuminate opposite sides.
- Only the finite Neural light pass receives the refined 92%/2.4 visibility; route base state and 2.6-second duration remain unchanged.
- Outgoing readouts settle before incoming readouts become readable during the existing four-second handoff, with no new timer or panel-state change.
- Static settled views provide a low-alpha observation frame behind each Hero plus structural context in the Hero/right-side field without weakening the Desktop Icon or Taskbar calm zones.
- Rail modules read as a coherent observation rack through existing-element plate, separator, index, and marker styling while remaining visually subordinate to the active Hero.
- Header/footer calibration ticks and decorative pseudo-data remain low priority, do not imply telemetry or alerts, and do not compete with Holo Message readability.
- The Visual Density Pass adds no DOM/SVG elements, timers, animation, data, source, property, or contract, and preserves both approved responsive layouts.

## Scene Recomposition

- The scene has recognizable foreground, midground, and background depth without Canvas, WebGL, video, or continuous animation.
- World Observation is visually primary; Digital Operations is secondary on a receding right plane; Information Flow reads as a lower foreground projection.
- Exactly one Hero is readable. Non-active panels may be visible only as low-contrast ambient instruments and remain `aria-hidden`, inert, pointer-disabled, and timer-free.
- Weather remains primary/default. Existing Hero and Validation schedules, Weather city rotation, support cadence, providers, fixtures, cache, lifecycle, Reduced Motion, and no-replay remain unchanged.
- Desktop Icon and Taskbar Safe Zone coordinates remain unchanged at 1920x1200 and 1920x1080.
- Both target resolutions initialize without overlap that obscures the active Hero or places important information in a Safe Zone.
- The package root and runtime-only content satisfy the existing Lively ZIP contract.

## Phase 8.5

- System and App prototype writers run without elevation, network, external modules, packages, or product-runtime integration.
- System metrics preserve available/unavailable and reject non-integer or out-of-range values without fabrication.
- App output contains only allowlisted canonical nodes, no more than seven nodes/twelve edges, no titles/commands/files/paths/full process list, and never guesses focus.
- Atomic replacement validates temporary JSON and retains the previous valid output on collection, validation, or write failure.
- Ten System, App, and collect-all runs record duration, root PowerShell Working Set, output size, and exit counts as environment-specific evidence.
- Missing battery/apps/focus, missing directory, write failure, invalid percentage, corrupt JSON, contract failure, and valid-file retention have evidence.
- Raw local output remains ignored and is absent from commits and the non-Lively review ZIP.
- The project-owner decision retains fixture-based System and App data for MVP; no provider runtime connection, Scheduled Task requirement, or Local Provider Integration Phase is introduced before Freeze.
- PoC scripts, schemas, performance evidence, and failure-path evidence remain preserved for post-MVP evaluation without altering Wallpaper Core.

## Phase 8

- Neural Stream provides exactly three fixed synthetic route definitions within a shared maximum of sixteen nodes and twenty edges.
- Active Hero deterministically selects Observation, System, or Workflow route. One light pass lasts no more than two seconds and leaves no animation class or timer.
- Holo candidates cover Weather, Astro, System, App, and Weather source state; every rendered message is at most 52 characters.
- One in-memory recent-four history avoids repetition without localStorage.
- Normal Neural cadence is 11 minutes; Signal remains 12 minutes and Holo remains 7 minutes.
- Validation retains four 15-second Hero slots and runs at most one support event after five seconds: Holo for Weather/System and Neural for Astro/App.
- Arbitration permits one finite scene event, applies the approved priority, drops conflicts without replay, and clears classes/timers on handoff, hidden, or pause.
- Reduced Motion suppresses Neural motion and shows bounded Holo without animation.
- Three routes, four Hero contexts, dedupe, Validation cycle, conflicts, lifecycle recovery, both resolutions, timer inventory, and four-Hero regression have evidence.
