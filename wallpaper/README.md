# Living Holographic Observatory — MVP Extended Phase 9

Lively Wallpaper package for the visually integrated four-Hero Personal Observatory with bounded synthetic Neural Stream routes and Hero-aware Holo Messages.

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
- Renders the existing lunar shadow path as a phase-specific illuminated/shadow shape for all eight phases; waxing light appears on the right, waning light on the left, and Full Moon removes the terminator.
- Loads `assets/system.snapshot.v1.json` through `FixtureSystemSnapshotSource`, validates all profiles, and resolves one profile when System becomes active.
- Selects System profiles deterministically by Tokyo local hour: hour modulo `nominal → focus → reserve`.
- Keeps System values static for the activation. System has no timer, live provider, persistence, or network access.
- Loads `assets/app.snapshot.v1.json` through `FixtureAppSnapshotSource`, validates all profiles, and resolves one profile when App becomes active.
- Selects App profiles deterministically by Tokyo local hour: hour modulo `build → research → organize`.
- Keeps fixed App nodes and workflow edges static for the activation. App has no timer, discovery provider, persistence, layout calculation, or network access.
- App entry preserves every SVG group's fixture `translate(...)` placement and materializes nodes by opacity only, preventing a transient node at the SVG origin.
- Preserves Weather semantic state while Astro, System, or App is active and lowers only its visual emphasis.
- Stops scheduled and finite events while hidden or Lively-paused. Resume calculates current Hero, city, Astro, System, and App state directly without replay.
- Selects Holo content only from the active Hero context in normal runtime; non-active Hero content is not promoted.
- Selects one of three fixed synthetic Neural routes from the active Hero: Observation for Weather/Astro, System for System, and Workflow for App.
- Neural Stream is not network or process telemetry. Its base route is static and its optional light pass ends within 2.6 seconds.
- The Neural base route remains subdued; only the finite active pass uses the stronger 92%/2.4 highlight.
- Runs Normal Neural, Signal, and Holo cadences at 8, 10, and 5 minutes respectively. Signal Accent ends within 2.8 seconds. Conflicting events are dropped and never replayed.
- Keeps one Holo Message at a time, limits it to 52 characters, and avoids the four most recent messages in memory without persistence.
- Normal Holo timing is 0.7-second materialize, 8-second dwell, and 0.9-second dissolve (9.6 seconds total).
- In Validation cadence, starts one support event five seconds into each 15-second slot after handoff settlement: Holo for Weather/System and Neural for Astro/App. Validation Holo uses 0.5-second materialize, 6.5-second dwell, and 0.5-second dissolve, settling by 12.5 seconds into the slot.
- Reduced Motion suppresses Neural and Signal motion. Holo appears directly, remains static for the applicable 8-second Normal or 6.5-second Validation dwell, and then hides directly.
- Hero readouts use staggered opacity inside the existing four-second handoff so outgoing and incoming titles do not compete. This adds no timer and does not change panel settlement.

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
- `?supportEvent=neural`
- `?supportEvent=holo&holoContext=weather`
- Holo test contexts: `weather`, `astro`, `system`, `app`, or `source`

Invalid Hero or profile values are ignored and normal deterministic selection applies. Overrides add no UI, Lively property, or localStorage state.

## Lively manual validation

1. Open the wallpaper customization panel, set `Hero cadence` to `Validation — 15 seconds`, and observe Weather → Astro → System → App once each within one Tokyo-time minute.
2. Confirm App shows `LHO // APP FIELD`, exactly one `FOCUS APP`, fixed labelled nodes, `APP FIELD // SIMULATED`, and `WORKFLOW LINKS // SIMULATED`; return `Hero cadence` to `Normal — 10 minutes`.
3. Confirm both cadence changes reconcile directly to the current slot without replay; pause before a boundary and resume after it to confirm the same no-replay behavior.
4. Select Reduced Motion and confirm App appears directly with a static field.
5. Compare the Lively process CPU, GPU, and memory at idle and during the finite entry event.
6. During one Validation minute, confirm Weather/System show one bounded Holo Message and Astro/App show one bounded Neural light pass, with no overlap or replay.
7. Observe an App handoff and confirm no isolated node appears near the upper-left SVG origin; compare waxing and waning Astro phases to confirm opposite illuminated sides.

## Carousel timer inventory

- Global clock: one minute-boundary timeout while visible.
- Weather city: one 25-minute-boundary timeout while visible.
- Hero boundary: one timeout unless a valid `?hero=` override is active.
- Astro visual: one minute-boundary timeout only while Astro is active.
- Weather, System, and App: no Hero-specific visual timeout.
- Neural, Signal, and Holo: at most one low-frequency timeout each in Normal mode.
- Validation support: one timeout for the next slot-offset event; Normal support timers are not active simultaneously with it.
- Weather refresh: one freshness timeout while visible and not paused.
- Finite handoff/event timers: present only during the bounded event and cleared at settle or suspension.

## Visual density pass

The Phase 9 Visual Density Pass raises the static observatory density without adding scene behavior:

- Each Hero reuses its existing envelope with a low-alpha calibration frame and a Hero-specific synthetic field label.
- Existing overlays add faint radial guides, structural lines, intersections, and architectural markers around the Hero/right-side observation area while the Desktop Icon and Taskbar Safe Zones remain calm.
- Support Rail plates, separators, index brackets, and status dots are slightly more legible but remain subordinate to the active Hero.
- Header and footer gain short calibration ticks and eight low-priority pseudo-data labels. These labels are decorative/synthetic context, not telemetry, warnings, or additional factual values.
- The pass is CSS-only. It adds no DOM/SVG element, timer, animation, source, persistence, or data contract.

## Scene recomposition

