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

const takeId = "T06";
export const episode01Take06ProofDuration = takeDurationInFrames(takeId);

export const Episode01Take06Proof: React.FC<{ readonly enableAudio?: boolean }> = ({
  enableAudio = false,
}) => {
  return (
    <AmbientCanvas temperature="cold">
      {enableAudio ? <ProofAudio takeId={takeId} /> : null}

      <Sequence durationInFrames={136}>
        <ArchivalImage
          src="images/The_Staten_Island_ferry-boat_disaster,_the_'Westfield'_immediately_after_the_explosion_(NYPL_801614).jpg"
          label="Westfield explosion / 1871"
          align="left"
          width={920}
          top={116}
          temperature="cold"
        />
      </Sequence>

      <Sequence from={20} durationInFrames={92}>
        <TextCard
          text="what he did not have was money"
          align="right"
          left={980}
          top={762}
          width={760}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={128} durationInFrames={164}>
        <ArchivalImage
          src="images/Staten_Island_Ferry-Boat_Disaster_--_Recovery_of_Dead_Bodies.jpg"
          label="Aftermath / recovery scene"
          align="right"
          width={800}
          top={150}
          temperature="cold"
        />
      </Sequence>

      <Sequence from={188} durationInFrames={34}>
        <StampEffect
          text="Injured"
          color="#7B8FA3"
          x={280}
          y={-16}
          rotation={-8}
          width={280}
        />
      </Sequence>

      <Sequence from={246} durationInFrames={160}>
        <PortraitCard
          src="images/Meucci.jfif"
          name="Antonio Meucci"
          subtitle="Limited English / failing business / physical recovery"
          align="left"
          width={760}
          top={148}
          tone="cold"
        />
      </Sequence>

      <Sequence from={324} durationInFrames={112}>
        <TextCard
          text="some equipment sold for six dollars"
          align="left"
          left={168}
          top={754}
          width={860}
          accent={ERASED_BRAND.colors.textPrimary}
        />
      </Sequence>

      <Sequence from={430} durationInFrames={34}>
        <StampEffect
          text="$6"
          color={ERASED_BRAND.colors.accent}
          x={290}
          y={42}
          rotation={-6}
          width={180}
        />
      </Sequence>

      <Sequence from={448} durationInFrames={132}>
        <TextCard
          text="evidence gone before the fight began"
          align="right"
          left={960}
          top={270}
          width={700}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>
    </AmbientCanvas>
  );
};
