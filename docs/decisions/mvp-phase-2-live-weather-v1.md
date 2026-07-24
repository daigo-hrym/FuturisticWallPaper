# Work Decision — MVP Phase 2 Live Weather v1

**Status:** Approved decision / 2026-07-24
**Authority:** Work and project owner

## Decision

MVP Phase 2 obtains live weather for the fixed three-city set: Tokyo, London, and New York.

Open-Meteo Forecast API is the approved provider. The implementation uses no API key, credentials, user location, or real system metrics. It obtains at least temperature, weather code, acquisition time, and city time-zone information.

The existing normalized Weather Snapshot v1 internal data shape remains unchanged. A provider response is normalized and validated before use and is never passed directly to the UI.

Only valid live snapshots may be stored in `localStorage`. Stored data is limited to the fixed three-city weather, acquisition time, and source information; no personal information is stored.

On startup and recovery, a valid local cache is available first. A cache younger than 30 minutes prevents a new request. When the cache is at least 30 minutes old, an update may be attempted only while visible and not paused. Hidden or paused state stops communication and update timers. Recovery does not replay missed updates and attempts at most one update when needed.

Failure fallback order is the latest valid local cache, then the existing bundled fixture. Fixture fallback keeps the wallpaper operating normally.

The approved Tokyo → London → New York order, 25-minute rotation, and Tokyo local-midnight epoch remain unchanged. Existing layout, Safe Zones, colors, Globe size, Support Rail, and event frequency remain unchanged.

Status text reflects the resolved weather source using calm wording such as `LIVE WEATHER LOADED`, `CACHED SNAPSHOT LOADED`, `WEATHER SNAPSHOT FALLBACK`, and `LAST UPDATED`. It does not display CPU, memory, GPU, battery, or other real system metrics.

Live snapshot replacement directly recomputes the current city slot and settled visual state. It does not replay or continuously trigger Hero, Signal, or Information Flow events.
