# Component Catalog v1 — Living Holographic Observatory

**Status:** Approved Wave 1 integrated design / 2026-07-23  
**Scope:** MVP component contract only  
**Depends on:** Concept Document v1; Screen Layout v1  
**Authority:** Work-integrated component contract. Technical feasibility assumptions remain subject to Codex review; changes require Work decision.

## 1. Purpose and catalog conventions

This catalog turns the approved scene into implementation-sized components without changing its visual hierarchy. The Weather Globe is the only MVP hero. All other components either establish quiet context, confirm the hero, or make a scheduled state change legible.

Each entry defines its own purpose, data boundary, visual grammar, state model, motion budget, failure behavior, and acceptance criteria. `MVP` means required for the first usable Lively scene; `Future` means explicitly excluded from MVP rather than partially implemented.

### Shared component rules

| Rule | Component implication |
| --- | --- |
| One hero only | No component other than `Weather Globe` may use Tier 1 contrast at rest. |
| Static by default | Components render a settled state and animate only after a scheduler-authorized event. |
| No live hardware telemetry | No MVP component requests CPU, memory, battery, storage, process, or window data. |
| Offline-complete scene | A retained or bundled snapshot must always produce a complete composition. |
| Safe-zone protection | No functional component, event endpoint, or readable label may enter the Desktop Icon Safe Zone or Taskbar Safe Zone. |
| Lightweight rendering | DOM, CSS, and SVG only; no WebGL, 3D engine, canvas redraw loop, or permanent `requestAnimationFrame`. |
| Reduced motion | All nonessential motion has a static equivalent; state is recomputed on resume rather than replayed. |

## 2. Component inventory and ownership

| ID | Component | MVP role | Primary layer / region | Priority | Dependencies |
| --- | --- | --- | --- | ---:| --- |
| C01 | Weather Globe | Sole hero and active-city observation instrument | Z30 / Hero Observation Zone | P0 | normalized weather snapshot; SVG assets; event scheduler |
| C02 | Active City Identity | Makes the current Globe reading immediately understandable | Z30 / Hero Observation Zone | P0 | C01 active-city state; localized display strings |
| C03 | City Index | Establishes the three-city system and active selection | Z20 / Support Rail | P0 | normalized weather snapshot; C01 active-city state |
| C04 | Snapshot State | Quiet textual freshness and readiness confirmation | Z20 / Support Rail; 16:9 City Index footer | P0 | snapshot metadata; configured state vocabulary |
| C05 | Signal Waves | Abstract, finite evidence of a living observation system | Z20, temporary Z40 / Support Rail | P1 | deterministic pattern library; event scheduler |
| C06 | Top Status Band | Time/date and low-demand observation context | Z20 / Top Status Band | P0 | local clock; configured textual state |
| C07 | Information Flow Band | Occasional Holo Message and short trace | Z20, temporary Z40 / Information Flow Band | P1 | message library; scheduler; current scene state |
| C08 | Environmental Atmosphere | Gives the static scene depth without becoming content | Z10 / non-protected periphery | P1 | background asset; optional deterministic static overlays |
| C09 | Foreground Event Treatments | Shared finite Sweep, Bloom, Pulse, Materialize, Dissolve, and Depth Shift presentation primitives | Z40 / event envelopes only | P0 | scheduler; target component geometry |
| C10 | Scene Scheduler and State Resolver | Prevents overlap, bounds motion, and produces a current settled scene after resume | nonvisual runtime service | P0 | clock; visibility/reduced-motion signals; C01–C09 state contracts |

`System Pulse`, `Astro Clock`, `App Constellation`, live system-metric modules, live weather acquisition, host bridge, and carousel behavior are **Future** components. They must not be represented as readable dormant MVP widgets.

## 3. Component contracts

### C01 — Weather Globe

