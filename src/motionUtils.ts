/**
 * ERASED — Shared Motion Utilities
 * Film grain, scanlines, chromatic aberration, stagger math, noise fields.
 * Import these into any composition for atmosphere and texture.
 */

import { interpolate, SpringConfig } from "remotion";

// ─── Easing helpers ─────────────────────────────────────────────────
export const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
export const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const easeOutBack = (t: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

// ─── Stagger calculator ─────────────────────────────────────────────
export const stagger = (
  index: number,
  total: number,
  opts: { spread?: number; offset?: number } = {}
) => {
  const { spread = 4, offset = 0 } = opts;
  return offset + index * spread;
};

// ─── Progress helper with clamped interpolation ─────────────────────
export const progress = (
  frame: number,
  start: number,
  duration: number
): number =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

// ─── Cinematic spring presets ───────────────────────────────────────
export const SPRINGS = {
  /** Slow, heavy, deliberate — for titles and hero elements */
  heavy: { damping: 200, stiffness: 60, mass: 1.4, overshootClamping: true } as SpringConfig,
  /** Confident entry with micro-settle */
  confident: { damping: 28, stiffness: 120, mass: 0.8, overshootClamping: false } as SpringConfig,
  /** Snappy mechanical feel */
  mechanical: { damping: 22, stiffness: 180, mass: 0.6, overshootClamping: true } as SpringConfig,
  /** Elastic, breathing — for organic elements */
  breathing: { damping: 14, stiffness: 60, mass: 1.2, overshootClamping: false } as SpringConfig,
} as const;

// ─── Film grain CSS (static, applied as background-image) ──────────
export const filmGrainStyle = (opacity: number = 0.06, scale: number = 1): React.CSSProperties => ({
  position: "absolute" as const,
  inset: 0,
  opacity,
  mixBlendMode: "overlay" as const,
  background:
    "repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.02) 1px, transparent 2px, transparent 4px), repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, transparent 1px, transparent 3px, rgba(0,0,0,0.03) 4px)",
  backgroundSize: `${Math.round(200 * scale)}px ${Math.round(200 * scale)}px`,
  pointerEvents: "none" as const,
});

// ─── Animated grain (frame-dependent offset for movement) ──────────
export const animatedGrainStyle = (
  frame: number,
  opacity: number = 0.05
): React.CSSProperties => ({
  ...filmGrainStyle(opacity),
  backgroundPosition: `${(frame * 37) % 200}px ${(frame * 53) % 200}px`,
});

// ─── Scanline overlay ──────────────────────────────────────────────
export const scanlineStyle = (opacity: number = 0.03): React.CSSProperties => ({
  position: "absolute" as const,
  inset: 0,
  opacity,
  background:
    "repeating-linear-gradient(0deg, transparent 0px, transparent 2px, rgba(255,255,255,0.08) 2px, rgba(255,255,255,0.08) 4px)",
  pointerEvents: "none" as const,
});

// ─── Vignette overlay ──────────────────────────────────────────────
export const vignetteStyle = (intensity: number = 0.6): React.CSSProperties => ({
  position: "absolute" as const,
  inset: 0,
  background: `radial-gradient(ellipse 70% 60% at 50% 50%, transparent 40%, rgba(0,0,0,${intensity}) 100%)`,
  pointerEvents: "none" as const,
});

// ─── Chromatic aberration split (returns [red, cyan] offsets in px) ─
export const chromaticAberration = (
  frame: number,
  peakFrame: number,
  maxOffset: number = 4
): [number, number] => {
  const dist = Math.abs(frame - peakFrame);
  const intensity = Math.max(0, 1 - dist / 6);
  const offset = intensity * maxOffset;
  return [offset, -offset];
};

// ─── Pseudo-random seeded noise (deterministic per frame) ──────────
export const seededNoise = (seed: number): number => {
  const x = Math.sin(seed * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

// ─── Flicker intensity (for VHS/static effects) ────────────────────
export const flicker = (frame: number, intensity: number = 0.03): number =>
  intensity * (seededNoise(frame * 7.3) - 0.5) * 2;

// ─── Horizontal glitch offset (pixel displacement) ─────────────────
export const glitchOffset = (
  frame: number,
  triggerFrame: number,
  duration: number = 4,
  maxPx: number = 12
): number => {
  if (frame < triggerFrame || frame > triggerFrame + duration) return 0;
  const t = (frame - triggerFrame) / duration;
  return Math.round(seededNoise(frame * 13.7) * maxPx * (1 - t));
};

// ─── Typewriter stagger (for word-by-word or char-by-char reveals) ─
export const typewriterOpacity = (
  frame: number,
  index: number,
  opts: { framesPerUnit?: number; holdFrames?: number; offset?: number } = {}
): number => {
  const { framesPerUnit = 3, holdFrames = 2, offset = 0 } = opts;
  const start = offset + index * framesPerUnit;
  return interpolate(frame, [start, start + holdFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

// ─── Y-translate reveal (slide up into place) ──────────────────────
export const slideUpReveal = (
  frame: number,
  start: number,
  duration: number = 12,
  distance: number = 30
): { opacity: number; translateY: number } => {
  const p = progress(frame, start, duration);
  const eased = easeOutExpo(p);
  return {
    opacity: eased,
    translateY: (1 - eased) * distance,
  };
};

// ─── Scale pulse (subtle breathing) ────────────────────────────────
export const breathe = (frame: number, amplitude: number = 0.005, speed: number = 0.04): number =>
  1 + Math.sin(frame * speed * Math.PI * 2) * amplitude;
