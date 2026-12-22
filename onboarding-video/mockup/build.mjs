// Writes html/<id>.html for every export, then renders each to ../exports/<id>.png with headless Chrome at 2x.
// Run: node design/onboarding-video/mockup/build.mjs [id-prefix ...]   (first: swift design/onboarding-video/mockup/symbols.swift)
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const { SCREENS } = await import(process.env.SCREENS ? path.resolve(process.env.SCREENS) : './screens.mjs');
const OUT = process.env.OUT ? path.resolve(process.env.OUT) : path.resolve(HERE, '../exports'); const HTML = path.join(HERE, 'html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(HTML, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
const PAGE = (title, body) => `<!doctype html><html><head><meta charset="utf-8"><base href="../"><title>${title}</title><link rel="stylesheet" href="style.css"></head>
<body>${body}<script>document.fonts.ready.then(()=>{document.title='H:'+Math.ceil(document.body.scrollHeight)+' W:'+Math.ceil(document.body.scrollWidth)})</script></body></html>`;
const flags = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=/tmp/onbv-chrome'];
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.name, sc.html));
  const url = 'file://' + file; const w = sc.w; let h = sc.h;
  if (h === 'auto') {
    const dom = execFileSync(CHROME, [...flags, `--window-size=${w},1400`, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    const m = dom.match(/<title>H:(\d+)/); h = m ? +m[1] : 2000;
  }
  execFileSync(CHROME, [...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, sc.id + '.png')}`, url], { stdio: 'ignore' });
  console.log(sc.id, w + 'x' + h);
}
