[CmdletBinding()]
param(
    [Parameter(Mandatory)]
    [ValidateNotNullOrEmpty()]
    [int[]] $ProcessId,

    [ValidateRange(1, 3600)]
    [int] $SampleIntervalSeconds = 1,

    [ValidateRange(2, 86400)]
    [int] $MaxSamples = 900,

    [string] $OutputPath = (Join-Path $PWD 'lively-validation-perf.csv')
)

$resolvedOutput = [System.IO.Path]::GetFullPath($OutputPath)
$rows = [System.Collections.Generic.List[object]]::new()

foreach ($id in $ProcessId) {
    if (-not (Get-Process -Id $id -ErrorAction SilentlyContinue)) {
        throw "PID $id does not exist. Re-identify the process tree; no PID is guessed by this script."
    }
}

Write-Host "Capturing verified PIDs: $($ProcessId -join ', ')"
Write-Host "Samples: $MaxSamples at ${SampleIntervalSeconds}s; output: $resolvedOutput"

for ($sample = 0; $sample -lt $MaxSamples; $sample++) {
    $timestamp = Get-Date
    foreach ($id in $ProcessId) {
        $process = Get-Process -Id $id -ErrorAction SilentlyContinue
        if (-not $process) {
            $rows.Add([pscustomobject]@{
                Timestamp = $timestamp.ToString('o')
                PID = $id
                ProcessName = '<exited>'
                TotalProcessorTimeSeconds = $null
                WorkingSetBytes = $null
                PrivateBytes = $null
            })
            continue
        }
        $rows.Add([pscustomobject]@{
            Timestamp = $timestamp.ToString('o')
            PID = $process.Id
            ProcessName = $process.ProcessName
            TotalProcessorTimeSeconds = $process.TotalProcessorTime.TotalSeconds
            WorkingSetBytes = $process.WorkingSet64
            PrivateBytes = $process.PrivateMemorySize64
        })
    }
    if ($sample -lt ($MaxSamples - 1)) {
        Start-Sleep -Seconds $SampleIntervalSeconds
    }
}

$rows | Export-Csv -LiteralPath $resolvedOutput -NoTypeInformation -Encoding UTF8
Write-Host "Capture complete: $resolvedOutput"
Write-Host 'Compute CPU deltas from TotalProcessorTimeSeconds between adjacent timestamps; retain per-PID and process-tree totals.'