| Field | Contract |
| --- | --- |
| Purpose | Present the active city’s weather in a single, immediately recognizable holographic observation object. It is the sole Tier 1 focal cluster. |
| Layer / position | Z30. Static bounds: x=730–1,390, y=240–900; nominal core 600×600 at x=760–1,360, y=270–870. Initialization and transition envelopes follow Screen Layout v1 and remain inside x=660–1,500, y=180–950. |
| Data source | A normalized three-city weather snapshot supplied as bundled/sample data for MVP. The renderer consumes the active city, all city coordinates, condition, temperature/forecast display value, and snapshot metadata; it does not call a weather provider. |
| Visible data | Active city name; condition mark/short condition; one temperature or forecast value; up to one small observation label; three city pins (only the active pin is bright). The Globe itself must never expose more than four factual values. |
| Visual grammar | SVG circular mask; flat world-map paths; latitude/longitude grid; 2–4px low-opacity perimeter ring; fine orbit rings; terminator-style radial/linear gradient; cyan main light with limited violet and amber emphasis. Partial brackets are allowed; a heavy rectangular card is not. |
| States | `settled`, `initializing`, `transitioning-out`, `transitioning-in`, `stale-settled`, `reduced-motion-settled`, `snapshot-unavailable`. `snapshot-unavailable` preserves the globe frame and uses a neutral configured observation state, not an error panel. |
| Allowed motion | Initial Materialize; finite CSS `transform` rotation/skew/scale to imply globe reacquisition; active-pin Pulse; label Dissolve/Bloom; one subtle Depth Shift. Never continuous orbit, shader animation, WebGL, or a continuous particle field. |
| Frequency / duration | Initialization once on first scene load: 2–3s. City switch: every 20–30min under normal conditions, 3–5s. Reacquire/Depth Shift: at most once between city rotations. No motion when reduced motion is active. |
| Fallback | Use the last valid normalized snapshot; if none exists, show a composed Globe with dim generic pins and `OBSERVATION MODE`/`SNAPSHOT PENDING` configured text. Layout and hero prominence remain intact. |
| Low-load guardrails | One static SVG tree; CSS transforms/opacity only during events; no animation timer while settled; update DOM labels only on resolved state change; no map reprojection or full-screen repaint. |
| Priority / release | P0 / MVP. Real 3D globe, real-time rendering, and data-provider integration are Future. |
| Dependencies | C02 for label presentation; C03 for coordinated active-city index; C04 for snapshot freshness; C09 for transition effects; C10 for timing and resume. |
| Acceptance criteria | 1) At rest it is the only Tier 1 cluster. 2) It visually reads as a globe using SVG/CSS without WebGL/3D libraries. 3) Its static and transition envelopes do not enter either protected zone or Support Rail. 4) Active city can be identified in under a few seconds. 5) A switch completes in 3–5s and returns to zero continuous animation. 6) A missing snapshot never removes the hero or produces broken layout. |

### C02 — Active City Identity

| Field | Contract |
| --- | --- |
| Purpose | Attach a human-readable weather reading to C01 without turning the hero into a dashboard. |
| Layer / position | Z30, inside the Hero Observation Zone and optically attached to the Globe. Preferred anchored zone: x=900–1,430, y=690–820; implementation may choose another in-envelope anchor if it preserves the 600×600 core and no overlap with C03. |
| Data source | C01 resolved active-city state and normalized display strings. |
| Visible data | City name (one line); condition (one short line/mark); one temperature or forecast value; optional `OBSERVATION // <city code>` label. Maximum two text lines plus one compact value. |
| Visual grammar | No card. Fine alignment line, dim label/city code, readable city name, one restrained condition glyph. City name may reach Tier 1 only as part of the Globe focal cluster; all other text is Tier 2. |
| States | `settled`, `outgoing`, `incoming`, `stale`, `placeholder`, `reduced-motion`. |
| Allowed motion | Dissolve outgoing text; Bloom/materialize incoming text; a 2–8px finite transform only. |
| Frequency / duration | Only with C01 initialization or city switch; 0.4–1.0s per label phase, within C01's 3–5s event. |
| Fallback | Render configured city placeholder or last valid city, never blank typography. If only a generic globe is available, use `GLOBAL OBSERVATION`. |
| Low-load guardrails | Text and icon swaps only; no typewriter, scrolling, or count-up animation. |
| Priority / release | P0 / MVP. Extended forecast cards and multi-day outlook are Future. |
| Dependencies | C01; C09; C10. |
| Acceptance criteria | 1) Presents no more than four factual values when combined with C01. 2) Does not create a second framed panel. 3) Is legible without intruding into the Support Rail or Information Flow Band. 4) Its settled state matches C01’s resolved city after resume. |

### C03 — City Index

