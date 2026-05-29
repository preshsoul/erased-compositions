import "./index.css";
import { useEffect } from "react";
import { Composition } from "remotion";
import { CongressionalQuote } from "./compositions/CongressionalQuote";
import {
  ConstructedDocumentProof,
  constructedDocumentProofDuration,
} from "./compositions/ConstructedDocumentProof";
import { DateTimeline } from "./compositions/DateTimeline";
import { DocumentZoom } from "./compositions/DocumentZoom";
import { DollarSixReveal } from "./compositions/DollarSixReveal";
import {
  Episode01Take11Proof,
  episode01Take11ProofDuration,
} from "./compositions/Episode01Take11Proof";
import {
  Episode01Take02Proof,
  episode01Take02ProofDuration,
} from "./compositions/Episode01Take02Proof";
import {
  Episode01Take03Proof,
  episode01Take03ProofDuration,
} from "./compositions/Episode01Take03Proof";
import {
  Episode01Take04Proof,
  episode01Take04ProofDuration,
} from "./compositions/Episode01Take04Proof";
import {
  Episode01Take05Proof,
  episode01Take05ProofDuration,
} from "./compositions/Episode01Take05Proof";
import {
  Episode01Take06Proof,
  episode01Take06ProofDuration,
} from "./compositions/Episode01Take06Proof";
import {
  Episode01Take07Proof,
  episode01Take07ProofDuration,
} from "./compositions/Episode01Take07Proof";
import {
  Episode01Take08Proof,
  episode01Take08ProofDuration,
} from "./compositions/Episode01Take08Proof";
import {
  Episode01Take09Proof,
  episode01Take09ProofDuration,
} from "./compositions/Episode01Take09Proof";
import {
  Episode01Take10Proof,
  episode01Take10ProofDuration,
} from "./compositions/Episode01Take10Proof";
import {
  Episode01Take13Proof,
  episode01Take13ProofDuration,
} from "./compositions/Episode01Take13Proof";
import {
  Episode01Take14Proof,
  episode01Take14ProofDuration,
} from "./compositions/Episode01Take14Proof";
import {
  Episode01Take15Proof,
  episode01Take15ProofDuration,
} from "./compositions/Episode01Take15Proof";
import {
  Episode01Take16Proof,
  episode01Take16ProofDuration,
} from "./compositions/Episode01Take16Proof";
import {
  Episode01Storyboard,
  episode01StoryboardDuration,
} from "./compositions/Episode01Storyboard";
import {
  Episode01Take12Proof,
  episode01Take12ProofDuration,
} from "./compositions/Episode01Take12Proof";
import {
  Episode01Take01Proof,
  episode01Take01ProofDuration,
} from "./compositions/Episode01Take01Proof";
import { LostQuote } from "./compositions/LostQuote";
import { SplitFrameComparisonWithAssets } from "./compositions/SplitFrameComparison";
import { EP01_ASSETS } from "./episode-assets";
import { TitleCard } from "./compositions/TitleCard";
import { loadFonts } from "./fonts";

const compositionSize = {
  width: 1920,
  height: 1080,
};

