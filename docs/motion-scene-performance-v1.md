# Motion Language, Scene & Rotation Rules, and Performance Guidelines v1

**Status:** Approved Wave 1 integrated design / 2026-07-23  
**Date:** 2026-07-23  
**Owner:** Work Design Lead (integrated from specialist draft)  
**Depends on:** Concept Document v1; Screen Layout v1  
**Authority:** Work-integrated rules. Technical assumptions and numeric proposals require Codex feasibility validation before Design Freeze.  
**Scope:** Defines how the approved visual layout changes over time. It does not change the approved hero, layout, component list, data contract, or host/MSIX direction.

## 0. Reading guide and decision classification

| Classification | Meaning in this draft |
| --- | --- |
| **Fact** | A constraint or approved decision inherited from the Concept Document v1 / Screen Layout v1, or an observable platform condition that implementation must validate. |
| **Decision** | A motion or scene rule proposed here for Work approval and intended to be binding once integrated. |
| **Proposal** | A measurable initial value or implementation technique. It needs validation during the technical-feasibility review / prototype. |
| **Open Question** | A decision deliberately deferred to Work, Architecture, or a test result. |

### 0.1 Inherited facts

1. **Fact — near-still presentation:** the wallpaper is static by default; motion is rare, purposeful, and short.
2. **Fact — single MVP hero:** Weather Globe is the sole MVP hero. It is a DOM/SVG/CSS 2D/2.5D holographic illusion, not a WebGL or 3D-engine scene.
3. **Fact — finite-only motion:** the MVP must not use an always-on `requestAnimationFrame` loop or continuously redraw the full screen.
4. **Fact — protected desktop usability:** no event may enter the Desktop Icon Safe Zone or Taskbar Safe Zone. Hero/foreground motion remains inside the approved Hero/transition envelopes.
5. **Fact — host/lifecycle split:** Lively Wallpaper is expected to provide the primary battery and full-screen pausing behavior. Wallpaper Core must support reduced motion, clean visibility return, and no replay of elapsed events. The precise boundary remains Architecture work.
6. **Fact — data scope:** MVP system text is non-metric state text; city rotation works from loaded snapshots and does not require an API call when it rotates.

---

# 1. Motion Language v1

## 1.1 Motion purpose

**Decision — motion is a state-transition language, not decoration.** Every motion instance must have a named cause, a finite end state, and an owner. A motion may communicate only one of the following:

| Intent | Allowed visual meaning | Typical trigger |
| --- | --- | --- |
| **Acquire** | The observation system has become ready or visible. | First valid scene render; clean recovery after visibility return. |
| **Reorient** | The current city focus has changed. | Scheduled city rotation; explicit demo action. |
| **Confirm** | A weather snapshot or quiet system state has been accepted. | Successful snapshot-state change. |
| **Frame** | The scene’s observational focus is briefly acknowledged. | Infrequent ambient cadence; only when no other hero event is active. |
| **Reduce** | The viewer has requested less motion. | Reduced Motion setting or host signal. |

Motion must never imply danger, urgency, live CPU activity, network transmission, or a user action requirement in the MVP.

## 1.2 Motion tokens

All implementation values below are **Proposals** until prototype measurement. Durations include only active visual movement; they exclude a scheduler’s idle interval.

