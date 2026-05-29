# Transcript Schema

## Purpose

The transcript layer exists to make narration timing real instead of estimated. It powers:

- take durations
- captions
- timing review
- possible subtitle export

## Output Location

Generated transcript files live in:

- `public/ep01/transcripts/T01.json`
- `public/ep01/transcripts/T02.json`
- ...
- `public/ep01/transcripts/T16.json`

## Canonical Shape

```json
{
  "takeId": "T01",
  "language": "en",
  "durationSeconds": 12.34,
  "segments": [
    {
      "start": 0.12,
      "end": 2.87,
      "text": "In December 1871, an Italian immigrant..."
    }
  ],
  "words": [
    {
      "text": "In",
      "start": 0.12,
      "end": 0.26,
      "confidence": 0.98
    }
  ]
}
```

## Field Meanings

- `takeId`: must match `T01` to `T16`
- `language`: detected or forced language code
- `durationSeconds`: authoritative take duration from the audio/transcript pass
- `segments`: sentence or phrase groups from the transcription pass
- `words`: normalized word-level timing entries

## Timing Rules

- Transcript timing is the preferred source of truth when available.
- WPM-derived timing is fallback only.
- Caption grouping should be based on `words`, not just `segments`.

## Regeneration Triggers

Regenerate transcript files when:

- narration is rerecorded
- a take text changes materially
- timing is audibly off
- caption grouping becomes poor because delivery changed

## Validation Expectations

Each transcript file should satisfy:

- correct `takeId`
- non-empty `words`
- `durationSeconds > 0`
- `start <= end` for all timing entries
- monotonic ordering across the word list

## Fallback Behavior

If a transcript file is missing:

- the project may still preview using estimated timing
- final narrated delivery should not be considered locked

If a transcript file is malformed:

- reject it in the loader
- log a clear error
- fall back only if explicitly allowed
