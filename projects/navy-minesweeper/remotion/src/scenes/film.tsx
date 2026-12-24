import React from 'react';
import type {Overlay, Part, Shot} from '../Film';
import {Count, Label, Place} from '../parts/kit';
import {Call, Compare, Deal, Doc, EndCard, Form, Gulf, HallShip, Ledger, type LP, MagMine, Outside, Print, Riga, Shock, Slip, SubscribePill, Walk, Words} from '../parts/made';
import {C} from '../theme';
import {DURATION, s0, s1, w0} from '../timing';
import {BucketSketch, Compass, EmptyBerth, EmptyChair, EmptyFolder, KeyBoard, Kitchen, Mandap, Milk, PenWaits, Prow, TwoWalk, Weld} from '../parts/drawn';
import {fly, ft, ILLV, lab, mk, rel} from './common';

// navy-minesweeper, sentence by sentence (ids as in vo/timing.json, 0-based).
const low = (at: number, text: string, sub?: string, color: string = C.ink) => <Label at={at} text={text} sub={sub} x={190} y={sub ? 715 : 745} size={66} color={color} />;
const o = (from: number, to: number, el: React.ReactNode): Overlay => lab(from, to, `o${from}`, el);
const NAVY = 'PHOTO: INDIAN NAVY · GODL-INDIA';
const GSLP = 'PHOTO: GOA SHIPYARD, ANNUAL REPORT 2025-26';
const DR = {tag: ''}; // plainly a drawing
const cap = (t: string) => ({tag: '', credit: t});

const mine: Part = {
	shots: [
		ft(0, 'hero_mine', {hard: true}),
		ft(s0(6), 'au_ship'),
		ft(s0(7), 'ocean'),
		fly(s0(8) - 6, 'goa'),
		ft(w0(8, 'hall') - 10, 'hero_hall'),
		mk(s0(9), 'hallreal', (d) => <Print dur={d} src="hall_goa.jpg" ar={1.497} w={1230} z={[1.02, 1.14]} />, cap(GSLP)),
		ft(s0(10), 'hero_hall', {startAt: 6.4}),
	],
	overlays: [
		o(w0(6, 'special') - 6, s0(7) - 6, low(w0(6, 'special') - 6, 'A MINE-HUNTING SHIP', 'this one is Australia’s')),
		o(w0(7, 'India'), s0(8) - 6, <><Label at={w0(7, 'India')} text="INDIA’S NAVY" x={190} y={490} size={66} /><Label at={w0(7, 'even') - 4} text="0" x={190} y={598} size={210} color={C.oursLit} /></>),
		o(w0(8, 'Goa'), w0(8, 'hall') - 14, <Place at={w0(8, 'Goa')} text="Goa" />),
		o(w0(9, 'six') - 20, s0(10) - 6, <Label at={w0(9, 'six') - 20} text="OPEN SINCE 2020" x={960} y={765} size={62} align="center" color={C.oursLit} />),
		o(s0(11), s0(12) - 40, <Label at={s0(11)} text="WHERE’S THE SHIP?" x={190} y={725} size={92} color={C.oursLit} />),
	],
};