| Token | Intent / target | Proposed duration | Proposed easing | Allowed properties | Required resting result |
| --- | --- | ---: | --- | --- | --- |
| `materialize` | Acquire a Globe, label, or compact persistent module. | 1.8–2.8 s | `cubic-bezier(.16, .84, .22, 1)` | `opacity`, small `transform`, SVG stroke dash offset | Fully composed, static object. |
| `dissolve` | Remove outgoing city label or a rear panel hint. | 0.7–1.2 s | `ease-out` | `opacity`, max 10 px translate | No residual readable text. |
| `sweep` | Frame a focal region using a single travelling light edge. | 1.4–2.2 s | `ease-in-out` | masked `transform` / gradient position in a bounded layer | Sweep layer hidden or opacity 0. |
| `bloom` | Momentarily acknowledge the active city/pin. | 0.6–1.0 s | `ease-out` | `opacity`, max 1.06 scale, bounded filter or pre-rendered glow | Returns exactly to base contrast. |
| `pulse` | Confirm one city pin or one Signal Waves marker. | 0.8–1.4 s | `cubic-bezier(.2, .8, .2, 1)` | `opacity`, max 1.12 scale, ring expansion | Ring disappears; marker returns to base. |
| `scan` | One short reading pass across an SVG grid or trace. | 1.2–2.0 s | `linear` | clipped line/gradient translation, SVG dash offset | Scan is absent, grid remains static. |
| `orbit` | Reorient the Globe’s 2D/2.5D map and orbital accents. | 2.4–3.8 s | `cubic-bezier(.22, .78, .22, 1)` | CSS `transform` on bounded globe groups; opacity crossfade between map positions | Destination city is the only active city. |
| `depth-shift` | Reacquire the same hero or hand off to a future hero. | 2.0–3.2 s | `cubic-bezier(.16, .84, .22, 1)` | `transform`, `opacity`; no layout properties | Front hero is sharp/1.00; rear layer is hidden or ≤ approved rear state. |
| `trace-reveal` | Reveal or refresh a short Information Flow trace. | 0.9–1.6 s | `ease-out` | SVG dash offset / opacity | One static short trace or no trace. |

### Token-wide constraints

1. **Decision — compositor-first property list:** normal animation uses `opacity` and `transform`; SVG stroke-dash changes are permitted for bounded paths. Do not animate `top`, `left`, `width`, `height`, expensive backdrop effects, or the static background image.
2. **Decision — bounded light:** an individual `bloom`, `pulse`, or `sweep` may not brighten a region outside its target envelope and may not exceed Tier 1 contrast except at the active Globe / active city pin.
3. **Decision — no infinite iteration:** all CSS animations set finite iteration counts. A timer only schedules state changes; it does not create a permanent animation loop.
4. **Proposal — minimum rest:** after any hero event, retain an unanimated resting scene for at least 10 minutes before another nonessential hero event. Scheduled city rotation is governed by Section 2.
5. **Decision — no sound, vibration, or notification-style badge changes.**

## 1.3 Allowed motion combinations

The following combinations are explicitly allowed. They are an upper bound, not a requirement to use every token.

| Named sequence | Approved token sequence | Duration envelope | Visual purpose | Concurrency limit |
| --- | --- | ---: | --- | --- |
| `cold-start-acquire` | `materialize(Globe + label)` → optional `bloom(active pin)` | 2.4–3.8 s | Establish a complete scene once. | One hero sequence; bloom may overlap only the last 0.4 s. |
| `city-reorientation` | `dissolve(outgoing label)` + `orbit(Globe)` → `materialize(incoming label)` + `pulse(destination pin)` | 3.2–5.0 s | Move attention to the next already-loaded city. | Globe and label handoff count as one hero sequence; one pin pulse only. |
| `snapshot-confirmation` | `trace-reveal` + optional `scan(Signal Waves)` | 1.2–2.4 s | Confirm a new/retained snapshot without competing with the hero. | Support-only; prohibited while a hero sequence runs. |
| `frame-sweep` | `sweep(hero frame)` → optional `trace-reveal(Information Flow)` | 1.8–3.0 s | Briefly show that the still scene is alive. | No Globe orbit, depth shift, or support scan during the sweep. |
| `hero-reacquire` | `depth-shift(Globe)` + `scan(grid)` → optional `bloom(active pin)` | 2.4–4.0 s | An occasional visual recalibration; not a city change. | One hero sequence; scan is internal to the Globe. |
| `reduced-motion-update` | Immediate state swap; optional 150–250 ms opacity fade | ≤0.25 s | Preserve semantic change without spectacle. | No concurrent decorative tokens. |

