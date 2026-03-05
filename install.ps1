# Market Intelligence Digest — Installer (Windows)
# Usage: .\install.ps1

$ErrorActionPreference = "Stop"

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Error "Node.js is required but not installed. Install from https://nodejs.org (v18+ recommended)"
    exit 1
}

$nodeVersion = (node -v) -replace 'v', '' -split '\.' | Select-Object -First 1
if ([int]$nodeVersion -lt 18) {
    Write-Error "Node.js v18+ required. You have $(node -v). Update from https://nodejs.org"
    exit 1
}

node "$PSScriptRoot\install.js" @args
