import React from "react";
import { Sequence } from "remotion";
import { takeDurationInFrames } from "../episode01-data";
import { AmbientCanvas } from "../elements/AmbientCanvas";
import { ArchivalImage } from "../elements/ArchivalImage";
import { PortraitCard } from "../elements/PortraitCard";
import { TextCard } from "../elements/TextCard";
import { ProofAudio } from "../elements/ProofAudio";
import { ERASED_BRAND } from "../brand";

const takeId = "T14";
export const episode01Take14ProofDuration = takeDurationInFrames(takeId);

export const Episode01Take14Proof: React.FC<{ readonly enableAudio?: boolean }> = ({
  enableAudio = false,
}) => {
  return (
    <AmbientCanvas temperature="neutral">
      {enableAudio ? <ProofAudio takeId={takeId} /> : null}

      <Sequence durationInFrames={140}>
        <PortraitCard
          src="images/Leco-d-italia.jpg"
          name="Antonio Meucci"
          subtitle="money / influence / fluency / institutional protection"
          align="left"
          width={760}
          top={146}
          tone="cold"
        />
      </Sequence>

      <Sequence from={42} durationInFrames={104}>
        <TextCard
          text="history does not always remember first"
          align="right"
          left={944}
          top={754}
          width={820}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={142} durationInFrames={168}>
        <PortraitCard
          src="images/Portrait_of_Alexander_Graham_Bell.jpg"
          name="Alexander Graham Bell"
          subtitle="formalized / financed / defended"
          align="right"
          width={760}
          top={142}
          tone="warm"
        />
      </Sequence>

      <Sequence from={232} durationInFrames={132}>
        <TextCard
          text="it remembers who can formalize and defend"
          align="left"
          left={170}
          top={250}
          width={820}
          accent={ERASED_BRAND.colors.textPrimary}
        />
      </Sequence>

      <Sequence from={336} durationInFrames={164}>
        <ArchivalImage
          src="images/Drawing by Alexander Graham Bell, 1876..jpg"
          label="The accepted inventor in the accepted story"
          align="center"
          width={860}
          top={124}
          temperature="warm"
        />
      </Sequence>

      <Sequence from={418} durationInFrames={138}>
        <TextCard
          text="and make the world accept it"
          align="center"
          left={560}
          top={762}
          width={800}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>
    </AmbientCanvas>
  );
};