### Explicitly prohibited examples

| Prohibited pattern | Why it is prohibited |
| --- | --- |
| An endlessly rotating Globe, orbit ring, particle field, equalizer, or wave. | Violates near-stillness and finite-event-only constraints. |
| `sweep` over the entire viewport, including left icons or taskbar. | Violates protected zones and distracts from ordinary desktop use. |
| `orbit` + `depth-shift` + full-frame `sweep` + multiple pin pulses in one city change. | Creates multiple heroes and exceeds the event complexity budget. |
| A `bloom` repeated every few seconds to simulate “live” data. | Makes a non-metric, snapshot-based scene look like an alerting dashboard. |
| Layout-changing animations that move the Support Rail, Top Status Band, or text across the desktop. | Causes visual instability and may intrude into protected areas. |
| `filter: blur()` / heavy box-shadow animation across large surfaces or frequent background-opacity repaint. | High risk of expensive rendering and visual haze. |
| Catching up every missed city transition after sleep or full-screen return. | Produces a distracting burst and misrepresents elapsed history. |

## 1.4 Motion hierarchy and interruption

**Decision — one scene event owns the foreground.** A scene event has one `eventId`, one start time, one finite end time, and one final scene state. It owns all transient layers it invokes.

| Priority | Event | May pre-empt | May be pre-empted by | Handling rule |
| ---: | --- | --- | --- | --- |
| 1 | Reduced-motion / visibility suspension | Any active event | Nothing while reduced mode is active | Cancel transient layers; commit or recompute current resting state immediately. |
| 2 | City reorientation | Ambient frame / support confirmation | Reduced-motion / suspension only | Finish current city state deterministically, then enter the new city state once. |
| 3 | First acquire / post-recovery acquire | Ambient frame / support confirmation | City reorientation only if no visible acquire has begun; otherwise queue city state | Never restart acquire repeatedly. |
| 4 | Snapshot confirmation | Frame sweep / trace refresh | Higher priority events | Drop it if the final snapshot state is already visible. |
| 5 | Frame sweep / hero reacquire | None | Any higher priority event | Skip rather than queue after interruption. |

**Decision — no event backlog.** At most one event may be active and at most one *semantic pending state* may be stored: the latest intended `activeCityId` and latest snapshot revision. Decorative events never queue.

---

# 2. Scene & Rotation Rules v1

## 2.1 Scene model

**Decision — a scene is a deterministic projection of a small state object, not an animation history.** The renderer must be able to render the final resting scene without knowing which animation led to it.

### Proposed resting scene state

```json
{
  "schemaVersion": 1,
  "mode": "normal",
  "activeCityId": "tokyo-jp",
  "cityOrder": ["tokyo-jp", "london-gb", "new-york-us"],
  "weatherSnapshotRevision": "2026-07-23T12:00:00+09:00",
  "snapshotState": "WEATHER SNAPSHOT LOADED",
  "lastUpdated": "2026-07-23T12:00:00+09:00",
  "sceneEpochMs": 1784775600000,
  "nextRotationAtMs": 1784777400000,
  "reducedMotion": false,
  "visibilityState": "visible"
}
```

This is a **Proposal** for a render-state model, not the final Data Contract. Values are illustrative; Architecture/Data Contract must define types, storage location, and trusted clock behavior.

### Required resting invariants

1. **Decision — one active city:** exactly one `activeCityId` is visually active. The same city is the strongest pin, the Hero label, and the active City Index row.
2. **Decision — complete without motion:** all resting states contain composed Globe geometry, a valid active-city label or safe fallback label, persistent bands, and rail content. Motion must never be required to make a scene intelligible.
3. **Decision — snapshot independence:** a city transition uses the latest normalized snapshot already available. It does not fetch or wait for weather during the visual event.
4. **Decision — explicit freshness:** `LAST UPDATED` / snapshot-state text communicates retained data. Stale data changes wording or Tier 2 treatment, not layout availability.
5. **Decision — time is recomputed:** the clock/date and rotation eligibility are derived from current time when the scene becomes visible; they are not advanced by replaying missed timers.

