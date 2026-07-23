# Architecture v1 and Data Contracts v1

**Project:** Living Holographic Observatory (LHO)  
**Status:** Approved Wave 1 integrated design / 2026-07-23  
**Date:** 2026-07-23  
**Depends on:** Concept Document v1 and Screen Layout v1  
**Scope:** MVP architecture, normalized data contracts, lifecycle boundaries, and the forward path to a Windows Host / MSIX package.

## 0. Reading guide and decision classification

This is a Work-integrated design document. It does not alter the approved Concept or Screen Layout. Technical feasibility assumptions remain subject to Codex review; changes require Work decision.

| Label | Meaning in this document |
| --- | --- |
| **Fact** | Constraint or approved direction inherited from the two approved design documents. |
| **Decision** | Design choice proposed as the Wave 1 baseline; requires Work approval before it becomes binding. |
| **Proposal** | A useful future-oriented option that is deliberately outside the MVP commitment. |
| **Open Question** | A choice or validation item that must be resolved later; no implementation should silently assume an answer. |

## 1. Architecture intent

### 1.1 Architectural goals

**Fact.** The MVP is a local Lively Wallpaper scene built with HTML, CSS, JavaScript, SVG, a static independent background, and sample data first. The Weather Globe is a lightweight 2D/2.5D SVG illusion; it does not use a 3D engine, WebGL, real system metrics, or continuous full-screen rendering.

**Decision.** The architecture separates four concerns so that the visual scene remains useful offline and can later receive real data without rewriting its rendering components:

1. **Wallpaper Core** — renders the observation space and manages only presentation state.
2. **Application Core** — validates, normalizes, stores, schedules, and exposes snapshots and user configuration.
3. **Data Providers** — obtain raw data from a local fixture, a future weather service, or another approved source.
4. **Host** — runs the Wallpaper Core and controls the outer lifecycle. Lively is the MVP host; a Windows Host is a future option.

The renderer therefore receives a normalized `WeatherSnapshot`, a small settings object, and host/lifecycle signals. It never receives provider credentials, provider-specific response formats, or direct weather API responsibility.

### 1.2 Non-goals carried into this architecture

**Fact.** The following are not MVP responsibilities:

- CPU, memory, battery, storage, process, window, or network metric collection.
- Live geographic location detection.
- Weather API calls from DOM/SVG components.
- WebGL, a 3D scene engine, continuous `requestAnimationFrame`, or video wallpaper playback.
- A settings application, Windows service, cloud account, telemetry backend, MSIX packaging, or Store distribution.

### 1.3 Logical component view

```mermaid
flowchart TB
  H["Host\nLively now · Windows Host later"]
  WC["Wallpaper Core\nSVG/DOM renderer · presentation reducer · finite event scheduler"]
  AC["Application Core\nnormalizer · validator · snapshot store · update coordinator"]
  DP["Data Providers\nlocal fixture now · weather adapter later"]
  S["Local settings and snapshot artifacts"]

  H -->|"viewport + lifecycle + optional host settings"| WC
  WC -->|"read-only normalized snapshot + settings"| S
  AC -->|"validated snapshot + freshness metadata"| S
  AC -->|"provider request"| DP
  DP -->|"raw provider response / sample fixture"| AC
```

The arrows describe responsibility, not necessarily an MVP process boundary. In the Lively MVP, the Application Core may be packaged JavaScript utilities that prepare a bundled fixture at initialization. In a future Windows Host, it may become an external local process or a host-owned module. The contract remains the same.

## 2. Component responsibilities and boundaries

### 2.1 Wallpaper Core

**Decision.** Wallpaper Core is a provider-agnostic, read-only presentation package. It owns the following modules:

| Module | Owns | Must not own |
| --- | --- | --- |
| Scene compositor | Background placement, Z-layer contract, SVG/DOM composition, responsive layout tokens | Acquiring weather, writing snapshots, system metrics |
| Weather Globe renderer | Circular mask, map, grid, pins, city label, finite transforms | API calls, provider response parsing, geolocation |
| Support renderer | City Index, Signal Waves, textual Snapshot State, Top Status, Information Flow Band | Hardware monitoring or alerts |
| Presentation reducer | Selects active city, derives labels and visual freshness state from normalized data | Mutating the stored snapshot |
| Event scheduler | Starts/cancels finite Sweep, Bloom, Pulse, Depth Shift, and city transition events | Replaying elapsed events after resume |
| Lifecycle adapter | Applies reduced-motion and visible/hidden/recovery rules | Determining battery/full-screen state independently of the host |

