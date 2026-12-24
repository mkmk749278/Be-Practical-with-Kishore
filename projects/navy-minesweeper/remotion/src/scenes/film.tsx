import React from 'react';
import type {Overlay, Part, Shot} from '../Film';
import {Count, Label, Place} from '../parts/kit';
import {Call, Compare, Deal, Doc, EndCard, Form, Gulf, HallShip, Ledger, type LP, MagMine, Outside, Print, Riga, Shock, Slip, SubscribePill, Walk, Words} from '../parts/made';
import {C} from '../theme';
import {DURATION, s0, s1, w0} from '../timing';
import {BucketSketch, ClockPill, Compass, EmptyBerth, EmptyChair, EmptyFolder, Kitchen, Landline, Mandap, Milk, PenWaits, Prow, ShipClock, TwoWalk, Weld} from '../parts/drawn';
import {fly, ft, ILLV, lab, mk, rel} from './common';

// navy-minesweeper, narration v5, told forward (24 DEC), sentence by sentence (ids as in vo/timing.json, 0-based).
const low = (at: number, text: string, sub?: string, color: string = C.ink) => <Label at={at} text={text} sub={sub} x={190} y={sub ? 700 : 745} size={66} color={color} />;
const o = (from: number, to: number, el: React.ReactNode): Overlay => lab(from, to, `o${from}`, el);
const NAVY = 'PHOTO: INDIAN NAVY · GODL-INDIA';
const GSLP = 'PHOTO: GOA SHIPYARD, ANNUAL REPORT 2025-26';
const DR = {tag: ''}; // plainly a drawing
const cap = (t: string) => ({tag: '', credit: t});

const mine: Part = {
	shots: [
		ft(0, 'hero_mine', {hard: true, startAt: 2.1}),
		ft(w0(1, 'waits') - 4, 'hero_mine', {startAt: 9.4}),
		ft(s0(2), 'au_ship'),
		ft(s0(3) - 10, 'ocean'),
		fly(s0(5) - 6, 'goa'),
		ft(w0(5, 'hall') - 6, 'hero_hall'),
		mk(s0(6) - 6, 'hallreal', (d) => <Print dur={d} src="hall_goa.jpg" ar={1.497} w={1230} z={[1.02, 1.14]} />, cap(GSLP)),
		ft(s0(7) - 8, 'hero_hall', {startAt: 6.4}),
	],
	overlays: [
		o(w0(2, 'special') - 6, s0(3) - 14, low(w0(2, 'special') - 6, 'A MINE-HUNTING SHIP', 'this one is Australia’s')),
		o(w0(3, 'India'), s0(5) - 10, <><Label at={w0(3, 'India')} text="INDIA’S NAVY" x={190} y={490} size={66} /><Label at={w0(3, 'none') - 4} text="0" x={190} y={598} size={210} color={C.oursLit} /></>),
		o(w0(5, 'Goa'), w0(5, 'hall') - 10, <Place at={w0(5, 'Goa')} text="Goa" />),
		o(w0(6, 'six') - 16, s0(7) - 14, <Label at={w0(6, 'six') - 16} text="OPEN SINCE 2020" x={960} y={765} size={62} align="center" color={C.oursLit} />),
		o(s0(8), s0(9) - 36, <Label at={s0(8)} text="WHERE’S THE SHIP?" x={190} y={725} size={92} color={C.oursLit} />),
	],
};

