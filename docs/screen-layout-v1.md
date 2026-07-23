# Screen Layout v1 — Living Holographic Observatory

**Status:** Approved Wave 1 design baseline / 2026-07-23  
**Depends on:** Concept Document v1 (approved)  
**Design baseline:** 1920 × 1200, 16:10  
**Secondary target:** 1920 × 1080, 16:9

## 1. Layout intent

The desktop is a calm observation room, not a grid of widgets. A single **Weather Globe** is immediately readable as the active instrument. The left side protects ordinary Windows use; the right edge carries small supporting evidence; the top and bottom bind the scene into one system without competing with the hero.

### Scene reading order

1. **Hero Observation Zone:** Weather Globe and the active city.
2. **Support Rail:** city index, signal trace, last-update state.
3. **Top Status Band:** time and quiet observation state.
4. **Information Flow Band:** an occasional Holo Message and short trace.
5. **Ambient field:** only after the functional reading order is clear.

## 2. Coordinate system and design tokens

Coordinates use the 1920 × 1200 baseline. The origin is the upper-left corner. `W` and `H` are the actual viewport width and height.

| Token | 1920 × 1200 baseline | Rule / intent |
| --- | ---: | --- |
| Outer visual inset | 48 px | Keep system UI away from physical screen edges. |
| Top band | y=28–100 (72 px) | Low-contrast permanent status. |
| Desktop Icon Safe Zone | x=0–336; y=112–1,040 | No readable wallpaper UI; low-stimulus background only. |
| Hero Observation Zone | x=600–1,500; y=190–930 | The only high-contrast focal zone. |
| Weather Globe core | x=760–1,360; y=270–870 | 600 × 600 nominal visual object. |
| Support Rail | x=1,548–1,872; y=196–930 | Three compact support modules, vertically spaced. |
| Information Flow Band | x=368–1,872; y=988–1,086 | Low-contrast, nonessential information flow. |
| Taskbar Safe Zone | y=1,100–1,200 | Absolutely no required content. |

`Hero Observation Zone` is a reserved envelope, not a visible rectangle. Components may use it but must not fill it with frames or panels at all times.

## 3. Baseline zoning — 1920 × 1200

| Region | Coordinates / size | Primary role | Allowed content | Prohibited content |
| --- | --- | --- | --- | --- |
| Desktop Icon Safe Zone | x=0–336, y=112–1,040 | Preserve desktop usability | Dark gradient, distant low-luminance atmosphere, rare static star points | Labels, grids, panels, bright paths, moving objects, focal art |
| Top Status Band | x=368–1,872, y=28–100 | State without demand | time/date, mode, one short status phrase, small observation code | Card UI, gauges, multiline logs, bright continuous sweep |
| Hero Observation Zone | x=600–1,500, y=190–930 | Tell the current story | Weather Globe, active city name, weather state, one observation label | A second competing hero, dense dashboard data |
| Support Rail | x=1,548–1,872, y=196–930 | Confirm the hero’s context | city index, Signal Waves, `LAST UPDATED` | Large glass cards, metric dashboards, scrolling text |
| Information Flow Band | x=368–1,872, y=988–1,086 | One short ambient system statement | Holo Message, short signal trace, quiet coordinate string | Required data, controls, permanent large text |
| Taskbar Safe Zone | x=0–1,920, y=1,100–1,200 | Preserve Windows taskbar clarity | flat dark texture only | any essential visual, high-contrast imagery, bright edge lines |

### Visual reference map

```mermaid
flowchart TB
  T["Top Status Band\nquiet time + observation state"]
  L["Desktop Icon Safe Zone\nlow-stimulus negative space"]
  H["Hero Observation Zone\nWeather Globe / active city"]
  R["Support Rail\ncity index · waves · last updated"]
  F["Information Flow Band\nHolo Message + trace"]
  B["Taskbar Safe Zone\nno required content"]
  T --> H
  L --> H
  H --> R
  H --> F
  F --> B
```

