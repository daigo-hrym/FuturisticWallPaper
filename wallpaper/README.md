# Living Holographic Observatory — MVP Phase 1

Local, offline-complete Lively Wallpaper package for the approved Phase 1 Weather Globe scene.

## Import

1. Create a ZIP whose root contains `LivelyInfo.json`, `index.html`, `styles.css`, `app.js`, `LivelyProperties.json`, and `assets/`.
2. Add the ZIP from Lively Wallpaper.
3. Select WebView2 and use the Lively property panel only if the motion preference needs an explicit override.

## Runtime behavior

- Loads `assets/weather.snapshot.v1.json` and validates the canonical three-city sample.
- Falls back to an equivalent validated in-memory sample if the packaged JSON is missing or invalid.
- Derives Tokyo → London → New York from the current Tokyo local-day slot every 25 minutes.
- Gives each city a deterministic static Signal Trace and one 2-second trace accent during city changes.
- Runs independent Signal Accents only on future 12-minute boundaries, without overlapping another scene event.
- Runs deterministic Holo Messages only on future 7-minute boundaries: 1.2-second materialize, 45-second dwell, and 1.2-second dissolve.
- Discards hidden or paused event boundaries and schedules only future events after resume.
- Uses only finite CSS motion and reconciles directly after pause, sleep, or visibility recovery.
- Makes no network request and displays no real system metrics.

## Remaining acceptance work

Long-duration lifecycle tests, blank-wallpaper performance comparison, and final 1920×1200 / 1920×1080 Safe Zone evidence remain required before Design Freeze or release acceptance.
