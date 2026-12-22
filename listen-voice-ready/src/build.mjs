// Writes html/<id>.html for every screen and the board, then renders each to ../exports/<id>.png with headless Chrome at 3x.
// Run: node design/listen-voice-ready/src/build.mjs [id-prefix ...]   (symbols: swift design/listen-voice-ready/src/symbols.swift)
// Copied from design/listen-voice-picker/src/build.mjs (2026-12-18). The page script now stacks the bottom inset the way SwiftUI will:
//   the chip's face 8 pt above the dock, the voice bar 8 pt above the chip, the pause pill 8 pt above the topmost of those;
//   the reading list ends 28 pt (the fade) above the topmost floating piece. It logs:
//   CHIP w x h, PILL w/available x h, LIST (visible list height), CUR (current sentence bottom / list height), COVER-<id> if the current
//   sentence touches the chip, the bar or the pill, FILT one|wrap (needed/available) for the sheet's filter row, ROW and TOUCH as before.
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
 const R=e=>e.getBoundingClientRect(), $=id=>document.getElementById(id);
 const filt=[];document.querySelectorAll('.filt3').forEach(f=>{const r1=f.querySelector('.frow1');const need=[...f.querySelectorAll('.ddb')].reduce((a,b)=>a+b.offsetWidth,0)+16,avail=f.clientWidth;if(need>avail+0.5)f.classList.add('wrap');filt.push((f.classList.contains('wrap')?'wrap':'one')+'('+Math.round(need)+'/'+Math.round(avail)+')')});
 let minAv=1e9,maxNeed=0;document.querySelectorAll('.vtext').forEach(t=>{const n=t.querySelector('.vname');if(!n)return;const row=n.parentElement.classList.contains('row')?n.parentElement:null;const avail=t.clientWidth-(row?([...row.children].filter(c=>c!==n).reduce((a,c)=>a+c.offsetWidth+6,0)):0);minAv=Math.min(minAv,avail);const w0=n.style.width,d0=n.style.display;n.style.display='inline-block';n.style.width='max-content';maxNeed=Math.max(maxNeed,n.offsetWidth);n.style.width=w0;n.style.display=d0});
 const touch=[];document.querySelectorAll('.vrow').forEach(r=>{const s=r.querySelector('.startgt'),b=r.querySelector('.seltgt');if(s&&b){const a=R(s),c=R(b);if(a.right>c.left+0.5&&c.right>a.left+0.5&&a.bottom>c.top+0.5&&c.bottom>a.top+0.5)touch.push(r.dataset.name)}});
 const dk=$('dock'),rd0=$('reading'),vb=$('voicebar'),scr=$('screen'),pr=$('pillrow'),cr=$('chiprow');
 if(dk&&scr){const H0=scr.clientHeight,top=e=>R(e).top-R(scr).top;const dt=top(dk);let above=H0-dt;
   if(cr){cr.style.bottom=(above+8)+'px';above=H0-top(cr)}
   if(vb){vb.style.bottom=(above+(cr?8:10))+'px';above=H0-top(vb)}
   if(pr){pr.style.bottom=(above+(cr||vb?8:10))+'px';above=H0-top($('pill'))}
   const topFloat=H0-above;const fl=cr||vb||pr;
   if(rd0)rd0.style.height=(topFloat-(fl?28:0)-rd0.offsetTop)+'px';
   const fd=$('fade');if(fd&&fl){fd.style.top=(topFloat-28)+'px';fd.style.bottom=(H0-dt)+'px';fd.style.background='linear-gradient(to bottom, rgba(0,0,0,0) 0px, #000 28px, #000 100%)'}
   document.body.dataset.dock=Math.round(H0-dt)}
 document.querySelectorAll('[data-anchor]').forEach(m=>{const a=$(m.dataset.anchor);if(!a)return;const host=m.offsetParent||document.body;const ra=R(a),rs=R(host);m.style.right=(rs.right-ra.right)+'px';m.style.left='auto';if(m.dataset.below){m.style.top=(ra.bottom-rs.top+6)+'px';m.style.bottom='auto';if(m.dataset.lead){m.style.left=(ra.left-rs.left)+'px';m.style.right='auto'}}else{m.style.bottom=(rs.bottom-ra.top+8)+'px';m.style.top='auto'}});
 const sc=$('scroll');
 if(sc&&sc.dataset.to){const t=$(sc.dataset.to);if(t){const y=R(t).top-R(sc.firstElementChild).top;sc.firstElementChild.style.marginTop=(-(y-(+sc.dataset.off||0)))+'px'}}
 const rd=$('reading');
 if(rd){const c=$('cur'),inner=rd.firstElementChild;if(c){const r0=R(rd);const w=$('word');const byWord=rd.dataset.follow==='top'&&w;const a=byWord?w:c;
   const target=rd.dataset.follow==='top'&&!w?r0.top+4:r0.top+0.3*(r0.bottom-r0.top);const s=Math.max(0,R(a).top-target);inner.style.marginTop=(-s)+'px';}}
 let h=document.body.scrollHeight;
 const cut=[];document.querySelectorAll('span,div').forEach(e=>{if(e.children.length===0&&e.textContent.trim()&&(e.scrollWidth>e.clientWidth+1)&&getComputedStyle(e).overflow!=='visible')cut.push(e.textContent.trim().slice(0,30))});
 const cur=(rd&&rd.dataset.follow==='top'&&$('word'))||$('cur');let cover='';
 ['chip1','voicebar','pill'].forEach(id=>{const f=$(id);if(f&&cur){const a=R(f),b=R(cur);if(b.bottom>a.top-28&&b.top<a.bottom)cover+=' COVER-'+id;}});
 const pl=$('pill');const pinfo=pl&&scr?' PILL '+Math.round(pl.offsetWidth)+'/'+Math.round(scr.clientWidth-32)+'x'+Math.round(pl.offsetHeight):'';
 const ch=$('chip1');const cinfo=ch&&scr?' CHIP '+Math.round(ch.offsetWidth)+'x'+Math.round(ch.offsetHeight):'';
 const listinfo=rd?' LIST '+Math.round(rd.clientHeight):'';
 const curinfo=cur&&rd?' CUR '+Math.round(R(cur).bottom-R(rd).top)+'/'+Math.round(rd.clientHeight):'';
 const mn=$('menu');const minfo=mn&&scr?' MENU '+Math.round(mn.offsetWidth)+'x'+Math.round(mn.offsetHeight)+' top '+Math.round(R(mn).top-R(scr).top):'';
 const ov=[];document.querySelectorAll('.dkrow').forEach(r=>{const rb=R(r);const ks=[...r.querySelectorAll('.dk')].map(R);ks.forEach((a,i)=>{if(a.left<rb.left-0.5||a.right>rb.right+0.5)ov.push('edge'+i);ks.slice(i+1).forEach((b,j)=>{if(a.right>b.left+0.5&&b.right>a.left+0.5)ov.push(i+'/'+(i+j+1))})})});
 const rows=minAv<1e9?' ROW '+Math.round(minAv)+'/'+Math.round(maxNeed):'';
 document.querySelectorAll('[data-measure]').forEach(e=>{const t=$(e.dataset.measure);if(t)e.textContent=Math.round(t.offsetWidth)+' x '+Math.round(t.offsetHeight)+' pt'});
 document.title='H:'+Math.ceil(h)+' X:'+cut.join('|')+cover+(ov.length?' OVERLAP '+ov.join(','):'')+(touch.length?' TOUCH '+touch.join(','):'')+(filt.length?' FILT '+filt.join(','):'')+(document.body.dataset.dock?' DOCK '+document.body.dataset.dock:'')+rows+cinfo+pinfo+minfo+listinfo+curinfo});</script></body></html>`;
const flags = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=3', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=' + path.join(process.env.TMPDIR || '/tmp', 'listen-voice-ready-chrome')];
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.name, sc.html));
  const url = 'file://' + file; const w = sc.w || 393; let h = sc.h || 852;
  const dom = run([...flags, `--window-size=${w},${h === 'auto' ? 4000 : h}`, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const m = dom.match(/<title>H:(\d+) X:([^<]*)<\/title>/);
  if (h === 'auto') h = m ? +m[1] : 4000;
  run([...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, sc.id + '.png')}`, url], { stdio: 'ignore' });
  console.log(sc.id.padEnd(28), (w + 'x' + h).padEnd(9), m ? (m[2] || 'ok') : 'no report');
}
