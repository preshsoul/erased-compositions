import React from "react";
import { Sequence } from "remotion";
import { takeDurationInFrames } from "../episode01-data";
import { AmbientCanvas } from "../elements/AmbientCanvas";
import { PortraitCard } from "../elements/PortraitCard";
import { SourceDocument } from "../elements/SourceDocument";
import { StampEffect } from "../elements/StampEffect";
import { TextCard } from "../elements/TextCard";
import { ERASED_BRAND } from "../brand";
import { ProofAudio } from "../elements/ProofAudio";

const takeId = "T08";
export const episode01Take08ProofDuration = takeDurationInFrames(takeId);

export const Episode01Take08Proof: React.FC<{ readonly enableAudio?: boolean }> = ({
  enableAudio = false,
}) => {
  return (
    <AmbientCanvas temperature="warm">
      {enableAudio ? <ProofAudio takeId={takeId} /> : null}

      <Sequence durationInFrames={146}>
        <SourceDocument
          src="images/USPTO_Telephone_Patent_No._174465.jpg"
          title="Bell patent no. 174,465"
          subtitle="March 7, 1876"
          align="right"
          width={920}
          top={114}
          focusLabel="Patent issued"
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
          text="Issued"
          color="#6C8E3A"
          x={300}
          y={-18}
          rotation={-8}
          width={280}
        />
      </Sequence>

      <Sequence from={96} durationInFrames={96}>
        <TextCard
          text="the caveat expired"
          align="left"
          left={174}
          top={760}
          width={620}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={156} durationInFrames={170}>
        <PortraitCard
          src="images/Drawing by Alexander Graham Bell, 1876..jpg"
          name="Alexander Graham Bell"
          subtitle="Patent holder / the system closed at the wrong moment"
          align="left"
          width={780}
          top={144}
          tone="warm"
        />
      </Sequence>

      <Sequence from={262} durationInFrames={118}>
        <TextCard
          text="that does not prove theft"
          align="right"
          left={980}
          top={250}
          width={700}
          accent={ERASED_BRAND.colors.textSecondary}
        />
      </Sequence>

      <Sequence from={350} durationInFrames={134}>
        <TextCard
          text="but it explains the suspicion"
          align="right"
          left={960}
          top={762}
          width={760}
          accent={ERASED_BRAND.colors.textPrimary}
        />
      </Sequence>

      <Sequence from={452} durationInFrames={126}>
        <TextCard
          text="exactly the wrong moment"
          align="center"
          left={540}
          top={452}
          width={840}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>
    </AmbientCanvas>
  );
};
