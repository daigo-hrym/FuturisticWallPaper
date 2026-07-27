# Living Holographic Observatory — MVP Extended Phase 5

Lively Wallpaper package for the Weather Observatory foundation, lightweight Astro Clock, fixture-based System Pulse, and three-panel Hero Resolver.

System Pulse displays packaged sample values only. `SYSTEM SNAPSHOT // SIMULATED` is always shown with valid values; CPU, memory, and battery are not device telemetry. Real local providers remain a Phase 8.5 feasibility decision.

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
  - minute 50–59: Astro
- `Hero cadence` defaults to `Normal — 10 minutes`. `Validation — 1 minute` changes only the Hero slot duration, producing the same six-Hero sequence in six minutes.
- A Hero cadence change reconciles directly to the current Tokyo-time slot. It does not replay missed handoffs and does not alter the 25-minute Weather city rotation, Weather refresh, Astro minute boundary, System profile selection, Signal cadence, or Holo cadence.
- Uses a finite 4-second CSS handoff and leaves exactly one readable Hero after settlement.
- Calculates Astro locally and updates its clock only on minute boundaries while Astro is active.
- Loads `assets/system.snapshot.v1.json` through `FixtureSystemSnapshotSource`, validates all profiles, and resolves one profile when System becomes active.
- Selects System profiles deterministically by Tokyo local hour: hour modulo `nominal → focus → reserve`.
- Keeps System values static for the activation. System has no timer, live provider, persistence, or network access.
- Preserves Weather semantic state while Astro or System is active and lowers only its visual emphasis.
- Stops scheduled and finite events while hidden or Lively-paused. Resume calculates current Hero, city, Astro, and System state directly without replay.
- Suppresses Weather-specific Holo Messages while a non-Weather Hero is active.

## Test-only URL overrides

These non-persistent queries are for screenshots and validation only:

- `?hero=weather`
- `?hero=astro`
- `?hero=system`
- `?hero=system&systemProfile=nominal`
- `?hero=system&systemProfile=focus`
- `?hero=system&systemProfile=reserve`

Invalid Hero or profile values are ignored and normal deterministic selection applies. Overrides add no UI, Lively property, or localStorage state.

## Lively manual validation

1. Open the wallpaper customization panel, set `Hero cadence` to `Validation — 1 minute`, and observe the unchanged Weather → Astro → Weather → System → Weather → Astro sequence over six Tokyo-time minute slots.
2. Confirm the inner CPU, middle MEMORY, and outer BATTERY arcs match their displayed percentages and colors, then return `Hero cadence` to `Normal — 10 minutes`.
3. Confirm both cadence changes reconcile directly to the current slot without replay; pause before a boundary and resume after it to confirm the same no-replay behavior.
4. Select Reduced Motion and confirm System appears directly with static rings and values.
5. Compare the Lively process CPU, GPU, and memory at idle and during the finite entry event.

Installed-Lively lifecycle, process performance, 60-minute memory observation, and soak tests remain `NOT RUN` until manually executed.

## Failure behavior

If the System fixture cannot load or validate, the System shell remains visible, no percentage values are fabricated, and `SYSTEM SNAPSHOT UNAVAILABLE` is shown. Weather and Astro continue to operate.

## Remaining acceptance work

Lively lifecycle checks, blank-wallpaper performance comparison, final Safe Zone evidence, 60-minute memory observation, and 12-hour soak remain required before MVP Baseline Freeze.
