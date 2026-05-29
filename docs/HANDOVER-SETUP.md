# Handover Setup

## Purpose

This document explains how to set up the `erased-compositions` workspace so a new maintainer can run, preview, transcribe, and render Episode 01 without reverse-engineering the repo.

## Current Stack

- Node.js for Remotion and the TypeScript codebase
- Python for narration transcription and timing extraction
- FFmpeg / FFprobe for validation, audio inspection, and final delivery

## Recommended Environment

- Node.js: use the version already working in this repo, then verify with `npm run lint`
- Python: 3.10+ recommended
- FFmpeg: install both `ffmpeg` and `ffprobe` and ensure they are available on `PATH`

## Initial Install

From the repo root:

```powershell
npm install
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements-video.txt
```

## Core Repo Commands

Start Remotion Studio:

```powershell
npm run dev
```

Lint and typecheck:

```powershell
npm run lint
```

Bundle the project:

```powershell
npm run build
```

## Narration Workflow Setup

If using ElevenLabs generation:

```powershell
$env:ELEVENLABS_API_KEY="your-key"
python scripts/generate-elevenlabs-vo.py
```

Expected output files:

- `public/ep01/audio/T01.mp3`
- `public/ep01/audio/T02.mp3`
- ...
- `public/ep01/audio/T16.mp3`

## Transcript Workflow Setup

Validate narration assets:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/validate-ep01-audio.ps1
```

Generate transcripts and timestamps:

```powershell
.venv\Scripts\Activate.ps1
python scripts/transcribe-ep01.py
```

Expected output directory:

- `public/ep01/transcripts/`

## Render Workflow Setup

Raw render:

```powershell
npx remotion render src/index.ts Episode01WithAudio temp/ep01-raw.mp4
```

Finalized render:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/finalize-ep01.ps1 -Input temp/ep01-raw.mp4 -Output build/ep01-final.mp4
```

Or run the full pipeline:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/render-ep01.ps1
```

## Expected Key Paths

- Episode script and shot plan: `src/episode01-data.ts`
- Episode assembly: `src/compositions/Episode01Storyboard.tsx`
- Composition registry: `src/Root.tsx`
- Audio assets: `public/ep01/audio`
- Transcript assets: `public/ep01/transcripts`
- Source manifest: `src/ep01-asset-manifest.ts`

## First Verification Checklist

After setup, confirm:

- `npm run lint` passes
- Remotion Studio opens
- `public/ep01/audio` contains all required narration and temp audio files
- transcript generation completes without missing-file errors
- one render target can be rendered successfully

## Known Operational Notes

- The repo currently mixes committed pipeline work with uncommitted production work; inspect `git status` before editing.
- `Episode01WithAudio` currently depends on real narration files being present.
- Source metadata in `src/ep01-asset-manifest.ts` should be treated as part of the documentary integrity layer, not optional polish.
