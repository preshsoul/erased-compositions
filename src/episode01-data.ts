export const EP01_TAKES = {
  T01:
    "In December 1871, an Italian immigrant on Staten Island filed a patent caveat for a device designed to carry the human voice through a wire using electrical current. Later accounts said he had worked on versions of it for years, demonstrated it to New York's Italian community, and seen his progress described in an Italian-language newspaper. But he was broke. After a ferry explosion left him injured, some of his equipment was reportedly sold off while he recovered. He could not afford the full patent. So he filed a caveat instead. A temporary claim. Ten dollars a year to maintain.",
  T02:
    "In 1874, he could not pay even that. The caveat expired. Two years later, Alexander Graham Bell received the patent that made him famous. The man whose supporters believed he got there first died poor, in 1889, in the same house on Staten Island. His name was Antonio Meucci. And this is the story of how ten dollars, a language barrier, and a very convenient loss of evidence helped erase him from one of the most important inventions in modern history.",
  T03:
    "Antonio Meucci was born in Florence in 1808. By his twenties, he was working as a stage technician at the Teatro della Pergola, building practical communication systems to coordinate performances. In 1835, he and his wife Ester left Italy for Cuba, where he worked at Havana's Gran Teatro de Tacon. He moved restlessly from one technical problem to another: mechanics, electroplating, water systems, whatever needed solving.",
  T04:
    "The turning point appears to have come through electromedicine. In the late 1840s, Meucci experimented with mild electrical treatments for pain. Later retellings say that during one session, he believed he heard a patient's voice travel through a wire from another room. Whether that moment happened exactly as described or not, one thing is clear: Meucci became convinced that speech could be transmitted electrically, and he spent years trying to make that idea work.",
  T05:
    "In 1850, the Meuccis moved to New York and settled on Staten Island. Antonio opened a candle factory, and for a while it funded the experiments he cared about most. Over the next two decades, sources sympathetic to Meucci said he built more than thirty versions of what he called the teletrofono. By the mid-1850s, he is said to have connected his basement workspace to his wife's bedroom upstairs so she could call for help when arthritis left her unable to move easily.",
  T06:
    "By 1860, Meucci had reportedly demonstrated versions of the device to members of New York's Italian community. What he did not have was money. His business struggled. His English was limited. And in 1871, the ferryboat Westfield exploded while he was aboard. He was badly injured. During his recovery, some of his equipment was reportedly sold for six dollars. If true, some of the physical evidence of his work disappeared before the patent fight even began.",
  T07:
    "In December 1871, Meucci filed a patent caveat. Not a full patent. Just a notice of intent. A way of saying: I am working on this idea, and I want my claim on record. Around the same time, Meucci later said he submitted technical materials to Western Union in hopes of arranging a demonstration over their wires. He waited. He followed up. No demonstration happened. And when he later asked for the materials back, he said he was told they had been lost.",
  T08:
    "His caveat expired in 1874 because he could not afford to renew it. Then, on March 7, 1876, Alexander Graham Bell received patent number 174,465 for transmitting vocal sound telegraphically. That does not prove theft by itself. But it does explain why Meucci's supporters believed the system had closed around him at exactly the wrong moment.",
  T09:
    "Meucci did not stay silent. He protested publicly, gathered affidavits, and tried to assert that his work had come first. In the 1880s, litigation around Bell's patent empire intensified. In 1885, the U.S. government moved against Bell's patent interests on allegations of fraud and misrepresentation. That alone tells you how contested the telephone story had become.",
  T10:
    "But Meucci was fighting from underneath. He had limited English. He lacked money. His original equipment was gone. The story he needed to prove depended on incomplete records, missing materials, and memories from years earlier. The legal fight dragged on. There were moments when it seemed possible that priority and fraud would be tested more fully. Meucci died on October 18, 1889, before anything like a final personal vindication arrived. And after his death, Bell's place in history held.",
  T11:
    "On June 11, 2002, the United States House of Representatives passed House Resolution 269, recognizing Antonio Meucci's life and achievements and acknowledging his work in the development of the telephone. The key line was this: if Meucci had been able to pay the ten-dollar fee to maintain the caveat after 1874, no patent could have been issued to Bell.",
  T12:
    "That is not the same as a court ruling naming Meucci the sole inventor of the telephone. But it is still extraordinary. Congress was acknowledging that poverty may have been one of the decisive forces in who got remembered and who got erased. Ten days later, the Canadian Parliament answered with its own motion praising Bell. Nothing changed in practice. Bell remained the famous name. Meucci remained a footnote.",
  T13:
    "Here is the question this channel exists to ask: what would the world look like if Antonio Meucci had ten dollars? Not investment. Not political protection. Ten dollars. If he had renewed that caveat, Bell's path might have looked very different. The technology still would have emerged. But the credit might have gone elsewhere. The wealth might have gone elsewhere. The mythology of invention might have gone elsewhere.",
  T14:
    "And that is why this story matters. Because it is not only about whether Meucci anticipated the telephone. It is about what happens when an inventor lacks money, influence, fluency, and institutional protection. History does not always remember the first person who reaches for an idea. It often remembers the person who can formalize it, finance it, defend it, and make the world accept it.",
  T15:
    "Antonio Meucci spent years working on long-distance voice transmission. He filed a legal claim. He fought to be heard. And by the time the modern world settled on its chosen inventor, his name had been pushed to the edge of the story. That is how erasure works. Sometimes not through drama, but through paperwork. Through cost. Through lost records. Through a system that rewards the better funded side.",
  T16:
    "This is ERASED. Every episode investigates a person, a discovery, or a civilization pushed to the edge of the historical record. If you want the next investigation, it's waiting for you now.",
} as const;