const kitchen: Part = {
	shots: [
		mk(s0(12) - 30, 'kitchen', (d) => <Kitchen dur={d} panAt={rel(w0(13, 'under'), s0(12) - 30)} />, DR),
		mk(s0(14), 'gulf', (d) => <Gulf dur={d} pctAt={rel(w0(14, 'ninety'), s0(14))} ringAt={rel(w0(14, 'narrow'), s0(14))} />),
		fly(s0(15) - 8, 'hormuz'),
		ft(s0(17), 'tanker', {tag: ILLV}),
		ft(s0(18), 'us_deck2', {tag: ILLV}),
		ft(w0(18, 'spent') - 8, 'us_float', {tag: ILLV}),
		ft(s0(19) - 10, 'us_men', {tag: ILLV}),
		ft(s0(20) - 10, 'us_board', {tag: ILLV}),
		ft(s0(21), 'gascarrier', {tag: ILLV, from: [1.25, 0, 0], to: [1.4, 0, 0]}),
		ft(s0(22), 'us_wake', {tag: ILLV}),
		ft(w0(22, 'smaller') - 8, 'us_reel', {tag: ILLV}),
		ft(s0(23), 'ng_side', {tag: ILLV}),
		ft(s0(24) - 12, 'goldsea2'),
	],
	overlays: [
		o(w0(16, 'Iran'), s0(17) - 6, low(w0(16, 'Iran'), 'IRAN: SHIPS HIT MINES HERE', 'its claim')),
		o(w0(17, 'American'), s0(18) - 6, low(w0(17, 'American'), 'US MILITARY: “FALSE”', 'on at least one of those stories')),
		o(w0(18, 'months') - 6, s0(19) - 14, low(w0(18, 'months') - 6, 'US MILITARY: MONTHS CLEARING MINES', 'its own account')),
		o(s0(19), s0(20) - 14, <Label at={s0(19)} text="MONTHS" x={190} y={690} size={130} color={C.oursLit} />),
		o(w0(21, 'more'), s0(22) - 6, low(w0(21, 'more'), 'GAS FROM MORE COUNTRIES')),
		o(w0(22, 'clip'), s0(23) - 6, low(w0(22, 'clip'), 'CLIP-ON SWEEPS: INDIA HAS THEM', 'the gear shown is American')),
		o(w0(23, 'ship'), s0(24) - 14, low(w0(23, 'ship'), 'A SHIP BUILT FOR THE JOB', 'this one is Dutch')),
		o(s0(24), s0(25) - 25, <Label at={s0(24)} text="INDIA: 0" x={190} y={660} size={150} color={C.oursLit} />),
	],
};

const plastic: Part = {
	shots: [
		mk(s0(25) - 14, 'weldseam', (d) => <Weld dur={d} />, DR),
		mk(s0(26) - 14, 'compass', (d) => <Compass dur={d} />, DR),
		ft(s0(27) + 4, 'hero_kadhai'), // real time: the kadhai comes on "bring", the needle swings on "turn"
		mk(s0(31), 'inside', (d) => <MagMine dur={d} kind="inside" labelAt={rel(w0(31, 'explosive'), s0(31))} />),
		mk(s0(32) - 20, 'steel', (d) => <MagMine dur={d} kind="steel" boomAt={rel(w0(32, 'ordinary'), s0(32) - 20)} />),
		mk(s0(33), 'plastic', (d) => <MagMine dur={d} kind="plastic" />),
		mk(s0(34), 'bucket', (d) => <BucketSketch dur={d} noAt={rel(s0(35), s0(34))} />, {tag: ''}),
		ft(s0(36) - 10, 'el_cloth', {tag: ILLV}),
		ft(w0(36, 'resin') - 8, 'el_roll', {tag: ILLV, startAt: 0.8}),
		ft(w0(36, 'laid') + 48, 'hero_layers'),
		ft(w0(36, 'sixty') - 8, 'el_hull', {tag: ILLV}),
		mk(w0(36, 'made') - 4, 'shock', (d) => <Shock dur={d} at={rel(w0(36, 'shock') - 8, w0(36, 'made') - 4)} />),
		ft(s0(37) - 12, 'el_lay', {tag: ILLV}),
	],
	overlays: [
		o(w0(31, 'compass'), w0(31, 'explosive') - 6, <Label at={w0(31, 'compass')} text="THE COMPASS" x={1130} y={250} size={66} />),
		o(w0(31, 'explosive'), s0(32) - 26, <Label at={w0(31, 'explosive')} text="THE EXPLOSIVE" x={330} y={250} size={66} color={C.redLit} />),
		o(w0(36, 'glass'), w0(36, 'resin') - 12, low(w0(36, 'glass'), 'GLASS FIBRE')),
		o(w0(36, 'resin'), w0(36, 'laid') + 42, low(w0(36, 'resin'), '+ RESIN')),
		o(w0(36, 'thick') - 6, w0(36, 'sixty') - 14, low(w0(36, 'thick') - 6, 'ONE THICK SKIN')),
		o(w0(36, 'sixty') - 4, w0(36, 'made') - 10, low(w0(36, 'sixty') - 4, '60 METRES LONG', 'the Goa ship’s plan · the hull shown is a yacht', C.oursLit)),
		o(w0(37, 'never'), s0(38) - 20, low(w0(37, 'never'), 'NEVER BUILT IN INDIA', undefined, C.oursLit)),
	],
};

