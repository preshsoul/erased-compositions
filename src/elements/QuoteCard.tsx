import React, { Fragment } from "react";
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

type QuoteCardProps = {
  readonly quote: string;
  readonly attribution: string;
  readonly accentWords?: readonly string[];
  readonly secondaryWords?: readonly string[];
};

export const QuoteCard: React.FC<QuoteCardProps> = ({
  quote,
  attribution,
  accentWords = [],
  secondaryWords = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = quote.split(" ");
  const accentWordSet = new Set(accentWords);
  const secondaryWordSet = new Set(secondaryWords);

  const wordAnimations = words.map((_, index) => {
    const start = index * 4;
    const value = spring({
      frame: Math.max(0, frame - start),
      fps,
      durationInFrames: 12,
      config: SPRINGS.heavy,
    });
    const eased = easeOutExpo(Math.min(value, 1));
    return {
      opacity: eased,
      translateY: (1 - eased) * 14,
      scale: 0.94 + eased * 0.06,
    };
  });

  const quoteReveal = progress(frame, 0, 18);
  const attrStart = words.length * 4 + 10;
  const attrReveal = progress(frame, attrStart, 14);
  const bgPulse = interpolate(frame % 220, [0, 110, 220], [0.028, 0.045, 0.028], {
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
          background: `radial-gradient(ellipse 60% 54% at 42% 50%, rgba(192,57,43,${bgPulse}) 0%, transparent 100%)`,
          pointerEvents: "none",
        }}
      />
      <div style={vignetteStyle(0.52)} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "0 250px",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 34,
            maxWidth: 980,
            transform: `translateX(${interpolate(frame, [0, 170], [0, 10])}px)`,
          }}
        >
          <div
            style={{
              width: 4,
              alignSelf: "stretch",
              borderRadius: 2,
              backgroundColor: ERASED_BRAND.colors.accent,
              transformOrigin: "top",
              transform: `scaleY(${easeOutExpo(quoteReveal)})`,
              boxShadow: "0 0 16px rgba(192,57,43,0.28)",
            }}
          />

          <div>
            <div
              style={{
                position: "relative",
                fontFamily: ERASED_BRAND.fonts.serif,
                fontSize: 30,
                lineHeight: 1.7,
                color: ERASED_BRAND.colors.textPrimary,
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: -36,
                  top: -10,
                  fontSize: 84,
                  color: "rgba(245,245,240,0.14)",
                  opacity: quoteReveal,
                }}
              >
                &ldquo;
              </span>

              {words.map((word, index) => {
                const rawWord = index === words.length - 1 ? word.replace(/[.]$/, "") : word;
                const normalizedWord = rawWord.replace(/[.,]/g, "");
                const isAccent = accentWordSet.has(word) || accentWordSet.has(normalizedWord);
                const isSecondary =
                  secondaryWordSet.has(word) || secondaryWordSet.has(normalizedWord);

                return (
                  <Fragment key={`${word}-${index}`}>
                    <span
                      style={{
                        display: "inline-block",
                        marginRight: 9,
                        opacity: wordAnimations[index].opacity,
                        transform: `translateY(${wordAnimations[index].translateY}px) scale(${wordAnimations[index].scale})`,
                        color: isAccent
                          ? ERASED_BRAND.colors.accent
                          : isSecondary
                            ? ERASED_BRAND.colors.textSecondary
                            : ERASED_BRAND.colors.textPrimary,
                        fontWeight: isAccent ? 600 : 400,
                        textShadow: isAccent
                          ? "0 0 18px rgba(192,57,43,0.24)"
                          : "none",
                      }}
                    >
                      {rawWord}
                    </span>
                    {index === words.length - 1 ? (
                      <span
                        style={{
                          color: "rgba(245,245,240,0.14)",
                          fontSize: 84,
                          lineHeight: 0,
                          verticalAlign: "sub",
                          opacity: wordAnimations[index].opacity,
                        }}
                      >
                        .&rdquo;
                      </span>
                    ) : null}
                  </Fragment>
                );
              })}
            </div>

            <div
              style={{
                marginTop: 32,
                fontFamily: ERASED_BRAND.fonts.condensed,
                fontSize: 16,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: ERASED_BRAND.colors.textMuted,
                opacity: easeOutExpo(attrReveal),
                transform: `translateY(${(1 - easeOutExpo(attrReveal)) * 10}px)`,
              }}
            >
              {attribution}
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <div style={scanlineStyle(0.024)} />
      <div style={animatedGrainStyle(frame, 0.045)} />
    </AbsoluteFill>
  );
};
