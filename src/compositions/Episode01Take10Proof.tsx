import React from "react";
import { Sequence } from "remotion";
import { takeDurationInFrames } from "../episode01-data";
import { AmbientCanvas } from "../elements/AmbientCanvas";
import { ArchivalImage } from "../elements/ArchivalImage";
import { ConstructedDocument } from "../elements/ConstructedDocument";
import { PortraitCard } from "../elements/PortraitCard";
import { TextCard } from "../elements/TextCard";
import { ERASED_BRAND } from "../brand";
import { ProofAudio } from "../elements/ProofAudio";

const takeId = "T10";
export const episode01Take10ProofDuration = takeDurationInFrames(takeId);

export const Episode01Take10Proof: React.FC<{ readonly enableAudio?: boolean }> = ({
  enableAudio = false,
}) => {
  return (
    <AmbientCanvas temperature="cold">
      {enableAudio ? <ProofAudio takeId={takeId} /> : null}

      <Sequence durationInFrames={174}>
        <ConstructedDocument
          institution="United States Department of Justice"
          title={"Summary of Pending Bell Litigation\nPriority and Fraud Allegations"}
          refNumber="Washington · Mid-1880s · Constructed from the historical record"
          lines={[
            { text: "The claimant Antonio Meucci lacks complete equipment," },
            { text: "contemporaneous technical records, and recovered materials.", highlight: true },
            { divider: true },
            { text: "The dispute turns on missing evidence, old affidavits," },
            { text: "and testimony carried by memory years after the fact.", highlight: true },
            { divider: true },
            { text: "Proceedings continue without final personal vindication." },
          ]}
          signatureName="Case Abstract"
          signatureTitle="Constructed Timeline Summary"
          stampText="Contested"
          stampDate="1885-1889"
          stampColor={ERASED_BRAND.colors.accent}
          showSeal={false}
          metadata={[
            { label: "Records", value: "Incomplete" },
            { label: "Evidence", value: "Missing" },
            { label: "Outcome", value: "Unresolved" },
          ]}
          modeLabel="Editorial Reconstruction"
        />
      </Sequence>

      <Sequence from={126} durationInFrames={164}>
        <ArchivalImage
          src="images/Supreme_Court_of_the_United_States_-_Waite_Court_-_c.1882_-_(1882-1887).jpg"
          label="Waite Court / the legal system above him"
          align="right"
          width={760}
          top={150}
          temperature="cold"
        />
      </Sequence>

      <Sequence from={282} durationInFrames={162}>
        <PortraitCard
          src="images/Leco-d-italia.jpg"
          name="Antonio Meucci"
          subtitle="Limited English / gone equipment / no final vindication"
          align="left"
          width={760}
          top={146}
          tone="cold"
        />
      </Sequence>

      <Sequence from={374} durationInFrames={118}>
        <TextCard
          text="he died before the story closed"
          align="right"
          left={954}
          top={756}
          width={760}
          accent={ERASED_BRAND.colors.accent}
        />
      </Sequence>

      <Sequence from={470} durationInFrames={138}>
        <TextCard
          text="Bell's place in history held"
          align="center"
          left={540}
          top={250}
          width={840}
          accent={ERASED_BRAND.colors.textPrimary}
        />
      </Sequence>
    </AmbientCanvas>
  );
};
