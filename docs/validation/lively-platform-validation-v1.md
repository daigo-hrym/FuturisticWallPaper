# Lively Platform Validation v1

**Status:** Validation spike; Work review required

**Baseline:** `design/v1` at `910f9edc8def5ab5038b4bc40c05cc37d588b409`

## Scope and Non-Goals

This spike prepares and exercises a minimum importable Lively Web Wallpaper package for:

- relative packaged JSON loading with validated in-memory fallback;
- WebView2 visibility, timer-delay, finite-animation, and recovery observations;
- deterministic current-city slot calculation with no missed-event replay;
- Reduced Motion precedence;
- PID-explicit performance evidence collection; and
- coordinate, DOM/SVG-boundary, and screenshot-mask safe-zone evidence.

It is not the final wallpaper, visual design, MVP Phase 1, a live-weather client, a Windows Host, an MSIX package, or Design Freeze evidence by itself.

## Test Environment

Work-approved MVP validation environment:

| Item | Required value |
| --- | --- |
| Lively web player | WebView2 only |
| Displays | Single display |
| Scaling | 100% |
| Taskbar | Bottom, auto-hide disabled |
| Desktop | Left-side icons present |
| Primary resolution | 1920x1200 |
| Compatibility resolution | 1920x1080 |
| Multi-monitor | Out of scope |

Record the exact Windows build, Lively version, WebView2 runtime version, hardware, GPU driver, power mode, display refresh rate, and Lively pause settings with every result.

## Package Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Validation scene, controls, and diagnostic panel |
| `styles.css` | Bounded SVG/DOM scene, finite Sweep, and safe-zone overlays |
| `app.js` | Loader validation, lifecycle logging, slot reconciliation, and motion precedence |
| `weather.snapshot.v1.json` | Valid canonical three-city sample |
| `weather.snapshot.invalid.json` | Deliberately invalid schema test input |
| `fixture-fallback.js` | Same canonical data shape as an in-memory fallback |
| `LivelyInfo.json` | Lively package metadata; requests pause events with `--pause-event true` |
| `LivelyProperties.json` | Persistent motion/test/overlay/viewport controls |
| `list-candidate-processes.ps1` | Read-only candidate PID listing |
| `capture-perfmon.ps1` | Explicit-PID CPU-time/memory sampling helper |
| `README.md` | Short import reference |

No package manager, external dependency, framework, network request, WebGL, video, 3D engine, or persistent `requestAnimationFrame` loop is present.

## Fixture Loader Matrix

| ID | Input | Expected loader | Expected evidence | Status |
| --- | --- | --- | --- | --- |
| FL-01 | `weather.snapshot.v1.json` | `relative-json` | Loader badge and console show validated relative JSON | `NOT RUN` in Lively |
| FL-02 | `weather.snapshot.invalid.json` | `in-memory-fallback` | Reason contains schema validation failure | `PASS` by static/local logic review; `NOT RUN` in Lively |
| FL-03 | missing JSON path | `in-memory-fallback` | Reason contains fetch/HTTP failure | `PASS` by static/local logic review; `NOT RUN` in Lively |
| FL-04 | fallback object | in-memory canonical fixture | Three approved cities validate and render | `PASS` by JSON/logic validation; `NOT RUN` in Lively |
| FL-05 | ten package relaunches offline | `relative-json` preferred | No intermittent load or console error | `NOT RUN` |

### Lively procedure

1. Import the package and confirm `LOADER: relative-json`.
2. Select each Fixture test option and choose **Run loader test**.
3. Capture the loader badge, diagnostic reason, and DevTools console.
4. Disconnect networking; relaunch ten times. This package makes no intentional network request.
5. Mark relative JSON accepted only if all ten WebView2 package launches pass.

If FL-01 or FL-05 fails, retain the canonical contract and adopt the tested in-memory/module path; do not add a provider dependency to the renderer.

## Lifecycle / Recovery Test Matrix

