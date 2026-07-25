# Architecture and Data Contracts v2

**Status:** Project-owner approved / 2026-07-25

This document extends `architecture-data-contracts-v1.md`. It does not break or replace Weather Snapshot v1, the Open-Meteo provider, or the 30-minute cache policy.

## Hero architecture

One authoritative scheduler resolves current Hero, Weather city, and event priority. Panels implement identity, activation render, direct reconciliation, suspension, and accessibility state. Panels do not own dispersed repeating timers.

## Astro view model

```json
{
  "generatedAt": "ISO-8601 instant",
  "timeZone": "Asia/Tokyo",
  "localTimeLabel": "HH:mm JST",
  "localDateLabel": "localized Tokyo date",
  "moonPhaseKey": "new|waxing-crescent|first-quarter|waxing-gibbous|full|waning-gibbous|last-quarter|waning-crescent",
  "moonPhaseLabel": "short English label",
  "illuminationPct": 0,
  "source": "local-calculation"
}
```

Astro is deterministic local presentation data, is not stored in Weather Snapshot, is not persisted, and is not represented as scientific-grade observation.

## Future fixture seams

System Snapshot Source and App Snapshot Source begin as validated fixture providers. Before Freeze, Phase 8.5 evaluates a small PowerShell or Python writer producing `system.json` and `apps.json`. Provider processes, cadence, security, task scheduling, performance, and replaceability by a future Windows Host are evaluated before the owner selects fixture-only or local-data MVP.

