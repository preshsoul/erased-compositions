const colors = {
  background: "#0A0A0A",
  backgroundSecondary: "#111111",
  accent: "#C0392B",
  accentDark: "#922B21",
  textPrimary: "#F5F5F0",
  textSecondary: "#A8A8A0",
  textMuted: "#5C5C58",
};

const fontStacks = {
  serif: "'IBM Plex Serif', Georgia, serif",
  condensed: "'IBM Plex Sans Condensed', system-ui, sans-serif",
};

export default function StyleGuidePage() {
  return (
    <div className="max-w-[1000px] mx-auto px-8 py-16">
      <div className="mb-12">
        <h1 className="font-[family-name:var(--font-serif)] text-4xl font-normal text-[#F5F5F0] mb-4">
          Style Guide
        </h1>
        <p className="font-[family-name:var(--font-serif)] text-base text-[#A8A8A0] max-w-[640px]">
          ERASED editorial archive design system. Documentary tone, clear
          provenance, dense but calm information layout.
        </p>
      </div>

      {/* Colors */}
      <section className="mb-16">
        <h2 className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.14em] uppercase text-[#A8A8A0] mb-6">
          Colors
        </h2>
        <div className="grid grid-cols-4 gap-4">
          {Object.entries(colors).map(([name, hex]) => (
            <div key={name}>
              <div
                className="h-20 rounded-lg border border-white/[0.08] mb-3"
                style={{ backgroundColor: hex }}
              />
              <div className="font-[family-name:var(--font-condensed)] text-xs text-[#F5F5F0] mb-0.5">
                {name}
              </div>
              <div className="font-[family-name:var(--font-condensed)] text-[11px] tracking-[0.06em] uppercase text-[#5C5C58]">
                {hex}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section className="mb-16">
        <h2 className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.14em] uppercase text-[#A8A8A0] mb-6">
          Typography
        </h2>
        <div className="grid grid-cols-2 gap-8">
          <div className="border border-white/[0.06] bg-[#111111] rounded-lg p-8">
            <div
              className="text-3xl text-[#F5F5F0] mb-4"
              style={{ fontFamily: fontStacks.serif }}
            >
              IBM Plex Serif
            </div>
            <div className="font-[family-name:var(--font-condensed)] text-xs text-[#5C5C58] mb-4">
              Body text, narration scripts, long-form content
            </div>
            <p
              className="text-base text-[#A8A8A0] leading-relaxed"
              style={{ fontFamily: fontStacks.serif }}
            >
              What would the world look like if Antonio Meucci had ten dollars?
              Not investment. Not political protection. Ten dollars.
            </p>
          </div>
          <div className="border border-white/[0.06] bg-[#111111] rounded-lg p-8">
            <div
              className="text-3xl text-[#F5F5F0] mb-4 tracking-[0.04em] uppercase"
              style={{ fontFamily: fontStacks.condensed }}
            >
              IBM Plex Sans Condensed
            </div>
            <div className="font-[family-name:var(--font-condensed)] text-xs text-[#5C5C58] mb-4">
              Labels, navigation, metadata, credits
            </div>
            <p
              className="text-sm text-[#A8A8A0] tracking-[0.08em] uppercase"
              style={{ fontFamily: fontStacks.condensed }}
            >
              Antonio Meucci &middot; STATEN ISLAND &middot; December 1871
            </p>
          </div>
        </div>
      </section>

      {/* Caption variants */}
      <section className="mb-16">
        <h2 className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.14em] uppercase text-[#A8A8A0] mb-6">
          Caption Variants
        </h2>
        <div className="space-y-4">
          {[
            {
              label: "Standard (bottom-third, serif)",
              text: "Some of the physical evidence of his work disappeared before the patent fight even began.",
            },
            {
              label: "Accent (bottom-third, serif, red highlight)",
              text: "if Meucci had been able to pay the ten-dollar fee to maintain the caveat after 1874, no patent could have been issued to Bell.",
            },
          ].map((variant) => (
            <div
              key={variant.label}
              className="border border-white/[0.06] bg-[#111111] rounded-lg p-6"
            >
              <div className="font-[family-name:var(--font-condensed)] text-[11px] tracking-[0.1em] uppercase text-[#5C5C58] mb-4">
                {variant.label}
              </div>
              <div className="relative px-10 py-8 bg-black/40 rounded border-l-[3px] border-[#C0392B]">
                <p className="font-[family-name:var(--font-serif)] text-2xl text-[#F5F5F0] text-center leading-relaxed text-balance">
                  {variant.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Motion tokens */}
      <section className="mb-16">
        <h2 className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.14em] uppercase text-[#A8A8A0] mb-6">
          Motion Tokens
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Micro", value: "8f" },
            { label: "Entrance", value: "18f" },
            { label: "Entrance Heavy", value: "28f" },
            { label: "Exit", value: "14f" },
            { label: "Crossfade", value: "20f" },
            { label: "Caption Fade", value: "6f" },
          ].map((token) => (
            <div
              key={token.label}
              className="border border-white/[0.06] bg-[#111111] rounded p-4"
            >
              <div className="font-[family-name:var(--font-serif)] text-lg text-[#F5F5F0] mb-1">
                {token.value}
              </div>
              <div className="font-[family-name:var(--font-condensed)] text-[11px] tracking-[0.1em] uppercase text-[#5C5C58]">
                {token.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Spring presets */}
      <section>
        <h2 className="font-[family-name:var(--font-condensed)] text-xs tracking-[0.14em] uppercase text-[#A8A8A0] mb-6">
          Spring Presets
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            {
              name: "heavy",
              config: "damping: 200, stiffness: 60, mass: 1.4",
              use: "Titles, hero elements",
            },
            {
              name: "confident",
              config: "damping: 28, stiffness: 120, mass: 0.8",
              use: "Standard entrances",
            },
            {
              name: "mechanical",
              config: "damping: 22, stiffness: 180, mass: 0.6",
              use: "Snappy reveals",
            },
            {
              name: "breathing",
              config: "damping: 14, stiffness: 60, mass: 1.2",
              use: "Organic elements",
            },
          ].map((spring) => (
            <div
              key={spring.name}
              className="border border-white/[0.06] bg-[#111111] rounded p-5"
            >
              <div className="font-[family-name:var(--font-condensed)] text-sm tracking-[0.08em] uppercase text-[#C0392B] mb-2">
                {spring.name}
              </div>
              <div className="font-[family-name:var(--font-condensed)] text-xs text-[#5C5C58] mb-2 font-mono">
                {spring.config}
              </div>
              <div className="font-[family-name:var(--font-serif)] text-xs text-[#A8A8A0]">
                {spring.use}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
