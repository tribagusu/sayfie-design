// Builds the screens of design/script-listen-mode in script-listen-mode.pen (page "12 Script and Listen mode") through `pen interactive`.
// The text is placed word by word from pen/layout.json (measured in Chrome with the app's font by pen/measure.mjs), so both modes draw the same words at the same points.
// Usage: node pen/gen.mjs [id-prefix ...]   (rebuilds those screens; an existing frame with the same name is deleted first)
import fs from 'fs'; import path from 'path'; import { spawnSync } from 'child_process';
const HERE = path.dirname(new URL(import.meta.url).pathname);
const LAYOUT = JSON.parse(fs.readFileSync(path.join(HERE, 'layout.json'), 'utf8'));
const PAGE = 'Z56u0';
const ID = { mode: 'Qbp2t', credits: 'P3yuIb', voice: 'b8mQT', sb: 'yTB6h', sbse: 'D4VndG', kb: 'nqfPY', bar: 'y1LYU', dock: 'W15SW', capsule: 'Ypivf', vbar: 'E9bGvq', rec: 'S2Bx4', takeRow: 'C53nEc', select: 'e3H6Zm', nav: 'gd8WL', btn: 'jzQxf' };
const P16 = { W: 402, H: 874, barY: 62, home: 34, rec: 8 };
const SE = { W: 375, H: 667, barY: 20, home: 0, rec: 20, se: true };
const TITLE = 'Our coffee shop story';
const LONG = "How my father's coffee farm in Bandung became our little shop on Jalan Braga";
const nWords = LAYOUT.A402.words.length; const secs = Math.max(5, Math.round(nWords / 130 * 60 / 5) * 5);
export const COUNT = `${nWords} words · ${Math.floor(secs / 60) ? Math.floor(secs / 60) + ' min' : ''}${secs % 60 ? ' ' + (secs % 60) + ' sec' : ''} to read aloud`;
const wordIdx = (cfg, s, t) => LAYOUT[cfg].words.findIndex(w => w[1] === s && w[0] === t);

// ---- the snippet prelude: helpers every screen uses (runs inside pen's execute)
const PRELUDE = `
const ins=(p,d)=>Insert(p,d); const T=(c,o)=>Object.assign({type:"text",fontFamily:"$font-ui",content:c},o||{});
const bnd=(root,id)=>{let b=null;Get(root,(n,c)=>{if(n.id===id)b=c.bounds},{resolveInstances:true});return b};
const absB=(root,id)=>{let r=null;const walk=(n,c)=>{if(n.id===id){let x=0,y=0,p=c;while(p&&p.node.id!==root){x+=p.bounds.x;y+=p.bounds.y;p=p.parentCtx}r={x,y,w:c.bounds.width,h:c.bounds.height}}};Get(root,walk);return r};
`;