| Field | Contract |
| --- | --- |
| Purpose | Show that the scene is observing exactly three cities and identify the active selection without competing with C01. |
| Layer / position | Z20 / Support Rail. 16:10: x=1,572–1,848, y=216–380. 16:9: x=1,524–1,848, y=190–380; includes C04 compact footer. |
| Data source | Normalized three-city snapshot plus C01 resolved active-city identifier. |
| Visible data | Exactly three rows: city code/name abbreviation, tiny condition mark, active indicator. No temperatures, forecasts, or additional metrics in the index. |
| Visual grammar | Thin baseline, compact mono/sans text, low-opacity rows, one cyan active indicator. It reads as an index rather than a card or menu. |
| States | `settled`, `active-city-changing`, `stale`, `placeholder`, `reduced-motion`. |
| Allowed motion | Active indicator can perform one finite 0.5–0.8s crossfade/short travel on a city switch. Rows do not scroll, reorder, or blink. |
| Frequency / duration | Only after C01 commits a city switch; one transition per 20–30min normal schedule. |
| Fallback | Keep a configured default three-city list and mark all rows dim if a snapshot is unavailable. Do not substitute hardware/system metrics. |
| Low-load guardrails | Static DOM list; class change for active row; no list virtualization or repeated polling required. |
| Priority / release | P0 / MVP. User-editable city management is Future. |
| Dependencies | C01, C04 at 16:9, C10. |
| Acceptance criteria | 1) Contains exactly three city rows. 2) Rail brightness/visual mass stays below 35% of the hero. 3) It never uses Tier 1 contrast apart from a brief active-indicator handoff. 4) 16:9 retains legible three-city identification without adding a fourth rail module. |

### C04 — Snapshot State

| Field | Contract |
| --- | --- |
| Purpose | Confirm that a weather snapshot is available and communicate freshness using only textual, acquisition-independent MVP state vocabulary. |
| Layer / position | Z20. 16:10: Support Rail x=1,572–1,848, y=730–846. 16:9: compact footer within C03, not a separate module. |
| Data source | Snapshot metadata (`loadedAt`, `sourceKind`, retained/placeholder state) and configured strings. The timestamp can be generated from bundled snapshot metadata or local load time; no system metric collection. |
| Visible data | `WEATHER SNAPSHOT LOADED` or neutral fallback; `LAST UPDATED <local time/date>`; one freshness qualifier such as `RETAINED SNAPSHOT`. Maximum three one-line fragments. |
| Visual grammar | Tier 2 heading with Tier 3 timestamp, small marker/rule, no gauge or progress visualization. |
| States | `loaded`, `retained`, `placeholder`, `unknown-time`, `reduced-motion`. |
| Allowed motion | Optional one finite 0.6s opacity settle when the snapshot state changes; otherwise none. |
| Frequency / duration | On initial state resolution and any actual snapshot replacement only. City rotation alone must not falsify `LAST UPDATED`. |
| Fallback | If timestamp is absent, show `LAST UPDATED —` and retain clear neutral state. Never show an error alarm. |
| Low-load guardrails | No minute-by-minute age counter in MVP; stale wording changes only at resolved scene refresh or resume. |
| Priority / release | P0 / MVP. Provider status detail and refresh controls are Future. |
| Dependencies | normalized snapshot metadata; C03 for responsive 16:9 placement; C10. |
| Acceptance criteria | 1) Does not imply live metric monitoring. 2) Does not change solely because the active city changes. 3) Reflows into C03 at 16:9. 4) A missing timestamp remains visually composed and non-alarming. |

### C05 — Signal Waves

