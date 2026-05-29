import os
import pathlib
import json
import requests

DEFAULT_VOICE_ID = "onwK4e9ZLuTAKqWW03F9"
MODEL_ID = "eleven_multilingual_v2"
OUTPUT_FORMAT = "mp3_44100_128"

TAKES = {
    "T01": "In December 1871, an Italian immigrant on Staten Island filed a patent caveat for a device designed to carry the human voice through a wire using electrical current. Later accounts said he had worked on versions of it for years, demonstrated it to New York's Italian community, and seen his progress described in an Italian-language newspaper. But he was broke. After a ferry explosion left him injured, some of his equipment was reportedly sold off while he recovered. He could not afford the full patent. So he filed a caveat instead. A temporary claim. Ten dollars a year to maintain.",
    "T02": "In 1874, he could not pay even that. The caveat expired. Two years later, Alexander Graham Bell received the patent that made him famous. The man whose supporters believed he got there first died poor, in 1889, in the same house on Staten Island. His name was Antonio Meucci. And this is the story of how ten dollars, a language barrier, and a very convenient loss of evidence helped erase him from one of the most important inventions in modern history.",
    "T03": "Antonio Meucci was born in Florence in 1808. By his twenties, he was working as a stage technician at the Teatro della Pergola, building practical communication systems to coordinate performances. In 1835, he and his wife Ester left Italy for Cuba, where he worked at Havana's Gran Teatro de Tacon. He moved restlessly from one technical problem to another: mechanics, electroplating, water systems, whatever needed solving.",
    "T04": "The turning point appears to have come through electromedicine. In the late 1840s, Meucci experimented with mild electrical treatments for pain. Later retellings say that during one session, he believed he heard a patient's voice travel through a wire from another room. Whether that moment happened exactly as described or not, one thing is clear: Meucci became convinced that speech could be transmitted electrically, and he spent years trying to make that idea work.",
    "T05": "In 1850, the Meuccis moved to New York and settled on Staten Island. Antonio opened a candle factory, and for a while it funded the experiments he cared about most. Over the next two decades, sources sympathetic to Meucci said he built more than thirty versions of what he called the teletrofono. By the mid-1850s, he is said to have connected his basement workspace to his wife's bedroom upstairs so she could call for help when arthritis left her unable to move easily.",
    "T06": "By 1860, Meucci had reportedly demonstrated versions of the device to members of New York's Italian community. What he did not have was money. His business struggled. His English was limited. And in 1871, the ferryboat Westfield exploded while he was aboard. He was badly injured. During his recovery, some of his equipment was reportedly sold for six dollars. If true, some of the physical evidence of his work disappeared before the patent fight even began.",
    "T07": "In December 1871, Meucci filed a patent caveat. Not a full patent. Just a notice of intent. A way of saying: I am working on this idea, and I want my claim on record. Around the same time, Meucci later said he submitted technical materials to Western Union in hopes of arranging a demonstration over their wires. He waited. He followed up. No demonstration happened. And when he later asked for the materials back, he said he was told they had been lost.",
    "T08": "His caveat expired in 1874 because he could not afford to renew it. Then, on March 7, 1876, Alexander Graham Bell received patent number 174,465 for transmitting vocal sound telegraphically. That does not prove theft by itself. But it does explain why Meucci's supporters believed the system had closed around him at exactly the wrong moment.",
    "T09": "Meucci did not stay silent. He protested publicly, gathered affidavits, and tried to assert that his work had come first. In the 1880s, litigation around Bell's patent empire intensified. In 1885, the U.S. government moved against Bell's patent interests on allegations of fraud and misrepresentation. That alone tells you how contested the telephone story had become.",
    "T10": "But Meucci was fighting from underneath. He had limited English. He lacked money. His original equipment was gone. The story he needed to prove depended on incomplete records, missing materials, and memories from years earlier. The legal fight dragged on. There were moments when it seemed possible that priority and fraud would be tested more fully. Meucci died on October 18, 1889, before anything like a final personal vindication arrived. And after his death, Bell's place in history held.",
    "T11": "On June 11, 2002, the United States House of Representatives passed House Resolution 269, recognizing Antonio Meucci's life and achievements and acknowledging his work in the development of the telephone. The key line was this: if Meucci had been able to pay the ten-dollar fee to maintain the caveat after 1874, no patent could have been issued to Bell.",
    "T12": "That is not the same as a court ruling naming Meucci the sole inventor of the telephone. But it is still extraordinary. Congress was acknowledging that poverty may have been one of the decisive forces in who got remembered and who got erased. Ten days later, the Canadian Parliament answered with its own motion praising Bell. Nothing changed in practice. Bell remained the famous name. Meucci remained a footnote.",
    "T13": "Here is the question this channel exists to ask: what would the world look like if Antonio Meucci had ten dollars? Not investment. Not political protection. Ten dollars. If he had renewed that caveat, Bell's path might have looked very different. The technology still would have emerged. But the credit might have gone elsewhere. The wealth might have gone elsewhere. The mythology of invention might have gone elsewhere.",
    "T14": "And that is why this story matters. Because it is not only about whether Meucci anticipated the telephone. It is about what happens when an inventor lacks money, influence, fluency, and institutional protection. History does not always remember the first person who reaches for an idea. It often remembers the person who can formalize it, finance it, defend it, and make the world accept it.",
    "T15": "Antonio Meucci spent years working on long-distance voice transmission. He filed a legal claim. He fought to be heard. And by the time the modern world settled on its chosen inventor, his name had been pushed to the edge of the story. That is how erasure works. Sometimes not through drama, but through paperwork. Through cost. Through lost records. Through a system that rewards the better funded side.",
    "T16": "This is ERASED. Every episode investigates a person, a discovery, or a civilization pushed to the edge of the historical record. If you want the next investigation, it's waiting for you now.",
}


def main() -> None:
    api_key = os.environ.get("ELEVENLABS_API_KEY")
    if not api_key:
        raise SystemExit("Set ELEVENLABS_API_KEY before running this script.")

    voice_id = os.environ.get("ELEVENLABS_VOICE_ID", DEFAULT_VOICE_ID)

    out_dir = pathlib.Path("public") / "ep01" / "audio"
    out_dir.mkdir(parents=True, exist_ok=True)

    manifest = []

    for take_id, text in TAKES.items():
        response = requests.post(
            f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}",
            params={"output_format": OUTPUT_FORMAT},
            headers={
                "xi-api-key": api_key,
                "Content-Type": "application/json",
            },
            json={
                "text": text,
                "model_id": MODEL_ID,
                "voice_settings": {
                    "stability": 0.45,
                    "similarity_boost": 0.8,
                },
            },
            timeout=120,
        )
        if not response.ok:
            detail = response.text[:1000]
            raise SystemExit(
                f"ElevenLabs request failed for {take_id} with status "
                f"{response.status_code} using voice {voice_id}.\n{detail}"
            )

        output_file = out_dir / f"{take_id}.mp3"
        output_file.write_bytes(response.content)
        manifest.append({"takeId": take_id, "file": str(output_file), "chars": len(text)})
        print(f"Generated {output_file}")

    manifest_path = out_dir / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"Wrote {manifest_path}")
    print(f"Voice used: {voice_id}")


if __name__ == "__main__":
    main()