## 4. Hero Observation Zone

### 4.1 Static composition

The Weather Globe is centered within the Hero Observation Zone, visually biased slightly to the right (`center ≈ 1,060, 570`). This lets the Globe feel central to the scene while preserving the left Safe Zone.

- **Core globe:** 600 × 600 px nominal circle, with a 2–4 px low-opacity perimeter ring.
- **Active-city label group:** maximum two lines, placed within the hero envelope—not as a separate card.
- **Data anchor:** city name, condition, current or forecast temperature, and `LAST UPDATED`; no more than four factual values visible at once.
- **Other two cities:** represented by dim pins on the Globe and a compact index in the Support Rail.
- **Panel frame:** optional partial arc or corner brackets only; never a full heavy rectangle around the Globe.

### 4.2 Weather Globe technology and visual construction

The Globe is a **2D/2.5D holographic illusion**. It uses an SVG world map in a circular mask, latitude/longitude lines, city pins, thin orbit rings, a terminator-style gradient, and small CSS `transform` changes. It must not introduce a 3D engine, WebGL dependency, or continuous redraw requirement.

### 4.3 Occupancy by state

| State | Reserved bounds | Visual behavior | Motion budget |
| --- | --- | --- | --- |
| Static / observation locked | x=730–1,390, y=240–900 | Globe, pins, dim grid, active city label remain composed and still | 0 continuous animations |
| Initialization / materialize | x=700–1,430, y=210–930 | Lines and labels assemble once, then settle | 2–3 s; one Materialize plus one faint Bloom |
| City transition | x=660–1,500, y=180–950 | Globe rotates via finite CSS transform; outgoing label dissolves; destination pin pulses; incoming label blooms | 3–5 s; Globe + label + one Pulse at most |

The transition envelope stays inside the hero field and does not enter the Desktop Icon Safe Zone, Top Status Band, Information Flow Band, or Support Rail.

## 5. Support Rail

The Support Rail is not a second dashboard. It is an intentionally narrow, right-edge evidence column that prevents the globe from needing more labels.

| Module | Baseline placement | Maximum content | Contrast | MVP purpose |
| --- | --- | --- | --- | --- |
| City Index | x=1,572–1,848, y=216–380 | exactly 3 city rows; city code, tiny condition mark, active indicator | Tier 2 | Establish the three-city system and show which city is active. |
| Signal Waves | x=1,572–1,848, y=448–614 | one precomputed wave, one label, one small marker | Tier 2 with one temporary Tier 1 sweep | Provide abstract living-system texture. |
| Snapshot State | x=1,572–1,848, y=730–846 | `WEATHER SNAPSHOT LOADED`, timestamp, one short freshness state | Tier 2 / 3 | Replace real system metrics in the MVP. |

The gaps are deliberate. A Support Rail may contain **at most three modules** and must never use more than 35% of the hero’s brightness or visual mass.

## 6. Top Status and Information Flow

### Top Status Band

The band uses one horizontal baseline. It is permanently present but visually recessive.

- Left content begins at x=368, never inside the icon zone.
- Preferred hierarchy: `LOCAL OBSERVATION // MODE` → current time/date → short state such as `SYSTEM READY`.
- Maximum: four compact text fragments, each one line.
- No metric values in the MVP.

### Information Flow Band

This band adds atmosphere after the hero has been read.

- Main Holo Message: maximum 52 characters, one line, low-opacity.
- Signal Trace: one 240–420 px trace, aligned toward the right half.
- Update: once every few minutes or on a hero state change; never scroll continuously.
- It fades away cleanly; its absence must not make the screen look broken.

## 7. Panel Depth Shift

Panel Depth Shift prepares for future System Pulse and Astro Clock without placing all panels on screen now.