| Field | Contract |
| --- | --- |
| Purpose | Add a small abstract evidence signal so the system feels observant, without representing a live sensor or urgent alert. |
| Layer / position | Z20 at rest; a single event accent may temporarily use Z40. Support Rail x=1,572–1,848, y=448–614 (16:10); equivalent compact rail slot at 16:9. |
| Data source | A deterministic, bundled pattern library selected by scene/city state. It is not derived from CPU, network, sound, weather updates, or user activity. |
| Visible data | One trace, one small marker, one abstract label such as `SIGNAL TRACE` or `OBSERVATION FLOW`. No numeric scale. |
| Visual grammar | Fine cyan vector trace with low glow, restrained violet/warm accent reserved for the short event marker. It must not resemble an alarm ECG or audio equalizer. |
| States | `quiet`, `event-sweep`, `settling`, `reduced-motion`, `disabled`. |
| Allowed motion | A finite left-to-right Sweep or marker Pulse along a precomputed SVG path; one trace swap on city transition. |
| Frequency / duration | At most one independent event every 10–15min; 1.5–2.5s. It may join a city transition only if C09 concurrency budget permits. |
| Fallback | Render a quiet static trace; if reduced motion or low-load mode is set, use the same static trace without marker motion. |
| Low-load guardrails | SVG stroke/opacity animation only during event; no real-time audio analyser, no canvas, no recurring waveform morph. |
| Priority / release | P1 / MVP. Data-reactive wave behavior is Future. |
| Dependencies | C09, C10. |
| Acceptance criteria | 1) Remains visually subordinate to C01. 2) Is recognizable as abstract rather than a warning. 3) Has no continuous motion at rest. 4) Never triggers in a protected zone or during an incompatible hero event. |

### C06 — Top Status Band

| Field | Contract |
| --- | --- |
| Purpose | Bind the scene with local time/date and a calm textual observation state before the user reads the hero. |
| Layer / position | Z20 / x=368–1,872, y=28–100 at 16:10; y=24–84 at 16:9. Content starts at x=368 and uses one horizontal baseline. |
| Data source | Browser/local clock for time/date; configured textual state (`SYSTEM READY`, `OBSERVATION MODE`) plus resolved snapshot availability. No hardware metrics. |
| Visible data | At most four compact one-line fragments: observation label/mode, local time, date, one state phrase. |
| Visual grammar | Tier 2 for time; Tier 3 for framing labels; fine separators; no cards, gauges, or multiline blocks. |
| States | `ready`, `snapshot-loaded`, `retained-snapshot`, `placeholder`, `reduced-motion`. |
| Allowed motion | None by default. Optional one 0.4s opacity settle after visibility recovery; time itself updates without visual transition. |
| Frequency / duration | Clock text may update on a minute boundary; no seconds display, flashing colon, or scheduled sweep. |
| Fallback | Keep time/date if available; if snapshot state is unavailable, display `OBSERVATION MODE` rather than an error. |
| Low-load guardrails | One aligned text update per minute; avoid interval rates below 60 seconds. |
| Priority / release | P0 / MVP. Astro Clock visual instrument is Future. |
| Dependencies | C04 resolved status; C10. |
| Acceptance criteria | 1) Never crosses into x<368 or either safe zone. 2) Contains no metric values. 3) Time/date remain readable but visibly subordinate to C01. 4) No continuous visual motion occurs. |

### C07 — Information Flow Band

| Field | Contract |
| --- | --- |
| Purpose | Add an occasional ambient statement after the hero has been read; it is not a notification channel. |
| Layer / position | Z20 at rest, temporary Z40 only for its event. x=368–1,872, y=988–1,086 at 16:10; y=888–978 at 16:9. |
| Data source | Curated message library keyed to broad scene state and a deterministic short trace set. Messages do not require network, user tracking, or hardware telemetry. |
| Visible data | One Holo Message of 52 characters or fewer and one 240–420px signal trace aligned to the right half. Message is nonessential; the band may be empty between events. |
| Visual grammar | Low-opacity one-line type; dim coordinate fragment permitted; trace is Tier 3 at rest and cannot become a second hero. |
| States | `absent`, `materializing`, `present`, `dissolving`, `suppressed`, `reduced-motion`. |
| Allowed motion | Materialize/Dissolve, one short Sweep along the trace. No ticker, marquee, typewriter, scrolling feed, or persistent pulse. |
| Frequency / duration | Every few minutes at most, or on a hero state change; materialize/dissolve 0.8–1.5s; visible dwell 20–60s; one trace sweep ≤2s. |
| Fallback | Suppress entirely if no suitable message exists. Absence is intentional and must not leave an empty card/frame. |
| Low-load guardrails | Pre-rendered strings; CSS class toggles; no continuous scrolling; omit on reduced motion/low-load mode. |
| Priority / release | P1 / MVP. User-authored or context-aware messages are Future. |
| Dependencies | C09, C10, current C01/C04 scene state. |
| Acceptance criteria | 1) Never contains required information. 2) Never overlaps the taskbar safe zone. 3) Its absence leaves a finished-looking scene. 4) It does not run while a city transition already owns the foreground-event budget. |

### C08 — Environmental Atmosphere

