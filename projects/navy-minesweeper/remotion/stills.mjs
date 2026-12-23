// node stills.mjs OUT frame[,frame...] [scale]: review stills of the whole film, three at a time
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import fs from 'node:fs';
const [out, list, scale = '0.5'] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
const exe = '/opt/pw-browsers/chromium';
const b = process.env.BUNDLE && fs.existsSync(process.env.BUNDLE) ? process.env.BUNDLE : await bundle({entryPoint: 'src/index.ts', outDir: process.env.BUNDLE});
const comp = await selectComposition({serveUrl: b, id: 'minesweeper', browserExecutable: fs.existsSync(exe) ? exe : undefined});
const q = list.split(',').map(Number);
const go = async () => {
	const br = await openBrowser('chrome', {browserExecutable: fs.existsSync(exe) ? exe : undefined});
	while (q.length) {
		const f = q.shift();
		try { await renderStill({composition: comp, serveUrl: b, frame: f, output: `${out}/${String(f).padStart(5, '0')}.jpg`, imageFormat: 'jpeg', scale: Number(scale), puppeteerInstance: br}); } catch (e) { console.log(f, String(e).slice(0, 300)); }
	}
	await br.close({silent: true});
};
await Promise.all([go(), go(), go()]);
