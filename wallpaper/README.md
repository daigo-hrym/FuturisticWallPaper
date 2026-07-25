# Living Holographic Observatory — MVP Phase 2

Lively Wallpaper package for the approved Weather Globe scene with safe live-weather snapshots and an offline-complete fallback.

The Environmental Atmosphere uses separate approved static background PNGs for 16:10 and 16:9 display. The images contain no UI or Weather Globe artwork.

## Import

1. Create a ZIP whose root contains `LivelyInfo.json`, `index.html`, `styles.css`, `app.js`, `LivelyProperties.json`, and `assets/`.
2. Add the ZIP from Lively Wallpaper.
3. Select WebView2 and use the Lively property panel only if the motion preference needs an explicit override.

## Runtime behavior

- Uses Open-Meteo for the fixed Tokyo, London, and New York coordinates without an API key, geolocation, or user data.
- Normalizes and validates provider responses before replacing the canonical Weather Snapshot v1.
- Uses a valid local cache first; snapshots younger than 30 minutes suppress network refresh.
- Attempts at most one refresh when stale and visible/running, then falls back through valid cache to the bundled fixture.
- Stops refresh timers and aborts an active request while hidden or paused; recovery never replays missed updates.
- Derives Tokyo → London → New York from the current Tokyo local-day slot every 25 minutes.
- Gives each city a deterministic static Signal Trace and one 2-second trace accent during city changes.
- Runs independent Signal Accents only on future 12-minute boundaries, without overlapping another scene event.
- Runs deterministic Holo Messages only on future 7-minute boundaries: 1.2-second materialize, 45-second dwell, and 1.2-second dissolve.
- Discards hidden or paused event boundaries and schedules only future events after resume.
- Uses only finite CSS motion and reconciles directly after pause, sleep, or visibility recovery.
- Sends only the three fixed coordinates and requested weather fields to Open-Meteo and displays no real system metrics.
- Weather data is provided by Open-Meteo.

## Remaining acceptance work

Long-duration lifecycle tests, blank-wallpaper performance comparison, and final 1920×1200 / 1920×1080 Safe Zone evidence remain required before Design Freeze or release acceptance.