| Position | Baseline placement | Visual treatment | Use |
| --- | --- | --- | --- |
| Front / active | Hero envelope x=600–1,500, y=190–930 | scale 1.00, opacity 1.00, sharp, Tier 1 highlight | Weather Globe in MVP |
| Rear / queued | x=700–1,430, y=248–872 | scale 0.86, opacity ≤0.28, blur ≤1 px, no readable detail | Future next panel hint only; hidden in normal MVP static state |
| Transition envelope | x=660–1,500, y=180–950 | finite `transform`, opacity, and partial Sweep | 2–5 s handoff; max two panels visible |

In the MVP, Depth Shift is a single occasional Weather Globe “reacquire” transition. It must not imply that a full carousel exists before there are meaningful alternate panels.

## 8. Z-layer contract

| Z index band | Layer | Contents | Static / motion rule |
| ---: | --- | --- | --- |
| 0 | Background | Independent dark observation-space artwork | Static image only |
| 10 | Environmental atmosphere | dim particles, distant light, subtle haze | Static by default; one finite low-frequency effect if used |
| 20 | Persistent UI | Top Status Band, Support Rail, Information Flow Band, quiet frame fragments | Mostly static; only content updates or a finite trace |
| 30 | Hero UI | Weather Globe, active city label, hero brackets | Static between scheduled state changes |
| 40 | Foreground event layer | Sweep, Bloom, Scan, Pulse, Materialize, Dissolve, Depth Shift | Event-only, finite, max 2–3 concurrent targets |

No layer may compensate for a weak hierarchy by increasing glow, opacity, or animation frequency.

## 9. Contrast and information-density rules

| Tier | Intended locations | Luminance / density rule |
| --- | --- | --- |
| Tier 1 — focal | active Globe, active city label, one transient event | Highest local contrast. One focal cluster only. |
| Tier 2 — supporting | Support Rail, essential Top Status fragment | Readable at normal desktop distance, but visually subordinate to the Globe. |
| Tier 3 — ambient | band fillers, grid fragments, coordinates, background atmosphere | Readable only on inspection; never compete with icons or hero. |
| Tier 0 — protected | Desktop Icon Safe Zone and Taskbar Safe Zone | Dark, stable, low-detail, and visually quiet. |

Maximum visible information at rest:

- **Hero:** one active-city identity cluster, up to four factual values, three dim city pins.
- **Support Rail:** three modules, three city rows, one wave, one snapshot state.
- **Top Status Band:** four one-line fragments.
- **Information Flow Band:** one message and one trace.
- **Entire screen:** one Tier 1 focal cluster; all other information is Tier 2 or below.

## 10. Desktop and taskbar coexistence rules

1. The left Safe Zone receives no functional wallpaper content and no scheduled event endpoints.
2. Any background detail behind icons must remain below Tier 3 contrast and must not create horizontal lines that intersect icon labels.
3. The taskbar Safe Zone contains no text, data, glowing border, or moving foreground effect. It remains a dark, softly textured base.
4. Hero transitions are clipped to their reserved envelope; no pulse, sweep, or particle may cross into either protected zone.
5. Brightness must not be used as the sole status cue near desktop icons or taskbar icons.
6. The layout has no wallpaper controls. Interaction belongs to Lively/settings, not the desktop surface.

## 11. 16:9 transformation — 1920 × 1080

This is **not** a simple uniform scale. Horizontal safe-zone proportions remain recognizable, while vertical layout is recomposed to protect the smaller height.

| Region | 1920 × 1200 | 1920 × 1080 rule | Reason |
| --- | --- | --- | --- |
| Desktop Icon Safe Zone | x=0–336, y=112–1,040 | x=0–320, y=96–930 | Preserve icon calmness while accounting for the shorter visible desktop. |
| Top Status Band | y=28–100 | y=24–84 | Keep the same semantic role with less vertical padding. |
| Hero Observation Zone | x=600–1,500, y=190–930 | x=560–1,470, y=150–834 | Move slightly upward; retain one wide focal field. |
| Weather Globe core | 600 × 600 | 520 × 520 nominal; never below 480 × 480 | Reduce Globe size modestly without compromising readability. |
| Support Rail | x=1,548–1,872, y=196–930 | x=1,500–1,872, y=170–834 | Retain right rail but compact it. |
| Support modules | 3 separated modules | City Index + Wave remain; Snapshot State becomes one compact footer line | Avoid a cramped vertical stack. |
| Information Flow Band | y=988–1,086 | y=888–978 | Preserve a band above taskbar rather than simply shrinking text. |
| Taskbar Safe Zone | y=1,100–1,200 | y=990–1,080 | Same protection rule. |

