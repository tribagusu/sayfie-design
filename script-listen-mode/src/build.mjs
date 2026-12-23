// Writes html/<id>.html for every screen and board, then renders each to ../exports/<id>.png with headless Chrome at 3x.
// Run: node design/script-listen-mode/src/build.mjs [id-prefix ...]   (symbols first: swift design/script-listen-mode/src/symbols.swift)
// Adapted from design/listen-voice-ready/src/build.mjs. The page script, before the screenshot:
//   - follows: when #page has data-follow, scrolls the page so the sentence being read sits 30% down the visible area (its top at AX sizes; a sentence taller than 70% of the area is followed by its spoken word's line, 30% down),
//     the visible area running from the bar's bottom to the top of the fade over the floating pieces (ListenView.follow, ListenReading);
//   - draws option 2's gutter ticks from each marked sentence's line boxes;
//   - reports in the title: LINES (every word of the text as a DOM Range: left, top and width to 0.01 pt), CUR (the read sentence's top and bottom
//     in the visible area), COVER (the read sentence under the floating pieces), TRAIL/BACK (the bar's items' edges), X (clipped text).
// build.mjs then compares the LINES of every screen that names a `same` screen: SAME-AS when no word moved by 0.05 pt or more (the browser rounds sub-pixel runs to 0.01 pt), with the largest difference.
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process';
import { SCREENS } from './screens.mjs';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(HERE, '../exports'); const HTML = path.join(HERE, 'html');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(HTML, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
const run = (args, opts) => { for (let i = 0; ; i++) { try { return execFileSync(CHROME, args, opts); } catch (e) { if (i >= 2) throw e; } } };
const SCRIPT = `
document.fonts.ready.then(()=>{
 const R=e=>e.getBoundingClientRect(), $=id=>document.getElementById(id);
 const scr=$('screen'), page=$('page'), inner=$('pageinner'), fl=$('float'), cur=$('cur'), dk=$('dock');
 if(fl&&dk)fl.style.bottom=dk.offsetHeight+'px';
 let visTop=0, visBot=0;
 if(page&&scr){visTop=R(page).top; visBot=fl?R(fl).top:(R(scr).bottom);}
 if(page&&page.dataset.follow&&cur){
   const tall=R(cur).height>(visBot-visTop)*0.7, w=$('word');
   const anchor=page.dataset.follow==='top'&&!tall?visTop+8:visTop+0.3*(visBot-visTop);
   const s=Math.max(0,R(tall&&w?w:cur).top-anchor+(+page.dataset.scroll||0));
   inner.style.transform='translateY('+(-s)+'px)'; page.dataset.scroll=s;
 }
 document.querySelectorAll('.ms-tint').forEach(sp=>{
   const edited=sp.classList.contains('mk-edited'); const pr=R(page);
   const tops=new Set();
   [...sp.getClientRects()].forEach(r=>{const k=Math.round(r.top);if(tops.has(k))return;tops.add(k);
     const d=document.createElement('div');d.className='abs';
     d.style.cssText='left:8px;top:'+(r.top-pr.top+3)+'px;width:3px;height:'+(r.height-6)+'px;border-radius:1.5px;z-index:2;'+(edited?'background:#F0B449':'background:repeating-linear-gradient(to bottom, rgba(255,255,255,0.45) 0 4px, transparent 4px 8px)');
     page.appendChild(d);});
 });
 const lines=[];const tx=$('text');
 if(tx){const wk=document.createTreeWalker(tx,NodeFilter.SHOW_TEXT);let n,wi=0;while((n=wk.nextNode())){const re=/\\S+/g;let m;while((m=re.exec(n.data))){const rg=document.createRange();rg.setStart(n,m.index);rg.setEnd(n,m.index+m[0].length);const r=rg.getBoundingClientRect();lines.push([wi++,r.left.toFixed(2),r.top.toFixed(2),r.width.toFixed(2)].join(','))}}}
 const tr=$('trail'),bk=$('back'),nt=$('navtitle');
 let bar='';if(tr&&bk){bar=' BACK '+Math.round(R(bk).right)+' TRAIL '+Math.round(R(tr).left);if(nt){const n=R(nt);bar+=' TITLE '+Math.round(n.left)+'-'+Math.round(n.right)+((n.right>R(tr).left-8||n.left<R(bk).right+8)?' TITLE-COLLIDES':'')}}
 let curinfo='';if(cur&&page){const c=R(cur);curinfo=' CUR '+Math.round(c.top-visTop)+'..'+Math.round(c.bottom-visTop)+'/'+Math.round(visBot-visTop);if(fl&&c.bottom>R(fl).top+28)curinfo+=' COVER';}
 const cut=[];document.querySelectorAll('span,div').forEach(e=>{if(e.children.length===0&&e.textContent.trim()&&(e.scrollWidth>e.clientWidth+1)&&getComputedStyle(e).overflow!=='visible')cut.push(e.textContent.trim().slice(0,30))});
 document.querySelectorAll('[data-measure]').forEach(e=>{const t=$(e.dataset.measure);if(t)e.textContent=Math.round(t.offsetWidth)+' x '+Math.round(t.offsetHeight)+' pt'});
 document.title='H:'+Math.ceil(document.body.scrollHeight)+' X:'+cut.join('|')+bar+curinfo+' LINES:'+lines.join(';');
});`;
const PAGE = (title, body) => `<!doctype html><html><head><meta charset="utf-8"><base href="../"><title>${title}</title><link rel="stylesheet" href="style.css"></head><body>${body}<script>${SCRIPT}</script></body></html>`;
const flags = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=3', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--no-first-run', '--no-default-browser-check', '--user-data-dir=' + path.join(process.env.TMPDIR || '/tmp', 'script-listen-mode-chrome')];
const LJ = path.join(HTML, 'lines.json');
const lines = fs.existsSync(LJ) ? JSON.parse(fs.readFileSync(LJ, 'utf8')) : {};
for (const sc of SCREENS) {
  if (only.length && !only.some(p => sc.id.startsWith(p))) continue;
  const html = typeof sc.html === 'function' ? sc.html() : sc.html;
  const file = path.join(HTML, sc.id + '.html'); fs.writeFileSync(file, PAGE(sc.name, html));
  const url = 'file://' + file; const w = sc.w || 402; let h = sc.h || 874;
  const dom = run([...flags, `--window-size=${w},${h === 'auto' ? 6000 : h}`, '--dump-dom', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
  const m = dom.match(/<title>H:(\d+) X:([^<]*)<\/title>/);
  if (h === 'auto') h = m ? +m[1] : 6000;
  run([...flags, `--window-size=${w},${h}`, `--screenshot=${path.join(OUT, sc.id + '.png')}`, url], { stdio: 'ignore' });
  let info = m ? m[2] : 'no report';
  const li = info.indexOf(' LINES:');
  if (li >= 0) { lines[sc.id] = info.slice(li + 7); info = info.slice(0, li) + ` LINES ${lines[sc.id] ? lines[sc.id].split(';').length : 0}`; }
  if (sc.same && lines[sc.same] != null) {
    const a = lines[sc.same].split(';'), b = lines[sc.id].split(';');
    let max = a.length === b.length ? 0 : Infinity;
    a.forEach((x, i) => { const p = x.split(','), q = (b[i] || '').split(','); for (let j = 1; j < 4; j++) max = Math.max(max, Math.abs(+p[j] - +q[j])); });
    info += max < 0.05 ? ` SAME-AS ${sc.same} (max ${max.toFixed(2)} pt)` : ` DIFFERS-FROM ${sc.same} (max ${max} pt)`;
  }
  fs.writeFileSync(LJ, JSON.stringify(lines));
  console.log(sc.id.padEnd(32), (w + 'x' + h).padEnd(10), info.trim() || 'ok');
}
