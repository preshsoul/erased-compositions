# Repo Adoption

## Purpose

This file records every external repository or toolchain intentionally considered for `erased-compositions`, along with its role, status, and ownership expectations.

## Adopt Now

### openai/whisper

- Repo: <https://github.com/openai/whisper>
- Status: Adopt now
- Purpose: take transcription and baseline speech-to-text
- Local integration:
  - `requirements-video.txt`
  - `scripts/transcribe-ep01.py`
  - `src/lib/ep01-transcripts.ts`
- Risk: moderate Python/tooling setup, low design risk
- Owner: narration and timing workflow owner

### linto-ai/whisper-timestamped

- Repo: <https://github.com/linto-ai/whisper-timestamped>
- Status: Adopt now
- Purpose: word-level timestamps for pacing and captions
- Local integration:
  - `requirements-video.txt`
  - `scripts/transcribe-ep01.py`
  - transcript timing helpers
- Risk: transcript schema drift if not normalized
- Owner: narration and editorial timing owner

### FFmpeg/FFmpeg

- Repo: <https://github.com/FFmpeg/FFmpeg>
- Status: Adopt now
- Purpose: validation, encode, finalize, QC
- Local integration:
  - `scripts/validate-ep01-audio.ps1`
  - `scripts/render-ep01.ps1`
  - `scripts/finalize-ep01.ps1`
- Risk: environment and PATH differences
- Owner: render/delivery owner

## Adopt Selectively

### av/remotion-bits

- Repo: <https://github.com/av/remotion-bits>
- Status: Selective adoption only
- Purpose: motion design references and reusable animation patterns
- Local integration:
  - `src/motion/`
  - `src/elements/`
  - possibly `src/motionUtils.ts`
- Risk: visual language dilution if copied indiscriminately
- Owner: motion design owner

### remotion-dev/remotion

- Repo: <https://github.com/remotion-dev/remotion>
- Status: Core dependency, later upgrade target
- Purpose: rendering engine and official implementation reference
- Local integration:
  - `package.json`
  - `package-lock.json`
  - all compositions indirectly
- Risk: version upgrades may affect render and audio behavior
- Owner: repo technical maintainer

## Adopt Later If Productization Becomes Real

### remotion-dev/template-next-app-dir

- Repo: <https://github.com/remotion-dev/template-next-app-dir>
- Status: Later
- Purpose: management app, pages, render UI, workflow tooling
- Likely local integration:
  - future `app/` layer
  - review tooling
  - render dashboard
- Risk: architecture churn if introduced too early
- Owner: future frontend/product owner

### designcombo/react-video-editor

- Repo: <https://github.com/designcombo/react-video-editor>
- Status: Later, evaluate only if timeline editing pain is real
- Purpose: browser-based editing and timeline tooling
- Risk: large product/tooling surface
- Owner: future internal tools owner

### ncounterspecialist/twick

- Repo: <https://github.com/ncounterspecialist/twick>
- Status: Later, alternate product/editor path
- Purpose: richer long-term editing or generation platform
- Risk: strategic commitment; do not pair with another editor platform without evaluation
- Owner: future platform owner

## Study Only

### remotion-dev/github-unwrapped

- Repo: <https://github.com/remotion-dev/github-unwrapped>
- Status: Study only
- Purpose: architecture and scale reference
- Integration: none directly

### calesthio/OpenMontage

- Repo: <https://github.com/calesthio/OpenMontage>
- Status: Study only
- Purpose: documentary montage and workflow inspiration
- Integration: none directly

## Decision Rules

Before adopting a new repo, answer:

- Does it help lock EP01 faster?
- Does it replace guessed timing with real timing?
- Does it improve documentary integrity?
- Does it reduce repeated production work?
- Can it be removed later without breaking the repo?

If most answers are no, keep it in backlog.
