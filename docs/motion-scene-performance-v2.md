# Motion, Scene, and Performance v2

**Status:** Project-owner approved / 2026-07-25

> **Living Scene V2 supersession (2026-07-30):** the 10-minute Hero display schedule and static-first single-readable-Hero rules below are historical runtime contracts. Normal now keeps six modules visible, changes Focus every 20–40 seconds, and requests one bounded micro-motion every 5–10 seconds. Validation uses eight-second Focus steps and two-second event requests. Continuous-animation prohibitions and lifecycle/no-replay rules remain authoritative.

This document supersedes the single-Hero scene schedule in `motion-scene-performance-v1.md`. Its static-by-default, finite-motion, lifecycle, no-replay, and performance rules remain in force.

## Final lightweight MVP schedule

From Tokyo local midnight, use 10-minute slots:

`weather → astro → weather → system → weather → app`

The cycle is 60 minutes and Weather occupies 50%. Weather city state independently remains `Tokyo → London → New York` on 25-minute slots.

Phase 4 temporarily uses `weather → weather → astro`, a 30-minute cycle.

## Handoff contract

- Priority: lifecycle recovery; Hero handoff; Weather city transition; Signal/Holo support event.
- CSS perspective, transform, and opacity only.
- Finite Depth Shift, Dissolve, and Materialize lasting 3.2–4.5 seconds.
- At most two panels during handoff; exactly one readable panel after settlement.
- Non-active Hero visual timers are stopped.
- Reduced Motion switches semantic state directly within 500 ms.
- Hidden/pause/resume reconciliation calculates current Hero and city slots and never replays missed events.
- No continuous `requestAnimationFrame`, `setInterval`, infinite CSS animation, video, WebGL, or continuous full-screen Canvas.

Phase 7 centralizes these rules in the four-Hero registry and authoritative resolver. At handoff start, lower-priority events settle and the outgoing Hero stops. Only outgoing and incoming receive handoff classes. At semantic swap, incoming becomes the sole readable Hero. At settle, all transition classes are removed, non-active panels are inert and timer-free, one future boundary is scheduled, and ambient events resume.

Resolving the same Hero, recovering after a missed boundary, changing cadence, enabling Reduced Motion, or resuming from hidden/paused state uses direct reconciliation. A stale handoff target is not replayed. Query Hero override disables Hero boundary scheduling.

## Phase 7 timer ownership

- Global clock: one minute-boundary timeout while visible.
- Weather city: one 25-minute-boundary timeout while visible.
- Hero resolver: one next-boundary timeout unless query override is active.
- Astro: one minute-boundary timeout only while Astro is active.
- System and App: no Hero-specific timeout.
- Signal and Holo: up to one low-frequency timeout each while eligible.
- Weather refresh: one freshness timeout while visible and not paused.
- Finite event timers: only for the active materialize/transition/handoff event and cleared on settle or suspension.

## Performance checkpoints

Run static checks after every Hero phase, Lively smoke tests at each Draft PR, comparative process measurement after Carousel completion, then 60-minute memory observation and 12-hour soak during Acceptance.

## Phase 8 support-event arbitration

One finite scene event may run at a time. Priority is lifecycle suspension/recovery, Hero handoff, Weather city transition, Neural Stream, Signal Accent, then Holo Message. A blocked event is dropped and only its next future cadence is scheduled.

Normal cadence uses Neural at 11 minutes, Signal at the existing 12 minutes, and Holo at the existing 7 minutes. Neural light passes end within two seconds. Holo materialize, dwell, and dissolve total no more than ten seconds.

Validation keeps the existing 15-second Hero slots. At five seconds after each slot boundary, after the handoff is settled, Weather and System request one Holo event; Astro and App request one Neural event. Validation Holo ends within six seconds and Neural within two seconds, leaving the next boundary clear. Reduced Motion suppresses Neural motion and presents Holo without animation.
