# Decision — MVP Extended Phase 5 System Pulse v1

**Status:** Project-owner approved / 2026-07-25

**Decision ID:** PO-MVP-03

**Authority:** Project owner

## Scope

Phase 5 adds a lightweight System Pulse Hero to the existing Weather/Astro resolver. It is a quiet System Core Observation Instrument, not a task manager or monitoring dashboard.

The panel displays exactly three integer fixture values:

- CPU percentage
- memory percentage
- battery percentage

It must visibly state `SYSTEM SNAPSHOT // SIMULATED`. It must never imply that fixture values are real device telemetry.

## System Snapshot Source

`FixtureSystemSnapshotSource` loads and validates the packaged System Snapshot v1 independently from Weather Snapshot and the Astro view model. It rejects missing, non-integer, or out-of-range values rather than fabricating replacements. Failure preserves the panel shell and displays `SYSTEM SNAPSHOT UNAVAILABLE`.

Three fixture profiles are permitted: `nominal`, `focus`, and `reserve`. Normal selection is deterministic by Tokyo local hour from Tokyo local midnight. A profile is resolved once on System activation and remains static for that activation.

Real PowerShell, Python, and Windows Host providers are excluded from Phase 5 and remain a Phase 8.5 feasibility decision.

## Hero schedule

Ten-minute slots from Tokyo local midnight use:

`weather → astro → weather → system → weather → astro`

The cycle is 60 minutes: Weather 30 minutes, Astro 20 minutes, and System 10 minutes. Weather city rotation remains an independent 25-minute cycle.

## Test override

The non-persistent query values `?hero=weather`, `?hero=astro`, and `?hero=system` may fix the Hero for visual validation. When System is selected, `systemProfile=nominal|focus|reserve` may fix its fixture profile. Invalid values return to normal deterministic resolution. No debug UI or Lively property is added.

## Performance and acceptance

- System SVG target: at most 60 elements.
- No active or inactive System timer.
- Static rings and values after activation.
- Optional entry sweep: finite, at most 2 seconds, and suppressed by Reduced Motion.
- Hero handoff remains at most 4 seconds.
- Exactly one readable Hero after settlement.
- Both approved resolutions and all fixture/error profiles require screenshot evidence.

## Post-MVP

Real system telemetry, resident providers, Windows Host, alerts, anomaly detection, notifications, tray integration, MSIX, and Store work are not authorized by this decision.
