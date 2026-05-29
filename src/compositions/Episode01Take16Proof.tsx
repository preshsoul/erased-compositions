import React from "react";
import { Sequence } from "remotion";
import { takeDurationInFrames } from "../episode01-data";
import { AmbientCanvas } from "../elements/AmbientCanvas";
import { ArchivalImage } from "../elements/ArchivalImage";
import { SeriesEndCard } from "../elements/SeriesEndCard";
import { TextCard } from "../elements/TextCard";
import { ProofAudio } from "../elements/ProofAudio";
import { ERASED_BRAND } from "../brand";

const takeId = "T16";
export const episode01Take16ProofDuration = takeDurationInFrames(takeId);

export const Episode01Take16Proof: React.FC<{ readonly enableAudio?: boolean }> = ({
  enableAudio = false,
}) => {
  return (
    <AmbientCanvas temperature="neutral">
      {enableAudio ? <ProofAudio takeId={takeId} /> : null}

      <Sequence durationInFrames={150}>
        <ArchivalImage
          src="images/Garibaldi_meucci_house_2008_07_20.jpg"
          label="The story remains. The record nearly lost the name."
          align="left"
          width={820}
          top={148}
          temperature="cold"
        />
      </Sequence>

      <Sequence from={112} durationInFrames={174}>
        <SeriesEndCard
          subtitle="Every episode investigates a person, discovery, or civilization pushed to the edge of the historical record."
          cta="Next investigation available now"
        />
      </Sequence>

      <Sequence from={248} durationInFrames={138}>
        <TextCard
          text="the next investigation is waiting"
          align="center"
          left={550}
          top={250}
          width={820}
          accent={ERASED_BRAND.colors.textPrimary}
        />
      </Sequence>

      <Sequence from={366} durationInFrames={170}>
        <TextCard
          text="now"
          align="center"
          left={760}
          top={720}
          width={400}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>
    </AmbientCanvas>
  );
};
