#!/usr/bin/env node
// Usage: node tools/scene_cues.mjs projects/<slug>/vo/timing.json projects/<slug>/remotion/src/scenes/*.tsx
// check every w0(id,'word') in the scenes resolves (fails loud before a render)
import fs from 'fs';
const T = JSON.parse(fs.readFileSync(process.argv[2]));
const norm = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '');
let bad = 0;
for (const f of process.argv.slice(3)) {
  const src = fs.readFileSync(f, 'utf8');
  for (const m of src.matchAll(/w[01]\((\d+), '([^']+)'(?:, (\d+))?\)/g)) {
    const s = T.sentences[+m[1] - 1]; const q = m[2].split(' ').map(norm); const nth = +(m[3] || 0);
    const ws = T.words.slice(s.w0, s.w1 + 1); let seen = 0, ok = false;
    for (let i = 0; i + q.length <= ws.length; i++) if (q.every((p, k) => norm(ws[i + k].w).startsWith(p))) { if (seen++ === nth) { ok = true; break; } }
    if (!ok) { bad++; console.log(`${f}: no "${m[2]}" in S${m[1]}: ${s.text}`); }
  }
}
console.log(bad ? `${bad} bad cues` : 'all cues resolve');
