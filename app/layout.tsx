import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ERASED — Documentary Archive",
  description:
    "Investigating the people, discoveries, and civilizations pushed to the edge of the historical record.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Sans+Condensed:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0A0A0A] text-[#F5F5F0] antialiased">
        <div className="min-h-screen">
          {/* Site chrome — editorial header */}
          <header className="border-b border-white/[0.06] bg-[#0A0A0A]/90 backdrop-blur sticky top-0 z-50">
            <div className="max-w-[1440px] mx-auto px-8 h-16 flex items-center justify-between">
              <a
                href="/"
                className="font-[family-name:var(--font-condensed)] text-sm tracking-[0.16em] uppercase text-[#C0392B] hover:text-[#E74C3C] transition-colors"
              >
                ERASED
              </a>
              <nav className="flex gap-8 font-[family-name:var(--font-condensed)] text-xs tracking-[0.12em] uppercase text-[#A8A8A0]">
                <a href="/episodes" className="hover:text-[#F5F5F0] transition-colors">
                  Episodes
                </a>
                <a href="/assets" className="hover:text-[#F5F5F0] transition-colors">
                  Assets
                </a>
                <a href="/transcripts/ep01" className="hover:text-[#F5F5F0] transition-colors">
                  Transcripts
                </a>
                <a href="/renders" className="hover:text-[#F5F5F0] transition-colors">
                  Renders
                </a>
                <a href="/style-guide" className="hover:text-[#F5F5F0] transition-colors">
                  Style Guide
                </a>
              </nav>
            </div>
          </header>
          <main>{children}</main>
          <footer className="border-t border-white/[0.04] mt-24 py-10 text-center font-[family-name:var(--font-condensed)] text-xs tracking-[0.1em] uppercase text-[#5C5C58]">
            ERASED — Documentary Archive &middot; Every episode investigates a story pushed to the edge of the historical record
          </footer>
        </div>
      </body>
    </html>
  );
}
