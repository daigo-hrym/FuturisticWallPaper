# MVP Extended Phase 6 — Lightweight App Constellation v1

**Status:** Project-owner approved / 2026-07-27  
**Decision ID:** PO-MVP-05

## Decision

Phase 6 adds App Constellation as the fourth lightweight Hero. It is a fixture-based Application Workflow Field, not observation of running applications, processes, network traffic, or real application communication.

The field contains at most seven fixed-position application nodes and twelve workflow edges. Exactly one node is the active `FOCUS APP`. Edges mean only `WORKFLOW LINKS // SIMULATED`. The panel must visibly disclose `APP FIELD // SIMULATED`.

## App Snapshot Source

App data is independent from Weather Snapshot, Astro, and System Snapshot. `FixtureAppSnapshotSource` loads and validates the packaged App Snapshot v1 before selection. A profile contains `profileKey`, `nodes`, `edges`, and `activeNodeId`.

Validation requires unique node IDs, one referenced active node, valid source and target references, no self edge, no duplicate undirected edge, at most seven nodes, and at most twelve edges. Invalid data is not repaired. The panel retains its shell, shows `APP FIELD UNAVAILABLE`, and fabricates no nodes or edges.

The approved profiles are `build`, `research`, and `organize`. Normal selection uses the Tokyo local hour deterministically. A profile resolves once when App becomes active and remains static for that activation. It is not persisted.

## Hero schedule

The Normal schedule is the final interim four-Hero sequence:

`weather → astro → weather → system → weather → app`

Normal starts at Tokyo local midnight, uses 10-minute slots, and completes in 60 minutes. Validation uses `weather → astro → system → app`, also from Tokyo local midnight, with 15-second slots and a 60-second cycle. Each implemented Hero appears exactly once per Validation cycle.

Weather city rotation remains an independent 25-minute cycle. Weather refresh, Astro minute update, System profile selection, Signal cadence, and Holo cadence remain unchanged.

## Motion and lifecycle

App entry may Materialize nodes and edges once for no longer than 1.8 seconds within the existing finite handoff. Static state follows immediately. There is no repeating motion, layout calculation, particle movement, or App timer. Reduced Motion switches directly.

Hidden, paused, and resumed states use the authoritative resolver. Recovery recalculates the current Hero and App profile directly and never replays missed handoffs.

## Test override

The following non-persistent URL queries are approved for validation:

- `?hero=app`
- `?hero=app&appProfile=build`
- `?hero=app&appProfile=research`
- `?hero=app&appProfile=organize`

Invalid values fall back to normal deterministic resolution. No debug UI, Lively property, or stored setting is added.

## Deferred

Real application discovery, process integration, PowerShell/Python providers, Windows Host integration, dynamic graphs, live communication data, interactive node selection, and richer constellation layouts remain outside Phase 6. Local provider feasibility remains a Phase 8.5 decision.
