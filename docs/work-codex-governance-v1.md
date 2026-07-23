# Work–Codex Governance v1

**Project:** Living Holographic Observatory / Futuristic Wall Paper  
**Repository:** `daigo-hrym/FuturisticWallPaper`  
**Status:** Approved operating model / 2026-07-23

## 1. Purpose and source of truth

GitHub is the formal asynchronous handoff surface between Work and Codex. Neither environment is assumed to share live conversation history or working memory.

| Record | Authority |
| --- | --- |
| Approved Markdown design documents, commit history, pull requests, issues, and review reports | Formal project record |
| Work chat / Subagent raw output | Working material only until Work integration and approval |
| Codex CLI conversation | Execution context only; not a design decision record |

No implementation-changing decision is valid solely because it appeared in an ephemeral chat.

## 2. Responsibilities

| Role | Owns | Does not own |
| --- | --- | --- |
| Work (Design Lead / Project Manager) | Design authorship, integration, terminology, scope, decisions, approval, Design Freeze | Direct Git publishing or unilateral implementation |
| Work Subagents | Bounded specialist drafts, self-review, dependency identification, Fact/Decision/Proposal/Open Question classification | GitHub commit/push; final design approval |
| Codex CLI | Repository setup, approved-document publishing, document validation, technical feasibility review, later implementation and tests | Changing approved design content or deciding scope |
| GitHub | Versioned source of truth, asynchronous review/handoff history | Replacing Work’s design authority |

## 3. Document states

| State | Meaning | Allowed editor |
| --- | --- | --- |
| Draft | Specialist or Work working material; not a technical implementation instruction | Assigned Subagent / Work |
| Integrated | Work has reconciled the drafts; awaiting Work approval | Work |
| Approved | Authoritative design content; may be published by Codex verbatim | Work approves; Codex formats only within the handoff allowance |
| Frozen | Baseline for implementation; changes require a recorded change decision | Work only |

## 4. Branch convention

| Branch | Purpose |
| --- | --- |
| `main` | Approved, integrated baseline |
| `design/v1` | Published approved design set before Design Freeze |
| `review/codex-feasibility-v1` | Codex feasibility-review work and report |
| `feature/mvp-phase-1` | Initial implementation after Design Freeze |
| `feature/mvp-phase-2` | Follow-on implementation |

## 5. Work → Codex publishing handoff

Every publishing request must contain:

1. An explicit list of **approved** files.
2. The exact target path for every file.
3. The target branch and expected base.
4. The requested commit message.
5. Whether content changes are prohibited, and which formatting-only changes are permitted.
6. A stop condition for ambiguous instructions, conflicting files, or unexpected repository state.

Codex must stop and report rather than silently resolve a substantive ambiguity. It may validate links, filenames, Markdown structure, JSON syntax, and duplicate paths; it must report any substantive defect separately.

## 6. Codex technical feasibility review

Codex reviews the approved design without editing it. It evaluates:

- Lively Wallpaper behavior and browser limitations.
- HTML/CSS/JavaScript/SVG feasibility.
- Local JSON access and data freshness constraints.
- Low-resource animation and visibility/sleep recovery behavior.
- Testability of performance and acceptance conditions.
- Migration boundaries for a Windows Host and MSIX.

Any blocker, design question, or proposed change is delivered as a review document or GitHub Issue. It must identify the impacted approved document and distinguish fact from recommendation.

## 7. Design Freeze flow

1. Work Subagents produce bounded drafts.
2. Work integrates and resolves cross-document conflicts.
3. Work approves the design-file set and issues a Codex publishing handoff.
4. Codex publishes the approved set to `design/v1` and validates the repository.
5. Codex creates the feasibility-review output on `review/codex-feasibility-v1`.
6. Work accepts, rejects, or incorporates the findings through recorded decisions.
7. Work resolves all material open questions and executes Design Freeze.
8. `design/v1` is merged into `main`; the `design-v1.0` baseline is fixed.
9. Codex begins `feature/mvp-phase-1` only from that frozen baseline.

## 8. Current Wave 1 boundary

Wave 1 drafts Component Catalog, Motion / Scene / Performance rules, and Architecture / Data Contracts. Subagents create no GitHub commits or pushes. Work integrates the drafts, then prepares the approved-file list and two Codex prompts: Git publishing and technical feasibility review.
