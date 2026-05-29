import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ERASED_BRAND } from "../brand";
import { animatedGrainStyle, scanlineStyle, vignetteStyle } from "../motionUtils";

type AmbientCanvasProps = {
  readonly temperature?: "cold" | "neutral" | "warm";
  readonly children?: React.ReactNode;
};

const tintFor = (temperature: AmbientCanvasProps["temperature"]) => {
  switch (temperature) {
    case "cold":
      return "rgba(41, 74, 115, 0.18)";
    case "warm":
      return "rgba(115, 74, 41, 0.16)";
    default:
      return "rgba(255, 255, 255, 0.04)";
  }
};

export const AmbientCanvas: React.FC<AmbientCanvasProps> = ({
  temperature = "neutral",
  children,
}) => {
  const frame = useCurrentFrame();
  const pulse = interpolate(frame % 240, [0, 120, 240], [0.96, 1, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ERASED_BRAND.colors.background,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 72% 64% at 50% 46%, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 22%, transparent 62%)",
          opacity: pulse,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, ${tintFor(temperature)} 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.24) 100%)`,
        }}
      />
      {children}
      <div style={vignetteStyle(0.55)} />
      <div style={scanlineStyle(0.02)} />
      <div style={animatedGrainStyle(frame, 0.04)} />
    </AbsoluteFill>
  );
};
