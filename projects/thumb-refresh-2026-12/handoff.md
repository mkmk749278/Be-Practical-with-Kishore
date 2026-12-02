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

## Result (2 DEC, about 1:15 PM IST)
Gemini delivered 15 images at 12:48 PM IST (reply: `handoff/from_gemini.docx` in Drive). 14 carried the sparkle mark at
the same place (centre 1256,648 on 1376x768); one (india-own-ai challenger 2) had none. `scripts/thumb_finish.py` now
uses the measured alpha template (`config/gemini_mark_alpha.png`) at that fixed place and undoes the overlay; every
corner was checked by eye at 100%. Finished JPGs: Drive `English/thumb-refresh-2026-12/thumbnails/final_1280x720/`.

| Film | Live now (set by API) | Why this one | Kept for Test & Compare |
|---|---|---|---|
| matsya-6000 | `3 INSIDE` (main) | shows the mystery object, the sphere opened, bright hall, no dark sea | ONE WELD, 6 KM DOWN |
| india-own-ai | `METER RUNNING` (challenger 2) | the viewer's own life: a man of 60+ at home paying per word | RENTED BRAIN; HINDI COSTS MORE **rejected**: Gemini's Hindi script is garbled |
| kavach-railway-reality | `FALSE GREEN` (main) | bright sunrise, the signal and the train read at 168 px | AUTO BRAKE?, NOT ENOUGH |
| jet-engine-paradox | `HARDER THAN MOON` (main) | the Moon and the hot part in one frame, warm | ONE BLADE (clean blade, best challenger), NO ENGINE (repeats the title) |
| phwr-700 | **not set**: a Studio Test & Compare is running (API 403) | | 1974 (new), THEY LEFT, 306 TUBES |

`live_thumbnails_02DEC.jpg` is the four as YouTube now serves them.

## Owner's verdict on version 1 (2 DEC, about 1:10 PM IST): rejected
"Not good": too calm and safe next to the owner's own Gemini thumbnail (Margin of Error's ONE FACTORY) and our hits.
The brief was at fault: it banned danger, drama, Indian markings and the lit-up missing part, the very things the
winners share (Tejas 57k "30 FIGHTERS ZERO ENGINES", Arjun 18k "NO ENGINE", carrier 31k "NO CATAPULT"). The previous
thumbnails were put back by the API at about 1:15 PM IST (Kavach's with its Gemini mark removed). Version 2 request
pushed 1:20 PM IST: **Gemini plans each thumbnail for click-through itself** (owner's answer), inside the hard lines
only. The v1 images stay in Drive as challengers.

## Version 2: live (2 DEC, about 1:55 PM IST, owner approved)
Gemini planned all 15 itself (Drive `thumbnails/v2/`, finished in `v2_final_1280x720/`). Owner approved my picks and
the API set them; YouTube serves all four (checked 1:57 PM IST).

| Film | Live now | Rejected and why |
|---|---|---|
| india-own-ai | `PAYS TWICE` (v2_01) | v2_03 "HIDDEN AI TAX": an India outline map that isn't the official boundary; "tax" reads as a government levy |
| jet-engine-paradox | `MOON YES. JET NO.` (v2_02) | v2_01 "WHY NO ENGINE?" repeats the title |
| kavach-railway-reality | `NOT EVERY` (v2_01) | v2_02 "BLIND SPOT" pictures a broken rail Kavach misses: not confirmable (no facts file) |
| matsya-6000 | `3 INSIDE 6 KM` (v2_02) | |
| phwr-700 | not set: a Test & Compare is running. Recommended challenger for the owner in Studio: `ABANDONED 1974` (v2_01) | |

What made v2 work (for the playbook): the failure in the frame, night or glow light, Indian markings, a glowing
callout on the missing thing, 2–4 words stating the contradiction.

## Open
- Margin of Error's v2 request was not done by Gemini yet (separate channel, separate request).
- Read Studio CTR for the four at 7 days (9 DEC) against the 7 days before 2 DEC.
- PHWR: the owner decides in Studio: end the running test and upload the new `phwr-700_thumb_01_main.jpg` (1974), or
  let the test finish and leave it.
- Read Studio CTR for the four at 7 days (9 DEC) against their last 7 days before 2 DEC.

## Steps (done)
1. Done: Gemini `thumbnail` request pushed (`handoff/to_gemini.md`), [GEMINI-HANDOFF] email sent at 12:39 PM IST.
2. Next: pull the 15 images from Drive `English/thumb-refresh-2026-12/thumbnails/`, `scripts/thumb_finish.py` each
   (mark removal, 16:9, 1280x720), check words and the empty corner, `thumb_feed.py` at 168 px, pick one per film.
3. Set the five mains with the API, keep the challengers in Drive for Test & Compare, record them here.
