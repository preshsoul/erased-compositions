/**
 * ERASED — Title Card (UPGRADED)
 *
 * What changed:
 * - Title reveals letter-by-letter with staggered vertical slide + opacity
 * - Each letter has a micro-delay creating a cascade sweep left-to-right
 * - Chromatic aberration splits red/cyan at the moment of full reveal
 * - Static burst replaced with multi-band horizontal glitch + brightness spike
 * - Film grain animates every frame (position-shifted fractal noise)
 * - Scanlines and vignette add constant atmosphere
 * - Subtitle slides up from below with exponential easing
 * - Entire title breathes (micro-scale oscillation) once settled
 * - "Episode 01" characters are spaced with tracking animation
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
  chromaticAberration,
  easeOutBack,
  slideUpReveal,
  breathe,
  seededNoise,
  SPRINGS,
} from "../motionUtils";

const TITLE_LETTERS = "ERASED".split("");
const SUBTITLE_TEXT = "Episode 01";

export const TitleCard = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── Letter-by-letter reveal (frames 0–22) ────────────────────────
  const letterAnimations = TITLE_LETTERS.map((_, i) => {
    const delay = i * 3; // 3-frame stagger per letter
    const p = spring({
      frame: Math.max(0, frame - delay),
      fps,
      durationInFrames: 14,
      config: SPRINGS.heavy,
    });
    const eased = easeOutBack(Math.min(p, 1));
    return {
      opacity: eased,
      translateY: (1 - eased) * 60, // slide up 60px
      scale: 0.85 + eased * 0.15, // scale from 85% to 100%
    };
  });

  // ── Chromatic aberration peak at frame 16 (full title materialized) ──
  const [redShift, cyanShift] = chromaticAberration(frame, 16, 5);

  // ── Title breathing after settle (frame 24+) ─────────────────────
  const titleScale = frame > 24 ? breathe(frame - 24, 0.004, 0.03) : 1;

  // ── Subtitle slide-up reveal (frames 28–42) ──────────────────────
  const sub = slideUpReveal(frame, 28, 14, 24);
  const subTracking = interpolate(frame, [28, 42], [0.4, 0.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── Glitch burst (frames 17–22) — multi-band horizontal displacement ──
  const glitchBands = [
    { top: "12%", height: "6%", seed: 1.3 },
    { top: "31%", height: "3%", seed: 4.7 },
    { top: "47%", height: "8%", seed: 9.1 },
    { top: "62%", height: "4%", seed: 2.9 },
    { top: "78%", height: "5%", seed: 6.3 },
    { top: "88%", height: "3%", seed: 11.7 },
  ];

  const isGlitching = frame >= 17 && frame <= 22;
  const glitchIntensity = isGlitching
    ? interpolate(frame, [17, 19, 22], [0, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  // ── Brightness flash at glitch peak ──────────────────────────────
  const flashOpacity = isGlitching
    ? interpolate(frame, [17, 18, 19, 22], [0, 0.12, 0.06, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ERASED_BRAND.colors.background,
        overflow: "hidden",
      }}
    >
      {/* ── Vignette (constant) ──────────────────────────────────── */}
      <div style={vignetteStyle(0.55)} />

      {/* ── Main content layer ───────────────────────────────────── */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${titleScale})`,
        }}
      >
        {/* ── ERASED — letter-by-letter with chromatic split ─────── */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            position: "relative",
          }}
        >
          {/* Cyan ghost (behind, shifted left) */}
          {cyanShift !== 0 && (
            <div
              style={{
                display: "flex",
                position: "absolute",
                left: cyanShift,
                top: 1,
                pointerEvents: "none",
              }}
            >
              {TITLE_LETTERS.map((letter, i) => (
                <span
                  key={`cyan-${i}`}
                  style={{
                    fontFamily: ERASED_BRAND.fonts.condensed,
                    fontWeight: 700,
                    fontSize: 172,
                    letterSpacing: "0.18em",
                    color: "rgba(0,200,255,0.3)",
                    opacity: letterAnimations[i].opacity,
                  }}
                >
                  {letter}
                </span>
              ))}
            </div>
          )}

          {/* Red ghost (behind, shifted right) */}
          {redShift !== 0 && (
            <div
              style={{
                display: "flex",
                position: "absolute",
                left: redShift,
                top: -1,
                pointerEvents: "none",
              }}
            >
              {TITLE_LETTERS.map((letter, i) => (
                <span
                  key={`red-${i}`}
                  style={{
                    fontFamily: ERASED_BRAND.fonts.condensed,
                    fontWeight: 700,
                    fontSize: 172,
                    letterSpacing: "0.18em",
                    color: "rgba(255,40,20,0.3)",
                    opacity: letterAnimations[i].opacity,
                  }}
                >
                  {letter}
                </span>
              ))}
            </div>
          )}

          {/* Primary title letters */}
          {TITLE_LETTERS.map((letter, i) => (
            <span
              key={`main-${i}`}
              style={{
                fontFamily: ERASED_BRAND.fonts.condensed,
                fontWeight: 700,
                fontSize: 172,
                letterSpacing: "0.18em",
                color: ERASED_BRAND.colors.accent,
                opacity: letterAnimations[i].opacity,
                transform: `translateY(${letterAnimations[i].translateY}px) scale(${letterAnimations[i].scale})`,
                display: "inline-block",
                willChange: "transform, opacity",
                textShadow: `0 0 80px rgba(192,57,43,${0.3 * letterAnimations[i].opacity}), 0 0 160px rgba(192,57,43,${0.12 * letterAnimations[i].opacity})`,
              }}
            >
              {letter}
            </span>
          ))}
        </div>

        {/* ── Subtitle ──────────────────────────────────────────── */}
        <div
          style={{
            marginTop: 32,
            fontFamily: ERASED_BRAND.fonts.serif,
            fontSize: 22,
            letterSpacing: `${subTracking}em`,
            textTransform: "uppercase",
            color: ERASED_BRAND.colors.textSecondary,
            opacity: sub.opacity,
            transform: `translateY(${sub.translateY}px)`,
            willChange: "transform, opacity",
          }}
        >
          {SUBTITLE_TEXT}
        </div>
      </AbsoluteFill>

      {/* ── Glitch bands ─────────────────────────────────────────── */}
      {isGlitching &&
        glitchBands.map((band, i) => {
          const displacement =
            Math.round(seededNoise(frame * 13 + band.seed) * 30 - 15) *
            glitchIntensity;
          const bandOpacity =
            (0.04 + seededNoise(frame * 7 + i) * 0.08) * glitchIntensity;
          return (
            <div
              key={`glitch-${i}`}
              style={{
                position: "absolute",
                top: band.top,
                left: 0,
                right: 0,
                height: band.height,
                transform: `translateX(${displacement}px)`,
                backgroundColor: `rgba(255,255,255,${bandOpacity})`,
                mixBlendMode: "screen",
                pointerEvents: "none",
              }}
            />
          );
        })}

      {/* ── Brightness flash ─────────────────────────────────────── */}
      {flashOpacity > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(255,255,255,${flashOpacity})`,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />
      )}

      {/* ── Scanlines (constant) ─────────────────────────────────── */}
      <div style={scanlineStyle(0.025)} />

      {/* ── Animated film grain ──────────────────────────────────── */}
      <div style={animatedGrainStyle(frame, 0.045)} />
    </AbsoluteFill>
  );
};
