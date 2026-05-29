<#
.SYNOPSIS
  Validate EP01 narration audio inventory.
.DESCRIPTION
  Checks that T01.mp3 through T16.mp3 exist in public/ep01/audio/,
  each file has size greater than 0, and optionally verifies each file
  is readable by ffprobe. Emits a clear pass/fail summary.
#>

param(
  [switch]$Quiet
)

$ErrorActionPreference = "Stop"
$repoRoot = Split-Path -Parent $PSScriptRoot
$audioDir = Join-Path $repoRoot "public/ep01/audio"
$takeIds = 1..16 | ForEach-Object { "T{0:D2}" -f $_ }

$missing = @()
$empty = @()
$unreadable = @()
$durations = @{}
$hasFfprobe = $null -ne (Get-Command ffprobe -ErrorAction SilentlyContinue)

Write-Host "`n=== EP01 Audio Inventory Validation ===" -ForegroundColor Cyan
Write-Host "Audio directory: $audioDir`n"

if (-not (Test-Path $audioDir)) {
  Write-Host "FAIL: Audio directory does not exist at $audioDir" -ForegroundColor Red
  exit 1
}

foreach ($takeId in $takeIds) {
  $filePath = Join-Path $audioDir "$takeId.mp3"
  $status = ""

  if (-not (Test-Path $filePath)) {
    $missing += $takeId
    $status = "MISSING"
    Write-Host "  [$status] $takeId" -ForegroundColor Red
    continue
  }

  $fileInfo = Get-Item $filePath
  if ($fileInfo.Length -eq 0) {
    $empty += $takeId
    $status = "EMPTY (0 bytes)"
    Write-Host "  [$status] $takeId" -ForegroundColor Red
    continue
  }

  # Optional: ffprobe duration check
  if ($hasFfprobe) {
    try {
      $ffout = & ffprobe -v error -show_entries format=duration -of csv=p=0 $filePath 2>$null
      $duration = [double]($ffout.Trim())
      if ($duration -gt 0) {
        $durations[$takeId] = $duration
        $status = "OK (${duration}s, $([math]::Round($fileInfo.Length / 1KB)) KB)"
        Write-Host "  [$status] $takeId" -ForegroundColor Green
      } else {
        $unreadable += $takeId
        $status = "READABLE but 0s duration"
        Write-Host "  [$status] $takeId" -ForegroundColor Yellow
      }
    } catch {
      $unreadable += $takeId
      $status = "FFPROBE ERROR"
      Write-Host "  [$status] $takeId" -ForegroundColor Yellow
    }
  } else {
    $status = "SIZE OK ($([math]::Round($fileInfo.Length / 1KB)) KB)"
    Write-Host "  [$status] $takeId" -ForegroundColor Green
  }
}

# --- Summary ---
Write-Host "`n=== Summary ===" -ForegroundColor Cyan
$total = 16
$ok = $total - $missing.Count - $empty.Count

Write-Host "  Found:   $ok / $total" -ForegroundColor $(if ($ok -eq $total) { "Green" } else { "Yellow" })
Write-Host "  Missing: $($missing.Count)" -ForegroundColor $(if ($missing.Count -eq 0) { "Green" } else { "Red" })
Write-Host "  Empty:   $($empty.Count)" -ForegroundColor $(if ($empty.Count -eq 0) { "Green" } else { "Red" })

if ($unreadable.Count -gt 0) {
  Write-Host "  Unreadable by ffprobe: $($unreadable.Count)" -ForegroundColor Yellow
  Write-Host "    ($($unreadable -join ', '))" -ForegroundColor Yellow
}

if ($durations.Count -gt 0) {
  $totalDuration = [math]::Round(($durations.Values | Measure-Object -Sum).Sum, 1)
  Write-Host "  Total narration duration: ${totalDuration}s" -ForegroundColor Green
}

if ($missing.Count -gt 0) {
  Write-Host "`n  Missing files:" -ForegroundColor Red
  foreach ($id in $missing) {
    Write-Host "    - $audioDir\$id.mp3" -ForegroundColor Red
    Write-Host "      Generate with: python scripts/generate-elevenlabs-vo.py" -ForegroundColor DarkYellow
  }
}

if ($empty.Count -gt 0) {
  Write-Host "`n  Empty files (re-generate):" -ForegroundColor Red
  foreach ($id in $empty) {
    Write-Host "    - $audioDir\$id.mp3" -ForegroundColor Red
  }
}

if ($ok -eq $total) {
  Write-Host "`nPASS: All 16 narration assets are present and valid." -ForegroundColor Green
  exit 0
} else {
  Write-Host "`nFAIL: Some narration assets are missing or invalid." -ForegroundColor Red
  exit 1
}
