import React from "react";
import { AbsoluteFill } from "remotion";
import { ERASED_BRAND } from "../brand";

type SeriesEndCardProps = {
  readonly title?: string;
  readonly subtitle: string;
  readonly cta: string;
};

export const SeriesEndCard: React.FC<SeriesEndCardProps> = ({
  title = "ERASED",
  subtitle,
  cta,
}) => {
  return (
    <AbsoluteFill
      style={{
        justifyContent: "space-between",
        padding: "88px 104px 92px",
        background:
          "linear-gradient(180deg, rgba(8,8,8,0.34) 0%, rgba(8,8,8,0.56) 58%, rgba(8,8,8,0.82) 100%)",
      }}
    >
      <div
        style={{
          fontFamily: ERASED_BRAND.fonts.condensed,
          fontSize: 18,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: ERASED_BRAND.colors.accent,
        }}
      >
        Investigative History Series
      </div>

      <div style={{ maxWidth: 980 }}>
        <div
          style={{
            fontFamily: ERASED_BRAND.fonts.condensed,
            fontSize: 132,
            lineHeight: 0.92,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: ERASED_BRAND.colors.textPrimary,
            marginBottom: 28,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: ERASED_BRAND.fonts.serif,
            fontSize: 34,
            lineHeight: 1.4,
            color: ERASED_BRAND.colors.textSecondary,
            maxWidth: 900,
            textWrap: "balance",
          }}
        >
          {subtitle}
        </div>
      </div>

      <div
        style={{
          alignSelf: "flex-start",
          padding: "16px 22px",
          borderRadius: 999,
          border: `1px solid rgba(255,255,255,0.14)`,
          backgroundColor: "rgba(12,12,12,0.44)",
          fontFamily: ERASED_BRAND.fonts.condensed,
          fontSize: 18,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: ERASED_BRAND.colors.textPrimary,
        }}
      >
        {cta}
      </div>
    </AbsoluteFill>
  );
};