| ID | Scenario | User operation | Expected result | Status |
| --- | --- | --- | --- | --- |
| LC-01 | Page visibility | Trigger Lively/manual pause and application focus changes | Log records any `visibilitychange` and current `document.visibilityState` | `NOT RUN` |
| LC-02 | Fullscreen/Grid pause | Run a fullscreen app with Lively Grid pause enabled | No new event begins while paused; resume reconciles one final slot | `NOT RUN` |
| LC-03 | Battery pause | Unplug AC with battery pause enabled | Host behavior recorded; resume has no replay | `NOT RUN` |
| LC-04 | Display sleep | Sleep/wake display | Timer delay recorded; one direct final state | `NOT RUN` |
| LC-05 | System sleep | Sleep Windows for 5, 30, and 90 minutes | No sequence of missed transitions; current slot rendered directly | `NOT RUN` |
| LC-06 | Interrupted Sweep | Pause/hide during 900 ms Sweep | Sweep cancels or freezes safely; return settles directly | `NOT RUN` |
| LC-07 | Delayed timer callback | Let Test Mode run, then suspend execution | Callback logs delay and calls one reconciliation | `PASS` by logic review; `NOT RUN` in Lively |
| LC-08 | Normal 25-minute calculation | Disable Test Mode and select Reconcile now | Slot derives from Tokyo local-day 00:00 epoch | `PASS` by deterministic logic test; `NOT RUN` in Lively |
| LC-09 | Lively pause callback | Pause and resume from Lively | Callback payload is logged; pause cancels work and resume reconciles from current time | NOT RUN |

The 10-second Test Mode calculates `floor(Date.now() / 10000) mod 3`. It does not increment a saved counter. Every callback derives the final current slot and therefore cannot replay missed slots.

## Reduced Motion Test Matrix

| Configuration | OS preference | Effective result | Sweep expectation | Status |
| --- | --- | --- | --- | --- |
| `reduced` | either | reduced | suppressed; direct final state | `PASS` by logic review; `NOT RUN` in Lively |
| `host-default` | reduce | reduced | suppressed; direct final state | `NOT RUN` |
| `host-default` | no-preference | full | one finite 900 ms Sweep permitted | `NOT RUN` |
| `full` | either | full | one finite 900 ms Sweep permitted | `PASS` by logic review; OS propagation `NOT RUN` |

### Lively procedure

1. Open Lively Customize and set all three Motion preference values.
2. Toggle Windows 11 **Settings -> Accessibility -> Visual effects -> Animation effects**.
3. Return to the wallpaper and capture the OS, configured, and effective values.
4. In Test Mode, observe at least three slot changes for each row.
5. Confirm `reduced` never adds `.running` to the Sweep and state changes directly.

## Performance Measurement Procedure

### Process identification

1. Start Lively with a blank static HTML wallpaper and record candidate processes:

   ```powershell
   .\list-candidate-processes.ps1
   ```

2. Stop/start only the tested wallpaper and correlate created/exited PIDs. Use Lively diagnostics and WebView2 DevTools where available. Do not select by name alone.
3. Record the verified host/player process tree. The scripts never guess a PID.

### Capture

Run the blank baseline and validation package under identical conditions:

```powershell
.\capture-perfmon.ps1 -ProcessId 1234,5678 -SampleIntervalSeconds 1 -MaxSamples 900 -OutputPath .\blank-15m.csv
.\capture-perfmon.ps1 -ProcessId 2345,6789 -SampleIntervalSeconds 1 -MaxSamples 900 -OutputPath .\spike-15m.csv
```

The helper records cumulative processor time, Working Set, and Private Bytes per verified PID. Compute CPU from adjacent cumulative-time samples, retain per-PID values, and sum the verified process tree. Report absolute results and the difference from the blank baseline.

Also capture:

- WebView2 DevTools Performance trace after all finite events settle;
- Windows Performance Recorder/Analyzer CPU and GPU evidence where available;
- Task Manager GPU Engine only as supporting evidence, not the sole measurement;
- a separate 60-minute memory run; and
- a 12-hour Test Mode functional soak if authorized.

No final performance threshold is frozen by this spike.

## Safe Zone Verification Procedure

1. Use the actual required Windows resolution and 100% scaling; do not treat the scaled preview alone as final evidence.
2. Select the matching Viewport control and enable **Safe-zone overlay**.
3. Capture the settled scene, Sweep start/mid/end, Reduced Motion direct update, valid fixture, invalid fallback, and missing fallback.
4. In DevTools, record `getBoundingClientRect()` for:
   - `#icon-safe-zone`
   - `#taskbar-safe-zone`
   - `#hero`
   - `#support-rail`
   - `#sweep`
