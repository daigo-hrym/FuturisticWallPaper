# MVP Extended Phase 8 — Neural Stream and Holo Message

**Status:** Project-owner approved / 2026-07-28  
**Decision ID:** PO-MVP-08

## Scope

Phase 8 completes the lightweight Neural Stream and Holo Message components without adding a Hero. Weather, Astro, System, and App retain their approved schedules and visual contracts.

Neural Stream is a synthetic Information Flow event with three fixed SVG routes: Observation for Weather/Astro, System for System, and Workflow for App. The combined route vocabulary stays within sixteen nodes and twenty edges. A route may show one finite light pass no longer than two seconds; it never represents actual traffic, processes, or network activity.

Holo Message is a Hero-aware, deterministic, non-notification scene treatment. Messages are at most 52 characters, one is visible at a time, and an in-memory recent-four history prevents immediate repetition. History is not persisted.

## Cadence and validation

- Normal Neural cadence: 11 minutes from Tokyo local midnight.
- Existing Signal cadence: unchanged at 12 minutes.
- Existing Holo cadence: unchanged at 7 minutes.
- Normal Holo total duration: at most 10 seconds.
- Validation retains four 15-second Hero slots. One support event starts after handoff settlement and five seconds into each slot: Holo for Weather/System and Neural for Astro/App.
- Validation Holo lasts no more than six seconds; Neural lasts no more than two seconds.

Missed or blocked events are dropped. They are never replayed.

## Arbitration and lifecycle

The single finite-scene-event priority is lifecycle suspension/recovery, Hero handoff, Weather city transition, Neural Stream, Signal Accent, then Holo Message. Higher-priority work settles lower-priority classes and timers. Pause, hidden state, and handoff clear Neural, Signal, and Holo state. Recovery directly restores the current Hero and semantic state and schedules only future events.

Reduced Motion suppresses the Neural light pass. Holo appears without animation for the minimum bounded dwell and then hides directly.

## Test overrides

`supportEvent=neural|holo` triggers one non-persistent support event for validation. `holoContext=weather|astro|system|app|source` selects a valid deterministic test context. These parameters add no UI, persistence, or normal-runtime cadence change.

## Exclusions

No Hero, real network data, process data, dynamic graph, notification system, random route/message, persistent history, provider, dependency, framework, Safe Zone change, Hero redesign, or Phase 9 visual finish is included.
