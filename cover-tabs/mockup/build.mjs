// Writes html/<id>.html for every screen, then renders each to ../exports/<id>.png with headless Chrome (3x for a single phone, 2x for boards).
// Run: node design/cover-tabs/mockup/build.mjs [id-prefix ...]   (first, once: swift design/cover-tabs/mockup/symbols.swift)
// Copied from design/landscape-player-trim/mockup/build.mjs. It reports each pane body's visible height and how far its content runs past it
// ("body visible/over"), so a cut row shows as a positive number, and prints the contrast pairs at the end.
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
import { SCREENS, contrast } from './screens.mjs';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '../exports'); const HTML = path.join(HERE, 'html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(HTML, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
// After the fonts load: clamp a scrolled body to its end, draw the scroll indicator where the content is taller than the body, and report.
const PAGE = (title, body) => `<!doctype html><html><head><meta charset="utf-8"><base href="../"><title>${title}</title><link rel="stylesheet" href="style.css"></head>
<body>${body}<script>
document.fonts.ready.then(()=>{const rep=[];document.querySelectorAll('#tabbody').forEach(tb=>{const sc=tb.querySelector('#scroll');const vis=tb.clientHeight,full=sc.scrollHeight;
 const want=Math.abs(+((sc.style.transform.match(/-?[0-9.]+/)||[0])[0]));const off=Math.max(0,Math.min(want,full-vis));sc.style.transform='translateY('+(-off)+'px)';
 if(full-vis>1){const ind=document.createElement('div');const h=Math.max(36,vis*vis/full);ind.style.cssText='position:absolute;right:3px;width:3px;border-radius:2px;background:rgba(255,255,255,0.45);top:'+(4+(vis-h-8)*off/Math.max(1,full-vis))+'px;height:'+h+'px';tb.appendChild(ind)}
 rep.push(Math.round(vis)+'/'+Math.round(full-vis))});
 document.title='H:'+Math.ceil(document.body.scrollHeight)+' C:'+rep.join(',')});</script></body></html>`;
const base = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=/tmp/cover-tabs-chrome'];
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const flags = [...base, `--force-device-scale-factor=${sc.scale}`];
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.name, sc.html));
  const url = 'file://' + file; const w = sc.w; let h = sc.h;
  const dom = execFileSync(CHROME, [...flags, `--window-size=${w},${h === 'auto' ? 2400 : h}`, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const m = dom.match(/<title>H:(\d+) C:([^<]*)<\/title>/);
  if (h === 'auto') h = m ? +m[1] : 2400;
  execFileSync(CHROME, [...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, sc.id + '.png')}`, url], { stdio: 'ignore' });
  console.log(sc.id, w + 'x' + h, '@' + sc.scale + 'x', m && m[2] ? 'body visible/over ' + m[2] : '');
}
console.log('\ncontrast');
for (const [n, v, need] of contrast()) console.log(' ', v.toFixed(2), need > 0 ? (v >= need ? 'ok  ' : 'LOW ') : 'info', n);