Inputs to Wallpaper Core are limited to:

```ts
type WallpaperInputs = {
  weatherSnapshot: WeatherSnapshot;
  settings: WallpaperSettings;
  hostState: HostPresentationState;
  now: Date;
};
```

The `now` value supports clock display and status freshness calculation. It does not make the renderer responsible for polling.

### 2.2 Application Core

**Decision.** Application Core owns acquisition and normalization, even when the MVP uses only bundled sample JSON. It is the only logical layer allowed to turn a provider payload into a canonical snapshot or write a cached snapshot.

| Responsibility | MVP implementation | Future implementation |
| --- | --- | --- |
| Select input source | Load bundled validated sample fixture | Select configured weather provider / local bridge |
| Normalize | Map fixture to canonical schema | Map provider payload to same schema |
| Validate | Startup schema validation and fail-safe fallback | Validate every refresh before cache replacement |
| Persist | Packaged fixture is immutable; optional in-memory last-known-good object | Host-owned local cache with atomic replacement |
| Refresh scheduling | No network refresh; city rotation only changes presentation | Fetch no more often than configured cadence, cache result |
| Settings resolution | Read packaged defaults; optional Lively property adapter if validated | Settings UI / host settings bridge |

**Boundary rule.** Application Core may emit a new normalized snapshot, but it may not dictate where or how facts appear. Screen composition remains a Wallpaper Core responsibility.

### 2.3 Data Providers

**Decision.** A `WeatherProvider` contract is defined before a live provider is selected. A provider returns raw source data to Application Core; it never drives DOM state directly.

```ts
interface WeatherProvider {
  readonly id: string;
  getSnapshot(request: WeatherRequest): Promise<RawWeatherResult>;
}

interface WeatherRequest {
  cities: readonly CityRequest[];
  requestedAt: string; // ISO 8601 UTC
}
```

MVP provider variants:

- `BundledFixtureProvider`: returns a packaged JSON fixture; no network call.
- `InMemoryFallbackProvider`: returns the last validated sample artifact when a requested artifact is unavailable.

**Proposal.** A future provider adapter may call a weather service from a Windows Host, where credentials and HTTP policy can be controlled outside the wallpaper renderer.

### 2.4 Host

| Host concern | Lively Wallpaper MVP | Future Windows Host / MSIX |
| --- | --- | --- |
| Render surface | Hosts local HTML/CSS/JS scene | Hosts the same renderer, likely in an embedded web surface subject to a feasibility spike |
| Battery/full-screen pause | Primary responsibility belongs to Lively lifecycle settings | Host implements equivalent policy |
| Settings delivery | Optional host property adapter only after validation | Local settings UI and explicit bridge |
| Data acquisition | No live acquisition required | Starts Application Core refresh process |
| Lifecycle signal | Browser visibility where available; Lively pause/resume behavior must be verified | Explicit host-to-core presentation state messages |
| Packaging | Lively wallpaper package | MSIX only after privacy, background-task, and WebView hosting design |

**Fact.** Lively is expected to handle the primary battery and full-screen pause behavior.  
**Decision.** Wallpaper Core is responsible for graceful reduced motion, recovery after visibility returns, and skipping elapsed presentation events. It is not a second battery/full-screen detector.

## 3. Runtime states and lifecycle contract

### 3.1 Presentation state

```ts
type HostPresentationState = {
  visibility: "visible" | "hidden" | "unknown";
  execution: "running" | "paused-by-host" | "unknown";
  motionPreference: "full" | "reduced";
  resumedAt?: string; // ISO 8601 UTC; informational only
};
```

**Decision.** `unknown` is valid because Lively integration details may not expose every lifecycle signal to page JavaScript. Unknown must default to conservative scheduling: no catch-up sequence and no more than one normal future event.

### 3.2 Lifecycle behavior

