# Motion, Scene, and Performance v2

**Status:** Project-owner approved / 2026-07-25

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

## Performance checkpoints

Run static checks after every Hero phase, Lively smoke tests at each Draft PR, comparative process measurement after Carousel completion, then 60-minute memory observation and 12-hour soak during Acceptance.