const kitchen: Part = {
	shots: [
		mk(s0(9) - 26, 'kitchen', (d) => <Kitchen dur={d} panAt={99999} />, DR),
		mk(s0(11), 'gulf', (d) => <Gulf dur={d} pctAt={rel(w0(11, 'ninety'), s0(11))} ringAt={rel(w0(11, 'narrow'), s0(11))} />),
		fly(s0(12) - 8, 'hormuz'),
		ft(s0(13), 'tanker', {tag: ILLV}),
		ft(s0(14), 'us_deck2', {tag: ILLV}),
		ft(w0(14, 'spent') - 8, 'us_float', {tag: ILLV}),
		ft(s0(15) - 10, 'us_men', {tag: ILLV}),
		ft(s0(16) - 6, 'us_board', {tag: ILLV}),
		mk(s0(17) - 10, 'cylinder', (d) => <Kitchen dur={d} panAt={26} />, DR),
		ft(w0(17, 'because') - 8, 'gascarrier', {tag: ILLV, from: [1.25, 0, 0], to: [1.4, 0, 0]}),
		ft(s0(18) - 8, 'us_wake', {tag: ILLV}),
		ft(w0(19, 'clips') - 8, 'us_reel', {tag: ILLV}),
		ft(s0(20) - 6, 'ng_side', {tag: ILLV}),
		ft(s0(21) - 12, 'goldsea2'),
	],
	overlays: [
		o(w0(12, 'Iran'), s0(13) - 6, low(w0(12, 'Iran'), 'IRAN: SHIPS HIT MINES HERE', 'its claim')),
		o(w0(13, 'American'), s0(14) - 6, low(w0(13, 'American'), 'US MILITARY: “FALSE”', 'on at least one of those stories')),
		o(w0(14, 'months') - 6, s0(15) - 14, low(w0(14, 'months') - 6, 'US MILITARY: MONTHS CLEARING MINES', 'its own account')),
		o(s0(15), s0(16) - 10, <Label at={s0(15)} text="MONTHS" x={190} y={690} size={130} color={C.oursLit} />),
		o(w0(17, 'more'), s0(18) - 12, low(w0(17, 'more'), 'GAS FROM MORE COUNTRIES')),
		o(w0(19, 'clips'), s0(20) - 10, low(w0(19, 'clips'), 'CLIP-ON SWEEPS: INDIA HAS THEM', 'the gear shown is American')),
		o(w0(20, 'ship'), s0(21) - 16, low(w0(20, 'ship'), 'A SHIP BUILT FOR THE JOB', 'this one is Dutch')),
		o(s0(21), s0(22) - 22, <Label at={s0(21)} text="INDIA: 0" x={190} y={660} size={150} color={C.oursLit} />),
	],
};

const KS = w0(26, 'turn') - 300; // our 3D shot in real time: the needle swings about five seconds in
const plastic: Part = {
	shots: [
		mk(s0(22) - 14, 'weldseam', (d) => <Weld dur={d} />, DR),
		mk(s0(24) - 12, 'compass', (d) => <Compass dur={d} />, DR),
		ft(KS, 'hero_kadhai'),
		mk(s0(29) - 8, 'inside', (d) => <MagMine dur={d} kind="inside" labelAt={rel(w0(30, 'explosive'), s0(29) - 8)} />),
		mk(s0(31) - 20, 'steel', (d) => <MagMine dur={d} kind="steel" boomAt={rel(w0(31, 'ordinary'), s0(31) - 20)} />),
		mk(s0(32) - 6, 'plastic', (d) => <MagMine dur={d} kind="plastic" />),
		mk(s0(33) - 8, 'bucket', (d) => <BucketSketch dur={d} noAt={rel(s0(34), s0(33) - 8) - 24} />, {tag: ''}),
		ft(s0(34) - 4, 'el_cloth', {tag: ILLV}),
		ft(w0(34, 'resin') - 8, 'el_roll', {tag: ILLV, startAt: 0.8}),
		ft(w0(34, 'laid') + 40, 'hero_layers'),
		ft(w0(34, 'sixty') - 8, 'el_hull', {tag: ILLV}),
		mk(w0(34, 'made') - 4, 'shock', (d) => <Shock dur={d} at={rel(w0(34, 'shock') - 8, w0(34, 'made') - 4)} />),
		ft(s0(35) - 10, 'el_lay', {tag: ILLV}),
	],
	overlays: [
		o(w0(30, 'compass'), w0(30, 'explosive') - 6, <Label at={w0(30, 'compass')} text="THE COMPASS" x={1130} y={250} size={66} />),
		o(w0(30, 'explosive'), s0(31) - 26, <Label at={w0(30, 'explosive')} text="THE EXPLOSIVE" x={330} y={250} size={66} color={C.redLit} />),
		o(w0(34, 'glass'), w0(34, 'resin') - 12, low(w0(34, 'glass'), 'GLASS FIBRE')),
		o(w0(34, 'resin'), w0(34, 'laid') + 34, low(w0(34, 'resin'), '+ RESIN')),
		o(w0(34, 'thick') - 6, w0(34, 'sixty') - 14, low(w0(34, 'thick') - 6, 'ONE THICK SKIN')),
		o(w0(34, 'sixty') - 4, w0(34, 'made') - 10, low(w0(34, 'sixty') - 4, '60 METRES LONG', 'the Goa ship’s plan · the hull shown is a yacht', C.oursLit)),
		o(w0(35, 'never'), s0(36) - 26, low(w0(35, 'never'), 'NEVER BUILT IN INDIA', undefined, C.oursLit)),
	],
};

