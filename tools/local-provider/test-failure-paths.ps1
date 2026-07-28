param(
    [string]$EvidenceDirectory = (Join-Path $PSScriptRoot "..\..\runtime\evidence\mvp-extended-local-provider-feasibility-v1")
)

$ErrorActionPreference = "Stop"
[IO.Directory]::CreateDirectory([IO.Path]::GetFullPath($EvidenceDirectory)) | Out-Null
$work = Join-Path $EvidenceDirectory "failure-output"
[IO.Directory]::CreateDirectory($work) | Out-Null
$systemPath = Join-Path $work "system.local.json"
$appsPath = Join-Path $work "apps.local.json"

function Invoke-Provider {
    param([string]$Script, [string[]]$Arguments)
    $preference = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot $Script) @Arguments 2>&1 | Out-Null
    $exitCode = $LASTEXITCODE
    $ErrorActionPreference = $preference
    return $exitCode
}

$results = [ordered]@{}
$results.baselineSystem = Invoke-Provider "collect-system-snapshot.ps1" @("-OutputPath", $systemPath)
$results.baselineApps = Invoke-Provider "collect-app-snapshot.ps1" @("-OutputPath", $appsPath)

$batteryPath = Join-Path $work "system.battery-unavailable.json"
$results.batteryUnavailableExit = Invoke-Provider "collect-system-snapshot.ps1" @(
    "-OutputPath", $batteryPath, "-SimulateBatteryUnavailable"
)
$battery = Get-Content $batteryPath -Raw | ConvertFrom-Json
$results.batteryUnavailableContract = $battery.metrics.battery.status -eq "unavailable" -and
    $null -eq $battery.metrics.battery.valuePct

$emptyAppsPath = Join-Path $work "apps.empty.json"
$results.emptyAllowlistExit = Invoke-Provider "collect-app-snapshot.ps1" @(
    "-OutputPath", $emptyAppsPath, "-SimulateNoAllowlistedApps", "-SimulateForegroundUnavailable"
)
$emptyApps = Get-Content $emptyAppsPath -Raw | ConvertFrom-Json
$results.emptyAllowlistContract = @($emptyApps.nodes).Count -eq 0 -and
    @($emptyApps.edges).Count -eq 0 -and $emptyApps.focusAvailability -eq "unavailable" -and
    $null -eq $emptyApps.activeNodeId

$noFocusPath = Join-Path $work "apps.no-focus.json"
$results.foregroundUnavailableExit = Invoke-Provider "collect-app-snapshot.ps1" @(
    "-OutputPath", $noFocusPath, "-SimulateForegroundUnavailable"
)
$noFocus = Get-Content $noFocusPath -Raw | ConvertFrom-Json
$results.foregroundUnavailableContract = $noFocus.focusAvailability -eq "unavailable" -and
    $null -eq $noFocus.activeNodeId

$missingPath = Join-Path $work "missing-directory\system.json"
$results.missingDirectoryExit = Invoke-Provider "collect-system-snapshot.ps1" @("-OutputPath", $missingPath)

$systemHash = (Get-FileHash $systemPath -Algorithm SHA256).Hash
$results.invalidMetricExit = Invoke-Provider "collect-system-snapshot.ps1" @(
    "-OutputPath", $systemPath, "-SimulateInvalidMetric"
)
$results.invalidMetricPreserved = (Get-FileHash $systemPath -Algorithm SHA256).Hash -eq $systemHash
$results.writeFailureExit = Invoke-Provider "collect-system-snapshot.ps1" @(
    "-OutputPath", $systemPath, "-SimulateWriteFailure"
)
$results.writeFailurePreserved = (Get-FileHash $systemPath -Algorithm SHA256).Hash -eq $systemHash

$corruptPath = Join-Path $work "system.corrupt.json"
[IO.File]::WriteAllText($corruptPath, "{not-json", [Text.UTF8Encoding]::new($false))
$results.corruptJsonExit = Invoke-Provider "validate-provider-output.ps1" @(
    "-SystemPath", $corruptPath, "-AppsPath", $appsPath
)

$invalidContractPath = Join-Path $work "system.invalid-contract.json"
$invalid = Get-Content $systemPath -Raw | ConvertFrom-Json
$invalid.metrics.cpu.status = "available"
$invalid.metrics.cpu.valuePct = -1
[IO.File]::WriteAllText(
    $invalidContractPath,
    ($invalid | ConvertTo-Json -Depth 10),
    [Text.UTF8Encoding]::new($false)
)
$results.schemaValidationExit = Invoke-Provider "validate-provider-output.ps1" @(
    "-SystemPath", $invalidContractPath, "-AppsPath", $appsPath
)

$appsRaw = Get-Content $appsPath -Raw
$apps = $appsRaw | ConvertFrom-Json
$allowedIds = @("edge", "vscode", "terminal", "explorer", "notion", "mail", "calendar")
$results.privacyNoForbiddenFields = $appsRaw -notmatch
    '"(windowTitle|commandLine|fileName|filePath|path|arguments|userName|machineName|serialNumber)"'
$results.privacyAllowlistOnly = @($apps.nodes | Where-Object { $_.id -notin $allowedIds }).Count -eq 0
$results.nodeAndEdgeLimits = @($apps.nodes).Count -le 7 -and @($apps.edges).Count -le 12
$results.atomicPreservation = $results.invalidMetricPreserved -and $results.writeFailurePreserved
$results.expectedExitCodes = $results.missingDirectoryExit -eq 2 -and
    $results.writeFailureExit -eq 2 -and $results.invalidMetricExit -eq 1 -and
    $results.corruptJsonExit -eq 1 -and $results.schemaValidationExit -eq 1
$results.overall = $results.baselineSystem -eq 0 -and $results.baselineApps -eq 0 -and
    $results.batteryUnavailableExit -eq 0 -and $results.batteryUnavailableContract -and
    $results.emptyAllowlistExit -eq 0 -and $results.emptyAllowlistContract -and
    $results.foregroundUnavailableExit -eq 0 -and $results.foregroundUnavailableContract -and
    $results.privacyNoForbiddenFields -and $results.privacyAllowlistOnly -and
    $results.nodeAndEdgeLimits -and $results.atomicPreservation -and $results.expectedExitCodes

$output = [pscustomobject]$results
$output | ConvertTo-Json -Depth 8 |
    Set-Content -LiteralPath (Join-Path $EvidenceDirectory "failure-path-summary.json") -Encoding UTF8
$output | ConvertTo-Json -Depth 8
if (-not $results.overall) { exit 1 }
exit 0