## 2.2 Rotation cadence

| Rule | Classification | Definition |
| --- | --- | --- |
| Base rotation interval | **Decision** | Rotate active city every 25 minutes. Future settings may expose only the approved 20–30 minute range. |
| Startup stabilization | **Decision** | No ambient frame event in the first 60 seconds after initial acquire. The first city rotation is scheduled from the computed cadence, not from an elapsed timer that started before visibility. |
| Quiet-hours behavior | **Decision** | MVP uses the normal cadence throughout the day. Time-of-day scene variants and quieter night behavior are deferred; they do not alter MVP scheduling. |
| Snapshot update behavior | **Decision** | A snapshot revision does not force a city rotation. If the active city’s displayed fact changes, update text at rest or with `snapshot-confirmation` only when it will not overlap a hero sequence. |
| Manual / demo trigger | **Decision** | Demo may trigger a city transition only through the same scheduler state machine; it cannot directly run raw CSS tokens out of context. |

### City selection rule

**Decision — deterministic ordered rotation:** choose the next valid city in `cityOrder` after `activeCityId`, wrapping at the end. If a city lacks a valid normalized entry, skip it. If only one city is valid, retain it and suppress `city-reorientation`.

This rule is intentionally simple for MVP. Weighted relevance, local-time selection, random rotation, and network-driven event timing are deferred.

## 2.3 Scheduling and overlap policy

**Decision — use one scheduler authority.** Components do not each own independent long-running timers. A single scheduler computes the next eligible scene transition and sends a named event to component renderers.

| Condition at scheduled trigger | Scheduler outcome |
| --- | --- |
| Scene is visible, normal mode, no event active, at least two valid cities | Start one `city-reorientation`. |
| A lower-priority decorative/support event is active | Cancel/settle that event, then start city reorientation if still eligible. |
| A city reorientation or acquire is active | Store only the final target city/snapshot state; do not start a second transition. |
| Reduced Motion is enabled | Commit the next city at rest (or defer until return according to Architecture); no hero token sequence. |
| Wallpaper is not visible / host has paused it | Do not start an event. On return, recompute a resting state; do not replay intermediate rotations. |
| Fewer than two valid cities | Retain current valid city; emit no failed or empty transition. |
| Snapshot is absent or invalid | Render sample/fallback snapshot according to Data Contract; retain a clear state text. |

### Ambient cadence

**Proposal — ambient motion budget:** allow at most one `frame-sweep` or `hero-reacquire` per 60–120 minutes, only when all are true: the wallpaper has been visibly idle for at least 5 minutes, no city rotation is due within 5 minutes, and no snapshot confirmation occurred in the previous 10 minutes. The scheduler should choose at most one of these patterns per calendar hour.

This makes the scene occasionally feel alive without turning it into an attention loop. The exact interval should be tuned after prototype use.

## 2.4 Visibility, pause, and deterministic recovery

### Responsibility boundary

| Concern | Provisional owner | Classification | Required behavior |
| --- | --- | --- |
| Battery and full-screen pause / resume | Lively Wallpaper lifecycle | **Fact / provisional architecture boundary** | Lively is expected to apply the primary host-level pause behavior. Validate available signals and configuration in technical review. |
| Reduced Motion preference | Wallpaper Core | **Decision** | Core renders semantic changes with no token sequence or a minimal fade. |
| DOM visibility return | Wallpaper Core | **Decision** | Core stops/cancels transient UI, recomputes the resting scene from current state/time, and never plays elapsed transitions in sequence. |
| Missed event reconciliation | Wallpaper Core | **Decision** | Recalculate the city due now; show only the final current state. |
| Exact Lively-to-Core event API | Architecture / technical feasibility | **Open Question** | Confirm whether Core observes `visibilitychange`, Lively properties/messages, or a host bridge; avoid assuming a particular event payload now. |

