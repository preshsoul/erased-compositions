import React, { useEffect, useState } from "react";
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
import { EP01_SHOT_PLAN, EP01_TAKES, takeDurationInFrames } from "../episode01-data";
import { animatedGrainStyle, scanlineStyle, vignetteStyle } from "../motionUtils";
import { ProofAudio } from "../elements/ProofAudio";
import { EpisodeCaption } from "../elements/EpisodeCaption";
import { preloadAllTranscripts, getTranscriptForTake } from "../lib/ep01-transcripts";
import { Episode01Take01Proof } from "./Episode01Take01Proof";
import { Episode01Take02Proof } from "./Episode01Take02Proof";
import { Episode01Take03Proof } from "./Episode01Take03Proof";
import { Episode01Take04Proof } from "./Episode01Take04Proof";
import { Episode01Take05Proof } from "./Episode01Take05Proof";
import { Episode01Take06Proof } from "./Episode01Take06Proof";
import { Episode01Take07Proof } from "./Episode01Take07Proof";
import { Episode01Take08Proof } from "./Episode01Take08Proof";
import { Episode01Take09Proof } from "./Episode01Take09Proof";
import { Episode01Take10Proof } from "./Episode01Take10Proof";
import { Episode01Take11Proof } from "./Episode01Take11Proof";
import { Episode01Take12Proof } from "./Episode01Take12Proof";
import { Episode01Take13Proof } from "./Episode01Take13Proof";
import { Episode01Take14Proof } from "./Episode01Take14Proof";
import { Episode01Take15Proof } from "./Episode01Take15Proof";
import { Episode01Take16Proof } from "./Episode01Take16Proof";
import { TitleCard } from "./TitleCard";
import { DollarSixReveal } from "./DollarSixReveal";
import { LostQuote } from "./LostQuote";
import { DateTimeline } from "./DateTimeline";
import { CongressionalQuote } from "./CongressionalQuote";
import { SplitFrameComparisonWithAssets } from "./SplitFrameComparison";

type TakeId = keyof typeof EP01_TAKES;

const firstAssetOrFallback = (takeId: TakeId) => {
  const shot = EP01_SHOT_PLAN.find((entry) => entry.takeId === takeId);
  return shot?.assets[0] ?? "images/Meucci.jfif";
};

const imageSrcFor = (assetPath: string) => staticFile(assetPath);
const audioSrcFor = (takeId: TakeId) => staticFile(`ep01/audio/${takeId}.mp3`);
const takeHasProofAudio = (takeId: TakeId): takeId is Parameters<typeof ProofAudio>[0]["takeId"] =>
  [
    "T01",
    "T02",
    "T03",
    "T04",
    "T05",
    "T06",
    "T07",
    "T08",
    "T09",
    "T10",
    "T11",
    "T12",
    "T13",
    "T14",
    "T15",
    "T16",
  ].includes(takeId);

const TakeComposition: React.FC<{takeId: TakeId}> = ({takeId}) => {
  switch (takeId) {
    case "T01":
      return <Episode01Take01Proof enableAudio={false} />;
    case "T02":
      return <Episode01Take02Proof enableAudio={false} />;
    case "T03":
      return <Episode01Take03Proof enableAudio={false} />;
    case "T04":
      return <Episode01Take04Proof enableAudio={false} />;
    case "T05":
      return <Episode01Take05Proof enableAudio={false} />;
    case "T06":
      return <Episode01Take06Proof enableAudio={false} />;
    case "T07":
      return <Episode01Take07Proof enableAudio={false} />;
    case "T08":
      return <Episode01Take08Proof enableAudio={false} />;
    case "T09":
      return <Episode01Take09Proof enableAudio={false} />;
    case "T10":
      return <Episode01Take10Proof enableAudio={false} />;
    case "T11":
      return <Episode01Take11Proof enableAudio={false} />;
    case "T12":
      return <Episode01Take12Proof enableAudio={false} />;
    case "T13":
      return <Episode01Take13Proof enableAudio={false} />;
    case "T14":
      return <Episode01Take14Proof enableAudio={false} />;
    case "T15":
      return <Episode01Take15Proof enableAudio={false} />;
    case "T16":
      return <Episode01Take16Proof enableAudio={false} />;
    default:
      return null;
  }
};

