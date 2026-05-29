# ERASED EP01 Production Guide

This repository now contains a full proof-quality Episode 01 visual pipeline.
What remains is locking the actual episode cut, then adding narration and final
mix polish.

## Current state

- Script and take segmentation are in `src/episode01-data.ts`
- ElevenLabs generation helper is in `scripts/generate-elevenlabs-vo.py`
- Downloaded archival stills live in `public/images`
- Proof comps now exist for `T01` through `T16`
- The episode assembly now sequences the proof comps in `Episode01Storyboard`
- Temp ambience and SFX now live in `public/ep01/audio`
- Asset integrity tracking now starts in `src/ep01-asset-manifest.ts`
- Production rules now live in `IMPLEMENTATION-SPEC.md`

## Research response

Frances R. Curcio replied with a useful source packet and confirmed there is no
digital catalogue to send from the Garibaldi-Meucci Museum. The bibliography is
strong enough to push EP01 harder into documentary territory rather than a
light proof-comp episode.

Useful anchors from the response:

- Basilio Catania, especially the 2001, 2002, and 2004 articles
- `House Resolution No. 269` and the govinfo PDF
- Laura Chaparro's Open Mind piece
- `Scientific American Supplement` on Meucci's claims
- Schiavo, Nese / Nicotra, and the Tony DeNonno / Anton Evangelista films

Production implication:

- EP01 should now lean into an archival documentary voice
- On-screen documents can carry more overt citation and institutional framing
- Narration should sound confident, investigative, and source-backed rather than
  merely explanatory

## Suggested next steps

1. Generate or record narration files `T01.mp3` through `T16.mp3` with ElevenLabs.
2. Re-preview `Episode01WithAudio` with the real narration bed.
3. Tune pacing, inserts, and voice/music levels against the actual read.
4. Lock the documentary cut and then do one final source and citation pass.
5. Fill in source URLs inside `src/ep01-asset-manifest.ts` as archival sources are confirmed.

## Narration generation

Use ElevenLabs with the configured voice:

- Voice ID: `onwK4e9ZLuTAKqWW03F9`
- Model: `eleven_multilingual_v2`

Example:

```powershell
$env:ELEVENLABS_API_KEY="your-key"
python scripts/generate-elevenlabs-vo.py
```

Output files are written to `public/ep01/audio`.

If ElevenLabs blocks generation, use any alternative provider or manual record
workflow, but keep the output filenames as `T01.mp3` through `T16.mp3`.

Narration note:

- There is currently no narration-enabled root composition exposed because the
  required `T01.mp3` through `T16.mp3` files are not present yet.
- Once those files exist in `public/ep01/audio`, re-enable the narration render
  target in `src/Root.tsx`.
- The root stays narration-disabled until the generated files are physically
  present.

## Audio notes

- Keep narration restrained and investigative.
- Leave deliberate silence after the death line and after the congressional quote.
- Use the rotary phone motif only at the open and close.
- Keep music supportive, not dominant.
- Treat the piece as a full archival documentary, not a minimal proof reel.

## Current Render Targets

- `Episode01Storyboard`: proof-comp assembly with no audio
- `Episode01WithAudio`: proof-comp assembly with temp ambience and SFX
- `Episode01StoryboardDebug`: rough shot-plan debug view
- `Episode01Take01Proof` ... `Episode01Take16Proof`: individual take proofs
