import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ERASED_BRAND } from "../brand";
import {
  SPRINGS,
  animatedGrainStyle,
  easeOutExpo,
  progress,
  scanlineStyle,
  vignetteStyle,
} from "../motionUtils";

type ConstructedDocumentLine =
  | {
      readonly text: string;
      readonly highlight?: boolean;
      readonly delay?: number;
    }
  | {
      readonly divider: true;
      readonly delay?: number;
    };

type ConstructedDocumentMeta = {
  readonly label: string;
  readonly value: string;
};

type ConstructedDocumentProps = {
  readonly institution: string;
  readonly title: string;
  readonly refNumber: string;
  readonly lines: readonly ConstructedDocumentLine[];
  readonly signatureName: string;
  readonly signatureTitle: string;
  readonly stampText: string;
  readonly stampDate: string;
  readonly stampColor?: string;
  readonly metadata?: readonly ConstructedDocumentMeta[];
  readonly showSeal?: boolean;
  readonly modeLabel?: string;
  readonly statusLabel?: string;
};

const lineDelay = (index: number, line: ConstructedDocumentLine) =>
  line.delay ?? index * 5;

const stageProgress = (frame: number, start: number, duration: number) =>
  easeOutExpo(progress(frame, start, duration));

export const ConstructedDocument: React.FC<ConstructedDocumentProps> = ({
  institution,
  title,
  refNumber,
  lines,
  signatureName,
  signatureTitle,
  stampText,
  stampDate,
  stampColor = ERASED_BRAND.colors.accent,
  metadata = [],
  showSeal = false,
  modeLabel = "Editorial Reconstruction",
  statusLabel = "Constructed Record",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const docReveal = spring({
    frame: Math.max(0, frame - 10),
    fps,
    durationInFrames: 24,
    config: SPRINGS.confident,
  });
  const docEased = easeOutExpo(Math.min(docReveal, 1));

  const headerInstitution = stageProgress(frame, 34, 10);
  const headerTitle = stageProgress(frame, 43, 12);
  const headerRef = stageProgress(frame, 54, 10);
  const signatureReveal = stageProgress(frame, 108, 12);
  const stampDrop = spring({
    frame: Math.max(0, frame - 126),
    fps,
    durationInFrames: 10,
    config: {
      damping: 18,
      stiffness: 220,
      mass: 0.55,
      overshootClamping: false,
    },
  });
  const stampOpacity = interpolate(frame, [126, 132, 154], [0, 0.95, 0.84], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampImpact = interpolate(frame, [132, 136, 142], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sealReveal = showSeal ? stageProgress(frame, 150, 10) : 0;
  const metaReveal = stageProgress(frame, 168, 14);
  const exit = progress(frame, 252, 20);
  const exitScale = 1 - exit * 0.04;
  const exitTranslateY = -exit * 30;
  const bgPulse = interpolate(frame % 220, [0, 110, 220], [0.03, 0.048, 0.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ERASED_BRAND.colors.background,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 64% 56% at 50% 46%, rgba(201,168,76,${bgPulse}) 0%, transparent 72%)`,
        }}
      />
      <div style={vignetteStyle(0.58)} />

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 540,
          opacity: docEased * (1 - exit),
          transform: `translate(-50%, -50%) translateY(${(1 - docEased) * 520 + exitTranslateY}px) scale(${0.92 + docEased * 0.08 * exitScale})`,
          filter: "drop-shadow(0 22px 68px rgba(0,0,0,0.62))",
        }}
      >
        <div
          style={{
            position: "relative",
            backgroundColor: "#F4F0E8",
            border: "1px solid rgba(44,62,107,0.18)",
            borderRadius: 8,
            padding: "56px 40px 40px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(44,62,107,0.04) 0%, transparent 18%, transparent 82%, rgba(44,62,107,0.05) 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(44,62,107,0.06) 0%, rgba(44,62,107,0.02) 18%, transparent 18%, transparent 100%)",
            }}
          />

          <div
            style={{
              position: "absolute",
              top: 18,
              right: 20,
              padding: "8px 12px",
              borderRadius: 999,
              border: "1px solid rgba(44,62,107,0.24)",
              backgroundColor: "rgba(44,62,107,0.08)",
              fontFamily: ERASED_BRAND.fonts.condensed,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#2C3E6B",
            }}
          >
            {statusLabel}
          </div>

          <div
            style={{
              position: "relative",
              borderBottom: "2px solid #2C3E6B",
              paddingBottom: 16,
              marginBottom: 20,
            }}
          >
            <div
              style={{
                fontFamily: ERASED_BRAND.fonts.condensed,
                fontWeight: 700,
                fontSize: 11,
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                color: "#2C3E6B",
                marginBottom: 6,
                opacity: headerInstitution,
              }}
            >
              {institution}
            </div>
            <div
              style={{
                fontFamily: ERASED_BRAND.fonts.serif,
                fontWeight: 600,
                fontSize: 19,
                color: "#1A1A1A",
                lineHeight: 1.35,
                opacity: headerTitle,
                whiteSpace: "pre-line",
              }}
            >
              {title}
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: ERASED_BRAND.fonts.condensed,
                fontSize: 10,
                letterSpacing: "0.12em",
                color: "#8A8580",
                opacity: headerRef,
                textTransform: "uppercase",
              }}
            >
              {refNumber}
            </div>
          </div>

          <div style={{ position: "relative" }}>
            {lines.map((line, index) => {
              const reveal = stageProgress(frame, 64 + lineDelay(index, line), 8);
              if ("divider" in line) {
                return (
                  <div
                    key={`divider-${index}`}
                    style={{
                      width: 60,
                      height: 1,
                      background: "rgba(44,62,107,0.18)",
                      margin: "16px 0",
                      opacity: reveal,
                      transform: `translateY(${(1 - reveal) * 6}px)`,
                    }}
                  />
                );
              }

              return (
                <div
                  key={`line-${index}`}
                  style={{
                    fontFamily: ERASED_BRAND.fonts.serif,
                    fontSize: 13.5,
                    lineHeight: 1.8,
                    color: "#2A2A2A",
                    marginBottom: 2,
                    opacity: reveal,
                    transform: `translateY(${(1 - reveal) * 4}px)`,
                  }}
                >
                  <span
                    style={
                      line.highlight
                        ? {
                            background:
                              "linear-gradient(180deg, transparent 48%, rgba(44,62,107,0.12) 48%)",
                            color: "#1F2C47",
                            fontWeight: 600,
                            padding: "0 2px",
                          }
                        : undefined
                    }
                  >
                    {line.text}
                  </span>
                </div>
              );
            })}
          </div>

          <div
            style={{
              marginTop: 24,
              opacity: signatureReveal,
              transform: `translateY(${(1 - signatureReveal) * 8}px)`,
            }}
          >
            <div
              style={{
                width: 180,
                height: 1,
                background: "#1A1A1A",
                marginBottom: 6,
              }}
            />
            <div
              style={{
                fontFamily: ERASED_BRAND.fonts.serif,
                fontStyle: "italic",
                fontSize: 12,
                color: "#444",
              }}
            >
              {signatureName}
            </div>
            <div
              style={{
                fontFamily: ERASED_BRAND.fonts.condensed,
                fontSize: 9,
                letterSpacing: "0.12em",
                color: "#8A8580",
                textTransform: "uppercase",
              }}
            >
              {signatureTitle}
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 60,
              right: 40,
              opacity: stampOpacity * (1 - exit),
              transform: `scale(${1.8 - stampOpacity * 0.8 + stampImpact * 0.08}) rotate(-15deg) translateY(${(1 - stampDrop) * -120 + (frame % 2 === 0 ? stampImpact * -2 : stampImpact * 2)}px)`,
              transformOrigin: "center",
            }}
          >
            <div
              style={{
                width: 130,
                height: 130,
                border: `3px solid ${stampColor}`,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 5,
                  border: `1.5px solid ${stampColor}`,
                  borderRadius: "50%",
                  opacity: 0.5,
                }}
              />
              <div
                style={{
                  fontFamily: ERASED_BRAND.fonts.condensed,
                  fontWeight: 700,
                  fontSize: 16,
                  letterSpacing: "0.25em",
                  color: stampColor,
                  textTransform: "uppercase",
                }}
              >
                {stampText}
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: 30,
                  fontFamily: ERASED_BRAND.fonts.condensed,
                  fontSize: 8,
                  letterSpacing: "0.12em",
                  color: stampColor,
                  textTransform: "uppercase",
                  opacity: 0.7,
                }}
              >
                {stampDate}
              </div>
            </div>
          </div>

          {showSeal ? (
            <div
              style={{
                position: "absolute",
                bottom: 34,
                left: 40,
                padding: "10px 14px",
                borderRadius: 999,
                border: `1px solid ${stampColor}`,
                backgroundColor: "rgba(255,255,255,0.88)",
                opacity: sealReveal,
                transform: `translateY(${(1 - sealReveal) * 10}px) scale(${0.94 + sealReveal * 0.06})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: stampColor,
                fontFamily: ERASED_BRAND.fonts.condensed,
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              ★
            </div>
          ) : null}
        </div>
      </div>

      {metadata.length ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 30,
            transform: `translateX(-50%) translateY(${(1 - metaReveal) * 10}px)`,
            display: "flex",
            gap: 32,
            opacity: metaReveal * (1 - exit),
          }}
        >
          {metadata.map((item) => (
            <div key={item.label} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: ERASED_BRAND.fonts.condensed,
                  fontSize: 9,
                  letterSpacing: "0.2em",
                  color: ERASED_BRAND.colors.textMuted,
                  textTransform: "uppercase",
                  marginBottom: 3,
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontFamily: ERASED_BRAND.fonts.condensed,
                  fontWeight: 600,
                  fontSize: 13,
                  color: ERASED_BRAND.colors.textPrimary,
                }}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>
      ) : null}

      <div
        style={{
          position: "absolute",
          left: 52,
          top: 42,
          fontFamily: ERASED_BRAND.fonts.condensed,
          fontSize: 13,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: ERASED_BRAND.colors.textMuted,
        }}
      >
        {modeLabel}
      </div>

      <div style={scanlineStyle(0.024)} />
      <div style={animatedGrainStyle(frame, 0.028)} />
    </AbsoluteFill>
  );
};
