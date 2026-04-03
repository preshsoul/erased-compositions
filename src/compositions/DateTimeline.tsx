/**
 * ERASED — Date Timeline (UPGRADED)
 *
 * What changed:
 * - Line draws itself with a glowing tracer dot at the leading edge
 * - Nodes appear with expanding ring ripple (not just opacity)
 * - Years slide up from below with staggered springs
 * - 1876 node is dramatically different: larger, red, pulsing glow (Bell's patent)
 * - Each node has a vertical connector tick that grows downward
 * - Subtle labels appear below key years (contextual annotations)
 * - Entire timeline has a micro-perspective tilt for depth
 * - Film grain, vignette, scanlines
 */

import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ERASED_BRAND } from "../brand";
import {
  animatedGrainStyle,
  scanlineStyle,
  vignetteStyle,
  easeOutExpo,
  easeOutBack,
  progress,
  SPRINGS,
} from "../motionUtils";

type YearEntry = {
  year: string;
  label?: string;
  isCritical?: boolean;
};

const YEARS: YearEntry[] = [
  { year: "1849", label: "Meucci's first experiments" },
  { year: "1860" },
  { year: "1871", label: "Caveat filed" },
  { year: "1874", label: "Caveat expires" },
  { year: "1876", label: "Bell's patent", isCritical: true },
  { year: "1889" },
  { year: "2002", label: "Congressional resolution" },
];

