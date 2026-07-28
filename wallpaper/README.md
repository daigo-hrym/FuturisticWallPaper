# Living Holographic Observatory — MVP Extended Phase 7

Lively Wallpaper package for the Weather Observatory foundation, lightweight Astro Clock, fixture-based System Pulse, fixture-based App Constellation, and completed lightweight four-Hero Panel Carousel.

System Pulse displays packaged sample values only. `SYSTEM SNAPSHOT // SIMULATED` is always shown with valid values; CPU, memory, and battery are not device telemetry. Real local providers remain a Phase 8.5 feasibility decision.

App Constellation displays packaged workflow samples only. Each node is a fixture application, the single highlighted node is `FOCUS APP`, and each edge means `WORKFLOW LINKS // SIMULATED`. Edges do not represent running applications, processes, traffic, network communication, or observed application interaction. Real app discovery remains a Phase 8.5 feasibility decision.

The Environmental Atmosphere uses separate approved static background PNGs for 16:10 and 16:9. The images contain no UI or Hero artwork.

## Import

1. Import the ZIP whose root contains `LivelyInfo.json`, `index.html`, `styles.css`, `app.js`, `LivelyProperties.json`, and `assets/`.
2. Select WebView2.
3. Use the Lively property panel for Motion Preference or the test-only Hero cadence setting.

## Runtime behavior

- Uses Open-Meteo only for the fixed Tokyo, London, and New York weather coordinates.
- Retains the validated 30-minute weather cache and bundled Weather Snapshot fallback.
- Rotates Weather city state independently every 25 minutes: Tokyo → London → New York from Tokyo local midnight.
- Resolves the Hero in 10-minute slots from Tokyo local midnight:
  - minute 00–09: Weather
  - minute 10–19: Astro
  - minute 20–29: Weather
  - minute 30–39: System
  - minute 40–49: Weather
  - minute 50–59: App
- `Hero cadence` defaults to `Normal — 10 minutes` with the six-slot schedule above. `Validation — 15 seconds` uses `Weather → Astro → System → App`, once each, in a 60-second cycle.
- A Hero cadence change reconciles directly to the current Tokyo-time slot. It does not replay missed handoffs and does not alter the 25-minute Weather city rotation, Weather refresh, Astro minute boundary, System profile selection, App profile selection, Signal cadence, or Holo cadence.
- Uses a finite 4-second CSS handoff and leaves exactly one readable Hero after settlement.
- Registers each Hero panel, field label, activation render/start hook, and deactivation stop hook in one internal registry. Non-active panels are `aria-hidden`, inert, pointer-disabled, transition-class-free, and have no Hero-specific visual timer.
- Directly reconciles initial load, cadence changes, Reduced Motion, visibility recovery, Lively resume, same-Hero targets, and stale handoffs without replay.
- Calculates Astro locally and updates its clock only on minute boundaries while Astro is active.
- Loads `assets/system.snapshot.v1.json` through `FixtureSystemSnapshotSource`, validates all profiles, and resolves one profile when System becomes active.
- Selects System profiles deterministically by Tokyo local hour: hour modulo `nominal → focus → reserve`.
- Keeps System values static for the activation. System has no timer, live provider, persistence, or network access.
- Loads `assets/app.snapshot.v1.json` through `FixtureAppSnapshotSource`, validates all profiles, and resolves one profile when App becomes active.
- Selects App profiles deterministically by Tokyo local hour: hour modulo `build → research → organize`.
- Keeps fixed App nodes and workflow edges static for the activation. App has no timer, discovery provider, persistence, layout calculation, or network access.
- Preserves Weather semantic state while Astro, System, or App is active and lowers only its visual emphasis.
- Stops scheduled and finite events while hidden or Lively-paused. Resume calculates current Hero, city, Astro, System, and App state directly without replay.
- Suppresses Weather-specific Holo Messages while a non-Weather Hero is active.

## Test-only URL overrides

These non-persistent queries are for screenshots and validation only:

- `?hero=weather`
- `?hero=astro`
- `?hero=system`
- `?hero=system&systemProfile=nominal`
- `?hero=system&systemProfile=focus`
- `?hero=system&systemProfile=reserve`
- `?hero=app`
- `?hero=app&appProfile=build`
- `?hero=app&appProfile=research`
- `?hero=app&appProfile=organize`
- `?carouselDiagnostics=1` exposes a read-only `window.__LHO_CAROUSEL_DIAGNOSTICS__()` snapshot for headless timer/panel validation. It adds no UI and has no effect unless requested.

Invalid Hero or profile values are ignored and normal deterministic selection applies. Overrides add no UI, Lively property, or localStorage state.

## Lively manual validation

1. Open the wallpaper customization panel, set `Hero cadence` to `Validation — 15 seconds`, and observe Weather → Astro → System → App once each within one Tokyo-time minute.
2. Confirm App shows `LHO // APP FIELD`, exactly one `FOCUS APP`, fixed labelled nodes, `APP FIELD // SIMULATED`, and `WORKFLOW LINKS // SIMULATED`; return `Hero cadence` to `Normal — 10 minutes`.
3. Confirm both cadence changes reconcile directly to the current slot without replay; pause before a boundary and resume after it to confirm the same no-replay behavior.
4. Select Reduced Motion and confirm App appears directly with a static field.
5. Compare the Lively process CPU, GPU, and memory at idle and during the finite entry event.

## Carousel timer inventory

- Global clock: one minute-boundary timeout while visible.
- Weather city: one 25-minute-boundary timeout while visible.
- Hero boundary: one timeout unless a valid `?hero=` override is active.
- Astro visual: one minute-boundary timeout only while Astro is active.
- Weather, System, and App: no Hero-specific visual timeout.
- Signal and Holo: at most one low-frequency timeout each while eligible.
- Weather refresh: one freshness timeout while visible and not paused.
- Finite handoff/event timers: present only during the bounded event and cleared at settle or suspension.

Installed-Lively lifecycle, process performance, 60-minute memory observation, and soak tests remain `NOT RUN` until manually executed.

## Failure behavior

If the System fixture cannot load or validate, the System shell remains visible, no percentage values are fabricated, and `SYSTEM SNAPSHOT UNAVAILABLE` is shown. If the App fixture cannot load or validate, the App shell remains visible, no nodes or edges are fabricated, and `APP FIELD UNAVAILABLE` is shown. Other Heroes continue to operate.

## Remaining acceptance work

Lively lifecycle checks, blank-wallpaper performance comparison, final Safe Zone evidence, 60-minute memory observation, and 12-hour soak remain required before MVP Baseline Freeze.
