# ERASED EP01 Production Guide

This repository already contains the branded Remotion motion pieces for Episode 01.
What remains is assembling the full episode from narration, archival stills, music,
and the existing compositions.

## Current state

- Script and take segmentation are in `src/episode01-data.ts`
- ElevenLabs generation helper is in `scripts/generate-elevenlabs-vo.py`
- Downloaded archival stills live in `public/images`
- Motion-graphics inserts already exist in `src/compositions`

## Suggested next steps

1. Generate or record narration first.
2. Build a rough cut using the take order in `src/episode01-data.ts`.
3. Add the motion inserts only at emphasis moments:
   - `ErasedTitleCard`
   - `DocumentZoom`
   - `DollarSixReveal`
   - `LostQuote`
   - `DateTimeline`
   - `CongressionalQuote`
   - `SplitFrameComparison`
4. Add temp score and SFX.
5. Lock pacing before deeper visual polish.

## Narration generation

Use ElevenLabs with the configured voice:

- Voice ID: `wWWn96OtTHu1sn8SRGEr`
- Model: `eleven_multilingual_v2`

Example:

```powershell
$env:ELEVENLABS_API_KEY="your-key"
python scripts/generate-elevenlabs-vo.py
```

Output files are written to `public/ep01/audio`.

## Audio notes

- Keep narration restrained and investigative.
- Leave deliberate silence after the death line and after the congressional quote.
- Use the rotary phone motif only at the open and close.
- Keep music supportive, not dominant.
