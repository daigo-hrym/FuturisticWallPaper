# Decision — MVP Scope Reassessment v1

**Status:** Project-owner approved / 2026-07-25  
**Decision ID:** PO-MVP-02  
**Authority:** Project owner

## Context

The v1 baseline defined Weather Globe as the sole MVP Hero and deferred several original concept components. The owner formally requires all eight original components to have identifiable, reviewable, low-load forms before MVP completion.

## Decision

The MVP is split into:

1. **MVP Core — Weather Observatory**, implemented through Phase 3 and retained as the intermediate foundation.
2. **MVP Personal Observatory**, the final MVP line, adding lightweight Astro Clock, System Pulse, App Constellation, Neural Stream, expanded Holo Message, and CSS 2.5D Panel Carousel.

Weather Globe becomes the primary and default Hero, not the only Hero. Exactly one Hero remains readable at a time.

System Pulse and App Constellation begin with clearly labelled fixtures. A local PowerShell or Python JSON provider is evaluated before MVP Baseline Freeze; the project owner then chooses whether real local data enters the MVP.

Full 3D, precision astronomy, dedicated Windows/WebView2 Host, MSIX, Store work, interactive carousel, themes, multiple-wallpaper management, cloud backend, and public-product privacy/support/telemetry remain post-MVP.

## Governance

Work is no longer used. Project-owner decisions are organized in Chat and formalized by Codex in GitHub, which is the source of truth. Existing Work references remain historical and are interpreted according to `AGENTS.md` and `docs/codex-handoff-v2.md`.

## Superseded v1 decisions

This decision supersedes only the v1 statements that Weather Globe is the sole MVP Hero, that the other original Hero concepts are uniformly post-MVP, and that Work is the active approval authority. Safe Zones, Weather city rotation, lifecycle, motion, performance, Weather Snapshot, Open-Meteo, and cache decisions remain in force unless v2 explicitly says otherwise.

