import "./index.css";
import { useEffect } from "react";
import { Composition } from "remotion";
import { CongressionalQuote } from "./compositions/CongressionalQuote";
import { DateTimeline } from "./compositions/DateTimeline";
import { DocumentZoom } from "./compositions/DocumentZoom";
import { DollarSixReveal } from "./compositions/DollarSixReveal";
import {
  Episode01Storyboard,
  episode01StoryboardDuration,
} from "./compositions/Episode01Storyboard";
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
        defaultProps={{ enableAudio: false }}
      />
      <Composition
        id="Episode01WithAudio"
        component={Episode01Storyboard}
        durationInFrames={episode01StoryboardDuration}
        fps={25}
        {...compositionSize}
        defaultProps={{ enableAudio: true }}
      />
    </>
  );
};
