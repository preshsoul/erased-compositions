export default function EpisodesPage() {
  const episodes = [
    {
      id: "ep01",
      title: "The Ten-Dollar Erasure",
      subject: "Antonio Meucci",
      period: "1840s–1889",
      takes: 16,
      status: "in-production",
      transcriptComplete: false,
      narrationComplete: false,
      renderComplete: false,
    },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-8 py-16">
      <div className="mb-12">
        <h1 className="font-[family-name:var(--font-serif)] text-4xl font-normal text-[#F5F5F0] mb-4">
          Episodes
        </h1>
        <p className="font-[family-name:var(--font-serif)] text-base text-[#A8A8A0] max-w-[600px]">
          Each episode investigates a person, discovery, or civilization pushed
          to the edge of the historical record.
        </p>
      </div>

      <div className="grid gap-4">
        {episodes.map((ep) => (
          <a
            key={ep.id}
            href={`/episodes/${ep.id}`}
            className="group block border border-white/[0.06] bg-[#111111] rounded-lg hover:border-[#C0392B]/30 transition-all duration-300"
          >
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-8">
                <span className="font-[family-name:var(--font-condensed)] text-sm tracking-[0.14em] uppercase text-[#C0392B] min-w-[64px]">
                  {ep.id}
                </span>
                <div>
                  <h2 className="font-[family-name:var(--font-serif)] text-xl text-[#F5F5F0] group-hover:text-white transition-colors mb-1">
                    {ep.title}
                  </h2>
                  <div className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.08em] uppercase text-[#5C5C58]">
                    {ep.subject} &middot; {ep.period}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <StatusBadge
                  label="Narration"
                  done={ep.narrationComplete}
                />
                <StatusBadge
                  label="Transcript"
                  done={ep.transcriptComplete}
                />
                <StatusBadge
                  label="Render"
                  done={ep.renderComplete}
                />
                <span className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.08em] uppercase text-[#5C5C58] min-w-[64px] text-right">
                  {ep.takes} takes
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

function StatusBadge({
  label,
  done,
}: {
  label: string;
  done: boolean;
}) {
  return (
    <span
      className={`font-[family-name:var(--font-condensed)] text-[10px] tracking-[0.08em] uppercase px-2 py-0.5 rounded-full border ${
        done
          ? "border-green-500/30 text-green-500/80"
          : "border-white/[0.08] text-[#5C5C58]"
      }`}
    >
      {label}
    </span>
  );
}
