import React from "react";
import { Sequence } from "remotion";
import { takeDurationInFrames } from "../episode01-data";
import { AmbientCanvas } from "../elements/AmbientCanvas";
import { ConstructedDocument } from "../elements/ConstructedDocument";
import { PortraitCard } from "../elements/PortraitCard";
import { SourceDocument } from "../elements/SourceDocument";
import { TextCard } from "../elements/TextCard";
import { ERASED_BRAND } from "../brand";
import { ProofAudio } from "../elements/ProofAudio";

const takeId = "T12";
export const episode01Take12ProofDuration = takeDurationInFrames(takeId);

export const Episode01Take12Proof: React.FC<{ readonly enableAudio?: boolean }> = ({
  enableAudio = false,
}) => {
  return (
    <AmbientCanvas temperature="warm">
      {enableAudio ? <ProofAudio takeId={takeId} /> : null}

      <Sequence durationInFrames={136}>
        <SourceDocument
          src="images/H.Res.269.text2.jpeg"
          title="Congressional Record remarks"
          subtitle="June 2002"
          align="left"
          width={960}
          top={112}
          focusLabel="Congress acknowledged the erasure"
          focusBox={{
            left: "8%",
            top: "18%",
            width: "82%",
            height: "22%",
          }}
        />
      </Sequence>

      <Sequence from={108} durationInFrames={170}>
        <ConstructedDocument
          institution="House of Commons of Canada"
          title={"Motion Affirming Alexander Graham Bell\nParliamentary Response, June 2002"}
          refNumber="Constructed summary of the Canadian parliamentary response"
          lines={[
            { text: "The Canadian Parliament answered with its own motion" },
            { text: "praising Bell and defending his place in the record.", highlight: true },
            { divider: true },
            { text: "The public story did not materially change." },
            { text: "Bell remained the famous name.", highlight: true },
          ]}
          signatureName="Parliamentary Response"
          signatureTitle="Constructed Comparative Record"
          stampText="Countered"
          stampDate="June 2002"
          stampColor="#B88A3B"
          showSeal={false}
          metadata={[
            { label: "U.S. House", value: "Meucci recognized" },
            { label: "Canada", value: "Bell affirmed" },
            { label: "Practice", value: "Nothing changed" },
          ]}
          modeLabel="Editorial Reconstruction"
        />
      </Sequence>

      <Sequence from={254} durationInFrames={160}>
        <PortraitCard
          src="images/Bell telephone set.jpg"
          name="Alexander Graham Bell"
          subtitle="still the famous name"
          align="right"
          width={760}
          top={148}
          tone="warm"
        />
      </Sequence>

      <Sequence from={320} durationInFrames={138}>
        <TextCard
          text="Meucci remained a footnote"
          align="left"
          left={170}
          top={760}
          width={700}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={438} durationInFrames={138}>
        <TextCard
          text="nothing changed in practice"
          align="center"
          left={560}
          top={250}
          width={800}
          accent={ERASED_BRAND.colors.textPrimary}
        />
      </Sequence>
    </AmbientCanvas>
  );
};
