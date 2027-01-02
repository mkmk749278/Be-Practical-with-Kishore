// node shotlist.mjs: every shot's start, length and name (seconds), and the three frames to look at
import {buildSync} from 'esbuild';
import {createRequire} from 'node:module';
import fs from 'node:fs';
const o = '.shotlist.cjs';
buildSync({entryPoints: ['src/scenes/film.tsx'], bundle: true, platform: 'node', format: 'cjs', outfile: o, external: ['react', 'remotion', 'react/jsx-runtime'], jsx: 'automatic', loader: {'.json': 'json'}, logLevel: 'error'});
const {PARTS} = createRequire(import.meta.url)('./' + o);
fs.unlinkSync(o);
const s = PARTS.flatMap((p) => p.shots).sort((a, b) => a.at - b.at);
const D = ((t) => Math.ceil(t.duration * 60) + t.outro * 60)(JSON.parse(fs.readFileSync('../vo/timing_film.json')));
s.forEach((x, i) => { const e = i + 1 < s.length ? s[i + 1].at : D; console.log([i, x.at, e, ((e - x.at) / 60).toFixed(2), x.name].join('\t')); });
