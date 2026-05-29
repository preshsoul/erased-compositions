export type EP01AssetIntegrity =
  | "primary-source"
  | "editorial-reconstruction"
  | "contextual-reference"
  | "branding";

export type EP01AssetManifestEntry = {
  readonly assetId: string;
  readonly integrityType: EP01AssetIntegrity;
  readonly localPath: string;
  readonly sourceUrl: string | null;
  readonly intendedUse: string;
};

export const EP01_ASSET_MANIFEST: readonly EP01AssetManifestEntry[] = [
  {
    assetId: "bell-patent-174465",
    integrityType: "primary-source",
    localPath: "public/images/USPTO_Telephone_Patent_No._174465.jpg",
    sourceUrl:
      "https://www.uspto.gov/patents/search/patent-number-174465",
    intendedUse: "Bell patent context and legal filing imagery",
  },
  {
    assetId: "federal-record-filing",
    integrityType: "primary-source",
    localPath: "public/images/Official federal record.jpeg",
    sourceUrl:
      "https://www.archives.gov/research/guide-fed-records",
    intendedUse: "Meucci filing and paperwork context",
  },
  {
    assetId: "meucci-portrait-primary",
    integrityType: "contextual-reference",
    localPath: "public/images/Meucci.jfif",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Meucci.JPG",
    intendedUse: "Antonio Meucci portrait beats",
  },
  {
    assetId: "meucci-house-exterior",
    integrityType: "contextual-reference",
    localPath: "public/images/Garibaldi_meucci_house_2008_07_20.jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/Category:Garibaldi-Meucci_House",
    intendedUse: "Staten Island home and emotional grounding",
  },
  {
    assetId: "teatro-pergola",
    integrityType: "contextual-reference",
    localPath: "public/images/Teatro_della_Pergola.jfif",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/Category:Teatro_della_Pergola",
    intendedUse: "Florence origins and stage technician section",
  },
  {
    assetId: "teatro-tacon-havana",
    integrityType: "contextual-reference",
    localPath: "public/images/1855_Teatro_de_Tacon_y_parte_del_Paseo_de_Isabel_II_Habana_Cuba.jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:1855_Teatro_de_Tacon_y_parte_del_Paseo_de_Isabel_II_Habana_Cuba.jpg",
    intendedUse: "Havana period replacement for repeated theatre imagery",
  },
  {
    assetId: "meucci-circuit-study",
    integrityType: "primary-source",
    localPath: "public/images/Meucci 1858 Anti-Sidetone circuit.jpeg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/Category:Antonio_Meucci",
    intendedUse: "Electromedicine and technical experimentation beats — Meucci's 1858 circuit diagram entered as evidence in Bell litigation",
  },
  {
    assetId: "italian-press-meucci",
    integrityType: "primary-source",
    localPath: "public/images/Leco-d-italia.jpg",
    sourceUrl:
      "https://www.loc.gov/item/sn83030266/",
    intendedUse: "L'Eco d'Italia, Italian-language newspaper (1850–1896) that covered Meucci's demonstrations in New York",
  },
  {
    assetId: "westfield-explosion",
    integrityType: "primary-source",
    localPath:
      "public/images/The_Staten_Island_ferry-boat_disaster,_the_'Westfield'_immediately_after_the_explosion_(NYPL_801614).jpg",
    sourceUrl:
      "https://digitalcollections.nypl.org/items/1647d1b0-c55d-012f-40f6-58d385a7bc34",
    intendedUse: "Westfield ferry explosion, published in Harper's Weekly, August 1871 — NYPL Digital Collections",
  },
  {
    assetId: "western-union-room",
    integrityType: "contextual-reference",
    localPath: "public/images/Western Union operating room, 1875.png",
    sourceUrl:
      "https://www.loc.gov/item/2017649884/",
    intendedUse: "Western Union General Operating Department, c.1875 — where Meucci allegedly submitted materials — Library of Congress",
  },
  {
    assetId: "us-v-american-bell",
    integrityType: "primary-source",
    localPath: "public/images/United States vs American Bell.jpeg",
    sourceUrl:
      "https://law.resource.org/pub/us/case/reporter/F/0008/0008.f.0509.pdf",
    intendedUse: "United States v. American Bell Telephone Co., 8 F. 509 — 1885 government suit against Bell patent interests for fraud and misrepresentation",
  },
  {
    assetId: "old-supreme-court-chamber",
    integrityType: "contextual-reference",
    localPath: "public/images/Old_Supreme_Court_Chamber_(LOC).jpg",
    sourceUrl:
      "http://loc.gov/pictures/resource/cph.3b38511/",
    intendedUse: "Old Supreme Court Chamber — Library of Congress, Prints & Photographs Division",
  },
  {
    assetId: "waite-court",
    integrityType: "primary-source",
    localPath:
      "public/images/Supreme_Court_of_the_United_States_-_Waite_Court_-_c.1882_-_(1882-1887).jpg",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Supreme_Court_of_the_United_States_-_Waite_Court_-_c.1882_-_(1882-1887).jpg",
    intendedUse: "Waite Court group photograph by C.M. Bell, c.1882 — the sitting Court during Bell telephone litigation",
  },
  {
    assetId: "house-resolution-269",
    integrityType: "primary-source",
    localPath: "public/images/H.Res.269 text.jpeg",
    sourceUrl:
      "https://www.congress.gov/bill/107th-congress/house-resolution/269/text",
    intendedUse: "H.Res.269 (107th Congress) — recognizing Meucci's life and achievements, passed June 11, 2002",
  },
  {
    assetId: "house-resolution-269-record",
    integrityType: "primary-source",
    localPath: "public/images/H.Res.269.text2.jpeg",
    sourceUrl:
      "https://www.congress.gov/bill/107th-congress/house-resolution/269/text",
    intendedUse: "Congressional Record excerpt and T12 context for the Canadian Parliament response",
  },
  {
    assetId: "constructed-record-component",
    integrityType: "editorial-reconstruction",
    localPath: "src/elements/ConstructedDocument.tsx",
    sourceUrl: null,
    intendedUse: "EDITORIAL: Explicit on-screen summaries where the primary historical record is incomplete. Not a primary source — marked as editorial interpretation per ERASED brand standards.",
  },
  {
    assetId: "series-end-card",
    integrityType: "branding",
    localPath: "src/elements/SeriesEndCard.tsx",
    sourceUrl: null,
    intendedUse: "BRANDING: ERASED series close and CTA. Original production element.",
  },
];
