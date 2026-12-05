// Stills chosen from assets/commons (manifest.json carries each one's author and licence). Gaps being fetched are
// named here once, so the shot list never changes when a better photo arrives.
export const SEA = 'marinaday_01.jpg'; // Marina Beach by day (fetching; Commons)
export const LEH = 'leh_19_fields-ladakh-jpg.jpg'; // Leh airport, seen from Spituk (Commons, CC BY-SA 4.0)
export const HAWK = 'hawk_01.jpg'; // Task Force Hawk Apaches, Albania 1999 (US Army, public domain; fetching)
export const LCHPH = 'lch_01.jpg'; // HAL LCH at Aero India, Bengaluru (Commons; refetching)

import MAN from '../../../media/commons_manifest.json';
/** whether a still is in hand (in the tracked manifest); each use has a drawn or footage fallback until then */
export const have = (file: string): boolean => (MAN as {file: string}[]).some((m) => m.file === file);
