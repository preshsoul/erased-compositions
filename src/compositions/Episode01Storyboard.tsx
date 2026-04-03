import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  Series,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ERASED_BRAND } from "../brand";
import { EP01_SHOT_PLAN, EP01_TAKES } from "../episode01-data";
import { animatedGrainStyle, scanlineStyle, vignetteStyle } from "../motionUtils";
import { TitleCard } from "./TitleCard";
import { DocumentZoom } from "./DocumentZoom";
import { DollarSixReveal } from "./DollarSixReveal";
import { LostQuote } from "./LostQuote";
import { DateTimeline } from "./DateTimeline";
import { CongressionalQuote } from "./CongressionalQuote";
import { SplitFrameComparisonWithAssets } from "./SplitFrameComparison";

type TakeId = keyof typeof EP01_TAKES;

const WORDS_PER_MINUTE = 157;
const FPS = 25;

const wordsIn = (text: string) => text.trim().split(/\s+/).length;

const takeDurationInFrames = (takeId: TakeId) => {
  const text = EP01_TAKES[takeId];
  const seconds = Math.max(4.5, (wordsIn(text) / WORDS_PER_MINUTE) * 60 + 0.9);
  return Math.round(seconds * FPS);
};

const firstAssetOrFallback = (takeId: TakeId) => {
  const shot = EP01_SHOT_PLAN.find((entry) => entry.takeId === takeId);
  return shot?.assets[0] ?? "images/Meucci.jfif";
};

const imageSrcFor = (assetPath: string) => staticFile(assetPath);
const audioSrcFor = (takeId: TakeId) => staticFile(`ep01/audio/${takeId}.mp3`);

const StoryboardCard: React.FC<{ takeId: TakeId }> = ({ takeId }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const shot = EP01_SHOT_PLAN.find((entry) => entry.takeId === takeId);
  const assets = shot?.assets.length ? shot.assets : [firstAssetOrFallback(takeId)];
  const labels = shot?.labels ?? [];
  const segmentLength = Math.max(1, Math.floor(durationInFrames / assets.length));
  const assetIndex = Math.min(
    assets.length - 1,
    Math.floor(frame / segmentLength),
  );
  const imagePath = assets[assetIndex];
  const imageLabel = labels[assetIndex] ?? imagePath;
  const imageOpacity = Math.min(1, frame / 8 + 0.2);
  const zoom = 1 + frame / 900 + assetIndex * 0.015;
  const driftX = Math.sin(frame / 45 + assetIndex) * 12;
  const driftY = Math.cos(frame / 60 + assetIndex) * 8;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ERASED_BRAND.colors.background,
        color: ERASED_BRAND.colors.textPrimary,
      }}
    >
      <div style={vignetteStyle(0.45)} />
      <Img
        src={imageSrcFor(imagePath)}
        style={{
          position: "absolute",
          inset: -40,
          width: width + 80,
          height: height + 80,
          objectFit: "cover",
          filter: "brightness(0.42) sepia(0.12) saturate(0.9)",
          transform: `translate(${driftX}px, ${driftY}px) scale(${zoom})`,
          opacity: imageOpacity,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.18) 0%, rgba(10,10,10,0.52) 50%, rgba(10,10,10,0.85) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 72,
          left: 76,
          right: 76,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: ERASED_BRAND.fonts.condensed,
              fontSize: 24,
              letterSpacing: "0.12em",
              color: ERASED_BRAND.colors.accent,
              marginBottom: 12,
            }}
          >
            {takeId}
          </div>
          <div
            style={{
              fontFamily: ERASED_BRAND.fonts.serif,
              fontSize: 20,
              color: ERASED_BRAND.colors.textSecondary,
              maxWidth: 640,
              lineHeight: 1.5,
            }}
          >
            {shot?.notes}
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: ERASED_BRAND.fonts.condensed,
              fontSize: 17,
              letterSpacing: "0.08em",
              color: ERASED_BRAND.colors.textPrimary,
              textTransform: "uppercase",
            }}
          >
            Current shot: {imageLabel}
          </div>
        </div>
        <div
          style={{
            border: `1px solid ${ERASED_BRAND.colors.textMuted}`,
            padding: "14px 18px",
            fontFamily: ERASED_BRAND.fonts.condensed,
            fontSize: 16,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: ERASED_BRAND.colors.textSecondary,
            backgroundColor: "rgba(0,0,0,0.32)",
            maxWidth: 420,
          }}
        >
          Asset {assetIndex + 1} of {assets.length}: {imagePath}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 76,
          right: 76,
          bottom: 86,
          borderTop: `2px solid ${ERASED_BRAND.colors.accent}`,
          paddingTop: 26,
        }}
      >
        <div
          style={{
            fontFamily: ERASED_BRAND.fonts.serif,
            fontSize: 36,
            lineHeight: 1.45,
            maxWidth: 1480,
            textWrap: "balance",
          }}
        >
          {EP01_TAKES[takeId]}
        </div>
      </div>
      <div style={scanlineStyle(0.02)} />
      <div style={animatedGrainStyle(frame, 0.035)} />
    </AbsoluteFill>
  );
};

