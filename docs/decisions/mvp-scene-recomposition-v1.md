# MVP Scene Recomposition v1

**Status:** Project-owner approved and implemented / 2026-07-30
**Decision ID:** PO-MVP-11

## Decision

Recompose the existing lightweight MVP as a 2.5D Personal Observatory scene. The phase changes spatial presentation, not product capability, data, cadence, or lifecycle.

The scene uses three visual areas:

1. **World Observation** — Weather Globe and Astro Clock in the central midground.
2. **Digital Operations** — System Pulse and App Constellation on a receding right-side plane.
3. **Information Flow** — Neural Stream, Signal Trace, and Holo Message on a lower foreground projection surface.

The active Hero remains the only readable Hero and Weather remains primary/default. Non-active Hero modules may remain visible as low-contrast, non-readable ambient instruments. They remain `aria-hidden`, inert, pointer-disabled, timer-free, and do not become additional semantic Heroes.

## Spatial contract

- Foreground, midground, and background must be visibly distinct.
- World Observation occupies the central midground. Astro sits visually above/deeper than Weather.
- System sits upper-right and App middle/lower-right with restrained perspective.
- Information Flow reads as a shallow projected table/floor surface in the lower foreground.
- Existing background PNGs remain distributable assets; CSS overlays provide stage rings, receding lines, columns, and ambient structures.
- Desktop Icon and Taskbar Safe Zones retain their approved coordinates and calm visual treatment.
- 1920x1200 and 1920x1080 use semantic reflow rather than whole-scene scaling.

## Runtime boundary

- Existing Hero registry, schedule, query overrides, lifecycle, Reduced Motion, pause/resume, direct recovery, and no-replay remain authoritative.
- Open-Meteo, cache/fallback, Weather city rotation, Astro calculation, System/App fixtures, and Local Provider decisions remain unchanged.
- No new Hero, data source, provider, API, Lively property, dependency, framework, Canvas, WebGL, video, `requestAnimationFrame`, `setInterval`, or infinite animation.
- Non-active ambient modules own no visual timer and do not periodically redraw.
- Motion remains finite and event-driven.

## Acceptance

- The settled composition reads as an observatory scene rather than a flat dashboard.
- Exactly one Hero remains readable while the other three are identifiable only as ambient spatial objects.
- All three scene areas remain inside approved non-Safe-Zone space at both target resolutions.
- Validation cadence, Reduced Motion, and direct lifecycle recovery remain intact.
- The Lively ZIP contains only wallpaper runtime files with `LivelyInfo.json` and `index.html` at its root.

## Implementation result

The runtime retains the existing four-Hero registry and renders each module once after its approved source is loaded. CSS positions Weather/Astro in the World plane, System/App in the angled Operations plane, and Signal/Neural/Holo on the foreground projection. Only the active panel exposes readout text; ambient panels remain low-alpha, `aria-hidden`, inert, pointer-disabled, and timer-free.

Five small static architecture elements and existing-layer pseudo-elements provide the stage arc, distant columns, floating silhouettes, and floor rings. They add no data and no animation. The existing 16:10/16:9 PNG pair, Safe Zones, runtime schedules, and lifecycle contracts remain unchanged.
