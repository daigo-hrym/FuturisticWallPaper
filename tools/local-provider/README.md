# Local Provider Feasibility v1

One-shot Windows PowerShell prototypes for evaluating a future System Snapshot Source and App Snapshot Source. They are not connected to `wallpaper/`, do not replace packaged fixtures, and perform no network communication.

## Run

Create an output directory first, then run:

```powershell
New-Item -ItemType Directory -Force runtime\provider-output
powershell.exe -NoProfile -ExecutionPolicy Bypass -File tools\local-provider\collect-all.ps1
```

Validate explicit files:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File tools\local-provider\validate-provider-output.ps1 `
  -SystemPath runtime\provider-output\system.local.json `
  -AppsPath runtime\provider-output\apps.local.json
```

Exit codes are `0` success, `1` collection or validation failure, and `2` output-path or write failure.

## System collection

- CPU: average `Win32_Processor.LoadPercentage`.
- Memory: percentage derived from `Win32_OperatingSystem.TotalVisibleMemorySize` and `FreePhysicalMemory`.
- Battery: average available `Win32_Battery.EstimatedChargeRemaining`.
- Each metric is an integer 0–100 when available, otherwise `{ "status": "unavailable", "valuePct": null }`.
- Battery absence is normal. Values are never replaced with zero, 100, or a fabricated estimate.
- No machine name, user name, serial number, hardware identifier, or process information is collected.

These CIM counters are coarse point-in-time values. They are suitable for a low-frequency observational snapshot, not precision performance monitoring.

## App collection

Only process names matching the fixed allowlist are retained: Microsoft Edge, Visual Studio Code, Windows Terminal, File Explorer, Notion, Mail/Outlook, and Calendar. Output contains only canonical IDs, display labels, fixed presentation coordinates, and presence.

Foreground detection uses `GetForegroundWindow`, resolves only the owning process name, and records it only when it matches a detected allowlist node. Failure or a non-allowlisted foreground app produces `activeNodeId: null` and `focusAvailability: unavailable`. No focus is guessed.

Window titles, command lines, file names, paths, arguments, full process lists, and non-allowlisted process names are neither stored nor logged. Edges are a fixed `simulated-workflow` relation applied only between detected nodes; they never represent communication, traffic, or observed process interaction.

## Atomic write

The writer serializes to a unique temporary file in the destination directory, parses and validates it, then uses same-directory `File.Replace` for an existing output or `File.Move` for the first output. Validation and temporary-write failures leave an existing valid file unchanged. Temporary and backup files are removed.

Collectors require the destination directory to exist. `collect-all.ps1` creates its explicitly selected output directory before invoking the two collectors.

## Deployment alternatives

| Method | Cost and latency | Recovery and setup | Future compatibility |
| --- | --- | --- | --- |
| Manual one-shot | Lowest ongoing cost; data updates only on demand | Simple and easy to remove | Good diagnostic path |
| Logon execution | One startup cost; stale after login | Simple but no periodic refresh | Replaceable |
| Scheduled Task, 5–10 min | Repeated process startup; bounded and observable | Automatic retry; user must install/remove task | Best PowerShell MVP candidate |
| Resident PowerShell | Lower refresh latency but persistent memory/process | More failure and lifecycle complexity | Poor intermediate choice |
| Future Windows Host | Best lifecycle and provider integration | Highest implementation/signing cost | Intended long-term replacement |

This PoC does not register a Scheduled Task. A future approved setup would execute `collect-all.ps1` with a user-scoped task, no elevation, a 5- or 10-minute trigger, and an explicit uninstall command. No resident process is started.

## Measurement and failure tests

`measure-provider-performance.ps1` runs System, App, and collect-all ten times by default. It records duration, root PowerShell Working Set, output size, and exit counts. Results are environment-specific reference values, not release thresholds.

Test-only switches cover unavailable battery, empty allowlist, unavailable foreground, invalid metric, and temporary-write failure. Corrupt JSON and schema validation are exercised by `validate-provider-output.ps1`. Raw machine output belongs only under ignored `runtime/`; committed samples are fixed sanitized examples.
