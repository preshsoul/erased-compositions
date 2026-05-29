/**
 * ERASED — Motion Design Tokens
 *
 * Central source of truth for all motion values in the documentary.
 * Import these into compositions and elements instead of hardcoding
 * frame counts and pixel distances.
 */

export const DURATION = {
  /** Fast micro-interaction: hover states, small reveals */
  micro: 8,
  /** Standard element entrance */
  entrance: 18,
  /** Slow, deliberate entrance for hero elements */
  entranceHeavy: 28,
  /** Standard exit */
  exit: 14,
  /** Crossfade between two elements */
  crossfade: 20,
  /** Caption block in/out */
  captionFade: 6,
  /** Hold before next caption advance */
  captionHold: 4,
  /** Text card stagger per word (in frames) */
  wordStagger: 3,
  /** Ambient drift cycle (in frames) */
  driftCycle: 240,
} as const;

export const DISTANCE = {
  /** Subtle nudge — micro-adjustments */
  micro: 6,
  /** Short slide — text reveals, labels */
  short: 20,
  /** Standard entry slide — elements entering frame */
  medium: 40,
  /** Long sweep — hero entrances, full-frame transitions */
  long: 80,
  /** Very long — establishing shots, title entries */
  xlong: 140,
} as const;

export const OPACITY = {
  /** Barely visible — background layers */
  ghost: 0.04,
  /** Muted — secondary elements, labels */
  muted: 0.62,
  /** Standard — body text, images */
  standard: 0.92,
  /** Full — primary text, accents */
  full: 1.0,
} as const;

export const SCALE = {
  /** Subtle breathing — 0.5% pulse */
  breathe: 0.005,
  /** Moderate zoom — Ken Burns drift */
  drift: 0.015,
  /** Dramatic push-in */
  push: 0.04,
} as const;

export const SPRING = {
  /** Slow, heavy, deliberate — titles and hero elements */
  heavy: { damping: 200, stiffness: 60, mass: 1.4, overshootClamping: true },
  /** Confident entry with micro-settle */
  confident: { damping: 28, stiffness: 120, mass: 0.8, overshootClamping: false },
  /** Snappy mechanical feel */
  mechanical: { damping: 22, stiffness: 180, mass: 0.6, overshootClamping: true },
  /** Elastic, breathing — for organic elements */
  breathing: { damping: 14, stiffness: 60, mass: 1.2, overshootClamping: false },
  /** Ultra-slow atmospheric drift */
  ambient: { damping: 400, stiffness: 30, mass: 2.0, overshootClamping: true },
} as const;

export const FPS = 25;
