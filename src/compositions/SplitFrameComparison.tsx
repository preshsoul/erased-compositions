/**
 * ERASED — Split Frame Comparison (UPGRADED)
 *
 * What changed:
 * - Panels slide in from opposite screen edges (left panel from left, right from right)
 * - Center divider line draws itself top-to-bottom with glowing tracer
 * - Labels ("MEUCCI" / "BELL") type themselves character by character
 * - × and ✓ symbols scale+rotate into place with spring bounce
 * - Each panel interior has subtle parallax drift (opposing directions)
 * - Meucci side: cold, desaturated, slightly darker — visual erasure
 * - Bell side: warm, golden, elevated — visual privilege
 * - Film grain, vignette, scanlines
 */

import {
  AbsoluteFill,
  Img,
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
  progress,
  easeOutExpo,
  easeOutBack,
  typewriterOpacity,
  SPRINGS,
} from "../motionUtils";

type SplitFrameComparisonProps = {
  readonly leftImageSrc?: string;
  readonly rightImageSrc?: string;
  readonly leftLabel?: string;
  readonly rightLabel?: string;
};

export const SplitFrameComparisonWithAssets: React.FC<SplitFrameComparisonProps> = ({
  leftImageSrc,
  rightImageSrc,
  leftLabel = "MEUCCI",
  rightLabel = "BELL",
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  // ── Panel slide-in (frames 0–20) ─────────────────────────────────
  const panelProgress = spring({
    frame,
    fps,
    durationInFrames: 20,
    config: SPRINGS.heavy,
  });
  const panelEased = easeOutExpo(Math.min(panelProgress, 1));
  const leftSlide = (1 - panelEased) * -(width / 2); // slide from left
  const rightSlide = (1 - panelEased) * (width / 2); // slide from right

  // ── Center divider draw (frames 10–30) ────────────────────────────
  const dividerDraw = progress(frame, 10, 20);
  const dividerEased = easeOutExpo(dividerDraw);

  // ── Divider tracer position ───────────────────────────────────────
  const tracerY = dividerEased * 100;
  const tracerOpacity = dividerDraw > 0 && dividerDraw < 0.95 ? 1 : 0;

  // ── Label typewriter (frames 22+) ─────────────────────────────────
  const leftChars = leftLabel.split("");
  const rightChars = rightLabel.split("");

  // ── Symbol animations (frames 28+) ────────────────────────────────
  const xSpring = spring({
    frame: Math.max(0, frame - 28),
    fps,
    durationInFrames: 14,
    config: { damping: 12, stiffness: 160, mass: 0.6, overshootClamping: false },
  });
  const xScale = easeOutBack(Math.min(xSpring, 1));
  const xRotation = (1 - xSpring) * -180;

  const checkSpring = spring({
    frame: Math.max(0, frame - 32),
    fps,
    durationInFrames: 14,
    config: { damping: 12, stiffness: 160, mass: 0.6, overshootClamping: false },
  });
  const checkScale = easeOutBack(Math.min(checkSpring, 1));
  const checkRotation = (1 - checkSpring) * 180;

  // ── Internal parallax drift ───────────────────────────────────────
  const internalDrift = interpolate(frame, [0, 75], [0, 8], {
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
      <div style={vignetteStyle(0.4)} />

      <AbsoluteFill style={{ flexDirection: "row" }}>
        {/* ── LEFT PANEL (Meucci — cold, desaturated) ────────────── */}
        <div
          style={{
            flex: 1,
            position: "relative",
            overflow: "hidden",
            transform: `translateX(${leftSlide}px)`,
          }}
        >
          {/* Background gradient */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(85,85,95,0.5) 0%, rgba(30,30,38,0.85) 100%)",
              transform: `translateX(${-internalDrift}px)`, // parallax left
            }}
          />

          {leftImageSrc && (
            <Img
              src={leftImageSrc}
              style={{
                position: "absolute",
                width: "110%",
                height: "110%",
                objectFit: "cover",
                left: "-5%",
                top: "-5%",
                filter: "grayscale(100%) contrast(0.85) brightness(0.75)",
                transform: `translateX(${-internalDrift}px)`,
              }}
            />
          )}

          {/* Cold overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(20,20,35,0.15) 0%, rgba(10,10,20,0.4) 100%)",
            }}
          />

          {/* Radial light */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 25%, rgba(180,180,200,0.1), transparent 50%)",
            }}
          />

          {/* Label (typewriter) */}
          <div
            style={{
              position: "absolute",
              left: 32,
              bottom: 28,
              display: "flex",
              gap: 2,
            }}
          >
            {leftChars.map((char, i) => (
              <span
                key={`left-${i}`}
                style={{
                  fontFamily: ERASED_BRAND.fonts.condensed,
                  fontWeight: 700,
                  fontSize: 28,
                  letterSpacing: "0.1em",
                  color: ERASED_BRAND.colors.textPrimary,
                  opacity: typewriterOpacity(frame, i, {
                    framesPerUnit: 2,
                    holdFrames: 3,
                    offset: 22,
                  }),
                }}
              >
                {char}
              </span>
            ))}
          </div>

          {/* × symbol */}
          <div
            style={{
              position: "absolute",
              top: 28,
              right: 32,
              color: ERASED_BRAND.colors.accent,
              fontSize: 96,
              fontWeight: 700,
              lineHeight: 1,
              transform: `scale(${xScale}) rotate(${xRotation}deg)`,
              opacity: xSpring,
              textShadow: `0 0 30px rgba(192,57,43,${xSpring * 0.4})`,
            }}
          >
            ×
          </div>
        </div>

        {/* ── CENTER DIVIDER ─────────────────────────────────────── */}
        <div
          style={{
            width: 3,
            position: "relative",
            zIndex: 10,
          }}
        >
          {/* Divider line */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: `${dividerEased * 100}%`,
              backgroundColor: ERASED_BRAND.colors.accent,
              boxShadow: `0 0 12px rgba(192,57,43,0.5), 0 0 24px rgba(192,57,43,0.2)`,
            }}
          />

          {/* Tracer dot */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: `${tracerY}%`,
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: ERASED_BRAND.colors.accent,
              transform: "translate(-50%, -50%)",
              opacity: tracerOpacity,
              boxShadow: `0 0 16px rgba(192,57,43,0.8)`,
            }}
          />
        </div>

        {/* ── RIGHT PANEL (Bell — warm, golden) ──────────────────── */}
        <div
          style={{
            flex: 1,
            position: "relative",
            overflow: "hidden",
            transform: `translateX(${rightSlide}px)`,
          }}
        >
          {/* Background gradient */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(191,143,85,0.45) 0%, rgba(76,44,18,0.85) 100%)",
              transform: `translateX(${internalDrift}px)`, // parallax right
            }}
          />

          {rightImageSrc && (
            <Img
              src={rightImageSrc}
              style={{
                position: "absolute",
                width: "110%",
                height: "110%",
                objectFit: "cover",
                left: "-5%",
                top: "-5%",
                filter: "sepia(0.15) saturate(1.1) contrast(1.05) brightness(0.9)",
                transform: `translateX(${internalDrift}px)`,
              }}
            />
          )}

          {/* Warm overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(40,30,10,0.05) 0%, rgba(20,12,4,0.25) 100%)",
            }}
          />

          {/* Radial light */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 25%, rgba(255,220,150,0.12), transparent 50%)",
            }}
          />

          {/* Label (typewriter) */}
          <div
            style={{
              position: "absolute",
              left: 32,
              bottom: 28,
              display: "flex",
              gap: 2,
            }}
          >
            {rightChars.map((char, i) => (
              <span
                key={`right-${i}`}
                style={{
                  fontFamily: ERASED_BRAND.fonts.condensed,
                  fontWeight: 700,
                  fontSize: 28,
                  letterSpacing: "0.1em",
                  color: ERASED_BRAND.colors.textPrimary,
                  opacity: typewriterOpacity(frame, i, {
                    framesPerUnit: 2,
                    holdFrames: 3,
                    offset: 24,
                  }),
                }}
              >
                {char}
              </span>
            ))}
          </div>

          {/* ✓ symbol */}
          <div
            style={{
              position: "absolute",
              top: 34,
              right: 36,
              color: "#67C27B",
              fontSize: 80,
              fontWeight: 700,
              lineHeight: 1,
              transform: `scale(${checkScale}) rotate(${checkRotation}deg)`,
              opacity: checkSpring,
              textShadow: `0 0 24px rgba(103,194,123,${checkSpring * 0.35})`,
            }}
          >
            ✓
          </div>
        </div>
      </AbsoluteFill>

      <div style={scanlineStyle(0.02)} />
      <div style={animatedGrainStyle(frame, 0.04)} />
    </AbsoluteFill>
  );
};