const t01Start = 75;
const t02Start = t01Start + takeDurationInFrames("T01");
const t03Start = t02Start + takeDurationInFrames("T02");
const t04Start = t03Start + takeDurationInFrames("T03");
const t05Start = t04Start + takeDurationInFrames("T04");
const dollarSixStart = t05Start + takeDurationInFrames("T05");
const t06Start = dollarSixStart + 90;
const lostQuoteStart = t06Start + takeDurationInFrames("T06");
const t07Start = lostQuoteStart + 90;
const timelineStart = t07Start + takeDurationInFrames("T07");
const t08Start = timelineStart + 190;
const t09Start = t08Start + takeDurationInFrames("T08");
const t10Start = t09Start + takeDurationInFrames("T09");
const congressionalStart = t10Start + takeDurationInFrames("T10");
const t11Start = congressionalStart + 170;
const t12Start = t11Start + takeDurationInFrames("T11");
const splitStart = t12Start + takeDurationInFrames("T12");
const t13Start = splitStart + 75;
const t14Start = t13Start + takeDurationInFrames("T13");
const t15Start = t14Start + takeDurationInFrames("T14");
const t16Start = t15Start + takeDurationInFrames("T15");

const Episode01AudioBed: React.FC = () => {
  return (
    <>
      <Sequence durationInFrames={lostQuoteStart}>
        <Audio
          src={staticFile("ep01/audio/investigative documentary.mp3")}
          volume={(f) => (f < 36 ? 0.018 + (0.022 * f) / 36 : 0.04)}
        />
      </Sequence>
      <Sequence from={t06Start} durationInFrames={congressionalStart - t06Start}>
        <Audio
          src={staticFile("ep01/audio/investigative cinematic drone.mp3")}
          volume={() => 0.045}
        />
      </Sequence>
      <Sequence from={t11Start} durationInFrames={episode01StoryboardDuration - t11Start}>
        <Audio
          src={staticFile("ep01/audio/investigative documentary.mp3")}
          volume={() => 0.03}
        />
      </Sequence>
      <Sequence from={8}>
        <Audio
          src={staticFile("ep01/audio/ringtone-1960s-office-phone.wav")}
          volume={() => 0.035}
        />
      </Sequence>
      <Sequence from={60}>
        <Audio
          src={staticFile("ep01/audio/rotary-phone-pick-up-and-hang-up-hard.wav")}
          volume={() => 0.065}
        />
      </Sequence>
      <Sequence from={t16Start + 20}>
        <Audio
          src={staticFile("ep01/audio/ringtone-1960s-office-phone.wav")}
          volume={() => 0.028}
        />
      </Sequence>
      <Sequence from={t16Start + 72}>
        <Audio
          src={staticFile("ep01/audio/rotary-phone-pick-up-and-hang-up-hard.wav")}
          volume={() => 0.065}
        />
      </Sequence>
    </>
  );
};

const StoryboardCard: React.FC<{ takeId: TakeId; debug?: boolean }> = ({
  takeId,
  debug = false,
}) => {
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
      {debug ? (
        <>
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
        </>
      ) : (
        <div
          style={{
            position: "absolute",
            left: 72,
            top: 64,
            fontFamily: ERASED_BRAND.fonts.condensed,
            fontSize: 18,
            letterSpacing: "0.16em",
            color: "rgba(245,245,240,0.62)",
            textTransform: "uppercase",
          }}
        >
          {takeId}
        </div>
      )}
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

/** Offset map: takeId → start frame within the full episode timeline. */
const TAKE_START_FRAMES: Record<TakeId, number> = {
  T01: t01Start, T02: t02Start, T03: t03Start, T04: t04Start,
  T05: t05Start, T06: t06Start, T07: t07Start, T08: t08Start,
  T09: t09Start, T10: t10Start, T11: t11Start, T12: t12Start,
  T13: t13Start, T14: t14Start, T15: t15Start, T16: t16Start,
};

/**
 * Full-episode caption overlay.
 * Preloads all transcripts on mount and renders the active caption
 * for whichever take is currently on screen.
 */
const Episode01CaptionOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    preloadAllTranscripts().then(() => setLoaded(true));
  }, []);

  if (!loaded) return null;

  // Find which take is active at this frame
  const activeTakeId = (Object.keys(TAKE_START_FRAMES) as TakeId[]).find(
    (takeId) => {
      const start = TAKE_START_FRAMES[takeId];
      const duration = takeDurationInFrames(takeId);
      return frame >= start && frame < start + duration;
    },
  );

  if (!activeTakeId) return null;

  const transcript = getTranscriptForTake(activeTakeId);
  if (!transcript) return null;

  // EpisodeCaption reads useCurrentFrame() internally.
  // Wrap in a Sequence that shifts the frame context so
  // EpisodeCaption sees the correct local frame for this take.
  return (
    <Sequence from={TAKE_START_FRAMES[activeTakeId]}>
      <EpisodeCaption transcript={transcript} enabled />
    </Sequence>
  );
};

