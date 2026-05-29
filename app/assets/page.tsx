import { EP01_ASSET_MANIFEST } from "@/src/ep01-asset-manifest";

const integrityColors: Record<string, string> = {
  "primary-source": "border-blue-500/30 text-blue-400/80",
  "editorial-reconstruction": "border-amber-500/30 text-amber-400/80",
  "contextual-reference": "border-white/[0.08] text-[#5C5C58]",
  branding: "border-purple-500/30 text-purple-400/80",
};

const integrityLabels: Record<string, string> = {
  "primary-source": "Primary Source",
  "editorial-reconstruction": "Editorial Reconstruction",
  "contextual-reference": "Contextual Reference",
  branding: "Branding",
};

export default function AssetsPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-8 py-16">
      <div className="mb-12">
        <h1 className="font-[family-name:var(--font-serif)] text-4xl font-normal text-[#F5F5F0] mb-4">
          Source Asset Manifest
        </h1>
        <p className="font-[family-name:var(--font-serif)] text-base text-[#A8A8A0] max-w-[640px]">
          Every image, document, and constructed element used in EP01, with
          provenance and source URLs.
        </p>
      </div>

      {/* Legend */}
      <div className="flex gap-4 mb-8">
        {Object.entries(integrityLabels).map(([key, label]) => (
          <div key={key} className="flex items-center gap-2">
            <span
              className={`font-[family-name:var(--font-condensed)] text-[10px] tracking-[0.08em] uppercase px-2 py-0.5 rounded-full border ${integrityColors[key]}`}
            >
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Asset table */}
      <div className="border border-white/[0.06] rounded-lg overflow-hidden">
        <div className="grid grid-cols-[1fr_auto_1fr] gap-4 px-6 py-3 bg-[#111111] border-b border-white/[0.06] font-[family-name:var(--font-condensed)] text-[11px] tracking-[0.1em] uppercase text-[#5C5C58]">
          <div>Asset</div>
          <div>Integrity</div>
          <div>Source</div>
        </div>
        {EP01_ASSET_MANIFEST.map((asset) => (
          <div
            key={asset.assetId}
            className="grid grid-cols-[1fr_auto_1fr] gap-4 px-6 py-4 border-b border-white/[0.03] hover:bg-white/[0.01] transition-colors items-center"
          >
            <div>
              <div className="font-[family-name:var(--font-condensed)] text-sm text-[#F5F5F0] mb-1">
                {asset.assetId}
              </div>
              <div className="font-[family-name:var(--font-serif)] text-xs text-[#5C5C58]">
                {asset.localPath}
              </div>
              <div className="font-[family-name:var(--font-serif)] text-xs text-[#A8A8A0] mt-1 italic">
                {asset.intendedUse}
              </div>
            </div>
            <span
              className={`font-[family-name:var(--font-condensed)] text-[10px] tracking-[0.08em] uppercase px-2 py-0.5 rounded-full border ${
                integrityColors[asset.integrityType]
              }`}
            >
              {integrityLabels[asset.integrityType]}
            </span>
            <div>
              {asset.sourceUrl ? (
                <a
                  href={asset.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-[family-name:var(--font-condensed)] text-xs text-[#A8A8A0] hover:text-[#F5F5F0] transition-colors break-all"
                >
                  {asset.sourceUrl.length > 80
                    ? asset.sourceUrl.slice(0, 80) + "…"
                    : asset.sourceUrl}
                </a>
              ) : (
                <span className="font-[family-name:var(--font-condensed)] text-xs text-[#5C5C58] italic">
                  {asset.integrityType === "editorial-reconstruction" ||
                  asset.integrityType === "branding"
                    ? "Original production element"
                    : "—"}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
