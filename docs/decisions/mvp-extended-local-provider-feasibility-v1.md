# MVP Extended Phase 8.5 — Local Provider Feasibility

**Status:** Project-owner approved / 2026-07-28
**Decision ID:** PO-MVP-09

## Authorized evaluation

Evaluate non-elevated, one-shot Windows PowerShell writers for independent System and App prototype contracts. The proof of concept may collect local data only into ignored `runtime/`, must use atomic validated writes, and must not connect to Wallpaper Core or replace fixtures.

## Result

Both prototypes generated valid JSON without external modules, packages, APIs, network access, or administrator privileges. Failure injection preserved the last valid output. Ten-run measurements showed bounded one-shot execution, with environment-specific results documented in [Local Provider Feasibility v1](../local-provider-feasibility-v1.md).

## MVP adoption decision

The project owner adopts option 1 for MVP:

- System Pulse remains fixture-based.
- App Constellation remains fixture-based.
- No Local Provider Integration Phase is added before MVP Baseline Freeze.
- PowerShell output is not connected to Wallpaper Core.
- Scheduled Task installation and resident PowerShell operation are not product requirements.

The PoC is technically feasible; this decision is not a failure finding. Fixture data is retained because the current MVP value does not justify the additional integration, installation, removal, consent, and stale-data complexity.

## Retained post-MVP direction

The PoC scripts, prototype schemas, performance evidence, and failure-path evidence remain design assets. App Provider adoption is postponed. A System-only Provider may be reconsidered post-MVP with explicit opt-in, while a dedicated Windows Host is the preferred long-term product boundary. PowerShell one-shot execution remains available for development, diagnostics, and technical validation; resident PowerShell is not adopted.

Extended Phase 9 Integration Finish is the next phase.
