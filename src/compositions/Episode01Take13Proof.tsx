import React from "react";
import { Sequence } from "remotion";
import { takeDurationInFrames } from "../episode01-data";
import { AmbientCanvas } from "../elements/AmbientCanvas";
import { ArchivalImage } from "../elements/ArchivalImage";
import { PortraitCard } from "../elements/PortraitCard";
import { TextCard } from "../elements/TextCard";
import { ProofAudio } from "../elements/ProofAudio";
import { ERASED_BRAND } from "../brand";

const takeId = "T13";
export const episode01Take13ProofDuration = takeDurationInFrames(takeId);

export const Episode01Take13Proof: React.FC<{ readonly enableAudio?: boolean }> = ({
  enableAudio = false,
}) => {
  return (
    <AmbientCanvas temperature="cold">
      {enableAudio ? <ProofAudio takeId={takeId} /> : null}

      <Sequence durationInFrames={154}>
        <ArchivalImage
          src="images/Garibaldi_meucci_house_2008_07_20.jpg"
          label="What if the story turned here instead?"
          align="left"
          width={920}
          top={114}
          temperature="cold"
        />
      </Sequence>

      <Sequence from={34} durationInFrames={102}>
        <TextCard
          text="what if Antonio Meucci had ten dollars?"
          align="right"
          left={920}
          top={760}
          width={840}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={148} durationInFrames={166}>
        <ArchivalImage
          src="images/Official federal record.jpeg"
          label="A different filing history"
          align="right"
          width={760}
          top={148}
          temperature="neutral"
        />
      </Sequence>

      <Sequence from={242} durationInFrames={122}>
        <TextCard
          text="the technology still arrives"
          align="left"
          left={176}
          top={250}
          width={700}
          accent={ERASED_BRAND.colors.textPrimary}
        />
      </Sequence>

      <Sequence from={332} durationInFrames={174}>
        <PortraitCard
          src="images/Leco-d-italia.jpg"
          name="Antonio Meucci"
          subtitle="the credit might have gone elsewhere"
          align="left"
          width={760}
          top={142}
          tone="cold"
        />
      </Sequence>

      <Sequence from={432} durationInFrames={136}>
        <TextCard
          text="the mythology might have gone elsewhere"
          align="center"
          left={510}
          top={760}
          width={920}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>
    </AmbientCanvas>
  );
};
