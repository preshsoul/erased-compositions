import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ERASED_BRAND } from "../brand";

type StampEffectProps = {
  readonly text: string;
  readonly color?: string;
  readonly x?: number;
  readonly y?: number;
  readonly rotation?: number;
  readonly width?: number;
};

export const StampEffect: React.FC<StampEffectProps> = ({
  text,
  color = ERASED_BRAND.colors.accent,
  x = 0,
  y = 0,
  rotation = -12,
  width = 360,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drop = spring({
    frame,
    fps,
    durationInFrames: 10,
    config: {
      damping: 18,
      stiffness: 220,
      mass: 0.55,
      overshootClamping: false,
    },
  });

  const impactShake = interpolate(frame, [8, 10, 13], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shakeX = impactShake * (frame % 2 === 0 ? 4 : -4);
  const shakeY = impactShake * (frame % 2 === 0 ? -2 : 2);
  const inkOpacity = interpolate(frame, [8, 12, 30], [0, 0.95, 0.82], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampScale = interpolate(frame, [0, 8, 12], [1.15, 1.02, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampY = (1 - drop) * -120;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: `calc(50% + ${x}px)`,
          top: `calc(50% + ${y}px)`,
          width,
          transform: `translate(-50%, -50%) translate(${shakeX}px, ${stampY + shakeY}px) rotate(${rotation}deg) scale(${stampScale})`,
          opacity: inkOpacity,
        }}
      >
        <div
          style={{
            border: `5px solid ${color}`,
            borderRadius: 10,
            padding: "14px 18px 10px",
            boxShadow: `0 0 28px ${color}33`,
            backgroundColor: "rgba(10,10,10,0.06)",
          }}
        >
          <div
            style={{
              fontFamily: ERASED_BRAND.fonts.condensed,
              fontWeight: 700,
              fontSize: 42,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              textAlign: "center",
              color,
              textShadow: `0 0 18px ${color}33`,
            }}
          >
            {text}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
