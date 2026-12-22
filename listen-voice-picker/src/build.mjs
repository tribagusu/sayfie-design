// Writes html/<id>.html for every screen and the board, then renders each to ../exports/<id>.png with headless Chrome at 3x.
// Run: node design/listen-voice-picker/src/build.mjs [id-prefix ...]   (the symbols are already rendered in assets/symbols)
// Copied from design/listen-voice-name/src/build.mjs (2026-12-17). New here, in the page script:
//  - the voice sheet's rows: for every .vtext (the flexible name column) it logs ROW minAvailable/maxNeeded pt, and CUT when a name is clipped;
//    for every .vrow it checks the Select button's 44 pt touch box against the star's (TOUCH when they overlap).
//  - the paused pill: placed 10 pt above the dock's measured top, or 8 pt above the voice bar; the reading list ends 28 pt above the topmost
//    floating piece (the fade), and COVER is logged when the current sentence (or spoken word) touches the pill or the bar.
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
 const R=e=>e.getBoundingClientRect();
 const fit=[];document.querySelectorAll('.vinfo').forEach(r=>{const n=r.querySelector('.vnote'),v=r.querySelector('.vvoice');const cs=getComputedStyle(r);const avail=r.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
   const nw=n&&n.textContent.trim()?n.scrollWidth:0,vw=v?v.offsetWidth:0,need=nw+(nw&&vw?12:0)+vw;
   if(!r.classList.contains('stack')&&need>avail)r.classList.add('stack');if(v&&v.offsetWidth>avail)r.classList.add('nokind');
   fit.push((r.classList.contains('nokind')?'nokind':r.classList.contains('stack')?'stack':'one')+'('+Math.round(need)+'/'+Math.round(avail)+')')});
 let minAv=1e9,maxNeed=0;document.querySelectorAll('.vtext').forEach(t=>{const n=t.querySelector('.vname');if(!n)return;minAv=Math.min(minAv,t.clientWidth);const w0=n.style.width,d0=n.style.display;n.style.display='inline-block';n.style.width='max-content';maxNeed=Math.max(maxNeed,n.offsetWidth);n.style.width=w0;n.style.display=d0});
 const touch=[];document.querySelectorAll('.vrow').forEach(r=>{const s=r.querySelector('.startgt'),b=r.querySelector('.seltgt');if(s&&b){const a=R(s),c=R(b);if(a.right>c.left+0.5&&c.right>a.left+0.5&&a.bottom>c.top+0.5&&c.bottom>a.top+0.5)touch.push(r.dataset.name)}});
 const dk=document.getElementById('dock'),rd0=document.getElementById('reading'),vb1=document.getElementById('voicebar'),scr=document.getElementById('screen'),pr=document.getElementById('pillrow');
 if(dk&&dk.style.bottom==='0px'&&scr){const dt=R(dk).top-R(scr).top;if(vb1)vb1.style.bottom=(scr.clientHeight-dt+10)+'px';
   if(pr){const above=vb1?(scr.clientHeight-(R(vb1).top-R(scr).top)+8):(scr.clientHeight-dt+10);pr.style.bottom=above+'px'}
   const topFloat=pr?R(document.getElementById('pill')).top-R(scr).top:vb1?R(vb1).top-R(scr).top:dt;
   if(rd0)rd0.style.height=(topFloat-(pr||vb1?28:0)-rd0.offsetTop)+'px';
   const fd1=document.getElementById('fade');if(fd1){fd1.style.top=(topFloat-28)+'px';fd1.style.bottom=(scr.clientHeight-dt)+'px';fd1.style.background='linear-gradient(to bottom, rgba(0,0,0,0) 0px, #000 28px, #000 100%)'}
   document.body.dataset.dock=Math.round(scr.clientHeight-dt)}
 const sc=document.getElementById('scroll');
 if(sc&&sc.dataset.to){const t=document.getElementById(sc.dataset.to);if(t){const y=R(t).top-R(sc.firstElementChild).top;sc.firstElementChild.style.marginTop=(-(y-(+sc.dataset.off||0)))+'px'}}
 const rd=document.getElementById('reading');
 if(rd){const c=document.getElementById('cur'),inner=rd.firstElementChild;if(c){const r0=R(rd);const bottom=r0.bottom;
   const w=document.getElementById('word');const byWord=rd.dataset.follow==='top'&&w;const a=byWord?w:c;
   const target=rd.dataset.follow==='top'&&!w?r0.top+4:r0.top+0.3*(bottom-r0.top);const s=Math.max(0,R(a).top-target);inner.style.marginTop=(-s)+'px';}}
 let h=document.body.scrollHeight;
 const cut=[];document.querySelectorAll('span,div').forEach(e=>{if(e.children.length===0&&e.textContent.trim()&&(e.scrollWidth>e.clientWidth+1)&&getComputedStyle(e).overflow!=='visible')cut.push(e.textContent.trim().slice(0,30))});
 const cur=(rd&&rd.dataset.follow==='top'&&document.getElementById('word'))||document.getElementById('cur');let cover='';
 ['voicebar','pill'].forEach(id=>{const f=document.getElementById(id);if(f&&cur){const a=R(f),b=R(cur);if(b.bottom>a.top-28&&b.top<a.bottom)cover+=' COVER-'+id;}});
 const pl=document.getElementById('pill');const pinfo=pl?' PILL '+Math.round(pl.offsetWidth)+'/'+Math.round(document.getElementById('screen').clientWidth-32)+'x'+Math.round(pl.offsetHeight):'';
 const curinfo=cur&&rd?' CUR '+Math.round(R(cur).bottom-R(rd).top)+'/'+Math.round(rd.clientHeight):'';
 const ov=[];document.querySelectorAll('.dkrow').forEach(r=>{const rb=R(r);const ks=[...r.querySelectorAll('.dk')].map(R);ks.forEach((a,i)=>{if(a.left<rb.left-0.5||a.right>rb.right+0.5)ov.push('edge'+i);ks.slice(i+1).forEach((b,j)=>{if(a.right>b.left+0.5&&b.right>a.left+0.5)ov.push(i+'/'+(i+j+1))})})});
 const stp=document.getElementById('strip'),sht=document.getElementById('sheet');const pin=stp&&sht?' PIN '+Math.round(R(stp).bottom-R(sht).top)+'/'+Math.round(sht.clientHeight)+' STRIP '+Math.round(stp.offsetHeight):'';
 const rows=minAv<1e9?' ROW '+Math.round(minAv)+'/'+Math.round(maxNeed):'';
 document.querySelectorAll('[data-measure]').forEach(e=>{const t=document.getElementById(e.dataset.measure);if(t)e.textContent=Math.round(t.offsetWidth)+' pt'});
 document.title='H:'+Math.ceil(h)+' X:'+cut.join('|')+cover+(ov.length?' OVERLAP '+ov.join(','):'')+(touch.length?' TOUCH '+touch.join(','):'')+(fit.length?' FIT '+fit.join(','):'')+(document.body.dataset.dock?' DOCK '+document.body.dataset.dock:'')+rows+pin+pinfo+curinfo});</script></body></html>`;
const flags = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=3', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=' + path.join(process.env.TMPDIR || '/tmp', 'listen-voice-picker-chrome')];
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.name, sc.html));
  const url = 'file://' + file; const w = sc.w || 393; let h = sc.h || 852;
  const dom = run([...flags, `--window-size=${w},${h === 'auto' ? 4000 : h}`, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  const m = dom.match(/<title>H:(\d+) X:([^<]*)<\/title>/);
  if (h === 'auto') h = m ? +m[1] : 4000;
  run([...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, sc.id + '.png')}`, url], { stdio: 'ignore' });
  console.log(sc.id.padEnd(34), (w + 'x' + h).padEnd(9), m ? (m[2] || 'ok') : 'no report');
}