const w39 = s0(39) - 14;
const back: Part = {
	shots: [
		mk(s0(38) - 14, 'keyboard', (d) => <KeyBoard dur={d} at={rel(w0(38, 'keys'), s0(38) - 14)} />, DR),
		mk(w39, 'walk0', (d) => <Walk dur={d} far path={[[rel(w0(39, 'backwards'), w39) - 20, 2026], [rel(w0(39, 'time'), w39) + 24, 2023]]} />, {tag: ''}),
		mk(s0(40), 'twowalk', (d) => <TwoWalk dur={d} />, DR),
		mk(s0(41) - 40, 'walk1', (d) => <Walk dur={d} path={[[0, 2023], [rel(w0(41, 'twenty'), s0(41) - 40), 2020]]} />, {tag: ''}),
		mk(s0(42), 'call', (d) => <Call dur={d} clip="hero_hall" />),
		mk(s0(43), 'hallreal2', (d) => <Print dur={d} src="hall_goa.jpg" ar={1.497} w={1230} cap="The hall at Goa Shipyard" z={[1.16, 1.04]} />, cap(GSLP)),
		mk(s0(44) - 24, 'walkno1', (d) => <Walk dur={d} path={[[0, 2020]]} noAt={{2020: rel(s0(44), s0(44) - 24)}} />, {tag: ''}),
		ft(s0(45), 'gs_name'),
		mk(s0(46), 'yard', (d) => <Print dur={d} src="yard_goa.jpg" ar={2.017} w={1560} cap="Goa Shipyard" />, cap(GSLP)),
		ft(w0(46, 'rupees') - 10, 'gs_yard'),
		mk(s0(47), 'under', (d) => <Doc dur={d} k="ar65" ats={[rel(w0(47, 'lists'), s0(47))]} from={[0.36, 0.8, 1900]} to={[0.315, 0.915, 3400]} />, cap('GOA SHIPYARD, ANNUAL REPORT 2025-26')),
		mk(s0(48) - 20, 'walk2', (d) => <Walk dur={d} no={[2020]} path={[[10, 2020], [rel(w0(48, 'year'), s0(48) - 20) + 20, 2019]]} />, {tag: ''}),
		mk(s0(49), 'kozsea', (d) => <Print dur={d} src="koz_sea.jpg" ar={1.5} w={1300} z={[1.02, 1.14]} />, cap(NAVY)),
	],
	overlays: [
		o(w0(42, 'video'), s0(43) - 6, <Label at={w0(42, 'video')} text="OPENED ONLINE · JULY 2020" x={960} y={765} size={60} align="center" color={C.oursLit} />),
		o(w0(46, 'more'), s0(47) - 6, <Count a={w0(46, 'more')} b={w0(46, 'thirteen') + 6} from={13000} to={13000} prefix="₹" unit="CRORE+" x={190} y={640} size={120} sub="ships on order at Goa Shipyard" />),
		o(w0(47, 'underused'), s0(48) - 26, <Label at={w0(47, 'underused') - 6} text="THE HALL’S GEAR: UNDERUSED" x={960} y={765} size={60} align="center" color={C.oursLit} />),
		o(w0(49, 'too'), s0(50) - 6, <Label at={w0(49, 'too') - 10} text="RETIRED TOO EARLY?" x={960} y={765} size={66} align="center" />),
	],
};