### Recovery algorithm

**Decision — recovery must be idempotent.** Invoking it multiple times yields the same resting scene for the same current timestamp and snapshot.

1. Mark scheduler state as suspended; clear pending decorative timers and cancel active transient CSS classes/WAAPI animations.
2. Read the latest normalized snapshot and current wall-clock time.
3. Determine the intended city by applying the deterministic cadence mathematically from `sceneEpochMs` (or retaining the latest saved active city if the final policy chooses that model); do not iterate through missed intervals visually.
4. Validate the candidate city; use the next valid city or fallback scene if needed.
5. Render the complete resting Hero, Rail, bands, and `LAST UPDATED` values synchronously or with the reduced-motion update path.
6. Compute a fresh next eligible rotation time from the current timestamp, respecting the rest and visibility constraints.
7. Re-enable the scheduler only after the renderer confirms its resting state.

**Proposal — recovery motion:** on a normal visibility return, use no animation by default. A single ≤250 ms opacity settle may be evaluated if it does not look like a catch-up event and does not delay desktop use.

## 2.5 Reduced Motion

**Decision — reduced motion preserves information, not spectacle.** When `reducedMotion` is true:

- No `orbit`, `sweep`, `scan`, `pulse`, `bloom`, `depth-shift`, `materialize`, or `dissolve` sequence runs.
- City changes update Globe map position, active city label, City Index, and status text directly in their final resting state.
- A short opacity transition of ≤250 ms is the only permitted transition, and it is optional.
- Signal Waves remains a static predefined trace. No animated trace reveal occurs.
- The scheduler still updates semantic state and `LAST UPDATED`; it simply emits no decorative events.

**Open Question:** How the user enables Reduced Motion in the initial Lively package—manual setting, OS preference read, Lively property, or a future host bridge—belongs to Architecture and settings design. The Core behavior is defined regardless of the input mechanism.

## 2.6 Demo mode

**Decision — demo mode is an explicit, bounded presentation state for validation, not the normal wallpaper.** It must be opt-in and visibly identified with a small nonintrusive `DEMO MODE` status fragment in the Top Status Band or configuration surface.

| Rule | Definition |
| --- | --- |
| Entry | Enabled only via a configuration/development control, never inferred from first launch. |
| Data | Uses bundled deterministic sample snapshots; it does not make network calls. |
| Cadence | **Proposal:** city reorientation every 45 seconds; no ambient event more often than once every 3 minutes. |
| Sequence | Cycles each valid city in `cityOrder`, using the same scheduling, overlap, and cancellation rules as normal mode. |
| Exit | On exit, cancel any transient event, render the normal current resting state, and reset next normal rotation according to current time. |
| Reduced Motion | Still suppresses motion; demo changes state directly. |
| Safety | Demo mode must never auto-enable for unattended desktop use. |

---

# 3. Performance Guidelines v1

## 3.1 Performance posture

**Decision — the performance budget is designed around resting stillness.** Most of the time the scene consists of one static background image plus static DOM/SVG. Scheduled work occurs only for state changes, finite token sequences, and a low-frequency clock/status update.

Performance requirements must be measured in the actual Lively Wallpaper target environment; browser-only results are useful diagnostics but not final acceptance evidence.

## 3.2 Implementer rules

