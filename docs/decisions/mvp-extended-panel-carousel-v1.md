# MVP Extended Phase 7 — Lightweight Four-Hero Panel Carousel v1

**Status:** Project-owner approved / 2026-07-27  
**Decision ID:** PO-MVP-07

## Completion scope

Phase 7 completes the lightweight Panel Carousel contract for the existing Weather, Astro, System, and App Heroes. It adds no Hero, information source, user control, or visible carousel wheel. Carousel means the internal deterministic resolver and the existing finite CSS perspective/transform/opacity handoff.

## Schedules

Normal remains `weather → astro → weather → system → weather → app`, using 10-minute slots from Tokyo local midnight for a 60-minute cycle and 50% Weather share.

Validation remains `weather → astro → system → app`, using 15-second slots from Tokyo local midnight for a 60-second cycle.

Weather city rotation remains independent at 25 minutes. All other Weather, Astro, System, App, Signal, and Holo cadences remain unchanged. A valid query Hero override remains authoritative and disables the Hero boundary timer.

## Registry and resolver

One small registry owns the approved Hero IDs, panel elements, field labels, activation render hooks, activation timer hooks, and deactivation stop hooks. One scheduler resolves the current cadence and Hero. Panels do not own independent Hero-boundary timers.

At settle, exactly one panel is active and readable. Non-active panels are `aria-hidden`, inert, pointer-disabled, free of entry/exit classes, and have zero visual timers. Handoff may expose only outgoing and incoming panels, with only one semantically readable at a time.

## Handoff lifecycle

Handoff first settles lower-priority events and stops outgoing Hero timers. Only outgoing and incoming receive transition classes. The existing finite Depth Shift, Dissolve, and Materialize remains no longer than four seconds.

At semantic swap, outgoing becomes inactive and incoming becomes the single active Hero. At settle, transition classes are removed, Hero context and field label agree, exactly one future Hero boundary is scheduled, and ambient events may resume. Resolving the same Hero or discovering a stale target uses direct reconciliation rather than another handoff.

## Direct recovery and arbitration

Initial load, visibility recovery, Lively resume, cadence change, Reduced Motion, query override, and recovery after missed boundaries calculate the current Hero, Weather city, Astro view model, System profile, App profile, field label, and Weather-support emphasis directly. Missed Hero, city, Signal, and Holo events never replay.

Priority remains:

1. lifecycle suspension or recovery;
2. Hero handoff;
3. Weather city transition;
4. Signal or Holo support event.

Suspension clears scheduled and finite timers and transition classes. A nearby city boundary synchronizes semantic city state without competing with a Hero handoff.

## Performance checkpoint

Phase 7 records Hero timer ownership, active/non-active timer counts, DOM and SVG element counts, package size, Edge headless startup, finite handoff evidence, and available process-memory samples. Lively CPU/GPU/memory remains `NOT RUN` unless measured in installed Lively.

## Deferred to Phase 9

Global brightness, glow, density, typography, spacing, background integration, Hero visual parity, responsive visual balancing, and slot-ratio tuning remain Integration Finish work. Phase 7 does not perform those visual changes.