| Field | Contract |
| --- | --- |
| Purpose | Support the independent static background with subtle depth, haze, or distant optical detail while preserving negative space and desktop usability. |
| Layer / position | Z10. Only non-protected periphery; it cannot add visual content over the Icon Safe Zone, Taskbar Safe Zone, Hero core, or readable bands. |
| Data source | Independent authored static background asset; optional deterministic static DOM/SVG overlay fragments. The existing screenshot is mood reference only and cannot be shipped as the background. |
| Visible data | None. No readable text, decorative metrics, or pre-rendered panel UI. |
| Visual grammar | Deep navy/black field, subdued cyan edge light, sparse violet/amber accents, quiet haze/distant stars/architectural depth outside the negative-space contract. |
| States | `static`, `event-accent`, `reduced-motion-static`, `disabled`. |
| Allowed motion | Prefer none. If enabled, one very subtle finite environmental bloom tied to a C09 hero event, never an independent continuous loop. |
| Frequency / duration | At most with a hero event; 1–2s and imperceptible at normal desktop distance. |
| Fallback | Background asset alone is the fallback. If optional overlay fails, remove it with no loss of functional information. |
| Low-load guardrails | Static bitmap plus sparse static CSS/SVG; no particles, parallax mouse tracking, video, or repeated blur/filter animation. |
| Priority / release | P1 / MVP once a compliant independent background exists. Multiple themes and reactive backgrounds are Future. |
| Dependencies | Approved background-asset brief; C09 only for optional bounded accent. |
| Acceptance criteria | 1) Icon and taskbar areas remain Tier 0. 2) It contains no pre-rendered Hero substitute. 3) It remains subordinate to C01 at rest and during events. 4) Disabling it does not break layout or data reading. |

### C09 — Foreground Event Treatments

| Field | Contract |
| --- | --- |
| Purpose | Provide a shared, limited vocabulary that makes state changes feel deliberate: Sweep, Bloom, Pulse, Materialize, Dissolve, Scan, and Depth Shift. This is a presentation primitive set, not an independent dashboard component. |
| Layer / position | Z40 only. Target geometry is clipped to the authorized Hero, Support Rail, or Information Flow event envelope; no effect may cross into the icon or taskbar safe zones. |
| Data source | Event request from C10 containing target ID, event type, current/next state, duration, and reduced-motion policy. |
| Visible data | None independently. It may briefly reveal existing labels/pins/traces but never invents new information. |
| Visual grammar | Thin cyan sweep, small bloom at a pin/label, soft pulse, partial scan line, shallow transform depth shift. Warm/violet accent is a rare event highlight only. |
| States | `idle`, `queued`, `running`, `settling`, `cancelled`, `reduced-motion-substituted`. |
| Allowed motion | Only the named finite primitives. A `Depth Shift` permits two hero surfaces during handoff; it does not create an always-visible carousel. |
| Frequency /duration | One hero event at a time. Normal event duration 0.4–5s by primitive; global cooldown set by C10. No scheduled event is replayed after pause. |
| Fallback | Reduced motion replaces each effect with an immediate or 150–250ms opacity/state settle. Cancellation leaves components in the resolved final state. |
| Low-load guardrails | CSS opacity/transform/stroke-dashoffset where suitable; no fullscreen compositing effect, continuous blur, or unbounded particle generator. Explicit cleanup of animation classes/timers on completion/cancel. |
| Priority / release | P0 / MVP. Advanced shader effects, camera moves, and full carousel choreography are Future. |
| Dependencies | C01, C02, C05, C07, C08, C10. |
| Acceptance criteria | 1) Effects have a known state cause and final state. 2) They never overlap incompatibly. 3) They stay within Screen Layout v1 envelopes. 4) Their cancellation/reduced-motion behavior is deterministic. 5) At completion no animation remains running. |

### C10 — Scene Scheduler and State Resolver

