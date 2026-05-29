# Asset Integrity

## Purpose

This project is not only a visual storytelling repo. It is also a documentary-claims repo. Every asset used in an episode should be traceable and honestly classified.

## Current Manifest

The Episode 01 asset manifest currently lives at:

- `src/ep01-asset-manifest.ts`

## Integrity Types

Current categories:

- `primary-source`
- `editorial-reconstruction`
- `contextual-reference`
- `branding`

## Definitions

### primary-source

An archival or official source directly tied to the historical claim.

### editorial-reconstruction

A designed or constructed visual made by production to summarize, frame, or clarify information.

### contextual-reference

A real-world visual that helps with context or atmosphere but should not carry the strongest factual burden by itself.

### branding

Series-owned visual identity assets such as end cards or branded framing.

## Required Expectations

Every actively used asset should have:

- stable `assetId`
- integrity type
- local path
- source URL
- intended use

## Future Recommended Fields

Likely next additions:

- `rightsNote`
- `sourceInstitution`
- `citationTitle`
- `dateAccessed`

Do not add these only as placeholders. Add them when real source data is available.

## Hard Rules

- Constructed visuals must not impersonate primary evidence.
- Context visuals must not silently substitute for missing evidence.
- The strongest claims in narration should pair with the strongest available asset type.

## Production Review Checklist

Before locking an episode:

- confirm every on-screen evidence asset has a manifest entry
- confirm all used entries have `sourceUrl`
- confirm editorial reconstructions are visually honest
- confirm no unsupported claim depends only on atmosphere visuals
