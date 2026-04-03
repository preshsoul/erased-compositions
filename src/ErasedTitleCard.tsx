import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {ERASED_BRAND} from './brand';
import {loadFonts} from './fonts';

loadFonts();

export const ErasedTitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // ERASED title: opacity 0 → 1 over frames 0–12, spring easing, no bounce
  const titleOpacity = spring({
    frame,
    fps,
    config: {
      stiffness: 70,
      damping: 20,
      overshootClamping: true,
    },
    durationInFrames: 12,
  });

  // Static burst: flickering white overlay at frames 18–20, gone by frame 21
  const staticOpacity = (() => {
    if (frame === 18) return 0.06;
    if (frame === 19) return 0.04;
    if (frame === 20) return 0.08;
    return 0;
  })();

  // "Episode 01" subtitle: fade in from frame 20 over 8 frames
  const subtitleOpacity = interpolate(frame, [20, 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: ERASED_BRAND.colors.background}}>
      {/* Centred title + subtitle stack */}
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
        }}
      >
        <div
          style={{
            fontFamily: ERASED_BRAND.fonts.condensed,
            fontWeight: 700,
            fontSize: 120,
            color: ERASED_BRAND.colors.accent,
            opacity: titleOpacity,
            letterSpacing: '0.06em',
            lineHeight: 1,
          }}
        >
          ERASED
        </div>

        <div
          style={{
            fontFamily: ERASED_BRAND.fonts.serif,
            fontWeight: 400,
            fontSize: 18,
            color: ERASED_BRAND.colors.textSecondary,
            opacity: subtitleOpacity,
            letterSpacing: '0.12em',
          }}
        >
          Episode 01
        </div>
      </AbsoluteFill>

      {/* Static burst overlay — white flash simulation */}
      {staticOpacity > 0 && (
        <AbsoluteFill
          style={{
            backgroundColor: '#FFFFFF',
            opacity: staticOpacity,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
