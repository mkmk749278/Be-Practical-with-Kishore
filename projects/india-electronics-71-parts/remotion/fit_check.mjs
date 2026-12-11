// One check still per shot at 60% of its length: node fit_check.mjs <shots.tsv> <outdir> [shot names]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
const [,, tsv, out, ...names] = process.argv;
const rows = fs.readFileSync(tsv, 'utf8').trim().split('\n').map((l) => l.split('\t'));
const serveUrl = await bundle({entryPoint: process.cwd() + '/src/index.ts', publicDir: process.cwd() + '/public'});
const inputProps = {};
const comp = await selectComposition({serveUrl, id: 'electronics', inputProps});
fs.mkdirSync(out, {recursive: true});
for (const [name, at, end] of rows) {
  if (names.length && !names.includes(name)) continue;
  const a = +at, e = +end;
  for (const q of [0.6]) {
    const f = Math.min(e - 14, Math.round(a + q * (e - a)));
    try { await renderStill({composition: comp, serveUrl, frame: f, output: `${out}/${name.replace(/[^a-z0-9]+/gi, '_')}@${q}.jpg`, imageFormat: "jpeg", scale: 0.5, inputProps}); } catch (err) { console.log('SKIP', name, f); }
  }
}
console.log('done');
