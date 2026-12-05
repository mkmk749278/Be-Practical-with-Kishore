# Treatment · lch-prachand (5–6 DEC 2026, overnight build)

The owner's brief for the picture (5 DEC, ~11:25 PM IST): "same as narration use freshness in visuals to meet
cinematic level". This film looks like no earlier film (PLAYBOOK §5.2a).

## What the last films looked like (set aside)
| Film | Look | Recurring device |
|---|---|---|
| grid-7pm | dusk sodium orange on deep blue | drawings on a control-room desk and a plant drawing sheet |
| india-chip-fab-wall | lithography amber, violet light | the fab's colours, steel and glass |
| carrier-catapult | sea daylight, warm brass | history on a drafting table; cutaways lit on a steel inspection plate |
| arjun-tank | Thar sand, warm steel | the same drafting table and inspection plate |
**Not used here:** desks, drafting tables, documents lying on a surface, the steel inspection plate, warm brass and amber
as the base, the brass odometer and the "stamp" place-and-date card.

## The look: thin air
- **Light:** high-altitude light. Hard white sun, cobalt sky deepening toward the top of the frame, black rock, blue
  snow shadow. The sky gets darker as the film climbs: the grade's sky saturation and the vignette follow the spoken
  height. Sea level (Marina Beach) is the one soft, humid, warm, hazy scene, and the contrast is the point.
- **Warmth only from people and the sun's edge:** faces, the sunrise gold of the open and the close. Kargil 1999 is cold
  and still: the Drass memorial in a slow push, desaturated.
- **No drawn paper.** Everything made sits in the air itself: thin white lines and particles in the sky over real
  footage and photographs, as if drawn on the canopy glass.

## The spine on screen: the altitude tape
A pilot's altitude tape, a thin vertical scale on the left edge, is the film's one recurring graphic. It rolls with
every height the voice speaks:
- "Five thousand one hundred and forty metres": the tape runs up and stops at 5,140, and the number holds large for a
  beat (≥ 44 px).
- "Zero metres": the tape falls fast to 0 while the picture cuts to the sea.
- 4,100 and 4,800 rise in step with the story; "once more" returns the tape to 5,140 for the ending.
It replaces chapter cards: there are no chapter titles.
**One small clear mark only:** a 0–6,000 m scale with ticks every 500 m and the number box. It never covers faces.

## The motif: the breath
- Seen as air particles, fine white motes in the frame. Their density is the true ISA ratio for the height on the tape
  (P09/P26, OUR CALCULATION): full at Marina Beach, six in ten at 5,000 m. At sea level they're thick and drift slowly;
  up high they're sparse and fast.
- Heard as a real breath (CC0) at the open, on Marina Beach, on the Leh stairs and before the saying, with the rotor's
  low thud under it.
- **True silence once:** after "Sergeant Raj Kishore Sahu", 1.8 s. The rotor stops and only the wind is left.

## Made shots (2–3; Three.js in Remotion, our animation, no generative AI)
- **M1, the breath and the blade (about 14 s, 0 m → 5,000 m):** a four-blade rotor disc seen from below and to the
  side, sweeping through a field of particles that it pushes down (the downwash drawn as streaks). The tape climbs,
  the particles thin to six in ten, the downwash streaks weaken, the blade pitch steepens ("bite harder"). Label OUR
  ILLUSTRATION.
- **M2, the engine starving (about 8 s):** a turboshaft drawn as a clean silhouette; particles flow into the intake,
  fewer at height, and the flame core shrinks; "less air in, less power out". The same particle field as M1.
- **M3, the cruelty of height:** a power-needed curve rising against a power-available curve falling, crossing as the
  tape climbs; cargo (fuel, gun, rockets) drops onto the needed curve and pushes the crossing lower. Real numbers
  aren't given in the narration, so the curves have no scale: ILLUSTRATION.
*Why Three.js, not Blender, for the made shots:* these are particle fields and diagrams, not photoreal objects. The
real helicopter is always real footage (HAL, DD India, IAF, Commons), so no photoreal render is needed and no Modal
spend is involved.

## The real picture (footage first)
- **Drive `footage/`:** DD India's *Defence Dynamics* (01), DD India's Vayu Shakti 2026 sortie (02), Pillai's farewell
  film (03), Pillai's 2021 interview (04), DRDO HELINA firing (05, 06; HELINA is fired from the ALH, so it's labelled
  that way), Aero India 2023 display (07), the Jodhpur induction on OTV (08, ≤ 5 s, credited).
- **Commons (GODL-India and CC):** the TD-1 first flight, TD-2, Jodhpur induction stills, the 156-order signing, Army
  high-altitude firing, the Kargil War Memorial at Drass, an Mi-17 and an Mi-35 of the IAF, Marina Beach, Leh airport,
  the Banihal road.
- **Maps:** the official India boundary (`lib/remotion/map`) in the same cobalt and white, pins with names as the voice
  says them: Drass, Banihal, Srinagar, Chennai, Leh, Siachen, Bengaluru, Jodhpur, Tumakuru, Porbandar. A world arc
  from India to Albania for the 1999 cut.

## Type
White on the cobalt; one family (the brand's serif for names and quotes), sized for the family TV (≥ 44 px for what the
voice points to). Pillai's words appear as he's quoted, line by line, on the snow footage, as if breathed onto cold
glass: they fog in and clear.

## Sound palette
Wind at altitude, breath, the rotor's low thud (it speeds up as the helicopter lifts at Bengaluru), turbine spool, sea
and gulls at Marina Beach (the one warm sound), a Jodhpur crowd and band (≤ 3 s), a factory's air tools at Tumakuru,
one true silence. The music is a thin, high, sustained bed: strings and air, no drums until Jodhpur, which gets one
quiet pulse.

## Honesty labels
OUR ILLUSTRATION (M1–M3), OUR CALCULATION (the breath ratios, ₹400 cr each, the metres), ILLUSTRATIVE FOOTAGE (any
stock of Marina Beach or Leh), HELINA FIRED FROM ALH (05/06), credits on news clips (OTV, DD India).

## Decisions log
- 5 DEC night: no chapter cards; the altitude tape carries the structure.
- 5 DEC night: the made shots are Three.js (no Modal); the real helicopter is always footage.
