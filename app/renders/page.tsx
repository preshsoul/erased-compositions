import fs from "fs";
import path from "path";

interface RenderRecord {
  timestamp: string;
  composition: string;
  outputFile: string;
  status: "complete" | "failed";
  durationSeconds?: number;
  sizeMB?: number;
  resolution?: string;
  videoCodec?: string;
  audioCodec?: string;
}

function getRenderHistory(): RenderRecord[] {
  try {
    const qcPath = path.join(process.cwd(), "build", "ep01-qc.json");
    if (!fs.existsSync(qcPath)) return [];

    const raw = fs.readFileSync(qcPath, "utf-8");
    const qc = JSON.parse(raw);
    return [
      {
        timestamp: qc.timestamp ?? "—",
        composition: "Episode01WithAudio",
        outputFile: qc.outputFile ?? "build/ep01-final.mp4",
        status: "complete",
        durationSeconds: qc.duration,
        sizeMB: qc.outputSizeMB,
        resolution: qc.videoResolution,
        videoCodec: qc.videoCodec,
        audioCodec: qc.audioCodec,
      },
    ];
  } catch {
    return [];
  }
}

export default function RendersPage() {
  const history = getRenderHistory();

  return (
    <div className="max-w-[1100px] mx-auto px-8 py-16">
      <div className="mb-12">
        <h1 className="font-[family-name:var(--font-serif)] text-4xl font-normal text-[#F5F5F0] mb-4">
          Render History
        </h1>
        <p className="font-[family-name:var(--font-serif)] text-base text-[#A8A8A0] max-w-[640px]">
          Output history and QC reports for EP01 renders. Each render produces
          a QC JSON report in <code>build/ep01-qc.json</code>.
        </p>
      </div>

      {history.length === 0 ? (
        <div className="border border-white/[0.06] bg-[#111111] rounded-lg p-16 text-center">
          <div className="font-[family-name:var(--font-serif)] text-lg text-[#5C5C58] mb-4">
            No renders yet
          </div>
          <p className="font-[family-name:var(--font-serif)] text-sm text-[#5C5C58] max-w-[480px] mx-auto leading-relaxed mb-6">
            After your narration files are in place, generate the first render:
          </p>
          <code className="font-[family-name:var(--font-condensed)] text-sm text-[#F5F5F0] bg-white/[0.06] px-4 py-2 rounded">
            powershell -ExecutionPolicy Bypass -File scripts/render-ep01.ps1
          </code>
        </div>
      ) : (
        <div className="grid gap-6">
          {history.map((render, i) => (
            <div
              key={i}
              className="border border-white/[0.06] bg-[#111111] rounded-lg overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
                <div className="flex items-center gap-4">
                  <span
                    className={`font-[family-name:var(--font-condensed)] text-[10px] tracking-[0.1em] uppercase px-2 py-0.5 rounded-full border ${
                      render.status === "complete"
                        ? "border-green-500/30 text-green-500/80"
                        : "border-red-500/30 text-red-500/80"
                    }`}
                  >
                    {render.status}
                  </span>
                  <span className="font-[family-name:var(--font-condensed)] text-sm text-[#F5F5F0]">
                    {render.composition}
                  </span>
                </div>
                <span className="font-[family-name:var(--font-condensed)] text-xs text-[#5C5C58]">
                  {render.timestamp}
                </span>
              </div>

              {/* Details */}
              <div className="grid grid-cols-5 gap-4 px-6 py-4">
                {[
                  { label: "Duration", value: `${render.durationSeconds?.toFixed(1)}s` },
                  { label: "Size", value: `${render.sizeMB?.toFixed(1)} MB` },
                  { label: "Resolution", value: render.resolution },
                  { label: "Video", value: render.videoCodec },
                  { label: "Audio", value: render.audioCodec },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="font-[family-name:var(--font-condensed)] text-[10px] tracking-[0.08em] text-[#5C5C58] mb-1">
                      {stat.label}
                    </div>
                    <div className="font-[family-name:var(--font-condensed)] text-xs text-[#F5F5F0]">
                      {stat.value ?? "—"}
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-6 py-3 bg-white/[0.01] border-t border-white/[0.04]">
                <span className="font-[family-name:var(--font-condensed)] text-[11px] text-[#5C5C58]">
                  Output:{" "}
                  <code className="text-[#A8A8A0]">{render.outputFile}</code>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
