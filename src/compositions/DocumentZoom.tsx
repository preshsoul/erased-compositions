/**
 * ERASED — Document Zoom (UPGRADED)
 *
 * What changed:
 * - Zoom now includes subtle vertical drift (parallax feel)
 * - Document has layered paper texture: base parchment + ink lines + age stains
 * - Highlight border draws itself (animated clip-path, not instant opacity)
 * - TELETROFONO text pulses with a dim glow once revealed
 * - Edge burn vignette on the document surface
 * - Atmospheric floating dust motes (deterministic, seeded)
 * - Film grain + scanlines for constant texture
 * - Entire frame has a slow, almost imperceptible clockwise rotation (0.3°)
 */

import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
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
  seededNoise,
} from "../motionUtils";

type DocumentZoomProps = {
  readonly imageSrc?: string;
  readonly title?: string;
  readonly subtitle?: string;
  readonly highlightText?: string;
};

// ── Dust motes (deterministic particles) ────────────────────────────
const DUST_PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  x: seededNoise(i * 3.1) * 100,
  y: seededNoise(i * 7.7) * 100,
  size: 1 + seededNoise(i * 11.3) * 2.5,
  speed: 0.15 + seededNoise(i * 5.9) * 0.3,
  drift: (seededNoise(i * 2.3) - 0.5) * 0.4,
  opacity: 0.08 + seededNoise(i * 9.1) * 0.12,
}));

