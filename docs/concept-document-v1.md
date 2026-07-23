# Concept Document v1 — Living Holographic Observatory

**Status:** Approved Wave 1 design baseline / 2026-07-23  
**Working project name:** Living Holographic Observatory (LHO)  
**Repository candidate:** `living-holographic-observatory`

## 1. One-sentence concept

An almost-still personal observation deck for Windows: ordinary local data is transformed into a refined blue-transparent holographic world that occasionally comes alive with short, deliberate motion.

## 2. World and design intent

LHO is not a dashboard and not a game UI. It is the quiet command room of a future personal computer: a dark spatial environment in which weather, system state, time, and abstract signals appear as instruments of observation.

The screen should feel **calm while idle, then briefly reveal that it is alive**. The most important effect is contrast: a largely motionless field makes a two-to-five-second sweep, bloom, or panel transition feel meaningful rather than noisy.

The current reference image establishes the emotional direction—deep navy/black space, thin cyan holographic surfaces, restrained violet and warm highlights, cities/nature/cosmos/data coexisting at one scale. It is a visual reference, not a layout template. Desktop icons and the taskbar visible in the screenshot are not part of the wallpaper artwork.

## 3. Purpose

1. Give the user's Windows desktop a distinctive, future-facing atmosphere without the cost of a conventional video wallpaper.
2. Turn small amounts of useful local information into a visually rich, believable observation system.
3. Establish a modular HTML/CSS/JavaScript Wallpaper Core that can begin in Lively Wallpaper and later be hosted by a Windows app or MSIX package.

## 4. Target user and use scenes

**Primary user:** the project owner, working on a 14-inch Windows 11 PC, normally with desktop icons on the left and the taskbar at the bottom.

**Primary scenes:**

- Returning to the desktop between focused work sessions.
- Catching a quiet visual update rather than monitoring a live dashboard.
- Using the PC on AC power or battery without accepting continuous high resource usage.
- Showing a personal, cinematic desktop during a break or when the screen is idle.

The initial composition must be responsive for 16:10 and 16:9. At the 14-inch WUXGA baseline (1920×1200), reserve a quiet left icon zone and a bottom taskbar-safe zone; no essential text or controls may be placed there.

## 5. Intended experience

The viewer should feel the following sequence:

1. **Arrival:** a still, deep observation space feels premium and uncluttered.
2. **Discovery:** a single legible hero panel suggests that the space has a current purpose.
3. **Recognition:** one familiar fact—local time or a city’s weather—anchors the scene.
4. **Revelation:** at an infrequent moment, a precise sweep, scan, or panel depth shift activates.
5. **Afterglow:** the display returns to near-stillness with a subtly changed state, never asking for attention.

## 6. Definition of “futuristic”

Future feeling comes from **orchestration**, not from filling every pixel with neon UI.

- **Material:** dark space; translucent glass-like planes; thin cyan edge light; small quantities of violet and warm amber.
- **Information:** factual data plus coherent abstract telemetry, presented as a shared observation language.
- **Depth:** layered 2.5D panels, quiet parallax-like hierarchy, and controlled focal depth rather than a 3D engine.
- **Motion:** a small vocabulary of deliberate actions—Sweep, Bloom, Pulse, Scan, Orbit, Depth Shift, Materialize, Dissolve.
- **Restraint:** only one hero event normally occurs at a time. All decoration supports the focal event.

Avoid cyberpunk signage, permanent equalizer motion, dense unreadable panels, game HUD conventions, and alerts that imply an action the user must take.

## 7. Design principles

1. **One hero, supporting context.** One panel owns the scene; other elements are ambient or recessed.
2. **Factual anchor + poetic telemetry.** Each scene contains one understandable fact and may add abstract supporting detail.
3. **Static by default.** Motion is an exception and communicates a state transition.
4. **Quiet hierarchy.** Low-contrast decoration, medium-contrast support panels, and a single high-contrast focal point.
5. **Layered, not crowded.** Reuse a small number of visual primitives—rings, grids, pins, traces, labels, thin frames.
6. **Motion has a cause.** Every animation maps to a scheduled rotation, data refresh, or scene transition.
7. **Display and acquisition are separate.** Wallpaper Core consumes normalized snapshots and never knows a provider-specific API.
8. **Graceful staleness.** A retained snapshot with a visible `Last updated` marker is better than a broken screen.
9. **Battery and focus are respected.** Full-screen applications and low-power states reduce or stop nonessential presentation.

## 8. Personal-use scope (initial product)

The first product is a local Lively Wallpaper scene. It uses a static authored background plus DOM/SVG overlay panels, sample JSON first, and short scheduled animation bursts.

### In scope for the MVP

