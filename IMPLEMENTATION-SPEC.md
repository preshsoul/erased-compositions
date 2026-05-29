# ERASED Implementation Spec

This document turns the visual/audio vision for ERASED into production rules that
can actually be followed in Remotion and Resolve.

It is intentionally stricter than the high-level creative brief. If a decision is
unclear during production, prefer the defaults below over inventing a new pattern.

## 1. Visual System

### 1.1 Canvas

The canvas is always active under every frame.

Rules:
- Always include animated grain.
- Always include center-weighted depth via a soft radial gradient.
- Always include a subtle vignette.
- Only one slow temperature shift may be active at a time.

Defaults:
- Grain opacity: `0.03-0.05`
- Vignette strength: `0.4-0.6`
- Temperature shift duration: `375-750 frames` at 25fps

Fallback:
- If temperature animation feels too busy, keep the canvas neutral charcoal and
  use only grain + depth + vignette.

Constraints:
- Only `2 continuous motions` may be active in a shot, excluding grain.
- The canvas must never read as a flat single-color background.

### 1.2 Spatial Rules

Zones:
- Primary zone: center `70%` width, center `80%` height
- Support zones: margins outside the primary zone
- No-go zone: outer `5%` of every edge

Rules:
- Only one primary element at a time.
- A support element may coexist with the primary element.
- Two equal-weight competing elements are not allowed unless the shot is an
  intentional comparison composition.

### 1.3 Overlap And Breathing

Defaults:
- Normal overlap window: `12-20 frames`
- Breathing pause at section boundaries: `25-50 frames`
- Default exit fade: `14-20 frames`
- Default drift-and-fade exit: `16-24 frames`

Rules:
- The screen should almost never clear completely between normal shots.
- Section boundaries may breathe on the canvas alone.
- Emotional beats simplify; evidence beats may densify.

## 2. Element Library

Every element type has a full version, simplified version, and emergency fallback.

### 2.1 TextCard

Default:
- IBM Plex Sans Condensed
- `2-5` words
- character-by-character entrance
- subtle hold shimmer only if the frame otherwise feels dead

Timing:
- character reveal: `2-4 frames` per character
- settle: `3-6 frames`
- hold: `75-175 frames`

Fallback:
- whole phrase fades in over `10-14 frames`

### 2.2 ArchivalImage

Default:
- desaturated slightly
- soft warm aging bias
- shadow under image
- restrained Ken Burns drift

Timing:
- side entry: `14-22 frames`
- hold: `100-200 frames`
- drift scale: max `1.00 -> 1.02`

Fallback:
- static still with simple fade in/out

### 2.3 SourceDocument

Definition:
- real archival scan or screenshot of a primary/secondary record

Default:
- use real source with minimal enhancement
- allow highlight overlays only if clearly non-destructive

Fallback:
- static crop with label only

### 2.4 ConstructedDocument

Definition:
- designed bureaucratic or informational paper created by production

Rules:
- must never be presented as if it is a real historical source
- must be internally labeled as `Constructed`

Default:
- off-white card
- serif body
- formal hierarchy

Fallback:
- plain title + metadata panel

### 2.5 StampEffect

Default:
- used only on document-type compositions
- impact shake `3-5 frames`
- stamp descent `6-10 frames`
- one decisive thud SFX

Fallback:
- stamp appears without descent, plus short impact sound

### 2.6 DataVisualization

Default:
- minimal chart chrome
- line draw or count-up animation
- highlight key data only when narration points to it

Fallback:
- static chart with one pulse accent

### 2.7 Portrait

Default:
- intro card on first mention
- name + role/subtitle
- subtle scale drift only

Fallback:
- still portrait plus lower-third text

### 2.8 QuoteCard

Default:
- quotation marks first
- quote text builds by word or line
- attribution last

Fallback:
- full quote fades in as a single block

### 2.9 MapView

Default:
- dark editorial cartography
- zoom or route trace

Fallback:
- static map with pulse marker

Emergency fallback:
- location text card only

### 2.10 OutsideFootage