| Trigger | Host responsibility | Wallpaper Core responsibility |
| --- | --- | --- |
| Wallpaper becomes hidden / host pauses | Lively stops or throttles according to its configured lifecycle behavior | Cancel active finite event safely; record only current visual state, not an event backlog |
| Battery/full-screen policy activates | Lively owns the policy decision | Treat a supplied pause/reduced state as authoritative; do not poll battery or full-screen APIs for policy |
| Browser `visibilitychange` is received | N/A | Set presentation state to hidden/visible and stop nonessential timers while hidden |
| Wallpaper becomes visible / host resumes | Lively resumes surface | Recalculate clock and staleness; render latest current state; schedule the next eligible event in the future |
| More than one event elapsed while paused | N/A | Never replay missed Sweeps, Blooms, city rotations, or panel transitions in sequence |
| Reduced motion is enabled | Host or user setting may set preference | Render static Globe and direct text changes; skip Sweep/Bloom/Depth Shift; allow a short opacity change only if needed for legibility |

The scheduler stores semantic deadlines, not animation frames. On resume it computes `nextEligibleAt > now`, re-renders the active city from the current state, and discards anything scheduled in the past.

### 3.3 Idle and motion budgets

**Decision.** The idle scene has no continuous visual loop. Clock text may update at a minute boundary; city selection may change every 20–30 minutes; every other event is finite and cancellable.

| Activity | Baseline cadence | Maximum duration | Reduced-motion behavior |
| --- | --- | ---: | --- |
| Clock/date text | minute boundary | instantaneous text update | same |
| Freshness label | data arrival or minute boundary | instantaneous text update | same |
| City rotation | 20–30 minutes, deterministic from settings | 3–5 seconds | direct city replacement, no rotation animation |
| Signal trace refresh | hero state change or several-minute interval | ≤2 seconds | static alternate trace or no change |
| Sweep / Bloom / Pulse / Depth Shift | only associated with city/state transition | ≤5 seconds | omitted |

## 4. Data model overview

### 4.1 Data ownership

| Artifact | Owner / writer | Reader | MVP location | Future location |
| --- | --- | --- | --- | --- |
| `weather.snapshot.v1.json` | Application Core / BundledFixtureProvider at build time | Wallpaper Core | packaged read-only asset | host-owned local cache, written atomically |
| `wallpaper.settings.v1.json` | build defaults; future user settings owner | Application Core and Wallpaper Core | packaged read-only asset | local app-data setting store / validated host bridge |
| raw provider payload | Data Provider only | Application Core transiently | none | transient memory; do not store unless explicitly designed |
| presentation state | Wallpaper Core | Wallpaper Core | in memory only | in memory only |
| provider secrets | future Windows Host secure configuration only | provider adapter only | none | OS-appropriate protected store; never snapshot/settings/repository |

**Decision.** Wallpaper Core has no write permission by design. A renderer failure must not corrupt the last-known-good snapshot.

### 4.2 Canonical snapshot contract

The canonical snapshot is deliberately weather-centric. It contains three configured cities and light display metadata; it does not contain real system telemetry.

```json
{
  "$schema": "./schemas/weather.snapshot.v1.schema.json",
  "schemaVersion": "1.0",
  "snapshotId": "sample-2026-07-23T12:00:00Z",
  "generatedAt": "2026-07-23T12:00:00Z",
  "snapshotOrigin": "sample",
  "availability": "available",
  "freshness": {
    "status": "sample",
    "lastSuccessfulUpdate": "2026-07-23T12:00:00Z",
    "expiresAt": null,
    "failureCount": 0
  },
  "cities": [
    {
      "id": "tokyo-jp",
      "displayName": "Tokyo",
      "countryCode": "JP",
      "timeZone": "Asia/Tokyo",
      "coordinates": { "latitude": 35.6762, "longitude": 139.6503 },
      "observedAt": "2026-07-23T12:00:00Z",
      "weather": {
        "conditionCode": "partly-cloudy",
        "conditionLabel": "PARTLY CLOUDY",
        "temperatureC": 30,
        "feelsLikeC": null,
        "precipitationProbabilityPct": null,
        "isDaylight": true
      }
    },
    {
      "id": "london-gb",
      "displayName": "London",
      "countryCode": "GB",
      "timeZone": "Europe/London",
      "coordinates": { "latitude": 51.5072, "longitude": -0.1276 },
      "observedAt": "2026-07-23T12:00:00Z",
      "weather": {
        "conditionCode": "light-rain",
        "conditionLabel": "LIGHT RAIN",
        "temperatureC": 19,
        "feelsLikeC": null,
        "precipitationProbabilityPct": null,
        "isDaylight": true
      }
    },
    {
      "id": "new-york-us",
      "displayName": "New York",
      "countryCode": "US",
      "timeZone": "America/New_York",
      "coordinates": { "latitude": 40.7128, "longitude": -74.006 },
      "observedAt": "2026-07-23T12:00:00Z",
      "weather": {
        "conditionCode": "clear",
        "conditionLabel": "CLEAR",
        "temperatureC": 27,
        "feelsLikeC": null,
        "precipitationProbabilityPct": null,
        "isDaylight": true
      }
    }
  ]
}
```