function textView(o) {
  // returns snippet code that fills frame `tv` with the script's words for screen options o
  const L = LAYOUT[o.cfg]; const k = L.size / 22; const pad = Math.max(1, Math.round(2 * k));
  const data = { listen: !!o.listen, w: L.words, k, pad, cur: o.listen ? (o.cur ?? -1) : -1, word: o.word != null ? wordIdx(o.cfg, o.cur, o.word) : -1, marks: o.listen ? (o.marks || {}) : {}, ms: o.markStyle || 'underline', tinted: !!o.tinted, caret: o.caret != null ? o.caret : -1, ox: 20, oy: 12 };
  return `
const D=${JSON.stringify(data)};
const lines={};D.w.forEach((w,i)=>{(lines[w[3]]=lines[w[3]]||[]).push(i)});
const segs=(idx,f)=>{const out=[];let cur=null;for(const i of idx){const key=f(i);if(cur&&cur.key===key){cur.b=i}else{cur={key,a:i,b:i};out.push(cur)}}return out};
const L0=i=>D.ox+D.w[i][2], R0=i=>D.ox+D.w[i][2]+D.w[i][4], Y0=i=>D.oy+D.w[i][3], H0=i=>D.w[i][5];
for(const y of Object.keys(lines)){const idx=lines[y];
  for(const g of segs(idx,i=>String(D.w[i][1]))){const s=D.w[g.a][1];const m=D.marks[s];
    if(m&&D.ms==="tint"){ins(tv,{type:"rectangle",name:"Mark tint "+m,x:L0(g.a)-D.pad,y:Y0(g.a),width:R0(g.b)-L0(g.a)+2*D.pad,height:H0(g.a),cornerRadius:4,fill:m==="edited"?"#F0B44924":"#FFFFFF1A"});
      ins(tv,m==="edited"?{type:"rectangle",name:"Gutter tick edited",x:8,y:Y0(g.a)+3,width:3,height:H0(g.a)-6,cornerRadius:1.5,fill:"$accent"}:{type:"rectangle",name:"Gutter tick new",x:8,y:Y0(g.a)+3,width:3,height:H0(g.a)-6,stroke:"#FFFFFF73",strokeWidth:{left:3},strokeDash:[4,4]})}
    if(D.tinted&&s===D.cur)ins(tv,{type:"rectangle",name:"Edited sentence being read",x:L0(g.a)-D.pad,y:Y0(g.a),width:R0(g.b)-L0(g.a)+2*D.pad,height:H0(g.a),cornerRadius:4,fill:"#F0B44933"})}
  if(idx.includes(D.word)){const i=D.word;ins(tv,{type:"rectangle",name:"Spoken word",x:L0(i)-D.pad,y:Y0(i),width:D.w[i][4]+2*D.pad,height:H0(i),cornerRadius:4,fill:"$accent"})}
  for(const g of segs(idx,i=>i===D.word?"W":(D.w[i][1]===D.cur?"C":"N"))){
    ins(tv,T(idx.slice(idx.indexOf(g.a),idx.indexOf(g.b)+1).map(i=>D.w[i][0]).join(" "),{name:g.key==="W"?"Spoken word text":(g.key==="C"?"Read sentence":"Text"),x:L0(g.a),y:Y0(g.a),fontSize:${L.size},fontWeight:"400",fill:g.key==="W"?"$accentInk":((g.key==="C"||!D.listen)?"$camText":"$camText2")}))}
  if(D.ms==="underline")for(const g of segs(idx,i=>String(D.w[i][1]))){const m=D.marks[D.w[g.a][1]];if(!m)continue;
    const uy=Y0(g.a)+Math.round(27*D.k), uh=Math.max(2,Math.round(2*D.k));
    ins(tv,m==="edited"?{type:"rectangle",name:"Underline edited",x:L0(g.a),y:uy,width:R0(g.b)-L0(g.a),height:uh,cornerRadius:1,fill:"#F0B449D9"}:{type:"rectangle",name:"Underline new",x:L0(g.a),y:uy,width:R0(g.b)-L0(g.a),height:uh,stroke:"#FFFFFF73",strokeWidth:{bottom:uh},strokeDash:[4,4]})}
  if(idx.includes(D.caret))ins(tv,{type:"rectangle",name:"Caret",x:R0(D.caret)+1,y:Y0(D.caret),width:2,height:H0(D.caret),cornerRadius:1,fill:"$accent"});
}`;
}

