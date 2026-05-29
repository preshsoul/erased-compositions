import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ERASED_BRAND } from "../brand";
import { typewriterOpacity } from "../motionUtils";

type TextCardProps = {
  readonly text: string;
  readonly x?: number;
  readonly y?: number;
  readonly width?: number;
  readonly align?: "left" | "center" | "right";
  readonly accent?: string;
  readonly startFrame?: number;
  readonly top?: number;
  readonly left?: number;
};

export const TextCard: React.FC<TextCardProps> = ({
  text,
  x = 0,
  y = 0,
  width = 900,
  align = "left",
  accent = ERASED_BRAND.colors.textPrimary,
  startFrame = 0,
  top,
  left,
}) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");
  const holdGlow = interpolate(frame % 180, [0, 90, 180], [0.94, 1, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const baseLeft =
    left ??
    (align === "center" ? 960 - width / 2 : align === "right" ? 1920 - width - 140 : 140);
  const baseTop = top ?? 540 - 40;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          width,
          left: baseLeft + x,
          top: baseTop + y,
          opacity: 1,
        }}
      >
        <div
          style={{
            fontFamily: ERASED_BRAND.fonts.condensed,
            fontSize: 72,
            lineHeight: 1.04,
            textAlign: align,
            color: accent,
            textTransform: "uppercase",
            letterSpacing: "0.03em",
            textShadow: `0 0 24px rgba(0,0,0,0.28)`,
            opacity: holdGlow,
            whiteSpace: "normal",
            overflowWrap: "break-word",
          }}
        >
          {words.map((word, index) => (
            <span
              key={`${word}-${index}`}
              style={{
                opacity: typewriterOpacity(frame, index, {
                  framesPerUnit: 3,
                  holdFrames: 4,
                  offset: startFrame,
                }),
                marginRight: 16,
                display: "inline-block",
              }}
            >
              {word}
            </span>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
