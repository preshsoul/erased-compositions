import React from "react";
import { Sequence } from "remotion";
import { takeDurationInFrames } from "../episode01-data";
import { AmbientCanvas } from "../elements/AmbientCanvas";
import { SourceDocument } from "../elements/SourceDocument";
import { StampEffect } from "../elements/StampEffect";
import { QuoteCard } from "../elements/QuoteCard";
import { TextCard } from "../elements/TextCard";
import { ERASED_BRAND } from "../brand";
import { ProofAudio } from "../elements/ProofAudio";

const takeId = "T11";
export const episode01Take11ProofDuration = takeDurationInFrames(takeId);

export const Episode01Take11Proof: React.FC<{ readonly enableAudio?: boolean }> = ({
  enableAudio = false,
}) => {
  return (
    <AmbientCanvas temperature="warm">
      {enableAudio ? <ProofAudio takeId={takeId} /> : null}

      <Sequence durationInFrames={120}>
        <SourceDocument
          src="images/H.Res.269 text.jpeg"
          title="House Resolution 269"
          subtitle="June 11, 2002"
          align="left"
          width={980}
          top={108}
          focusLabel="Congressional recognition"
          focusBox={{
            left: "10%",
            top: "26%",
            width: "79%",
            height: "18%",
          }}
        />
      </Sequence>

      <Sequence from={18} durationInFrames={88}>
        <div
          style={{
            position: "absolute",
            right: 110,
            top: 92,
            backgroundColor: "rgba(10,10,10,0.6)",
            border: `1px solid rgba(255,255,255,0.08)`,
            borderRadius: 999,
            padding: "12px 18px",
            fontFamily: ERASED_BRAND.fonts.condensed,
            fontSize: 17,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: ERASED_BRAND.colors.accent,
          }}
        >
          June 11, 2002
        </div>
      </Sequence>

      <Sequence from={98} durationInFrames={170}>
        <QuoteCard
          quote="If Meucci had been able to pay the $10 fee to maintain the caveat after 1874, no patent could have been issued to Bell."
          attribution="— U.S. House Resolution 269, 2002"
          accentWords={["$10", "Bell"]}
          secondaryWords={["caveat", "patent"]}
        />
      </Sequence>

      <Sequence from={40} durationInFrames={34}>
        <StampEffect
          text="Recognized"
          color="#B88A3B"
          x={250}
          y={40}
          rotation={-7}
          width={380}
        />
      </Sequence>

      <Sequence from={250} durationInFrames={110}>
        <TextCard
          text="poverty changed the record"
          align="center"
          left={570}
          top={760}
          width={780}
          accent={ERASED_BRAND.colors.textPrimary}
        />
      </Sequence>
    </AmbientCanvas>
  );
};
