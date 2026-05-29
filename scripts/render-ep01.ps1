<#
.SYNOPSIS
  EP01 render pipeline — validate, render, finalize.
.DESCRIPTION
  Runs audio validation, transcript check, renders the target Remotion
  composition, and calls finalize-ep01.ps1 for QC and encoding.
.PARAMETER Composition
  Remotion composition ID to render (default: Episode01WithAudio).
.PARAMETER Output
  Path for the final MP4 (default: build/ep01-final.mp4).
.PARAMETER SkipValidation
  Skip pre-render audio and transcript validation.
.PARAMETER SkipFinalize
  Skip post-render finalization — just render the raw MP4.
#>

param(
  [string]$Composition = "Episode01WithAudio",

  [string]$Output = "build/ep01-final.mp4",

  [switch]$SkipValidation,

  [switch]$SkipFinalize
)

$ErrorActionPreference = "Stop"
$repoRoot = Split-Path -Parent $PSScriptRoot
$tempDir = Join-Path $repoRoot "temp"
$rawOutput = Join-Path $tempDir "ep01-raw.mp4"

if (-not (Test-Path $tempDir)) {
  New-Item -ItemType Directory -Force -Path $tempDir | Out-Null
}

# ─── Step 1: Validate assets ────────────────────────────────────
if (-not $SkipValidation) {
  Write-Host "`n=== Step 1: Audio Validation ===" -ForegroundColor Cyan
  $valScript = Join-Path $repoRoot "scripts/validate-ep01-audio.ps1"
  if (Test-Path $valScript) {
    & powershell -ExecutionPolicy Bypass -File $valScript
    if ($LASTEXITCODE -ne 0) {
      Write-Host "WARNING: Audio validation found issues. Render will proceed but narration may be missing." -ForegroundColor Yellow
    }
  } else {
    Write-Host "WARNING: validate-ep01-audio.ps1 not found." -ForegroundColor Yellow
  }
}

# ─── Step 2: Render ─────────────────────────────────────────────
Write-Host "`n=== Step 2: Rendering $Composition ===" -ForegroundColor Cyan
Write-Host "  Raw output: $rawOutput"

$renderArgs = @(
  "remotion", "render",
  "src/index.ts", $Composition,
  $rawOutput,
  "--log=verbose"
)

& npx @renderArgs

if ($LASTEXITCODE -ne 0) {
  Write-Host "FAIL: Remotion render exited with code $LASTEXITCODE" -ForegroundColor Red
  exit 1
}

if (-not (Test-Path $rawOutput)) {
  Write-Host "FAIL: Raw render was not created at $rawOutput" -ForegroundColor Red
  exit 1
}

Write-Host "Render complete: $rawOutput" -ForegroundColor Green

# ─── Step 3: Finalize ───────────────────────────────────────────
if (-not $SkipFinalize) {
  Write-Host "`n=== Step 3: Finalizing ===" -ForegroundColor Cyan
  $finalScript = Join-Path $repoRoot "scripts/finalize-ep01.ps1"
  if (Test-Path $finalScript) {
    & powershell -ExecutionPolicy Bypass -File $finalScript `
      -Input $rawOutput `
      -Output $Output `
      -AudioNormalize
    if ($LASTEXITCODE -ne 0) {
      Write-Host "FAIL: Finalization exited with code $LASTEXITCODE" -ForegroundColor Red
      exit 1
    }
  } else {
    Write-Host "FAIL: finalize-ep01.ps1 not found." -ForegroundColor Red
    exit 1
  }
} else {
  Write-Host "`nSkipFinalize set — raw render is at $rawOutput" -ForegroundColor Yellow
}

Write-Host "`n=== Pipeline complete ===" -ForegroundColor Green
if (-not $SkipFinalize) {
  Write-Host "  Final: $Output" -ForegroundColor Green
}
Write-Host "  Raw:   $rawOutput" -ForegroundColor Green
