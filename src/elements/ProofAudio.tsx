import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

type TakeId =
  | "T01"
  | "T02"
  | "T03"
  | "T04"
  | "T05"
  | "T06"
  | "T07"
  | "T08"
  | "T09"
  | "T10"
  | "T11"
  | "T12"
  | "T13"
  | "T14"
  | "T15"
  | "T16";

type Cue = {
  readonly from: number;
  readonly src: string;
  readonly volume: number;
};

const ambientBedFor = (takeId: TakeId): Cue[] => {
  const documentary = "ep01/audio/investigative documentary.mp3";
  const drone = "ep01/audio/investigative cinematic drone.mp3";

  switch (takeId) {
    case "T01":
    case "T02":
    case "T07":
    case "T08":
    case "T11":
    case "T12":
      return [{ from: 0, src: documentary, volume: 0.045 }];
    case "T06":
    case "T09":
    case "T10":
      return [{ from: 0, src: drone, volume: 0.05 }];
    case "T13":
    case "T14":
    case "T15":
    case "T16":
      return [{ from: 0, src: documentary, volume: 0.035 }];
    default:
      return [{ from: 0, src: documentary, volume: 0.04 }];
  }
};

const cuesFor = (takeId: TakeId): Cue[] => {
  switch (takeId) {
    case "T01":
      return [
        { from: 0, src: "ep01/audio/paper shuffling crinkling crisp.wav", volume: 0.14 },
        { from: 176, src: "ep01/audio/Traditional-stamp.wav", volume: 0.46 },
        { from: 244, src: "ep01/audio/air whoosh.wav", volume: 0.14 },
      ];
    case "T02":
      return [
        { from: 18, src: "ep01/audio/Traditional-stamp.wav", volume: 0.44 },
        { from: 150, src: "ep01/audio/air whoosh.wav", volume: 0.14 },
        { from: 352, src: "ep01/audio/low cinematic hit.mp3", volume: 0.065 },
      ];
    case "T03":
      return [
        { from: 0, src: "ep01/audio/air whoosh.wav", volume: 0.13 },
        { from: 238, src: "ep01/audio/Typewriter key.wav", volume: 0.05 },
      ];
    case "T04":
      return [
        { from: 136, src: "ep01/audio/air whoosh.wav", volume: 0.14 },
        { from: 418, src: "ep01/audio/low cinematic hit.mp3", volume: 0.05 },
      ];
    case "T05":
      return [
        { from: 126, src: "ep01/audio/air whoosh.wav", volume: 0.14 },
        { from: 210, src: "ep01/audio/Traditional-stamp.wav", volume: 0.4 },
      ];
    case "T06":
      return [
        { from: 0, src: "ep01/audio/low cinematic hit.mp3", volume: 0.065 },
        { from: 128, src: "ep01/audio/paper shuffling crinkling crisp.wav", volume: 0.07 },
        { from: 430, src: "ep01/audio/Traditional-stamp.wav", volume: 0.38 },
      ];
    case "T07":
      return [
        { from: 0, src: "ep01/audio/paper shuffling crinkling crisp.wav", volume: 0.12 },
        { from: 154, src: "ep01/audio/air whoosh.wav", volume: 0.12 },
        { from: 390, src: "ep01/audio/Traditional-stamp.wav", volume: 0.35 },
      ];
    case "T08":
      return [
        { from: 18, src: "ep01/audio/Traditional-stamp.wav", volume: 0.42 },
        { from: 156, src: "ep01/audio/air whoosh.wav", volume: 0.13 },
        { from: 452, src: "ep01/audio/low cinematic hit.mp3", volume: 0.065 },
      ];
    case "T09":
      return [
        { from: 0, src: "ep01/audio/paper shuffling crinkling crisp.wav", volume: 0.1 },
        { from: 138, src: "ep01/audio/air whoosh.wav", volume: 0.12 },
        { from: 394, src: "ep01/audio/low cinematic hit.mp3", volume: 0.065 },
      ];
    case "T10":
      return [
        { from: 0, src: "ep01/audio/paper shuffling crinkling crisp.wav", volume: 0.1 },
        { from: 126, src: "ep01/audio/air whoosh.wav", volume: 0.13 },
        { from: 374, src: "ep01/audio/low cinematic hit.mp3", volume: 0.06 },
      ];
    case "T11":
      return [
        { from: 0, src: "ep01/audio/paper shuffling crinkling crisp.wav", volume: 0.12 },
        { from: 40, src: "ep01/audio/Traditional-stamp.wav", volume: 0.4 },
        { from: 98, src: "ep01/audio/low cinematic hit.mp3", volume: 0.055 },
      ];
    case "T12":
      return [
        { from: 0, src: "ep01/audio/paper shuffling crinkling crisp.wav", volume: 0.1 },
        { from: 108, src: "ep01/audio/Traditional-stamp.wav", volume: 0.35 },
        { from: 254, src: "ep01/audio/air whoosh.wav", volume: 0.12 },
      ];
    case "T13":
      return [
        { from: 0, src: "ep01/audio/air whoosh.wav", volume: 0.1 },
        { from: 254, src: "ep01/audio/low cinematic hit.mp3", volume: 0.045 },
      ];
    case "T14":
      return [
        { from: 142, src: "ep01/audio/air whoosh.wav", volume: 0.12 },
        { from: 372, src: "ep01/audio/low cinematic hit.mp3", volume: 0.045 },
      ];
    case "T15":
      return [
        { from: 0, src: "ep01/audio/paper shuffling crinkling crisp.wav", volume: 0.07 },
        { from: 318, src: "ep01/audio/air whoosh.wav", volume: 0.1 },
      ];
    case "T16":
      return [
        { from: 0, src: "ep01/audio/ringtone-1960s-office-phone.wav", volume: 0.03 },
        { from: 46, src: "ep01/audio/rotary-phone-pick-up-and-hang-up-hard.wav", volume: 0.065 },
      ];
    default:
      return [];
  }
};

export const ProofAudio: React.FC<{
  readonly takeId: TakeId;
  readonly includeAmbientBed?: boolean;
}> = ({ takeId, includeAmbientBed = true }) => {
  const layers = [
    ...(includeAmbientBed ? ambientBedFor(takeId) : []),
    ...cuesFor(takeId),
  ];

  return (
    <>
      {layers.map((cue, index) => (
        <Sequence key={`${takeId}-${cue.src}-${cue.from}-${index}`} from={cue.from}>
          <Audio src={staticFile(cue.src)} volume={() => cue.volume} />
        </Sequence>
      ))}
    </>
  );
};
