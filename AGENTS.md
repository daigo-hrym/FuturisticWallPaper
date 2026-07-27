# Living Holographic Observatory — Repository Rules

These rules apply to the entire repository.

## Authority and source of truth

- GitHub is the source of truth for design, decisions, scope, roadmap, acceptance criteria, implementation, validation, performance evidence, and phase baseline commits.
- The project owner makes final scope, design, roadmap, implementation-start, review, and MVP Baseline Freeze decisions.
- Chat prepares design discussion and review guidance but does not directly modify the repository.
- Codex maintains repository documents, implementation, validation, Git history, packages, and Draft pull requests.
- A material design decision not already approved must stop for project-owner confirmation.
- Never mark a pull request Ready, Approve, Merge, or Close unless the project owner explicitly directs it.

## Product invariants

- Static by default.
- Exactly one Hero may be readable at a time.
- Weather Globe is the primary and default Hero.
- Do not change approved Safe Zones without explicit project-owner approval.
- Do not add continuous `requestAnimationFrame`, continuous `setInterval`, infinite CSS animation, or continuous full-screen Canvas rendering.
- Do not add WebGL, a 3D engine, a large framework, or a package manager without explicit approval.
- Do not make a breaking Data Contract change.
- Do not change the Open-Meteo endpoint contract or cache policy without explicit approval.
- Do not add new MVP components beyond the approved eight-component lightweight MVP.
- Fixture or simulated data must be clearly labelled and must never be presented as real device telemetry.
- Test-only URL overrides must not persist state or alter normal scheduled runtime behavior.

## Documentation history

- Do not delete or overwrite v1 design documents.
- v2 documents must identify which v1 decisions they supersede.
- Older references to Work are historical. Read them as project-owner approval in Chat, Codex formalization in Git, or a question returned directly to the project owner.