export const EP01_TAKE_ORDER = Object.keys(EP01_TAKES) as Array<
  keyof typeof EP01_TAKES
>;

export const ELEVENLABS_VOICE_ID = "onwK4e9ZLuTAKqWW03F9";

export const EP01_SHOT_PLAN = [
  {
    takeId: "T01",
    assets: [
      "images/USPTO_Telephone_Patent_No._174465.jpg",
      "images/Official federal record.jpeg",
      "images/Meucci.jfif",
    ],
    labels: [
      "U.S. Patent Office, 1866",
      "Federal record / filing context",
      "Antonio Meucci portrait",
    ],
    notes: "Open on the Patent Office feel, pivot into filing context, then reveal Meucci.",
  },
  {
    takeId: "T02",
    assets: [
      "images/Bell telephone set.jpg",
      "images/Garibaldi_meucci_house_2008_07_20.jpg",
      "images/Meucci.jfif",
    ],
    labels: [
      "Bell becomes the public face",
      "Garibaldi-Meucci House exterior",
      "Antonio Meucci portrait",
    ],
    notes: "Move from Bell's public image to the house and Meucci's death line.",
  },
  {
    takeId: "T03",
    assets: [
      "images/Teatro_della_Pergola.jfif",
      "images/Teatro_della_Pergola.jfif",
      "images/1855_Teatro_de_Tacon_y_parte_del_Paseo_de_Isabel_II_Habana_Cuba.jpg",
    ],
    labels: [
      "Teatro della Pergola exterior",
      "Teatro della Pergola interior",
      "Teatro Tacon / Havana, 1855",
    ],
    notes: "Use different crops and motion to distinguish Florence and Havana.",
  },
  {
    takeId: "T04",
    assets: [
      "images/Meucci 1858 Anti-Sidetone circuit.jpeg",
      "images/Leco-d-italia.jpg",
    ],
    labels: [
      "Meucci circuit study",
      "Italian press / Meucci image",
    ],
    notes: "Shift from early technical experimentation into inventor identity.",
  },
  {
    takeId: "T05",
    assets: [
      "images/Garibaldi_meucci_house_2008_07_20.jpg",
      "images/Garibaldi_Memorial,_Tompkins_Avenue,_corner_Chestnut,_Staten_Island_(NYPL_b13668355-482657).jpg",
      "images/Meucci 1858 Anti-Sidetone circuit.jpeg",
    ],
    labels: [
      "Garibaldi-Meucci House exterior",
      "Garibaldi Memorial / cottage, 1937",
      "Meucci circuit study",
    ],
    notes: "Ground the teletrofono section in the house.",
  },
  {
    takeId: "T06",
    assets: [
      "images/The_Staten_Island_ferry-boat_disaster,_the_'Westfield'_immediately_after_the_explosion_(NYPL_801614).jpg",
      "images/Staten_Island_Ferry-Boat_Disaster_--_Recovery_of_Dead_Bodies.jpg",
      "images/Garibaldi_Memorial,_Tompkins_Avenue,_corner_Chestnut,_Staten_Island_(NYPL_b13668355-482657).jpg",
    ],
    labels: [
      "Westfield explosion image",
      "Westfield recovery scene",
      "Garibaldi Memorial / cottage, 1937",
    ],
    notes: "Let the aftermath land before returning to the house.",
  },
  {
    takeId: "T07",
    assets: [
      "images/Official federal record.jpeg",
      "images/Western Unon office 1975.jpg",
      "images/Western Union operating room, 1875.png",
    ],
    labels: [
      "Federal record / caveat context",
      "Western Union building exterior",
      "Western Union operating room, 1875",
    ],
    notes: "Use the operating room for the 'lost materials' line.",
  },
  {
    takeId: "T08",
    assets: [
      "images/USPTO_Telephone_Patent_No._174465.jpg",
      "images/Drawing by Alexander Graham Bell, 1876..jpg",
    ],
    labels: [
      "Bell patent no. 174,465",
      "Bell drawing / 1876",
    ],
    notes: "Hard punch into Bell's patent date.",
  },
  {
    takeId: "T09",
    assets: [
      "images/United States vs American Bell.jpeg",
      "images/Old_Supreme_Court_Chamber_(LOC).jpg",
      "images/Replica Bell Iron box experimental telephone.jpg",
    ],
    labels: [
      "United States vs. American Bell Telephone",
      "Old Supreme Court Chamber",
      "Bell experimental telephone",
    ],
    notes: "Use legal imagery and Bell-era hardware to show a contested telephone story.",
  },
  {
    takeId: "T10",
    assets: [
      "images/Supreme_Court_of_the_United_States_-_Waite_Court_-_c.1882_-_(1882-1887).jpg",
      "images/Leco-d-italia.jpg",
      "images/Leco-d-italia.jpg",
    ],
    labels: [
      "Waite Court / c.1882-1887",
      "Italian press / Meucci image",
      "Italian press / Meucci image",
    ],
    notes: "Save a still hold for the death line and drop the score.",
  },
  {
    takeId: "T11",
    assets: ["images/H.Res.269 text.jpeg", "images/H.Res.269.text2.jpeg"],
    labels: [
      "H.Res. 269 text",
      "Congressional Record remarks",
    ],
    notes: "Full-frame congressional proof beat.",
  },
  {
    takeId: "T12",
    assets: [
      "images/H.Res.269.text2.jpeg",
      "images/Bell telephone set.jpg",
      "images/Leco-d-italia.jpg",
    ],
    labels: [
      "Congressional Record remarks",
      "Bell telephone set",
      "Italian press / Meucci image",
    ],
    notes: "Highlight the key sentence, then cut back to Bell.",
  },
  {
    takeId: "T13",
    assets: [
      "images/Garibaldi_meucci_house_2008_07_20.jpg",
      "images/Official federal record.jpeg",
      "images/Leco-d-italia.jpg",
    ],
    labels: [
      "Garibaldi-Meucci House exterior",
      "Federal record / alternate path",
      "Italian press / Meucci image",
    ],
    notes: "Use the house as the emotional base for the counterfactual.",
  },
  {
    takeId: "T14",
    assets: [
      "images/Leco-d-italia.jpg",
      "images/Portrait_of_Alexander_Graham_Bell.jpg",
      "images/Drawing by Alexander Graham Bell, 1876..jpg",
    ],
    labels: [
      "Italian press / Meucci image",
      "Alexander Graham Bell portrait",
      "Bell at long-distance line opening",
    ],
    notes: "Crossfade Meucci to Bell, then end on Bell's drawing.",
  },
  {
    takeId: "T15",
    assets: [
      "images/Meucci.jfif",
      "images/Garibaldi_Memorial,_Tompkins_Avenue,_corner_Chestnut,_Staten_Island_(NYPL_b13668355-482657).jpg",
      "images/H.Res.269 text.jpeg",
    ],
    labels: [
      "Antonio Meucci portrait",
      "Garibaldi Memorial / cottage, 1937",
      "H.Res. 269 text",
    ],
    notes: "Keep the ending restrained and quiet.",
  },
  {
    takeId: "T16",
    assets: [
      "images/Leco-d-italia.jpg",
      "images/Garibaldi_meucci_house_2008_07_20.jpg",
    ],
    labels: [
      "Italian press / Meucci image",
      "Garibaldi-Meucci House exterior",
    ],
    notes: "Hold the house briefly, then transition into the dedicated ERASED end card.",
  },
] as const;

