# Acceptance Criteria v2

**Status:** Project-owner approved / 2026-07-25

This document extends v1 acceptance from Weather-only Core to Personal Observatory.

## Global

- All eight lightweight components are identifiable and reviewable.
- Weather is primary/default and exactly one Hero is readable.
- Safe Zones pass coordinate/DOM/SVG/screenshot-mask checks at 1920×1200 and 1920×1080.
- No continuous render loop, repeating visual interval, infinite CSS animation, WebGL, video, external library, or unapproved dependency.
- Hidden/pause/resume paths directly reconcile current semantic state without replay.
- Reduced Motion directly settles within 500 ms.

## Phase 4

- Hero schedule is `weather → weather → astro`, 10-minute slots from Tokyo midnight.
- Weather city schedule remains independent at 25 minutes.
- Astro shows Tokyo time without seconds, date, one of eight moon phases, approximate illumination, and a short label, no more than four factual values.
- Astro updates on activation and minute boundary only while active; hidden Astro has no visual timer.
- Handoff is finite and no longer than 4.5 seconds.
- Astro failure preserves its shell, shows unavailable without fabricated values, and permits direct Weather recovery.

## Final Acceptance

Record Lively smoke tests, lifecycle tests, network/cache/fallback tests, comparative idle/event CPU/GPU/memory, 60-minute memory observation, 12-hour soak, and resolution screenshots. Unexecuted environment-specific tests are `NOT RUN`, never inferred PASS.