### 4.3 Schema constraints

**Decision.** The canonical schema must enforce the following before a snapshot is exposed to Wallpaper Core:

| Field / rule | Constraint | Reason |
| --- | --- | --- |
| `schemaVersion` | exact supported major version, initially `1.0` | Prevent silent incompatible parsing |
| `snapshotId`, timestamps | non-empty ID; ISO 8601 UTC date-time strings | Deterministic refresh/staleness handling |
| `snapshotOrigin` | `sample` or `provider` | Makes non-live MVP behavior honest |
| `availability` | `available`, `stale`, or `unavailable` | Separates data state from visual layout state |
| `cities` | exactly 3 entries in MVP; unique stable `id` values | Matches City Index and Globe contract |
| `displayName` | 1–32 display-safe characters after normalization | Avoid layout overflow |
| `countryCode` | ISO 3166-1 alpha-2 uppercase | Stable compact label metadata |
| coordinates | latitude −90..90; longitude −180..180 | Valid Globe pin placement |
| `timeZone` | valid IANA time-zone identifier | Correct local city clock if later displayed |
| `conditionCode` | controlled internal vocabulary | Renderer does not parse provider strings |
| temperature | finite number or `null`; range validation policy defined by normalizer | Allows optional facts without inventing a value |
| secrets / raw payload | prohibited | Snapshot is safe to package and inspect |

The v1 condition vocabulary is: `clear`, `partly-cloudy`, `cloudy`, `fog`, `light-rain`, `rain`, `snow`, `storm`, `wind`, and `unknown`. The renderer maps this code to a small static icon / pin treatment. `conditionLabel` is display text and may be localized later; it must not control rendering logic.

### 4.4 Snapshot-state display contract

The MVP's system-status vocabulary is intentionally textual. It communicates scene readiness, not PC health.

```json
{
  "schemaVersion": "1.0",
  "observationMode": "OBSERVATION MODE",
  "systemState": "SYSTEM READY",
  "weatherState": "WEATHER SNAPSHOT LOADED",
  "lastUpdatedLabel": "LAST UPDATED 21:00 JST"
}
```

**Decision.** This object is *derived presentation data*, not independently persisted source-of-truth data:

- `observationMode` and `systemState` come from constants or validated settings.
- `weatherState` derives from snapshot availability and origin.
- `lastUpdatedLabel` derives from `freshness.lastSuccessfulUpdate` using the configured display locale/time zone.
- A renderer may use status text such as `CACHED SNAPSHOT · CHECK LATER` when a retained provider snapshot is stale. It must never show a hardware warning in MVP.

### 4.5 Settings contract

```json
{
  "$schema": "./schemas/wallpaper.settings.v1.schema.json",
  "schemaVersion": "1.0",
  "locale": "en-US",
  "clockTimeZone": "Asia/Tokyo",
  "cities": ["tokyo-jp", "london-gb", "new-york-us"],
  "activeCityStrategy": "round-robin",
  "cityRotationMinutes": 25,
  "motionPreference": "host-default",
  "signalPattern": "orbital-01",
  "lastUpdatedFormat": "short"
}
```

| Setting | Validation | MVP behavior |
| --- | --- | --- |
| `locale` | BCP 47 language tag | Controls date and number formatting only; initial design language remains English |
| `clockTimeZone` | valid IANA zone | Top Status Band local clock |
| `cities` | exactly 3 unique IDs matching the snapshot | Determines City Index order and rotation order |
| `activeCityStrategy` | only `round-robin` in v1 | Keeps transitions predictable |
| `cityRotationMinutes` | integer 20–30 | Low-frequency city transition cadence |
| `motionPreference` | `host-default`, `full`, `reduced` | User/host motion override |
| `signalPattern` | controlled static pattern ID | Selects predefined SVG trace only |
| `lastUpdatedFormat` | `short` only in v1 | Keeps Support Rail density bounded |

**Open Question.** Whether Lively's property system should override these settings in the MVP is an integration decision. The JSON contract should exist regardless; unsupported or malformed host input must be ignored in favor of validated defaults.

