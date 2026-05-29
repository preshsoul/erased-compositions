import { notFound } from "next/navigation";
import { EP01_TAKES, EP01_SHOT_PLAN, takeDurationInFrames } from "@/src/episode01-data";

const FPS = 25;

export default async function TakePage({
  params,
}: {
  params: Promise<{ takeId: string }>;
}) {
  const { takeId } = await params;

  if (!(takeId in EP01_TAKES)) {
    notFound();
  }

  const typedTakeId = takeId as keyof typeof EP01_TAKES;
  const text = EP01_TAKES[typedTakeId];
  const shot = EP01_SHOT_PLAN.find((s) => s.takeId === takeId);
  const duration = takeDurationInFrames(typedTakeId);
  const wordCount = text.trim().split(/\s+/).length;

  // Try to load transcript data if available
  let transcriptData: {
    durationSeconds: number;
    wordCount: number;
    segmentCount: number;
  } | null = null;

  try {
    // Dynamic import only works server-side
    const fs = await import("fs");
    const path = await import("path");
    const transcriptPath = path.join(
      process.cwd(),
      "public",
      "ep01",
      "transcripts",
      `${takeId}.json`,
    );
    if (fs.existsSync(transcriptPath)) {
      const raw = fs.readFileSync(transcriptPath, "utf-8");
      const data = JSON.parse(raw);
      transcriptData = {
        durationSeconds: data.durationSeconds,
        wordCount: data.words?.length ?? 0,
        segmentCount: data.segments?.length ?? 0,
      };
    }
  } catch {
    // Transcript not available yet
  }

  const audioPath = `public/ep01/audio/${takeId}.mp3`;
  let audioExists = false;
  try {
    const fs = await import("fs");
    audioExists = fs.existsSync(audioPath);
  } catch {
    // Can't check
  }

  return (
    <div className="max-w-[1000px] mx-auto px-8 py-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-3 font-[family-name:var(--font-condensed)] text-xs tracking-[0.12em] uppercase text-[#5C5C58] mb-10">
        <a href="/episodes" className="hover:text-[#A8A8A0] transition-colors">
          Episodes
        </a>
        <span>&rsaquo;</span>
        <a
          href="/episodes/ep01"
          className="hover:text-[#A8A8A0] transition-colors"
        >
          EP01
        </a>
        <span>&rsaquo;</span>
        <span className="text-[#C0392B]">{takeId}</span>
      </nav>

      {/* Header */}
      <div className="mb-12">
        <h1 className="font-[family-name:var(--font-serif)] text-3xl font-normal text-[#F5F5F0] mb-6">
          {takeId}:{" "}
          {text.slice(0, 80)}
          {text.length > 80 ? "…" : ""}
        </h1>
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Duration", value: `${Math.round(duration / FPS)}s` },
            { label: "Words", value: String(wordCount) },
            { label: "Assets", value: String(shot?.assets.length ?? 0) },
            {
              label: "Audio",
              value: audioExists ? "✓" : "—",
              accent: audioExists,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border border-white/[0.06] bg-[#111111] rounded p-4"
            >
              <div
                className={`font-[family-name:var(--font-serif)] text-xl mb-1 ${
                  "accent" in stat && stat.accent
                    ? "text-green-400"
                    : "text-[#F5F5F0]"
                }`}
              >
                {stat.value}
              </div>
              <div className="font-[family-name:var(--font-condensed)] text-[11px] tracking-[0.1em] uppercase text-[#5C5C58]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transcript timing */}
      {transcriptData ? (
        <div className="border border-white/[0.06] bg-[#111111] rounded-lg p-6 mb-10">
          <h2 className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.14em] uppercase text-[#A8A8A0] mb-4">
            Transcript Timing
          </h2>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <div className="font-[family-name:var(--font-serif)] text-sm text-[#5C5C58] mb-1">
                Actual Duration
              </div>
              <div className="font-[family-name:var(--font-serif)] text-lg text-[#F5F5F0]">
                {transcriptData.durationSeconds.toFixed(1)}s
              </div>
            </div>
            <div>
              <div className="font-[family-name:var(--font-serif)] text-sm text-[#5C5C58] mb-1">
                Words Transcribed
              </div>
              <div className="font-[family-name:var(--font-serif)] text-lg text-[#F5F5F0]">
                {transcriptData.wordCount}
              </div>
            </div>
            <div>
              <div className="font-[family-name:var(--font-serif)] text-sm text-[#5C5C58] mb-1">
                Segments
              </div>
              <div className="font-[family-name:var(--font-serif)] text-lg text-[#F5F5F0]">
                {transcriptData.segmentCount}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="border border-white/[0.06] bg-[#111111] rounded-lg p-6 mb-10">
          <div className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.1em] uppercase text-[#5C5C58] text-center">
            Transcript not yet available — run transcribe-ep01.py
          </div>
        </div>
      )}

      {/* Assets */}
      {shot && shot.assets.length > 0 ? (
        <div className="mb-10">
          <h2 className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.14em] uppercase text-[#A8A8A0] mb-4">
            On-Screen Assets
          </h2>
          <div className="grid gap-2">
            {shot.assets.map((asset, i) => (
              <div
                key={i}
                className="flex items-center justify-between border border-white/[0.06] bg-[#111111] rounded px-5 py-3"
              >
                <span className="font-[family-name:var(--font-condensed)] text-sm text-[#F5F5F0]">
                  {asset}
                </span>
                <span className="font-[family-name:var(--font-condensed)] text-[11px] tracking-[0.08em] text-[#5C5C58]">
                  {shot.labels[i] ?? ""}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Director notes */}
      {shot?.notes ? (
        <div className="mb-10">
          <h2 className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.14em] uppercase text-[#A8A8A0] mb-4">
            Director Notes
          </h2>
          <div className="border border-white/[0.06] bg-[#111111] rounded-lg p-5">
            <p className="font-[family-name:var(--font-serif)] text-sm text-[#A8A8A0] leading-relaxed">
              {shot.notes}
            </p>
          </div>
        </div>
      ) : null}

      {/* Full text */}
      <div>
        <h2 className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.14em] uppercase text-[#A8A8A0] mb-4">
          Narration Script
        </h2>
        <div className="border border-white/[0.06] bg-[#111111] rounded-lg p-8">
          <p className="font-[family-name:var(--font-serif)] text-base text-[#F5F5F0] leading-relaxed whitespace-pre-line">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}