### Responsive rule

Use semantic layout tokens and breakpoints—not a `scale()` applied to the complete scene.

- At **16:10**, show all three Support Rail modules as separate low-density units.
- At **16:9**, merge Snapshot State into the City Index footer and reduce the Globe’s orbital-ring count before reducing type below readability.
- The left Safe Zone and taskbar safe zone never collapse.
- Future panels use the same Hero envelope; no new permanent panel is added to the left side merely because width is available.

## 12. Background-asset brief / negative space contract

The current wallpaper is a mood reference only. The independent production background must satisfy this layout rather than dictate it.

| Background area | Required treatment |
| --- | --- |
| Desktop Icon Safe Zone | Broad dark negative space, minimal texture, no character/architecture/bright line behind icon labels. |
| Hero Observation Zone | Low-detail dark field with gentle depth and a restrained vignette; no pre-rendered text, UI, globe, face, or bright focal object. |
| Support Rail | Dark, relatively even field; subtle vertical depth is permitted, but no high-contrast architectural edge behind labels. |
| Top / Information bands | Dark horizontal reading lanes; background detail may frame but never disrupt text. |
| Taskbar Safe Zone | Darkest and quietest horizontal area. |
| Peripheral atmosphere | Cities, terrain, stars, architecture, or distant light belong outside protected zones and remain subordinate to the dynamic hero. |

The background can therefore be richly authored at the periphery while preserving intentional “air” for the holographic system.

## 13. Layout review

| Review question | Finding | Design response |
| --- | --- | --- |
| Is the hero obvious at a glance? | Yes. Only the Globe receives Tier 1 contrast and the largest uninterrupted area. | Do not add another full-size panel in the MVP. |
| Does it conflict with left desktop icons? | No, if the x=0–336 protected field remains genuinely quiet. | Treat this as a hard background-asset acceptance criterion. |
| Is the right side too information-heavy? | Not with a narrow rail and three sparse modules; it is evidence, not a second focal column. | Keep rail brightness ≤35% of hero mass and preserve its vertical gaps. |
| Are background negative-space requirements clear? | Yes: protected icon/taskbar areas, a quiet Hero field, readable rails/bands, rich periphery only. | Make this contract a required input for background creation/selection. |
| Will 16:9 feel cramped? | No, because vertical modules reflow rather than all elements being uniformly reduced. | Merge snapshot text into the city module and reduce ring count first. |
| Is there future space for System Pulse / Astro Clock? | Yes. The Hero front/rear depth positions are reusable, while the rail remains support-only. | Add future panels through Depth Shift, not by crowding the current scene. |
| Will static state feel unfinished? | No. Static state contains a complete composed Globe, persistent bands, atmosphere, and an intentionally quiet rail. | Events change state; they do not supply missing baseline content. |

## 14. Decisions handed to the next document

1. `Weather Globe` is the sole MVP Hero component.
2. MVP Support Rail contains City Index, Signal Waves, and textual Snapshot State—not hardware metrics.
3. All MVP motion is finite and confined to Hero/foreground envelopes.
4. Responsive behavior is semantic reflow, not whole-scene scaling.
5. An independent static background will be selected or authored against this negative-space contract after this layout is approved.

**Next design task:** Component Catalog v1, beginning with Weather Globe, Support Rail modules, Holo Message, and the event scheduler contract.
