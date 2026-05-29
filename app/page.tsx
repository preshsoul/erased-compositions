export default function HomePage() {
  return (
    <div className="max-w-[1200px] mx-auto px-8 py-24">
      {/* Hero */}
      <div className="mb-32">
        <div className="flex items-center gap-6 mb-10">
          <div className="h-px flex-1 bg-white/[0.08]" />
          <span className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.18em] uppercase text-[#C0392B]">
            Documentary Archive
          </span>
          <div className="h-px flex-1 bg-white/[0.08]" />
        </div>
        <h1 className="font-[family-name:var(--font-serif)] text-6xl font-normal leading-tight text-center text-[#F5F5F0] mb-8">
          What would the world look like
          <br />
          if Antonio Meucci had ten dollars?
        </h1>
        <p className="font-[family-name:var(--font-serif)] text-xl text-center text-[#A8A8A0] max-w-[720px] mx-auto leading-relaxed">
          ERASED investigates the people, discoveries, and civilizations pushed
          to the edge of the historical record — not through drama, but through
          paperwork, cost, lost records, and systems that reward the better
          funded side.
        </p>
      </div>

      {/* Episode grid */}
      <section>
        <h2 className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.14em] uppercase text-[#A8A8A0] mb-8">
          Episodes
        </h2>
        <div className="grid gap-6">
          <a
            href="/episodes/ep01"
            className="group block border border-white/[0.06] bg-[#111111] rounded-lg p-8 hover:border-[#C0392B]/40 transition-all duration-300"
          >
            <div className="flex items-start justify-between gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <span className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.12em] uppercase text-[#C0392B]">
                    EP01
                  </span>
                  <span className="font-[family-name:var(--font-condensed)] text-[11px] tracking-[0.1em] uppercase px-2 py-0.5 rounded-full border border-[#C0392B]/30 text-[#C0392B]/80">
                    In Production
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-serif)] text-2xl text-[#F5F5F0] group-hover:text-white transition-colors mb-3">
                  The Ten-Dollar Erasure
                </h3>
                <p className="font-[family-name:var(--font-serif)] text-base text-[#A8A8A0] leading-relaxed max-w-[640px]">
                  How a language barrier, a lost caveat, and a ten-dollar fee
                  helped erase Antonio Meucci from the invention of the
                  telephone.
                </p>
              </div>
              <div className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.1em] uppercase text-[#5C5C58] text-right min-w-[120px]">
                16 takes
                <br />
                ~22 min
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* Status bar */}
      <div className="mt-24 grid grid-cols-3 gap-6 border-t border-white/[0.06] pt-8">
        {[
          { label: "Episodes", value: "1" },
          { label: "Source Assets", value: "17" },
          { label: "Transcripts", value: "—" },
        ].map((stat) => (
          <div key={stat.label}>
            <div className="font-[family-name:var(--font-serif)] text-3xl text-[#F5F5F0] mb-1">
              {stat.value}
            </div>
            <div className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.1em] uppercase text-[#5C5C58]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
