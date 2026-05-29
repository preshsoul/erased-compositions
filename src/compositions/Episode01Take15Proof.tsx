import React from "react";
import { Sequence } from "remotion";
import { takeDurationInFrames } from "../episode01-data";
import { AmbientCanvas } from "../elements/AmbientCanvas";
import { ArchivalImage } from "../elements/ArchivalImage";
import { PortraitCard } from "../elements/PortraitCard";
import { TextCard } from "../elements/TextCard";
import { ProofAudio } from "../elements/ProofAudio";
import { ERASED_BRAND } from "../brand";

const takeId = "T15";
export const episode01Take15ProofDuration = takeDurationInFrames(takeId);

export const Episode01Take15Proof: React.FC<{ readonly enableAudio?: boolean }> = ({
  enableAudio = false,
}) => {
  return (
    <AmbientCanvas temperature="cold">
      {enableAudio ? <ProofAudio takeId={takeId} /> : null}

      <Sequence durationInFrames={154}>
        <PortraitCard
          src="images/Meucci.jfif"
          name="Antonio Meucci"
          subtitle="years of work / a claim filed / a fight to be heard"
          align="left"
          width={760}
          top={146}
          tone="cold"
        />
      </Sequence>

      <Sequence from={38} durationInFrames={102}>
        <TextCard
          text="that is how erasure works"
          align="right"
          left={1030}
          top={760}
          width={640}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={146} durationInFrames={172}>
        <ArchivalImage
          src="images/Garibaldi_Memorial,_Tompkins_Avenue,_corner_Chestnut,_Staten_Island_(NYPL_b13668355-482657).jpg"
          label="The edge of the story"
          align="right"
          width={760}
          top={154}
          temperature="cold"
        />
      </Sequence>

      <Sequence from={248} durationInFrames={122}>
        <TextCard
          text="through paperwork"
          align="left"
          left={176}
          top={252}
          width={420}
          accent={ERASED_BRAND.colors.textPrimary}
        />
      </Sequence>

      <Sequence from={320} durationInFrames={122}>
        <TextCard
          text="through cost"
          align="left"
          left={176}
          top={438}
          width={360}
          accent={ERASED_BRAND.colors.textSecondary}
        />
      </Sequence>

      <Sequence from={390} durationInFrames={150}>
        <ArchivalImage
          src="images/H.Res.269 text.jpeg"
          label="Belated recognition"
          align="center"
          width={760}
          top={136}
          temperature="warm"
        />
      </Sequence>

      <Sequence from={470} durationInFrames={128}>
        <TextCard
          text="through a system that rewards the funded side"
          align="center"
          left={520}
          top={764}
          width={900}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>
    </AmbientCanvas>
  );
};
