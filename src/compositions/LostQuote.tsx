/**
 * ERASED — Lost Quote (UPGRADED)
 *
 * What changed:
 * - "Lost." no longer just fades in — it assembles from visual static
 * - Phase 1 (frames 0–8): noise field pulses where the word will appear
 * - Phase 2 (frames 8–18): word materializes through a vertical wipe with blur
 * - Phase 3 (frames 18–24): micro-glitch displacement, chromatic split
 * - Phase 4 (frames 24+): settled, with slow breathing scale and red underglow
 * - Quotation marks are separate elements that drift in from the sides
 * - Period drops in with gravity (tiny spring bounce)
 * - Background has a slow radial pulse (dark breathing)
 * - Film grain is heavier here (this is the emotional gut-punch moment)
 */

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
  breathe,
  seededNoise,
  chromaticAberration,
} from "../motionUtils";

export const LostQuote = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── Phase 1: noise anticipation (frames 0–8) ─────────────────────
  const noiseIntensity = interpolate(frame, [0, 4, 8], [0, 0.15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── Phase 2: word materialize (frames 8–18) ──────────────────────
  const materialize = progress(frame, 8, 10);
  const materializeEased = easeOutExpo(materialize);
  const wordBlur = interpolate(frame, [8, 16], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Vertical clip reveal (wipe from center outward)
  const clipY = materializeEased * 50; // percentage from center

  // ── Phase 3: glitch settle (frames 18–24) ─────────────────────────
  const isGlitching = frame >= 18 && frame <= 24;
  const glitchDisplace = isGlitching
    ? Math.round(seededNoise(frame * 19.3) * 8 - 4) *
      (1 - (frame - 18) / 6)
    : 0;
  const [redShift, cyanShift] = chromaticAberration(frame, 20, 6);

  // ── Phase 4: settled breathing (frame 24+) ────────────────────────
  const settledScale = frame > 24 ? breathe(frame - 24, 0.006, 0.025) : 1;

  // ── Red underglow (builds from frame 14, pulses after 24) ─────────
  const baseGlow = interpolate(frame, [14, 24], [0, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glowPulse =
    frame > 24
      ? baseGlow + Math.sin((frame - 24) * 0.08) * 0.08
      : baseGlow;

  // ── Quotation marks drift (frames 10–22) ──────────────────────────
  const quoteReveal = progress(frame, 10, 12);
  const quoteEased = easeOutExpo(quoteReveal);
  const leftQuoteDrift = (1 - quoteEased) * 30; // drift in from left
  const rightQuoteDrift = (1 - quoteEased) * -30; // drift in from right

  // ── Period drop with bounce (frame 16) ────────────────────────────
  const periodBounce = spring({
    frame: Math.max(0, frame - 16),
    fps,
    durationInFrames: 12,
    config: {
      damping: 10,
      stiffness: 200,
      mass: 0.4,
      overshootClamping: false,
    },
  });
  const periodY = (1 - periodBounce) * -20;

  // ── Background radial pulse ───────────────────────────────────────
  const bgPulse =
    frame > 8 ? 0.04 + Math.sin(frame * 0.05) * 0.02 : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ERASED_BRAND.colors.background,
        overflow: "hidden",
      }}
    >
      {/* ── Radial background pulse ──────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 50% 40% at 50% 50%, rgba(192,57,43,${bgPulse}) 0%, transparent 100%)`,
          pointerEvents: "none",
        }}
      />

      <div style={vignetteStyle(0.65)} />

      {/* ── Noise anticipation field ─────────────────────────────── */}
      {noiseIntensity > 0 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              width: 420,
              height: 100,
              opacity: noiseIntensity,
              background:
                "repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0px, transparent 2px, rgba(255,255,255,0.05) 4px, transparent 7px), repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0px, transparent 3px, rgba(255,255,255,0.03) 5px, transparent 8px)",
              backgroundPosition: `${frame * 47}px ${frame * 31}px`,
              mixBlendMode: "screen",
            }}
          />
        </AbsoluteFill>
      )}

      {/* ── Main word container ───────────────────────────────────── */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${settledScale}) translateX(${glitchDisplace}px)`,
        }}
      >
        {/* ── Red underglow ──────────────────────────────────────── */}
        <div
          style={{
            position: "absolute",
            width: 350,
            height: 120,
            borderRadius: "50%",
            background: `radial-gradient(ellipse, rgba(192,57,43,${glowPulse}) 0%, transparent 70%)`,
            filter: "blur(30px)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 8,
          }}
        >
          {/* ── Left quotation mark ──────────────────────────────── */}
          <span
            style={{
              fontFamily: ERASED_BRAND.fonts.serif,
              fontWeight: 400,
              fontSize: 48,
              color: ERASED_BRAND.colors.textMuted,
              opacity: quoteEased * 0.5,
              transform: `translateX(${leftQuoteDrift}px)`,
              alignSelf: "flex-start",
              marginTop: -8,
            }}
          >
            &ldquo;
          </span>

          {/* ── "Lost" with vertical wipe reveal ─────────────────── */}
          <div
            style={{
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Cyan ghost */}
            {cyanShift !== 0 && (
              <span
                style={{
                  position: "absolute",
                  left: cyanShift,
                  fontFamily: ERASED_BRAND.fonts.serif,
                  fontWeight: 400,
                  fontSize: 82,
                  color: "rgba(0,200,255,0.25)",
                  letterSpacing: "0.04em",
                }}
              >
                Lost
              </span>
            )}
            {/* Red ghost */}
            {redShift !== 0 && (
              <span
                style={{
                  position: "absolute",
                  left: redShift,
                  fontFamily: ERASED_BRAND.fonts.serif,
                  fontWeight: 400,
                  fontSize: 82,
                  color: "rgba(255,40,20,0.25)",
                  letterSpacing: "0.04em",
                }}
              >
                Lost
              </span>
            )}

            <span
              style={{
                fontFamily: ERASED_BRAND.fonts.serif,
                fontWeight: 400,
                fontSize: 82,
                color: ERASED_BRAND.colors.accent,
                letterSpacing: "0.04em",
                opacity: materializeEased,
                filter: `blur(${wordBlur}px)`,
                clipPath: `inset(${50 - clipY}% 0 ${50 - clipY}% 0)`,
                display: "inline-block",
                textShadow: `0 0 40px rgba(192,57,43,${glowPulse * 0.6})`,
              }}
            >
              Lost
            </span>
          </div>

          {/* ── Period (gravity drop) ────────────────────────────── */}
          <span
            style={{
              fontFamily: ERASED_BRAND.fonts.serif,
              fontWeight: 400,
              fontSize: 82,
              color: ERASED_BRAND.colors.accent,
              opacity: frame >= 16 ? periodBounce : 0,
              transform: `translateY(${periodY}px)`,
              display: "inline-block",
              marginLeft: -4,
            }}
          >
            .
          </span>

          {/* ── Right quotation mark ─────────────────────────────── */}
          <span
            style={{
              fontFamily: ERASED_BRAND.fonts.serif,
              fontWeight: 400,
              fontSize: 48,
              color: ERASED_BRAND.colors.textMuted,
              opacity: quoteEased * 0.5,
              transform: `translateX(${rightQuoteDrift}px)`,
              alignSelf: "flex-start",
              marginTop: -8,
            }}
          >
            &rdquo;
          </span>
        </div>
      </AbsoluteFill>

      <div style={scanlineStyle(0.035)} />
      <div style={animatedGrainStyle(frame, 0.06)} />
    </AbsoluteFill>
  );
};
