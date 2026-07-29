# MVP Integration Finish Audit v1

**Status:** Recommended profile approved and implemented / 2026-07-29

## Scope and evidence

This audit reviews the Base runtime at commit `6321ec60ae09ff9cb5f0e046532e0cf0406e97ad`. Fresh headless settled/support screenshots were captured at 1920×1200 and 1920×1080. Transition images were carried forward from Phase 7 because Phase 8/8.5 did not alter Carousel runtime; their provenance is recorded in the local evidence folder.

Evidence: `runtime/evidence/mvp-extended-integration-finish-v1/design-gate/`.

The Design Gate baseline did not change runtime. The subsequent approved implementation changes only `wallpaper/styles.css`, `wallpaper/app.js`, and documentation; assets, fixtures, contracts, schedules, providers, properties, and Safe Zones remain unchanged.

## Visual audit

| Area | Rating | Finding | Proposed finish |
| --- | --- | --- | --- |
| Global Hero focus | Accept | Eye lands on the center-right Hero; calm icon zone works. | Preserve Hero zone and Safe Zones. |
| Support Rail competition | Refine | Rail aligns with a bright architectural column and can compete with non-Weather Heroes. | Reduce module background/line prominence slightly; preserve structure and readable state. |
| Background integration | Refine | Image and UI share palette, but the lower-right cyan floor and rail column can read as a separate bright layer. | Adjust existing overlays only: modest local attenuation behind rail/readouts; no image replacement. |
| Palette | Accept | Cyan/blue structure with restrained amber state accents is coherent. | Normalize only outlier opacities; do not add colors. |
| Fine text/lines | Material issue | 8–10 px labels at 28–46% alpha disappear at desktop viewing distance. | Increase selected semantic labels to 10–11 px equivalent and/or 55–68% alpha without increasing content. |
| Dashboard risk | Accept | Large calm zones and one-Hero rule prevent dashboard density. | Do not add cards, values, or persistent animation. |
| Static default | Accept | Settled scenes are static; events are finite. | Preserve timer and arbitration model. |
| Weather | Accept | Globe is clearly primary and has the strongest silhouette and contrast. | Retain size; slightly reduce competing rail/background brightness rather than enlarging Globe. |
| Astro | Refine | Moon/time hierarchy is clear, but its visual footprint is smaller and lower-contrast than Weather. | Increase existing dial/readout presence within its envelope by a small percentage; preserve lunar-clock shape. |
| System | Refine | Ring meaning is encoded correctly, but low-alpha labels/tracks make values harder to parse at distance. | Raise ring labels and simulated disclosure contrast; do not change data or ring semantics. |
| App | Material issue | Nodes read as a workflow field, but 8 px labels and fine edges are too faint; focus is clearest only near the screen. | Increase node-label/edge contrast and active-node separation using existing elements. |
| Holo Message | Material issue | Current 44% color alpha makes the message nearly absent; 7.6 seconds feels shorter. | Increase text contrast and dwell independently; retain one message and 52-character limit. |
| Neural/Signal | Refine | Passes are finite and low-load but too brief/faint for incidental discovery. | Lengthen finite passes and strengthen stroke/glow modestly; keep full stop afterward. |

## Hero comparison

| Hero | Current strength | Current weakness | Proposed adjustment |
| --- | --- | --- | --- |
| Weather | Strongest silhouette; readable city/temperature hierarchy | Rail/background can compete on the right | Preserve Hero; attenuate surrounding layers slightly |
| Astro | Clear moon, time, phase order | Smaller perceived mass and faint supporting labels | Small scale/contrast parity adjustment inside existing envelope |
| System | Distinct Core and metric-colored arcs | Simulated/profile and ring identifiers are faint | Increase semantic label/readout contrast only |
| App | Distinct graph silhouette and focus node | Node labels/edges fade into background | Increase label/edge contrast and active-node hierarchy |

## Layout comparison

Values are the current CSS contracts; measurements are viewport-relative and rounded.

| Metric | 1920×1200 | 1920×1080 | Assessment |
| --- | ---: | ---: | --- |
| Hero bounding box | x=600, y=190, w=900, h=740 | x=560, y=150, w=910, h=684 | Safe and semantically reflowed |
| Hero visual center | (1050, 560) | (1015, 492) | 16:9 shifts left/up appropriately |
| Weather max visual size | 600×600 | 520×520 | Primary silhouette |
| Astro/System/App max size | ≈576×576 | 480×480 | 8–17% smaller than Weather |
| Hero-to-Rail gap | ≈48 px | ≈30 px | 16:9 needs careful internal readout fit |
| Top band to Hero | ≈82–90 px | ≈66–84 px | Accept |
| Hero to field-label band | ≈80–107 px | ≈54–70 px | 16:9 tighter but clear |
| Icon Safe Zone to Hero | 264 px | 240 px | No intersection |
| Primary title | clamp 25–43 px | ≈42 px at 1920 | Accept |
| Primary value | clamp 16–26 px | ≈26 px | Accept |
| Small semantic labels | 8–11 px | 8–11 px | Refine contrast/selected size |
| Major Hero strokes | 1–2.8 px; System tracks 5–7 px | same non-scaling stroke | Accept |
| Low-priority opacity | 13–46% common | same | Some semantic text is too faint |

Safe Zone coordinates remain unchanged. Proposed layout work stays inside each Hero and existing rail/flow envelopes.

## Support-event alternatives

