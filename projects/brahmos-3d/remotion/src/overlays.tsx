import React from 'react';
import {Big, Dim, Honesty, SecondCount, SignOff, SubscribePill, Tag, clipOf} from './kit';
import {S, SE, W0, W1} from './timing';

// Every overlay on its word (vo/timing.json, sentences 0-based); each fact is a claims.csv row (B..). OUR CALCULATION
// where we worked a number out (B14, B18, B19); attributed figures say whose (B07 makers, B10 analysts, B20 Russian
// parent). Anchors are 3D points of the shot (scripts/blender/brahmos_film.py anchor()).
export type Overlay = {from: number; to: number; name: string; el: React.ReactNode};
const o = (from: number, to: number, name: string, el: React.ReactNode): Overlay => ({from, to, name, el});
const A = (clip: string, name: string) => ({clip, name});
const CALC = 'OUR CALCULATION';

const end = (clip: string): number => clipOf(clip).end;

export const OVERLAYS: Overlay[] = [
	// 1 the turn
	o(W0(4, 'cap'), end('c03_nose') - 4, 'cap', <Tag at={W0(4, 'cap')} on={A('c03_nose', 'cap')} text="NOSE CAP" dx={170} dy={-130} />),
	// 2 the lid, the help inside, four rooms
	o(W0(8, 'lid'), S(9) - 4, 'lid', <Tag at={W0(8, 'lid')} on={{a: A('c05_rooms', 'seeker'), b: A('c05_rooms', 'nose'), t: 0.5}} text="A LID" sub="OVER THE AIR INTAKE" dx={-170} dy={-150} />),
	o(W0(9, 'mouth'), S(10) - 4, 'mouth', <Tag at={W0(9, 'mouth')} on={{a: A('c05_rooms', 'seeker'), b: A('c05_rooms', 'nose'), t: 0.5}} text="ENGINE'S MOUTH" sub="THE AIR INTAKE" dx={-170} dy={-150} />),
	o(W0(10, 'mach'), S(11) - 4, 'mach', <Big at={W0(10, 'mach')} text="MACH 2.8" sub="NEEDS HELP TO GET THERE" />),
	o(S(13), S(15) - 4, 'length', <Dim at={S(13) + 6} a={A('c05_rooms', 'tail')} b={A('c05_rooms', 'nose')} text="MORE THAN 8 M" lift={170} />),
	o(W0(14, 'park'), S(15) - 4, 'cars', <Big at={W0(14, 'two')} text="≈ 2 FAMILY CARS" y={860} size={78} />),
	o(S(15), W0(16, 'seeker') - 2, 'rooms', <Big at={S(15)} text="4 ROOMS" sub="FRONT TO BACK" />),
	o(W0(16, 'seeker'), S(18) - 4, 'seeker', <Tag at={W0(16, 'seeker')} on={A('c05_rooms', 'seeker')} text="SEEKER & GUIDANCE" sub="ITS EYES AND BRAIN" dx={-160} dy={-170} />),
	o(W0(18, 'warhead'), S(20) - 4, 'warhead', <Tag at={W0(18, 'warhead')} on={A('c05_rooms', 'warhead')} text="WARHEAD" sub={undefined} dx={-150} dy={-170} />),
	o(W0(19, 'two'), S(20) - 4, 'kilos', <Big at={W0(19, 'two')} text="UP TO 200 KG" sub="ITS MAKERS SAY" y={820} size={80} />),
	o(W0(22, 'liquid'), S(23) - 4, 'fuel', <Tag at={W0(22, 'liquid')} on={A('c05_rooms', 'fuel')} text="LIQUID FUEL" sub="FOR THE RAMJET" dx={-150} dy={-180} />),
	o(W0(24, 'booster'), S(26) - 4, 'booster', <Tag at={W0(24, 'booster')} on={A('c05_rooms', 'booster')} text="SOLID BOOSTER" sub="INSIDE THE CHAMBER · ANALYSTS SAY" dx={170} dy={-190} />),
	o(W0(26, 'two'), S(28) - 4, 'two', <Big at={W0(26, 'two')} text="2 ENGINES · 1 TUBE" sub="ONE TO GET GOING, ONE TO KEEP GOING" />),
	// 3 the ramjet
	o(W0(30, 'cone'), S(32) - 4, 'cone', <Tag at={W0(30, 'cone')} on={A('c06_ramjet', 'cone')} text="SHOCK CONE" dx={-160} dy={-160} />),
	o(W0(33, 'presses'), S(34) - 4, 'squeeze', <Big at={W0(33, 'presses')} text="AIR SQUEEZES ITSELF" />),
	o(W0(34, 'chamber'), S(35) - 4, 'packed', <Tag at={W0(34, 'chamber')} on={A('c06_ramjet', 'chamber')} text="PACKED TIGHT, SLOWED" dx={160} dy={-170} />),
	o(W0(35, 'fuel'), S(36) - 4, 'inject', <Tag at={W0(35, 'fuel')} on={A('c06_ramjet', 'inject')} text="FUEL IN" dx={-150} dy={-150} />),
	o(W0(35, 'burns'), S(36) - 4, 'burns', <Tag at={W0(35, 'burns')} on={A('c06_ramjet', 'chamber')} text="IT BURNS" dx={160} dy={-170} />),
	o(S(36), S(38) - 4, 'nofan', <Big at={S(36)} text="NO FAN · NO BLADES" />),
	o(S(38), S(41) - 4, 'nasa', <Big at={W0(39, 'no')} text="NO COMPRESSOR IN A RAMJET" sub="NASA" size={92} />),
	o(W0(42, 'standing'), S(43) - 4, 'still', <Big at={W0(42, 'standing')} text="STANDING STILL = NO THRUST" size={96} />),
	// the scooter
	o(W0(43, 'push'), W0(44, 'fires') - 2, 'push', <Tag at={W0(43, 'push')} on={A('c08_scooter', 'scooter')} text="PUSH" dx={160} dy={-150} />),
	o(W0(44, 'fires'), S(45) - 4, 'fires', <Tag at={W0(44, 'fires')} on={A('c08_scooter', 'exhaust')} text="IT FIRES" dx={-150} dy={-170} />),
	o(W0(45, 'nearly'), S(46) - 4, 'mach3', <Big at={W0(45, 'nearly')} text="NEARLY 3× SOUND" sub="THE SAME IDEA" />),
	// 4 the handover
	o(W0(47, 'booster'), S(49) - 4, 'boost', <Tag at={W0(47, 'booster')} on={A('c10_handover', 'nozzle')} text="SOLID BOOSTER" sub="BURNING HARD" dx={160} dy={-160} />),
	o(W0(49, 'past'), S(51) - 4, 'mach1', <Big at={W0(49, 'past')} text="PAST MACH 1" sub="FASTER THAN ITS OWN SOUND" />),
	o(W0(51, 'separates'), S(52) - 4, 'out', <Tag at={W0(51, 'separates')} on={A('c10_handover', 'nozzle')} text="BOOSTER OUT" dx={160} dy={-150} />),
	o(W0(53, 'fuel'), S(54) - 4, 'fuelin', <Tag at={W0(53, 'fuel')} on={A('c10_handover', 'inject')} text="FUEL IN" dx={-150} dy={-150} />),
	o(W0(53, 'lights'), S(55) - 4, 'lit', <Tag at={W0(53, 'lights')} on={A('c10_handover', 'chamber')} text="RAMJET LIT" sub="IN THE BOOSTER'S OLD ROOM · ANALYSTS SAY" dx={160} dy={-170} />),
	o(W0(55, 'mach'), S(56) - 4, 'mach28', <Big at={W0(55, 'mach')} text="MACH 2.8" sub="BRAHMOS AEROSPACE" />),
	o(W0(56, 'count') - 10, S(59) - 4, 'second', <SecondCount a={W0(56, 'count')} b={W1(58, 'counted')} />),
	o(W0(56, 'count') - 10, S(59) - 4, 'calc14', <Honesty text={CALC} y={100} />),
	// 5 INS Ranvir
	o(S(59) + 30, S(60) - 4, 'india', <Tag at={S(59) + 30} on={A('c12_ranvir', 'india')} text="INDIA" dx={-200} dy={130} />),
	o(W0(59, 'eighteenth'), S(60) - 4, 'date', <Big at={W0(59, 'eighteenth')} text="18 DEC 2008" sub="FROM A MOVING SHIP · A FIRST" />),
	o(W0(60, 'bay'), end('c12_ranvir') - 4, 'ranvir', <Tag at={W0(60, 'bay')} on={A('c12_ranvir', 'bay')} text="INS RANVIR" sub="BAY OF BENGAL · AROUND NOON" dx={170} dy={-150} />),
	o(S(61), end('c12_ranvir') - 4, 'watch', <Big at={S(61)} text="NAVAL OFFICERS + DRDO" sub="WATCHING" y={820} size={76} />),
	// 6 low and hidden
	o(S(62), S(62) + 210, 'pill', <SubscribePill at={S(62)} />),
	o(W0(64, 'five'), S(65) - 4, 'five', <Dim at={W0(64, 'five')} a={A('c16_low', 'sea')} b={A('c16_low', 'belly')} text="5 M" sub="ITS MAKERS SAY" />),
	o(W0(68, 'twenty'), S(70) - 4, 'radar', <Tag at={W0(68, 'twenty')} on={A('c17_radar', 'radar')} text="RADAR · 25 M UP" dx={-150} dy={-160} />),
	o(W0(69, 'thirty'), S(71) - 4, 'thirty', <Tag at={W0(69, 'thirty')} on={A('c17_radar', 'missile')} text="SEEN AT ≈ 30 KM" sub={CALC} dx={150} dy={170} />),
	o(W0(70, 'half'), S(72) - 4, 'warn', <Big at={W0(70, 'half')} text="≈ 30 SECONDS" sub={'OF WARNING · ' + CALC} />),
	// 7 the price
	o(W0(73, 'thick'), W0(74, 'six') - 4, 'thick', <Big at={W0(73, 'thick')} text="LOW AIR IS THICK AIR" sub="THE KIND YOU BREATHE" />),
	o(W0(74, 'six'), S(75) - 4, 'six', <Big at={W0(74, 'six')} text="6× THICKER AIR" sub={'SEA LEVEL vs 15 KM UP · ' + CALC} x={1300} scrim />),
	o(W0(75, 'back'), W0(76, 'burns') - 2, 'drag', <Tag at={W0(75, 'back')} on={A('c18_air', 'low_m')} text="THICK AIR PULLS BACK" dx={-160} dy={-190} />),
	o(W0(76, 'burns'), end('c18_air') - 4, 'fuel', <Tag at={W0(76, 'burns')} on={A('c18_air', 'low_m')} text="MORE FUEL BURNED" sub="TO KEEP ITS PACE" dx={-160} dy={-190} />),
	o(W0(74, 'sea'), S(75) - 4, 'sealevel', <Tag at={W0(74, 'sea')} on={A('c18_air', 'sea')} text="SEA LEVEL" dx={-140} dy={-110} size={40} />),
	o(W0(74, 'fifteen'), S(75) - 4, 'fifteen', <Tag at={W0(74, 'fifteen')} on={A('c18_air', 'high')} text="15 KM UP" dx={-140} dy={-90} size={40} />),
	o(S(77), S(80) - 4, 'parent', <Big at={S(77)} text="RUSSIAN PARENT MISSILE" sub="PUBLISHED FIGURES" size={72} y={760} />),
	o(W0(78, 'three'), S(82) - 4, 'hi', <Tag at={W0(78, 'three')} on={A('c19_trade', 'end_hi')} text="≈ 300 KM" sub="HIGH, THEN LOW" dx={-120} dy={-150} />),
	o(W0(79, 'hundred'), S(82) - 4, 'lo', <Tag at={W0(79, 'hundred')} on={A('c19_trade', 'end_lo')} text="≈ 120 KM" sub="LOW ALL THE WAY" dx={-120} dy={-200} />),
	o(W0(81, 'hide'), S(82) - 4, 'trade', <Big at={W0(81, 'hide')} text="HIDE LONGER, OR FLY FARTHER?" size={84} y={860} />),
	// 8 one tube
	o(W0(82, 'russia'), S(83) - 4, 'jv', <Big at={W0(82, 'russia')} text="DRDO + NPO MASHINOSTROYENIA" sub="BRAHMOS AEROSPACE · A JOINT VENTURE" size={72} />),
	o(W0(83, 'philippines'), S(84) - 2, 'phl', <Tag at={W0(83, 'philippines')} on={A('c21_philippines', 'philippines')} text="THE PHILIPPINES" sub="TO GUARD ITS COAST" dx={-170} dy={-150} />),
	o(S(84), W0(84, 'a', 1) - 2, 'rocket', <Big at={S(84)} text="A ROCKET TO START IT" size={96} />),
	o(W0(84, 'a', 1), W0(84, 'and') - 2, 'ramjet', <Big at={W0(84, 'a', 1)} text="A RAMJET TO CARRY IT" size={96} />),
	o(W0(84, 'and'), S(85) - 4, 'capturn', <Big at={W0(84, 'and')} text="A CAP THAT TURNS IT" size={96} />),
	o(W0(85, 'fuel') - 20, S(86) - 4, 'price', <Big at={W0(85, 'pay')} text="PAID FOR IN FUEL" size={96} />),
	o(W0(86, 'subscribe') - 40, S(87) + 30, 'pill2', <SubscribePill at={W0(86, 'subscribe') - 40} />),
	o(S(88), S(90) - 4, 'question', <Big at={S(88)} text="YOU'RE THE CAPTAIN" sub="HIGH AND FAR, OR LOW AND HIDDEN?" size={96} y={380} />),
	o(S(90), clipOf('c26_close').end, 'signoff', <SignOff at={S(90)} />),
];

/** the end of the last word, for a check in Root */
export const LAST_WORD = SE(91);
