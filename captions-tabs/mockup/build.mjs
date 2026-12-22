// Writes html/<id>.html for every screen, then renders each to ../exports/<id>.png with headless Chrome (3x for a single phone, 2x for boards).
// Run: node design/captions-tabs/mockup/build.mjs [--v1|--v2] [id-prefix ...]
//   --v1: the three-tab screens, into exports/v1-three-tabs   --v2: the five tabs with the bottom slot, into exports/v2-slot
//   (first, once: swift design/captions-tabs/mockup/symbols.swift)
// Copied from design/cover-tabs/mockup/build.mjs. It reports each pane body's visible height and how far its content runs past it
// ("body visible/over"), so a cut row shows as a positive number; for v3 also each tab row's width ("tabs row/room"), then the contrast pairs.
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
const V1 = process.argv.includes('--v1'), V2 = process.argv.includes('--v2'), OLD = V1 || V2;
const { SCREENS, contrast } = await import(V1 ? './v1/screens-v1.mjs' : V2 ? './v2/screens-v2.mjs' : './screens.mjs');
const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, V1 ? '../exports/v1-three-tabs' : V2 ? '../exports/v2-slot' : '../exports'); const HTML = path.join(HERE, V1 ? 'html/v1' : V2 ? 'html/v2' : 'html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(HTML, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2).filter(a => !a.startsWith('--'));
// After the fonts load: v3's tab rows scroll their chosen tab into view (16 from the edge) and show a fade only at an edge with tabs past it;
// then clamp a scrolled body to its end, draw the scroll indicator where the content is taller than the body, and report.
const PAGE = (title, body) => `<!doctype html><html><head><meta charset="utf-8"><base href="${OLD ? "../../" : "../"}"><title>${title}</title><link rel="stylesheet" href="style.css"></head>
<body>${body}<script>
document.fonts.ready.then(()=>{const rep=[],tw=[];
 document.querySelectorAll('.tabclip').forEach(clip=>{const row=clip.querySelector('.tabrow');const vis=clip.clientWidth,full=row.offsetWidth;let off=0;
  if(clip.dataset.scrollto!==undefined){const it=row.children[+clip.dataset.scrollto];off=Math.max(0,it.offsetLeft+it.offsetWidth+16-vis);
   if(it===row.lastElementChild)off=full-vis;if(it.offsetLeft-off<16)off=it.offsetLeft-16;off=Math.max(0,Math.min(off,full-vis));}
  row.style.left=(-off)+'px';const L=clip.querySelector('.fadeL'),R=clip.querySelector('.fadeR');
  if(L)L.style.display=off>0.5?'block':'none';if(R)R.style.display=full-off-vis>0.5?'block':'none';tw.push(full.toFixed(1)+'/'+vis)});
 document.querySelectorAll('#tabbody').forEach(tb=>{const sc=tb.querySelector('#scroll');const vis=tb.clientHeight,full=sc.scrollHeight;
 const now=sc.dataset.center&&sc.querySelector('#now');const want=now?now.offsetTop-(vis-now.offsetHeight)/2:0;const off=Math.max(0,Math.min(want,full-vis));sc.style.transform='translateY('+(-off)+'px)';
 if(full-vis>1){const ind=document.createElement('div');const h=Math.max(36,vis*vis/full);ind.style.cssText='position:absolute;right:3px;width:3px;border-radius:2px;background:rgba(255,255,255,0.45);top:'+(4+(vis-h-8)*off/Math.max(1,full-vis))+'px;height:'+h+'px';tb.appendChild(ind)}
 rep.push(vis+'/'+(full-vis))});
 document.title='H:'+Math.ceil(document.body.scrollHeight)+' C:'+rep.join(',')+(tw.length?' T:'+tw.join(','):'')});</script></body></html>`;
const base = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/9da32de1-5d4c-4b46-ba05-47e7d9d88678/scratchpad/chrome'];
// Headless Chrome now and then exits non-zero on this Mac (a profile lock left by the previous run); try three times.
const run = (args, opts) => { for (let i = 0; ; i++) { try { return execFileSync(CHROME, args, opts); } catch (e) { if (i === 2) throw e; execFileSync('sleep', ['1']); } } };
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const flags = [...base, `--force-device-scale-factor=${sc.scale}`];
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.name, sc.html));
  const url = 'file://' + file; const w = sc.w; let h = sc.h;
  const dom = run([...flags, `--window-size=${w},${h === 'auto' ? 2400 : h}`, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const m = dom.match(/<title>H:(\d+) C:([^ <]*)(?: T:([^<]*))?<\/title>/);
  if (h === 'auto') h = m ? +m[1] : 2400;
  if (!sc.measure) run([...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, sc.id + '.png')}`, url], { stdio: 'ignore' });
  console.log(sc.id, w + 'x' + h, '@' + sc.scale + 'x', m && m[2] ? 'body visible/over ' + m[2] : '', m && m[3] ? ' tabs row/room ' + m[3] : '');
}
console.log('\ncontrast');
for (const [n, v, need] of contrast()) console.log(' ', v.toFixed(2), need > 0 ? (v >= need ? 'ok  ' : 'LOW ') : 'info', n);
