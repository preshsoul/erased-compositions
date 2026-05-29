import React from "react";
import { Sequence } from "remotion";
import { takeDurationInFrames } from "../episode01-data";
import { AmbientCanvas } from "../elements/AmbientCanvas";
import { ArchivalImage } from "../elements/ArchivalImage";
import { PortraitCard } from "../elements/PortraitCard";
import { StampEffect } from "../elements/StampEffect";
import { TextCard } from "../elements/TextCard";
import { ERASED_BRAND } from "../brand";
import { ProofAudio } from "../elements/ProofAudio";

const takeId = "T05";
export const episode01Take05ProofDuration = takeDurationInFrames(takeId);

export const Episode01Take05Proof: React.FC<{ readonly enableAudio?: boolean }> = ({
  enableAudio = false,
}) => {
  return (
    <AmbientCanvas temperature="cold">
      {enableAudio ? <ProofAudio takeId={takeId} /> : null}

      <Sequence durationInFrames={142}>
        <ArchivalImage
          src="images/Garibaldi_meucci_house_2008_07_20.jpg"
          label="Staten Island / Garibaldi-Meucci House"
          align="left"
          width={900}
          top={116}
          temperature="cold"
        />
      </Sequence>

      <Sequence from={26} durationInFrames={96}>
        <TextCard
          text="Staten Island, 1850"
          align="left"
          left={158}
          top={768}
          width={620}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={126} durationInFrames={180}>
        <PortraitCard
          src="images/Meucci 1858 Anti-Sidetone circuit.jpeg"
          name="Antonio Meucci"
          subtitle="Factory owner / inventor / teletrofono builder"
          align="right"
          width={760}
          top={140}
          tone="cold"
        />
      </Sequence>

      <Sequence from={210} durationInFrames={34}>
        <StampEffect
          text="Teletrofono"
          color={ERASED_BRAND.colors.accent}
          x={-250}
          y={-6}
          rotation={-9}
          width={360}
        />
      </Sequence>

      <Sequence from={258} durationInFrames={116}>
        <TextCard
          text="thirty versions"
          align="left"
          left={174}
          top={742}
          width={520}
          accent={ERASED_BRAND.colors.textPrimary}
        />
      </Sequence>

      <Sequence from={312} durationInFrames={170}>
        <ArchivalImage
          src="images/Garibaldi_Memorial,_Tompkins_Avenue,_corner_Chestnut,_Staten_Island_(NYPL_b13668355-482657).jpg"
          label="The house became the proof site in every retelling"
          align="left"
          width={760}
          top={180}
          temperature="cold"
        />
      </Sequence>

      <Sequence from={404} durationInFrames={124}>
        <TextCard
          text="basement to bedroom"
          align="right"
          left={988}
          top={264}
          width={620}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={488} durationInFrames={128}>
        <TextCard
          text="so Ester could call for help"
          align="right"
          left={960}
          top={764}
          width={660}
          accent={ERASED_BRAND.colors.textSecondary}
        />
      </Sequence>
    </AmbientCanvas>
  );
};
