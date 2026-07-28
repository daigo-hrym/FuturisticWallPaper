Set-StrictMode -Version Latest

function Test-PercentMetric {
    param([object]$Metric)
    return $null -ne $Metric -and
        $Metric.status -in @("available", "unavailable") -and
        (($Metric.status -eq "unavailable" -and $null -eq $Metric.valuePct) -or
         ($Metric.status -eq "available" -and
          $Metric.valuePct -is [int] -and $Metric.valuePct -ge 0 -and $Metric.valuePct -le 100))
}

function Test-SystemLocalSnapshot {
    param([object]$Snapshot)
    if ($null -eq $Snapshot -or $Snapshot.schemaVersion -ne "1.0-prototype" -or
        $Snapshot.source -ne "local-powershell-prototype" -or
        -not [DateTimeOffset]::TryParse([string]$Snapshot.generatedAt, [ref]([DateTimeOffset]$parsed = [DateTimeOffset]::MinValue))) {
        return $false
    }
    return (Test-PercentMetric $Snapshot.metrics.cpu) -and
        (Test-PercentMetric $Snapshot.metrics.memory) -and
        (Test-PercentMetric $Snapshot.metrics.battery)
}

function Test-AppLocalSnapshot {
    param([object]$Snapshot)
    if ($null -eq $Snapshot -or $Snapshot.schemaVersion -ne "1.0-prototype" -or
        $Snapshot.source -ne "local-powershell-prototype" -or
        -not [DateTimeOffset]::TryParse([string]$Snapshot.generatedAt, [ref]([DateTimeOffset]$parsed = [DateTimeOffset]::MinValue))) {
        return $false
    }
    $nodes = @($Snapshot.nodes)
    $edges = @($Snapshot.edges)
    if ($nodes.Count -gt 7 -or $edges.Count -gt 12 -or
        $Snapshot.focusAvailability -notin @("available", "unavailable")) {
        return $false
    }
    $ids = @($nodes | ForEach-Object { [string]$_.id })
    if (@($ids | Select-Object -Unique).Count -ne $ids.Count) {
        return $false
    }
    if ($Snapshot.focusAvailability -eq "available") {
        if ([string]::IsNullOrWhiteSpace([string]$Snapshot.activeNodeId) -or $Snapshot.activeNodeId -notin $ids) {
            return $false
        }
    } elseif ($null -ne $Snapshot.activeNodeId) {
        return $false
    }
    $seen = @{}
    foreach ($edge in $edges) {
        if ($edge.source -notin $ids -or $edge.target -notin $ids -or
            $edge.source -eq $edge.target -or $edge.kind -ne "simulated-workflow") {
            return $false
        }
        $key = @([string]$edge.source, [string]$edge.target) | Sort-Object
        $key = $key -join "::"
        if ($seen.ContainsKey($key)) {
            return $false
        }
        $seen[$key] = $true
    }
    return $true
}

function Write-AtomicProviderJson {
    param(
        [Parameter(Mandatory = $true)][object]$Value,
        [Parameter(Mandatory = $true)][string]$OutputPath,
        [Parameter(Mandatory = $true)][ValidateSet("system", "apps")][string]$Contract,
        [switch]$SimulateWriteFailure
    )
    $fullPath = [IO.Path]::GetFullPath($OutputPath)
    $directory = [IO.Path]::GetDirectoryName($fullPath)
    if (-not [IO.Directory]::Exists($directory)) {
        throw "WRITE: output directory does not exist: $directory"
    }
    $temporaryPath = Join-Path $directory (".{0}.{1}.tmp" -f [IO.Path]::GetFileName($fullPath), [Guid]::NewGuid().ToString("N"))
    $backupPath = "$fullPath.atomic-backup"
    try {
        if ($SimulateWriteFailure) {
            throw "WRITE: simulated temporary-file write failure"
        }
        $json = $Value | ConvertTo-Json -Depth 12
        [IO.File]::WriteAllText($temporaryPath, $json, [Text.UTF8Encoding]::new($false))
        $parsed = Get-Content -LiteralPath $temporaryPath -Raw | ConvertFrom-Json
        $valid = if ($Contract -eq "system") {
            Test-SystemLocalSnapshot $parsed
        } else {
            Test-AppLocalSnapshot $parsed
        }
        if (-not $valid) {
            throw "VALIDATION: generated $Contract JSON failed prototype validation"
        }
        if ([IO.File]::Exists($fullPath)) {
            [IO.File]::Replace($temporaryPath, $fullPath, $backupPath, $true)
            if ([IO.File]::Exists($backupPath)) {
                [IO.File]::Delete($backupPath)
            }
        } else {
            [IO.File]::Move($temporaryPath, $fullPath)
        }
    } finally {
        if ([IO.File]::Exists($temporaryPath)) {
            [IO.File]::Delete($temporaryPath)
        }
    }
}