| Variable | Current | Conservative | Recommended | Prominent |
| --- | ---: | ---: | ---: | ---: |
| Holo cadence | 7 min | 6 min | 5 min | 4 min |
| Neural cadence | 11 min | 10 min | 8 min | 7 min |
| Signal cadence | 12 min | 11 min | 10 min | 9 min |
| Neural light pass | 1.8 s | 2.2 s | 2.6 s | 3.0 s |
| Signal Accent | ≈2.0 s | 2.4 s | 2.8 s | 3.2 s |
| Holo materialize | 0.8 s | 0.7 s | 0.7 s | 0.6 s |
| Holo dwell | 6.0 s | 6.5 s | 8.0 s | 8.4 s |
| Holo dissolve | 0.8 s | 0.8 s | 0.9 s | 1.0 s |
| Holo total | 7.6 s | 8.0 s | 9.6 s | 10.0 s |
| Holo text alpha | 44% | 56% | 64% | 72% |
| Neural light alpha/width | 68% / 1.7 | 72% / 1.9 | 80% / 2.1 | 88% / 2.3 |
| Signal alpha/width | 45% / 2.0 | 52% / 2.1 | 62% / 2.2 | 70% / 2.4 |

Recommended is the best balance: it remains predominantly static, leaves minutes between events, stays below 10 seconds per event, and improves incidental discoverability. Conservative may remain too easy to miss. Prominent is suitable only if Lively review still finds Recommended too subtle.

All profiles preserve one finite scene event, handoff priority, dropped conflicts, no replay, `setTimeout` scheduling, and complete post-event settlement.

## Hero schedule evaluation

Retain the current Normal schedule. Weather's 50% share establishes the approved primary/default identity and periodically resets the scene between specialist Heroes. Reducing Weather to one-third would improve variety but weaken that identity; increasing it would make the extended MVP components too difficult to encounter. Validate one complete hour after visual parity before considering any ratio change.

Validation remains a test schedule only and should not inform perceived Normal pacing.

## Performance impact

| Proposal | DOM/SVG | Timers | CPU/GPU/memory risk | Lifecycle and Reduced Motion |
| --- | --- | --- | --- | --- |
| Hierarchy/spacing/contrast | No increase | None | Negligible; avoid larger blur/filter radii | No behavioral change |
| Hero parity | No increase | None | Low; transforms remain settled/static | Existing direct settle |
| Rail/background fit | No increase | None | Low if gradients/opacity are reused | No behavioral change |
| Longer finite support motion | No increase | Existing timer count unchanged | Low, bounded GPU work for up to 3.2 s | Clear/settle on pause/hidden; suppress Neural in Reduced Motion |
| Holo dwell/contrast | No increase | Existing timer count unchanged | Negligible dwell cost; static text | Direct display/dismiss in Reduced Motion |
| Responsive fit | No increase | None | Negligible | Same semantics |

The Recommended durations settle well before the next 15-second Validation slot. No proposal requires continuous layout, DOM mutation, rendering loop, framework, or dependency.

## Implementation plan after approval

1. Global hierarchy and spacing: tune existing opacity and spacing tokens.
2. Hero visual parity: align perceived mass/readout hierarchy without changing Hero identity.
3. Support Rail hierarchy: lower competition while retaining Weather semantic state.
4. Background fit: tune existing overlays only.
5. Support-event readability/timing: implement one approved profile.
6. Responsive fit: verify internal 16:10/16:9 reflow.
7. Regression/performance: static checks, timer inventory, headless comparison, process checkpoint.
8. Lively review: full Normal cycle, Validation, Reduced Motion, pause/resume, and both resolutions.

## Implementation comparison

| Area | Before | After |
| --- | --- | --- |
| Weather | Primary geometry and hierarchy | Unchanged; competing rail/background layers attenuated |
| Astro | Smaller perceived mass, faint secondary labels | Existing dial/readout modestly strengthened inside the envelope |
| System | Correct rings with faint identifiers/disclosure | Ring labels, metrics, and simulated disclosure made readable |
| App | Faint 8 px node labels and fine edges | 10 px labels, stronger workflow edges, clearer active focus |
| Support Rail | Could compete with specialist Heroes | Existing module/border opacity reduced; non-Weather dim strengthened |
| Background | Bright right-side architecture | Existing overlay adds local attenuation; PNG unchanged |
| Holo | 7-minute cadence, 7.6 seconds, 44% text alpha | 5-minute cadence, 9.6 seconds Normal / 7.5 seconds Validation, 64% alpha |
| Neural | 11 minutes, 1.8 seconds, 68% / 1.7 | 8 minutes, 2.6 seconds, 80% / 2.1 |
| Signal | 12 minutes, about 2 seconds, 45% / 2.0 | 10 minutes, 2.8 seconds, 62% / 2.2 |

DOM start-tag count remains 248 and SVG shape count remains 80. Timer ownership/count is unchanged: three Normal support boundary reservations or one Validation support reservation; Astro owns one minute-boundary visual timer only while active, while Weather/System/App own none. Static source checks confirm finite settlement and 2.5 seconds of Validation Holo boundary margin.

Headless Edge initialized and captured all Heroes at both approved resolutions. Reference process-tree samples showed approximately 734.6 MiB Working Set at idle, 743.1 MiB during Holo, 739.2 MiB during Neural, and 752.4 MiB during the separate Signal capture harness. These are environment-specific aggregate samples, not acceptance thresholds. Installed-Lively CPU/GPU/memory, pause/resume, and long-duration tests remain `NOT RUN`.
