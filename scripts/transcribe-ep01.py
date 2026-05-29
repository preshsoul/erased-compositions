"""
transcribe-ep01.py
Transcribe EP01 narration takes T01-T16 using whisper-timestamped.
Reads MP3s from public/ep01/audio/, writes per-take JSON to
public/ep01/transcripts/ matching the EpisodeTranscript shape in
src/types/ep01-transcript.ts.
"""

from __future__ import annotations

import json
import pathlib
import sys

import whisper_timestamped


AUDIO_DIR = pathlib.Path("public") / "ep01" / "audio"
OUT_DIR = pathlib.Path("public") / "ep01" / "transcripts"
MODEL_SIZE = "medium"  # good balance for documentary narration
TAKE_IDS = [f"T{i:02d}" for i in range(1, 17)]


def transcribe_one(take_id: str, model) -> dict | None:
    mp3_path = AUDIO_DIR / f"{take_id}.mp3"
    if not mp3_path.exists():
        print(f"  SKIP {take_id}: file not found at {mp3_path}")
        return None

    print(f"  Transcribing {take_id} ({mp3_path})...")
    result = whisper_timestamped.transcribe(
        model,
        str(mp3_path),
        language="en",
        vad=True,
        detect_disfluencies=False,
    )

    # Build our normalized word list
    all_words: list[dict] = []
    segments: list[dict] = []
    for seg in result.get("segments", []):
        seg_words = []
        for w in seg.get("words", []):
            entry = {
                "text": w["text"].strip(),
                "start": round(w["start"], 3),
                "end": round(w["end"], 3),
                "confidence": round(w.get("confidence", 0.0), 3),
            }
            all_words.append(entry)
            seg_words.append(entry)

        segments.append({
            "text": seg["text"].strip(),
            "start": round(seg["start"], 3),
            "end": round(seg["end"], 3),
            "words": seg_words,
        })

    duration = round(result.get("duration", all_words[-1]["end"] if all_words else 0), 3)

    return {
        "takeId": take_id,
        "language": result.get("language", "en"),
        "durationSeconds": duration,
        "segments": segments,
        "words": all_words,
    }


def main() -> None:
    print(f"Loading whisper model '{MODEL_SIZE}'...")
    model = whisper_timestamped.load_model(MODEL_SIZE)
    print("Model loaded.\n")

    OUT_DIR.mkdir(parents=True, exist_ok=True)

    success = 0
    skipped = 0
    failed = 0

    for take_id in TAKE_IDS:
        try:
            transcript = transcribe_one(take_id, model)
        except Exception as exc:
            print(f"  FAIL {take_id}: {exc}")
            failed += 1
            continue

        if transcript is None:
            skipped += 1
            continue

        out_path = OUT_DIR / f"{take_id}.json"
        out_path.write_text(json.dumps(transcript, indent=2, ensure_ascii=False), encoding="utf-8")
        print(f"    → wrote {out_path} ({len(transcript['words'])} words, {transcript['durationSeconds']}s)")
        success += 1

    print(f"\nDone: {success} transcribed, {skipped} skipped, {failed} failed.")
    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
