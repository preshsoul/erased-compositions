import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ERASED_BRAND } from "../brand";
import { SPRINGS } from "../motionUtils";

type ArchivalImageProps = {
  readonly src: string;
  readonly label?: string;
  readonly align?: "left" | "right" | "center";
  readonly width?: number;
  readonly top?: number;
  readonly temperature?: "cold" | "warm" | "neutral";
};

export const ArchivalImage: React.FC<ArchivalImageProps> = ({
  src,
  label,
  align = "left",
  width = 860,
  top = 150,
  temperature = "neutral",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const reveal = spring({
    frame,
    fps,
    durationInFrames: 18,
    config: SPRINGS.confident,
  });
  const drift = interpolate(frame, [0, 240], [0, 14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const xBase = align === "left" ? 120 : align === "right" ? 940 : 530;
  const enterOffset = align === "left" ? -120 : align === "right" ? 120 : 0;
  const tint =
    temperature === "warm"
      ? "sepia(0.22) saturate(0.96)"
      : temperature === "cold"
        ? "sepia(0.08) saturate(0.82)"
        : "sepia(0.14) saturate(0.9)";

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: xBase + (1 - reveal) * enterOffset,
          top,
          width,
          opacity: reveal,
          transform: `translateX(${align === "right" ? -drift : drift}px) scale(${1 + frame / 3000})`,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(245,240,232,0.04)",
            padding: 18,
            borderRadius: 14,
            boxShadow: "0 26px 70px rgba(0,0,0,0.34)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <Img
            src={staticFile(src)}
            style={{
              width: "100%",
              aspectRatio: "16 / 9",
              objectFit: "cover",
              borderRadius: 8,
              filter: `${tint} contrast(0.96) brightness(0.9)`,
            }}
          />
          {label ? (
            <div
              style={{
                marginTop: 14,
                fontFamily: ERASED_BRAND.fonts.condensed,
                fontSize: 18,
                letterSpacing: "0.09em",
                textTransform: "uppercase",
                color: ERASED_BRAND.colors.textSecondary,
              }}
            >
              {label}
            </div>
          ) : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};