| Rule | Classification | Requirement |
| --- | --- | --- |
| No persistent frame loop | **Decision** | Do not start `requestAnimationFrame` as a background heartbeat. Use CSS finite animations, timeouts for the next semantic event, and event-driven DOM updates. A temporary frame callback is permitted only for one bounded setup/read step during a finite event, then must stop. |
| Static background | **Decision** | Background artwork is one static asset; no video, canvas render loop, procedural particle field, or background-position drift. |
| Bounded SVG | **Decision** | Globe/grid/trace SVG is static outside finite events. Favor a small fixed number of paths/groups; no per-frame geographic projection calculations. |
| Transform/opacity priority | **Decision** | Animate compositable bounded elements; do not animate layout geometry or global filters. |
| One scheduler | **Decision** | One scheduler authority and cancellable timers prevent timer accumulation from components. |
| DOM discipline | **Decision** | Reuse stable elements/classes. Avoid recreating the entire Hero/rail DOM for every city switch. |
| Data updates | **Decision** | Render only changed text/pin state from normalized snapshot data; rotation does not request data. |
| Asset restraint | **Proposal** | Start with a background target ≤8 MB at 1920×1200 and a total initial wallpaper payload ≤15 MB, excluding development tools. Confirm visual quality and memory impact in prototype. |
| Font restraint | **Proposal** | Use system fonts or bundle at most one small display family / limited weights. Avoid remote font loading. |

## 3.3 Measurable acceptance targets

All numerical targets in this section are **Proposals** pending a baseline run on the user’s 14-inch Windows 11 target PC and Lively version. They are intentionally expressed as acceptance measurements, not promises of a specific machine-independent result.

| Area | Proposed target | Measurement condition | Pass criterion |
| --- | --- | --- |
| Resting CPU cost | Median process CPU attributable to the wallpaper ≤1%; 95th percentile ≤2% | 15-minute normal idle after initial acquire, no event due, on AC | Meets both percentile limits. |
| Resting GPU / render activity | No sustained high GPU engine activity attributable to the scene; no continuous render loop observable in DevTools/trace | Same 15-minute idle | Visual inspection of profiling trace shows no recurring frame-production pattern beyond clock/status update. Quantitative GPU threshold requires tool availability confirmation. |
| Resting memory | Working-set / private-memory growth ≤20 MB over a 60-minute idle observation after warm-up | Normal mode; no data refresh; one scheduled rotation may be disabled for isolation | No monotonic leak trend; one-off GC variation is acceptable. Baseline absolute budget to be set after measurement. |
| City transition responsiveness | Hero transition begins ≤250 ms after scheduler dispatch and settles within the designed 3.2–5.0 s envelope | Triggered normal-mode city reorientation | No visible layout jump; final state correct. |
| City transition peak cost | CPU or GPU spike must be brief and return to resting baseline within 2 s after token completion | Five consecutive demo-triggered transitions | No cumulative increase across runs; no system-impacting sustained usage. Numeric threshold to be established from target-PC baseline. |
| Visibility recovery | Resting scene is correct ≤1 s after return, with zero catch-up transition sequence | Suspend/restore after 5, 30, and 90 minute gaps | Active city/time/status reflect current derived state; only permitted ≤250 ms settle occurs. |
| Reduced Motion | No multi-second visual animation; semantic state appears ≤500 ms after trigger | Toggle reduced motion; trigger rotation and recovery | No token sequence runs; direct final state is accurate. |
| Full-screen/battery lifecycle | No unnecessary Core event begins while host reports/causes pause; recovery is clean when resumed | Lively configuration and actual full-screen/battery scenario | Must be validated once exact host signals are known. |
| Stability | No uncaught console error, timer duplication, or missing active-city state after 12-hour demo soak | Bundled sample data, demo mode | All scheduled changes complete; no drift into overlapping events. |

### Interpretation rules

1. **Decision — do not hide a regression behind averages.** Record median and 95th percentile for CPU-like measures and inspect event peaks separately.
2. **Decision — compare against a blank Lively HTML wallpaper or minimal static baseline** on the same machine where practical; report the delta as well as the absolute reading.
3. **Decision — performance evidence must label environment:** Windows build, hardware/power mode, display resolution/refresh rate, Lively version, test duration, and whether Demo or normal mode was used.
4. **Open Question — process attribution:** Exact CPU/GPU and memory collection methods available through Lively/Windows tools need confirmation in the technical-feasibility review. The acceptance intent remains valid if a tool name changes.

