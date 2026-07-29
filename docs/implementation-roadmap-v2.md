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
| Extended 9 | One Integration Finish | Visual balance, density, spacing, background fit, responsive fit, slot ratio, and separate support-event cadence/motion/dwell/readability evaluation; no features |
| Extended 10 | Acceptance | Lively, two resolutions, lifecycle, failure paths, 60-minute memory, 12-hour soak, idle/event performance |
| Baseline Freeze | Establish final MVP reference | Commit, ZIP/SHA, evidence, screenshots, constraints, tag |

Performance checks occur after each Hero, after Carousel completion, and during Acceptance. Lively checks occur at every implementation phase and final Acceptance.

**Current phase:** Extended 9 Integration Finish. Extended 8.5 feasibility and its adoption decision are complete: System and App remain fixture-based, and no Local Provider Integration Phase is scheduled before MVP Baseline Freeze.

Phase 9 must assess Normal event cadence, Neural/Signal finite duration, Holo dwell, and opacity/brightness/readability independently before judging their combined balance against low-load and static-by-default constraints. This roadmap sets no replacement values.

**Phase 9 Design Gate:** analysis and baseline evidence are complete in [MVP Integration Finish Audit v1](integration-finish-audit-v1.md). Runtime implementation remains blocked until the project owner approves or revises the Draft proposal and its concrete values.
