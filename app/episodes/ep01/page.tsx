import { EP01_SHOT_PLAN, EP01_TAKES, takeDurationInFrames } from "@/src/episode01-data";
import { EP01_ASSET_MANIFEST } from "@/src/ep01-asset-manifest";

const FPS = 25;

export default function EP01Page() {
  const totalFrames = Object.keys(EP01_TAKES).reduce(
    (sum, id) =>
      sum +
      takeDurationInFrames(id as keyof typeof EP01_TAKES),
    75, // title card
  );
  const totalSeconds = totalFrames / FPS;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.round(totalSeconds % 60);

  const assetCount = EP01_ASSET_MANIFEST.length;
  const primarySources = EP01_ASSET_MANIFEST.filter(
    (a) => a.integrityType === "primary-source",
  ).length;
  const sourceUrlsComplete = EP01_ASSET_MANIFEST.filter(
    (a) => a.sourceUrl !== null,
  ).length;

  return (
    <div className="max-w-[1200px] mx-auto px-8 py-16">
      {/* Header */}
      <div className="mb-12">
        <a
          href="/episodes"
          className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.12em] uppercase text-[#5C5C58] hover:text-[#A8A8A0] transition-colors mb-6 inline-block"
        >
          &larr; Episodes
        </a>
        <div className="flex items-center gap-4 mb-4">
          <span className="font-[family-name:var(--font-condensed)] text-sm tracking-[0.14em] uppercase text-[#C0392B]">
            EP01
          </span>
          <span className="font-[family-name:var(--font-condensed)] text-[11px] tracking-[0.1em] uppercase px-2 py-0.5 rounded-full border border-[#C0392B]/30 text-[#C0392B]/80">
            In Production
          </span>
        </div>
        <h1 className="font-[family-name:var(--font-serif)] text-4xl font-normal text-[#F5F5F0] mb-4">
          The Ten-Dollar Erasure
        </h1>
        <p className="font-[family-name:var(--font-serif)] text-base text-[#A8A8A0] max-w-[720px] leading-relaxed">
          How a language barrier, a lost caveat, and a ten-dollar fee helped
          erase Antonio Meucci from one of the most important inventions in
          modern history.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-4 gap-6 mb-16">
        {[
          { label: "Duration", value: `${minutes}:${String(seconds).padStart(2, "0")}` },
          { label: "Takes", value: "16" },
          { label: "Primary Sources", value: `${primarySources}/${assetCount}` },
          { label: "Source URLs", value: `${sourceUrlsComplete}/${assetCount}` },
        ].map((stat) => (
          <div
            key={stat.label}
            className="border border-white/[0.06] bg-[#111111] rounded-lg p-5"
          >
            <div className="font-[family-name:var(--font-serif)] text-2xl text-[#F5F5F0] mb-1">
              {stat.value}
            </div>
            <div className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.1em] uppercase text-[#5C5C58]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Render targets */}
      <section className="mb-16">
        <h2 className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.14em] uppercase text-[#A8A8A0] mb-6">
          Render Targets
        </h2>
        <div className="grid gap-3">
          {[
            { id: "Episode01Storyboard", desc: "Main storyboard (no audio)" },
            { id: "Episode01WithAudio", desc: "Full episode with SFX bed" },
            { id: "Episode01WithAudioAndCaptions", desc: "Full episode with captions enabled" },
            { id: "Episode01StoryboardDebug", desc: "Debug overlay with take info" },
          ].map((target) => (
            <div
              key={target.id}
              className="flex items-center justify-between border border-white/[0.06] bg-[#111111] rounded px-5 py-3"
            >
              <div>
                <code className="font-[family-name:var(--font-condensed)] text-sm text-[#F5F5F0]">
                  {target.id}
                </code>
                <span className="ml-3 font-[family-name:var(--font-condensed)] text-xs text-[#5C5C58]">
                  {target.desc}
                </span>
              </div>
              <span className="font-[family-name:var(--font-condensed)] text-[10px] tracking-[0.1em] uppercase text-[#5C5C58]">
                npx remotion render src/index.ts {target.id}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Take grid */}
      <section className="mb-16">
        <h2 className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.14em] uppercase text-[#A8A8A0] mb-6">
          Takes
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {Object.keys(EP01_TAKES).map((takeId) => {
            const shot = EP01_SHOT_PLAN.find((s) => s.takeId === takeId);
            const duration = takeDurationInFrames(
              takeId as keyof typeof EP01_TAKES,
            );
            return (
              <a
                key={takeId}
                href={`/episodes/ep01/takes/${takeId}`}
                className="group block border border-white/[0.06] bg-[#111111] rounded px-5 py-4 hover:border-[#C0392B]/30 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-[family-name:var(--font-condensed)] text-sm tracking-[0.12em] uppercase text-[#C0392B]">
                    {takeId}
                  </span>
                  <span className="font-[family-name:var(--font-condensed)] text-[11px] tracking-[0.08em] text-[#5C5C58]">
                    {Math.round(duration / FPS)}s &middot;{" "}
                    {shot?.assets.length ?? 0} assets
                  </span>
                </div>
                <p className="font-[family-name:var(--font-serif)] text-sm text-[#A8A8A0] leading-relaxed line-clamp-2">
                  {EP01_TAKES[takeId as keyof typeof EP01_TAKES].slice(0, 160)}
                  &hellip;
                </p>
              </a>
            );
          })}
        </div>
      </section>

      {/* Audio notes */}
      <section>
        <h2 className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.14em] uppercase text-[#A8A8A0] mb-6">
          Recording Notes
        </h2>
        <div className="border border-white/[0.06] bg-[#111111] rounded-lg p-6">
          <ul className="space-y-2 font-[family-name:var(--font-serif)] text-sm text-[#A8A8A0] leading-relaxed">
            <li>&middot; Record section by section — 155-160 words per minute, restrained emphasis.</li>
            <li>&middot; Intentional pauses after: caveat expiration, Meucci death, congressional quote.</li>
            <li>&middot; Low ambient bed throughout; near-silence after death line (T10).</li>
            <li>&middot; Rotary phone motif at open and close only.</li>
            <li>&middot; T08, T09, and T16 carry extra editorial tail room.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
