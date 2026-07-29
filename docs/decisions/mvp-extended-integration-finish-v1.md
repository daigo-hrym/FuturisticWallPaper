# MVP Extended Phase 9 — One Integration Finish

**Status:** Project-owner approved and implemented / 2026-07-29
**Decision ID:** PO-MVP-10

## Purpose

Unify the eight implemented lightweight MVP components into one Personal Observatory without adding features, data, providers, properties, dependencies, or Safe Zone changes. The project owner approved the Design Gate proposal and authorized its bounded runtime implementation.

## Proposed implementation boundary

- Adjust existing HTML/CSS/JS/SVG presentation and timing only.
- Preserve Weather as primary/default and exactly one readable Hero.
- Preserve Normal and Validation Hero schedules unless separately approved.
- Prefer style, position, and timing changes over new DOM/SVG elements.
- Perform one integration pass in this order: global hierarchy and spacing, Hero parity, Support Rail hierarchy, background fit, support-event readability/timing, responsive fit, regression/performance, then Lively review.

## Approved recommended profile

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

## Validation-specific Holo timing

Validation retains its 15-second Hero slots and five-second support-event offset. Holo uses a 0.5-second materialize, 6.5-second dwell, and 0.5-second dissolve, settling by 12.5 seconds and leaving 2.5 seconds before the next boundary. Neural remains 2.6 seconds.

## Implementation result

The approved finish uses existing DOM/SVG and timer ownership. It improves Astro/System/App parity, semantic fine-text readability, App edges and focus, System ring labels and simulated disclosure, Support Rail hierarchy, the existing background overlay, and support-event visibility. Weather size and form, schedules, Safe Zones, providers, fixtures, and contracts remain unchanged.

## Approved refinement

Installed validation identified bounded presentation defects rather than new scope. The project owner approved a refinement that:

- removes CSS scale from App node groups so it cannot override their SVG placement transform;
- uses the existing Astro shadow path as eight phase-specific filled terminator shapes, with opposite waxing/waning sides and no visible Full Moon terminator;
- strengthens only the finite Neural light pass to approximately 92% alpha and 2.4 stroke width while retaining its 2.6-second duration;
- staggers existing readout opacity within the four-second handoff without adding timers;
- reduces Astro disc/halo peak brightness modestly;
- shifts Holo materialization upward by two pixels without changing cadence or timing.

This refinement adds no DOM/SVG elements or timers and does not change schedules, Safe Zones, data, providers, fixtures, lifecycle, Reduced Motion, or no-replay behavior.

## Approved Visual Density Pass

The project owner approved a lightweight static-density refinement on 2026-07-30. The implementation:

- adds low-alpha Hero-specific calibration frames through CSS pseudo-elements inside the existing Hero envelope;
- enriches existing overlays with faint radial guides, structural lines, ticks, intersections, and distant architectural markers concentrated around the Hero/right-side field;
- clarifies Support Rail module plates, separators, indices, and status markers without changing its structure or information;
- enriches header/footer framing and introduces eight low-priority decorative pseudo-data labels;
- explicitly treats all pseudo-data as synthetic atmosphere rather than telemetry, warning, alert, or new factual information.

The pass is CSS-only. It adds no DOM/SVG element, timer, animation, finite-event tail, data source, persistence, Lively property, or contract. Hero schedules, support-event cadence, Weather city rotation, lifecycle, Reduced Motion, no-replay, Safe Zones, background PNGs, and all Hero geometry remain unchanged.
