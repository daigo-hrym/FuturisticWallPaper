param(
    [Parameter(Mandatory = $true)][string]$SystemPath,
    [Parameter(Mandatory = $true)][string]$AppsPath
)

$ErrorActionPreference = "Stop"
. (Join-Path $PSScriptRoot "provider-common.ps1")
try {
    $systemSchema = Get-Content (Join-Path $PSScriptRoot "schemas\system.local.prototype.schema.json") -Raw | ConvertFrom-Json
    $appsSchema = Get-Content (Join-Path $PSScriptRoot "schemas\apps.local.prototype.schema.json") -Raw | ConvertFrom-Json
    if ($systemSchema.title -ne "LHO System Local Prototype" -or $appsSchema.title -ne "LHO Apps Local Prototype") {
        throw "Prototype schema identity is invalid"
    }
    $system = Get-Content -LiteralPath $SystemPath -Raw | ConvertFrom-Json
    $apps = Get-Content -LiteralPath $AppsPath -Raw | ConvertFrom-Json
    if (-not (Test-SystemLocalSnapshot $system)) { throw "System output failed validation" }
    if (-not (Test-AppLocalSnapshot $apps)) { throw "App output failed validation" }
    [pscustomobject]@{
        status = "valid"
        systemPath = [IO.Path]::GetFullPath($SystemPath)
        appsPath = [IO.Path]::GetFullPath($AppsPath)
        validatedAt = [DateTimeOffset]::UtcNow.ToString("o")
    } | ConvertTo-Json
    exit 0
} catch {
    [Console]::Error.WriteLine($_.Exception.Message)
    exit 1
}
