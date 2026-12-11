// Stills at given film frames: node frames_check.mjs <outdir> <label> <frame> [<frame> ...]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
const [,, out, label, ...frames] = process.argv;
const serveUrl = await bundle({entryPoint: process.cwd() + '/src/index.ts', publicDir: process.cwd() + '/public'});
const comp = await selectComposition({serveUrl, id: 'electronics', inputProps: {}});
fs.mkdirSync(out, {recursive: true});
for (const f of frames) {
  try { await renderStill({composition: comp, serveUrl, frame: +f, output: `${out}/${label}_${f}.jpg`, imageFormat: 'jpeg', scale: 0.5, inputProps: {}}); } catch (e) { console.log('SKIP', f, String(e).slice(0, 160)); }
}
console.log('done');
