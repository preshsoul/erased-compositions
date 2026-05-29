/**
 * transcript-to-caption.ts
 *
 * Convert a whisper-timestamped transcript into documentary-style caption
 * blocks suitable for EpisodeCaption rendering.
 *
 * Strategy:
 *  - Group words into blocks of 4–9 words each
 *  - Prefer splitting at sentence-ending punctuation ( . ! ? )
 *  - Fall back to mid-sentence punctuation ( , ; — ) when blocks get long
 *  - Each block carries start (first word start), end (last word end), and
 *    the joined text string
 */

import type { TranscriptWord } from "../types/ep01-transcript";

export interface CaptionBlock {
  /** Display text for this caption line */
  readonly text: string;
  /** Start time in seconds (from first word) */
  readonly start: number;
  /** End time in seconds (from last word) */
  readonly end: number;
  /** Index into the original words array for the first word */
  readonly wordIndexStart: number;
  /** Index past the last word (exclusive) */
  readonly wordIndexEnd: number;
}

const MIN_WORDS = 4;
const MAX_WORDS = 9;

const SENTENCE_BREAK = new Set([".", "!", "?", ".\"", "!\"", "?\""]);
const SOFT_BREAK = new Set([",", ";", "—", ":", ",\"", ";\""]);

function shouldBreakAfter(word: TranscriptWord): "hard" | "soft" | "none" {
  const text = word.text.trim();
  if (SENTENCE_BREAK.has(text)) return "hard";
  if (SOFT_BREAK.has(text)) return "soft";
  // Words ending with sentence punctuation
  if (/[.!?]["»)]?$/.test(text)) return "hard";
  // Words ending with soft punctuation
  if (/[,;:]$/.test(text)) return "soft";
  return "none";
}

/**
 * Group transcript words into caption blocks.
 * Returns one block per readable chunk — targets 4–9 words,
 * respects punctuation boundaries, never leaves a single-word orphan.
 */
export function wordsToCaptionBlocks(
  words: readonly TranscriptWord[],
): CaptionBlock[] {
  if (words.length === 0) return [];

  const blocks: CaptionBlock[] = [];
  let blockStart = 0;

  while (blockStart < words.length) {
    let blockEnd = Math.min(blockStart + MAX_WORDS, words.length);

    // If the remaining words fit in one block, take them all
    if (words.length - blockStart <= MAX_WORDS) {
      blockEnd = words.length;
    } else {
      // Walk backward from blockEnd to find a good break point
      let breakIdx = -1;
      for (let i = blockEnd - 1; i >= blockStart + MIN_WORDS; i--) {
        const kind = shouldBreakAfter(words[i]);
        if (kind === "hard") {
          breakIdx = i;
          break;
        }
        if (kind === "soft" && breakIdx === -1) {
          breakIdx = i;
        }
      }

      if (breakIdx >= 0) {
        blockEnd = breakIdx + 1; // include the punctuation word
      } else {
        // No good break — just use MAX_WORDS
        blockEnd = blockStart + MAX_WORDS;
      }
    }

    // Avoid leaving a single-word orphan at the end
    const remaining = words.length - blockEnd;
    if (remaining === 1 && blockEnd - blockStart > MIN_WORDS) {
      blockEnd = words.length; // absorb the orphan
    }

    const blockWords = words.slice(blockStart, blockEnd);
    const text = blockWords
      .map((w) => w.text)
      .join(" ")
      .replace(/\s([.,;:!?])/g, "$1") // collapse space before punctuation
      .replace(/\s+/g, " ")
      .trim();

    blocks.push({
      text,
      start: blockWords[0].start,
      end: blockWords[blockWords.length - 1].end,
      wordIndexStart: blockStart,
      wordIndexEnd: blockEnd,
    });

    blockStart = blockEnd;
  }

  return blocks;
}

/**
 * Return the caption block that should be active at a given time in seconds.
 * Returns null if no block is active (before first word or after last word).
 */
export function activeCaptionAtTime(
  blocks: readonly CaptionBlock[],
  timeSeconds: number,
): CaptionBlock | null {
  for (const block of blocks) {
    if (timeSeconds >= block.start && timeSeconds <= block.end) {
      return block;
    }
  }
  return null;
}

/**
 * Return the caption block that should be active at a given frame,
 * given 25 fps and the transcript's caption blocks.
 */
export function activeCaptionAtFrame(
  blocks: readonly CaptionBlock[],
  frame: number,
  fps: number = 25,
): CaptionBlock | null {
  if (blocks.length === 0) return null;

  // Check each block by converting start/end to frames
  for (const block of blocks) {
    const blockStartFrame = block.start * fps;
    const blockEndFrame = block.end * fps;
    if (frame >= blockStartFrame && frame <= blockEndFrame) {
      return block;
    }
  }

  return null;
}
