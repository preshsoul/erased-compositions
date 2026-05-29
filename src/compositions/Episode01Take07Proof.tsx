import React from "react";
import { Sequence } from "remotion";
import { takeDurationInFrames } from "../episode01-data";
import { AmbientCanvas } from "../elements/AmbientCanvas";
import { ArchivalImage } from "../elements/ArchivalImage";
import { SourceDocument } from "../elements/SourceDocument";
import { StampEffect } from "../elements/StampEffect";
import { TextCard } from "../elements/TextCard";
import { ERASED_BRAND } from "../brand";
import { ProofAudio } from "../elements/ProofAudio";

const takeId = "T07";
export const episode01Take07ProofDuration = takeDurationInFrames(takeId);

export const Episode01Take07Proof: React.FC<{ readonly enableAudio?: boolean }> = ({
  enableAudio = false,
}) => {
  return (
    <AmbientCanvas temperature="neutral">
      {enableAudio ? <ProofAudio takeId={takeId} /> : null}

      <Sequence durationInFrames={142}>
        <SourceDocument
          src="images/Official federal record.jpeg"
          title="Patent caveat"
          subtitle="December 1871"
          align="left"
          width={940}
          top={112}
          focusLabel="Notice of intent"
          focusBox={{
            left: "43%",
            top: "57%",
            width: "22%",
            height: "9%",
          }}
        />
      </Sequence>

      <Sequence from={22} durationInFrames={34}>
        <StampEffect
          text="Caveat"
          color="#8E5E3B"
          x={-280}
          y={-10}
          rotation={-10}
          width={280}
        />
      </Sequence>

      <Sequence from={98} durationInFrames={98}>
        <TextCard
          text="not a full patent"
          align="right"
          left={1100}
          top={756}
          width={500}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={154} durationInFrames={154}>
        <ArchivalImage
          src="images/Western Unon office 1975.jpg"
          label="Western Union / seeking a demonstration"
          align="right"
          width={760}
          top={148}
          temperature="neutral"
        />
      </Sequence>

      <Sequence from={240} durationInFrames={110}>
        <TextCard
          text="he waited"
          align="left"
          left={176}
          top={748}
          width={360}
          accent={ERASED_BRAND.colors.textPrimary}
        />
      </Sequence>

      <Sequence from={296} durationInFrames={170}>
        <ArchivalImage
          src="images/Western Union operating room, 1875.png"
          label="Western Union operating room / 1875"
          align="left"
          width={840}
          top={138}
          temperature="cold"
        />
      </Sequence>

      <Sequence from={390} durationInFrames={34}>
        <StampEffect
          text="Lost"
          color={ERASED_BRAND.colors.accent}
          x={260}
          y={-6}
          rotation={-7}
          width={240}
        />
      </Sequence>

      <Sequence from={440} durationInFrames={140}>
        <TextCard
          text="materials gone"
          align="right"
          left={1120}
          top={260}
          width={430}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>
    </AmbientCanvas>
  );
};
