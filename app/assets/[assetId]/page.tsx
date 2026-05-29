import { notFound } from "next/navigation";
import { EP01_ASSET_MANIFEST } from "@/src/ep01-asset-manifest";

const integrityLabels: Record<string, string> = {
  "primary-source": "Primary Source",
  "editorial-reconstruction": "Editorial Reconstruction",
  "contextual-reference": "Contextual Reference",
  branding: "Branding",
};

export default async function AssetDetailPage({
  params,
}: {
  params: Promise<{ assetId: string }>;
}) {
  const { assetId } = await params;
  const asset = EP01_ASSET_MANIFEST.find((a) => a.assetId === assetId);

  if (!asset) {
    notFound();
  }

  // Check if file exists
  let fileExists = false;
  try {
    const fs = await import("fs");
    const path = await import("path");
    fileExists = fs.existsSync(path.join(process.cwd(), asset.localPath));
  } catch {
    // can't check
  }

  return (
    <div className="max-w-[900px] mx-auto px-8 py-16">
      <a
        href="/assets"
        className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.12em] uppercase text-[#5C5C58] hover:text-[#A8A8A0] transition-colors mb-8 inline-block"
      >
        &larr; Asset Manifest
      </a>

      <h1 className="font-[family-name:var(--font-serif)] text-3xl font-normal text-[#F5F5F0] mb-8">
        {asset.assetId}
      </h1>

      {/* Details */}
      <div className="grid gap-6 mb-10">
        <DetailRow label="Local Path" value={asset.localPath} />
        <DetailRow
          label="File Status"
          value={fileExists ? "Present" : "Not Found"}
          accent={fileExists ? "text-green-400" : "text-red-400"}
        />
        <DetailRow
          label="Integrity Type"
          value={integrityLabels[asset.integrityType] ?? asset.integrityType}
        />
        <DetailRow label="Intended Use" value={asset.intendedUse} />
        <DetailRow
          label="Source URL"
          value={asset.sourceUrl ?? "—"}
          href={asset.sourceUrl ?? undefined}
        />
      </div>

      {/* Preview note */}
      <div className="border border-white/[0.06] bg-[#111111] rounded-lg p-6">
        <p className="font-[family-name:var(--font-serif)] text-sm text-[#A8A8A0] leading-relaxed">
          {asset.integrityType === "editorial-reconstruction"
            ? "This is an editorial reconstruction — an original element created by the ERASED production team where the primary historical record is incomplete. All reconstructions are clearly marked on-screen."
            : asset.integrityType === "branding"
              ? "Original ERASED brand element. Not sourced from external archives."
              : asset.sourceUrl
                ? "Sourced from the linked institution. Verify citation details before external use."
                : "Source URL pending. Add to the asset manifest before final render."}
        </p>
      </div>
    </div>
  );
}

function DetailRow({
  label,
  value,
  accent,
  href,
}: {
  label: string;
  value: string;
  accent?: string;
  href?: string;
}) {
  return (
    <div className="border border-white/[0.06] bg-[#111111] rounded p-5">
      <div className="font-[family-name:var(--font-condensed)] text-[11px] tracking-[0.1em] uppercase text-[#5C5C58] mb-2">
        {label}
      </div>
      <div className={`font-[family-name:var(--font-serif)] text-sm ${accent ?? "text-[#F5F5F0]"} break-all`}>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#A8A8A0] hover:text-[#F5F5F0] transition-colors underline underline-offset-4"
          >
            {value}
          </a>
        ) : (
          value
        )}
      </div>
    </div>
  );
}
