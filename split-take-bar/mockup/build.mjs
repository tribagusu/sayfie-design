// Writes html/<id>.html for every screen, then renders each to ../exports/<id>.png with headless Chrome (3x phones, 2x boards).
// Run: node design/split-take-bar/mockup/build.mjs [id-prefix ...]   (first, once: swift design/split-take-bar/mockup/symbols.swift)
// Copied from design/recording-tips/mockup/build.mjs; the after-fonts script reports any tile label wider than its tile.
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
import { SCREENS } from './screens.mjs';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '../exports'); const HTML = path.join(HERE, 'html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(HTML, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
const PAGE = (title, body) => `<!doctype html><html><head><meta charset="utf-8"><base href="../"><title>${title}</title><link rel="stylesheet" href="style.css"></head>
<body>${body}<script>
document.fonts.ready.then(()=>{const over=[];document.querySelectorAll('.lbl').forEach(l=>{const t=l.parentElement;const lw=l.getBoundingClientRect().width,tw=t.getBoundingClientRect().width;if(lw>tw-4)over.push(l.textContent+':'+lw.toFixed(1)+'/'+tw.toFixed(1))});
 const widest={};document.querySelectorAll('.lbl').forEach(l=>{const k=l.textContent;widest[k]=Math.max(widest[k]||0,l.getBoundingClientRect().width)});
 document.title='H:'+Math.ceil(document.body.scrollHeight)+' OVER:'+over.join(',')+' W:'+Object.entries(widest).map(([k,v])=>k+'='+v.toFixed(1)).join(',')});</script></body></html>`;
const base = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=/tmp/split-take-bar-chrome'];
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const flags = [...base, `--force-device-scale-factor=${sc.scale}`];
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.name, sc.html));
  const url = 'file://' + file; const w = sc.w; let h = sc.h;
  const dom = execFileSync(CHROME, [...flags, `--window-size=${w},${h === 'auto' ? 2400 : h}`, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const m = dom.match(/<title>H:(\d+) OVER:([^ ]*) W:([^<]*)<\/title>/);
  if (h === 'auto') h = m ? +m[1] : 2400;
  execFileSync(CHROME, [...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, sc.id + '.png')}`, url], { stdio: 'ignore' });
  console.log(sc.id, w + 'x' + h, '@' + sc.scale + 'x', m ? ('over[' + m[2] + '] ' + (sc.scale === 3 ? m[3] : '')) : 'no report');
}