export const RemotionRoot: React.FC = () => {
  useEffect(() => {
    loadFonts();
  }, []);

  return (
    <>
      <Composition
        id="ErasedTitleCard"
        component={TitleCard}
        durationInFrames={75}
        fps={25}
        {...compositionSize}
      />
      <Composition
        id="DocumentZoom"
        component={DocumentZoom}
        durationInFrames={75}
        fps={25}
        {...compositionSize}
        defaultProps={EP01_ASSETS.documentZoom}
      />
      <Composition
        id="DollarSixReveal"
        component={DollarSixReveal}
        durationInFrames={90}
        fps={25}
        {...compositionSize}
      />
      <Composition
        id="LostQuote"
        component={LostQuote}
        durationInFrames={90}
        fps={25}
        {...compositionSize}
      />
      <Composition
        id="DateTimeline"
        component={DateTimeline}
        durationInFrames={190}
        fps={25}
        {...compositionSize}
      />
      <Composition
        id="CongressionalQuote"
        component={CongressionalQuote}
        durationInFrames={170}
        fps={25}
        {...compositionSize}
      />
      <Composition
        id="ConstructedDocumentProof"
        component={ConstructedDocumentProof}
        durationInFrames={constructedDocumentProofDuration}
        fps={25}
        {...compositionSize}
      />
      <Composition
        id="SplitFrameComparison"
        component={SplitFrameComparisonWithAssets}
        durationInFrames={75}
        fps={25}
        {...compositionSize}
        defaultProps={EP01_ASSETS.splitFrame}
      />
      <Composition
        id="Episode01Storyboard"
        component={Episode01Storyboard}
        durationInFrames={episode01StoryboardDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false, debug: false }}
      />
      <Composition
        id="Episode01WithAudio"
        component={Episode01Storyboard}
        durationInFrames={episode01StoryboardDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true, enableNarration: false, debug: false }}
      />
      <Composition
        id="Episode01WithAudioAndCaptions"
        component={Episode01Storyboard}
        durationInFrames={episode01StoryboardDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true, enableNarration: false, enableCaptions: true, debug: false }}
      />
      <Composition
        id="Episode01StoryboardDebug"
        component={Episode01Storyboard}
        durationInFrames={episode01StoryboardDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false, enableNarration: false, debug: true }}
      />
      <Composition
        id="Episode01Take01Proof"
        component={Episode01Take01Proof}
        durationInFrames={episode01Take01ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01Take01ProofWithAudio"
        component={Episode01Take01Proof}
        durationInFrames={episode01Take01ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
      <Composition
        id="Episode01Take01ProofWithAudioAndCaptions"
        component={Episode01Take01Proof}
        durationInFrames={episode01Take01ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true, enableCaptions: true }}
      />
      <Composition
        id="Episode01Take02Proof"
        component={Episode01Take02Proof}
        durationInFrames={episode01Take02ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01Take02ProofWithAudio"
        component={Episode01Take02Proof}
        durationInFrames={episode01Take02ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
      <Composition
        id="Episode01Take03Proof"
        component={Episode01Take03Proof}
        durationInFrames={episode01Take03ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01Take03ProofWithAudio"
        component={Episode01Take03Proof}
        durationInFrames={episode01Take03ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
      <Composition
        id="Episode01Take04Proof"
        component={Episode01Take04Proof}
        durationInFrames={episode01Take04ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01Take04ProofWithAudio"
        component={Episode01Take04Proof}
        durationInFrames={episode01Take04ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
      <Composition
        id="Episode01Take05Proof"
        component={Episode01Take05Proof}
        durationInFrames={episode01Take05ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01Take05ProofWithAudio"
        component={Episode01Take05Proof}
        durationInFrames={episode01Take05ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
      <Composition
        id="Episode01Take06Proof"
        component={Episode01Take06Proof}
        durationInFrames={episode01Take06ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01Take06ProofWithAudio"
        component={Episode01Take06Proof}
        durationInFrames={episode01Take06ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
      <Composition
        id="Episode01Take07Proof"
        component={Episode01Take07Proof}
        durationInFrames={episode01Take07ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01Take07ProofWithAudio"
        component={Episode01Take07Proof}
        durationInFrames={episode01Take07ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
      <Composition
        id="Episode01Take08Proof"
        component={Episode01Take08Proof}
        durationInFrames={episode01Take08ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01Take08ProofWithAudio"
        component={Episode01Take08Proof}
        durationInFrames={episode01Take08ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
      <Composition
        id="Episode01Take09Proof"
        component={Episode01Take09Proof}
        durationInFrames={episode01Take09ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01Take09ProofWithAudio"
        component={Episode01Take09Proof}
        durationInFrames={episode01Take09ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
      <Composition
        id="Episode01Take10Proof"
        component={Episode01Take10Proof}
        durationInFrames={episode01Take10ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01Take10ProofWithAudio"
        component={Episode01Take10Proof}
        durationInFrames={episode01Take10ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
      <Composition
        id="Episode01Take11Proof"
        component={Episode01Take11Proof}
        durationInFrames={episode01Take11ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01Take11ProofWithAudio"
        component={Episode01Take11Proof}
        durationInFrames={episode01Take11ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
      <Composition
        id="Episode01Take12Proof"
        component={Episode01Take12Proof}
        durationInFrames={episode01Take12ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01Take12ProofWithAudio"
        component={Episode01Take12Proof}
        durationInFrames={episode01Take12ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
      <Composition
        id="Episode01Take13Proof"
        component={Episode01Take13Proof}
        durationInFrames={episode01Take13ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01Take13ProofWithAudio"
        component={Episode01Take13Proof}
        durationInFrames={episode01Take13ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
      <Composition
        id="Episode01Take14Proof"
        component={Episode01Take14Proof}
        durationInFrames={episode01Take14ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01Take14ProofWithAudio"
        component={Episode01Take14Proof}
        durationInFrames={episode01Take14ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
      <Composition
        id="Episode01Take15Proof"
        component={Episode01Take15Proof}
        durationInFrames={episode01Take15ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01Take15ProofWithAudio"
        component={Episode01Take15Proof}
        durationInFrames={episode01Take15ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
      <Composition
        id="Episode01Take16Proof"
        component={Episode01Take16Proof}
        durationInFrames={episode01Take16ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01Take16ProofWithAudio"
        component={Episode01Take16Proof}
        durationInFrames={episode01Take16ProofDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
    </>
  );
};