const W38 = s0(38) - 44;
const C42 = s0(42) - 16;
const y2010: Part = {
	shots: [
		mk(s0(36) - 18, 'hallship0', (d) => <HallShip dur={d} hallAt={rel(w0(36, 'hall'), s0(36) - 18) - 10} shipAt={rel(w0(36, 'no ship'), s0(36) - 18) - 10} hall="A HALL" hallSub="in Goa" ship="NO SHIP" shipSub="how?" />),
		mk(s0(37) - 14, 'twowalk', (d) => <TwoWalk dur={d} />, DR),
		mk(W38, 'walk0', (d) => <Walk dur={d} path={[[0, 2026], [rel(w0(38, 'ten'), W38) + 8, 2010]]} here={2010} />, {tag: ''}),
		mk(s0(39) - 8, 'kozport', (d) => <Print dur={d} src="koz_port.jpg" ar={1.749} w={1560} z={[1.0, 1.1]} />, cap(NAVY)),
		mk(s0(40) - 8, 'kozsea', (d) => <Print dur={d} src="koz_sea.jpg" ar={1.5} w={1300} z={[1.02, 1.12]} />, cap(NAVY)),
		mk(s0(41) - 8, 'kozsea2', (d) => <Print dur={d} src="koz_sea.jpg" ar={1.5} w={1450} z={[1.32, 1.18]} rot={0.8} />, cap(NAVY)),
		mk(C42, 'clock1', (d) => <ShipClock dur={d} path={[[4, 1988], [rel(w0(42, 'years'), C42), 2010.8]]} left="under 9 years left" leftAt={rel(w0(42, 'nine'), C42)} />, DR),
		mk(s0(44) - 20, 'sc40', (d) => <Doc dur={d} k="sc40" ats={[rel(w0(44, 'sanctions'), s0(44) - 20), rel(w0(44, 'build'), s0(44) - 20) - 30]} from={[0.5, 0.45, 1300]} to={[0.54, 0.545, 2300]} />, cap('PARLIAMENT: DEFENCE COMMITTEE, 40TH REPORT')),
		mk(s0(45) - 6, 'hallship', (d) => <HallShip dur={d} hallAt={0} shipAt={rel(w0(45, 'ships'), s0(45) - 6)} hall="THE HALL" hallSub="₹400 crore sanctioned" ship="THE SHIPS" shipSub="a tender is out" />),
		ft(w0(46, 'Korean') - 10, 'busan2', {tag: ILLV}),
		mk(s0(47) - 8, 'hallship1', (d) => <HallShip dur={d} hallAt={-60} shipAt={-60} hall="THE HALL" hallSub="₹400 crore sanctioned" ship="THE SHIPS" shipSub="only a lowest bid" noAt={rel(w0(47, 'nothing'), s0(47) - 8)} />),
		mk(s0(48) - 12, 'mandap', (d) => <Mandap dur={d} cardAt={rel(w0(49, 'other family'), s0(48) - 12) - 10} />, DR),
		ft(s0(50) - 16, 'nn_out', {tag: ILLV + ' · A FOREIGN YARD'}),
		ft(s0(51) - 6, 'el_lay2', {tag: ILLV}),
		ft(s0(52) - 8, 'cranes', {tag: ILLV}),
	],
	overlays: [
		o(w0(40, 'I-N-S') - 4, s0(41) - 14, <Label at={w0(40, 'I-N-S') - 4} text="INS KOZHIKODE" sub="an old minesweeper, on duty in 2010" x={190} y={700} size={72} />),
		o(w0(41, 'nineteen'), w0(41, 'first') - 16, low(w0(41, 'nineteen'), 'JOINED THE NAVY IN 1988')),
		o(w0(41, 'first'), C42 - 6, low(w0(41, 'first'), 'HER FIRST CAPTAIN: SAMIR ADVANI')),
		o(w0(44, 'four'), s0(45) - 12, <Label at={w0(44, 'four')} text="₹400 CRORE · OCTOBER 2010" x={960} y={765} size={66} align="center" color={C.oursLit} />),
		o(w0(46, 'Korean'), s0(47) - 14, low(w0(46, 'Korean'), 'KANGNAM, SOUTH KOREA', 'the lowest bid', C.theirsLit)),
		o(w0(49, 'booked'), w0(49, 'other family') - 12, low(w0(49, 'booked'), 'THE HALL: BOOKED', undefined, C.oursLit)),
		o(w0(49, 'said') - 20, s0(50) - 22, low(w0(49, 'said') - 20, 'THE OTHER FAMILY: NO “YES” YET')),
		o(w0(52, 'how wise'), s0(53) - 30, low(w0(52, 'how wise'), 'IF IT WORKS OUT: “HOW WISE!”')),
	],
};

