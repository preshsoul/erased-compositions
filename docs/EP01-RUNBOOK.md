# EP01 Runbook

## Goal

Produce a narrated, source-traceable, renderable Episode 01 cut from this repo with repeatable steps.

## Inputs Required

- All code dependencies installed
- FFmpeg and FFprobe available
- Narration files `T01.mp3` through `T16.mp3`
- Current archival image assets in `public/images`

## Standard Production Sequence

### 1. Validate audio inventory

```powershell
powershell -ExecutionPolicy Bypass -File scripts/validate-ep01-audio.ps1
```

This should verify:

- each narration file exists
- each narration file is readable
- no file is zero bytes

### 2. Generate transcript timing

```powershell
.venv\Scripts\Activate.ps1
python scripts/transcribe-ep01.py
```

This should write transcript JSON for every take into `public/ep01/transcripts`.

### 3. Review source integrity

Before final delivery, review:

- `src/ep01-asset-manifest.ts`
- all `sourceUrl` values
- all `integrityType` values

Do not finalize a documentary cut while source entries are incomplete for currently used evidence assets.

### 4. Preview in Remotion Studio

```powershell
npm run dev
```

Prioritize checking:

- `Episode01WithAudio`
- `Episode01Storyboard`
- `Episode01StoryboardDebug`
- one or two take proof comps

### 5. Render raw episode

```powershell
npx remotion render src/index.ts Episode01WithAudio temp/ep01-raw.mp4
```

Use a caption-enabled composition instead if captions are part of the target deliverable.

### 6. Finalize output

```powershell
powershell -ExecutionPolicy Bypass -File scripts/finalize-ep01.ps1 -Input temp/ep01-raw.mp4 -Output build/ep01-final.mp4
```

Expected outputs:

- finalized MP4
- QC report
- optional derived files if configured

## Review Priorities

### Narrative pacing

Check:

- pauses after major reveals
- legal/quote sections are not clipped
- closing hold on `T16` is long enough to breathe

### Sound

Check:

- narration intelligibility
- ambient bed is supportive, not dominant
- phone motif stays intentional
- impacts do not feel gimmicky

### Source presentation

Check:

- constructed elements are clearly editorial
- evidence visuals are not overstated
- strongest claims are paired with strongest source-backed visuals

## Failure Handling

### Missing narration

- regenerate with ElevenLabs or place manually
- preserve required `T01` to `T16` naming

### Missing transcript output

- verify Python env
- verify `ffmpeg` availability
- verify narration file path

### Render mismatch

- compare transcript-derived timing vs fallback timing
- inspect `Episode01Storyboard.tsx`
- confirm composition props in `Root.tsx`

## Deliverables For A Locked EP01

- final MP4
- QC report
- transcript JSON
- completed asset manifest URLs
- production notes for any unresolved evidence caveats
