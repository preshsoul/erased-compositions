import React from "react";
import { Sequence } from "remotion";
import { takeDurationInFrames } from "../episode01-data";
import { AmbientCanvas } from "../elements/AmbientCanvas";
import { ArchivalImage } from "../elements/ArchivalImage";
import { PortraitCard } from "../elements/PortraitCard";
import { TextCard } from "../elements/TextCard";
import { ERASED_BRAND } from "../brand";
import { ProofAudio } from "../elements/ProofAudio";

const takeId = "T09";
export const episode01Take09ProofDuration = takeDurationInFrames(takeId);

export const Episode01Take09Proof: React.FC<{ readonly enableAudio?: boolean }> = ({
  enableAudio = false,
}) => {
  return (
    <AmbientCanvas temperature="neutral">
      {enableAudio ? <ProofAudio takeId={takeId} /> : null}

      <Sequence durationInFrames={144}>
        <ArchivalImage
          src="images/United States vs American Bell.jpeg"
          label="United States vs. American Bell Telephone"
          align="left"
          width={900}
          top={116}
          temperature="neutral"
        />
      </Sequence>

      <Sequence from={26} durationInFrames={96}>
        <TextCard
          text="Meucci did not stay silent"
          align="right"
          left={980}
          top={762}
          width={760}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={138} durationInFrames={176}>
        <ArchivalImage
          src="images/Old_Supreme_Court_Chamber_(LOC).jpg"
          label="Old Supreme Court Chamber"
          align="right"
          width={780}
          top={154}
          temperature="cold"
        />
      </Sequence>

      <Sequence from={222} durationInFrames={124}>
        <TextCard
          text="affidavits and protest"
          align="left"
          left={168}
          top={748}
          width={620}
          accent={ERASED_BRAND.colors.textPrimary}
        />
      </Sequence>

      <Sequence from={302} durationInFrames={168}>
        <PortraitCard
          src="images/Replica Bell Iron box experimental telephone.jpg"
          name="Alexander Graham Bell"
          subtitle="Bell's patent empire / litigation intensified"
          align="left"
          width={760}
          top={144}
          tone="warm"
        />
      </Sequence>

      <Sequence from={394} durationInFrames={118}>
        <TextCard
          text="fraud and misrepresentation"
          align="right"
          left={980}
          top={244}
          width={760}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={476} durationInFrames={130}>
        <TextCard
          text="the telephone story was contested"
          align="center"
          left={500}
          top={760}
          width={920}
          accent={ERASED_BRAND.colors.textSecondary}
        />
      </Sequence>
    </AmbientCanvas>
  );
};