function scriptScreen(o) {
  const F = o.se ? SE : P16; const { W, H, barY, home } = F; const L = LAYOUT[o.cfg]; const k = L.size / 22;
  const listen = o.mode === 'listen';
  const pageTop = barY + 44;
  const fieldSize = Math.round(22 * k), wordsSize = o.z === 'AX5' ? 25 : 15;
  const tvH = Math.ceil(L.height + 12 + 160);
  return PRELUDE + `
const sc=Insert("${PAGE}",{type:"frame",name:${JSON.stringify(o.name)},x:${o.x},y:${o.y},width:${W},height:${H},layout:"none",clip:true,fill:"$black",placeholder:true,context:${JSON.stringify(o.context || '')}});
const pg=ins(sc,{type:"frame",name:"Page (scrolls)",x:0,y:${pageTop},width:${W},height:${(o.keyboard ? H - 336 - 44 : H) - pageTop},layout:"none",clip:true});
const ct=ins(pg,{type:"frame",name:"Content",x:0,y:0,width:${W},layout:"vertical"});
const tr=ins(ct,{type:"frame",name:"Title row",width:"fill_container",padding:[12,20]});
ins(tr,T(${JSON.stringify(o.title || TITLE)},{name:"Title",textGrowth:"fixed-width",width:"fill_container",fontSize:${fieldSize},fontWeight:"600",fill:"$camText"}));
const wl=ins(ct,{type:"frame",name:${JSON.stringify(listen ? 'Words line (hidden in Listen, keeps its space)' : 'Words line')},width:"fill_container",padding:[0,20,10,20]${listen && o.wordsLine !== 'shown' ? ',opacity:0' : ''}});
ins(wl,T(${JSON.stringify(COUNT)},{name:"Words and read time",fontSize:${wordsSize},fontWeight:"500",fill:"$camText2"}));
const ru=ins(ct,{type:"frame",name:"Rule",width:"fill_container",padding:[0,20]});
ins(ru,{type:"rectangle",name:"Hairline",width:"fill_container",height:1,fill:"$camLine"});
const tv=ins(ct,{type:"frame",name:"Text view (one view, both modes)",width:${W},height:${tvH},layout:"none"});
${textView(Object.assign({}, o, { listen }))}
ins(sc,{type:"ref",ref:"${o.se ? ID.sbse : ID.sb}",name:"Status bar",x:0,y:0});
ins(sc,{type:"ref",ref:"${ID.bar}",variant:{kind:"back"},name:"Back",x:16,y:${barY}});
const lt=ins(sc,{type:"ref",ref:"${ID.mode}",variant:{state:"${listen ? 'active' : 'inactive'}"},name:"Listen toggle",x:${W - 60},y:${barY}});
${listen ? (o.credits === false ? '' : `const cc=ins(sc,{type:"ref",ref:"${ID.credits}",name:"Credits chip",x:0,y:${barY + 6}});const ccb=bnd(sc,cc);Update(cc,{x:${W - 60 - 8}-ccb.width});`)
      : `const sv=ins(sc,{type:"ref",ref:"${ID.bar}",variant:{kind:"${o.save ? 'text' : 'text, off'}"},name:"Save",x:0,y:${barY},descendants:{"Label":{content:"Save"}}});const svb=bnd(sc,sv);Update(sv,{x:${W - 60 - 8}-svb.width});`}
const tvb=bnd(ct,tv); const textTop=tvb.y;
let floatTop=${o.keyboard ? H - 336 - 44 : H - home};
${listen ? `
const dockTop=${H - home - 118};
ins(sc,{type:"rectangle",name:"Fade",x:0,y:0,width:${W},height:10,fill:"#000000"});
const fadeId=Get(sc,{depth:1}).children.slice(-1)[0].id;
const dk=ins(sc,{type:"ref",ref:"${ID.dock}",variant:{state:"${o.playing ? 'playing' : 'paused'}"},name:"Dock",x:0,y:dockTop,width:${W},descendants:{"WNuaM":{content:${JSON.stringify(o.pos[0])}},"qRQP5":{content:${JSON.stringify(o.pos[1])}},"V9oOQ6":{width:${Math.round((W - 40) * o.pos[2])}}}});
${home ? `ins(sc,{type:"rectangle",name:"Home area",x:0,y:${H - home},width:${W},height:${home},fill:"$camBg"});` : ''}
let cy=dockTop-8;
const vc=ins(sc,{type:"ref",ref:"${ID.voice}",name:"Voice chip",x:0,y:0,descendants:{"Jmwe3":{content:${JSON.stringify(o.voice || 'Zoe')}}}});const vcb=bnd(sc,vc);Update(vc,{x:${W - 12}-vcb.width,y:cy-vcb.height});cy=cy-vcb.height-8;floatTop=cy+8;
${o.bar ? `const vb=ins(sc,{type:"ref",ref:"${ID.vbar}",variant:{state:"${o.bar.state}"},name:"Voice bar",x:12,y:0,width:${W - 24},descendants:${JSON.stringify(o.bar.d)}});const vbb=bnd(sc,vb);Update(vb,{y:cy-vbb.height});cy=cy-vbb.height-8;floatTop=cy+8;` : ''}
${o.pill ? `const pl=ins(sc,{type:"ref",ref:"${ID.capsule}",variant:{kind:"ListenPausePill"},name:"Pause pill",x:0,y:0,descendants:{"IKic6":{content:${JSON.stringify(o.pill)}}}});const plb=bnd(sc,pl);Update(pl,{x:Math.round((${W}-plb.width)/2),y:cy-plb.height});cy=cy-plb.height-8;floatTop=cy+8;` : ''}
Update(fadeId,{y:floatTop-28,height:dockTop-floatTop+28,fill:{type:"gradient",gradientType:"linear",rotation:0,colors:[{color:"#000000",position:0},{color:"#000000",position:1-28/(dockTop-floatTop+28)},{color:"#00000000",position:1}]}});
Move(fadeId,sc,2);
` : (o.keyboard ? `
const row=ins(sc,{type:"frame",name:"Typing row",x:0,y:${H - 336 - 44},width:${W},height:44,fill:"$black",justifyContent:"end",alignItems:"center",padding:[0,16]});
const kbg=Copy("Rflh8",row,{name:"Hide keyboard"});Get(kbg,n=>{if(n.type==="path")Update(n.id,{fill:"$accent"})});
ins(sc,{type:"ref",ref:"${ID.kb}",name:"Keyboard",x:0,y:${H - 336}});
` : `ins(sc,{type:"ref",ref:"${ID.rec}",variant:{kind:"record",state:"default"},name:"Record",x:${W - 20 - 135},y:${H - home - F.rec - 52}});`)}
${home && !o.keyboard ? `ins(sc,{type:"rectangle",name:"Home indicator",x:${(W - 134) / 2},y:${H - 13},width:134,height:5,cornerRadius:3,fill:"#FFFFFF"});` : ''}
${o.keyboard ? `ins(sc,{type:"rectangle",name:"Home indicator",x:${(W - 134) / 2},y:${H - 13},width:134,height:5,cornerRadius:3,fill:"#FFFFFF"});` : ''}
const visH=floatTop-${pageTop};
const sentIdx=D.w.map((w,i)=>i).filter(i=>D.w[i][1]===${o.cur ?? -1});
let scroll=${o.scroll ?? 0};
${o.follow ? `{const top=Math.min(...sentIdx.map(i=>D.w[i][3])), bot=Math.max(...sentIdx.map(i=>D.w[i][3]+D.w[i][5]));const tall=(bot-top)>visH*0.7;
 const ref=tall&&D.word>=0?D.w[D.word][3]:top; const anchor=${o.follow === 'top' ? '(tall?0.3*visH:8)' : '0.3*visH'};
 scroll=Math.max(0,Math.round(textTop+12+ref-anchor));}` : ''}
Update(ct,{y:-scroll});
if(scroll>0){const se=ins(sc,{type:"rectangle",name:"Scroll edge (iOS soft edge under the bar)",x:0,y:${pageTop},width:${W},height:28,fill:{type:"gradient",gradientType:"linear",rotation:0,colors:[{color:"#00000000",position:0},{color:"#000000",position:1}]}});Move(se,sc,1);}
if(sentIdx.length){const top=Math.min(...sentIdx.map(i=>D.w[i][3])), bot=Math.max(...sentIdx.map(i=>D.w[i][3]+D.w[i][5]));Print("CUR",Math.round(textTop+12+top-scroll),Math.round(textTop+12+bot-scroll),"vis",Math.round(visH),(textTop+12+bot-scroll>visH)?"COVER":"")}
Print("TEXTVIEW-ABS-Y",${pageTop}+textTop+12-scroll,"scroll",scroll,"textTop",textTop);
${o.extra || ''}
Update(sc,{placeholder:false});
`;
}

