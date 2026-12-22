// Writes html/<id>.html for every screen, then renders each to ../exports/<id>.png with headless Chrome (3x for a single phone, 2x for boards).
// Run: node design/b-roll-on-screen/mockup/build.mjs [id-prefix ...]   (first, once: swift design/b-roll-on-screen/mockup/symbols.swift)
// Copied from design/captions-tabs/mockup/build.mjs. It reports each gesture line's height (one line is about 15 at Large) and how far
// each pane body's content runs past it ("body over"), then prints the contrast pairs.
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
import { SCREENS, contrast } from './screens.mjs';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '../exports'); const HTML = path.join(HERE, 'html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(HTML, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
const PAGE = (title, body) => `<!doctype html><html><head><meta charset="utf-8"><base href="../"><title>${title}</title><link rel="stylesheet" href="style.css"></head>
<body>${body}<script>
document.fonts.ready.then(()=>{const rep=[];
 document.querySelectorAll('#hint').forEach(h=>rep.push('hint '+Math.round(h.getBoundingClientRect().height)+'/'+Math.round(h.getBoundingClientRect().width)));
 document.querySelectorAll('#body').forEach(b=>{const s=b.querySelector('#scroll');if(s)rep.push('over '+Math.round(s.scrollHeight-s.clientHeight))});
 document.title='H:'+Math.ceil(document.body.scrollHeight)+' C:'+rep.join(',')});</script></body></html>`;
const base = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/9da32de1-5d4c-4b46-ba05-47e7d9d88678/scratchpad/chrome-b-roll-on-screen'];
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const flags = [...base, `--force-device-scale-factor=${sc.scale}`];
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.name, sc.html));
  const url = 'file://' + file; const w = sc.w; let h = sc.h;
  const dom = execFileSync(CHROME, [...flags, `--window-size=${w},${h === 'auto' ? 3000 : h}`, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const m = dom.match(/<title>H:(\d+) C:([^<]*)<\/title>/);
  if (h === 'auto') h = m ? +m[1] : 3000;
  execFileSync(CHROME, [...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, sc.id + '.png')}`, url], { stdio: 'ignore' });
  console.log(sc.id, w + 'x' + h, '@' + sc.scale + 'x', m && m[2] ? m[2] : '');
}
console.log('\ncontrast');
for (const [n, v, need] of contrast()) console.log(' ', v.toFixed(2), need > 0 ? (v >= need ? 'ok  ' : 'LOW ') : 'info', n);