## 3.4 Test method

### Test fixture

**Proposal:** Bundle three fixed weather snapshots, a fixed `cityOrder`, and a controllable test clock/interval only in development or Demo mode. This removes network variability and makes scene-state assertions reproducible.

| Test ID | Scenario | Steps | Expected evidence |
| --- | --- | --- | --- |
| `P-01` | Resting stillness | Start normal scene; wait for acquire to settle; profile 15 minutes. | No endless animation/RAF activity; CPU/memory results logged; static visual state. |
| `P-02` | Transition boundedness | Trigger five city rotations via Demo mode, one at a time. | Each uses allowed token sequence, stays inside hero envelope, ends in correct city, and returns to baseline. |
| `P-03` | Overlap prevention | Trigger a snapshot confirmation immediately before a city change; then repeat during a frame sweep. | Lower-priority effect settles/drops; only city event owns foreground; no double animation. |
| `P-04` | Visibility recovery | Hide/pause scene part-way through a city transition; restore after 5/30/90 minutes. | No queued events replay; final city is mathematically/currently correct and all transient layers are cleared. |
| `P-05` | Reduced Motion | Enable reduced mode; trigger acquire-equivalent, city change, and recovery. | Direct semantic update; no prohibited token sequence. |
| `P-06` | Protected-zone compliance | Capture screenshots/video during every allowed sequence at 16:10 and 16:9. | No light/motion/text reaches Desktop Icon or Taskbar Safe Zone. |
| `P-07` | Lifecycle integration | Exercise Lively full-screen/battery pause settings and restore conditions. | Confirm actual lifecycle signals/effects; document Core/host boundary gaps as Issues rather than inventing behavior. |
| `P-08` | Soak / timer integrity | Run 12-hour Demo soak with logs of event ID, start/end, and active city. | No overlapping IDs, no growing timer count, no memory-leak pattern, valid final state. |

### Instrumentation requirements

**Proposal:** In a development build only, record lightweight structured events such as `scene_rendered`, `event_started`, `event_cancelled`, `event_settled`, `recovery_started`, and `recovery_settled`. Each record includes timestamp, event ID, `activeCityId`, and mode. Do not leave verbose logging enabled in the normal wallpaper release.

**Decision — visual test evidence matters.** A performance pass is not sufficient if a sweep crosses the left icon area, a visible label jumps, or the city state is inconsistent. Capture both profiler evidence and before/during/after screenshots at 1920×1200 and 1920×1080.

## 3.5 Performance failure policy

| Failure | Required response |
| --- | --- |
| Resting scene has persistent frame activity | Treat as a blocker. Remove the loop/effect before tuning cosmetic details. |
| A transition exceeds the cost budget or creates stutter | Simplify/remove the offending token or reduce SVG/filter complexity; do not compensate by scheduling it less often. |
| Visibility return replays events | Treat as correctness blocker; fix recovery state derivation before adding features. |
| Reduced Motion still animates a token sequence | Treat as accessibility/correctness blocker. |
| Lively lifecycle behavior is unavailable or different from assumption | Log a technical-review Issue and define a safe Core fallback; do not silently claim battery/full-screen coverage. |
| 16:9 event enters protected/compact areas | Treat as layout regression; update the event envelope, not the safe-zone rule. |

---

# 4. Handoffs, dependencies, and open questions

## 4.1 Dependencies on other design documents

