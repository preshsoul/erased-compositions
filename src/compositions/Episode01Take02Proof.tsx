import React from "react";
import { Sequence } from "remotion";
import { takeDurationInFrames } from "../episode01-data";
import { AmbientCanvas } from "../elements/AmbientCanvas";
import { ArchivalImage } from "../elements/ArchivalImage";
import { PortraitCard } from "../elements/PortraitCard";
import { SourceDocument } from "../elements/SourceDocument";
import { StampEffect } from "../elements/StampEffect";
import { TextCard } from "../elements/TextCard";
import { ERASED_BRAND } from "../brand";
import { ProofAudio } from "../elements/ProofAudio";

const takeId = "T02";
export const episode01Take02ProofDuration = takeDurationInFrames(takeId);

export const Episode01Take02Proof: React.FC<{ readonly enableAudio?: boolean }> = ({
  enableAudio = false,
}) => {
  return (
    <AmbientCanvas temperature="cold">
      {enableAudio ? <ProofAudio takeId={takeId} /> : null}

      <Sequence durationInFrames={118}>
        <SourceDocument
          src="images/Bell telephone set.jpg"
          title="Bell becomes the public face"
          subtitle="After the caveat expired"
          align="right"
          width={880}
          top={116}
          focusLabel="Patent secured"
          focusBox={{
            left: "42%",
            top: "57%",
            width: "23%",
            height: "9%",
          }}
        />
      </Sequence>

      <Sequence from={18} durationInFrames={34}>
        <StampEffect
          text="Granted"
          color="#6C8E3A"
          x={305}
          y={-18}
          rotation={-7}
          width={330}
        />
      </Sequence>

      <Sequence from={92} durationInFrames={92}>
        <TextCard
          text="the caveat expired"
          align="left"
          left={180}
          top={760}
          width={660}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={150} durationInFrames={170}>
        <PortraitCard
          src="images/Portrait_of_Alexander_Graham_Bell.jpg"
          name="Alexander Graham Bell"
          subtitle="Patent holder / public fame"
          align="right"
          width={760}
          top={150}
          tone="warm"
        />
      </Sequence>

      <Sequence from={248} durationInFrames={170}>
        <ArchivalImage
          src="images/Garibaldi_meucci_house_2008_07_20.jpg"
          label="Staten Island / the same house"
          align="left"
          width={650}
          top={198}
          temperature="cold"
        />
      </Sequence>

      <Sequence from={272} durationInFrames={150}>
        <PortraitCard
          src="images/Meucci.jfif"
          name="Antonio Meucci"
          subtitle="Died poor / 1889"
          align="left"
          width={700}
          top={126}
          tone="cold"
        />
      </Sequence>

      <Sequence from={352} durationInFrames={104}>
        <TextCard
          text="ten dollars"
          align="right"
          left={1160}
          top={220}
          width={420}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={404} durationInFrames={132}>
        <TextCard
          text="language barrier"
          align="right"
          left={1000}
          top={430}
          width={520}
          accent={ERASED_BRAND.colors.textPrimary}
        />
      </Sequence>

      <Sequence from={456} durationInFrames={116}>
        <TextCard
          text="lost evidence"
          align="right"
          left={1160}
          top={760}
          width={420}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>
    </AmbientCanvas>
  );
};
