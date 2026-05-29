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
import { SPRINGS, easeOutExpo, typewriterOpacity } from "../motionUtils";

type PortraitCardProps = {
  readonly src: string;
  readonly name: string;
  readonly subtitle?: string;
  readonly align?: "left" | "right" | "center";
  readonly width?: number;
  readonly top?: number;
  readonly tone?: "cold" | "neutral" | "warm";
};

export const PortraitCard: React.FC<PortraitCardProps> = ({
  src,
  name,
  subtitle,
  align = "left",
  width = 620,
  top = 160,
  tone = "cold",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const reveal = spring({
    frame,
    fps,
    durationInFrames: 18,
    config: SPRINGS.confident,
  });
  const eased = easeOutExpo(Math.min(reveal, 1));
  const xBase = align === "left" ? 130 : align === "right" ? 1170 : 650;
  const enterOffset = align === "left" ? -120 : align === "right" ? 120 : 0;
  const drift = interpolate(frame, [0, 220], [0, 10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tint =
    tone === "warm"
      ? "sepia(0.14) saturate(0.96)"
      : tone === "neutral"
        ? "sepia(0.1) saturate(0.88)"
        : "grayscale(0.08) sepia(0.08) saturate(0.8)";

  const nameWords = name.split(" ");

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: xBase + (1 - eased) * enterOffset,
          top,
          width,
          opacity: eased,
          transform: `translateX(${align === "right" ? -drift : drift}px) scale(${1 + frame / 4000})`,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "280px 1fr",
            gap: 22,
            alignItems: "stretch",
            backgroundColor: "rgba(245,240,232,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 18,
            overflow: "hidden",
            boxShadow: "0 30px 80px rgba(0,0,0,0.36)",
          }}
        >
          <div
            style={{
              position: "relative",
              minHeight: 360,
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
            }}
          >
            <Img
              src={staticFile(src)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: `${tint} contrast(0.95) brightness(0.9)`,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(10,10,10,0.12) 0%, rgba(10,10,10,0.42) 100%)",
              }}
            />
          </div>

          <div
            style={{
              padding: "26px 28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
            }}
          >
            <div
              style={{
                fontFamily: ERASED_BRAND.fonts.condensed,
                fontSize: 16,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: ERASED_BRAND.colors.accent,
                marginBottom: 16,
              }}
            >
              Name in the record
            </div>
            <div
              style={{
                fontFamily: ERASED_BRAND.fonts.serif,
                fontSize: 46,
                lineHeight: 1.02,
                color: ERASED_BRAND.colors.textPrimary,
              }}
            >
              {nameWords.map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  style={{
                    opacity: typewriterOpacity(frame, index, {
                      framesPerUnit: 4,
                      holdFrames: 5,
                      offset: 8,
                    }),
                    display: "inline-block",
                    marginRight: 12,
                  }}
                >
                  {word}
                </span>
              ))}
            </div>
            {subtitle ? (
              <div
                style={{
                  marginTop: 18,
                  fontFamily: ERASED_BRAND.fonts.condensed,
                  fontSize: 18,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: ERASED_BRAND.colors.textSecondary,
                  maxWidth: 260,
                  lineHeight: 1.45,
                }}
              >
                {subtitle}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