function takesScreen(o) {
  const F = o.se ? SE : P16; const { W, H, barY, home } = F;
  const cards = [
    ['take', 'images/take3.jpg', 'Take 3', '58 sec · 48.1 MB · 1080p · today'],
    ['favorite', 'images/take2.jpg', 'Take 2', '1 min 2 sec · 51.6 MB · 1080p · today'],
    ['take', 'images/take1-landscape.jpg', 'Take 1', '1 min 9 sec · 57.0 MB · 1080p · yesterday'],
  ];
  const cardD = ([kind, img, name, sum]) => kind === 'take'
    ? { eK1fd: { fill: { type: 'image', url: img, mode: 'cover' } }, u1wV7n: { content: name }, FGlci: { content: sum } }
    : { t77MM3: { fill: { type: 'image', url: img, mode: 'cover' } }, mWZ9e: { content: name }, A1vqe: { content: sum } };
  return PRELUDE + `
const sc=Insert("${PAGE}",{type:"frame",name:${JSON.stringify(o.name)},x:${o.x},y:${o.y},width:${W},height:${H},layout:"none",clip:true,fill:"$black",placeholder:true,context:${JSON.stringify(o.context || '')}});
ins(sc,{type:"ref",ref:"${ID.nav}",variant:{kind:"large title"},name:"Navigation bar, large title",x:0,y:${barY - 5},width:${W},descendants:{"Vt1Mu":{content:"Takes"},"E1HV4o":{enabled:false}}});
const ls=ins(sc,{type:"frame",name:"List",x:0,y:${barY - 5 + 105},width:${W},layout:"vertical"});
const tr=ins(ls,{type:"frame",name:"Project title row",width:"fill_container",padding:[6,20,4,20],gap:12});
ins(tr,T(${JSON.stringify(o.title)},{name:"Project title",textGrowth:"fixed-width",width:"fill_container",fontSize:22,fontWeight:"600",fill:"$camText"}));
const sb=ins(tr,{type:"ref",ref:"${ID.btn}",variant:{role:"secondary",size:"small",state:"default"},name:"Script button",descendants:{"Q54NM":{content:"Script"}}});
const gf=Replace(sb+"/VX22s",{type:"frame",name:"Glyph",width:15,height:15,layout:"none"});
const gl=Copy("pDqna",gf,{name:"doc.text",x:1.56,y:0,width:11.88,height:15});Get(gl,n=>{if(n.type==="path")Update(n.id,{fill:"$camText"})});
ins(ls,{type:"ref",ref:"${ID.select}",variant:{mode:"at rest"},name:"Select row",width:"fill_container"});
const cs=ins(ls,{type:"frame",name:"Takes",width:"fill_container",layout:"vertical",gap:10,padding:[0,20]});
${cards.map(c => `ins(cs,{type:"ref",ref:"${ID.takeRow}",variant:{kind:"${c[0]}"},name:${JSON.stringify(c[2])},width:"fill_container",descendants:${JSON.stringify(cardD(c))}});`).join('\n')}
ins(sc,{type:"ref",ref:"${o.se ? ID.sbse : ID.sb}",name:"Status bar",x:0,y:0});
ins(sc,{type:"ref",ref:"${ID.rec}",variant:{kind:"record",state:"default"},name:"Record",x:${W - 20 - 135},y:${H - home - F.rec - 52}});
${home ? `ins(sc,{type:"rectangle",name:"Home indicator",x:${(W - 134) / 2},y:${H - 13},width:134,height:5,cornerRadius:3,fill:"#FFFFFF"});` : ''}
Get(sc,(n,c)=>{if(c.problems)Print("PROBLEM",n.name,c.problems)},{resolveInstances:true});
Update(sc,{placeholder:false});
`;
}

