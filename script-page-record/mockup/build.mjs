// Writes html/<id>.html for every screen and board, then renders each to ../exports/<id>.png with headless Chrome
// (3x for the 393 pt iPhone 16 screens, 2x for the XR and the boards).
// Run: node design/script-page-record/mockup/build.mjs [id-prefix ...]   (first, once: swift design/script-page-record/mockup/symbols.swift)
// Adapted from design/pro-plans/mockup/build.mjs. After the fonts load the page reports any text that runs past its box ("cut").
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
import { SCREENS } from './screens.mjs';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '../exports'); const HTML = path.join(HERE, 'html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(HTML, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
const run = (args, opts) => { for (let i = 0; ; i++) { try { return execFileSync(CHROME, args, opts); } catch (e) { if (i >= 2) throw e; } } };
const PAGE = (title, body) => `<!doctype html><html><head><meta charset="utf-8"><base href="../"><title>${title}</title><link rel="stylesheet" href="style.css"></head>
<body>${body}<script>
document.fonts.ready.then(()=>{
 const cut=[];document.querySelectorAll('span,div').forEach(e=>{if(e.children.length===0&&e.textContent.trim()&&(e.scrollWidth>e.clientWidth+1)&&getComputedStyle(e).overflow!=='visible')cut.push(e.textContent.trim().slice(0,30))});
 const parts=[...document.querySelectorAll('[data-part]')].slice(0,12).map(e=>{const r=e.getBoundingClientRect();return e.dataset.part+':'+Math.round(r.top)+'-'+Math.round(r.bottom)+'/'+Math.round(r.left)+'-'+Math.round(r.right)});
 document.title='P:'+parts.join(' ')+' X:'+cut.join('|')});</script></body></html>`;
const base = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=' + path.join(process.env.TMPDIR || '/tmp', 'script-page-record-chrome')];
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.name, sc.html));
  const url = 'file://' + file; const scale = sc.w === 393 ? 3 : 2;
  const flags = [...base, `--force-device-scale-factor=${scale}`, `--window-size=${sc.w},${sc.h}`];
  const dom = run([...flags, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const m = dom.match(/<title>P:([^<]*) X:([^<]*)<\/title>/);
  run([...flags, `--screenshot=${path.join(OUT, sc.id + '.png')}`, url], { stdio: 'ignore' });
  console.log(sc.id.padEnd(34), `${sc.w}x${sc.h}@${scale}x`, m ? m[1] + (m[2] ? '  CUT: ' + m[2] : '') : 'no report');
}