const C53 = s0(53) - 22;
const C58 = s0(58) - 22;
const M62 = s0(62) - 12;
const slow: Part = {
	shots: [
		mk(C53, 'clock2', (d) => <ShipClock dur={d} path={[[10, 2010.8], [rel(w0(53, 'fourteen'), C53) + 6, 2014.4]]} />, DR),
		mk(s0(54) - 8, 'slip', (d) => <Slip dur={d} date="2014 · THE DEFENCE MINISTER" lines={[{at: rel(w0(54, 'called'), s0(54) - 8), t: 'The deal is called off', color: C.red}, {at: rel(w0(55, 'agents'), s0(54) - 8) - 6, t: 'Agents were named in it'}, {at: rel(w0(55, 'rules'), s0(54) - 8), t: 'Our rules don’t allow agents'}]} />, {tag: 'WHAT HE SAID, IN OUR WORDS'}),
		ft(s0(56) - 8, 'hero_hall', {startAt: 3}),
		mk(s0(57) - 8, 'kozgrey', (d) => <Print dur={d} src="koz_port.jpg" ar={1.749} w={1560} z={[1.16, 1.04]} />, cap(NAVY)),
		mk(C58, 'clock3', (d) => <ShipClock dur={d} path={[[6, 2014.4], [rel(w0(58, 'seventeen'), C58) + 6, 2017.2]]} />, DR),
		mk(s0(59) - 8, 'penwaits', (d) => <PenWaits dur={d} />, DR),
		mk(s0(61) - 8, 'sc25', (d) => <Doc dur={d} k="sc25" ats={[rel(w0(61, 'defence'), s0(61) - 8), rel(w0(61, 'writing'), s0(61) - 8) - 20]} from={[0.5, 0.5, 1250]} to={[0.505, 0.33, 1850]} />, cap('PARLIAMENT: DEFENCE COMMITTEE, 25TH REPORT')),
		mk(M62, 'milk', (d) => <Milk dur={d} hotAt={rel(w0(64, 'tongue'), M62)} coolAt={rel(w0(64, 'buttermilk'), M62) - 30} blowAt={rel(w0(65, 'blowing'), M62)} />, DR),
		mk(s0(66) - 8, 'kozgrey2', (d) => <Print dur={d} src="koz_sea.jpg" ar={1.5} w={1450} z={[1.1, 1.2]} rot={0.6} />, cap(NAVY)),
	],
	overlays: [
		o(s0(44) + 10, C53 - 2, <ClockPill at={s0(44) + 10} text="UNDER 9 YEARS LEFT" />),
		o(s0(56), C58 - 2, <ClockPill at={s0(56)} text="UNDER 5 YEARS LEFT" beat={w0(57, 'less') - 4} />),
		o(s0(59) + 10, s0(67) - 24, <ClockPill at={s0(59) + 10} text="2 YEARS LEFT" beat={w0(66, 'two') - 4} />),
		o(w0(60, 'almost'), s0(61) - 14, <Label at={w0(60, 'almost')} text="ALMOST A YEAR · NO DECISION" x={960} y={765} size={62} align="center" color={C.oursLit} />),
	],
};