// ---- the screens
const PRO = { credits: true, voice: 'Zoe' };
const PLAY = { mode: 'listen', playing: true, cur: 3, word: 'grows', pos: ['0:11', '0:58', 0.19], cfg: 'A402' };
const BAR_EDITED = { state: 'partial', d: { h2y8I: { content: 'Your script changed' }, SfWI4: { content: "2 sentences need Zoe's voice again. 9 credits." }, 'Bo6Yp/Q54NM': { content: 'Regenerate' } } };
const BAR_FREE = { state: 'free', d: {} };
const MARKS = { 5: 'edited', 6: 'edited', 9: 'new' };
const COL = 482, ROW = 1014;
const at = (c, r) => ({ x: c * COL, y: r * ROW });
export const SCREENS = [
  { id: '01-takes', kind: 'takes', ...at(0, 0), title: TITLE, context: 'Takes: large title Takes, the project title with Script on its row.' },
  { id: '01b-takes-long-title', kind: 'takes', ...at(1, 0), title: LONG },
  { id: '01c-takes-long-title-se', kind: 'takes', ...at(2, 0), title: LONG, se: true },
  { id: '02-script', ...at(0, 1), mode: 'script', cfg: 'A402' },
  { id: '02b-script-se', ...at(1, 1), mode: 'script', cfg: 'A375', se: true },
  { id: '03-script-keyboard', ...at(2, 1), mode: 'script', cfg: 'A402', keyboard: true, save: true, scroll: 150, caret: wordIdx('A402', 3, 'hills') },
  { id: '03b-listen-from-keyboard', ...at(3, 1), ...PRO, mode: 'listen', cfg: 'A402', scroll: 150, cur: 3, pos: ['0:09', '0:58', 0.15] },
  { id: '04-listen-playing', ...at(0, 2), ...PRO, ...PLAY },
  { id: '04b-listen-playing-se', ...at(1, 2), ...PRO, ...PLAY, cfg: 'A375', se: true, cur: 2, word: 'mountains', pos: ['0:05', '0:58', 0.08] },
  { id: '04c-listen-follow-long', ...at(2, 2), ...PRO, ...PLAY, cur: 7, word: 'roast', follow: true, pos: ['0:24', '0:58', 0.41] },
  { id: '05-listen-paused', ...at(3, 2), ...PRO, ...PLAY, playing: false, word: null },
  { id: '05b-listen-paused-call', ...at(4, 2), ...PRO, ...PLAY, playing: false, word: null, pill: 'Paused: a call came in.' },
  { id: '06a-listen-free', ...at(0, 3), ...PLAY, credits: false, voice: 'Ava', bar: BAR_FREE, cur: 2, word: 'mountains', pos: ['0:05', '0:58', 0.08] },
  { id: '06b-edited-underline', ...at(1, 3), ...PRO, ...PLAY, cur: 6, word: null, tinted: true, follow: true, marks: MARKS, markStyle: 'underline', bar: BAR_EDITED, pos: ['0:19', '0:58', 0.33] },
  { id: '06c-edited-tint', ...at(2, 3), ...PRO, ...PLAY, cur: 6, word: null, tinted: true, follow: true, marks: MARKS, markStyle: 'tint', bar: BAR_EDITED, pos: ['0:19', '0:58', 0.33] },
  { id: '06d-edited-underline-other-sentence', ...at(3, 3), ...PRO, ...PLAY, cur: 4, word: 'farmer', follow: true, marks: MARKS, markStyle: 'underline', bar: BAR_EDITED, pos: ['0:16', '0:58', 0.27] },
  { id: '07a-spacing-today', ...at(0, 4), ...PRO, ...PLAY, cfg: 'now402' },
  { id: '07b-spacing-A', ...at(1, 4), ...PRO, ...PLAY, cfg: 'A402' },
  { id: '07c-spacing-B', ...at(2, 4), ...PRO, ...PLAY, cfg: 'B402' },
  { id: '07e-blank-line-as-typed', ...at(3, 4), mode: 'script', cfg: 'A402blankFull' },
  { id: '07f-blank-line-drawn-short', ...at(4, 4), mode: 'script', cfg: 'A402blankShort' },
  { id: '08-listen-ax5', ...at(0, 5), ...PRO, ...PLAY, cfg: 'AX5', z: 'AX5', cur: 3, word: 'cool,', follow: 'top' },
  { id: '08b-script-ax5', ...at(1, 5), mode: 'script', cfg: 'AX5', z: 'AX5' },
  { id: '12-first-listen-guide', ...at(2, 5), ...PRO, mode: 'listen', cfg: 'A402', cur: 0, pos: ['0:00', '0:58', 0], guide: true },
];

