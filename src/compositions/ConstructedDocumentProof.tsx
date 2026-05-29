import React from "react";
import { ConstructedDocument } from "../elements/ConstructedDocument";

export const constructedDocumentProofDuration = 276;

export const ConstructedDocumentProof: React.FC = () => {
  return (
    <ConstructedDocument
      institution="United States Patent Office"
      title={"Notice of Caveat Expiration\nRe: Caveat No. 3335"}
      refNumber="Notice Date: December 28, 1874 · Status: Lapsed"
      lines={[
        { text: "Whereas the patent caveat filed by Antonio Meucci" },
        { text: "on December 28, 1871, has not been renewed" },
        { text: "within the prescribed period.", highlight: true },
        { divider: true },
        { text: "Whereas the required fee of ten dollars has" },
        { text: "not been received by this office,", highlight: true },
        { divider: true },
        { text: "It is hereby ordered that Caveat No. 3335 is" },
        { text: "declared null and void.", highlight: true },
      ]}
      signatureName="M. D. Leggett"
      signatureTitle="Commissioner of Patents"
      stampText="Lapsed"
      stampDate="Dec 1874"
      stampColor="#9B2C2C"
      showSeal={false}
      metadata={[
        { label: "Unpaid Fee", value: "$10.00" },
        { label: "Status", value: "Void" },
        { label: "Protection", value: "None" },
      ]}
      modeLabel="Editorial Reconstruction"
    />
  );
};
