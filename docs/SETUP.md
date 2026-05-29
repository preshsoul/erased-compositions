# Handover Setup

How to set up the `erased-compositions` workspace so a new maintainer can run, preview, transcribe, and render Episode 01 without reverse-engineering the repo.

## Current Stack

| Layer | Role |
|-------|------|
| **Node.js** | Remotion rendering, TypeScript codebase, Next.js app layer |
| **Python** | Narration transcription and timing extraction (Whisper) |
| **FFmpeg / FFprobe** | Validation, audio inspection, final delivery encoding |

## Recommended Environment

- **Node.js**: use the version already working in this repo, then verify with `npm run lint`
- **Python**: 3.10+ recommended
- **FFmpeg**: install both `ffmpeg` and `ffprobe` and ensure they are available on `PATH`

## Initial Install

From the repo root:

```powershell
npm install
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements-video.txt
```

## Core Repo Commands

```powershell
# Start Remotion Studio
npm run dev

# Lint and typecheck
npm run lint

# Bundle the project
npm run build

# Start Next.js archive app
npm run next:dev

# Build Next.js app
npm run next:build
```

## Narration Workflow

If using ElevenLabs generation:

```powershell
$env:ELEVENLABS_API_KEY = "your-key"
python scripts/generate-elevenlabs-vo.py
```

Expected output files:

```
public/ep01/audio/T01.mp3
public/ep01/audio/T02.mp3
...
public/ep01/audio/T16.mp3
```

If recording narration yourself, place your T01.mp3 through T16.mp3 files directly into `public/ep01/audio/`.

## Transcript Workflow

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

```
public/ep01/transcripts/
```

## Render Workflow

**Raw render:**

```powershell
npx remotion render src/index.ts Episode01WithAudio temp/ep01-raw.mp4
```

**Finalized render:**

```powershell
powershell -ExecutionPolicy Bypass -File scripts/finalize-ep01.ps1 -Input temp/ep01-raw.mp4 -Output build/ep01-final.mp4
```

**Full pipeline (validate → render → finalize):**

```powershell
powershell -ExecutionPolicy Bypass -File scripts/render-ep01.ps1
```

## Expected Key Paths

| Purpose | Path |
|---------|------|
| Episode script and shot plan | `src/episode01-data.ts` |
| Episode assembly | `src/compositions/Episode01Storyboard.tsx` |
| Composition registry | `src/Root.tsx` |
| Audio assets | `public/ep01/audio` |
| Transcript assets | `public/ep01/transcripts` |
| Source manifest | `src/ep01-asset-manifest.ts` |
| Motion tokens | `src/motion/` |
| Caption components | `src/elements/CaptionBlock.tsx`, `src/elements/EpisodeCaption.tsx` |

## First Verification Checklist

After setup, confirm:

- [ ] `npm run lint` passes
- [ ] Remotion Studio opens (`npm run dev`)
- [ ] `public/ep01/audio` contains all required narration and SFX files
- [ ] Transcript generation completes without missing-file errors
- [ ] One render target can be rendered successfully
- [ ] `npm run next:build` completes (archive app)

## Known Operational Notes

- The repo currently mixes committed pipeline work with uncommitted production work; inspect `git status` before editing.
- `Episode01WithAudio` depends on real narration files being present in `public/ep01/audio/`.
- Source metadata in `src/ep01-asset-manifest.ts` should be treated as part of the documentary integrity layer, not optional polish.
- Windows SSL: `.npmrc` sets `node-options=--use-system-ca`; Python venv needs `python-certifi-win32` and `pip-system-certs` from `requirements-video.txt`.
