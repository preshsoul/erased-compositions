# Future Platform

## Purpose

This document separates current production needs from future platform ambitions, so the repo does not get pulled into premature product-building.

## Current Scope

Right now the repo is a code-first documentary episode production workspace built in Remotion.

The current goals are:

- finish EP01 well
- stabilize narration timing
- complete source integrity
- improve repeatability

## Future Scope Candidates

### Review app layer

Potential basis:

- `remotion-dev/template-next-app-dir`

Possible future pages:

- Episode overview
- Take review
- Transcript review
- Asset manifest browser
- Render history
- Style guide

### Editor layer

Potential basis:

- `designcombo/react-video-editor`
- `ncounterspecialist/twick`

Use only if:

- non-code editing becomes a bottleneck
- timeline review is repeatedly painful
- collaborators need a browser-native review or editing surface

## Decision Gates

Do not start the app/editor path until:

- EP01 has a final narrated render
- transcript timing pipeline is working
- source integrity docs are in place
- a second episode or repeatable production process exists

## Future Page Map

If a review app is added later, the first useful pages are:

- `episodes`
- `episodes/ep01`
- `episodes/ep01/takes/[takeId]`
- `assets`
- `assets/[assetId]`
- `transcripts/ep01`
- `renders`
- `style-guide`

## Design Direction

The future app should feel like an editorial workstation:

- archive-informed
- calm and dense
- evidence-focused
- serif/sans contrast
- no generic SaaS dashboard look

## Non-Goals For The Current Repo

These are explicitly not immediate goals:

- multi-user editing platform
- hosted render product
- generalized AI video SaaS
- broad CMS-style episode management

## Re-evaluation Trigger

Revisit future platform adoption when recurring workflow pain is clearly more expensive than keeping the repo code-first.
