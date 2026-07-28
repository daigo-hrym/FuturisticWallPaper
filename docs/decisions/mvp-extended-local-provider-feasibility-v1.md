# MVP Extended Phase 8.5 — Local Provider Feasibility

**Status:** Feasibility completed; adoption decision pending / 2026-07-28  
**Decision ID:** PO-MVP-09

## Authorized evaluation

Evaluate non-elevated, one-shot Windows PowerShell writers for independent System and App prototype contracts. The proof of concept may collect local data only into ignored `runtime/`, must use atomic validated writes, and must not connect to Wallpaper Core or replace fixtures.

## Result

Both prototypes generated valid JSON without external modules, packages, APIs, network access, or administrator privileges. Failure injection preserved the last valid output. Ten-run measurements showed bounded one-shot execution, with environment-specific results documented in [Local Provider Feasibility v1](../local-provider-feasibility-v1.md).

## Recommendation, not final decision

Codex recommends option 2: retain the App fixture and consider an opt-in, user-scoped, ten-minute one-shot System Provider for MVP only after a separate integration-path approval. Do not adopt a resident PowerShell process. The external JSON location, installation/removal workflow, explicit consent, and Wallpaper Core reader boundary remain unresolved and are not authorized by this record.

The project owner makes the final adoption decision.
