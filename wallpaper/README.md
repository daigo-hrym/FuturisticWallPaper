# Living Holographic Observatory — MVP Extended Phase 4

Lively Wallpaper package for the Weather Observatory foundation, lightweight Astro Clock, and two-panel Hero Resolver.

Phase 5 extends the package with a fixture-only System Pulse Hero. CPU, memory, and battery samples are always labelled `SYSTEM SNAPSHOT // SIMULATED`; they are not device telemetry. Real local providers remain a Phase 8.5 feasibility decision.

The Environmental Atmosphere uses separate approved static background PNGs for 16:10 and 16:9 display. The static images contain no UI or Weather Globe artwork.

## Import

1. Create a ZIP whose root contains `LivelyInfo.json`, `index.html`, `styles.css`, `app.js`, `LivelyProperties.json`, and `assets/`.
2. Add the ZIP from Lively Wallpaper.
3. Select WebView2 and use the Lively property panel only if motion preference needs an explicit override.

## Runtime behavior

- Uses Open-Meteo for fixed Tokyo, London, and New York coordinates without an API key, geolocation, or user data.
- Normalizes and validates provider responses before replacing Weather Snapshot v1.
- Uses a valid local cache first; snapshots younger than 30 minutes suppress network refresh.
- Attempts at most one refresh when stale and visible/running, then falls back through valid cache to the bundled fixture.
- Stops refresh timers and aborts an active request while hidden or paused; recovery never replays missed updates.
- Derives Tokyo → London → New York from the Tokyo local-day slot every 25 minutes.
- Resolves the active Hero independently from Tokyo local midnight in 10-minute slots: Weather, Weather, then Astro.
- Keeps Weather as the primary/default Hero and exactly one readable Hero after each finite handoff.
- Calculates the Astro Clock locally from Asia/Tokyo time and an average synodic month. Values are presentation estimates, not scientific observations.
- Shows Tokyo time without seconds, Tokyo date, one of eight moon phases, and approximate illumination.
- Presents Astro as a lunar phase instrument with an eight-marker phase track rather than a planetary orbit model.
- Switches the lower field label directly between `LHO // WEATHER FIELD` and `LHO // ASTRO FIELD`.
- Retains Weather semantic state during Astro display while lowering the visual emphasis of City Index and Weather load-state text.
- Updates Astro time only on minute boundaries while Astro is active. Hidden Astro has no dedicated timer.
- Uses a 4-second finite CSS Depth Shift for full motion and directly settles the current Hero for Reduced Motion.
- Retains deterministic city Signal Traces, bounded accents, and bounded Weather Holo Messages; Weather messages are suppressed while Astro is active.
- Uses only finite CSS motion and reconciles current Hero, city, and Astro state directly after pause, sleep, or visibility recovery.
- Sends only the three fixed coordinates and requested weather fields to Open-Meteo and displays no real system metrics.

## Lively manual validation

1. Import the package, confirm Weather and Astro remain inside the existing Hero envelope at 1920×1200 and 1920×1080, and capture each active state.
2. Pause or hide the wallpaper across a 10-minute Hero boundary, resume it, and confirm it directly shows the current Hero and current Weather city without replaying missed handoffs.
3. Select Reduced Motion, cross a Hero boundary, and confirm the final panel appears directly without finite motion.

Lively pause/resume, long-boundary timing, process performance, and screenshots remain `NOT RUN` until performed in the installed Lively environment.

## Remaining acceptance work

Long-duration lifecycle tests, blank-wallpaper performance comparison, final Safe Zone evidence, 60-minute memory observation, and 12-hour soak remain required before MVP Baseline Freeze.
