# Work Decision — Controlled MVP Phase 1 Early Start v1

**Status:** Approved decision / 2026-07-24  
**Decision ID:** WD-MVP-01  
**Authority:** Work and project owner

## Decision

MVP Phase 1 implementation is authorized to begin on `feature/mvp-phase-1` before formal Design Freeze.

This is a controlled early-start decision. It authorizes implementation and implementation-based validation only. It does not authorize Design Freeze, merging `design/v1` into `main`, merging any current Draft PR, changing approved design documents, or expanding MVP scope.

## Basis

The Lively validation spike has demonstrated the core implementation assumptions on the target PC:

- packaged HTML wallpaper import and startup;
- relative packaged JSON loading;
- validated in-memory fallback for invalid and missing JSON;
- explicit Reduced Motion suppression;
- finite Full Motion Sweep start and settlement;
- Lively pause and resume callback handling with direct no-replay reconciliation.

## Scope

Phase 1 implements the approved Wallpaper Core and the sole MVP Hero, the 2D/2.5D SVG/CSS Weather Globe. It uses the approved bundled sample snapshot and does not add live weather APIs, real system metrics, WebGL, a 3D engine, video, a persistent rendering loop, Windows Host work, or MSIX work.

## Remaining validation

Long-duration lifecycle conditions, performance measurement, and final resolution-specific Safe Zone evidence remain required before Design Freeze or release acceptance. They will be run against the implementation artifact where possible.
