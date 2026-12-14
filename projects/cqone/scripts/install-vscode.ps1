#Requires -Version 5.1
param(
    [string]$ProjectRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path,
    [string[]]$OnlySkills,
    [switch]$ReplaceExisting
)

$ErrorActionPreference = "Stop"
$promptRoot = Join-Path $env:APPDATA "Code\User\prompts"
$skillRoot = Join-Path $env:USERPROFILE ".copilot\skills"
$sourceRoot = Join-Path $ProjectRoot "skills\vscode"
New-Item -ItemType Directory -Path $promptRoot -Force | Out-Null
New-Item -ItemType Directory -Path $skillRoot -Force | Out-Null

$selectedSkills = @(Get-ChildItem $sourceRoot -Directory)
if ($OnlySkills) {
    foreach ($requestedSkill in $OnlySkills) {
        if ($requestedSkill -notin $selectedSkills.Name) { throw "Unknown cqone skill: $requestedSkill" }
    }
    $selectedSkills = @($selectedSkills | Where-Object { $_.Name -in $OnlySkills })
}

$selectedSkills | ForEach-Object {
    $target = Join-Path $skillRoot $_.Name
    $item = Get-Item $target -Force -ErrorAction SilentlyContinue
    if ($null -ne $item) {
        $isLink = $item.LinkType -in @("Junction", "SymbolicLink")
        if (-not $isLink -and -not $ReplaceExisting) {
            throw "Refusing to replace existing skill directory: $target"
        }
        Remove-Item $target -Recurse -Force
    }
    New-Item -ItemType Junction -Path $target -Target $_.FullName | Out-Null
    Write-Host "linked $target -> $($_.FullName)"
}

$selectedSkills | ForEach-Object { Get-ChildItem $_.FullName -Recurse -File -Filter "*.instructions.md" } | ForEach-Object {
    $target = Join-Path $promptRoot $_.Name
    if ((Test-Path $target) -and -not $ReplaceExisting) {
        throw "Refusing to replace existing prompt: $target. Re-run with -ReplaceExisting after reviewing it."
    }
    Copy-Item $_.FullName $target -Force
    Write-Host "installed $target"
}
Write-Host "cqone VS Code prompts installed from: $sourceRoot"
