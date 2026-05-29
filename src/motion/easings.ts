/**
 * ERASED — Motion Easing Library
 *
 * Curated set of easing functions tuned for documentary editorial motion.
 * Prefer these over raw easing strings so the whole project shares the
 * same timing character. Each function maps t ∈ [0, 1] → output.
 */

/** Standard exponential ease-out — lands softly, ideal for entrances. */
export const easeOutExpo = (t: number): number =>
  t === 1 ? 1 : 1 - Math.pow(2, -10 * t);

/** Gentle cubic ease-in-out — balanced for transitions and crossfades. */
export const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/** Ease-out with slight overshoot — gives weight to heavy elements. */
export const easeOutBack = (t: number): number => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

/** Quart ease-out — snappier than expo, good for quick UI reveals. */
export const easeOutQuart = (t: number): number =>
  1 - Math.pow(1 - t, 4);

/** Sine ease-in-out — smoothest possible curve, ideal for ambient motion. */
export const easeInOutSine = (t: number): number =>
  -(Math.cos(Math.PI * t) - 1) / 2;

/** Exponential ease-in — heavy arrival, used sparingly for impact. */
export const easeInExpo = (t: number): number =>
  t === 0 ? 0 : Math.pow(2, 10 * t - 10);

/** Linear — for compositing and additive motion layers. */
export const easeLinear = (t: number): number => t;

/** Custom documentary hold-ease: fast in, long settled hold, gentle release.
 *  Maps t ∈ [0,1] through three phases:
 *  0.0–0.2: rapid entrance
 *  0.2–0.8: plateau (near final value)
 *  0.8–1.0: gentle settle
 */
export const easeDocumentaryEntrance = (t: number): number => {
  if (t <= 0.2) return easeOutExpo(t / 0.2) * 0.92;
  if (t <= 0.8) return 0.92 + easeInOutSine((t - 0.2) / 0.6) * 0.08;
  return 1.0;
};
