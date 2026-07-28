# Codex Handoff v2

**Status:** Project-owner approved / 2026-07-25

This handoff supersedes the active-governance and implementation-order portions of `wave1-codex-handoff.md` and `work-codex-governance-v1.md`. Those files remain historical.

## Operating model

The project owner decides. Chat structures discussion and reviews. Codex formalizes approved decisions, implements, validates, packages, and publishes Draft PRs. GitHub is the source of truth.

Codex may organize approved text, maintain links, and record v1/v2 supersession without further approval. It must stop and ask the project owner when an unapproved material scope, design, Safe Zone, Data Contract, provider, cache, dependency, or architectural decision is required.

## Current execution order

Implement Extended Phases 4–8, conduct Provider feasibility, perform one Integration Finish, complete Acceptance, then request owner approval for MVP Baseline Freeze. Do not Ready, Approve, Merge, or Freeze autonomously.

Repository-wide implementation rules are in `/AGENTS.md`.

## Phase 5 implementation boundary

Implement only the fixture System Pulse, three-Hero resolver, semantic field state, test-only query override, validation evidence, and package. Phase 5 introduced the `Hero cadence` Lively property; its former 1-minute Validation behavior is superseded by the Phase 6 boundary below. Do not add real system telemetry, App Constellation, Neural Stream, full Carousel, provider processes, other Lively properties, or new dependencies. Preserve the Weather, Astro, Safe Zone, provider/cache, lifecycle, and finite-motion contracts.

## Phase 6 implementation boundary

Implement only the fixture App Constellation, four-Hero resolver, App semantic field state, test-only App query override, validation evidence, and package. App nodes and edges must be visibly simulated workflow data and must not imply real running applications, processes, traffic, or communication.

Do not add real application discovery, provider processes, Neural Stream, Holo Message expansion, full Carousel polish, new Lively properties, or dependencies. Preserve Weather, Astro, System, Safe Zones, provider/cache, all non-Hero cadences, lifecycle, and finite-motion contracts.

Normal Hero cadence remains `weather → astro → weather → system → weather → app` with 10-minute slots. Validation uses `weather → astro → system → app` with 15-second slots and a 60-second cycle. A property change directly reconciles the current Tokyo-time slot; query Hero override takes priority and missed handoffs never replay.

## Phase 7 implementation boundary

Complete only the internal lightweight Panel Carousel for the existing four Heroes. Centralize panel identity, label, activation render/start, and deactivation stop in a small registry; unify finite handoff settle/swap/recovery; enforce hidden-panel stop and one-readable-Hero semantics; preserve Normal, Validation, query override, event priority, and all non-Hero cadences.

Do not add a Hero, user control, visible carousel wheel, new data, visual redesign, transition style, dependency, framework, or provider. Record timer/DOM/SVG/package and available process-memory checkpoints. Leave brightness, density, spacing, typography, background fit, Hero visual parity, responsive visual balancing, and slot-ratio tuning to Phase 9.

## Phase 8 implementation boundary

Implement only the lightweight Neural Stream, four-Hero Holo Message library, one support-event arbiter, test-only support queries, validation evidence, and package. Neural uses three fixed synthetic Information Flow routes and no more than sixteen nodes/twenty edges. Holo uses deterministic candidates no longer than 52 characters and non-persistent recent-four dedupe.

Preserve all Hero visuals and schedules, Weather city/provider/cache behavior, Astro calculation, System/App fixtures, Safe Zones, Support Rail, Signal cadence, and Carousel registry contract. Do not add real network/process data, dynamic graphs, notifications, providers, dependencies, or Phase 9 visual finish.

## Phase 9 support-event review inputs

Installed-Lively review accepted the Phase 8 behavior while noting that Holo may read too faint or feel shorter than its measured duration, Neural/Signal passes may be too easy to miss, and Normal support events may be too infrequent. Phase 9 must evaluate these as separate variables:

- Normal event cadence;
- finite Neural and Signal motion duration;
- Holo dwell duration;
- opacity, brightness, and readability;
- the balance between discoverability, low load, and static-by-default behavior.

No target values are approved by this note. Codex must compare evidence and return any material cadence or motion-value proposal to the project owner before changing implementation.

## Phase 8.5 feasibility boundary

The one-shot PowerShell System/App prototype is evaluation tooling only. Do not connect it to Wallpaper Core, replace fixtures, register a Scheduled Task, run a resident provider, or select an adoption option without project-owner approval.

Feasibility evidence supports conditional consideration of a System-only opt-in provider. App remains fixture-first in the Codex recommendation. Any adoption requires a separate approved phase for output location, reader access, freshness semantics, consent, installation/removal, and security validation. Phase 9 support-event review inputs above remain intact and independent.
