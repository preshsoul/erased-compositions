import React from "react";
import { interpolate } from "remotion";
import { ERASED_BRAND } from "../brand";
import { DURATION } from "../motion/tokens";
import type { CaptionBlock } from "../lib/transcript-to-caption";

type CaptionBlockProps = {
  readonly block: CaptionBlock;
  readonly frame: number;
  readonly maxWidth?: number;
};

/**
 * Renders a single documentary caption block.
 *
 * Styling rules:
 *  - Bottom-third placement with generous side padding
 *  - Semi-transparent dark backing strip for readability
 *  - Clean serif text, no flashy effects
 *  - Fades in/out at block boundaries using local frame offsets
 */
export const CaptionBlockView: React.FC<CaptionBlockProps> = ({
  block,
  frame,
  maxWidth = 1400,
}) => {
  const blockStartFrame = block.start * 25;
  const blockEndFrame = block.end * 25;

  // Local progress within this block
  const fadeInProgress = interpolate(
    frame,
    [blockStartFrame, blockStartFrame + DURATION.captionFade],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const fadeOutProgress = interpolate(
    frame,
    [blockEndFrame - DURATION.captionFade, blockEndFrame],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const opacity = Math.min(fadeInProgress, fadeOutProgress);

  // Subtle upward drift within the block
  const driftY = interpolate(
    frame,
    [blockStartFrame, blockEndFrame],
    [4, -2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  if (opacity <= 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 88,
        left: "50%",
        transform: `translateX(-50%) translateY(${driftY}px)`,
        maxWidth,
        width: "100%",
        paddingLeft: 80,
        paddingRight: 80,
        opacity,
        pointerEvents: "none",
        zIndex: 60,
      }}
    >
      {/* Backing strip */}
      <div
        style={{
          position: "absolute",
          inset: -20,
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.72) 0%, rgba(10,10,10,0.82) 50%, rgba(10,10,10,0.72) 100%)",
          borderRadius: 6,
          borderLeft: `3px solid ${ERASED_BRAND.colors.accent}`,
          boxShadow: "0 4px 32px rgba(0,0,0,0.48)",
        }}
      />

      {/* Caption text */}
      <div
        style={{
          position: "relative",
          fontFamily: ERASED_BRAND.fonts.serif,
          fontSize: 38,
          lineHeight: 1.45,
          color: ERASED_BRAND.colors.textPrimary,
          textAlign: "center",
          textShadow: "0 1px 8px rgba(0,0,0,0.6)",
          letterSpacing: "0.01em",
          textWrap: "balance",
        }}
      >
        {block.text}
      </div>
    </div>
  );
};