const sunset: Part = {
	shots: [
		ft(s0(50) - 20, 'seaset', {tag: ILLV}),
		mk(s0(51), 'walk3', (d) => <Walk dur={d} no={[2020]} path={[[0, 2019]]} z={[1.05, 1.12]} />, {tag: ''}),
		fly(s0(52) - 10, 'vizag', {tag: 'REAL SATELLITE PHOTO IN 3D · EVENING LIGHT ADDED'}),
		mk(s0(53) - 16, 'kozport', (d) => <Print dur={d} src="koz_port.jpg" ar={1.749} w={1560} z={[1.0, 1.1]} />, cap(NAVY)),
		mk(s0(54), 'kozport2', (d) => <Print dur={d} src="koz_port.jpg" ar={1.749} w={1560} z={[1.55, 1.68]} ox="62% 45%" rot={0} />, cap(NAVY)),
		mk(s0(55), 'kozsea2', (d) => <Print dur={d} src="koz_sea.jpg" ar={1.5} w={1450} z={[1.3, 1.16]} rot={0.8} />, cap(NAVY)),
		mk(w0(55, 'Riga') - 10, 'riga', (d) => <Riga dur={d} at={14} />),
		ft(s0(57), 'dusk', {tag: ILLV}),
		mk(s0(58) - 30, 'walkno2', (d) => <Walk dur={d} no={[2020]} path={[[0, 2019]]} noAt={{2019: 30 + 12}} />, {tag: ''}),
		mk(s0(60) - 10, 'kozsea3', (d) => <Print dur={d} src="koz_sea.jpg" ar={1.5} w={1300} z={[1.04, 1.12]} rot={-0.6} />, cap(NAVY)),
		fly(s0(61), 'vizag', {tag: 'REAL SATELLITE PHOTO IN 3D · EVENING LIGHT ADDED', startAt: 3.2}),
		mk(s0(62), 'berth', (d) => <EmptyBerth dur={d} at={rel(w0(62, 'nobody'), s0(62)) - 30} />, DR),
	],
	overlays: [
		o(s0(51), s0(52) - 6, <Label at={s0(51)} text="APRIL" x={960} y={690} size={84} align="center" color={C.oursLit} />),
		o(s0(52), s0(53) - 22, <Place at={s0(52)} text="Visakhapatnam" sub="13 APRIL 2019" scrim />),
		o(w0(53, 'last'), s0(54) - 6, <Label at={w0(53, 'last')} text="INS KOZHIKODE · INDIA’S LAST MINESWEEPER" x={960} y={765} size={56} align="center" />),
		o(w0(54, 'Commodore'), s0(55) - 6, <Label at={w0(54, 'Commodore')} text="COMMODORE SAMIR ADVANI (RETD.)" sub="her first captain · a guest that evening" x={190} y={745} size={60} />),
		o(s0(60) - 10, s0(61) - 6, <Count a={s0(60) - 40} b={w0(60, 'Thirty') + 8} from={1} to={30} unit="YEARS OF SERVICE" x={960} y={735} align="center" size={100} />),
		o(w0(62, 'next'), s0(63) - 40, low(w0(62, 'next'), 'WHERE IS THE NEXT ONE?', undefined, C.oursLit)),
	],
};

