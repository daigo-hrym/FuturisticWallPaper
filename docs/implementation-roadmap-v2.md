# Implementation Roadmap v2

**Status:** Project-owner approved / 2026-07-25

This roadmap supersedes the v1 sequence that closed MVP after Weather-only implementation.

| Phase | Purpose | Completion and acceptance |
| --- | --- | --- |
| Core through Phase 3 | Weather Observatory foundation | Existing Weather, lifecycle, responsive layout, live/cache/fallback, finite support events, static background, package |
| Scope Revision | Formalize v2 and Chat/Codex governance | v2 documents, decision log, index, and `AGENTS.md` committed |
| Extended 4 | Astro Clock and two-panel resolver | Local Astro view model; temporary 20/10 schedule; bounded/reduced/no-replay handoff; both resolutions |
| Extended 5 | System Pulse fixture | Three rings, max three fixture values, simulated label, source seam |
| Extended 6 | App Constellation fixture | Max 7 nodes/12 edges, fixed positions, active fixture node, source seam |
| Extended 7 | Complete lightweight Carousel | Four-Hero 60-minute schedule, hidden-panel stop, direct recovery |
| Extended 8 | Neural Stream and Holo Message integration | Bounded routes/messages and event arbitration |
| Extended 8.5 | Local Provider feasibility | Completed: one-shot PowerShell System/App prototypes, atomic validation, performance/privacy evidence, and owner decision to retain both fixtures for MVP |
| Extended 9 | One Integration Finish | Implemented: visual balance, density, spacing, background fit, responsive fit, and approved support-event cadence/motion/dwell/readability profile; no features |
| Scene Recomposition | Reframe the completed MVP as a 2.5D Personal Observatory | Implemented: three spatial areas, ambient non-active instruments, foreground/midground/background separation, unchanged runtime contracts |
| Static Observatory Environment | Rebuild the spatial presentation against the approved depth mock | Implemented and art-integrated: owner-supplied Background/Ambient/Midground/Atmosphere/Foreground layers anchor the runtime Heroes and Information Flow; SVG line-art remains retained but undisplayed |
| Extended 10 | Acceptance | Lively, two resolutions, lifecycle, failure paths, 60-minute memory, 12-hour soak, idle/event performance |
| Baseline Freeze | Establish final MVP reference | Commit, ZIP/SHA, evidence, screenshots, constraints, tag |

Performance checks occur after each Hero, after Carousel completion, and during Acceptance. Lively checks occur at every implementation phase and final Acceptance.

**Current phase:** Static Observatory Environment Build, Scene Art Integration, and Scene Art Direction Refinement implemented; proceed to project-owner/Lively visual review, then Extended 10 Acceptance. These changes replaced and aligned the scene presentation, not its data or scheduling contracts. Extended 8.5 remains complete: System and App remain fixture-based, and no Local Provider Integration Phase is scheduled before MVP Baseline Freeze.

Phase 9 independently assessed Normal event cadence, Neural/Signal finite duration, Holo dwell, and opacity/brightness/readability. The project owner approved the Recommended profile: 5/8/10-minute Holo/Neural/Signal cadence, 2.6/2.8-second Neural/Signal motion, and 0.7/8.0/0.9-second Normal Holo timing.

**Phase 9 Design Gate:** approved and implemented. Baseline, implementation comparison, timing, and performance evidence are recorded in [MVP Integration Finish Audit v1](integration-finish-audit-v1.md) and the ignored runtime evidence package.
