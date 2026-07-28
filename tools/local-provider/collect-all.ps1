param(
    [string]$OutputDirectory = (Join-Path $PSScriptRoot "..\..\runtime\provider-output")
)

$ErrorActionPreference = "Stop"
try {
    [IO.Directory]::CreateDirectory([IO.Path]::GetFullPath($OutputDirectory)) | Out-Null
    $systemPath = Join-Path $OutputDirectory "system.local.json"
    $appsPath = Join-Path $OutputDirectory "apps.local.json"
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot "collect-system-snapshot.ps1") -OutputPath $systemPath
    if ($LASTEXITCODE -ne 0) { exit 1 }
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot "collect-app-snapshot.ps1") -OutputPath $appsPath
    if ($LASTEXITCODE -ne 0) { exit 1 }
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot "validate-provider-output.ps1") -SystemPath $systemPath -AppsPath $appsPath
    exit $LASTEXITCODE
} catch {
    [Console]::Error.WriteLine($_.Exception.Message)
    exit 2
}