const dA = s0(65);
const deal: Part = {
	shots: [
		mk(s0(63) - 34, 'walk4', (d) => <Walk dur={d} no={[2020, 2019]} path={[[40, 2019], [rel(w0(64, 'twenty'), s0(63) - 34), 2018]]} />, {tag: ''}),
		mk(dA, 'deal1', (d) => <Deal dur={d} rows={[{side: 0, at: rel(w0(65, 'twelve'), dA), big: '12 ships'}, {side: 0, at: rel(w0(65, 'learn'), dA), big: 'the know-how', sub: 'how to make them itself'}]} />, {tag: ''}),
		ft(s0(66), 'busan2', {tag: ILLV}),
		mk(s0(67), 'deal2', (d) => <Deal dur={d} rows={[{side: 0, at: 0, big: '12 ships'}, {side: 0, at: 0, big: 'the know-how', sub: 'how to make them itself'}, {side: 1, at: rel(w0(67, 'billion'), s0(67)), big: '$1 billion+', sub: 'for design and know-how', color: C.theirs}, {side: 1, at: rel(w0(68, 'rights'), s0(67)) - 14, big: 'No to the rights terms', color: C.red}]} />, {tag: 'AS TOLD BY AN INDIAN OFFICIAL'}),
		mk(s0(69), 'folder', (d) => <EmptyFolder dur={d} at={rel(w0(69, 'side'), s0(69))} />, DR),
		mk(s0(70), 'deal3', (d) => <Deal dur={d} endAt={rel(w0(70, 'end'), s0(70))} penAt={rel(w0(71, 'signed') - 40, s0(70))} rows={[{side: 0, at: -20, big: '12 ships'}, {side: 0, at: -20, big: 'the know-how', sub: 'how to make them itself'}, {side: 1, at: -20, big: '$1 billion+', sub: 'for design and know-how', color: C.theirs}, {side: 1, at: -20, big: 'No to the rights terms', color: C.red}]} />, {tag: 'AS TOLD BY AN INDIAN OFFICIAL'}),
		mk(s0(73) - 22, 'walk5', (d) => <Walk dur={d} no={[2020, 2019]} path={[[0, 2018]]} noAt={{2018: rel(s0(74), s0(73) - 22)}} />, {tag: ''}),
		mk(s0(75) - 14, 'kozgrey', (d) => <Print dur={d} src="koz_port.jpg" ar={1.749} w={1560} z={[1.14, 1.02]} grey={[rel(w0(75, 'retiring'), s0(75) - 14) - 70, rel(w0(75, 'retiring'), s0(75) - 14) + 20]} />, cap(NAVY)),
	],
	overlays: [
		o(s0(64), s0(65) - 6, <Label at={s0(64)} text="JANUARY" x={960} y={690} size={84} align="center" color={C.oursLit} />),
		o(w0(66, 'Korean'), s0(67) - 6, low(w0(66, 'Korean'), 'KANGNAM, SOUTH KOREA', 'the only company left at the table', C.theirsLit)),
		o(w0(69, 'side'), s0(70) - 6, low(w0(69, 'side'), 'KANGNAM’S SIDE: NOT FOUND')),
	],
};

const paper: Part = {
	shots: [
		mk(s0(76) - 40, 'walk6', (d) => <Walk dur={d} no={[2020, 2019, 2018]} path={[[8, 2018], [rel(w0(76, 'seventeen'), s0(76) - 40) + 6, 2017]]} />, {tag: ''}),
		mk(s0(77), 'sc25', (d) => <Doc dur={d} k="sc25" ats={[rel(w0(78, 'One'), s0(77)), rel(w0(78, 'almost'), s0(77))]} from={[0.5, 0.5, 1250]} to={[0.505, 0.33, 1850]} />, cap('PARLIAMENT: DEFENCE COMMITTEE, 25TH REPORT')),
		mk(s0(79) - 14, 'penwaits', (d) => <PenWaits dur={d} />, DR),
		mk(s0(80), 'walk7', (d) => <Walk dur={d} no={[2020, 2019, 2018]} path={[[8, 2017], [rel(w0(80, 'fourteen'), s0(80)), 2014]]} />, {tag: ''}),
		mk(s0(81), 'slip', (d) => <Slip dur={d} date="2014 · THE DEFENCE MINISTER’S REASON" lines={[{at: rel(w0(81, 'agents'), s0(81)) - 6, t: 'Agents were named in the deal'}, {at: rel(w0(81, 'rules'), s0(81)), t: 'Our rules don’t allow agents', color: C.red}]} />, {tag: 'WHAT HE SAID, IN OUR WORDS'}),
		mk(s0(82) - 20, 'milk', (d) => <Milk dur={d} hotAt={rel(w0(83, 'tongue'), s0(82) - 20)} coolAt={rel(w0(83, 'buttermilk'), s0(82) - 20) - 30} blowAt={rel(w0(84, 'blew'), s0(82) - 20)} />, DR),
		mk(s0(85), 'kozgrey2', (d) => <Print dur={d} src="koz_sea.jpg" ar={1.5} w={1450} z={[1.1, 1.2]} rot={0.6} grey={[20, 100]} />, cap(NAVY)),
	],
	overlays: [
		o(w0(78, 'One') + 4, s0(79) - 20, <Label at={w0(78, 'no decision')} text="ALMOST A YEAR · NO DECISION" x={960} y={765} size={62} align="center" color={C.oursLit} />),
		o(w0(80, 'called'), s0(81) - 6, <Label at={w0(80, 'called')} text="EARLIER KANGNAM DEAL: CALLED OFF" x={960} y={690} size={60} align="center" color={C.redLit} />),
	],
};