export const EP01_AUDIO_NOTES = [
  "Record section by section instead of in one pass.",
  "Aim for 155-160 words per minute with restrained emphasis.",
  "Keep intentional pauses after the caveat expires, after Meucci's death, and after the congressional quote.",
  "Use a low ambient bed under most of the piece and drop to near-silence after the death line.",
  "Use the rotary phone motif only at the open and close so it feels intentional.",
  "T08, T09, and T16 carry extra editorial tail room so their closing holds do not clip.",
] as const;

const WORDS_PER_MINUTE = 157;
const FPS = 25;
const EP01_EDITORIAL_TAIL_PADDING: Partial<Record<keyof typeof EP01_TAKES, number>> = {
  T08: 20,
  T09: 48,
  T16: 208,
};

export const takeDurationInFrames = (takeId: keyof typeof EP01_TAKES) => {
  const text = EP01_TAKES[takeId];
  const words = text.trim().split(/\s+/).length;
  const seconds = Math.max(4.5, (words / WORDS_PER_MINUTE) * 60 + 0.9);
  return Math.round(seconds * FPS) + (EP01_EDITORIAL_TAIL_PADDING[takeId] ?? 0);
};

/**
 * Return the duration of a take in frames, preferring transcript-derived
 * timing when available. Falls back to the WPM estimate from
 * `takeDurationInFrames` when no transcript is loaded.
 *
 * Importing this from `ep01-transcripts.ts` would create a circular
 * dependency, so we accept the transcript duration getter as a parameter.
 */
export const transcriptTakeDurationInFrames = (
  takeId: keyof typeof EP01_TAKES,
  transcriptDurationSeconds: number | null,
): number => {
  if (transcriptDurationSeconds !== null && transcriptDurationSeconds > 0) {
    // Transcript duration is raw speech time — add padding for editorial
    // breathing room and tail holds (same tail padding as WPM path).
    const padding = EP01_EDITORIAL_TAIL_PADDING[takeId] ?? 0;
    const padded = transcriptDurationSeconds + 1.2 + padding / FPS;
    return Math.round(padded * FPS);
  }
  // Fallback to WPM estimate
  return takeDurationInFrames(takeId);
};
