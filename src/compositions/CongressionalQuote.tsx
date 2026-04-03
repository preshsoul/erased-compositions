/**
 * ERASED — Congressional Quote (UPGRADED)
 *
 * What changed:
 * - Words cascade with vertical slide + opacity (not just flat fades)
 * - Key phrases are color-highlighted: "$10" in accent, "Bell" in accent
 * - Left accent bar draws itself vertically as words appear
 * - Attribution line fades in at the bottom after the quote completes
 * - Entire quote container has a subtle left-to-right parallax drift
 * - Words have micro-scale animation (tiny → full size)
 * - Background has a slow, dim red radial pulse for gravitas
 * - Film grain is medium-heavy (this is an authoritative moment)
 */

import { Fragment } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ERASED_BRAND } from "../brand";
import {
  animatedGrainStyle,
  scanlineStyle,
  vignetteStyle,
  progress,
  easeOutExpo,
  SPRINGS,
} from "../motionUtils";

const QUOTE =
  "If Meucci had been able to pay the $10 fee to maintain the caveat after 1874, no patent could have been issued to Bell.";

const WORDS = QUOTE.split(" ");

// Words that get accent-colored emphasis
const ACCENT_WORDS = new Set(["$10", "Bell."]);
const SECONDARY_ACCENT = new Set(["patent", "caveat"]);

const ATTRIBUTION = "— U.S. House Resolution 269, 2002";

export const CongressionalQuote = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── Per-word animation ────────────────────────────────────────────
  const wordAnimations = WORDS.map((_, i) => {
    const start = i * 5;
    const p = spring({
      frame: Math.max(0, frame - start),
      fps,
      durationInFrames: 12,
      config: SPRINGS.heavy,
    });
    const eased = easeOutExpo(Math.min(p, 1));
    return {
      opacity: eased,
      translateY: (1 - eased) * 16,
      scale: 0.92 + eased * 0.08,
    };
  });

  // ── Left accent bar draws as words appear ─────────────────────────
  const lastWordStart = (WORDS.length - 1) * 5;
  const barProgress = progress(frame, 0, lastWordStart + 12);
  const barEased = easeOutExpo(barProgress);

  // ── Parallax drift (entire quote drifts right slightly) ───────────
  const drift = interpolate(frame, [0, 170], [0, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── Attribution reveal (after all words) ──────────────────────────
  const attrStart = lastWordStart + 20;
  const attrReveal = progress(frame, attrStart, 14);
  const attrEased = easeOutExpo(attrReveal);

  // ── Background red pulse ──────────────────────────────────────────
  const bgPulse = frame > 20
    ? 0.03 + Math.sin(frame * 0.04) * 0.015
    : interpolate(frame, [0, 20], [0, 0.03], {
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
      {/* ── Red radial pulse ─────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 60% 50% at 40% 50%, rgba(192,57,43,${bgPulse}) 0%, transparent 100%)`,
          pointerEvents: "none",
        }}
      />

      <div style={vignetteStyle(0.5)} />

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "0 260px",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 32,
            transform: `translateX(${drift}px)`,
            maxWidth: 820,
          }}
        >
          {/* ── Left accent bar ──────────────────────────────────── */}
          <div
            style={{
              width: 4,
              minHeight: 10,
              height: `${barEased * 100}%`,
              backgroundColor: ERASED_BRAND.colors.accent,
              borderRadius: 2,
              boxShadow: `0 0 16px rgba(192,57,43,0.3)`,
              flexShrink: 0,
              alignSelf: "stretch",
              transformOrigin: "top",
              transform: `scaleY(${barEased})`,
            }}
          />

          {/* ── Quote text ───────────────────────────────────────── */}
          <div>
            <div
              style={{
                fontFamily: ERASED_BRAND.fonts.serif,
                fontWeight: 400,
                fontSize: 30,
                lineHeight: 1.7,
                textAlign: "left",
              }}
            >
              {/* Opening quote mark */}
              <span
                style={{
                  color: ERASED_BRAND.colors.textMuted,
                  fontSize: 48,
                  lineHeight: 0,
                  verticalAlign: "sub",
                  marginRight: 4,
                  opacity: wordAnimations[0]?.opacity ?? 0,
                }}
              >
                &ldquo;
              </span>

              {WORDS.map((word, i) => {
                const isAccent = ACCENT_WORDS.has(word);
                const isSecondary = SECONDARY_ACCENT.has(word);
                const isLastWord = i === WORDS.length - 1;

                const color = isAccent
                  ? ERASED_BRAND.colors.accent
                  : isSecondary
                    ? ERASED_BRAND.colors.textSecondary
                    : ERASED_BRAND.colors.textPrimary;

                const fontWeight = isAccent ? 600 : 400;
                const fontSize = isAccent ? 33 : 30;

                // Strip trailing period for "Bell." to add closing quote
                const displayWord = isLastWord ? word.replace(".", "") : word;

                return (
                  <Fragment key={`word-${i}`}>
                    <span
                      style={{
                        display: "inline-block",
                        opacity: wordAnimations[i].opacity,
                        transform: `translateY(${wordAnimations[i].translateY}px) scale(${wordAnimations[i].scale})`,
                        color,
                        fontWeight,
                        fontSize,
                        marginRight: 9,
                        willChange: "transform, opacity",
                        textShadow: isAccent
                          ? `0 0 20px rgba(192,57,43,${wordAnimations[i].opacity * 0.3})`
                          : "none",
                      }}
                    >
                      {displayWord}
                    </span>
                    {isLastWord && (
                      <span
                        style={{
                          color: ERASED_BRAND.colors.textMuted,
                          fontSize: 48,
                          lineHeight: 0,
                          verticalAlign: "sub",
                          opacity: wordAnimations[i].opacity,
                        }}
                      >
                        .&rdquo;
                      </span>
                    )}
                  </Fragment>
                );
              })}
            </div>

            {/* ── Attribution ─────────────────────────────────────── */}
            <div
              style={{
                marginTop: 32,
                fontFamily: ERASED_BRAND.fonts.condensed,
                fontWeight: 500,
                fontSize: 16,
                letterSpacing: "0.08em",
                color: ERASED_BRAND.colors.textMuted,
                opacity: attrEased,
                transform: `translateY(${(1 - attrEased) * 10}px)`,
                textTransform: "uppercase",
              }}
            >
              {ATTRIBUTION}
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <div style={scanlineStyle(0.025)} />
      <div style={animatedGrainStyle(frame, 0.05)} />
    </AbsoluteFill>
  );
};