const crack: Part = {
	shots: [
		mk(s0(86) - 40, 'walk8', (d) => <Walk dur={d} no={[2020, 2019, 2018, 2017]} path={[[30, 2017], [rel(w0(87, 'twenty'), s0(86) - 40), 2010]]} />, {tag: ''}),
		mk(s0(88) - 16, 'sc40', (d) => <Doc dur={d} k="sc40" ats={[rel(w0(88, 'sanctions'), s0(88) - 16), rel(w0(88, 'build'), s0(88) - 16) - 30]} from={[0.5, 0.45, 1300]} to={[0.54, 0.545, 2300]} />, cap('PARLIAMENT: DEFENCE COMMITTEE, 40TH REPORT')),
		mk(s0(89), 'hallship', (d) => <HallShip dur={d} hallAt={0} shipAt={rel(w0(89, 'ships'), s0(89))} hall="THE HALL" hallSub="₹400 crore sanctioned" ship="THE SHIPS" shipSub="a tender, and talks" noAt={rel(w0(90, 'no signed'), s0(89))} />),
		mk(s0(91) - 18, 'walk9', (d) => <Walk dur={d} no={[2020, 2019, 2018, 2017]} path={[[0, 2010]]} here={2010} z={[1.04, 1.12]} />, {tag: ''}),
		mk(s0(92) - 14, 'mandap', (d) => <Mandap dur={d} cardAt={rel(w0(92, 'other family'), s0(92) - 14) - 10} />, DR),
		ft(s0(93) - 20, 'nn_out', {tag: ILLV + ' · A FOREIGN YARD'}),
		ft(s0(94), 'el_lay2', {tag: ILLV}),
		mk(s0(95) - 14, 'walk10', (d) => <Walk dur={d} no={[2020, 2019, 2018, 2017]} path={[[0, 2010]]} here={2010} z={[1, 1.1]} />, {tag: ''}),
		mk(s0(97), 'chair', (d) => <EmptyChair dur={d} />, DR),
	],
	overlays: [
		o(s0(87), s0(88) - 22, <Label at={s0(87)} text="OCTOBER" x={960} y={690} size={84} align="center" color={C.oursLit} />),
		o(w0(88, 'four'), s0(89) - 6, <Label at={w0(88, 'four')} text="₹400 CRORE FOR THE HALL" x={960} y={765} size={66} align="center" color={C.oursLit} />),
		o(w0(92, 'booked'), w0(92, 'other family') - 12, low(w0(92, 'booked'), 'THE HALL: BOOKED', undefined, C.oursLit)),
		o(w0(92, 'said') - 20, s0(93) - 26, low(w0(92, 'said') - 20, 'THE OTHER FAMILY: NO “YES” YET')),
		o(w0(94, 'good'), s0(95) - 20, low(w0(94, 'good'), 'SIGNED IN TIME? “GOOD PLANNING”')),
		o(w0(95, 'finger') - 10, s0(97) - 6, <Label at={w0(95, 'finger') - 10} text="LOST HERE" sub="our reading, not a verdict" x={960} y={690} size={84} align="center" color={C.oursLit} />),
		o(w0(97, 'one'), s0(98) - 6, low(w0(97, 'one'), 'NO ONE VILLAIN')),
	],
};

