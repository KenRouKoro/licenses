# Build complete merged OC license files from clauses/ and base/
$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot
$baseDir = Join-Path $repoRoot "base"
$clausesDir = Join-Path $repoRoot "clauses"
$mergedDir = Join-Path $repoRoot "merged"

New-Item -ItemType Directory -Force -Path $mergedDir | Out-Null

function Read-NormalizedText {
    param([string]$Path)
    if (-not (Test-Path $Path)) {
        throw "Required file not found: $Path"
    }
    $raw = [System.IO.File]::ReadAllText($Path, [System.Text.Encoding]::UTF8)
    # Normalize CRLF/CR to LF and trim trailing blank lines consistently
    return ($raw -replace "`r`n", "`n" -replace "`r", "`n").TrimEnd("`n")
}

function Write-Utf8Lf {
    param([string]$Path, [string]$Content)
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($Path, ($Content.TrimEnd("`n") + "`n"), $utf8NoBom)
}

$sepLine = "=" * 80

# 1. Build GPL3-OC-1.0.txt = OC-1.0-GPL3.txt + GPL-3.0.txt
$gplClause = Read-NormalizedText (Join-Path $clausesDir "OC-1.0-GPL3.txt")
$gplBase   = Read-NormalizedText (Join-Path $baseDir "GPL-3.0.txt")

$gplMerged = @"
$gplClause

$sepLine
PART II: GNU GENERAL PUBLIC LICENSE, VERSION 3 (VERBATIM BASELINE TEXT)
[READ-ONLY REFERENCE COPY — SUPERSEDED BY PART I; DO NOT COPY APPENDIX BELOW]
$sepLine

$gplBase
"@

Write-Utf8Lf -Path (Join-Path $mergedDir "GPL3-OC-1.0.txt") -Content $gplMerged

# 2. Build LGPL3-OC-1.0.txt = OC-1.0-LGPL3.txt + LGPL-3.0.txt + GPL-3.0.txt
$lgplClause = Read-NormalizedText (Join-Path $clausesDir "OC-1.0-LGPL3.txt")
$lgplBase   = Read-NormalizedText (Join-Path $baseDir "LGPL-3.0.txt")

$lgplMerged = @"
$lgplClause

$sepLine
PART II: GNU LESSER GENERAL PUBLIC LICENSE, VERSION 3 (VERBATIM BASELINE TEXT)
[READ-ONLY REFERENCE COPY — SUPERSEDED BY PART I]
$sepLine

$lgplBase

$sepLine
PART III: GNU GENERAL PUBLIC LICENSE, VERSION 3 (INCORPORATED BY LGPLv3)
[READ-ONLY REFERENCE COPY — SUPERSEDED BY PART I; DO NOT COPY APPENDIX BELOW]
$sepLine

$gplBase
"@

Write-Utf8Lf -Path (Join-Path $mergedDir "LGPL3-OC-1.0.txt") -Content $lgplMerged

# 3. Build MIT-OC-1.0.txt = OC-1.0-MIT.txt + MIT.txt
$mitClause = Read-NormalizedText (Join-Path $clausesDir "OC-1.0-MIT.txt")
$mitBase   = Read-NormalizedText (Join-Path $baseDir "MIT.txt")

$mitMerged = @"
$mitClause

$sepLine
PART II: MIT LICENSE (VERBATIM BASELINE TEXT)
[READ-ONLY REFERENCE COPY — SUPERSEDED BY PART I; REPLACE [YEAR] AND [COPYRIGHT HOLDER]]
$sepLine

$mitBase
"@

Write-Utf8Lf -Path (Join-Path $mergedDir "MIT-OC-1.0.txt") -Content $mitMerged

# 4. Build Apache2.0-OC-1.0.txt = OC-1.0-Apache2.0.txt + Apache-2.0.txt
$apacheClause = Read-NormalizedText (Join-Path $clausesDir "OC-1.0-Apache2.0.txt")
$apacheBase   = Read-NormalizedText (Join-Path $baseDir "Apache-2.0.txt")

$apacheMerged = @"
$apacheClause

$sepLine
PART II: APACHE LICENSE, VERSION 2.0 (VERBATIM BASELINE TEXT)
[READ-ONLY REFERENCE COPY — SUPERSEDED BY PART I; DO NOT COPY APPENDIX BELOW]
$sepLine

$apacheBase
"@

Write-Utf8Lf -Path (Join-Path $mergedDir "Apache2.0-OC-1.0.txt") -Content $apacheMerged

Write-Host "Built merged licenses successfully:"
Get-ChildItem $mergedDir | Select-Object Name, Length
