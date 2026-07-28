param(
    [int]$Iterations = 10,
    [string]$EvidenceDirectory = (Join-Path $PSScriptRoot "..\..\runtime\evidence\mvp-extended-local-provider-feasibility-v1")
)

$ErrorActionPreference = "Stop"
[IO.Directory]::CreateDirectory([IO.Path]::GetFullPath($EvidenceDirectory)) | Out-Null
$outputDirectory = Join-Path $EvidenceDirectory "measurement-output"
[IO.Directory]::CreateDirectory($outputDirectory) | Out-Null

function Measure-One {
    param([string]$Name, [string]$ScriptPath, [string[]]$Arguments)
    $records = @()
    for ($iteration = 1; $iteration -le $Iterations; $iteration += 1) {
        $startInfo = [Diagnostics.ProcessStartInfo]::new()
        $startInfo.FileName = "powershell.exe"
        $startInfo.Arguments = "-NoProfile -ExecutionPolicy Bypass -File `"$ScriptPath`" " + ($Arguments -join " ")
        $startInfo.UseShellExecute = $false
        $startInfo.CreateNoWindow = $true
        $process = [Diagnostics.Process]::Start($startInfo)
        $stopwatch = [Diagnostics.Stopwatch]::StartNew()
        $peakWorkingSet = 0L
        while (-not $process.HasExited) {
            try {
                $process.Refresh()
                $peakWorkingSet = [Math]::Max($peakWorkingSet, $process.WorkingSet64)
            } catch {}
            Start-Sleep -Milliseconds 20
        }
        $stopwatch.Stop()
        $outputSize = 0L
        foreach ($argument in $Arguments) {
            if ($argument.Trim('"') -like "*.json" -and (Test-Path -LiteralPath $argument.Trim('"'))) {
                $outputSize += (Get-Item -LiteralPath $argument.Trim('"')).Length
            }
        }
        if ($Name -eq "collect-all") {
            $outputSize = @("system.local.json", "apps.local.json") |
                ForEach-Object { Join-Path $outputDirectory $_ } |
                Where-Object { Test-Path -LiteralPath $_ } |
                ForEach-Object { (Get-Item -LiteralPath $_).Length } |
                Measure-Object -Sum |
                Select-Object -ExpandProperty Sum
        }
        $records += [pscustomobject]@{
            provider = $Name
            iteration = $iteration
            durationMs = [Math]::Round($stopwatch.Elapsed.TotalMilliseconds, 2)
            peakWorkingSetBytes = $peakWorkingSet
            outputBytes = [long]$outputSize
            exitCode = $process.ExitCode
        }
    }
    return $records
}

function Summarize {
    param([object[]]$Records)
    $sortedDuration = @($Records.durationMs | Sort-Object)
    $sortedWorkingSet = @($Records.peakWorkingSetBytes | Sort-Object)
    $middle = [int][Math]::Floor($Records.Count / 2)
    return [pscustomobject]@{
        provider = $Records[0].provider
        runs = $Records.Count
        success = @($Records | Where-Object exitCode -eq 0).Count
        failure = @($Records | Where-Object exitCode -ne 0).Count
        durationMs = [pscustomobject]@{
            average = [Math]::Round(($Records.durationMs | Measure-Object -Average).Average, 2)
            median = $sortedDuration[$middle]
            maximum = ($Records.durationMs | Measure-Object -Maximum).Maximum
        }
        peakWorkingSetBytes = [pscustomobject]@{
            average = [long](($Records.peakWorkingSetBytes | Measure-Object -Average).Average)
            median = [long]$sortedWorkingSet[$middle]
            maximum = [long](($Records.peakWorkingSetBytes | Measure-Object -Maximum).Maximum)
        }
        outputBytes = [pscustomobject]@{
            average = [long](($Records.outputBytes | Measure-Object -Average).Average)
            maximum = [long](($Records.outputBytes | Measure-Object -Maximum).Maximum)
        }
    }
}

$systemOutput = Join-Path $outputDirectory "system.local.json"
$appsOutput = Join-Path $outputDirectory "apps.local.json"
$records = @()
$records += Measure-One "system" (Join-Path $PSScriptRoot "collect-system-snapshot.ps1") @("-OutputPath", "`"$systemOutput`"")
$records += Measure-One "apps" (Join-Path $PSScriptRoot "collect-app-snapshot.ps1") @("-OutputPath", "`"$appsOutput`"")
$records += Measure-One "collect-all" (Join-Path $PSScriptRoot "collect-all.ps1") @("-OutputDirectory", "`"$outputDirectory`"")
$summary = [pscustomobject]@{
    measuredAt = [DateTimeOffset]::UtcNow.ToString("o")
    environment = "local Windows reference; values are informational, not acceptance thresholds"
    processScope = "root powershell.exe process only; collect-all child processes excluded from Working Set"
    iterations = $Iterations
    results = @($records | Group-Object provider | ForEach-Object { Summarize @($_.Group) })
}
$records | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath (Join-Path $EvidenceDirectory "performance-raw.json") -Encoding UTF8
$summary | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath (Join-Path $EvidenceDirectory "performance-summary.json") -Encoding UTF8
$summary | ConvertTo-Json -Depth 6