| Field | Contract |
| --- | --- |
| Purpose | Resolve a complete settled scene from time and snapshot state, schedule low-frequency finite events, prevent overlap, and recover cleanly after pause/visibility changes. |
| Layer / position | Nonvisual runtime service. It owns no visible pixel area. |
| Data source | Local clock; normalized snapshot; configuration; browser visibility/reduced-motion signals as available through the host; host/Lively lifecycle integration is finalized in Architecture. |
| Visible data | None directly. It drives states shown by C01–C09. |
| Visual grammar | Not applicable. |
| States | `boot`, `settled`, `event-running`, `suppressed`, `hidden-or-paused`, `recovering`, `reduced-motion`, `fallback-settled`. |
| Allowed motion | It does not animate itself. It authorizes one C09 event plan at a time and may authorize a supported rail/band event only when it does not violate hero priority or concurrency rules. |
| Frequency / duration | City rotation target: every 20–30min. Signal Waves: no more than once per 10–15min. Information Flow: every few minutes at most. One event plan is active; all timers are cancellable. |
| Fallback | On unavailable snapshot, build `fallback-settled` from configured city defaults and neutral status. On visibility regain, recompute current city/message/status from wall-clock time and current snapshot; do not replay missed rotations, waves, or messages. |
| Low-load guardrails | Use coarse cancellable timers and event completion callbacks; no permanent animation loop. On `hidden-or-paused`, clear pending animation work and leave a settled state. Respect reduced motion by emitting static state transitions only. |
| Priority / release | P0 / MVP. Automatic host acquisition, battery/full-screen policy enforcement, and cross-process telemetry are Future/Architecture responsibilities. |
| Dependencies | All visual components; Lively lifecycle behavior; Architecture for final responsibility boundary. |
| Acceptance criteria | 1) At most one hero event runs at a time. 2) No missed event is replayed after sleep/visibility recovery. 3) The current active city is recomputed rather than advanced through missed events. 4) Reduced motion produces the correct settled state without decorative animation. 5) It requests no system metrics. |

## 4. Cross-component event contracts

| Event | Cause | Participants | Maximum duration | Required final state | Not allowed |
| --- | --- | --- | ---:| --- | --- |
| Initial materialize | First resolved scene load | C01, C02, C04, C09; optional C08 accent | 3s | C01/C02 settled; C04 loaded/placeholder | Starting Signal Waves or Information Flow concurrently |
| City rotation | Scheduler reaches a 20–30min rotation point while presentation is active | C01, C02, C03, C09; C05 trace swap only | 5s | New active city consistently shown in C01–C03 | New snapshot timestamp, full carousel, second hero |
| Snapshot replacement | A valid normalized snapshot becomes available | C04; C01/C02 only if display values change; C09 optional settle | 1s | Same active city unless independently resolved otherwise | Treating it as an urgent alert or animating every row |
| Signal accent | Scheduler permits an independent ambient event | C05, C09 | 2.5s | C05 quiet | Running during city rotation or in reduced-motion mode |
| Information message | Scheduler selects a nonessential message | C07, C09 | 1.5s entry/exit | C07 present or absent | Ticker/scrolling feed or conflict with hero event |
| Resume/recovery | Visibility/host returns from pause | C10 then C01–C07 resolved states | ≤250ms visual settle | Current settled scene based on now | Replaying elapsed events, burst queue, or long materialize |

## 5. Data boundary summary

| Data category | MVP source | Consumed by | Explicit exclusion |
| --- | --- | --- | --- |
| Weather/city observation | Bundled or retained normalized three-city snapshot | C01–C04, C06–C07 | Direct provider API calls in the renderer; real-time updates required for a complete scene |
| Time/date | Local browser/host clock | C06; C10 state resolution | Seconds-level display or visual ticking |
| System status | Configured/derived textual state only | C04, C06 | CPU, RAM, battery, network, storage, window/app metrics |
| Motion patterns/messages | Bundled deterministic libraries | C05, C07, C09 | User monitoring, audio analysis, random perpetual generation |
| Background imagery | Independent later-authored/selected static asset | C08 | Reuse of the supplied screenshot as production background |

## 6. Fact / Decision / Proposal / Open Question register

