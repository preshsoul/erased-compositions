import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import type { EpisodeTranscript } from "../types/ep01-transcript";
import {
  wordsToCaptionBlocks,
  activeCaptionAtFrame,
} from "../lib/transcript-to-caption";
import { CaptionBlockView } from "./CaptionBlock";

type EpisodeCaptionProps = {
  readonly transcript: EpisodeTranscript;
  readonly enabled?: boolean;
  readonly maxWidth?: number;
};

/**
 * Full-episode caption overlay.
 *
 * Pass an EpisodeTranscript (from whisper-timestamped JSON) and this
 * component renders the active caption block based on the current frame.
 * Set `enabled = false` to suppress captions without removing the component.
 */
export const EpisodeCaption: React.FC<EpisodeCaptionProps> = ({
  transcript,
  enabled = true,
  maxWidth,
}) => {
  const frame = useCurrentFrame();

  const blocks = useMemo(
    () => wordsToCaptionBlocks(transcript.words),
    [transcript],
  );

  if (!enabled || blocks.length === 0) return null;

  const activeBlock = activeCaptionAtFrame(blocks, frame, 25);
  if (!activeBlock) return null;

  return (
    <CaptionBlockView
      block={activeBlock}
      frame={frame}
      maxWidth={maxWidth}
    />
  );
};