function guide() {
  return `
const ov=ins(sc,{type:"rectangle",name:"Scrim",x:0,y:0,width:402,height:874,fill:"$scrim"});
const sh=ins(sc,{type:"frame",name:"VoiceGuideSheet (as built, copy changed)",x:0,y:72,width:402,height:802,layout:"vertical",fill:"$camBg",cornerRadius:[16,16,0,0],padding:[24,20,0,20],gap:10,clip:true});
const ic=ins(sh,{type:"frame",name:"Icon",width:44,height:44,cornerRadius:8,fill:"$noticeFace",justifyContent:"center",alignItems:"center"});
const sp=Copy("GDwJm",ic,{name:"speaker.wave.2"});Get(sp,n=>{if(n.type==="path")Update(n.id,{fill:"$accent"})});
ins(sh,T("Get natural voices",{name:"Title",fontFamily:"$font-display",fontSize:20,fontWeight:"600",fill:"$camText"}));
ins(sh,T("The voices on this iPhone sound robotic. Apple has free natural voices, marked Enhanced or Premium, and you download them once. We recommend Ava and Tom. Then pick one with the voice chip at the bottom of Listen.",{name:"Body",textGrowth:"fixed-width",width:"fill_container",fontSize:15,fontWeight:"500",fill:"$camText2"}));
const steps=ins(sh,{type:"frame",name:"Steps",layout:"vertical",gap:12,width:"fill_container",padding:[10,0,0,0]});
[["1","Open the Settings app."],["2","Tap Accessibility."],["3","Tap Read & Speak."],["4","Tap Voices, then English."]].forEach(([n,t])=>{const r=ins(steps,{type:"frame",name:"Step "+n,gap:10,alignItems:"center"});const d=ins(r,{type:"frame",name:"Number",width:24,height:24,cornerRadius:12,fill:"$accent",justifyContent:"center",alignItems:"center"});ins(d,T(n,{name:"Digit",fontSize:13,fontWeight:"700",fill:"$accentInk"}));ins(r,T(t,{name:"Step text",fontSize:15,fontWeight:"500",fill:"$camText"}))});
const ft=ins(sc,{type:"frame",name:"Got it",x:20,y:${874 - 34 - 12 - 52},width:362,height:52,cornerRadius:8,fill:"$accent",justifyContent:"center",alignItems:"center"});
ins(ft,T("Got it",{name:"Label",fontSize:17,fontWeight:"700",fill:"$accentInk"}));
ins(sc,{type:"rectangle",name:"Home indicator",x:134,y:861,width:134,height:5,cornerRadius:3,fill:"#FFFFFF"});
`;
}