| ID | Classification | Statement | Effect on this draft |
| --- | --- | --- | --- |
| FD-01 | Fact | The target desktop normally has Windows icons on the left and a taskbar at the bottom. | Components are constrained by the protected zones. |
| FD-02 | Fact | The supplied wallpaper image includes desktop UI and is a mood reference, not an implementation asset. | C08 requires a separate background asset. |
| DC-01 | Decision | Weather Globe is the sole MVP hero. | C01/C02 are the sole Tier 1 focal cluster. |
| DC-02 | Decision | MVP system state is textual and does not collect CPU, memory, or other real metrics. | C04/C06 use configured snapshot/readiness vocabulary only. |
| DC-03 | Decision | Weather Globe is SVG/CSS 2D/2.5D; no 3D engine or WebGL. | C01 explicitly excludes 3D rendering. |
| DC-04 | Decision | MVP motion is low-frequency, finite, and static by default. | C05/C07/C09/C10 have bounded event budgets. |
| DC-05 | Decision | 16:9 uses semantic reflow rather than whole-scene scaling. | C03/C04 use a merged rail/footer arrangement. |
| DC-06 | Decision | Lively is expected to manage primary battery/full-screen pause; Wallpaper Core handles reduced motion and clean resume. | C10 records, but does not finalize, the host/Core boundary. |
| PR-01 | Proposal | Use a normalized snapshot with fields for cities, active city, condition, display value, `loadedAt`, and retained/placeholder state. | Suitable input to Data Contracts; not yet a finalized schema. |
| PR-02 | Proposal | Use deterministic message and signal libraries rather than random generation. | Keeps motion/recovery testable; subject to Motion Language approval. |
| PR-03 | Proposal | Use 20–30min city rotation and 10–15min Signal Waves cooldown. | Inherits concept/layout intent; exact scheduler timings remain to be confirmed. |
| DC-07 | Decision | MVP defaults are Tokyo, London, and New York; UI language is English and temperature uses one current Celsius value. | Fixes the three City Index rows, default rotation order, and Hero’s single weather value. |
| OQ-02 | Open Question | Should temperature later expand to high/low or remain a single current value? | Future visual-scope decision; it does not affect the MVP data contract. |
| OQ-03 | Open Question | What Lively lifecycle signals are directly available to the page versus host-managed only? | Architecture/feasibility review must define the final C10 adapter. |
| OQ-04 | Open Question | What independent background asset style will satisfy the approved negative-space contract? | Needed before C08 can be accepted visually. |

## 7. Self-review against Screen Layout v1

| Check | Result | Evidence / corrective guardrail |
| --- | --- | --- |
| Sole hero is obvious | Pass | C01/C02 are the only Tier 1 cluster; C03–C08 are capped at Tier 2 or lower. |
| Left icon space remains quiet | Pass | All functional component positions begin at x≥368; C08 forbids bright/moving overlay content in x=0–336. |
| Taskbar is protected | Pass | No component uses y≥1,100 at 16:10 or y≥990 at 16:9; C09 clips event geometry. |
| Support Rail is not overfilled | Pass | The catalog retains exactly three modules at 16:10 and merges C04 into C03 at 16:9. |
| 16:9 avoids simple shrink | Pass | C03/C04 reflow; C01 size and ring reduction remain layout-level constraints. No global `scale()` is proposed. |
| Globe occupancy matches approved envelopes | Pass | C01 repeats the static, initialization, and transition boundaries from Screen Layout v1. |
| Right-side mass remains subordinate | Pass | C03’s acceptance criterion carries the approved ≤35% brightness/visual-mass limit. |
| Static state feels deliberate | Pass | C01–C06 form a complete settled scene; C07 is explicitly optional; C08 does not carry required content. |
| No conflict with no-metrics MVP decision | Pass | Every data source is snapshot/config/clock/pattern based; explicit exclusions are repeated for C01, C04, C05, C06, and C10. |
| No conflict with lightweight Globe decision | Pass | C01 confines rendering to SVG/CSS and prohibits WebGL, 3D engines, and continuous redraw. |

### Identified integration cautions

1. `Snapshot State` includes `LAST UPDATED`, while `Top Status Band` can show a short status phrase. Work should choose one canonical wording set so the same state is not displayed as two competing messages.
2. C01/C02 assign the active identity as a combined focal cluster. Motion Language should specify whether the label is inside, tangent to, or below the Globe so background-asset production has a final clear keep-out area.
3. C10’s exact Lively lifecycle adapter is intentionally open. Architecture must confirm capabilities before an implementation commitment is made; no visual design change is implied.

## 8. Work integration record

This document has been integrated by Work. Tokyo, London, and New York are the MVP defaults; Hero presentation uses one current Celsius value. The remaining technical and background-related questions are carried to the Codex feasibility review or later visual-design work. The next dependent design documents must preserve the component IDs and state/fallback boundaries unless Work explicitly changes them.
