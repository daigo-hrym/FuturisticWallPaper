# Architecture and Data Contracts v2

**Status:** Project-owner approved / 2026-07-25

This document extends `architecture-data-contracts-v1.md`. It does not break or replace Weather Snapshot v1, the Open-Meteo provider, or the 30-minute cache policy.

## Hero architecture

One authoritative scheduler resolves current Hero, Weather city, and event priority. Panels implement identity, activation render, direct reconciliation, suspension, and accessibility state. Panels do not own dispersed repeating timers.

## Living Scene V2 architecture

The former Hero resolver becomes a six-module Focus resolver. All modules render compact state at initialization. One Focus scheduler owns visual emphasis; one micro-motion scheduler owns bounded scene events. Modules do not own repeating visual timers.

Orbital Snapshot v1 and Terrain Snapshot v1 are independent fixture boundaries. Both validate complete payloads before rendering, show explicit simulated disclosure, and preserve unavailable shells without fabricated values. They do not modify Weather, Astro, System, or App contracts.

Production art slots are optional presentation inputs. Missing Weather/Moon/Orbital/Terrain art uses a code-native fallback and reports `ASSET PENDING`; it does not affect data validity.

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

System Snapshot Source and App Snapshot Source remain validated fixture providers through MVP Baseline Freeze. Phase 8.5 confirmed that one-shot PowerShell writers can produce prototype `system.json` and `apps.json`, but the project owner selected fixture-only MVP operation. No Local Provider Integration Phase, Scheduled Task requirement, or PowerShell runtime connection is added before Freeze.

## System Snapshot v1

System data is independent from Weather Snapshot and Astro:

```json
{
  "schemaVersion": "1.0",
  "source": "fixture",
  "generatedAt": "2026-07-25T00:00:00Z",
  "profileInterval": "tokyo-local-hour",
  "profiles": [
    {
      "profileKey": "nominal",
      "metrics": {
        "cpuPct": 34,
        "memoryPct": 58,
        "batteryPct": 78
      }
    }
  ]
}
```

The packaged contract contains exactly the approved `nominal`, `focus`, and `reserve` profiles. Metric values are integers from 0 through 100. `FixtureSystemSnapshotSource` validates the complete payload before selection. Missing or invalid data yields unavailable state; it does not synthesize values. Normal profile selection uses the Tokyo local hour modulo the approved profile order. Query override is test-only, non-persistent, and ignored when invalid.

## App Snapshot v1

App workflow data is independent from Weather Snapshot, Astro, and System Snapshot:

```json
{
  "schemaVersion": "1.0",
  "source": "fixture",
  "generatedAt": "2026-07-27T00:00:00Z",
  "profileInterval": "tokyo-local-hour",
  "profiles": [
    {
      "profileKey": "build",
      "nodes": [
        { "id": "code", "label": "VS CODE", "x": 50, "y": 50 },
        { "id": "terminal", "label": "TERMINAL", "x": 72, "y": 68 }
      ],
      "edges": [
        { "source": "code", "target": "terminal" }
      ],
      "activeNodeId": "code"
    }
  ]
}
```

The packaged contract contains exactly `build`, `research`, and `organize`. Each profile has one through seven unique nodes, zero through twelve unique undirected edges, one `activeNodeId` referencing a node, valid edge references, and no self edge. Coordinates are fixed percentages within the App panel.

`FixtureAppSnapshotSource` validates the complete payload before selection. Missing or invalid data yields unavailable state and fabricates no graph. Normal profile selection uses the Tokyo local hour modulo the approved profile order. Query override is test-only, non-persistent, and ignored when invalid. Nodes mean fixture applications; edges mean simulated workflow relationships only, never actual running state, process interaction, traffic, or communication.

## Phase 8.5 local prototype contracts

Phase 8.5 validates separate `System Local Prototype` and `Apps Local Prototype` contracts with `schemaVersion: 1.0-prototype` and `source: local-powershell-prototype`. They do not supersede or alter packaged fixture contracts and are not read by Wallpaper Core.

System metrics independently carry `available|unavailable` and an integer 0–100 or `null`. App output is restricted to allowlisted canonical nodes, at most seven nodes/twelve simulated-workflow edges, and a nullable active node with explicit focus availability. Titles, command lines, file/path data, identifiers, and non-allowlisted process output are forbidden.

Writers validate a same-directory temporary file before atomic replacement. The prototype contracts, schemas, performance evidence, and failure-path evidence are retained for post-MVP use and are not read by Wallpaper Core.

App Provider adoption is postponed. A System-only Provider may be reconsidered post-MVP with explicit opt-in, but integration location, reader access, freshness/staleness, consent, installation, and removal require a separate owner-approved product phase. A dedicated Windows Host is the preferred long-term boundary; resident PowerShell is not adopted, and one-shot PowerShell remains development, diagnostic, and technical-validation tooling.