| Destination document / owner | Dependency this draft needs | Why it matters |
| --- | --- | --- |
| Component Catalog v1 | Component IDs, exact SVG groups, per-component static/fallback behavior | Scheduler must target stable component interfaces rather than raw selectors. |
| Data Contracts v1 | `weatherSnapshot` shape, validity/fallback/staleness semantics, city identifiers | Rotation and recovery require an unambiguous list of valid cities and snapshot revision. |
| Architecture v1 | Lively lifecycle signals, persistence of `sceneEpochMs`, reduced-motion input, timer/storage policy | Defines the exact host/Core contract and recovery implementation. |
| Visual Design Principles / background brief | Token color/opacity caps, approved glow implementation, background contrast tests | Prevents performance shortcuts from breaking the calm visual hierarchy. |
| MVP Scope / acceptance plan | Target PC baseline and test ownership | Turns proposals into approved pass/fail gates. |

## 4.2 Open questions for Work / Architecture

1. **Decision — canonical rotation epoch:** derive the intended city from a local-day epoch at 00:00 in the configured clock time zone. With a 25-minute interval, the slot is `floor(elapsedMinutes / 25) mod cityOrder.length`; on recovery, render that final city directly and schedule the next slot boundary. No elapsed transition is replayed.
2. **Open Question — exact reduced-motion source:** What initial input should drive the Core setting in Lively: a wallpaper property, an OS preference bridge, or manual configuration?
3. **Open Question — Lively lifecycle contract:** Which reliable signals/events are actually available for visibility, full-screen, battery, and resume in the chosen Lively implementation mode? This must be confirmed in Technical Feasibility Review.
4. **Resolved decision — city set:** MVP defaults are `tokyo-jp`, `london-gb`, and `new-york-us`, in that rotation order. The rotation algorithm remains city-agnostic for future configuration.
5. **Open Question — quiet hours:** Decide whether night has the same cadence or a more restrained ambient schedule.
6. **Open Question — initial numeric budget:** Validate the proposed targets using the actual target PC, then approve absolute CPU/GPU/memory thresholds for the MVP acceptance criteria.

---

# 5. Self-review against approved Concept and Screen Layout

| Check | Result | Evidence / response |
| --- | --- | --- |
| Preserves Weather Globe as the sole MVP hero | **Pass** | All hero sequences target the Globe/active city. Support events are forbidden during a hero event. |
| Preserves nearly static, low-resource intent | **Pass** | No infinite iterations or persistent RAF; ambient events are scarce and finite. |
| Respects 2D/2.5D implementation | **Pass** | `orbit` is bounded CSS/SVG transform/crossfade only; no WebGL/3D engine/per-frame projection. |
| Respects icon and taskbar safe zones | **Pass** | All motion is clipped to approved hero/support envelopes; full-screen sweep is prohibited; visual test explicitly checks both aspect ratios. |
| Keeps system status non-metric | **Pass** | Events/states refer to snapshot/status text only, not CPU/memory/battery telemetry. |
| Honors Lively/Core responsibility intent | **Pass with Architecture dependency** | Lively is provisional owner of primary battery/full-screen pause; Core handles reduced motion/recovery/no catch-up. Exact signal boundary remains explicitly open. |
| Avoids right-rail overload | **Pass** | Support confirmation is low priority and suppressed during hero events; no rail movement or scrolling. |
| Works at 16:10 and 16:9 | **Pass with implementation test required** | Uses the approved envelopes and requires capture tests for both; Component Catalog/CSS must map actual clipping. |
| Static state feels complete | **Pass** | Resting invariants require full Globe, bands, rail, and status without any animation. |
| Does not change approved scope/direction | **Pass** | Contains implementation-neutral rules and proposals only; does not introduce real metrics, APIs, 3D, a Windows host, or new MVP hero components. |

## 6. Integration recommendation

**Proposal to Work:** integrate the three sections as separate controlled documents—`motion-language-v1.md`, `scene-rotation-rules-v1.md`, and `performance-guidelines-v1.md`—after reconciling the open Architecture/Data Contract questions. Preserve the explicit classification labels until each proposal is accepted, rejected, or revised by Work.