const C67 = s0(67) - 22;
const D69 = s0(69) - 8;
const D70 = s0(70) - 8;
const D73 = s0(73) - 8;
const price: Part = {
	shots: [
		mk(C67, 'clock4', (d) => <ShipClock dur={d} path={[[4, 2017.2], [rel(w0(67, 'eighteen'), C67) + 6, 2018.05]]} />, DR),
		ft(s0(68) - 8, 'busan2', {tag: ILLV, startAt: 2.2, from: [1.06, 0, 0], to: [1.14, 0, 0]}),
		mk(D69, 'deal1', (d) => <Deal dur={d} rows={[{side: 0, at: rel(w0(69, 'twelve'), D69), big: '12 ships'}, {side: 0, at: rel(w0(69, 'learn'), D69), big: 'the know-how', sub: 'how to make them itself'}]} />, {tag: ''}),
		mk(D70, 'deal2', (d) => <Deal dur={d} rows={[{side: 0, at: -20, big: '12 ships'}, {side: 0, at: -20, big: 'the know-how', sub: 'how to make them itself'}, {side: 1, at: rel(w0(70, 'billion'), D70), big: '$1 billion+', sub: 'for design and know-how', color: C.theirs}, {side: 1, at: rel(w0(71, 'rights'), D70) - 14, big: 'No to the rights terms', color: C.red}]} />, {tag: 'AS TOLD BY AN INDIAN OFFICIAL'}),
		mk(s0(72) - 8, 'folder', (d) => <EmptyFolder dur={d} at={rel(w0(72, 'side'), s0(72) - 8)} />, DR),
		mk(D73, 'deal3', (d) => <Deal dur={d} endAt={rel(w0(76, 'ended'), D73)} penAt={rel(w0(73, 'signed') - 40, D73)} rows={[{side: 0, at: -20, big: '12 ships'}, {side: 0, at: -20, big: 'the know-how', sub: 'how to make them itself'}, {side: 1, at: -20, big: '$1 billion+', sub: 'for design and know-how', color: C.theirs}, {side: 1, at: -20, big: 'No to the rights terms', color: C.red}]} />, {tag: 'AS TOLD BY AN INDIAN OFFICIAL'}),
	],
	overlays: [
		o(w0(68, 'Kangnam'), s0(69) - 14, low(w0(68, 'Kangnam'), 'KANGNAM AGAIN', undefined, C.theirsLit)),
		o(w0(72, 'side'), s0(73) - 14, low(w0(72, 'side'), 'KANGNAM’S SIDE: NOT FOUND')),
	],
};

const C77 = s0(77) - 26;
const sunset: Part = {
	shots: [
		mk(C77, 'clock5', (d) => <ShipClock close dur={d} path={[[0, 2018.05], [rel(w0(77, 'stops'), C77) - 4, 2019.28]]} stopAt={rel(w0(77, 'stops'), C77) + 4} />, DR),
		ft(s0(78) - 30, 'seaset', {tag: ILLV}),
		fly(s0(79) - 8, 'vizag', {tag: 'SATELLITE PHOTO · OUR EVENING LIGHT'}),
		mk(s0(80) - 10, 'kozport1', (d) => <Print dur={d} src="koz_port.jpg" ar={1.749} w={1560} z={[1.0, 1.1]} />, cap(NAVY)),
		mk(s0(82) - 16, 'kozport2', (d) => <Print dur={d} src="koz_port.jpg" ar={1.749} w={1560} z={[1.55, 1.68]} ox="62% 45%" rot={0} />, cap(NAVY)),
		mk(w0(83, 'took') - 12, 'riga', (d) => <Riga dur={d} at={14} />),
		mk(s0(84) - 8, 'kozport3', (d) => <Print dur={d} src="koz_port.jpg" ar={1.749} w={1640} z={[1.12, 1.02]} rot={-0.6} />, cap(NAVY)),
		mk(s0(85) - 12, 'kozsea3', (d) => <Print dur={d} src="koz_sea.jpg" ar={1.5} w={1300} z={[1.04, 1.12]} rot={-0.6} />, cap(NAVY)),
		fly(s0(86) - 8, 'vizag', {tag: 'SATELLITE PHOTO · OUR EVENING LIGHT', startAt: 3.2}),
		mk(s0(87) - 8, 'berth', (d) => <EmptyBerth dur={d} at={rel(w0(87, 'no ship'), s0(87) - 8) - 40} />, DR),
	],
	overlays: [
		o(s0(78), s0(79) - 14, low(s0(78), 'APRIL 2019', undefined, C.oursLit)),
		o(s0(79), s0(80) - 16, <Place at={s0(79)} text="Visakhapatnam" sub="13 APRIL 2019" scrim />),
		o(w0(81, 'last'), s0(82) - 22, <Label at={w0(81, 'last')} text="INDIA’S LAST MINESWEEPER" x={960} y={765} size={62} align="center" />),
		o(w0(82, 'Commodore'), w0(83, 'took') - 20, <Label at={w0(82, 'Commodore')} text="COMMODORE SAMIR ADVANI (RETD.)" sub="her first captain · a guest that evening" x={190} y={710} size={60} />),
		o(s0(85), s0(86) - 14, <Count a={s0(85) - 30} b={w0(85, 'Thirty') + 8} from={1} to={30} unit="YEARS OF SERVICE" x={960} y={735} align="center" size={100} />),
		o(w0(87, 'no ship') - 6, s0(88) - 40, low(w0(87, 'no ship') - 6, 'NO SHIP TO TAKE HER PLACE', undefined, C.oursLit)),
	],
};

