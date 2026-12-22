// Fast check stills from a film's Remotion project: one bundle, one browser, N pages at once, tiled by the caller.
//   node scripts/remotion_stills.mjs <remotion dir> <composition> <outdir> <frame,frame,...> [scale 0.33] [pages 4]
import path from 'node:path';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const [dir, id, out, list, scale = '0.33', pages = '4'] = process.argv.slice(2);
const req = createRequire(path.resolve(dir, 'package.json'));
const {bundle} = req('@remotion/bundler');
const {selectComposition, renderStill, openBrowser} = req('@remotion/renderer');
const root = path.resolve(dir);
const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts'), symlinkPublicDir: true, webpackOverride: (c) => ({...c, resolve: {...c.resolve, modules: [path.join(root, 'node_modules'), 'node_modules']}})});
const browserExecutable = process.env.CHROME_HEADLESS_SHELL || fs.globSync('/opt/pw-browsers/chromium_headless_shell-*/chrome-*/chrome-headless-shell')[0] || '/opt/pw-browsers/chromium';
const opts = {browserExecutable, chromiumOptions: {gl: 'swangle'}};
const browser = await openBrowser('chrome', opts);
const composition = await selectComposition({serveUrl, id, puppeteerInstance: browser, ...opts});
fs.mkdirSync(out, {recursive: true});
const q = list.split(',').map(Number);
await Promise.all(Array.from({length: +pages}, async () => {
	for (let f; (f = q.shift()) !== undefined; ) {
		await renderStill({serveUrl, composition, frame: f, output: path.join(out, `f${String(f).padStart(5, '0')}.jpeg`), imageFormat: 'jpeg', jpegQuality: 80, scale: +scale, puppeteerInstance: browser, ...opts}).catch((e) => console.log(f, String(e.message).slice(0, 200)));
	}
}));
await browser.close({silent: true}).catch(() => {});
process.exit(0);