## 5. Freshness, error, and fallback semantics

### 5.1 Principles

**Fact.** A retained snapshot with a visible `Last updated` marker is preferable to a broken screen.  
**Decision.** Layout availability and data availability are separate. The scene must always render a complete static composition, even when no provider data is available.

### 5.2 State machine

```mermaid
stateDiagram-v2
  [*] --> SampleReady
  SampleReady --> ProviderFresh: future provider validates new snapshot
  ProviderFresh --> ProviderStale: refresh age exceeds policy or refresh fails
  ProviderStale --> ProviderFresh: next validated refresh succeeds
  ProviderStale --> SampleReady: no retained provider snapshot; approved sample available
  ProviderFresh --> Unavailable: no valid retained data and no sample artifact
  Unavailable --> SampleReady: packaged sample becomes available
```

| Canonical state | Trigger | Renderer behavior | Permitted status wording |
| --- | --- | --- | --- |
| `sample` | MVP bundled fixture is valid | Full scene, normal city rotation, no network implication | `WEATHER SNAPSHOT LOADED` or `SAMPLE SNAPSHOT` |
| `fresh` | Future provider snapshot validates within policy | Full scene, normal city rotation | `WEATHER SNAPSHOT LOADED` |
| `stale` | Last-known-good provider snapshot exceeds freshness policy or refresh fails | Keep snapshot and city rotation; reduce confidence emphasis; show real last update | `CACHED SNAPSHOT · LAST UPDATED …` |
| `unavailable` | No valid retained snapshot and no valid sample | Render static Globe shell with three configured placeholder pins only if settings can validate; otherwise render neutral non-city composition | `OBSERVATION DATA UNAVAILABLE` |
| `invalid` (internal) | Schema/normalization rejects input | Do not expose invalid object; use last-known-good then sample then unavailable | Same as resulting fallback state |

**Decision.** The renderer must never fabricate weather values, timestamps, city names, or an implied successful refresh. A fallback fixture must carry `snapshotOrigin: "sample"` and be visually distinguishable only through honest status text, not a disruptive error card.

### 5.3 Refresh policy

| Data / event | Owner | MVP cadence | Future starting policy | Failure handling |
| --- | --- | --- | --- | --- |
| Bundled weather fixture | build process | immutable for a release | N/A | use internal in-memory fallback |
| Weather provider refresh | future Application Core | none | propose 30 minutes, configurable only after validation | retain last known good; exponential retry policy belongs to host |
| City visual rotation | Wallpaper Core | 20–30 minutes | same | select next valid city; no API call |
| Clock and freshness text | Wallpaper Core | minute boundary | same | recompute from current snapshot / `now` |
| Settings | host/Application Core | startup only | explicit user save / host message | retain last validated settings |

**Proposal.** A future refresh policy can use a 30-minute nominal cadence with capped retry backoff. The numeric freshness threshold must be selected with the actual weather provider, rate limits, and host wake behavior; it is not an MVP dependency.

## 6. Rendering data flow

### 6.1 Initialization

1. Host creates the local wallpaper surface.
2. Wallpaper Core loads validated default settings and asks its injected `SnapshotSource` for a canonical snapshot.
3. For MVP, `SnapshotSource` returns the bundled fixture after local validation; no external request occurs.
4. Wallpaper Core derives `SceneViewModel` (active city, labels, status text, freshness class, motion mode).
5. It renders the static composition first; only after the initial paint may it schedule an optional one-time Materialize event.

### 6.2 Snapshot update

1. Application Core receives raw data from a provider or a local fixture.
2. It normalizes provider-specific fields to `WeatherSnapshot`.
3. It validates schema and domain constraints.
4. Only a valid snapshot atomically replaces the current last-known-good snapshot.
5. Wallpaper Core receives a complete replacement object, derives a new view model, and schedules at most one relevant finite transition.

**Decision.** Partial provider responses never stream into visual components. A city is shown from one internally consistent snapshot version, not a mixture of old and new data.

### 6.3 Renderer adapter interface

```ts
interface SnapshotSource {
  getCurrent(): Promise<WeatherSnapshot>;
  subscribe?(listener: (snapshot: WeatherSnapshot) => void): () => void;
}

interface SettingsSource {
  getCurrent(): Promise<WallpaperSettings>;
  subscribe?(listener: (settings: WallpaperSettings) => void): () => void;
}
```