The scene is organized as a lightweight 2.5D observatory rather than a set of equal dashboard panels:

- **World Observation** places Weather in the central midground and Astro on a slightly higher/deeper observation plane.
- **Digital Operations** places System and App on a restrained, receding right-side plane.
- **Information Flow** combines Signal, Neural, and Holo on a shallow lower foreground projection.
- Static stage rings, distant columns, structural arcs, and small floating silhouettes establish foreground/midground/background separation without changing the background PNGs.

The scheduled active Hero remains the only readable Hero. Other panels are rendered once as low-alpha ambient instruments, remain `aria-hidden` and inert, own no visual timer, and never become additional data surfaces. Weather remains primary/default. Safe Zones, schedules, Weather rotation, providers, fixtures, support cadence, lifecycle, Reduced Motion, and no-replay behavior are unchanged.

Installed-Lively lifecycle, process performance, 60-minute memory observation, and soak tests remain `NOT RUN` until manually executed.

## Static observatory environment

The Scene Recomposition layout is presented inside a rebuilt three-layer environment:

- Separate 16:10 and 16:9 **Far Field** SVGs provide the dark observatory dome, ceiling arcs, distant city, columns, stars, and restrained floating terrain.
- Separate **Midground** SVGs provide the large Weather projection pedestal, suspended Astro support, connecting walkway, and differently elevated System/App platforms.
- Separate **Foreground** SVGs provide the broad perspective Information Flow console and its static cyan/violet/amber projection paths.

The SVG assets are local, static, text-free, and contain no animation or external references. The previous approved background PNGs remain packaged history but are no longer displayed by this scene.

Weather remains the largest, primary instrument. Astro is suspended above and behind it; System and App occupy separate angled right-side planes; Signal, Neural, and Holo share the foreground console. A non-active module remains recognizable as an ambient instrument but its readout is hidden, it is `aria-hidden`, inert, pointer-disabled, animation-free, and timer-free.

The left 17.8% remains a dark Desktop Icon Safe Zone. Foreground geometry ends above the approved Taskbar Safe Zone. The 16:9 media contract selects its own three assets and adjusts vertical placement rather than uniformly scaling the 16:10 scene.

### Scene Art Integration

The displayed environment now uses the five project-owner supplied raster parts copied into `assets/scene-art/`:

- `background.png` supplies the full observatory/city scene.
- `ambient-floating-worlds.png` connects the far scene to the runtime instruments.
- `midground-structures.png` supplies the upper Astro support, central projection stage, and right-side instrument platforms.
- `atmosphere-light-overlay.png` supplies a restrained masked light/fog layer. Its runtime derivative removes only the source filename strip; the source art is retained unchanged in repository documentation.
- `foreground-console.png` is rendered twice from the same asset: a base plane below Hero content and a clipped front lip above it. Signal, Neural, and Holo remain above the projection plane.

The previous `assets/environment/` SVG files remain retained but are not referenced by runtime CSS or included in the Scene Art package. At 16:9, art positions, foreground depth, Hero height, and Information Flow height are adjusted independently rather than uniformly scaled. No runtime timer, animation, source, schedule, fixture, or provider behavior was added or changed.

#### Direction refinement

- Weather is slightly smaller/lower with richer static surface depth and a stage contact glow; its ambient state is 22%.
- Astro is larger and centered in the upper support with a static light column; its ambient state is 29%.
- System and App use separate foreground projection positions and local radial contrast rather than rectangular dashboard plates; their ambient states are 38% and 40%.
- Signal/Neural base paths remain static but visible on the console, and Holo uses a local dark gradient for legibility.
- Decorative Hero pseudo-labels and the redundant Rail trace label are removed.
- Runtime Hero SVGs use `aria-label` and descriptions without SVG `<title>` elements. Hero surfaces are non-interactive and pointer-disabled, so installed Lively does not show native hover tooltips.

The 16:9 contract independently lowers/compresses the projections to avoid Header, Rail, and Taskbar conflicts. Scene Art files, schedules, support-event timing, lifecycle, data, and Safe Zones remain unchanged.

## Failure behavior

If the System fixture cannot load or validate, the System shell remains visible, no percentage values are fabricated, and `SYSTEM SNAPSHOT UNAVAILABLE` is shown. If the App fixture cannot load or validate, the App shell remains visible, no nodes or edges are fabricated, and `APP FIELD UNAVAILABLE` is shown. Other Heroes continue to operate.

## Remaining acceptance work

Lively lifecycle checks, blank-wallpaper performance comparison, final Safe Zone evidence, 60-minute memory observation, and 12-hour soak remain required before MVP Baseline Freeze.
# Living Scene V2 Preview

> **VISUAL PREVIEW — ASSET PENDING**

Six observation modules remain visible from startup: Weather Globe, Astro Clock, System Pulse, App Constellation, Orbital Traffic, and Holo Terrain. One is Focused while the others retain compact readable state.

Normal changes Focus after a seeded 20–40 second delay and requests one finite micro-motion after a seeded 5–10 second delay. Validation uses eight-second Focus steps and two-second motion requests; the six-module Focus sequence completes in 48 seconds.

In Lively Properties, select `Normal — Living Scene` or `Validation — Fast Living Scene`. Test-only queries include `?hero=orbital`, `?hero=terrain`, `?sceneMode=validation`, and `?sceneSeed=1234`. They are non-persistent.

Reduced Motion keeps all compact information visible, suppresses micro-motion, and directly settles Focus. Pause/hidden clears Focus, motion, and finite-event timers; resume schedules only future activity.

Weather and Moon retain code-native fallbacks. Orbital and Terrain use code-native fallback shells. Production transparent assets described in `docs/asset-requests/living-scene-v2-art-assets.md` are required before final visual completion.