export const DateTimeline = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const timelineWidth = width * 0.82;

  // ── Line draw progress (frames 0–35) with exponential ease ────────
  const lineRaw = progress(frame, 0, 35);
  const lineProgress = easeOutExpo(lineRaw);

  // ── Tracer dot position ───────────────────────────────────────────
  const tracerX = lineProgress * timelineWidth;
  const tracerOpacity = lineProgress > 0 && lineProgress < 0.98 ? 1 : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ERASED_BRAND.colors.background,
        overflow: "hidden",
      }}
    >
      <div style={vignetteStyle(0.45)} />

      {/* ── Timeline container with perspective ──────────────────── */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          perspective: 1200,
        }}
      >
        <div
          style={{
            position: "relative",
            width: timelineWidth,
            height: 300,
            transform: "rotateX(2deg)", // subtle depth tilt
            transformStyle: "preserve-3d",
          }}
        >
          {/* ── Main line ────────────────────────────────────────── */}
          <div
            style={{
              position: "absolute",
              top: 100,
              left: 0,
              height: 3,
              width: `${lineProgress * 100}%`,
              background: `linear-gradient(90deg, ${ERASED_BRAND.colors.accent}44 0%, ${ERASED_BRAND.colors.accent} 90%)`,
              boxShadow: `0 0 12px rgba(192,57,43,0.3), 0 0 4px rgba(192,57,43,0.5)`,
            }}
          />

          {/* ── Tracer dot ───────────────────────────────────────── */}
          <div
            style={{
              position: "absolute",
              top: 100,
              left: tracerX - 5,
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: ERASED_BRAND.colors.accent,
              opacity: tracerOpacity,
              transform: "translateY(-3.5px)",
              boxShadow: `0 0 20px rgba(192,57,43,0.8), 0 0 40px rgba(192,57,43,0.4)`,
            }}
          />

          {/* ── Year nodes ───────────────────────────────────────── */}
          {YEARS.map((entry, index) => {
            const nodeStart = 15 + index * 22;
            const leftPercent = (index / (YEARS.length - 1)) * 100;

            // Node position on the line
            const nodeLinePosition = leftPercent / 100;
            const isRevealed = lineProgress >= nodeLinePosition * 0.9;

            // Spring for node appearance
            const nodeSpring = spring({
              frame: Math.max(0, frame - nodeStart),
              fps,
              durationInFrames: 16,
              config: entry.isCritical ? SPRINGS.breathing : SPRINGS.confident,
            });

            // Year text slides up
            const yearSlide = spring({
              frame: Math.max(0, frame - (nodeStart + 6)),
              fps,
              durationInFrames: 14,
              config: SPRINGS.confident,
            });
            const yearY = (1 - easeOutBack(Math.min(yearSlide, 1))) * 25;

            // Ring ripple
            const rippleAge = Math.max(0, frame - nodeStart);
            const rippleScale = rippleAge < 20 ? 1 + rippleAge * 0.08 : 2.6;
            const rippleOpacity =
              rippleAge < 20 ? Math.max(0, 0.4 - rippleAge * 0.02) : 0;

            // Label fade
            const labelOpacity = progress(frame, nodeStart + 14, 12);

            // Critical node (1876) special glow
            const criticalGlow =
              entry.isCritical && frame > nodeStart + 10
                ? 0.4 + Math.sin((frame - nodeStart) * 0.1) * 0.15
                : 0;

            const nodeSize = entry.isCritical ? 36 : 26;
            const nodeBorder = entry.isCritical ? 5 : 4;

            return (
              <div
                key={entry.year}
                style={{
                  position: "absolute",
                  left: `${leftPercent}%`,
                  top: 100,
                  transform: "translateX(-50%)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  opacity: isRevealed ? 1 : 0,
                }}
              >
                {/* Ring ripple */}
                {rippleOpacity > 0 && (
                  <div
                    style={{
                      position: "absolute",
                      top: -nodeSize / 2,
                      width: nodeSize,
                      height: nodeSize,
                      borderRadius: "50%",
                      border: `2px solid ${entry.isCritical ? ERASED_BRAND.colors.accent : ERASED_BRAND.colors.textPrimary}`,
                      opacity: rippleOpacity,
                      transform: `scale(${rippleScale})`,
                      pointerEvents: "none",
                    }}
                  />
                )}

                {/* Critical glow */}
                {entry.isCritical && criticalGlow > 0 && (
                  <div
                    style={{
                      position: "absolute",
                      top: -nodeSize,
                      width: nodeSize * 3,
                      height: nodeSize * 3,
                      borderRadius: "50%",
                      background: `radial-gradient(circle, rgba(192,57,43,${criticalGlow}) 0%, transparent 70%)`,
                      filter: "blur(8px)",
                      pointerEvents: "none",
                    }}
                  />
                )}

                {/* Node dot */}
                <div
                  style={{
                    width: nodeSize,
                    height: nodeSize,
                    borderRadius: "50%",
                    backgroundColor: entry.isCritical
                      ? ERASED_BRAND.colors.accent
                      : ERASED_BRAND.colors.textPrimary,
                    border: `${nodeBorder}px solid ${entry.isCritical ? ERASED_BRAND.colors.accentDark : ERASED_BRAND.colors.accent}`,
                    transform: `translateY(-50%) scale(${nodeSpring})`,
                    boxShadow: entry.isCritical
                      ? `0 0 20px rgba(192,57,43,0.5)`
                      : "0 0 8px rgba(0,0,0,0.3)",
                  }}
                />

                {/* Vertical tick */}
                <div
                  style={{
                    width: 2,
                    height: nodeSpring * 18,
                    backgroundColor: entry.isCritical
                      ? ERASED_BRAND.colors.accent
                      : ERASED_BRAND.colors.textMuted,
                    opacity: 0.4,
                    marginTop: 4,
                  }}
                />

                {/* Year label */}
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: ERASED_BRAND.fonts.condensed,
                    fontWeight: 700,
                    fontSize: entry.isCritical ? 34 : 26,
                    color: entry.isCritical
                      ? ERASED_BRAND.colors.accent
                      : ERASED_BRAND.colors.textPrimary,
                    letterSpacing: "0.05em",
                    opacity: yearSlide,
                    transform: `translateY(${yearY}px)`,
                    textShadow: entry.isCritical
                      ? `0 0 20px rgba(192,57,43,0.4)`
                      : "none",
                  }}
                >
                  {entry.year}
                </div>

                {/* Context label */}
                {entry.label && (
                  <div
                    style={{
                      marginTop: 6,
                      fontFamily: ERASED_BRAND.fonts.serif,
                      fontSize: 13,
                      color: entry.isCritical
                        ? ERASED_BRAND.colors.accent
                        : ERASED_BRAND.colors.textSecondary,
                      opacity: labelOpacity * 0.65,
                      letterSpacing: "0.02em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {entry.label}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      <div style={scanlineStyle(0.02)} />
      <div style={animatedGrainStyle(frame, 0.04)} />
    </AbsoluteFill>
  );
};
