# Screen Layout v2

**Status:** Project-owner approved / 2026-07-25

This document supersedes only the single-Hero occupancy rule in `screen-layout-v1.md`. All v1 coordinates, Safe Zones, layers, and 16:10/16:9 semantic reflow remain unchanged.

## Shared Hero envelope

Weather Globe, Astro Clock, System Pulse, and App Constellation share the existing Hero Observation Zone. Weather Globe is primary/default. Exactly one panel is readable at a time; a finite handoff may briefly expose outgoing and incoming panels.

Every Hero panel must remain inside the existing envelope in both 1920×1200 and 1920×1080 layouts. Hidden panels must not affect layout or enter Desktop Icon or Taskbar Safe Zones.

Support Rail, Top Status Band, Information Flow Band, background layers, and Safe Zone coordinates remain unchanged. Neural Stream is confined to Information Flow Band.

## Scene Recomposition overlay

The project-owner-approved [Scene Recomposition decision](decisions/mvp-scene-recomposition-v1.md) supersedes the requirement that all four visual panels occupy the same on-screen rectangle. It does not supersede Safe Zone coordinates or the one-readable-Hero semantic rule.

- World Observation uses the central midground for Weather and the upper/deeper central plane for Astro.
- Digital Operations uses a receding right-side plane for System and App.
- Information Flow uses the lower foreground as a shallow projection surface.
- Active content may expand within the approved non-Safe-Zone scene canvas. Non-active panels may remain as low-alpha, non-readable ambient instruments.
- Non-active panels remain `aria-hidden`, inert, pointer-disabled, and timer-free; ambient visibility does not grant semantic Hero status.
- 16:10 and 16:9 retain their existing Safe Zones and use independent position/scale tokens for scene balance.
