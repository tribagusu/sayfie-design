// Writes html/<id>.html for every screen and the board, then renders each to ../exports/<id>.png with headless Chrome at 3x.
// Run: node design/confirm-panel/mockup/build.mjs [id-prefix ...]   (first: swift design/confirm-panel/mockup/symbols.swift; the board reads contrast.py --json)
// Copied from design/onboarding/mockup/build.mjs; the after-fonts script now drives the panel's scroll area (.pscroll) at accessibility sizes.
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
import { SCREENS } from './screens.mjs';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '../exports'); const HTML = path.join(HERE, 'html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(HTML, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
// After the fonts load: when the panel's words are longer than their area, clamp the scroll offset, show the hairline over the pinned buttons
// and the scroll indicator (iOS shows it while scrolling), and report the panel's height and the overflow in the title.
const PAGE = (title, body) => `<!doctype html><html><head><meta charset="utf-8"><base href="../"><title>${title}</title><link rel="stylesheet" href="style.css"></head>
<body>${body}<script>
document.fonts.ready.then(()=>{let over=0;document.querySelectorAll('.pscroll').forEach(sc=>{const inn=sc.querySelector('.pinner');const vis=sc.clientHeight,full=inn.scrollHeight;over=full-vis;
 const want=Math.abs(+((inn.style.transform.match(/-?[0-9.]+/)||[0])[0]));const off=Math.max(0,Math.min(want,full-vis));inn.style.transform='translateY('+(-off)+'px)';
 if(full>vis+1){const bar=sc.parentElement.querySelector('.pbar');bar.style.boxShadow='inset 0 1px 0 rgba(255,255,255,0.16)';const ind=sc.querySelector('.pind');const h=Math.max(36,vis*vis/full);
  ind.style.display='block';ind.style.top=(4+(vis-h-8)*off/Math.max(1,full-vis))+'px';ind.style.height=h+'px'}});
 const p=document.getElementById('panel');document.title='H:'+Math.ceil(document.body.scrollHeight)+' O:'+over+' P:'+(p?Math.round(p.getBoundingClientRect().height):0)});</script></body></html>`;
const flags = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=3', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=/tmp/confirm-panel-chrome'];
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.name, sc.html));
  const url = 'file://' + file; const w = sc.w; let h = sc.h;
  const dom = execFileSync(CHROME, [...flags, `--window-size=${w},${h === 'auto' ? 1400 : h}`, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const m = dom.match(/<title>H:(\d+) O:(-?[0-9.]+) P:(\d+)<\/title>/);
  if (h === 'auto') h = m ? +m[1] : 2000;
  execFileSync(CHROME, [...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, sc.id + '.png')}`, url], { stdio: 'ignore' });
  console.log(sc.id, w + 'x' + h, m ? 'panel ' + m[3] + ' overflow ' + Math.round(+m[2]) : '');
}
