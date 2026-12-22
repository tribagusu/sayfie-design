// Writes html/<id>.html for every screen and board, then renders each to ../exports/<id>.png with headless Chrome at 2x.
// Run: node design/pro-subscription/mockup/build.mjs [id-prefix ...]   (first, once: swift design/pro-subscription/mockup/symbols.swift)
// Copied from design/pro-plans/mockup/build.mjs; adds the 'free' check (FREE:): any text with 'free' set larger, or as large and bolder, than a tile price. After the fonts load, the page: scrolls #scroll to its target, centres a result at 42%
// of the room (ProResultBody), grows a whole-scroll frame to its content, and reports any text that runs past its box ("cut") and the
// pinned area's top, so a truncation or an overflow shows in the log. The contrast pairs print at the end.
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
import { SCREENS } from './screens.mjs';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '../exports'); const HTML = path.join(HERE, 'html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(HTML, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
// headless Chrome now and then exits 2 on a screenshot; one more try clears it
const run = (args, opts) => { for (let i = 0; ; i++) { try { return execFileSync(CHROME, args, opts); } catch (e) { if (i >= 2) throw e; } } };
const PAGE = (title, body) => `<!doctype html><html><head><meta charset="utf-8"><base href="../"><title>${title}</title><link rel="stylesheet" href="style.css"></head>
<body>${body}<script>
document.fonts.ready.then(()=>{
 const sc=document.getElementById('scroll');
 if(sc&&sc.dataset.to){if(sc.dataset.to==='__end'){sc.scrollTop=sc.scrollHeight}else{const t=document.getElementById(sc.dataset.to);if(t){let y=0,e=t;while(e&&e!==sc){y+=e.offsetTop;e=e.offsetParent}sc.scrollTop=y-(+sc.dataset.off||0)}}}
 const room=document.getElementById('room'),rb=document.getElementById('resultBlock');
 if(room&&rb){rb.style.top=Math.max(0,room.clientHeight*(+rb.dataset.at||0.42)-rb.offsetHeight/2)+'px'}
 const s=document.getElementById('screen');let h=s?s.getBoundingClientRect().height:document.body.scrollHeight;
 if(s&&s.dataset.auto==='1'){h=Math.max(896,Math.ceil(s.scrollHeight+(document.getElementById('pinned')?0:34)));s.style.height=h+'px';const hm=document.createElement('div');hm.className='abs';hm.style.cssText='left:140px;top:'+(h-14)+'px;width:134px;height:5px;border-radius:3px;background:#fff;z-index:40';s.appendChild(hm)}
 if(!s)h=Math.ceil(document.body.scrollHeight);
 const cut=[];document.querySelectorAll('span,div').forEach(e=>{if(e.children.length===0&&e.textContent.trim()&&(e.scrollWidth>e.clientWidth+1)&&getComputedStyle(e).overflow!=='visible')cut.push(e.textContent.trim().slice(0,30))});
 document.querySelectorAll('[data-tile]').forEach(t=>{t.querySelectorAll('span').forEach(sp=>{const r=sp.getBoundingClientRect(),tr=t.getBoundingClientRect();if(r.right>tr.right+0.5||r.left<tr.left-0.5)cut.push('tile:'+sp.textContent.trim().slice(0,20))})});
 const p=document.getElementById('pinned');const pt=p?Math.round(p.getBoundingClientRect().top):'-';
 const prices=[...document.querySelectorAll('[data-price]')].map(e=>getComputedStyle(e));let loud=[];
 if(prices.length){const ps=Math.max(...prices.map(c=>parseFloat(c.fontSize))),pw=Math.max(...prices.map(c=>+c.fontWeight));
  document.querySelectorAll('span,div').forEach(e=>{if(e.children.length===0&&/free/i.test(e.textContent)){const c=getComputedStyle(e),fs=parseFloat(c.fontSize),fw=+c.fontWeight;if(fs>ps||(fs===ps&&fw>=pw))loud.push(e.textContent.trim().slice(0,30))}})}
 document.title='H:'+Math.ceil(h)+' P:'+pt+' X:'+cut.join('|')+(loud.length?' FREE:'+loud.join('|'):'')});</script></body></html>`;
const flags = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=' + path.join(process.env.TMPDIR || '/tmp', 'pro-subscription-chrome')];
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.name, sc.html));
  const url = 'file://' + file; const w = sc.w || 414; let h = sc.h || 896;
  const dom = run([...flags, `--window-size=${w},${h === 'auto' ? 3000 : h}`, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const m = dom.match(/<title>H:(\d+) P:([^ ]*) X:([^<]*)<\/title>/);
  if (h === 'auto') h = m ? +m[1] : 3000;
  run([...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, sc.id + '.png')}`, url], { stdio: 'ignore' });
  console.log(sc.id.padEnd(44), (w + 'x' + h).padEnd(9), m ? 'pinned top ' + m[2] + (m[3] ? '  CUT: ' + m[3] : '') : 'no report');
}
if (!only.length || only.includes('contrast')) console.log('\n' + execFileSync('python3', ['-I', path.join(HERE, 'contrast.py')], { encoding: 'utf8' }));