const W93 = s0(94) - 12;
const hall: Part = {
	shots: [
		ft(s0(88) - 24, 'gs_name'),
		mk(s0(89) - 6, 'call', (d) => <Call dur={d} clip="hero_hall" />),
		mk(s0(90) - 8, 'hallreal2', (d) => <Print dur={d} src="hall_goa.jpg" ar={1.497} w={1230} cap="The hall at Goa Shipyard" z={[1.16, 1.04]} />, cap(GSLP)),
		ft(s0(91) - 8, 'hero_hall', {startAt: 7.6}),
		mk(s0(92) - 12, 'yard', (d) => <Print dur={d} src="yard_goa.jpg" ar={2.017} w={1560} cap="Goa Shipyard" />, cap(GSLP)),
		ft(w0(92, 'thirteen') - 10, 'gs_yard'),
		mk(s0(93) - 8, 'under', (d) => <Doc dur={d} k="ar65" ats={[rel(w0(93, 'yearly'), s0(93) - 8)]} from={[0.36, 0.8, 1900]} to={[0.315, 0.915, 3400]} />, cap('GOA SHIPYARD, ANNUAL REPORT 2025-26')),
		mk(W93, 'walkback', (d) => <Walk dur={d} path={[[10, 2020], [d - 20, 2017]]} />, {tag: ''}),
		mk(s0(95) - 10, 'chair', (d) => <EmptyChair dur={d} />, DR),
		mk(s0(96) - 10, 'walklost', (d) => <Walk dur={d} path={[[0, 2017], [rel(w0(96, 'right at'), s0(96) - 10), 2010]]} here={2010} z={[1, 1.1]} />, {tag: ''}),
		mk(s0(97) - 6, 'hallship2', (d) => <HallShip dur={d} hallAt={rel(w0(97, 'part'), s0(97) - 6)} shipAt={rel(s0(98), s0(97) - 6)} hall="A BUILDING" hallSub="the part we knew" ship="THE HULL" shipSub="the part we didn’t" />),
		ft(w0(98, 'how') - 8, 'el_roll2', {tag: ILLV}),
		ft(s0(99) - 6, 'dusk', {tag: ILLV}),
	],
	overlays: [
		o(w0(89, 'video'), s0(90) - 14, <Label at={w0(89, 'video')} text="OPENED ONLINE · JULY 2020" x={960} y={765} size={60} align="center" color={C.oursLit} />),
		o(w0(92, 'more'), s0(93) - 14, <Count a={w0(92, 'more')} b={w0(92, 'thirteen') + 6} from={13000} to={13000} prefix="₹" unit="CRORE+" x={190} y={640} size={120} sub="ships on order at Goa Shipyard" />),
		o(w0(93, 'underused') - 6, s0(94) - 18, <Label at={w0(93, 'underused') - 6} text="THE HALL’S GEAR: UNDERUSED" x={960} y={765} size={60} align="center" color={C.oursLit} />),
		o(w0(95, 'one'), s0(96) - 16, low(w0(95, 'one'), 'NO ONE VILLAIN')),
		o(w0(96, 'right at') - 4, s0(97) - 12, <Label at={w0(96, 'right at') - 4} text="LOST HERE?" sub="our reading, not a verdict" x={960} y={690} size={84} align="center" color={C.oursLit} />),
	],
};

