// Writes html/<id>.html for every screen and the board, then renders each to ../exports/<id>.png with headless Chrome at 3x.
// Run: node design/listen-dock/src/build.mjs [id-prefix ...]   (first, once: swift design/listen-dock/src/symbols.swift)
// Copied from design/listen-ai-voice/ui/src/build.mjs; it also reports OVERLAP when two dock controls in one row touch or one runs past the row. After the fonts load, the page scrolls #scroll to its target, grows an auto-height
// board to its content, and reports: text that runs past its box (CUT), and whether the floating voice bar covers the sentence being read
// (COVER: the #cur element's box against #voicebar's), so a truncation or a covered highlight shows in the log.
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
 const sc=document.getElementById('scroll');
 if(sc&&sc.dataset.to){const t=document.getElementById(sc.dataset.to);if(t){const y=t.getBoundingClientRect().top-sc.firstElementChild.getBoundingClientRect().top;sc.firstElementChild.style.marginTop=(-(y-(+sc.dataset.off||0)))+'px'}}
 const rd=document.getElementById('reading'),vb0=document.getElementById('voicebar'),fd=document.getElementById('fade');
 if(fd&&vb0){const bt=vb0.getBoundingClientRect().top,ft=bt-28;fd.style.top=ft+'px';fd.style.background='linear-gradient(to bottom, rgba(0,0,0,0) 0px, #000 28px, #000 100%)'}
 if(rd){const c=document.getElementById('cur'),inner=rd.firstElementChild;if(c){const r0=rd.getBoundingClientRect();const bottom=vb0?vb0.getBoundingClientRect().top-28:r0.bottom;
   const w=document.getElementById('word');const byWord=rd.dataset.follow==='top'&&w;const a=byWord?w:c;
   const target=rd.dataset.follow==='top'&&!w?r0.top+4:r0.top+0.3*(bottom-r0.top);const s=Math.max(0,a.getBoundingClientRect().top-target);inner.style.marginTop=(-s)+'px';}}
 let h=document.body.scrollHeight;
 const cut=[];document.querySelectorAll('span,div').forEach(e=>{if(e.children.length===0&&e.textContent.trim()&&(e.scrollWidth>e.clientWidth+1)&&getComputedStyle(e).overflow!=='visible')cut.push(e.textContent.trim().slice(0,30))});
 const vb=document.getElementById('voicebar'),rdx=document.getElementById('reading'),cur=(rdx&&rdx.dataset.follow==='top'&&document.getElementById('word'))||document.getElementById('cur');let cover='';
 if(vb&&cur){const a=vb.getBoundingClientRect(),b=cur.getBoundingClientRect();if(b.bottom>a.top-28&&b.top<a.bottom)cover=' COVER';}
 const vbt=vb?Math.round(vb.getBoundingClientRect().top)+'-'+Math.round(vb.getBoundingClientRect().bottom):'-';
 const ov=[];document.querySelectorAll('.dkrow').forEach(r=>{const rb=r.getBoundingClientRect();const ks=[...r.querySelectorAll('.dk')].map(e=>e.getBoundingClientRect());ks.forEach((a,i)=>{if(a.left<rb.left-0.5||a.right>rb.right+0.5)ov.push('edge'+i);ks.slice(i+1).forEach((b,j)=>{if(a.right>b.left+0.5&&b.right>a.left+0.5)ov.push(i+'/'+(i+j+1))})})});
 document.title='H:'+Math.ceil(h)+' VB:'+vbt+' X:'+cut.join('|')+cover+(ov.length?' OVERLAP '+ov.join(','):'')});</script></body></html>`;
const flags = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=3', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=' + path.join(process.env.TMPDIR || '/tmp', 'listen-dock-chrome')];
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.name, sc.html));
  const url = 'file://' + file; const w = sc.w || 393; let h = sc.h || 852;
  const dom = run([...flags, `--window-size=${w},${h === 'auto' ? 4000 : h}`, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const m = dom.match(/<title>H:(\d+) VB:(\S*) X:([^<]*)<\/title>/);
  if (h === 'auto') h = m ? +m[1] : 4000;
  run([...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, sc.id + '.png')}`, url], { stdio: 'ignore' });
  console.log(sc.id.padEnd(40), (w + 'x' + h).padEnd(9), m ? 'bar ' + m[2] + (m[3] ? '  ' + m[3] : '') : 'no report');
}
