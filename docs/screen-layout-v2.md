# Screen Layout v2

**Status:** Project-owner approved / 2026-07-25

This document supersedes only the single-Hero occupancy rule in `screen-layout-v1.md`. All v1 coordinates, Safe Zones, layers, and 16:10/16:9 semantic reflow remain unchanged.

## Shared Hero envelope

Weather Globe, Astro Clock, System Pulse, and App Constellation share the existing Hero Observation Zone. Weather Globe is primary/default. Exactly one panel is readable at a time; a finite handoff may briefly expose outgoing and incoming panels.

Every Hero panel must remain inside the existing envelope in both 1920×1200 and 1920×1080 layouts. Hidden panels must not affect layout or enter Desktop Icon or Taskbar Safe Zones.

Support Rail, Top Status Band, Information Flow Band, background layers, and Safe Zone coordinates remain unchanged. Neural Stream is confined to Information Flow Band.