const W101 = s0(101) - 14;
const c105 = s0(105) - 8;
const changed: Part = {
	shots: [
		ft(s0(100) - 20, 'hero_outline', {startAt: 0}),
		mk(W101, 'walkfwd', (d) => <Walk dur={d} here={2023} path={[[8, 2020], [rel(w0(102, 'twenty-three'), W101), 2023]]} />, {tag: ''}),
		mk(w0(102, 'asked') - 8, 'rfi1', (d) => <Doc dur={d} k="rfi1" ats={[14, rel(w0(102, 'twelve'), w0(102, 'asked') - 8)]} from={[0.5, 0.42, 1200]} to={[0.5, 0.12, 2000]} move={[30, 330]} />, cap('INDIAN NAVY, REQUEST FOR INFORMATION, 2023')),
		ft(s0(103) - 6, 'hero_layers', {startAt: 3}),
		mk(s0(104) - 16, 'rfi10', (d) => <Doc dur={d} k="rfi10" ats={[24, 9999]} from={[0.5, 0.42, 1500]} to={[0.5, 0.34, 1900]} />, cap('INDIAN NAVY, REQUEST FOR INFORMATION, 2023')),
		mk(c105, 'compare', (d) => <Compare dur={d} lenAt={rel(w0(105, 'eighty'), c105) - 6} wtAt={rel(w0(106, 'weighs'), c105)} />, {tag: 'OUR CALCULATION · DRAWN TO ONE SCALE'}),
		mk(s0(107) - 10, 'rfi15', (d) => <Doc dur={d} k="rfi15" ats={[rel(w0(107, 'hull'), s0(107) - 10) - 20, rel(w0(107, 'steel'), s0(107) - 10) - 20]} from={[0.45, 0.35, 1500]} to={[0.42, 0.22, 2300]} />, cap('INDIAN NAVY, REQUEST FOR INFORMATION, 2023')),
		mk(s0(108) - 8, 'prow', (d) => <Prow dur={d} />, DR),
		ft(s0(110) - 8, 'hero_kadhai', {startAt: 4.2}),
	],
	overlays: [
		o(w0(102, 'hundred') - 6, s0(103) - 12, <Label at={w0(102, 'hundred') - 6} text="115 PAGES" x={960} y={765} size={72} align="center" color={C.oursLit} />),
		o(w0(107, 'steel') - 6, s0(108) - 14, <Label at={w0(107, 'steel') - 6} text="THE HULL: STEEL" x={960} y={765} size={80} align="center" color={C.theirsLit} />),
		o(s0(110), s0(111) - 6, <Label at={s0(110)} text="STEEL?" x={190} y={690} size={130} color={C.theirsLit} />),
	],
};

const c112 = s0(112) - 14;
const L118 = s0(118) - 14;
const outside: Part = {
	shots: [
		mk(c112, 'outside', (d) => <Outside dur={d} stopAt={rel(w0(114, 'stays'), c112)} goAt={rel(w0(114, 'sends'), c112)} />),
		ft(w0(114, 'robots') + 20, 'us_usv', {tag: ILLV}),
		ft(w0(114, 'underwater') - 8, 'us_rov2', {tag: ILLV}),
		ft(s0(115) - 8, 'ng_top'),
		ft(s0(116) - 6, 'ng_boat', {tag: ILLV}),
		ft(w0(116, 'work') - 50, 'us_fox2', {tag: ILLV}),
		ft(s0(117) - 14, 'hero_outline', {startAt: 2}),
		mk(L118, 'landline', (d) => <Landline dur={d} poleAt={rel(w0(119, 'pole'), L118) - 16} mobAt={rel(w0(119, 'everybody'), L118) - 10} />, DR),
		mk(s0(120) - 26, 'hallreal3', (d) => <Print dur={d} src="hall_goa.jpg" ar={1.497} w={1230} cap="The hall at Goa Shipyard" z={[1.02, 1.16]} />, cap(GSLP)),
		mk(s0(122) - 10, 'rfi1b', (d) => <Doc dur={d} k="rfi1" ats={[rel(w0(122, 'first'), s0(122) - 10) - 20, 9999]} from={[0.52, 0.14, 1900]} to={[0.52, 0.06, 2700]} />, cap('INDIAN NAVY, REQUEST FOR INFORMATION, 2023')),
		mk(s0(123) - 10, 'slip2', (d) => <Slip dur={d} date="DECEMBER 2026 · ONE NEWSPAPER" tilt={0.8} lines={[{at: rel(w0(123, 'real'), s0(123) - 10), t: 'The real tender has gone out'}, {at: rel(w0(124, 'looked'), s0(123) - 10), t: 'What’s in it? We couldn’t find it', hand: true, color: C.red}]} />, {tag: ''}),
		mk(s0(125) - 18, 'yard2', (d) => <Print dur={d} src="yard_goa.jpg" ar={2.017} w={1560} z={[1.1, 1.18]} rot={0.8} cap="Goa Shipyard" />, cap(GSLP)),
		mk(w0(125, 'look') - 6, 'form', (d) => <Form dur={d} at={rel(w0(125, 'one line'), w0(125, 'look') - 6)} />),
	],
	overlays: [
		o(w0(114, 'nobody') - 10, s0(115) - 14, low(w0(114, 'nobody') - 10, 'NOBODY ON BOARD', undefined, C.oursLit)),
		o(w0(115, 'Dutch'), s0(116) - 12, low(w0(115, 'Dutch'), 'THE NETHERLANDS: ALL STEEL', undefined, C.theirsLit)),
		o(w0(116, 'Britain') - 6, s0(117) - 20, low(w0(116, 'Britain') - 6, 'BRITAIN: BUYING THIS KIND TOO', 'the craft shown are Dutch and American', C.theirsLit)),
		o(w0(117, 'ship itself') - 4, L118 - 6, low(w0(117, 'ship itself') - 4, 'THE SHIP ITSELF CHANGED')),
	],
};

