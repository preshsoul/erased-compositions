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

const takeId = "T04";
export const episode01Take04ProofDuration = takeDurationInFrames(takeId);

export const Episode01Take04Proof: React.FC<{ readonly enableAudio?: boolean }> = ({
  enableAudio = false,
}) => {
  return (
    <AmbientCanvas temperature="warm">
      {enableAudio ? <ProofAudio takeId={takeId} /> : null}

      <Sequence durationInFrames={150}>
        <PortraitCard
          src="images/Meucci.jfif"
          name="Antonio Meucci"
          subtitle="Experimenting at the edge of medicine and electricity"
          align="left"
          width={760}
          top={146}
          tone="warm"
        />
      </Sequence>

      <Sequence from={44} durationInFrames={88}>
        <TextCard
          text="electromedicine"
          align="right"
          left={1100}
          top={202}
          width={520}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={136} durationInFrames={168}>
        <ArchivalImage
          src="images/Meucci 1858 Anti-Sidetone circuit.jpeg"
          label="Later retellings trace the idea to Cuba"
          align="right"
          width={820}
          top={144}
          temperature="warm"
        />
      </Sequence>

      <Sequence from={188} durationInFrames={34}>
        <StampEffect
          text="Retold Later"
          color="#B88A3B"
          x={272}
          y={-4}
          rotation={-7}
          width={380}
        />
      </Sequence>

      <Sequence from={238} durationInFrames={114}>
        <TextCard
          text="a voice through a wire"
          align="left"
          left={156}
          top={764}
          width={720}
          accent={ERASED_BRAND.colors.textPrimary}
        />
      </Sequence>

      <Sequence from={332} durationInFrames={120}>
        <TextCard
          text="whether exact or not"
          align="right"
          left={1040}
          top={418}
          width={560}
          accent={ERASED_BRAND.colors.textSecondary}
        />
      </Sequence>

      <Sequence from={418} durationInFrames={170}>
        <ArchivalImage
          src="images/Leco-d-italia.jpg"
          label="The idea stayed with him"
          align="center"
          width={760}
          top={138}
          temperature="neutral"
        />
      </Sequence>

      <Sequence from={482} durationInFrames={118}>
        <TextCard
          text="he spent years making it work"
          align="center"
          left={540}
          top={770}
          width={840}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>
    </AmbientCanvas>
  );
};
