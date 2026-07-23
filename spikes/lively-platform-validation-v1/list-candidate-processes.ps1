[CmdletBinding()]
param()

$candidates = Get-Process |
    Where-Object {
        $_.ProcessName -match 'Lively|WebView2|msedgewebview2|CefSharp|Cef'
    } |
    Sort-Object ProcessName, Id |
    Select-Object ProcessName, Id, Parent, StartTime, CPU, WorkingSet64, PrivateMemorySize64

if (-not $candidates) {
    Write-Warning 'No Lively/WebView2 candidate processes are currently visible. Start the validation wallpaper and retry.'
    exit 1
}

$candidates | Format-Table -AutoSize

Write-Host ''
Write-Host 'This list is evidence only. Correlate PIDs by starting/stopping the validation wallpaper.'
Write-Host 'Pass only explicitly verified PIDs to capture-perfmon.ps1; do not select by process name alone.'