const L127 = s0(127) - 18;
const L: LP[] = [ // as our Tejas radar film left the list (projects/channel-research/series_list.md)
	{name: 'Full engine', sub: 'for the Tejas', col: 0, at: 6},
	{name: 'Kaveri engine', sub: 'its turn in a Tejas', col: 1, at: 14},
];
const close: Part = {
	shots: [
		mk(L127, 'ledger', (d) => <Ledger dur={d} heads={[0, 6, 12]} parts={[...L, {name: 'Minesweeper', sub: 'the hall is ready', col: 0, at: rel(w0(127, 'goes'), L127), flash: rel(w0(127, 'under'), L127)}, {name: 'Uttam radar', sub: 'needs time in this jet', col: 1, at: rel(w0(128, 'Tejas'), L127), flash: rel(w0(128, 'made'), L127), color: C.ours}]} />, {tag: ''}),
		ft(s0(129) - 24, 'ng_sun', {tag: ILLV + ' · A DUTCH SHIP', grade: 'sunset'}),
		ft(s0(130) - 6, 'us_far', {tag: ILLV}),
		ft(s0(131) - 18, 'gs_name', {from: [1.2, 0, 30], to: [1.32, 0, 50]}),
		mk(s0(132) - 8, 'ar66', (d) => <Doc dur={d} k="ar66" ats={[rel(w0(132, 'boat'), s0(132) - 8) - 10]} from={[0.7, 0.7, 1900]} to={[0.76, 0.825, 3300]} />, cap('GOA SHIPYARD, ANNUAL REPORT 2025-26')),
		ft(w0(132, 'for our') - 8, 'us_usv3', {tag: ILLV}),
		ft(s0(133) - 24, 'ocean'),
		ft(s0(135) - 8, 'hero_hall', {startAt: 0.2}),
		ft(s0(136) - 30, 'ng_away', {tag: ILLV + ' · A DUTCH SHIP'}),
		mk(s0(137) - 18, 'end', (d) => <EndCard dur={d} sayAt={rel(s0(138), s0(137) - 18)} cardAt={rel(s1(138), s0(137) - 18) + 24} />, {tag: '', hard: false}),
	],
	overlays: [
		o(w0(130, 'nobody'), s0(131) - 24, low(w0(130, 'nobody'), 'NOBODY HAS TO SAIL OVER THE MINE', undefined, C.oursLit)),
		o(w0(132, 'for our') + 6, s0(133) - 30, <Label at={w0(132, 'for our') + 6} text="GOA’S PROTOTYPE: A BOAT WITH NO CREW" sub="the boat in the footage is American" x={190} y={715} size={56} color={C.oursLit} />),
		o(s0(136), s0(136) + 190, <SubscribePill at={s0(136)} press={w0(136, 'find')} />),
	],
};
void DURATION;
export const PARTS: Part[] = [mine, kitchen, plastic, y2010, slow, price, sunset, hall, changed, outside, close];
export const SHOTS: Shot[] = PARTS.flatMap((p) => p.shots);
