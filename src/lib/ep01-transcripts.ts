import type { EpisodeTranscript } from "../types/ep01-transcript";
import { EP01_TAKE_ORDER } from "../episode01-data";

/**
 * In-memory cache of loaded transcripts keyed by takeId.
 * Populated lazily so we never fetch during render unless needed.
 */
const transcriptCache = new Map<string, EpisodeTranscript>();

/**
 * Load a transcript JSON file from the public directory.
 * Works both in Remotion Studio (dev) and during rendering.
 */
export async function loadTranscriptForTake(
  takeId: string,
): Promise<EpisodeTranscript | null> {
  const cached = transcriptCache.get(takeId);
  if (cached) return cached;

  try {
    const url = `/ep01/transcripts/${takeId}.json`;
    const res = await fetch(url);
    if (!res.ok) return null;

    const data: EpisodeTranscript = await res.json();
    transcriptCache.set(takeId, data);
    return data;
  } catch {
    return null;
  }
}

/**
 * Synchronous getter that returns the cached transcript or null.
 * Use this inside Remotion components (render must be sync).
 * Call loadTranscriptForTake at module level or in an effect first.
 */
export function getTranscriptForTake(
  takeId: string,
): EpisodeTranscript | null {
  return transcriptCache.get(takeId) ?? null;
}

/**
 * Return the duration of a take from its transcript, in seconds.
 * Falls back to null if no transcript is loaded — callers should
 * chain with takeDurationInFrames for a graceful fallback.
 */
export function getTakeDurationFromTranscript(
  takeId: string,
): number | null {
  const t = getTranscriptForTake(takeId);
  if (t?.durationSeconds && t.durationSeconds > 0) return t.durationSeconds;

  // Fallback: use last word end time
  if (t?.words.length) {
    const lastWord = t.words[t.words.length - 1];
    return lastWord.end;
  }

  return null;
}

/**
 * Return true when a transcript JSON has been loaded and cached
 * for the given takeId.
 */
export function hasTranscriptForTake(takeId: string): boolean {
  return transcriptCache.has(takeId);
}

/**
 * Pre-load all EP01 transcripts at once.
 * Call once at app startup or inside a useEffect.
 * Returns a map of takeId → transcript (omitting failed loads).
 */
export async function preloadAllTranscripts(): Promise<
  Map<string, EpisodeTranscript>
> {
  const results = await Promise.allSettled(
    EP01_TAKE_ORDER.map(async (takeId) => {
      const t = await loadTranscriptForTake(takeId);
      return { takeId, transcript: t };
    }),
  );

  const loaded = new Map<string, EpisodeTranscript>();
  for (const result of results) {
    if (result.status === "fulfilled" && result.value.transcript) {
      loaded.set(result.value.takeId, result.value.transcript);
    }
  }

  return loaded;
}
