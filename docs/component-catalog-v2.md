# Component Catalog v2

**Status:** Project-owner approved / 2026-07-25

This document supersedes the MVP inclusion and Hero-count decisions in `component-catalog-v1.md`. Existing v1 component details remain applicable where not contradicted here.

| ID | Component | Lightweight MVP contract | Post-MVP boundary |
| --- | --- | --- | --- |
| C01 | Weather Globe | Primary/default Hero; existing SVG/CSS implementation and Weather Snapshot v1 | WebGL/precision 3D |
| C02 | System Pulse | Fixture CPU/memory/battery, three rings, max three values, explicit simulated label, finite entry only | Host-backed continuous system integration |
| C03 | App Constellation | Fixture field, max 7 nodes/12 edges, fixed layout, one active node, finite entry/exit | Host-backed app discovery and richer graphs |
| C04 | Neural Stream | 3 predefined SVG routes, max 16 nodes/20 edges, one finite light pass under 2 s, 10+ minute cadence | Dynamic network generation |
| C05 | Signal Waves | Existing city-deterministic static trace and bounded accents | Real sensor binding |
| C06 | Astro Clock | Tokyo minute time/date, 8-phase moon, approximate illumination, static dial/orbits, local calculation | Sunrise/sunset, planets, precision ephemeris, detailed star map |
| C07 | Holo Message | Max 52 characters, recent-four dedupe, bounded Hero/time/weather/source messages | Notification or long-form system |
| C08 | Panel Carousel | CSS perspective/transform/opacity, deterministic schedule, one readable Hero, finite handoff | Interactive or full 3D revolver |

Environmental Atmosphere remains the approved static background layer and is not a ninth MVP concept component.

## Living Scene V2 supersession

The project-owner-approved [Living Scene V2 decision](decisions/living-scene-v2-full-observatory.md) supersedes the single-readable-Hero and hidden non-active contracts above. Weather, Astro, System, and App now expose persistent compact readouts. Orbital Traffic and Holo Terrain are approved simulated modules. Neural, Signal, and Holo Message remain the Information Flow support system. Exactly one module is Focused, but no module is removed from the readable scene.

## Current Phase 4 subset

Phase 4 implements C06 and only the two-panel resolver foundation needed for C08. It does not implement System Pulse, App Constellation, Neural Stream, or the complete Carousel.

## Phase 5 System Pulse contract

Phase 5 implements C02 as a fixture-only System Core Observation Instrument:

- one static core and three sparse value arcs;
- CPU, memory, and battery integer percentages only;
- visible `SYSTEM SNAPSHOT // SIMULATED` disclosure;
- deterministic hourly selection from `nominal`, `focus`, and `reserve`;
- no System timer, live telemetry, warning state, or continuous animation;
- a replaceable System Snapshot Source boundary for the Phase 8.5 provider evaluation.

The Phase 5 resolver contains Weather, Astro, and System. This remains a bounded foundation for C08 rather than the complete Panel Carousel.

## Phase 6 App Constellation contract

Phase 6 implements C03 as a fixture-only Application Workflow Field:

- at most seven fixed-position labelled nodes and twelve workflow edges;
- exactly one active `FOCUS APP`;
- visible `APP FIELD // SIMULATED` and `WORKFLOW LINKS // SIMULATED` disclosures;
- deterministic hourly selection from `build`, `research`, and `organize`;
- no application discovery, process observation, network meaning, layout engine, App timer, or continuous animation;
- a replaceable App Snapshot Source boundary for the Phase 8.5 provider evaluation.

The Phase 6 resolver contains Weather, Astro, System, and App. It establishes the approved four-Hero schedule but does not add interactive or fully polished Carousel behavior.

## Phase 7 Panel Carousel contract

Phase 7 completes C08 for the lightweight MVP:

- one registry for Weather, Astro, System, and App identity, panel, field label, activation render/start, and deactivation stop;
- one authoritative Hero scheduler for Normal, Validation, and query override;
- existing finite CSS perspective/transform/opacity handoff, no longer than four seconds;
- only outgoing and incoming may be visible during handoff; exactly one panel is readable after settle;
- non-active panels are hidden, inert, pointer-disabled, transition-class-free, and own no visual timer;
- lifecycle, cadence changes, Reduced Motion, and stale-boundary recovery reconcile directly without replay.

This is the complete lightweight Carousel behavior, not an interactive wheel, full 3D revolver, or Phase 9 visual finish.

## Phase 8 Neural Stream and Holo Message contract

Phase 8 completes C04 and C07:

- three fixed synthetic Neural routes contained in Information Flow: Observation for Weather/Astro, System for System, and Workflow for App;
- a shared maximum of sixteen nodes and twenty edges, with one finite light pass no longer than two seconds;
- deterministic Hero/state Holo candidates no longer than 52 characters, one visible message, and non-persistent recent-four dedupe;
- one authoritative finite-event arbiter; missed lower-priority events are dropped rather than replayed;
- 11-minute Neural cadence while preserving the existing 12-minute Signal and 7-minute Holo cadences;
- bounded Validation support events after each handoff settles.

Neither component represents real communications, processes, notification delivery, or live telemetry.
