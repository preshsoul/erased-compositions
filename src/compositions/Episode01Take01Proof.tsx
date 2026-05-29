import React, { useEffect, useState } from "react";
import { Sequence } from "remotion";
import { takeDurationInFrames } from "../episode01-data";
import { ERASED_BRAND } from "../brand";
import { AmbientCanvas } from "../elements/AmbientCanvas";
import { ArchivalImage } from "../elements/ArchivalImage";
import { PortraitCard } from "../elements/PortraitCard";
import { SourceDocument } from "../elements/SourceDocument";
import { StampEffect } from "../elements/StampEffect";
import { TextCard } from "../elements/TextCard";
import { ProofAudio } from "../elements/ProofAudio";
import { EpisodeCaption } from "../elements/EpisodeCaption";
import type { EpisodeTranscript } from "../types/ep01-transcript";
import { loadTranscriptForTake } from "../lib/ep01-transcripts";

const takeId = "T01";
export const episode01Take01ProofDuration = takeDurationInFrames(takeId);

export const Episode01Take01Proof: React.FC<{
  readonly enableAudio?: boolean;
  readonly enableCaptions?: boolean;
}> = ({
  enableAudio = false,
  enableCaptions = false,
}) => {
  const [transcript, setTranscript] = useState<EpisodeTranscript | null>(null);

  useEffect(() => {
    if (enableCaptions) {
      loadTranscriptForTake(takeId).then(setTranscript);
    }
  }, [enableCaptions]);

  return (
    <AmbientCanvas temperature="cold">
      {enableAudio ? <ProofAudio takeId={takeId} /> : null}
      {enableCaptions && transcript ? (
        <EpisodeCaption transcript={transcript} enabled />
      ) : null}

      <Sequence durationInFrames={150}>
        <SourceDocument
          src="images/USPTO_Telephone_Patent_No._174465.jpg"
          title="Patent caveat filing context"
          subtitle="December 1871"
          align="left"
          width={960}
          top={112}
          focusLabel="Voice transmission claim"
          focusBox={{
            left: "43%",
            top: "57%",
            width: "22%",
            height: "9%",
          }}
        />
      </Sequence>

      <Sequence from={22} durationInFrames={92}>
        <div
          style={{
            position: "absolute",
            right: 112,
            top: 86,
            backgroundColor: "rgba(10,10,10,0.6)",
            border: `1px solid rgba(255,255,255,0.08)`,
            borderRadius: 999,
            padding: "12px 18px",
            fontFamily: ERASED_BRAND.fonts.condensed,
            fontSize: 17,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: ERASED_BRAND.colors.accent,
          }}
        >
          December 1871
        </div>
      </Sequence>

      <Sequence from={108} durationInFrames={150}>
        <SourceDocument
          src="images/Official federal record.jpeg"
          title="A machine for voice through wire"
          subtitle="Paper trail, not victory"
          align="right"
          width={700}
          top={186}
          focusLabel="Filed, but not secured"
          focusBox={{
            left: "44%",
            top: "60%",
            width: "23%",
            height: "8%",
          }}
        />
      </Sequence>

      <Sequence from={176} durationInFrames={34}>
        <StampEffect
          text="Filed"
          color="#8E5E3B"
          x={360}
          y={-20}
          rotation={-10}
          width={260}
        />
      </Sequence>

      <Sequence from={146} durationInFrames={90}>
        <TextCard
          text="a legal claim"
          align="left"
          left={220}
          top={760}
          width={560}
          accent={ERASED_BRAND.colors.textPrimary}
        />
      </Sequence>

      <Sequence from={244} durationInFrames={214}>
        <PortraitCard
          src="images/Meucci.jfif"
          name="Antonio Meucci"
          subtitle="Italian immigrant inventor / Staten Island"
          align="left"
          width={720}
          top={162}
          tone="cold"
        />
      </Sequence>

      <Sequence from={304} durationInFrames={120}>
        <TextCard
          text="but he was broke"
          align="right"
          left={1080}
          top={250}
          width={560}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={386} durationInFrames={134}>
        <TextCard
          text="$10 a year"
          align="right"
          left={1160}
          top={760}
          width={420}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={344} durationInFrames={160}>
        <ArchivalImage
          src="images/Garibaldi_meucci_house_2008_07_20.jpg"
          label="Staten Island / Garibaldi-Meucci House"
          align="right"
          width={560}
          top={402}
          temperature="cold"
        />
      </Sequence>

    </AmbientCanvas>
  );
};
