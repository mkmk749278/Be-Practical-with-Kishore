// Fill-the-screen measurement (PLAYBOOK §9.2): renders 4 frames per shot with labels hidden and the mat keyed green.
// node fit_measure.mjs <shots.tsv> <outdir> [shot names]; shots.tsv = name, at, end per shot.
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
const [,, tsv, out, ...names] = process.argv;
const rows = fs.readFileSync(tsv, 'utf8').trim().split('\n').map((l) => l.split('\t'));
const serveUrl = await bundle({entryPoint: process.cwd() + '/src/index.ts', publicDir: process.cwd() + '/public'});
const inputProps = {measure: true};
const comp = await selectComposition({serveUrl, id: 'electronics', inputProps});
fs.mkdirSync(out, {recursive: true});
for (const [name, at, end] of rows) {
  if (names.length && !names.includes(name)) continue;
  const a = +at, e = +end;
  for (const q of [0.05, 0.35, 0.65, 0.95]) {
    const f = Math.min(e - 14, Math.round(a + q * (e - a)));
    try { await renderStill({composition: comp, serveUrl, frame: f, output: `${out}/${name.replace(/[^a-z0-9]+/gi, '_')}@${q}.png`, scale: 0.25, inputProps}); } catch (err) { console.log('SKIP', name, f); }
  }
}
console.log('done');
