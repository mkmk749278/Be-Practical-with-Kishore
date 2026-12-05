# Footage index · lch-prachand (scrubbed by Claude, 5–6 DEC 2026)

Whole videos are in Drive `English/lch-prachand/footage/` (`assets/yt/fetched.csv`). `tools/shot_sheets.py` cut them into
shots, and Claude read the sheets one by one (sheets are in the gitignored `assets/shots/`). The clips that are used are
in `media/clips.tsv` and are cut by `tools/prep_clips.py`. Each use is ≤ 5 s and credited on screen and in
`media_manifest.csv`.

| Code | Video | Use |
|---|---|---|
| 01 | DD India, *Defence Dynamics*: "The Indian-made LCH Prachand", `c6QQU1Wv8c4`, 28:35 | **the main source.** A burned-in band runs below y≈860 and an IAF crest sits top right: **crop `1508:848:206:0`**, then scale to 1920×1080. |
| 02 | DD India: the President's sortie at Jaisalmer, `NwHFx_IjR8Y` | not used: the news lower third and ticker cover a third of the frame |
| 03 | Pillai's last display, fan tribute (Praneeth Franklin), `QKRU0LbeRNE` | **not used**: a fan upload with a watermark, and his last display was in an LUH. Transcript read: it doesn't confirm P16 |
| 04 | "An Evening with Wg Cdr Unni Pillai", Tarmak Media House, `8IMMNPk1720` | not used (a creator's interview; Pillai's face is not shown, by choice) |
| 05 | HELINA trial, a **GKToday re-upload** of DRDO footage, `DfSLC6GDZsw` | **dropped**: a third-party re-upload, not DRDO's channel |
| 06 | HELINA firing, Delhi Defence Review, `stoxwJw78ok` | not used (third party) |
| 07 | HAL helicopters at Aero India 2023, `S-6Z6G8jTOI` | not used (static LUH and Rudra) |
| 08 | OTV news: Rajnath Singh's sortie at Jodhpur, `BPEkv3Avb9s` | ≤ 4 s each, credited "VIDEO: ODISHA TV". The OTV watermark stays. Some shots carry an ad band: use only 08@30–34 and 08@157–161 |

## Keepers by idea (01#shot, seconds in the source)
- **LCH over the snowy Himalaya** (the hero; tagged "LCH IN THE HIMALAYA · FILE", never "Siachen 2015"): #111
  502–520, #147 648–666, #172 758–766.
- **On the Jodhpur apron:** #17, #19–21 (19–21 are the **ALH Dhruv**, so they're tagged that way), #31–32,
  #128–129 (lift-off).
- **Flying:** #23–27, #132–140, #144, #182, #184, #195, #200 (the red top bar is cropped `1440:810:240:40`), #264–268.
- **Pilots:** #29 and #127 walking; #96–98 hands; #104, #107, #112, #169, #171, #173, #215, #217, #233 helmeted faces
  (IAF crews, never named as Pillai or Nair).
- **Old fleet (Kargil, tagged FILE):** Mi-35 #66; Mi-17 #55–57 (mountains), #67, #69 (a dusty landing).
- **HAL factory, Tumakuru:** #73–75, #121–122 assembly; #120 and #254 "HAL HELICOPTER FACTORY TUMKUR" sign.
- **Air Chief V.R. Chaudhari** #118 (ANI bug: credited "DD INDIA / ANI").
- **Details:** #81–90 (rockets, gun, roundel).

**Drop list:** #12 (Chinook), #16 and #18 (Apaches), #148–163 (T-129 and Z-10, foreign types), the studio anchor (#137),
graphics and title cards, the PM shots, #192–193 (a red bar across the top).

## Gaps and how they're filled
| Beat | Filled with |
|---|---|
| Kargil 1999 (no footage of that day) | the Drass valley and the Kargil War Memorial (Commons, CC BY-SA), the drawn "four in trail" (OUR ILLUSTRATION) |
| Siachen landing, Sept 2015 | DD India's LCH over the Himalaya, tagged as file footage |
| Marina Beach by day, Leh, Task Force Hawk in Albania, the TD-1 / Aero India LCH | Commons (fetching; rate-limited on 5–6 DEC) |
| Pillai | his name on glass over cockpit hands; his face is never shown |