const c104 = s0(104);
const forward: Part = {
	shots: [
		mk(s0(98), 'hallship2', (d) => <HallShip dur={d} hallAt={rel(w0(98, 'money'), s0(98))} shipAt={rel(s0(99), s0(98))} hall="A BUILDING" hallSub="the part we knew" ship="THE HULL" shipSub="the part we didn’t" />),
		ft(w0(99, 'how') - 8, 'el_roll2', {tag: ILLV}),
		mk(s0(100) - 40, 'walkfwd', (d) => <Walk dur={d} no={[2020, 2019, 2018, 2017]} here={2023} path={[[40, 2010], [rel(w0(100, 'this is'), s0(100) - 40) + 30, 2023]]} />, {tag: ''}),
		mk(s0(101) - 14, 'rfi1', (d) => <Doc dur={d} k="rfi1" ats={[rel(w0(101, 'asked'), s0(101)), rel(w0(101, 'twelve'), s0(101))]} from={[0.5, 0.42, 1200]} to={[0.5, 0.12, 2000]} move={[30, 330]} />, cap('INDIAN NAVY, REQUEST FOR INFORMATION, 2023')),
		ft(s0(102), 'hero_layers', {startAt: 3}),
		mk(s0(103) - 26, 'rfi10', (d) => <Doc dur={d} k="rfi10" ats={[rel(s0(103), s0(103) - 26) + 8, 9999]} from={[0.5, 0.42, 1500]} to={[0.5, 0.34, 1900]} />, cap('INDIAN NAVY, REQUEST FOR INFORMATION, 2023')),
		mk(c104, 'compare', (d) => <Compare dur={d} lenAt={rel(w0(104, 'eighty'), c104) - 6} wtAt={rel(w0(105, 'weighs'), c104)} />, {tag: 'OUR CALCULATION · DRAWN TO ONE SCALE'}),
		mk(s0(106) - 12, 'rfi15', (d) => <Doc dur={d} k="rfi15" ats={[rel(w0(106, 'hull'), s0(106)) - 20, rel(w0(106, 'steel'), s0(106)) - 20]} from={[0.45, 0.35, 1500]} to={[0.42, 0.22, 2300]} />, cap('INDIAN NAVY, REQUEST FOR INFORMATION, 2023')),
		mk(s0(107) - 20, 'prow', (d) => <Prow dur={d} />, DR),
		mk(s0(108) - 14, 'steel2', (d) => <MagMine dur={d} kind="steel" boomAt={rel(w0(109, 'mine'), s0(108) - 14)} />),
	],
	overlays: [
		o(w0(101, 'hundred') - 6, s0(102) - 6, <Label at={w0(101, 'hundred') - 6} text="115 PAGES" x={960} y={765} size={72} align="center" color={C.oursLit} />),
		o(w0(106, 'steel') - 6, s0(107) - 26, <Label at={w0(106, 'steel') - 6} text="THE HULL: STEEL" x={960} y={765} size={80} align="center" color={C.theirsLit} />),
	],
};

const c110 = s0(110) - 30;
const outside: Part = {
	shots: [
		mk(c110, 'outside', (d) => <Outside dur={d} stopAt={rel(w0(112, 'stays'), c110)} goAt={rel(s1(112), c110) - 30} />),
		ft(w0(113, 'robots') + 20, 'us_usv', {tag: ILLV}),
		ft(w0(113, 'underwater') - 8, 'us_rov2', {tag: ILLV}),
		ft(s0(114) - 14, 'ng_top'),
		ft(s0(115), 'ng_boat', {tag: ILLV}),
		ft(w0(115, 'work') - 60, 'us_fox2', {tag: ILLV}),
		ft(s0(116) - 14, 'hero_outline'),
		mk(s0(117) - 20, 'hallreal3', (d) => <Print dur={d} src="hall_goa.jpg" ar={1.497} w={1230} cap="The hall at Goa Shipyard" z={[1.02, 1.16]} />, cap(GSLP)),
		ft(s0(118) - 20, 'cranes', {tag: ILLV}),
		mk(s0(119), 'rfi1b', (d) => <Doc dur={d} k="rfi1" ats={[rel(w0(119, 'first'), s0(119)) - 20, 9999]} from={[0.52, 0.14, 1900]} to={[0.52, 0.06, 2700]} />, cap('INDIAN NAVY, REQUEST FOR INFORMATION, 2023')),
		mk(s0(120) - 12, 'slip2', (d) => <Slip dur={d} date="DECEMBER 2026 · ONE NEWSPAPER" tilt={0.8} lines={[{at: rel(w0(120, 'real'), s0(120)), t: 'The real tender has gone out'}, {at: rel(w0(121, 'looked'), s0(120)), t: 'What’s in it? We couldn’t find it', hand: true, color: C.red}]} />, {tag: ''}),
		ft(s0(122) - 20, 'gs_name', {from: [1.2, 0, 30], to: [1.32, 0, 50]}),
		mk(w0(122, 'look') - 6, 'form', (d) => <Form dur={d} at={rel(w0(122, 'one line'), w0(122, 'look') - 6)} />),
	],
	overlays: [
		o(w0(113, 'nobody') - 10, s0(114) - 20, low(w0(113, 'nobody') - 10, 'NOBODY ON BOARD', undefined, C.oursLit)),
		o(w0(114, 'Dutch'), s0(115) - 6, low(w0(114, 'Dutch'), 'THE NETHERLANDS: ALL STEEL', undefined, C.theirsLit)),
		o(w0(115, 'Britain') - 6, s0(116) - 20, low(w0(115, 'Britain') - 6, 'BRITAIN: BUYING THIS KIND TOO', 'the craft shown are Dutch and American', C.theirsLit)),
		o(w0(116, 'ship itself') - 4, s0(117) - 26, low(w0(116, 'ship itself') - 4, 'THE SHIP ITSELF CHANGED')),
	],
};