The optional `subscribe` deliberately supports both modes:

- MVP: `getCurrent()` only, backed by bundled assets; no hot update channel is required.
- Future host: `subscribe()` delivers a fully validated replacement snapshot/settings object.

## 7. Security and privacy boundaries

| Boundary | MVP rule | Future rule |
| --- | --- | --- |
| Network | No network dependency and no renderer weather request | Provider access is host/Application Core only, over an approved HTTPS client |
| Location | Three selected cities are explicit configuration; no device geolocation | Ask for an explicit feature decision before any automatic location capability |
| System data | No CPU/memory/battery/process/window collection | Require a separate privacy and purpose design before collection |
| Secrets | No API key, token, account ID, or credential in code, fixture, settings, screenshots, or repository | Store only in host-controlled protected configuration; never expose to renderer |
| Snapshot data | City weather and timestamps are low-sensitivity local display data | Define retention and deletion behavior before persistent caches are enabled |
| Telemetry | No analytics, remote logging, or error reporting | Opt-in/notice, destination, payload, retention, and deletion policy required before introduction |
| Asset use | Background is an independent asset, not the reference screenshot | Preserve source/license metadata before public distribution |

**Decision.** The MVP is privacy-minimal by architecture: it has no account, no telemetry, no live API, no automatic location, and no real PC metrics.

## 8. Future Windows Host / MSIX migration path

### 8.1 Preserve the seam, not a premature implementation

**Proposal.** Once visual MVP acceptance is complete, a Windows Host can take over tasks Lively does not need to solve in the MVP: scheduled provider refresh, persistent cache, settings UI, system integrations, robust lifecycle signaling, and package installation.

| Existing MVP artifact | Future Windows Host responsibility | Compatibility requirement |
| --- | --- | --- |
| Wallpaper Core HTML/CSS/JS/SVG | Host existing renderer in a Windows web surface or port only the host adapter | Preserve `WeatherSnapshot`, `WallpaperSettings`, and `HostPresentationState` contracts |
| Bundled fixture | Replace source with cache-backed `SnapshotSource` | Renderer sees a full normalized snapshot, never raw provider JSON |
| Static settings JSON | Settings UI writes validated values | Invalid settings do not reach renderer |
| Lively lifecycle behavior | Explicit pause/resume/reduced-motion messages | No replay of elapsed visual events |
| Manual background asset | MSIX asset management and update policy | Same safe-zone / negative-space contract |

### 8.2 Migration gates

No Windows Host/MSIX work should start until the following are explicit decisions:

1. Whether the personal wallpaper becomes a distributable product.
2. Which provider and licensing terms apply to weather data and background assets.
3. Whether a Windows web surface is acceptable for performance and packaging.
4. Cache location, retention, and cleanup behavior.
5. Whether any system metrics are worth their privacy and reliability cost.
6. How Lively-like full-screen/battery behavior will be replicated.

## 9. Testable acceptance checks

| Area | Check | Expected result |
| --- | --- | --- |
| Schema | Validate a normal three-city sample | Accepted and all three pins/rows resolve |
| Schema | Duplicate city ID, invalid coordinate, unsupported condition code, malformed timestamp | Rejected before renderer; fallback selected |
| Renderer isolation | Search/render test proves no provider URL, token, or raw-provider key is referenced by renderer | Renderer remains provider-agnostic |
| Offline MVP | Start with no network | Complete sample-based observation scene renders |
| Stale fallback | Supply an expired cached snapshot | Globe remains intact and uses truthful `LAST UPDATED` status |
| Unavailable fallback | Supply no valid snapshot and no valid sample | Neutral complete composition renders; no broken UI or fabricated values |
| Lifecycle | Pause/hidden state during a city transition | Event cancels safely; resume renders current state without replay sequence |
| Reduced motion | Enable reduced setting | No Sweep/Bloom/Depth Shift; city content changes directly |
| Performance | Observe idle scene in Lively at baseline laptop resolution | No always-on animation loop; only minute/event timers are active |
| Responsiveness | 1920×1200 and 1920×1080 | Data contract does not force layout overflow; Screen Layout reflow rules remain intact |

## 10. Open questions for Work integration

