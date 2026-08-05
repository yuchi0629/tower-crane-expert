param(
    [string]$DestinationRoot = (Join-Path $env:USERPROFILE '.codex\skills')
)

$ErrorActionPreference = 'Stop'

$repositoryRoot = Split-Path -Parent $PSScriptRoot
$sourceSkills = Join-Path $repositoryRoot 'skills'
$codexSkills = [System.IO.Path]::GetFullPath($DestinationRoot)
$skillNames = @(
    'tower-crane-expert',
    'tower-crane-sample-reader',
    'tower-crane-standards',
    'zhonglian-ppt-template'
)

New-Item -ItemType Directory -Path $codexSkills -Force | Out-Null

foreach ($skillName in $skillNames) {
    $source = Join-Path $sourceSkills $skillName
    $destination = Join-Path $codexSkills $skillName

    if (-not (Test-Path -LiteralPath $source)) {
        throw "Missing source Skill: $source"
    }

    if (Test-Path -LiteralPath $destination) {
        throw "Target already exists and was not overwritten: $destination"
    }

    Copy-Item -LiteralPath $source -Destination $destination -Recurse
    Write-Host "Installed $skillName -> $destination"
}
