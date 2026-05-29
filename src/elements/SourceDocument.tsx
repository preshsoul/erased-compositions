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
import { SPRINGS, easeOutExpo } from "../motionUtils";

type SourceDocumentProps = {
  readonly src: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly align?: "left" | "right" | "center";
  readonly width?: number;
  readonly top?: number;
  readonly focusLabel?: string;
  readonly focusBox?: {
    readonly left: string;
    readonly top: string;
    readonly width: string;
    readonly height: string;
  };
};

export const SourceDocument: React.FC<SourceDocumentProps> = ({
  src,
  title,
  subtitle,
  align = "left",
  width = 940,
  top = 118,
  focusLabel,
  focusBox,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reveal = spring({
    frame,
    fps,
    durationInFrames: 20,
    config: SPRINGS.confident,
  });
  const eased = easeOutExpo(Math.min(reveal, 1));
  const xBase = align === "left" ? 92 : align === "right" ? 888 : 490;
  const enterOffset = align === "left" ? -140 : align === "right" ? 140 : 0;
  const drift = interpolate(frame, [0, 220], [0, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const boxReveal = interpolate(frame, [24, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: xBase + (1 - eased) * enterOffset,
          top,
          width,
          opacity: eased,
          transform: `translateX(${align === "right" ? -drift : drift}px) scale(${1 + frame / 3800})`,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(245,240,232,0.06)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 16,
            boxShadow: "0 28px 80px rgba(0,0,0,0.36)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "18px 22px 14px",
              background:
                "linear-gradient(180deg, rgba(245,240,232,0.12) 0%, rgba(245,240,232,0.04) 100%)",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div
              style={{
                fontFamily: ERASED_BRAND.fonts.condensed,
                fontSize: 18,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: ERASED_BRAND.colors.accent,
              }}
            >
              Source Document
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: ERASED_BRAND.fonts.serif,
                fontSize: 30,
                color: ERASED_BRAND.colors.textPrimary,
              }}
            >
              {title}
            </div>
            {subtitle ? (
              <div
                style={{
                  marginTop: 6,
                  fontFamily: ERASED_BRAND.fonts.condensed,
                  fontSize: 17,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: ERASED_BRAND.colors.textSecondary,
                }}
              >
                {subtitle}
              </div>
            ) : null}
          </div>

          <div
            style={{
              position: "relative",
              padding: 16,
              background:
                "linear-gradient(180deg, rgba(15,15,15,0.12) 0%, rgba(15,15,15,0.28) 100%)",
            }}
          >
            <Img
              src={staticFile(src)}
              style={{
                width: "100%",
                aspectRatio: "1.42 / 1",
                objectFit: "cover",
                borderRadius: 10,
                filter: "sepia(0.28) saturate(0.82) contrast(0.96) brightness(0.92)",
              }}
            />

            {focusBox ? (
              <div
                style={{
                  position: "absolute",
                  left: focusBox.left,
                  top: focusBox.top,
                  width: focusBox.width,
                  height: focusBox.height,
                  border: `3px solid ${ERASED_BRAND.colors.accent}`,
                  boxShadow: `0 0 24px rgba(192,57,43,0.35)`,
                  opacity: boxReveal,
                }}
              />
            ) : null}

            {focusLabel ? (
              <div
                style={{
                  position: "absolute",
                  right: 28,
                  bottom: 24,
                  backgroundColor: "rgba(10,10,10,0.72)",
                  border: `1px solid rgba(255,255,255,0.08)`,
                  padding: "10px 14px",
                  borderRadius: 8,
                  fontFamily: ERASED_BRAND.fonts.condensed,
                  fontSize: 16,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: ERASED_BRAND.colors.textPrimary,
                  opacity: boxReveal,
                }}
              >
                {focusLabel}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
