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

const takeId = "T03";
export const episode01Take03ProofDuration = takeDurationInFrames(takeId);

export const Episode01Take03Proof: React.FC<{ readonly enableAudio?: boolean }> = ({
  enableAudio = false,
}) => {
  return (
    <AmbientCanvas temperature="neutral">
      {enableAudio ? <ProofAudio takeId={takeId} /> : null}

      <Sequence durationInFrames={138}>
        <ArchivalImage
          src="images/Teatro_della_Pergola.jfif"
          label="Florence / Teatro della Pergola"
          align="left"
          width={880}
          top={118}
          temperature="neutral"
        />
      </Sequence>

      <Sequence from={22} durationInFrames={90}>
        <TextCard
          text="Florence, 1808"
          align="left"
          left={160}
          top={770}
          width={560}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={116} durationInFrames={170}>
        <ArchivalImage
          src="images/Teatro_della_Pergola.jfif"
          label="Stage technician / communication systems"
          align="right"
          width={760}
          top={154}
          temperature="warm"
        />
      </Sequence>

      <Sequence from={162} durationInFrames={100}>
        <TextCard
          text="stage technician"
          align="left"
          left={170}
          top={742}
          width={640}
          accent={ERASED_BRAND.colors.textPrimary}
        />
      </Sequence>

      <Sequence from={238} durationInFrames={34}>
        <StampEffect
          text="Cuba, 1835"
          color="#8E5E3B"
          x={270}
          y={-12}
          rotation={-8}
          width={340}
        />
      </Sequence>

      <Sequence from={248} durationInFrames={172}>
        <ArchivalImage
          src="images/1855_Teatro_de_Tacon_y_parte_del_Paseo_de_Isabel_II_Habana_Cuba.jpg"
          label="Havana / technical work at the Teatro Tacon"
          align="center"
          width={860}
          top={118}
          temperature="warm"
        />
      </Sequence>

      <Sequence from={330} durationInFrames={174}>
        <PortraitCard
          src="images/Leco-d-italia.jpg"
          name="Antonio Meucci"
          subtitle="Mechanics / electroplating / whatever needed solving"
          align="left"
          width={760}
          top={150}
          tone="neutral"
        />
      </Sequence>

      <Sequence from={430} durationInFrames={130}>
        <TextCard
          text="whatever needed solving"
          align="right"
          left={1020}
          top={734}
          width={660}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>
    </AmbientCanvas>
  );
};
