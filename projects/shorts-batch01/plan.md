# Shorts Batch 01: two a day for three days (owner, 4 DEC 2026)

**Owner's decisions (4 DEC, 2:00 PM IST):** two Shorts a day at **8:30 AM and 4:30 PM IST** (changed by the owner, 4 DEC, from 8:00 AM and 7:30 PM: commute hours, when people scroll Shorts; start the same day, the first at 5:30 PM because 4:30 PM had passed); bank **six** before the
first goes out, then judge at 48 hours; the owner records all six takes in the ElevenLabs app in one sitting.
**Why two a day:** subscribers. Shorts convert at about 16 per 1,000 views against about 2 for long films (November,
`short-three-questions/brief.md`). The two slots are 11.5 hours apart, so each Short gets its own 6 to 24 hour seed window.

## The spec we follow (Gemini, `shorts_batch01_channel_sub_spec.pdf`, 4 DEC), and what we changed
Kept: 9:16, 1080×1920 at 60 fps; 32–38 s; one spoken call to action (subscribe) and the Related Video set silently
in Studio; no logo outro (end on the last word, 0.3 s tail at most); a framing change every 2.5–3.5 s, reframed from
our released films; captions of 3–4 words, Inter Tight 800, at least 68 px, inside Y 62–74% and X 8–82%; the
SUBSCRIBE pill on the word "subscribe" from `timing.json`; Akash v4, Resemble Enhance, −14 LUFS / −1.5 dBTP, music
22–24 dB under the voice; the 48-hour rule: keep a format over 70% "stayed to watch" and at least 5 subscribers per
1,000 views, drop one under 60%.

Changed, with the reason:
1. **The jet-engine and rare-earth Shorts move to Batch 02.** Both films came from the old `Creator` repo, so their
   `claims.csv` files were lost (`docs/RECOVERY_2026-11-23.md`), and Gemini's scripts carry lines we can't source.
   Jet engine: "only a handful of nations have cracked the metallurgy" has to be checked against DRDO's own blade
   work; "Kaveri powers unmanned testbeds" is garbled; "thirty Tejas waiting" needs the December count.
   Rare earths: "seven million tonnes of sands" mixes up oxide reserves with beach sand; India already separates
   rare earths (the missing step is metal and magnet making); "fighter radar on Chinese magnets" is unsourced.
   They come back after a fresh fact-check at max effort.
2. **The carrier script is rewritten.** "D-R-D-O is building an electric catapult from scratch in Pune" goes further
   than the record (a lab launcher for payloads up to 400 kg, aimed at a *future* carrier: carrier C32, C34). Said next
   to Vikrant, it suggests Vikrant gets one, which our own film says she can't (C19).
3. **Six Shorts from our three verified films, two each, in two hook styles:** a **paradox** (a number against an
   expectation) and a **moment** (a dated, real scene with Indian people at work). The 48-hour numbers then tell us
   which style wins, not just which topic.
4. **One closing line on all six:** "If you want the real reasons without the noise, subscribe to Be Practical with
   Kishore." One call to action that names the channel. The spec's "No politics, no hype" refrain is dropped: it says
   what we aren't, and the scripts already show what we are.

## The six and the schedule (IST; contingent on the owner approving the cuts by Sat 5 DEC evening)
| Slot | When | Short | Style | Silent Related Video |
|---|---|---|---|---|
| 1 | Fri 4 DEC 5:30 PM | `s1-carrier-1961` India Had a Carrier Catapult in 1961. Why Not Now? | paradox | carrier `7n1ECxfW-2o` |
| 2 | Sat 5 DEC 8:30 AM | `s4-mohali-fire` The Night India's Chip Factory Burned | moment | chip `xdbS5nnQeFQ` |
| 3 | Sat 5 DEC 4:30 PM | `s2-vikrant-boiler` Vikrant Went to War With a Cracked Boiler | moment | carrier `7n1ECxfW-2o` |
| 4 | Sun 6 DEC 8:30 AM | `s3-chip-28nm` Did India Buy Old Chip Technology? | paradox | chip `xdbS5nnQeFQ` |
| 5 | Sun 6 DEC 4:30 PM | `s5-canada-walkout` Canada Walked Out. India Finished the Reactor. | paradox | phwr `0BgAi3dGfl0` |
| 6 | Mon 7 DEC 8:30 AM | `s6-kakrapar-tubes` A Reactor Leaked. India Replaced Every Tube. | moment | phwr `0BgAi3dGfl0` |

Each style runs once in each slot, morning and evening. If the cuts slip, every slot moves together; never two Shorts
less than 6 hours apart, never a Short within 6 hours of a long film's release (grid-7pm).

**Upload:** `scripts/yt_upload.py projects/shorts-batch01/<short> short.mp4 --publish-at <publish_at>` (Private until
then). The API can't set a Shorts Related Video or the cover frame: the owner sets both in Studio after the upload.
YouTube API quota: an upload costs 1,600 of 10,000 units a day, so six uploads in one day fit, with room for captions.

**48-hour reads:** Sun 6 DEC 5:30 PM (slot 1) through Wed 9 DEC 8:30 AM (slot 6), from the owner's Studio
screenshots ("stayed to watch", subscribers gained, views). Batch 02 (jet engine, rare earths and the winning style)
has to be built by Mon 7 DEC 4:30 PM to keep two a day; if not, a gap of a day costs nothing.

## Risks
- **The owner is the bottleneck:** six scripts, six takes, six cuts to approve. One sitting for each.
- **Two a day splits the channel's seed impressions** (Gemini's own warning). The 48-hour rule decides; fall back to one
  a day if "stayed to watch" sits under 60%.
- **Gemini says paid Promote subscribers don't count toward the Partner Programme.** Not verified by us; it doesn't
  change this batch, but check it before any more money goes into ads.
- **Freeze** titles, thumbnails and descriptions on promoted Shorts A and B while their ads run.
