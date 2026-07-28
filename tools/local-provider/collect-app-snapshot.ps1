param(
    [string]$OutputPath = (Join-Path $PSScriptRoot "..\..\runtime\provider-output\apps.local.json"),
    [switch]$SimulateNoAllowlistedApps,
    [switch]$SimulateForegroundUnavailable,
    [switch]$SimulateWriteFailure
)

$ErrorActionPreference = "Stop"
. (Join-Path $PSScriptRoot "provider-common.ps1")

$catalog = @(
    [ordered]@{ id = "edge"; label = "Microsoft Edge"; processes = @("msedge"); x = 45; y = 24 },
    [ordered]@{ id = "vscode"; label = "Visual Studio Code"; processes = @("Code"); x = 45; y = 48 },
    [ordered]@{ id = "terminal"; label = "Windows Terminal"; processes = @("WindowsTerminal", "wt"); x = 22; y = 25 },
    [ordered]@{ id = "explorer"; label = "File Explorer"; processes = @("explorer"); x = 18; y = 70 },
    [ordered]@{ id = "notion"; label = "Notion"; processes = @("Notion"); x = 56; y = 69 },
    [ordered]@{ id = "mail"; label = "Mail / Outlook"; processes = @("olk", "OUTLOOK", "HxOutlook"); x = 58; y = 64 },
    [ordered]@{ id = "calendar"; label = "Calendar"; processes = @("HxCalendarApp"); x = 38; y = 83 }
)
$workflowPairs = @(
    @("edge", "vscode"), @("edge", "notion"), @("edge", "mail"),
    @("vscode", "terminal"), @("vscode", "explorer"), @("vscode", "notion"),
    @("terminal", "explorer"), @("explorer", "mail"), @("notion", "mail"),
    @("notion", "calendar"), @("mail", "calendar"), @("edge", "calendar")
)

try {
    $runningNames = @()
    if (-not $SimulateNoAllowlistedApps) {
        $runningNames = @(Get-Process | ForEach-Object { $_.ProcessName } | Select-Object -Unique)
    }
    $nodes = @($catalog | Where-Object {
        @($_.processes | Where-Object { $_ -in $runningNames }).Count -gt 0
    } | ForEach-Object {
        [ordered]@{ id = $_.id; label = $_.label; x = $_.x; y = $_.y; detected = $true }
    })
    $nodeIds = @($nodes | ForEach-Object { $_.id })

    $activeNodeId = $null
    $focusAvailability = "unavailable"
    if (-not $SimulateForegroundUnavailable) {
        try {
            Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public static class LhoForegroundWindow {
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint processId);
}
"@ -ErrorAction SilentlyContinue
            $pidValue = [uint32]0
            $handle = [LhoForegroundWindow]::GetForegroundWindow()
            [void][LhoForegroundWindow]::GetWindowThreadProcessId($handle, [ref]$pidValue)
            if ($pidValue -gt 0) {
                $foregroundName = (Get-Process -Id $pidValue -ErrorAction Stop).ProcessName
                $match = $catalog | Where-Object { $foregroundName -in $_.processes } | Select-Object -First 1
                if ($null -ne $match -and $match.id -in $nodeIds) {
                    $activeNodeId = $match.id
                    $focusAvailability = "available"
                }
            }
        } catch {}
    }

    $edges = @($workflowPairs | Where-Object {
        $_[0] -in $nodeIds -and $_[1] -in $nodeIds
    } | Select-Object -First 12 | ForEach-Object {
        [ordered]@{ source = $_[0]; target = $_[1]; kind = "simulated-workflow" }
    })
    $snapshot = [ordered]@{
        schemaVersion = "1.0-prototype"
        source = "local-powershell-prototype"
        generatedAt = [DateTimeOffset]::UtcNow.ToString("o")
        focusAvailability = $focusAvailability
        activeNodeId = $activeNodeId
        nodes = $nodes
        edges = $edges
        edgeMeaning = "predefined-simulated-workflow"
    }
    if (-not (Test-AppLocalSnapshot ([pscustomobject]$snapshot))) {
        throw "VALIDATION: App prototype values are invalid"
    }
    Write-AtomicProviderJson -Value $snapshot -OutputPath $OutputPath -Contract apps -SimulateWriteFailure:$SimulateWriteFailure
    exit 0
} catch {
    [Console]::Error.WriteLine($_.Exception.Message)
    if ($_.Exception.Message.StartsWith("WRITE:")) { exit 2 }
    exit 1
}
