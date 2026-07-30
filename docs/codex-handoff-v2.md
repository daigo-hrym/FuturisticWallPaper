# Codex Handoff v2

**Status:** Project-owner approved / 2026-07-25

This handoff supersedes the active-governance and implementation-order portions of `wave1-codex-handoff.md` and `work-codex-governance-v1.md`. Those files remain historical.

## Operating model

The project owner decides. Chat structures discussion and reviews. Codex formalizes approved decisions, implements, validates, packages, and publishes Draft PRs. GitHub is the source of truth.

Codex may organize approved text, maintain links, and record v1/v2 supersession without further approval. It must stop and ask the project owner when an unapproved material scope, design, Safe Zone, Data Contract, provider, cache, dependency, or architectural decision is required.

## Current execution order

Implement Extended Phases 4–8, conduct Provider feasibility, perform one Integration Finish, complete Acceptance, then request owner approval for MVP Baseline Freeze. Do not Ready, Approve, Merge, or Freeze autonomously.

Repository-wide implementation rules are in `/AGENTS.md`.

## Living Scene V2 boundary

The project owner explicitly superseded the former single-readable-Hero/static-first schedule. Implement six persistent compact modules, one Focus state, a seeded bounded micro-motion orchestrator, Orbital/Terrain fixture seams, and the production-art asset gate. Preserve Safe Zones, providers, cache, Weather rotation, Astro calculation, existing fixture truthfulness, lifecycle, and no-replay.

Do not treat fallback Globe, Moon, Orbital, or Terrain shells as final art. Package and PR must state `VISUAL PREVIEW — ASSET PENDING`. Do not add continuous animation, render loops, Canvas/WebGL/video, dependencies, or unapproved data.

The architecture preview is implemented on `feature/living-scene-v2-full-observatory`. Preserve the two authoritative schedulers (Focus and micro-motion), one-event arbitration, readable compact state, seeded test overrides, and separate Orbital/Terrain fixture boundaries. The next visual action is owner asset handoff, not replacement with improvised final SVG art.

## Phase 5 implementation boundary

Implement only the fixture System Pulse, three-Hero resolver, semantic field state, test-only query override, validation evidence, and package. Phase 5 introduced the `Hero cadence` Lively property; its former 1-minute Validation behavior is superseded by the Phase 6 boundary below. Do not add real system telemetry, App Constellation, Neural Stream, full Carousel, provider processes, other Lively properties, or new dependencies. Preserve the Weather, Astro, Safe Zone, provider/cache, lifecycle, and finite-motion contracts.

## Phase 6 implementation boundary

Implement only the fixture App Constellation, four-Hero resolver, App semantic field state, test-only App query override, validation evidence, and package. App nodes and edges must be visibly simulated workflow data and must not imply real running applications, processes, traffic, or communication.

Do not add real application discovery, provider processes, Neural Stream, Holo Message expansion, full Carousel polish, new Lively properties, or dependencies. Preserve Weather, Astro, System, Safe Zones, provider/cache, all non-Hero cadences, lifecycle, and finite-motion contracts.

Normal Hero cadence remains `weather → astro → weather → system → weather → app` with 10-minute slots. Validation uses `weather → astro → system → app` with 15-second slots and a 60-second cycle. A property change directly reconciles the current Tokyo-time slot; query Hero override takes priority and missed handoffs never replay.

## Phase 7 implementation boundary

Complete only the internal lightweight Panel Carousel for the existing four Heroes. Centralize panel identity, label, activation render/start, and deactivation stop in a small registry; unify finite handoff settle/swap/recovery; enforce hidden-panel stop and one-readable-Hero semantics; preserve Normal, Validation, query override, event priority, and all non-Hero cadences.

Do not add a Hero, user control, visible carousel wheel, new data, visual redesign, transition style, dependency, framework, or provider. Record timer/DOM/SVG/package and available process-memory checkpoints. Leave brightness, density, spacing, typography, background fit, Hero visual parity, responsive visual balancing, and slot-ratio tuning to Phase 9.

## Phase 8 implementation boundary

Implement only the lightweight Neural Stream, four-Hero Holo Message library, one support-event arbiter, test-only support queries, validation evidence, and package. Neural uses three fixed synthetic Information Flow routes and no more than sixteen nodes/twenty edges. Holo uses deterministic candidates no longer than 52 characters and non-persistent recent-four dedupe.

Preserve all Hero visuals and schedules, Weather city/provider/cache behavior, Astro calculation, System/App fixtures, Safe Zones, Support Rail, Signal cadence, and Carousel registry contract. Do not add real network/process data, dynamic graphs, notifications, providers, dependencies, or Phase 9 visual finish.

## Phase 9 support-event review inputs

Installed-Lively review accepted the Phase 8 behavior while noting that Holo may read too faint or feel shorter than its measured duration, Neural/Signal passes may be too easy to miss, and Normal support events may be too infrequent. Phase 9 must evaluate these as separate variables:

- Normal event cadence;
- finite Neural and Signal motion duration;
- Holo dwell duration;
- opacity, brightness, and readability;
- the balance between discoverability, low load, and static-by-default behavior.

No target values are approved by this note. Codex must compare evidence and return any material cadence or motion-value proposal to the project owner before changing implementation.

