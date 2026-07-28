# Local Provider Feasibility v1

**Status:** Evaluation and MVP adoption decision complete / 2026-07-28

## Scope and non-goals

This Phase 8.5 proof of concept evaluates whether one-shot, non-elevated Windows PowerShell can safely write local System and allowlisted App snapshots. It does not connect output to `wallpaper/`, replace fixtures, register a Scheduled Task, start a resident process, or change any Hero, cadence, provider/cache contract, or Lively package.

## PoC structure

`tools/local-provider/` contains independent System and App collectors, an orchestration script, shared validators and atomic writer, prototype schemas, sanitized samples, failure tests, performance measurement, and operating instructions. Raw machine output exists only under ignored `runtime/`.

## System prototype contract

```json
{
  "schemaVersion": "1.0-prototype",
  "source": "local-powershell-prototype",
  "generatedAt": "UTC ISO-8601",
  "metrics": {
    "cpu": { "status": "available", "valuePct": 34 },
    "memory": { "status": "available", "valuePct": 58 },
    "battery": { "status": "unavailable", "valuePct": null }
  }
}
```

CPU uses average `Win32_Processor.LoadPercentage`; memory derives used percentage from `Win32_OperatingSystem`; battery uses available `Win32_Battery.EstimatedChargeRemaining`. Available values must be integers 0–100. Unavailable values remain `null`; no zero, 100, or estimate is fabricated. Machine name, user name, serial number, and identifiers are excluded.

The prototype can be converted into the current three-value System view model, but it is deliberately separate from the fixture profile contract.

## App prototype contract

```json
{
  "schemaVersion": "1.0-prototype",
  "source": "local-powershell-prototype",
  "generatedAt": "UTC ISO-8601",
  "focusAvailability": "unavailable",
  "activeNodeId": null,
  "nodes": [],
  "edges": [],
  "edgeMeaning": "predefined-simulated-workflow"
}
```

Only process names matching the seven-entry allowlist can create nodes. The writer accesses no window title, command line, file name, path, argument, or full-process-list output. Foreground identification records a canonical node only when the foreground process is both allowlisted and detected; otherwise focus remains unavailable and is never guessed.

Nodes mean local allowlisted presence. Edges are capped at twelve and are predefined simulated workflow relations, never observed communication, traffic, or process interaction.

## Atomic write and exit codes

Each collector writes a unique temporary file in the destination directory, parses and validates it, then atomically replaces an existing file with `File.Replace` or moves the first valid file into place. Invalid collection, invalid values, corrupt JSON, and simulated write failure do not overwrite the last valid file.

- `0`: success
- `1`: collection or validation failure
- `2`: destination or write failure

Collectors require an existing destination directory; `collect-all.ps1` creates only its explicitly requested directory.

## Execution-method comparison

| Method | CPU/memory and latency | Recovery/setup | Security/removal | Host/MSIX direction |
| --- | --- | --- | --- | --- |
| Manual one-shot | Lowest ongoing cost; stale until rerun | Manual retry; trivial setup | Explicit and easy to remove | Good diagnostic mode |
| Logon execution | One process startup; stale after login | Runs once per session | Simple user-scope removal | Replaceable |
| Scheduled Task, 5–10 min | Bounded repeated startup; minutes of latency | Automatic future retry | Requires explicit opt-in installer/uninstaller | Best interim PowerShell candidate |
| Resident PowerShell | Persistent process and memory; lowest latency | More lifecycle/failure complexity | Harder to explain and remove | Poor interim fit |
| Future Windows Host | Efficient integrated lifecycle | Highest engineering/signing cost | Best controlled product boundary | Intended long-term design |

No task was registered and no resident process was started. If approved later, ten minutes is the recommended initial System interval; this is not an implementation authorization or frozen cadence.

## Reference performance

Measurements used ten runs each on the local Windows reference machine. They are descriptive, not PASS/FAIL thresholds. Working Set covers the root `powershell.exe`; `collect-all` child processes are excluded from its Working Set sample.

| Provider | Success | Duration avg / median / max | Peak Working Set avg / median / max | Output avg |
| --- | --- | --- | --- | --- |
| System | 10/10 | 2361 / 2443 / 2826 ms | 99.1 / 98.8 / 101.5 MB | 720 bytes |
| App | 10/10 | 905 / 877 / 1037 ms | 101.0 / 101.1 / 101.4 MB | 2034 bytes |
| collect-all | 10/10 | 4293 / 4364 / 4585 ms | 73.5 / 73.4 / 73.9 MB | 2754 bytes |

System CPU, memory, and battery were available on this machine. Allowlisted App presence and an allowlisted foreground candidate were detectable. Availability is environment-specific; missing battery, no allowlisted app, or unavailable foreground are valid outcomes.

## Failure-path results

| Case | Result |
| --- | --- |
| Battery unavailable | PASS: unavailable/null; no fabricated value |
| No allowlisted app | PASS: zero nodes/edges and unavailable focus |
| Foreground outside/unavailable | PASS: null active node; no guess |
| Missing output directory | PASS: exit 2 |
| Temporary write failure | PASS: exit 2; previous file retained |
| Metric below 0 or above 100 | PASS: exit 1; previous file retained |
| Corrupt JSON | PASS: validation exit 1 |
| Prototype contract/schema violation | PASS: validation exit 1 |
| Atomic valid-file retention | PASS |

## Security and privacy

The scripts are local-only, non-elevated, dependency-free, and network-free. Raw outputs are ignored and excluded from commits and the review ZIP. The App contract intentionally reveals only allowlisted application presence and, when safely available, one allowlisted foreground app. This still constitutes local activity data and therefore requires explicit opt-in, clear disclosure, retention limits, and an uninstall path before product adoption.

Scheduled Task installation and the external-output location accessible to Wallpaper Core are unresolved security and deployment boundaries. Writing into a wallpaper package directory without a controlled installer is not recommended.

## Adoption options

1. Keep System and App fixtures for MVP.
2. Adopt only a local System Provider.
3. Adopt local System and App Providers.
4. Defer all local providers until post-MVP.
5. Reject PowerShell and wait for Windows Host.

## Codex feasibility recommendation

The technical evaluation recommended option 2 conditionally: keep App fixture-only; consider a user-opt-in, non-resident, ten-minute System writer after a separate integration spike covering output location, reader access, setup/removal, consent, and stale/unavailable semantics.

System provides meaningful low-frequency data with limited data exposure. App presence/focus has greater privacy cost, incomplete foreground reliability, and simulated edges, so its MVP value does not justify adoption yet. If no separate integration phase is desired before Freeze, choose option 1 and keep both fixtures.

## Project-owner MVP decision

Option 1 is adopted. System Pulse and App Constellation remain fixture-based through MVP Baseline Freeze. No Local Provider Integration Phase, PowerShell runtime connection, Scheduled Task product requirement, or resident PowerShell provider is added to MVP.

This choice does not negate the feasibility result. The prototype writers, schemas, performance evidence, and failure-path evidence remain retained design assets. Post-MVP, App Provider work is postponed; a System-only Provider may be reconsidered with explicit opt-in. A dedicated Windows Host is preferred for the long-term product boundary, while PowerShell one-shot execution remains a development, diagnostic, and technical-validation tool.

Phase 9 support-event cadence, duration, dwell, opacity, and readability observations remain recorded separately in `codex-handoff-v2.md`; Phase 8.5 does not set their values.
