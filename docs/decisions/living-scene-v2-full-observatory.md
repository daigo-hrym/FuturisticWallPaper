# Living Scene V2 — Full Observatory

**Status:** Project-owner approved; preview implemented / 2026-07-30

## Decision

Living Holographic Observatory replaces the former single-readable-Hero schedule with a persistent six-module living scene: Weather Globe, Astro Clock, System Pulse, App Constellation, Orbital Traffic, and Holo Terrain.

Every module is visible, accessibility-exposed, and readable in a compact state. One module is Focused and expands secondary detail, projection light, and finite motion. Weather remains the default Focus and visual anchor.

This decision supersedes the static-first, hidden/inert non-active panel, 10-minute Hero-slot, and single-readable-Hero rules in earlier v2 documents and phase decisions. Weather city rotation, providers, cache, calculations, fixture boundaries, lifecycle, Safe Zones, and no-replay remain unchanged.

## Normal Living Scene

- Focus changes after a seeded 20–40 second delay.
- Weather has 25% selection weight; each other module has 15%.
- The same module cannot receive Focus consecutively.
- A seeded, cooldown-aware orchestrator requests one finite micro-motion every 5–10 seconds.
- A module has a 20–45 second cooldown, the same event cannot occur within the recent three events, and Information Flow receives approximately 25% of selections.
- Focus transition outranks micro-motion. A conflict is dropped and never replayed.

## Validation

Validation uses an eight-second deterministic Focus step and a two-second micro-motion request. The six modules complete a 48-second Focus cycle. Query overrides and `sceneSeed` are non-persistent and take precedence for deterministic review.

## Resource boundary

Finite CSS animation and recursive future `setTimeout` scheduling are approved. Continuous `requestAnimationFrame`, `setInterval`, infinite CSS animation, Canvas/WebGL/video, mouse tracking, continuous parallax, frameworks, packages, and per-frame DOM mutation remain prohibited. Reduced Motion suppresses micro-motion and settles Focus within 500 ms.

## Fixture and asset gates

Orbital Traffic and Holo Terrain use independent validated fixture contracts with explicit `SIMULATED` disclosure. Invalid inputs preserve an unavailable shell and fabricate no values.

## Preview implementation record

The preview implements six persistent compact modules, one Focus class, seeded Focus selection, cooldown-aware micro-motion, lifecycle/no-replay handling, two independent fixture sources, test seed/mode overrides, and production-art slots. Normal uses 20–40 second Focus delays and 5–10 second motion delays. Validation uses an eight-second Focus step and a two-second motion request.

The code-native Globe, Moon, Orbital instrument, and Terrain diorama remain fallbacks. Visual completion awaits the asset handoff documented in `docs/asset-requests/living-scene-v2-art-assets.md`.

Transparent production art for Weather globes, Moon surface, Orbital instrument, and Holo Terrain diorama is not yet supplied. Runtime provides asset slots and code-native fallback shells only. The preview is therefore **VISUAL PREVIEW — ASSET PENDING**. Fallback shells are not final visual assets.
