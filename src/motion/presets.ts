/**
 * ERASED — Motion Presets
 *
 * Reusable animation presets built on tokens + easings.
 * Each preset returns style fragments or transform values
 * for a given frame index. Use these to keep scene files
 * concise and motion language consistent.
 */

import { interpolate, spring, SpringConfig } from "remotion";
import {
  easeOutExpo,
  easeInOutCubic,
  easeDocumentaryEntrance,
} from "./easings";
import { DURATION, DISTANCE, SPRING } from "./tokens";

// ─── Progress helpers ────────────────────────────────────────────────

export const progress = (
  frame: number,
  start: number,
  duration: number,
): number =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const remap = (
  frame: number,
  inStart: number,
  inEnd: number,
  outStart: number,
  outEnd: number,
): number =>
  interpolate(frame, [inStart, inEnd], [outStart, outEnd], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

// ─── Spring convenience ──────────────────────────────────────────────

export const springValue = (
  frame: number,
  fps: number,
  config: SpringConfig = SPRING.confident,
  duration: number = DURATION.entrance,
) =>
  spring({ frame, fps, durationInFrames: duration, config });

// ─── Entrance presets ────────────────────────────────────────────────

/** Fade in from 0 → 1 with eased opacity. */
export const fadeIn = (
  frame: number,
  startFrame: number = 0,
  duration: number = DURATION.entrance,
) => ({
  opacity: easeOutExpo(progress(frame, startFrame, duration)),
});

/** Slide up into place (standard documentary text reveal). */
export const slideUpIn = (
  frame: number,
  startFrame: number = 0,
  duration: number = DURATION.entrance,
  distance: number = DISTANCE.short,
) => {
  const p = progress(frame, startFrame, duration);
  const eased = easeOutExpo(p);
  return {
    opacity: eased,
    translateY: (1 - eased) * distance,
  };
};

/** Slide in from the left (archival images, documents). */
export const slideLeftIn = (
  frame: number,
  startFrame: number = 0,
  duration: number = DURATION.entrance,
  distance: number = DISTANCE.medium,
) => {
  const p = progress(frame, startFrame, duration);
  const eased = easeOutExpo(p);
  return {
    opacity: eased,
    translateX: (1 - eased) * -distance,
  };
};

/** Slide in from the right. */
export const slideRightIn = (
  frame: number,
  startFrame: number = 0,
  duration: number = DURATION.entrance,
  distance: number = DISTANCE.medium,
) => {
  const p = progress(frame, startFrame, duration);
  const eased = easeOutExpo(p);
  return {
    opacity: eased,
    translateX: (1 - eased) * distance,
  };
};

/** Scale up from slightly reduced to full size — subtle entrance. */
export const scaleUpIn = (
  frame: number,
  startFrame: number = 0,
  duration: number = DURATION.entrance,
  fromScale: number = 0.94,
) => {
  const p = progress(frame, startFrame, duration);
  const eased = easeOutExpo(p);
  return {
    opacity: eased,
    scale: fromScale + eased * (1 - fromScale),
  };
};

/** Heavy documentary entrance — fast in, plateau, gentle settle. */
export const documentaryEntrance = (
  frame: number,
  startFrame: number = 0,
  duration: number = DURATION.entranceHeavy,
  distance: number = DISTANCE.short,
) => {
  const p = progress(frame, startFrame, duration);
  const eased = easeDocumentaryEntrance(p);
  return {
    opacity: Math.min(1, eased * 1.05),
    translateY: (1 - eased) * distance,
    scale: 0.96 + eased * 0.04,
  };
};

// ─── Exit presets ────────────────────────────────────────────────────

/** Fade out gracefully. */
export const fadeOut = (
  frame: number,
  startFrame: number,
  duration: number = DURATION.exit,
) => ({
  opacity: 1 - easeInOutCubic(progress(frame, startFrame, duration)),
});

/** Slide down and fade out. */
export const slideDownOut = (
  frame: number,
  startFrame: number,
  duration: number = DURATION.exit,
  distance: number = DISTANCE.short,
) => {
  const p = progress(frame, startFrame, duration);
  const eased = easeInOutCubic(p);
  return {
    opacity: 1 - eased,
    translateY: eased * distance,
  };
};

// ─── Ambient presets ─────────────────────────────────────────────────

/** Subtle Ken Burns drift — slow zoom + pan for archival images. */
export const kenBurns = (
  frame: number,
  {
    zoomAmount = 0.04,
    panX = 0,
    panY = 0,
    cycleFrames = 600,
  }: {
    zoomAmount?: number;
    panX?: number;
    panY?: number;
    cycleFrames?: number;
  } = {},
) => {
  const t = frame / cycleFrames;
  return {
    scale: 1 + t * zoomAmount,
    translateX: Math.sin(t * Math.PI * 0.7) * panX,
    translateY: Math.cos(t * Math.PI * 0.5) * panY,
  };
};

/** Subtle breathing scale pulse for atmospheric elements. */
export const breathe = (
  frame: number,
  amplitude: number = 0.005,
  speed: number = 0.04,
): number => 1 + Math.sin(frame * speed * Math.PI * 2) * amplitude;

// ─── Stagger helpers ─────────────────────────────────────────────────

/** Offset per element for staggered reveals. */
export const stagger = (
  index: number,
  total: number,
  opts: { spread?: number; offset?: number } = {},
) => {
  const { spread = DURATION.wordStagger, offset = 0 } = opts;
  return offset + index * spread;
};

/** Typewriter word reveal — each word fades in sequentially. */
export const typewriterOpacity = (
  frame: number,
  index: number,
  opts: {
    framesPerUnit?: number;
    holdFrames?: number;
    offset?: number;
  } = {},
): number => {
  const { framesPerUnit = 3, holdFrames = 2, offset = 0 } = opts;
  const start = offset + index * framesPerUnit;
  return interpolate(frame, [start, start + holdFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};
