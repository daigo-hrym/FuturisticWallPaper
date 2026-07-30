# MVP Static Observatory Environment Build v1

**Status:** Project-owner approved and implemented / 2026-07-30
**Decision ID:** PO-MVP-12

## Decision

Rebuild the current recomposed scene as an immersive static observatory environment, using `docs/references/lho-depth-floating-observatory-mock-v1.png` as the visual source of truth for composition and depth.

The reference image is not a runtime background. Its baked text and UI are not shipped. The implementation instead uses lightweight, local, static environment assets and the existing runtime modules.

## Approved scene

- Far Field: observatory dome, ceiling arcs, distant city and columns, stars, and floating terrain.
- Midground: a large Weather projection stage, suspended Astro support, right-side System/App platforms, and connecting floor architecture.
- Foreground: a broad projected Information Flow console containing Neural, Signal, and transient Holo output.
- Weather remains the primary and default Hero.
- Astro, System, and App occupy distinct heights, depths, and angles.
- Exactly one Hero remains readable; non-active modules are visible ambient instruments but remain `aria-hidden`, inert, pointer-disabled, animation-free, and timer-free.

The 16:10 and 16:9 compositions use separate Far, Mid, and Foreground assets. The left Desktop Icon Safe Zone and bottom Taskbar Safe Zone remain approved quiet regions.

## Runtime boundary

This phase changes scene composition, static environment assets, placement, depth, and color balance only. It does not change Weather/Open-Meteo/cache behavior, the 25-minute city rotation, Astro calculation, System/App fixtures, Hero or Validation schedules, lifecycle reconciliation, event arbitration, Reduced Motion, or Lively properties.

No continuous animation, `requestAnimationFrame`, `setInterval`, Canvas, WebGL, video, dependency, framework, provider, API, or mouse-tracking behavior is introduced.

## Acceptance

The result must read immediately as a rebuilt three-layer observatory: a large central projection stage, an upper suspended Astro instrument, angled System/App instruments at different right-side depths, a foreground console, and visible distant architecture. Cyan/blue remains dominant with restrained violet and amber accents. The left icon region remains dark and functional.

## Implementation record

Implemented as six local static SVG assets under `wallpaper/assets/environment/`, with independent 16:10 and 16:9 Far, Mid, and Foreground compositions. Three fixed HTML scene layers select these assets through CSS. The previous background PNG files remain retained but are not displayed.

The existing four panels were repositioned without changing their data or lifecycle logic. Weather uses the largest central stage; Astro occupies the suspended upper instrument; System and App occupy separate angled right planes; Signal, Neural, and Holo share the foreground console. Browser initialization and direct Hero views passed at 1920×1200 and 1920×1080.

## Approved Scene Art integration

The project owner supplied five completed Scene Art Parts under `docs/parts/`. They replace the displayed line-art environment with a raster-led observatory while the six SVG environment files remain retained history and are no longer referenced at runtime.

Runtime derivatives live under `wallpaper/assets/scene-art/`. Background, ambient worlds, midground structures, and foreground console retain the supplied pixels. The atmosphere source contained a filename label in its disposable bottom margin; only its runtime derivative clears that bottom region to transparency. The source remains unchanged.

The z-order is Background, Ambient Floating Worlds, Midground Structures, runtime Heroes, Atmosphere, split Foreground Console base/front lip, Information Flow runtime, then Header/Support Rail. The split console keeps its projection surface behind Hero content while its front lip remains physically forward. All scheduling, data, lifecycle, accessibility, Safe Zone, and finite-event contracts remain unchanged.