const only = process.argv.slice(2);
const chosen = SCREENS.filter(s => !only.length || only.some(p => s.id.startsWith(p)));
const snippets = [];
for (const s of chosen) {
  const del = `Get("${PAGE}",(n,c)=>{if(c.depth===1){c.skipChildren();if(n.name===${JSON.stringify(s.id)})Delete(n.id)}});`;
  const o = Object.assign({ name: s.id }, s);
  if (s.guide) o.extra = guide();
  snippets.push([s.id, del + (s.kind === 'takes' ? takesScreen(o) : scriptScreen(o))]);
}
const lines = snippets.map(([, c]) => `execute({ input: ${JSON.stringify(c)} })`);
lines.push('save()', 'exit()');
const PEN = path.resolve(HERE, '../script-listen-mode.pen');
fs.writeFileSync(path.join(HERE, 'last-gen.txt'), lines.join('\n'));
const r = spawnSync('pen', ['interactive', '--in', PEN, '--out', PEN], { input: lines.join('\n') + '\n', encoding: 'utf8', maxBuffer: 512e6, cwd: path.dirname(PEN) });
const out = (r.stdout + r.stderr).replace(/\x1b\[[0-9;]*[A-Za-z]/g, '');
fs.writeFileSync(path.join(HERE, 'last-gen.out'), out);
const parts = out.split(/^pen > /m).slice(1);
parts.forEach((p, i) => {
  const id = snippets[i] ? snippets[i][0] : (i === snippets.length ? 'save' : 'exit');
  const err = /error|Error|failed|WARN/.test(p) ? p.split('\n').filter(l => /rror|fail|WARN|warn/i.test(l)).slice(0, 8).join(' | ') : '';
  const pr = (p.split('## Print output')[1] || '').trim().split('\n').filter(l => l.trim()).join(' | ');
  console.log(id.padEnd(36), pr.slice(0, 300), err ? ' ERR: ' + err.slice(0, 600) : '');
});
