param(
    [string]$OutputPath = (Join-Path $PSScriptRoot "..\..\runtime\provider-output\system.local.json"),
    [switch]$SimulateBatteryUnavailable,
    [switch]$SimulateInvalidMetric,
    [switch]$SimulateWriteFailure
)

$ErrorActionPreference = "Stop"
. (Join-Path $PSScriptRoot "provider-common.ps1")

function Unavailable-Metric {
    return [ordered]@{ status = "unavailable"; valuePct = $null }
}

try {
    $cpu = Unavailable-Metric
    try {
        $cpuValue = [int][Math]::Round((Get-CimInstance Win32_Processor |
            Measure-Object -Property LoadPercentage -Average).Average)
        $cpu = [ordered]@{ status = "available"; valuePct = $cpuValue }
    } catch {}

    $memory = Unavailable-Metric
    try {
        $os = Get-CimInstance Win32_OperatingSystem
        if ($os.TotalVisibleMemorySize -gt 0) {
            $usedPct = [int][Math]::Round(
                (1 - ([double]$os.FreePhysicalMemory / [double]$os.TotalVisibleMemorySize)) * 100
            )
            $memory = [ordered]@{ status = "available"; valuePct = $usedPct }
        }
    } catch {}

    $battery = Unavailable-Metric
    if (-not $SimulateBatteryUnavailable) {
        try {
            $values = @(Get-CimInstance Win32_Battery -ErrorAction Stop |
                Where-Object { $null -ne $_.EstimatedChargeRemaining } |
                ForEach-Object { [int]$_.EstimatedChargeRemaining })
            if ($values.Count -gt 0) {
                $battery = [ordered]@{
                    status = "available"
                    valuePct = [int][Math]::Round(($values | Measure-Object -Average).Average)
                }
            }
        } catch {}
    }
    if ($SimulateInvalidMetric) {
        $cpu = [ordered]@{ status = "available"; valuePct = 101 }
    }

    $snapshot = [ordered]@{
        schemaVersion = "1.0-prototype"
        source = "local-powershell-prototype"
        generatedAt = [DateTimeOffset]::UtcNow.ToString("o")
        metrics = [ordered]@{ cpu = $cpu; memory = $memory; battery = $battery }
    }
    if (-not (Test-SystemLocalSnapshot ([pscustomobject]$snapshot))) {
        throw "VALIDATION: System prototype values are invalid"
    }
    Write-AtomicProviderJson -Value $snapshot -OutputPath $OutputPath -Contract system -SimulateWriteFailure:$SimulateWriteFailure
    exit 0
} catch {
    [Console]::Error.WriteLine($_.Exception.Message)
    if ($_.Exception.Message.StartsWith("WRITE:")) { exit 2 }
    exit 1
}