Default:
- contained frame, not fullscreen by default
- graded to the episode palette
- diegetic audio only if it supports VO and remains low

Fallback:
- freeze-frame still from the clip with drift

### 2.11 SectionTransition

Default:
- canvas breath
- short centered title
- `50-75` frame total duration

Fallback:
- no title, canvas-only pause

### 2.12 ContextualAccents

Definition:
- ambient money, letters, particles, confetti-like supporting motion

Strict rules:
- never more than one accent family at once
- never longer than `150-200 frames`
- never in back-to-back scenes
- never during the strongest evidence reveal
- never as the main visual

Fallback:
- skip entirely

## 3. Source Integrity

Every asset must be tagged internally with one of:
- `Primary`
- `Secondary`
- `Constructed`
- `Atmospheric`

Rules:
- `Constructed` assets must never be edited to imply they are `Primary`.
- `Atmospheric` visuals cannot carry factual burden on their own.
- The strongest factual claims should be supported with `Primary` or `Secondary`
  visuals whenever possible.
- If no real source visual exists, prefer an explicit label over silent
  substitution.

Minimum manifest fields per asset:
- `assetId`
- `type`
- `sourceUrl`
- `rightsNote`
- `localPath`
- `intendedUse`

## 4. Sound System

### 4.1 Ambient Bed

Always on unless intentionally muted for a special moment.

Defaults:
- level: roughly `-30dB` to `-35dB` under VO
- no abrupt tonal shifts
- emotional changes take `375-750 frames`

### 4.2 Music

Rules:
- music is not continuous
- no more than `3-4` major swell-to-silence moments per episode
- no music under the most legally sensitive or fact-sensitive lines

Defaults:
- enter on openings, transitions, reflection, and ending
- exit for hard factual reveals

### 4.3 SFX

Rules:
- no more than `1 foreground SFX event` every `38-50 frames` on average outside
  dense investigative passages
- stamp impacts are among the loudest events
- typing SFX must stay subliminal

Defaults:
- text: keystroke
- archival/doc placement: paper settle
- chart draw: electronic trace
- transition: gavel or decisive tone
- side entry: soft whoosh
- ambient accents: flutter/shimmer

### 4.4 Silence

Definition:
- ambient bed only, no music and no active foreground SFX

Use for:
- post-reveal absorption
- pre-transition breath
- high-emotion narration pauses

## 5. Tool Split

### Always In Remotion

- canvas
- text cards
- portrait cards
- quote cards
- document cards
- stamp effects
- data visualizations
- section transitions
- split comparison compositions

### Usually In Resolve

- full episode assembly
- VO placement
- music bed
- SFX mix
- ambient bed
- final pacing trims
- final grade

### Case By Case

- maps
- outside footage framing
- contextual accents

Decision rule:
- if the shot is a reusable motion pattern, it belongs in Remotion
- if the shot is editorial timing and mixing, it belongs in Resolve

## 6. Build Sequence

1. Build reusable element templates.
2. Source assets and create asset manifest metadata.
3. Record or generate VO.
4. Transcribe/timestamp VO if timing precision is needed.
5. Build one proof-of-concept take end-to-end.
6. Validate animation, readability, and compression behavior.
7. Build the remaining takes using the validated rules.
8. Assemble in Resolve.
9. Mix, grade, export.

## 7. Proof-Of-Concept Rule

Do not perfect the whole episode first.

The first target is:
- one polished take
- one acceptable full-episode assembly
- one refinement pass after that

Current recommendation:
- use the opening or first evidence-heavy section as the proof-of-concept take

## 8. Episode 01 Status

What already exists in this repo:
- branded Remotion motion language
- Episode 01 storyboard composition
- per-take narration text
- archive stills in `public/images`
- audio-generation helper script

What still needs to exist:
- final narration assets in `public/ep01/audio`
- music and SFX library
- a final polished Episode 01 composition or Resolve assembly

## 9. Immediate Next Step

The next production move is not “build everything.”

It is:
- create one polished proof-of-concept take using these rules
- then expand the validated pattern across Episode 01