export const Episode01Storyboard: React.FC<{
  readonly enableAudio?: boolean;
  readonly enableNarration?: boolean;
  readonly enableCaptions?: boolean;
  readonly debug?: boolean;
}> = ({
  enableAudio = false,
  enableNarration = false,
  enableCaptions = false,
  debug = false,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: ERASED_BRAND.colors.background }}>
      <Series>
        <Series.Sequence durationInFrames={75}>
          {enableAudio ? (
            <Audio src={staticFile("ep01/audio/investigative documentary.mp3")} volume={() => 0.04} />
          ) : null}
          <TitleCard />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T01")}>
          {enableAudio && takeHasProofAudio("T01") ? <ProofAudio takeId="T01" includeAmbientBed={false} /> : null}
          {enableNarration ? <Audio src={audioSrcFor("T01")} volume={() => 1} /> : null}
          {debug ? <StoryboardCard takeId="T01" debug /> : <TakeComposition takeId="T01" />}
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T02")}>
          {enableAudio && takeHasProofAudio("T02") ? <ProofAudio takeId="T02" includeAmbientBed={false} /> : null}
          {enableNarration ? <Audio src={audioSrcFor("T02")} volume={() => 1} /> : null}
          {debug ? <StoryboardCard takeId="T02" debug /> : <TakeComposition takeId="T02" />}
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T03")}>
          {enableAudio && takeHasProofAudio("T03") ? <ProofAudio takeId="T03" includeAmbientBed={false} /> : null}
          {enableNarration ? <Audio src={audioSrcFor("T03")} volume={() => 1} /> : null}
          {debug ? <StoryboardCard takeId="T03" debug /> : <TakeComposition takeId="T03" />}
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T04")}>
          {enableAudio && takeHasProofAudio("T04") ? <ProofAudio takeId="T04" includeAmbientBed={false} /> : null}
          {enableNarration ? <Audio src={audioSrcFor("T04")} volume={() => 1} /> : null}
          {debug ? <StoryboardCard takeId="T04" debug /> : <TakeComposition takeId="T04" />}
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T05")}>
          {enableAudio && takeHasProofAudio("T05") ? <ProofAudio takeId="T05" includeAmbientBed={false} /> : null}
          {enableNarration ? <Audio src={audioSrcFor("T05")} volume={() => 1} /> : null}
          {debug ? <StoryboardCard takeId="T05" debug /> : <TakeComposition takeId="T05" />}
        </Series.Sequence>

        <Series.Sequence durationInFrames={90}>
          {enableAudio ? <Audio src={staticFile("ep01/audio/Traditional-stamp.wav")} volume={() => 0.46} /> : null}
          <DollarSixReveal />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T06")}>
          {enableAudio && takeHasProofAudio("T06") ? <ProofAudio takeId="T06" includeAmbientBed={false} /> : null}
          {enableNarration ? <Audio src={audioSrcFor("T06")} volume={() => 1} /> : null}
          {debug ? <StoryboardCard takeId="T06" debug /> : <TakeComposition takeId="T06" />}
        </Series.Sequence>

        <Series.Sequence durationInFrames={90}>
          {enableAudio ? <Audio src={staticFile("ep01/audio/low cinematic hit.mp3")} volume={() => 0.06} /> : null}
          <LostQuote />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T07")}>
          {enableAudio && takeHasProofAudio("T07") ? <ProofAudio takeId="T07" includeAmbientBed={false} /> : null}
          {enableNarration ? <Audio src={audioSrcFor("T07")} volume={() => 1} /> : null}
          {debug ? <StoryboardCard takeId="T07" debug /> : <TakeComposition takeId="T07" />}
        </Series.Sequence>

        <Series.Sequence durationInFrames={190}>
          {enableAudio ? <Audio src={staticFile("ep01/audio/air whoosh.wav")} volume={() => 0.15} /> : null}
          <DateTimeline />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T08")}>
          {enableAudio && takeHasProofAudio("T08") ? <ProofAudio takeId="T08" includeAmbientBed={false} /> : null}
          {enableNarration ? <Audio src={audioSrcFor("T08")} volume={() => 1} /> : null}
          {debug ? <StoryboardCard takeId="T08" debug /> : <TakeComposition takeId="T08" />}
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T09")}>
          {enableAudio && takeHasProofAudio("T09") ? <ProofAudio takeId="T09" includeAmbientBed={false} /> : null}
          {enableNarration ? <Audio src={audioSrcFor("T09")} volume={() => 1} /> : null}
          {debug ? <StoryboardCard takeId="T09" debug /> : <TakeComposition takeId="T09" />}
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T10")}>
          {enableAudio && takeHasProofAudio("T10") ? <ProofAudio takeId="T10" includeAmbientBed={false} /> : null}
          {enableNarration ? <Audio src={audioSrcFor("T10")} volume={() => 1} /> : null}
          {debug ? <StoryboardCard takeId="T10" debug /> : <TakeComposition takeId="T10" />}
        </Series.Sequence>

        <Series.Sequence durationInFrames={170}>
          {enableAudio ? <Audio src={staticFile("ep01/audio/low cinematic hit.mp3")} volume={() => 0.06} /> : null}
          <CongressionalQuote />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T11")}>
          {enableAudio && takeHasProofAudio("T11") ? <ProofAudio takeId="T11" includeAmbientBed={false} /> : null}
          {enableNarration ? <Audio src={audioSrcFor("T11")} volume={() => 1} /> : null}
          {debug ? <StoryboardCard takeId="T11" debug /> : <TakeComposition takeId="T11" />}
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T12")}>
          {enableAudio && takeHasProofAudio("T12") ? <ProofAudio takeId="T12" includeAmbientBed={false} /> : null}
          {enableNarration ? <Audio src={audioSrcFor("T12")} volume={() => 1} /> : null}
          {debug ? <StoryboardCard takeId="T12" debug /> : <TakeComposition takeId="T12" />}
        </Series.Sequence>

        <Series.Sequence durationInFrames={75}>
          {enableAudio ? <Audio src={staticFile("ep01/audio/air whoosh.wav")} volume={() => 0.14} /> : null}
          <SplitFrameComparisonWithAssets
            leftImageSrc={imageSrcFor("images/Meucci.jfif")}
            rightImageSrc={imageSrcFor("images/Portrait_of_Alexander_Graham_Bell.jpg")}
          />
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T13")}>
          {enableAudio && takeHasProofAudio("T13") ? <ProofAudio takeId="T13" includeAmbientBed={false} /> : null}
          {enableNarration ? <Audio src={audioSrcFor("T13")} volume={() => 1} /> : null}
          {debug ? <StoryboardCard takeId="T13" debug /> : <TakeComposition takeId="T13" />}
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T14")}>
          {enableAudio && takeHasProofAudio("T14") ? <ProofAudio takeId="T14" includeAmbientBed={false} /> : null}
          {enableNarration ? <Audio src={audioSrcFor("T14")} volume={() => 1} /> : null}
          {debug ? <StoryboardCard takeId="T14" debug /> : <TakeComposition takeId="T14" />}
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T15")}>
          {enableAudio && takeHasProofAudio("T15") ? <ProofAudio takeId="T15" includeAmbientBed={false} /> : null}
          {enableNarration ? <Audio src={audioSrcFor("T15")} volume={() => 1} /> : null}
          {debug ? <StoryboardCard takeId="T15" debug /> : <TakeComposition takeId="T15" />}
        </Series.Sequence>

        <Series.Sequence durationInFrames={takeDurationInFrames("T16")}>
          {enableAudio && takeHasProofAudio("T16") ? <ProofAudio takeId="T16" includeAmbientBed={false} /> : null}
          {enableNarration ? <Audio src={audioSrcFor("T16")} volume={() => 1} /> : null}
          {debug ? <StoryboardCard takeId="T16" debug /> : <TakeComposition takeId="T16" />}
        </Series.Sequence>
      </Series>

      {enableAudio ? <Episode01AudioBed /> : null}
      {enableCaptions ? <Episode01CaptionOverlay /> : null}
    </AbsoluteFill>
  );
};
