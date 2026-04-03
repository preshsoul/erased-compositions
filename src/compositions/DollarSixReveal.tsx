/**
 * ERASED — Dollar Six Reveal (UPGRADED)
 *
 * What changed:
 * - Number reveals character-by-character with mechanical counter animation
 * - Each digit slides down from above (odometer/slot machine feel)
 * - Strikethrough is now a violent slash: fast entry with overshoot, debris particles
 * - Screen shakes on slash impact (frame 42)
 * - Red glow blooms behind the struck number
 * - The number fades to a desaturated ghost after the strike
 * - Film grain, vignette, scanlines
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
  easeOutBack,
  seededNoise,
  SPRINGS,
} from "../motionUtils";

const CHARS = "$6.00".split("");

// ── Debris particles (spawned at strike moment) ─────────────────────
const DEBRIS = Array.from({ length: 14 }, (_, i) => ({
  angle: (i / 14) * Math.PI * 2 + seededNoise(i * 3.3) * 0.5,
  speed: 2 + seededNoise(i * 7.1) * 5,
  size: 2 + seededNoise(i * 11.9) * 4,
  decay: 0.88 + seededNoise(i * 5.3) * 0.08,
}));

export const DollarSixReveal = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── Character-by-character odometer reveal (frames 0–20) ──────────
  const charAnimations = CHARS.map((_, i) => {
    const delay = i * 3;
    const p = spring({
      frame: Math.max(0, frame - delay),
      fps,
      durationInFrames: 12,
      config: SPRINGS.mechanical,
    });
    return {
      opacity: p,
      translateY: (1 - easeOutBack(Math.min(p, 1))) * -50, // slide DOWN into place
    };
  });

  // ── Strike slash (frames 38–52) ───────────────────────────────────
  const strikeEntry = spring({
    frame: Math.max(0, frame - 38),
    fps,
    durationInFrames: 8,
    config: {
      damping: 16,
      stiffness: 220,
      mass: 0.5,
      overshootClamping: false, // allow slight overshoot for violence
    },
  });
  const strikeWidth = Math.min(strikeEntry, 1) * 100;

  // ── Screen shake on impact (frames 42–48) ─────────────────────────
  const isShaking = frame >= 42 && frame <= 48;
  const shakeX = isShaking
    ? Math.round(seededNoise(frame * 17.3) * 10 - 5) *
      (1 - (frame - 42) / 6)
    : 0;
  const shakeY = isShaking
    ? Math.round(seededNoise(frame * 23.7) * 6 - 3) *
      (1 - (frame - 42) / 6)
    : 0;

  // ── Red glow bloom behind number (frames 40–70) ──────────────────
  const glowIntensity = interpolate(frame, [40, 48, 70], [0, 0.5, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── Number desaturation after strike (frames 50–70) ──────────────
  const deathFade = interpolate(frame, [50, 70], [1, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── Debris particles (frames 42–65) ──────────────────────────────
  const debrisActive = frame >= 42 && frame <= 65;
  const debrisAge = Math.max(0, frame - 42);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ERASED_BRAND.colors.background,
        overflow: "hidden",
      }}
    >
      <div style={vignetteStyle(0.5)} />

      {/* ── Shaking container ────────────────────────────────────── */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          transform: `translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        {/* ── Red glow behind number ─────────────────────────────── */}
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 200,
            borderRadius: "50%",
            background: `radial-gradient(ellipse, rgba(192,57,43,${glowIntensity}) 0%, transparent 70%)`,
            pointerEvents: "none",
            filter: "blur(40px)",
          }}
        />

        {/* ── Number with per-character animation ────────────────── */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "baseline",
            opacity: deathFade,
          }}
        >
          {CHARS.map((char, i) => (
            <span
              key={`char-${i}`}
              style={{
                fontFamily: ERASED_BRAND.fonts.condensed,
                fontWeight: 700,
                fontSize: 140,
                color: ERASED_BRAND.colors.textPrimary,
                opacity: charAnimations[i].opacity,
                transform: `translateY(${charAnimations[i].translateY}px)`,
                display: "inline-block",
                lineHeight: 1,
                willChange: "transform, opacity",
              }}
            >
              {char}
            </span>
          ))}

          {/* ── Strike slash ──────────────────────────────────────── */}
          <div
            style={{
              position: "absolute",
              left: "-4%",
              top: "46%",
              width: `${strikeWidth}%`,
              height: 10,
              backgroundColor: ERASED_BRAND.colors.accent,
              transform: "translateY(-50%) rotate(-2deg)",
              boxShadow: `
                0 0 20px rgba(192,57,43,0.6),
                0 0 40px rgba(192,57,43,0.3),
                0 2px 4px rgba(0,0,0,0.4)
              `,
              borderRadius: 2,
            }}
          />
        </div>

        {/* ── Debris particles ───────────────────────────────────── */}
        {debrisActive &&
          DEBRIS.map((d, i) => {
            const dist = d.speed * debrisAge * Math.pow(d.decay, debrisAge * 0.5);
            const x = Math.cos(d.angle) * dist;
            const y = Math.sin(d.angle) * dist + debrisAge * 0.3; // gravity
            const particleOpacity = Math.max(0, 1 - debrisAge / 20);
            return (
              <div
                key={`debris-${i}`}
                style={{
                  position: "absolute",
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  width: d.size,
                  height: d.size * 0.6,
                  backgroundColor: ERASED_BRAND.colors.accent,
                  opacity: particleOpacity * 0.7,
                  borderRadius: 1,
                  transform: `rotate(${debrisAge * 8 + i * 30}deg)`,
                  pointerEvents: "none",
                }}
              />
            );
          })}
      </AbsoluteFill>

      <div style={scanlineStyle(0.02)} />
      <div style={animatedGrainStyle(frame, 0.04)} />
    </AbsoluteFill>
  );
};
