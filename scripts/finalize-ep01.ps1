<#
.SYNOPSIS
  EP01 finalization and QC script.
.DESCRIPTION
  Inspects a raw Remotion render with ffprobe, optionally normalizes audio,
  creates a final MP4 encode, and writes a QC JSON report.
.PARAMETER Input
  Path to the raw Remotion render (e.g. temp/ep01-raw.mp4).
.PARAMETER Output
  Path for the finalized file (e.g. build/ep01-final.mp4).
.PARAMETER AudioNormalize
  Apply EBU R128 loudness normalization via ffmpeg loudnorm filter.
.PARAMETER BurnSubtitles
  Path to an .srt file to burn into the video stream.
#>

param(
  [Parameter(Mandatory)]
  [string]$Input,

  [Parameter(Mandatory)]
  [string]$Output,

  [switch]$AudioNormalize,

  [string]$BurnSubtitles
)

$ErrorActionPreference = "Stop"
$repoRoot = Split-Path -Parent $PSScriptRoot

# ─── Preflight ─────────────────────────────────────────────────
if (-not (Test-Path $Input)) {
  Write-Host "FAIL: Input file not found: $Input" -ForegroundColor Red
  exit 1
}

$hasFfprobe = $null -ne (Get-Command ffprobe -ErrorAction SilentlyContinue)
$hasFfmpeg  = $null -ne (Get-Command ffmpeg  -ErrorAction SilentlyContinue)

if (-not $hasFfprobe -or -not $hasFfmpeg) {
  Write-Host "FAIL: ffprobe and ffmpeg must be on PATH." -ForegroundColor Red
  exit 1
}

$outDir = Split-Path -Parent $Output
if (-not (Test-Path $outDir)) {
  New-Item -ItemType Directory -Force -Path $outDir | Out-Null
}

# ─── Probe input ────────────────────────────────────────────────
Write-Host "`n=== Probbing $Input ===" -ForegroundColor Cyan

$probeJson = & ffprobe -v error -show_entries format -show_entries stream `
  -of json $Input 2>$null | ConvertFrom-Json

$format = $probeJson.format
$vStream = $probeJson.streams | Where-Object { $_.codec_type -eq "video" } | Select-Object -First 1
$aStream = $probeJson.streams | Where-Object { $_.codec_type -eq "audio" } | Select-Object -First 1

$qc = @{
  inputFile        = $Input
  outputFile       = $Output
  timestamp        = (Get-Date -Format "o")
  duration         = [math]::Round([double]$format.duration, 2)
  sizeMB           = [math]::Round([double]$format.size / 1MB, 2)
  bitrateKbps      = [math]::Round([double]$format.bit_rate / 1000, 1)
  videoCodec       = $vStream.codec_name
  videoResolution  = "$($vStream.width)x$($vStream.height)"
  videoFPS         = $vStream.r_frame_rate
  videoBitrateKbps = if ($vStream.bit_rate) { [math]::Round([double]$vStream.bit_rate / 1000, 1) } else { $null }
  audioCodec       = if ($aStream) { $aStream.codec_name } else { "none" }
  audioChannels    = if ($aStream) { $aStream.channels } else { $null }
  audioSampleRate  = if ($aStream) { $aStream.sample_rate } else { $null }
  audioBitrateKbps = if ($aStream -and $aStream.bit_rate) { [math]::Round([double]$aStream.bit_rate / 1000, 1) } else { $null }
}

Write-Host "  Duration:    $($qc.duration)s"
Write-Host "  Resolution:  $($qc.videoResolution)"
Write-Host "  Video:       $($qc.videoCodec) @ $($qc.videoFPS) fps"
Write-Host "  Audio:       $($qc.audioCodec)"
Write-Host "  Size:        $($qc.sizeMB) MB`n"

# ─── Build ffmpeg args ──────────────────────────────────────────
$ffArgs = @("-i", $Input)

# Audio filter chain
$audioFilters = @()
if ($AudioNormalize) {
  Write-Host "Applying EBU R128 loudness normalization..." -ForegroundColor Yellow
  $audioFilters += "loudnorm=I=-23:LRA=7:TP=-1"
}
# Video filter chain
$videoFilters = @()

if ($BurnSubtitles) {
  if (Test-Path $BurnSubtitles) {
    Write-Host "Burning subtitles from $BurnSubtitles..." -ForegroundColor Yellow
    $escapedSubPath = $BurnSubtitles -replace '\\', '/' -replace ':', '\\:'
    $videoFilters += "subtitles='$escapedSubPath'"
  } else {
    Write-Host "WARNING: Subtitle file not found: $BurnSubtitles" -ForegroundColor Yellow
  }
}

if ($videoFilters.Count -gt 0) {
  $ffArgs += "-vf", ($videoFilters -join ",")
}
if ($audioFilters.Count -gt 0) {
  $ffArgs += "-af", ($audioFilters -join ",")
}

$ffArgs += @(
  "-c:v", "libx264",
  "-crf", "18",
  "-preset", "slow",
  "-c:a", "aac",
  "-b:a", "192k",
  "-movflags", "+faststart",
  "-y",
  $Output
)

# ─── Encode ─────────────────────────────────────────────────────
Write-Host "Encoding final: $Output" -ForegroundColor Cyan
$ffCmd = "ffmpeg $($ffArgs -join ' ')"
Write-Host "  $ffCmd" -ForegroundColor DarkGray

& ffmpeg @ffArgs 2>&1 | ForEach-Object {
  if ($_ -match "frame=") {
    Write-Host "`r  $_" -NoNewline
  }
}
Write-Host "`n"

if ($LASTEXITCODE -ne 0) {
  Write-Host "FAIL: ffmpeg exited with code $LASTEXITCODE" -ForegroundColor Red
  exit 1
}

# ─── Validate output ────────────────────────────────────────────
if (-not (Test-Path $Output)) {
  Write-Host "FAIL: Output file was not created." -ForegroundColor Red
  exit 1
}

$outInfo = Get-Item $Output
$qc.outputSizeMB = [math]::Round($outInfo.Length / 1MB, 2)

# ─── QC Report ──────────────────────────────────────────────────
$qcPath = Join-Path $outDir "ep01-qc.json"
$qc | ConvertTo-Json -Depth 4 | Set-Content -Path $qcPath -Encoding UTF8

Write-Host "=== Finalization complete ===" -ForegroundColor Green
Write-Host "  Output:  $Output ($($qc.outputSizeMB) MB)" -ForegroundColor Green
Write-Host "  QC:      $qcPath" -ForegroundColor Green