5. Assert no intersection between either safe-zone rectangle and Hero, Support Rail, or Sweep rectangles.
6. Apply coordinate masks to screenshots:
   - 1920x1200 Desktop Icon Safe Zone: x=0-536, y=112-1040
   - 1920x1200 Taskbar Safe Zone: y=1100-1200
   - 1920x1080 Desktop Icon Safe Zone: x=0-520, y=96-930
   - 1920x1080 Taskbar Safe Zone: y=990-1080
7. Store screenshots, rectangle output, Lively/Windows configuration, and PASS/FAIL decision together.

The simplified Globe, Rail, and Sweep are geometry probes only. Work retains all aesthetic judgments.

## Test Result Table

| Area | Automated/static result | Actual Lively result |
| --- | --- | --- |
| Valid JSON syntax | `PASS` | `NOT RUN` |
| Invalid fixture rejected | `PASS` | `NOT RUN` |
| In-memory fallback validates | `PASS` | `NOT RUN` |
| Three-city order and values | `PASS` | `NOT RUN` |
| Current-slot/no-replay algorithm | `PASS` | `NOT RUN` |
| Reduced Motion precedence logic | `PASS` | `NOT RUN` |
| No `requestAnimationFrame` | `PASS` | `NOT RUN` |
| No infinite CSS animation | `PASS` | `NOT RUN` |
| Lively relative Fetch stability | N/A | `NOT RUN` |
| Lively lifecycle signals | N/A | `NOT RUN` |
| Fullscreen/battery/sleep recovery | N/A | `NOT RUN` |
| OS reduced-motion propagation | N/A | `NOT RUN` |
| Blank-baseline CPU/GPU/memory delta | N/A | `NOT RUN` |
| 1920x1200 safe-zone evidence | Prepared | `NOT RUN` |
| 1920x1080 safe-zone evidence | Prepared | `NOT RUN` |
| Work Visual Review evidence | Prepared | `NOT RUN` |

## Evidence to Capture

- Imported package location and package hash.
- Windows, Lively, WebView2, driver, power, and display configuration.
- Loader badge, loader reason, and console for every fixture test.
- Event log for every lifecycle scenario.
- Before/during/after screenshots with masks at both resolutions.
- DOM/SVG rectangle output and intersection assertions.
- OS/configured/effective Reduced Motion values.
- Blank and Spike CSV files with verified PID mapping.
- DevTools and WPR/WPA/GPU trace files.
- Any FAIL with exact reproduction steps and console output.

Do not commit captures containing usernames, unrelated desktop content, credentials, or other sensitive information without review.

## Known Limitations

- This environment did not launch Lively or WebView2, so all host-specific results remain `NOT RUN`.
- The CSS viewport selector is a geometry preview; actual resolution captures remain mandatory.
- The fallback validator implements the approved v1 constraints needed by this fixture but is not a generated JSON Schema validator.
- The diagnostic clock updates once per second for spike observability. This is intentionally not the product clock cadence.
- `setInterval` is used only for diagnostic clock text; there is no visual animation loop or frame callback.
- `Get-Process` samples cumulative CPU time and memory. WPR/WPA remains necessary for deeper CPU/GPU attribution.
- Lively may freeze the web surface without emitting `visibilitychange`; the event log is designed to determine this rather than assume it.

## Work Decision Required

After real execution, Work must decide:

1. Whether relative packaged JSON is accepted or the canonical in-memory/module fallback becomes the MVP packaging mechanism.
2. Whether observed Lively lifecycle behavior is sufficient with conservative reason-agnostic recovery.
3. Whether OS `prefers-reduced-motion` propagation is reliable enough for `host-default`, with the Lively property retained as the explicit override.
4. Which measured blank-baseline deltas become later CPU/GPU/memory gates.
5. Whether safe-zone evidence passes and whether the screenshots are sufficient for Work Visual Review.

## Recommended Next Step

Import this package into the specified WebView2 Lively environment, execute FL-01-05, LC-01-09, all Reduced Motion rows, the blank/Spike performance captures, and both safe-zone procedures. Attach evidence to the Spike Draft PR or a Work-approved evidence location. Work should evaluate FAIL results before authorizing Design Freeze or MVP Phase 1.

## Non-Changes Confirmed

- No approved design document or feasibility-review document is changed.
- PR #1 remains Draft and is not approved, merged, closed, or marked ready.
- No product source tree, package manager, dependency, framework, final background, live API, Windows Host, MSIX, Store work, WebGL, 3D engine, video, or persistent frame loop is introduced.