- A responsive single-scene observation deck with a visually intentional focal region.
- Current time/date and a non-metric system status vocabulary: `SYSTEM READY`, `OBSERVATION MODE`, `WEATHER SNAPSHOT LOADED`, and `LAST UPDATED`.
- Simplified Weather Globe / map panel using three-city sample `weather.json`: a lightweight SVG / circular-mask / world-map / latitude-longitude-grid / city-pin composition that appears globe-like through CSS 2D/2.5D transforms, without a 3D engine.
- City rotation every 20–30 minutes without an API call during the rotation.
- Signal Waves with a small predefined pattern set.
- Holo Message and one frame Sweep treatment.
- A deliberately simple hero-panel depth transition, not a full carousel engine.
- Animation scheduler, overlap prevention, sample-data fallback, and baseline performance measurement in Lively Wallpaper.

### Deliberately deferred

- Live CPU/memory/app-window collection and any other real system metrics.
- App Constellation and full Astro Clock.
- Real-time or 3D globe rendering.
- A custom Windows host, settings UI, MSIX packaging, Store publication, accounts, cloud sync, or backend.
- Multiple visual themes and continuous animation modes.

## 9. Future public-version scope

If the local experience proves valuable, later versions may add a Windows Host for data collection, settings, scheduling, automatic weather refresh, idle/full-screen detection, and MSIX delivery. Public release is a separate product decision: it requires asset licensing, privacy design, support, configuration UX, reliability handling, and performance targets beyond the personal MVP.

Lively Wallpaper is expected to handle primary battery and full-screen pause behavior. Wallpaper Core remains responsible for reduced-motion presentation, clean recovery when it becomes visible again, and recomputing the current state instead of replaying elapsed events after a pause or sleep recovery. The precise host/Core contract is deferred to Architecture.

## 10. Non-goals

- It must not become a productivity dashboard, live monitoring console, screensaver, full-screen video, or game.
- It must not depend on a network connection to remain visually complete.
- It must not continuously redraw the full screen or run an always-on `requestAnimationFrame` loop.
- It must not simulate urgent warnings from ordinary PC metrics.
- It must not promise scientific accuracy for the astronomy-inspired layer.
- It must not copy the reference wallpaper’s specific composition or embed desktop UI captured in the reference screenshot. The supplied wallpaper remains a mood reference only; an independent background asset will be selected or authored only after the Screen Layout is fixed.

## 11. Success conditions

The MVP succeeds when all of the following are true:

- At a glance, it reads as a coherent high-end personal observation space rather than a set of unrelated widgets.
- The viewer can identify the active city or time within a few seconds, while decorative data remains secondary.
- A transition feels intentional and premium at low frequency; it never feels like an idle advertisement.
- The display remains mostly static, preserves desktop usability, and behaves responsibly on battery/full-screen use.
- The architecture can replace sample snapshots with local providers without changing component rendering contracts.
- A later implementer can build Phase 1 from the design documents without inventing core design decisions.

## 12. Major risks and design responses

| Risk | Design response |
| --- | --- |
| The scene becomes visually noisy. | Enforce one hero panel, a three-level hierarchy, and a maximum of one ambient motion event at normal times. |
| “Futuristic” becomes cheap neon/game UI. | Use transparent surfaces, fine lines, sparse warm accents, and meaningful motion rather than more labels or glow. |
| Lively/HTML cannot access PC data directly. | Keep the initial scene sample-data based; add a separate provider/host bridge only after the visual MVP works. |
| Weather/API failure breaks the scene. | Cache normalized snapshots and mark staleness; never let provider state control layout availability. |
| Animation harms battery or focus. | Use scheduled finite animations, cancellable timers, and pause/reduced modes. |
| The supplied reference is only a screenshot. | Treat it as a visual brief. Use an independently authored background or a separately supplied clean source image for any distributed build. |
| 14-inch desktop UI obscures content. | Use responsive safe zones; keep key content clear of left icons and the taskbar. |

## 13. Working decisions carried into the next design step

- Technical project/repository name: **Living Holographic Observatory**.
- MVP visual grammar: cyan holograms on deep navy, limited violet/amber accents, SVG/DOM panels, static background.
- MVP narrative: **Global weather observation is the hero; time, signal wave, and system text are its supporting instruments.**
- MVP system status is textual rather than metric-driven; real CPU, memory, battery, storage, and app data are future-phase concerns.
- Weather Globe is a light 2D/2.5D holographic illusion, never a real-time 3D globe.
- First layout target: 1920×1200 (16:10), with a deliberate adaptation for 1920×1080 (16:9).
- The next document is **Screen Layout v1**, which will define the hero zone, desktop safe zones, panel depth, and the exact role of each screen region before detailed component design.