The Phase 9 Design Gate comparison is recorded in [MVP Integration Finish Audit v1](integration-finish-audit-v1.md). The project owner approved and Codex implemented its Recommended profile. Normal Holo/Neural/Signal cadence is 5/8/10 minutes; Neural/Signal motion is 2.6/2.8 seconds; Normal Holo timing is 0.7/8.0/0.9 seconds. Validation Holo uses 0.5/6.5/0.5 seconds and retains margin before the next 15-second slot. Hero schedules remain unchanged.

## Phase 9 implementation boundary

The one Integration Finish changes only existing style, position, opacity, and finite timing. Weather form and size, Safe Zones, DOM/SVG inventory, timer ownership, data, providers, fixtures, and schedules remain fixed. Phase 9 may improve Astro/System/App parity, semantic fine text, App workflow readability, System simulated disclosure, Support Rail hierarchy, existing-overlay background fit, and responsive behavior. Installed-Lively lifecycle and performance evidence must be completed in Extended 10 Acceptance.

The approved refinement preserves that boundary. App node entry must never animate `transform` on the placement `<g>`; Astro uses its existing path for phase-specific filled shadows; Neural strengthens only its finite moving segment; readout overlap is reduced with CSS timing inside the existing handoff. Do not reinterpret these fixes as permission to add elements, timers, cadence changes, or new scene behavior.

The approved Visual Density Pass remains inside the same boundary. It may use CSS pseudo-elements and existing overlays for low-alpha Hero calibration frames, ambient linework, Rail module details, header/footer ticks, and clearly decorative pseudo-data. It must not add factual readouts, DOM/SVG elements, timers, animations, sources, properties, or Safe Zone changes. Motion cadence and finite event behavior remain exactly as approved before this pass.

## Scene Recomposition boundary

The project owner approved a new visual phase after Integration Finish. Recompose the existing modules into World Observation, Digital Operations, and Information Flow scene areas. Preserve the existing registry and exactly one readable Hero, but allow non-active panels to remain as low-alpha, non-readable ambient instruments.

This authorization permits bounded HTML/CSS scene-layer changes, CSS perspective, per-resolution positioning, existing-background overlays, and small static ambient structures. It does not authorize new data, a new Hero, provider integration, schedule/cadence changes, Safe Zone changes, continuous animation, Canvas/WebGL/video, dependencies, or replacement of runtime contracts. Non-active panels must stay `aria-hidden`, inert, pointer-disabled, and timer-free.

The implementation is complete on the Scene Recomposition branch. Preserve its three-area layout and render-once ambient model through review. Any subsequent change that makes ambient panels readable, adds ambient timers, changes Safe Zones, or changes schedules requires explicit project-owner approval.

## Static Observatory Environment boundary

The project owner approved a substantial static scene rebuild using `docs/references/lho-depth-floating-observatory-mock-v1.png` as the composition source of truth. The mock itself must not be shipped as a background. Build separate lightweight 16:10 and 16:9 Far Field, Midground, and Foreground assets without baked UI or readable data.

The finished composition must visibly contain a large central Weather projection stage, suspended upper Astro instrument, differently angled System and App instruments on right-side platforms, a broad foreground Information Flow console, distant architecture/city/floating terrain, and restrained cyan/violet/amber spatial light. Preserve the approved left and taskbar Safe Zones.

Exactly one Hero remains readable. Ambient modules may be clearly present but must have no readout, timers, animation, pointer handling, or accessibility exposure. Preserve every provider, fixture, cadence, lifecycle, Reduced Motion, no-replay, and event-arbitration contract. Do not introduce continuous motion, runtime dependencies, or heavy rendering.

The implementation is complete on `feature/mvp-static-observatory-environment-v1`. It uses six static SVG assets and three fixed scene layers. Preserve the rebuilt depth composition through Lively review: do not flatten the modules back into equal panels, reduce the foreground console to a footer, or restore the previous PNG as the displayed scene without project-owner direction.

The approved Scene Art Integration supersedes the displayed six-SVG composition. Five owner-supplied sources remain in `docs/parts/`, and runtime derivatives are in `wallpaper/assets/scene-art/`. Do not regenerate or replace them. The SVG assets remain historical but must not be loaded alongside the raster scene. Preserve the split foreground-console contract: base projection behind runtime modules, front lip ahead, and Information Flow above both.

The approved direction refinement preserves those five parts and aligns runtime projections to them. Preserve the per-Hero ambient hierarchy (Weather 22%, Astro 29%, System 38%, App 40%), pointer-disabled non-interactive Heroes, accessible SVG descriptions without native `<title>` tooltips, reduced pseudo-data, and the foreground console projection contrast. Do not reintroduce equal ambient opacity or decorative label density.

## Phase 8.5 feasibility boundary

Phase 8.5 and its adoption decision are complete. System Pulse and App Constellation remain fixture-based through MVP Baseline Freeze. Do not connect PowerShell output to Wallpaper Core, replace fixtures, add a Local Provider Integration Phase before Freeze, register a product Scheduled Task, or run a resident PowerShell provider.

The PoC was technically feasible, and its scripts, schemas, performance evidence, and failure-path evidence remain retained assets. Post-MVP, postpone App Provider work and consider only a System Provider with explicit opt-in. Prefer a dedicated Windows Host as the long-term product boundary. Keep PowerShell one-shot execution for development, diagnostics, and technical validation rather than resident product operation.

Proceed next to Extended Phase 9 Integration Finish. The Phase 9 support-event review inputs above remain intact and independent.
