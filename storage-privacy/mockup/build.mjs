// Writes html/<id>.html for every screen and board, then renders each to ../exports/<id>.png with headless Chrome at 2x.
// Run: node design/storage-privacy/mockup/build.mjs [id-prefix ...]
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
import { SCREENS } from './screens.mjs';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '../exports'); const HTML = path.join(HERE, 'html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(HTML, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
const PAGE = (title, body) => `<!doctype html><html><head><meta charset="utf-8"><base href="../"><title>${title}</title><link rel="stylesheet" href="style.css"></head>
<body>${body}<script>
document.fonts.ready.then(()=>{const sc=document.getElementById('scroll');if(sc&&sc.dataset.to){if(sc.dataset.to==='__end'){sc.scrollTop=sc.scrollHeight}else{const t=document.getElementById(sc.dataset.to);if(t){let y=0,e=t;while(e&&e!==sc){y+=e.offsetTop;e=e.offsetParent}sc.scrollTop=y-(+sc.dataset.off||0)}}}
const s=document.getElementById('screen');let h=s?s.getBoundingClientRect().height:document.body.scrollHeight;
if(s&&s.dataset.auto==='1'){h=Math.max(896,Math.ceil(s.scrollHeight+34));s.style.height=h+'px';const hm=document.createElement('div');hm.className='abs';hm.style.cssText='left:140px;top:'+(h-14)+'px;width:134px;height:5px;border-radius:3px;background:#fff';s.appendChild(hm)}
if(!s)h=Math.ceil(document.body.scrollHeight);document.title='H:'+Math.ceil(h)});</script></body></html>`;
const flags = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=/tmp/sp-chrome'];
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.name, sc.html));
  const url = 'file://' + file; const w = sc.w || 414; let h = sc.h || 896;
  if (sc.h === 'auto' || sc.auto) { const dom = execFileSync(CHROME, [...flags, `--window-size=${w},1200`, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); const m = dom.match(/<title>H:(\d+)<\/title>/); h = m ? +m[1] : 2000; }
  execFileSync(CHROME, [...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, sc.id + '.png')}`, url], { stdio: 'ignore' });
  console.log(sc.id, w + 'x' + h);
}
