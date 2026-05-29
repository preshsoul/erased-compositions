import { EP01_TAKES, EP01_TAKE_ORDER } from "@/src/episode01-data";
import fs from "fs";
import path from "path";

interface TranscriptSummary {
  takeId: string;
  available: boolean;
  durationSeconds?: number;
  wordCount?: number;
  segmentCount?: number;
  preview?: string;
}

function getTranscriptSummary(takeId: string): TranscriptSummary {
  try {
    const transcriptPath = path.join(
      process.cwd(),
      "public",
      "ep01",
      "transcripts",
      `${takeId}.json`,
    );
    if (!fs.existsSync(transcriptPath)) {
      return { takeId, available: false };
    }
    const raw = fs.readFileSync(transcriptPath, "utf-8");
    const data = JSON.parse(raw);
    return {
      takeId,
      available: true,
      durationSeconds: data.durationSeconds,
      wordCount: data.words?.length ?? 0,
      segmentCount: data.segments?.length ?? 0,
      preview: data.words
        ?.slice(0, 20)
        .map((w: { text: string }) => w.text)
        .join(" "),
    };
  } catch {
    return { takeId, available: false };
  }
}

export default function TranscriptsEP01Page() {
  const summaries = EP01_TAKE_ORDER.map(getTranscriptSummary);
  const available = summaries.filter((s) => s.available).length;

  return (
    <div className="max-w-[1100px] mx-auto px-8 py-16">
      <div className="mb-12">
        <h1 className="font-[family-name:var(--font-serif)] text-4xl font-normal text-[#F5F5F0] mb-4">
          EP01 Transcripts
        </h1>
        <div className="flex items-center gap-6">
          <p className="font-[family-name:var(--font-serif)] text-base text-[#A8A8A0]">
            Word-level timing from whisper-timestamped transcription.
          </p>
          <span className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.08em] uppercase text-[#C0392B]">
            {available}/{summaries.length} available
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-10">
        <div className="h-1 bg-white/[0.06] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#C0392B] rounded-full transition-all duration-500"
            style={{ width: `${(available / summaries.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Transcript grid */}
      <div className="grid grid-cols-2 gap-3">
        {summaries.map((summary) => (
          <div
            key={summary.takeId}
            className="border border-white/[0.06] bg-[#111111] rounded-lg p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-[family-name:var(--font-condensed)] text-sm tracking-[0.12em] uppercase text-[#C0392B]">
                {summary.takeId}
              </span>
              {summary.available ? (
                <span className="font-[family-name:var(--font-condensed)] text-[10px] tracking-[0.1em] uppercase px-2 py-0.5 rounded-full border border-green-500/30 text-green-500/80">
                  Transcribed
                </span>
              ) : (
                <span className="font-[family-name:var(--font-condensed)] text-[10px] tracking-[0.1em] uppercase px-2 py-0.5 rounded-full border border-white/[0.08] text-[#5C5C58]">
                  Pending
                </span>
              )}
            </div>

            {summary.available ? (
              <div>
                <div className="grid grid-cols-3 gap-3 mb-3">
                  <div>
                    <div className="font-[family-name:var(--font-condensed)] text-[10px] tracking-[0.08em] text-[#5C5C58]">
                      Duration
                    </div>
                    <div className="font-[family-name:var(--font-condensed)] text-sm text-[#F5F5F0]">
                      {summary.durationSeconds?.toFixed(1)}s
                    </div>
                  </div>
                  <div>
                    <div className="font-[family-name:var(--font-condensed)] text-[10px] tracking-[0.08em] text-[#5C5C58]">
                      Words
                    </div>
                    <div className="font-[family-name:var(--font-condensed)] text-sm text-[#F5F5F0]">
                      {summary.wordCount}
                    </div>
                  </div>
                  <div>
                    <div className="font-[family-name:var(--font-condensed)] text-[10px] tracking-[0.08em] text-[#5C5C58]">
                      Segments
                    </div>
                    <div className="font-[family-name:var(--font-condensed)] text-sm text-[#F5F5F0]">
                      {summary.segmentCount}
                    </div>
                  </div>
                </div>
                {summary.preview ? (
                  <p className="font-[family-name:var(--font-serif)] text-xs text-[#5C5C58] leading-relaxed">
                    {summary.preview}&hellip;
                  </p>
                ) : null}
              </div>
            ) : (
              <p className="font-[family-name:var(--font-serif)] text-xs text-[#5C5C58]">
                {EP01_TAKES[
                  summary.takeId as keyof typeof EP01_TAKES
                ]?.slice(0, 120)}
                &hellip;
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Export note */}
      <div className="mt-12 border border-white/[0.06] bg-[#111111] rounded-lg p-6">
        <h2 className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.14em] uppercase text-[#A8A8A0] mb-3">
          Export
        </h2>
        <p className="font-[family-name:var(--font-serif)] text-sm text-[#A8A8A0] leading-relaxed mb-3">
          Transcripts are stored as JSON in{" "}
          <code className="text-[#F5F5F0] bg-white/[0.06] px-1 rounded">
            public/ep01/transcripts/
          </code>
          . To generate SRT captions or other formats, add an export step
          to the transcription pipeline.
        </p>
        <code className="font-[family-name:var(--font-condensed)] text-xs text-[#5C5C58]">
          python scripts/transcribe-ep01.py
        </code>
      </div>
    </div>
  );
}