export const episode01StoryboardDuration = 75 +
  takeDurationInFrames("T01") +
  takeDurationInFrames("T02") +
  takeDurationInFrames("T03") +
  takeDurationInFrames("T04") +
  takeDurationInFrames("T05") +
  90 +
  takeDurationInFrames("T06") +
  90 +
  takeDurationInFrames("T07") +
  190 +
  takeDurationInFrames("T08") +
  takeDurationInFrames("T09") +
  takeDurationInFrames("T10") +
  170 +
  takeDurationInFrames("T11") +
  takeDurationInFrames("T12") +
  75 +
  takeDurationInFrames("T13") +
  takeDurationInFrames("T14") +
  takeDurationInFrames("T15") +
  takeDurationInFrames("T16");

export const Episode01Storyboard: React.FC<{ readonly enableAudio?: boolean }> = ({
  enableAudio = false,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: ERASED_BRAND.colors.background }}>
      <Series>
        <Series.Sequence durationInFrames={75}>
          <TitleCard />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T01")}>
          {enableAudio ? <Audio src={audioSrcFor("T01")} /> : null}
          <StoryboardCard takeId="T01" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T02")}>
          {enableAudio ? <Audio src={audioSrcFor("T02")} /> : null}
          <StoryboardCard takeId="T02" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T03")}>
          {enableAudio ? <Audio src={audioSrcFor("T03")} /> : null}
          <StoryboardCard takeId="T03" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T04")}>
          {enableAudio ? <Audio src={audioSrcFor("T04")} /> : null}
          <StoryboardCard takeId="T04" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T05")}>
          {enableAudio ? <Audio src={audioSrcFor("T05")} /> : null}
          <StoryboardCard takeId="T05" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={90}>
          <DollarSixReveal />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T06")}>
          {enableAudio ? <Audio src={audioSrcFor("T06")} /> : null}
          <StoryboardCard takeId="T06" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={90}>
          <LostQuote />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T07")}>
          {enableAudio ? <Audio src={audioSrcFor("T07")} /> : null}
          <StoryboardCard takeId="T07" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={190}>
          <DateTimeline />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T08")}>
          {enableAudio ? <Audio src={audioSrcFor("T08")} /> : null}
          <StoryboardCard takeId="T08" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T09")}>
          {enableAudio ? <Audio src={audioSrcFor("T09")} /> : null}
          <StoryboardCard takeId="T09" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T10")}>
          {enableAudio ? <Audio src={audioSrcFor("T10")} /> : null}
          <StoryboardCard takeId="T10" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={170}>
          <CongressionalQuote />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T11")}>
          {enableAudio ? <Audio src={audioSrcFor("T11")} /> : null}
          <StoryboardCard takeId="T11" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T12")}>
          {enableAudio ? <Audio src={audioSrcFor("T12")} /> : null}
          <StoryboardCard takeId="T12" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={75}>
          <SplitFrameComparisonWithAssets
            leftImageSrc={imageSrcFor("images/Meucci.jfif")}
            rightImageSrc={imageSrcFor("images/Portrait_of_Alexander_Graham_Bell.jpg")}
          />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T13")}>
          {enableAudio ? <Audio src={audioSrcFor("T13")} /> : null}
          <StoryboardCard takeId="T13" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T14")}>
          {enableAudio ? <Audio src={audioSrcFor("T14")} /> : null}
          <StoryboardCard takeId="T14" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T15")}>
          {enableAudio ? <Audio src={audioSrcFor("T15")} /> : null}
          <StoryboardCard takeId="T15" />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T16")}>
          {enableAudio ? <Audio src={audioSrcFor("T16")} /> : null}
          <StoryboardCard takeId="T16" />
        </Series.Sequence>
      </Series>

      <Sequence from={75} durationInFrames={75}>
        <DocumentZoom
          imageSrc={imageSrcFor("images/USPTO_Telephone_Patent_No._174465.jpg")}
          title="Patent Evidence"
          subtitle="Bell Patent No. 174,465"
          highlightText="174,465"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