const L: LP[] = [ // as our Tejas radar film left the list (projects/channel-research/series_list.md)
	{name: 'Full engine', sub: 'for the Tejas', col: 0, at: 6},
	{name: 'Kaveri engine', sub: 'its turn in a Tejas', col: 1, at: 14},
	{name: 'Uttam radar', sub: 'needs time in this jet', col: 1, at: 22},
];
const c128 = s0(128);
const close: Part = {
	shots: [
		ft(s0(124) - 24, 'ng_sun', {tag: ILLV + ' · A DUTCH SHIP', grade: 'sunset'}),
		ft(s0(125), 'us_far', {tag: ILLV}),
		mk(s0(126) - 16, 'ar66', (d) => <Doc dur={d} k="ar66" ats={[rel(w0(126, 'boat'), s0(126)) - 10]} from={[0.7, 0.7, 1900]} to={[0.76, 0.825, 3300]} />, cap('GOA SHIPYARD, ANNUAL REPORT 2025-26')),
		ft(w0(126, 'for our') - 8, 'us_usv3', {tag: ILLV}),
		ft(s0(127) - 24, 'kv_radar'),
		mk(c128, 'outline2', (d) => <HallShip dur={d} hallAt={8} shipAt={rel(w0(129, 'the ship'), c128)} hall="THE HALL" hallSub="waiting" ship="THE SHIP" shipSub="never made" />),
		mk(s0(130) - 8, 'ledger', (d) => <Ledger dur={d} heads={[0, 6, 12]} parts={[...L, {name: 'Minesweeper', sub: 'the hall is ready', col: 0, at: rel(w0(130, 'this one'), s0(130) - 8), flash: rel(w0(130, 'stays'), s0(130) - 8)}]} />, {tag: ''}),
		ft(s0(131) - 24, 'ocean'),
		ft(s0(133) - 14, 'hero_hall', {startAt: 0.2}),
		ft(s0(134) - 30, 'ng_away', {tag: ILLV + ' · A DUTCH SHIP'}),
		mk(s0(135) - 18, 'end', (d) => <EndCard dur={d} sayAt={rel(s0(136), s0(135) - 18)} cardAt={rel(s1(136), s0(135) - 18) + 24} />, {tag: '', hard: false}),
	],
	overlays: [
		o(w0(125, 'nobody'), s0(126) - 22, low(w0(125, 'nobody'), 'NOBODY HAS TO SAIL OVER THE MINE', undefined, C.oursLit)),
		o(w0(126, 'for our') + 6, s0(127) - 30, <Label at={w0(126, 'for our') + 6} text="GOA’S PROTOTYPE: A BOAT WITH NO CREW" sub="the boat in the footage is American" x={190} y={715} size={56} color={C.oursLit} />),
		o(w0(127, 'Tejas'), c128 - 6, low(w0(127, 'Tejas'), 'TEJAS RADAR: MADE, WAITING', undefined, C.oursLit)),
		o(s0(134), s0(134) + 210, <SubscribePill at={s0(134)} press={w0(134, 'find')} />),
	],
};
void DURATION;
export const PARTS: Part[] = [mine, kitchen, plastic, back, sunset, deal, paper, crack, forward, outside, close];
export const SHOTS: Shot[] = PARTS.flatMap((p) => p.shots);