| ID | Open Question | Why it matters | Suggested owner / timing |
| --- | --- | --- | --- |
| D-ARC-01 | MVP defaults are Tokyo, London, and New York, ordered `tokyo-jp`, `london-gb`, `new-york-us`. | Fixes fixture, pin positions, names, and time zones | Work integrated decision |
| D-ARC-02 | MVP displays only one local clock in `Asia/Tokyo`; selected-city local time is deferred. | Keeps Top Status and Hero density within the approved layout | Work integrated decision |
| D-ARC-03 | MVP uses `WEATHER SNAPSHOT LOADED` as the normal loaded-state label; `SAMPLE SNAPSHOT` remains optional development-only wording. | Preserves the approved state vocabulary without falsely claiming live data | Work integrated decision |
| OQ-ARC-04 | Is a Lively property/settings bridge in MVP worth validating, or is packaged JSON sufficient? | Affects runtime adapter and test scope | Codex feasibility review |
| OQ-ARC-05 | Which local asset access mechanism works reliably in the target Lively packaging mode? | `fetch()`/file-origin assumptions must not leak into implementation | Codex feasibility review / spike |
| OQ-ARC-06 | What future weather provider, license, refresh limit, and attribution apply? | Required before any live data implementation | Work after visual MVP |
| OQ-ARC-07 | What exact lifecycle signal can Lively expose to page JS beyond browser visibility? | Determines precision of pause/resume adapter | Codex feasibility review / spike |
| OQ-ARC-08 | Will the future Host retain a web renderer, and if so which Windows web surface? | Determines packaging and host bridge design | Work before Windows Host phase |

## 11. Feasibility risks, dependencies, and self-review

### 11.1 Risks and dependencies

| Risk / dependency | Impact | Mitigation / required validation |
| --- | --- | --- |
| Lively package/local-file behavior may not permit the assumed JSON-loading pattern | MVP may fail to load a separate fixture at runtime | Use an injected `SnapshotSource`; test bundled import, inline fixture, and any supported Lively property mechanism before committing to a loader |
| Lively may pause the render surface without a complete page-level lifecycle notification | Scheduler can retain stale timer intent | Design treats host state as optional/unknown; on any visible initialization it recomputes state and never replays elapsed events |
| SVG world map asset licensing and quality | Globe may be visually weak or non-distributable | Select/license a compatible simplified map before public release; use a temporary authored fixture for the personal MVP |
| Time-zone support varies by runtime | City-local time formatting could fail in an older embedded engine | Validate target engine `Intl`/IANA support; fall back to configured local clock only if needed |
| A future weather API can introduce keys, CORS, rate limits, and attribution | Violates the renderer isolation if shortcuts are taken | Keep provider adapter outside renderer; do a separate provider/host decision before live weather |
| Visual motion code can accidentally add continuous loops | Violates low-resource concept | Enforce finite CSS animations/timers and profile idle CPU/GPU in Lively |
| Background asset ignores safe-zone contract | Good architecture still produces an unusable desktop | Make Screen Layout negative-space checks part of background acceptance |

### 11.2 Self-review

| Review criterion | Result |
| --- | --- |
| Keeps Wallpaper Core, Application Core, Data Providers, and Host separate | Yes; renderer only consumes canonical read-only snapshot/settings and host state. |
| Preserves Lively HTML/CSS/JS/SVG MVP and no real metric requirement | Yes; MVP source is a bundled sample fixture and status text is derived, not hardware telemetry. |
| Avoids direct weather API dependence in rendering components | Yes; provider contract terminates at Application Core normalization. |
| Defines JSON schema examples, settings, stale/error/fallback semantics, ownership, cadence, security, and privacy | Yes; Sections 4–7 define these explicitly. |
| Clarifies Lively vs Core lifecycle boundary | Yes; Lively owns pause policy, Core owns conservative recovery and no backlog replay. Exact integration signals remain an explicit open question. |
| Preserves future Windows Host/MSIX option without prematurely choosing implementation | Yes; stable contracts and migration gates are defined, while host technology remains open. |
| Avoids changing approved Concept or Screen Layout decisions | Yes; this draft inherits their hero, safe-zone, and MVP constraints without amending them. |

## 12. Work integration record

**Integration action completed:** this document is the Architecture/Data Contracts input for the Wave 1 baseline. OQ-ARC-04, OQ-ARC-05, and OQ-ARC-07 are explicit Codex feasibility-review questions rather than MVP commitments.

**Git publication policy:** Work has approved this content. Codex may publish it only through an explicit Work handoff that names the target branch, paths, and permitted change scope.
