# Thumbnail and title refresh, 2 DEC 2026 (owner)

Owner's choices (2 DEC, 12:30 PM IST): new Gemini thumbnails for the **weak long films only**; set **directly by the
API** on films under about 2k views (bigger films get the new image as a Studio Test & Compare challenger instead);
**only broken titles fixed**. The proven films (Tejas, rare earths, carrier, Arjun, medicines, AIP, Tata, $10B chip)
keep their thumbnails. The chip-fab film is frozen in its seed wave.

| Film | Video | Views 2 DEC | Thumbnail | Title |
|---|---|---|---|---|
| phwr-700 | 0BgAi3dGfl0 | 1,003 | new, API | kept |
| matsya-6000 | 0MiWlsXCrPA | 988 | new, API | → "India's Submarine Built for 6,000 Metres" (51 → 40 chars) |
| india-own-ai | nQdwGP4JNkg | 1,110 | new, API (old one showed a real NVIDIA logo) | "…Its Own Al" typo → "AI" |
| kavach-railway-reality | yUJGQqawvxw | 440 | new, API (old one still had the Gemini mark) | → "Why Kavach Won't Stop Every Train Crash" |
| jet-engine-paradox | _4G7-vTadZQ | 1,668 | new, API (old one had a logo and small text) | → "India Landed on the Moon. Why No Jet Engine?" (channel suffix gone) |
| semiconductor (10B) | pDC78qQUWcc | 9,874 | kept | hashtags removed from the title |

Titles changed by the API on 2 DEC (`title_changes.json`); descriptions untouched, tags unchanged (YouTube split
one comma-joined tag into separate tags).

Numbers on the new thumbnails: phwr `1974`, `306` (claims C03, C05); matsya `3`, `6 KM` (locked VO and the title's
design rating). Kavach, AI and jet-engine have no facts file in the repo (made before the rebuild), so their words
carry no number.

## Steps
1. Done: Gemini `thumbnail` request pushed (`handoff/to_gemini.md`), [GEMINI-HANDOFF] email sent at 12:39 PM IST.
2. Next: pull the 15 images from Drive `English/thumb-refresh-2026-12/thumbnails/`, `scripts/thumb_finish.py` each
   (mark removal, 16:9, 1280x720), check words and the empty corner, `thumb_feed.py` at 168 px, pick one per film.
3. Set the five mains with the API, keep the challengers in Drive for Test & Compare, record them here.