export const DocumentZoom: React.FC<DocumentZoomProps> = ({
  imageSrc,
  title = "United States Patent Office",
  subtitle = "Antonio Meucci Caveat",
  highlightText = "TELETROFONO",
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // ── Zoom with exponential easing + vertical drift ─────────────────
  const zoomProgress = progress(frame, 0, 65);
  const zoomEased = easeOutExpo(zoomProgress);
  const zoom = 1 + zoomEased * 0.35;
  const driftY = zoomEased * -18; // subtle upward drift
  const microRotation = zoomEased * 0.3; // degrees

  // ── Highlight border draw (frames 42–58) ──────────────────────────
  const borderDraw = progress(frame, 42, 16);
  const borderEased = easeOutExpo(borderDraw);

  // ── Highlight text reveal (frames 48–58) ──────────────────────────
  const textReveal = progress(frame, 48, 10);
  const textEased = easeOutExpo(textReveal);

  // ── Text glow pulse (after reveal) ────────────────────────────────
  const glowPulse = frame > 58 ? 0.4 + Math.sin((frame - 58) * 0.12) * 0.2 : 0;

  // ── Document edge darkening (slow burn-in) ────────────────────────
  const edgeBurn = interpolate(frame, [0, 50], [0.1, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── Age stain positions (fixed, deterministic) ────────────────────
  const stains = [
    { left: "15%", top: "22%", size: 120, rotation: 15, opacity: 0.06 },
    { left: "72%", top: "58%", size: 90, rotation: -30, opacity: 0.04 },
    { left: "38%", top: "80%", size: 150, rotation: 45, opacity: 0.05 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ERASED_BRAND.colors.backgroundSecondary,
        overflow: "hidden",
      }}
    >
      {/* ── Vignette ─────────────────────────────────────────────── */}
      <div style={vignetteStyle(0.5)} />

      {/* ── Dust motes ───────────────────────────────────────────── */}
      {DUST_PARTICLES.map((p, i) => {
        const y = (p.y + frame * p.speed) % 110 - 5;
        const x = p.x + Math.sin(frame * 0.02 + i) * p.drift * 20;
        return (
          <div
            key={`dust-${i}`}
            style={{
              position: "absolute",
              left: `${x}%`,
              top: `${y}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: `rgba(245,245,240,${p.opacity})`,
              pointerEvents: "none",
              filter: "blur(0.5px)",
            }}
          />
        );
      })}

      {/* ── Document container ────────────────────────────────────── */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: width * 0.72,
            height: height * 0.78,
            transform: `scale(${zoom}) translateY(${driftY}px) rotate(${microRotation}deg)`,
            transformOrigin: "48% 35%", // zoom toward the highlight area
            position: "relative",
            overflow: "hidden",
            borderRadius: 4,
            boxShadow: `
              0 40px 100px rgba(0,0,0,0.55),
              0 8px 30px rgba(0,0,0,0.3),
              inset 0 1px 0 rgba(255,255,255,0.05)
            `,
          }}
        >
          {imageSrc ? (
            <Img
              src={imageSrc}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                filter: "sepia(0.35) saturate(0.7) contrast(0.92) brightness(0.95)",
              }}
            />
          ) : (
            <>
              {/* ── Paper base ─────────────────────────────────────── */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(175deg, #D9CDB5 0%, #C7B999 40%, #B8A882 100%)",
                }}
              />

              {/* ── Ruled lines ────────────────────────────────────── */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: 0.12,
                  background:
                    "repeating-linear-gradient(180deg, transparent 0px, transparent 26px, rgba(60,40,20,0.2) 26px, rgba(60,40,20,0.2) 28px)",
                }}
              />

              {/* ── Age stains ─────────────────────────────────────── */}
              {stains.map((s, i) => (
                <div
                  key={`stain-${i}`}
                  style={{
                    position: "absolute",
                    left: s.left,
                    top: s.top,
                    width: s.size,
                    height: s.size,
                    borderRadius: "50%",
                    background: `radial-gradient(circle, rgba(140,110,60,${s.opacity}) 0%, transparent 70%)`,
                    transform: `rotate(${s.rotation}deg)`,
                    pointerEvents: "none",
                  }}
                />
              ))}

              {/* ── Text content ────────────────────────────────────── */}
              <div
                style={{
                  fontFamily: ERASED_BRAND.fonts.serif,
                  fontSize: 36,
                  color: "#3A2C1F",
                  lineHeight: 1.75,
                  position: "relative",
                  padding: "110px 100px",
                }}
              >
                <div style={{ fontSize: 30, opacity: 0.5, letterSpacing: "0.06em" }}>
                  {title}
                </div>
                <div style={{ marginTop: 28, fontWeight: 600 }}>{subtitle}</div>
                <div style={{ marginTop: 36, fontSize: 28, opacity: 0.7 }}>
                  Improvement in Sound Telegraphy Apparatus
                </div>
                <div
                  style={{
                    marginTop: 48,
                    position: "relative",
                    display: "inline-block",
                    fontWeight: 600,
                    fontSize: 40,
                  }}
                >
                  {highlightText}
                </div>
              </div>
            </>
          )}

          {/* ── Document edge burn ──────────────────────────────────── */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              boxShadow: `inset 0 0 80px rgba(10,8,4,${edgeBurn}), inset 0 0 160px rgba(10,8,4,${edgeBurn * 0.4})`,
              pointerEvents: "none",
            }}
          />

          {/* ── Animated highlight border (draws itself) ─────────────── */}
          <div
            style={{
              position: "absolute",
              left: "44%",
              top: "52%",
              transform: "translate(-50%, -50%)",
              width: 320,
              height: 70,
              pointerEvents: "none",
            }}
          >
            {/* Top edge */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                height: 3,
                width: `${borderEased * 100}%`,
                backgroundColor: ERASED_BRAND.colors.accent,
                boxShadow: `0 0 12px rgba(192,57,43,${borderEased * 0.5})`,
              }}
            />
            {/* Right edge */}
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: 3,
                height: `${Math.max(0, (borderEased - 0.25) / 0.75) * 100}%`,
                backgroundColor: ERASED_BRAND.colors.accent,
                boxShadow: `0 0 12px rgba(192,57,43,${borderEased * 0.5})`,
              }}
            />
            {/* Bottom edge */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                height: 3,
                width: `${Math.max(0, (borderEased - 0.5) / 0.5) * 100}%`,
                backgroundColor: ERASED_BRAND.colors.accent,
                boxShadow: `0 0 12px rgba(192,57,43,${borderEased * 0.5})`,
              }}
            />
            {/* Left edge */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                width: 3,
                height: `${Math.max(0, (borderEased - 0.75) / 0.25) * 100}%`,
                backgroundColor: ERASED_BRAND.colors.accent,
                boxShadow: `0 0 12px rgba(192,57,43,${borderEased * 0.5})`,
              }}
            />
          </div>

          {/* ── Highlight label with glow pulse ────────────────────── */}
          <div
            style={{
              position: "absolute",
              left: "44%",
              top: "62%",
              transform: "translate(-50%, 0)",
              fontFamily: ERASED_BRAND.fonts.condensed,
              fontWeight: 700,
              fontSize: 32,
              letterSpacing: "0.1em",
              color: ERASED_BRAND.colors.accent,
              opacity: textEased,
              textShadow: `0 0 30px rgba(192,57,43,${glowPulse}), 0 0 60px rgba(192,57,43,${glowPulse * 0.5})`,
              textTransform: "uppercase",
            }}
          >
            {highlightText}
          </div>
        </div>
      </AbsoluteFill>

      {/* ── Scanlines ────────────────────────────────────────────── */}
      <div style={scanlineStyle(0.02)} />

      {/* ── Film grain ───────────────────────────────────────────── */}
      <div style={animatedGrainStyle(frame, 0.04)} />
    </AbsoluteFill>
  );
};
