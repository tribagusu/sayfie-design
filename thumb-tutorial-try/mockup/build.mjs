// Writes html/<id>.html for every screen, then renders each to ../exports/<id>.png with headless Chrome (3x for a single phone, 2x for boards).
// Run: node design/thumb-tutorial-try/mockup/build.mjs [id-prefix ...]   (first, once: swift design/thumb-tutorial-try/mockup/symbols.swift)
// Copied from design/recording-tips/mockup/build.mjs; it also reports the bubble's height and whether it reached its ceiling.
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
import { SCREENS, CONTRAST } from './screens.mjs';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '../exports'); const HTML = path.join(HERE, 'html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(HTML, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
// After the fonts load: report the page height, and each bubble's height and whether its content is taller than its room (over > 0).
const PAGE = (title, body) => `<!doctype html><html><head><meta charset="utf-8"><base href="../"><title>${title}</title><link rel="stylesheet" href="style.css"></head>
<body>${body}<script>
document.fonts.ready.then(()=>{const rep=[];document.querySelectorAll('#bubble').forEach(b=>{const i=b.firstElementChild;rep.push(Math.round(i.getBoundingClientRect().height)+'/'+Math.round(i.getBoundingClientRect().height-b.clientHeight))});
 document.title='H:'+Math.ceil(document.body.scrollHeight)+' B:'+rep.join(',')});</script></body></html>`;
const base = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check'];
// Headless Chrome now and then exits 2 on start; a fresh profile and a second try get past it.
let run = 0;
function chrome(args, opts) {
  for (let i = 0; ; i++) {
    try { return execFileSync(CHROME, [...args, `--user-data-dir=/tmp/thumb-tutorial-try-chrome-${process.pid}-${run++}`], opts); }
    catch (e) { if (i >= 3) throw e; }
  }
}
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const flags = [...base, `--force-device-scale-factor=${sc.scale}`];
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.name, sc.html));
  const url = 'file://' + file; const w = sc.w; let h = sc.h;
  const dom = chrome([...flags, `--window-size=${w},${h === 'auto' ? 3000 : h}`, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const m = dom.match(/<title>H:(\d+) B:([^<]*)<\/title>/);
  if (h === 'auto') h = m ? +m[1] : 3000;
  chrome([...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, sc.id + '.png')}`, url], { stdio: 'ignore' });
  console.log(sc.id, w + 'x' + h, '@' + sc.scale + 'x', m && m[2] ? 'bubble height/overflow ' + m[2] : '');
}
console.log('\ncontrast (WCAG, composited)');
for (const [n, v, need] of CONTRAST) console.log(' ', v.toFixed(2), need ? (v >= need ? 'ok  (needs ' + need + ')' : 'FAIL (needs ' + need + ')') : 'info', n);
