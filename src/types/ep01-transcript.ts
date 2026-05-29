/**
 * Single word-level token from whisper-timestamped output,
 * normalized to our project shape.
 */
export interface TranscriptWord {
  readonly text: string;
  readonly start: number;
  readonly end: number;
  readonly confidence: number;
}

/**
 * A segment groups consecutive words into a sentence-like span.
 * This mirrors the whisper-timestamped segment model but is
 * kept minimal so we can swap transcription engines later.
 */
export interface TranscriptSegment {
  readonly text: string;
  readonly start: number;
  readonly end: number;
  readonly words: TranscriptWord[];
}

/**
 * One take's full transcript JSON shape.
 * Written to public/ep01/transcripts/{takeId}.json by transcribe-ep01.py
 */
export interface EpisodeTranscript {
  readonly takeId: string;
  readonly language: string;
  readonly durationSeconds: number;
  readonly segments: TranscriptSegment[];
  readonly words: TranscriptWord[];
}
