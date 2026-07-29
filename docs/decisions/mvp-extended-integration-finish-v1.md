# MVP Extended Phase 9 — One Integration Finish

**Status:** Draft proposal; project-owner approval required / 2026-07-29
**Decision ID:** PO-MVP-10-DRAFT

## Purpose

Unify the eight implemented lightweight MVP components into one Personal Observatory without adding features, data, providers, properties, dependencies, or Safe Zone changes. This Design Gate authorizes analysis and evidence only. It does not authorize runtime changes or freeze the proposed values below.

## Proposed implementation boundary

- Adjust existing HTML/CSS/JS/SVG presentation and timing only.
- Preserve Weather as primary/default and exactly one readable Hero.
- Preserve Normal and Validation Hero schedules unless separately approved.
- Prefer style, position, and timing changes over new DOM/SVG elements.
- Perform one integration pass in this order: global hierarchy and spacing, Hero parity, Support Rail hierarchy, background fit, support-event readability/timing, responsive fit, regression/performance, then Lively review.

## Draft recommended profile

Subject to project-owner approval:

- Holo cadence: 5 minutes.
- Neural cadence: 8 minutes.
- Signal cadence: 10 minutes.
- Neural light pass: 2.6 seconds.
- Signal Accent: 2.8 seconds.
- Holo: 0.7-second materialize, 8-second dwell, 0.9-second dissolve; 9.6 seconds total.
- Raise Holo effective text contrast from the current 44% color alpha toward 64%.
- Raise Neural light stroke visibility from 68%/1.7 to approximately 80%/2.1.
- Raise Signal accent visibility from 45%/2.0 to approximately 62%/2.2.

These remain finite, mutually arbitrated events. They do not authorize continuous motion, replay, or changed priority.

## Schedule proposal

Keep Normal `weather → astro → weather → system → weather → app`, 10-minute slots, 60-minute cycle, and 50% Weather share. Keep Validation `weather → astro → system → app`, 15-second slots. Reconsider slot ratio only after visual parity and a full-cycle Lively review; no schedule change is proposed at this gate.

## Approval required

The project owner must approve, modify, or reject:

1. the Recommended support-event profile;
2. the proposed Hero, Support Rail, background-fit, and responsive adjustments in the audit;
3. retaining the current Hero schedules;
4. proceeding with runtime implementation in this Draft PR.
