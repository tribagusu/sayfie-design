// Writes html/<id>.html for every screen, then renders each to ../exports/<id>.png with headless Chrome (3x for a single phone, 2x for boards).
// Run: node design/recording-tips/mockup/build.mjs [id-prefix ...]   (first, once: swift design/recording-tips/mockup/symbols.swift)
// Copied from design/confirm-panel/mockup/build.mjs; the after-fonts script drives every card's scroll area (.cscroll).
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
import { SCREENS, CONTRAST, CARD_CONTRAST } from './screens.mjs';
import { SCRIM_NOW, SCRIM_NEW } from './lib.mjs';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '../exports'); const HTML = path.join(HERE, 'html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(HTML, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
// After the fonts load: where a card's words are taller than their area, clamp the scroll offset, show the hairline over the pinned
// footer and the scroll indicator, and report each card's height and overflow in the title.
const PAGE = (title, body) => `<!doctype html><html><head><meta charset="utf-8"><base href="../"><title>${title}</title><link rel="stylesheet" href="style.css"></head>
<body>${body}<script>
document.fonts.ready.then(()=>{const rep=[];document.querySelectorAll('.cscroll').forEach(sc=>{const inn=sc.querySelector('.cinner');const vis=sc.clientHeight,full=inn.scrollHeight;const over=full-vis;
 const want=Math.abs(+((inn.style.transform.match(/-?[0-9.]+/)||[0])[0]));const off=Math.max(0,Math.min(want,full-vis));inn.style.transform='translateY('+(-off)+'px)';
 if(over>1){sc.nextElementSibling.style.boxShadow='inset 0 1px 0 rgba(255,255,255,0.16)';const ind=sc.querySelector('.cind');const h=Math.max(36,vis*vis/full);
  ind.style.display='block';ind.style.top=(4+(vis-h-8)*off/Math.max(1,full-vis))+'px';ind.style.height=h+'px'}
 rep.push(Math.round(sc.parentElement.getBoundingClientRect().height)+'/'+Math.round(over))});
 document.title='H:'+Math.ceil(document.body.scrollHeight)+' C:'+rep.join(',')});</script></body></html>`;
const base = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=/tmp/recording-tips-chrome'];
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const flags = [...base, `--force-device-scale-factor=${sc.scale}`];
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.name, sc.html));
  const url = 'file://' + file; const w = sc.w; let h = sc.h;
  const dom = execFileSync(CHROME, [...flags, `--window-size=${w},${h === 'auto' ? 2400 : h}`, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const m = dom.match(/<title>H:(\d+) C:([^<]*)<\/title>/);
  if (h === 'auto') h = m ? +m[1] : 2400;
  execFileSync(CHROME, [...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, sc.id + '.png')}`, url], { stdio: 'ignore' });
  console.log(sc.id, w + 'x' + h, '@' + sc.scale + 'x', m ? 'card height/overflow ' + m[2] : '');
}
console.log('\nscrim pairs (today ' + SCRIM_NOW + ' / proposed ' + SCRIM_NEW + ')');
for (const [n, f] of CONTRAST) console.log(' ', f(SCRIM_NOW).toFixed(2), '/', f(SCRIM_NEW).toFixed(2), n);
console.log('card pairs'); for (const [n, v, need] of CARD_CONTRAST) console.log(' ', v.toFixed(2), need ? (v >= need ? 'ok ' : 'FAIL') : 'info', n);
