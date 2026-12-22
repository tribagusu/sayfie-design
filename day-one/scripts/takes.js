// day-one: the Takes page and its parts. The page, cards, Select row, floating Record, Delete dock, dialogs and Projects page are design/select-delete's (its scripts read, rewritten here); the prompt cards and the Day 1 card are new.
const W={select:"Select",cancel:"Cancel",count:n=>n+" selected",del:"Delete",newScript:"New script",record:"Record"};
// ---- ux.md section 13, word for word
const WD={
 offerTitle:"Keep a Day 1 video?",
 offerBody:"Sayfie keeps the first 30 seconds of Take 1 as a separate video, without your edits. It takes about 12 MB and stays only on this iPhone. In a few weeks, record this script again and watch the two together.",
 offerShort:"Sayfie keeps Take 1 (22 sec) as a separate video, without your edits. It takes about 9 MB and stays only on this iPhone. In a few weeks, record this script again and watch the two together.",
 keep:"Keep my Day 1 video",notNow:"Not now",making:"Keeping your Day 1 video…",replacing:"Replacing your Day 1 video…",cancel:"Cancel",
 failTitle:"Your Day 1 video wasn't kept",failReplace:"Your Day 1 video wasn't replaced",
 failSpace:"There isn't enough space on this iPhone. Free some space, then try again.",
 failLeft:"Sayfie stopped when you left the app. Nothing was kept.",
 failOther:"The copy couldn't be made. Nothing was kept.",
 replaceStays:"Your Day 1 video from 28 Sep stays.",
 tryAgain:"Try again",ok:"OK",
 d1Name:"Day 1 video",d1Detail:"28 Sep · 30 sec · 11.8 MB",
 day30Title:"Today is Day 30",day30Body:"Record this script again to compare it with Day 1.",recordAgain:"Record again",
 noTakes:"No takes yet",noTakesHint:"Tap Record to make a new take."};
const IMG={face:"./images/face.png",day1:"./images/day1.jpg",land:"./images/landscape.jpg",d1sq:"./images/day1-sq.jpg",d30sq:"./images/day30-sq.jpg",t3:"./images/take3.jpg",t2:"./images/take2.jpg",t1l:"./images/take1-landscape.jpg",unf:"./images/unfinished.jpg",fp:"./images/frame-portrait.jpg",fl:"./images/frame-landscape.jpg",pf:"./images/project-first.jpg",pw:"./images/project-weekly.jpg"};

// ---- cards
function More(p,S,o){o=o||{};const f=Fr(p,{name:o.name||"More (ellipsis, 44 target)",width:44,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(f,S.more,"ellipsis",V.t2,{name:"ellipsis"});return f}
function Slot(p,name){return Fr(p,{name:name||"empty trailing slot (More hidden)",width:44,height:44})}
function Circle(p,S,on){const f=Fr(p,{name:on?"selection circle, checked (44 target)":"selection circle, empty (44 target)",width:44,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});
 const z=S.circ;if(on){const d=Fr(f,{name:"checkmark.circle.fill: accent disc, accentInk check",width:z,height:z,cornerRadius:z/2,fill:V.acc,layout:"horizontal",justifyContent:"center",alignItems:"center"});Insert(d,{type:"path",name:"check (accentInk, 2 pt stroke)",width:S.check,height:S.check,stroke:V.ink,strokeWidth:S.ax?2.6:2,strokeLinecap:"round",strokeLinejoin:"round",geometry:"M4 12.5 L9.5 18 L20 6.5",viewBox:[0,0,24,24]})}
 else Fr(f,{name:"circle: 1.5 pt camText2 ring",width:z,height:z,cornerRadius:z/2,stroke:V.t2,strokeWidth:S.ax?2:1.5,strokeAlignment:"inner",layout:"none"});return f}
function Trail(p,S,sel,label){return sel==null?More(p,S,label?{name:"More, "+label+" (ellipsis, 44 target)"}:null):sel==="none"?Slot(p):Circle(p,S,sel)}
function Card(p,o){o=o||{};return Fr(p,Object.assign({name:o.name||"card",width:o.w||"fill_container",fill:V.camBg,cornerRadius:RAD,layout:"vertical",padding:o.pad,gap:o.gap||0},o.sel?{stroke:V.acc,strokeWidth:2,strokeAlignment:"inner"}:{},o.op?{opacity:o.op}:{}))}
function Thumb(p,img,o){o=o||{};const t=Fr(p,{name:o.name||"TakeThumbnail (first frame, aspect-fill, radius 6)",width:64,height:64,cornerRadius:RPIC,layout:"none",clip:true,fill:img?{type:"image",url:img,mode:"cover"}:V.ctl});
 if(o.split&&img)Badge(t,4,42,"columns-3","Split take badge (rectangle.split.3x1.fill 12)");
 if(o.day1&&img)Badge(t,4,42,"calendar","Day 1 badge (calendar 12 camText on black 60%, 18 x 18, radius 4)");return t}
function Star(p,S){const z=S.ax?24:12;return Insert(p,{type:"path",name:"favorite star (star.fill, accent)",width:z,height:z,fill:V.acc,geometry:"M12 1.6 L15.1 8.0 L22.2 8.9 L17 13.8 L18.3 20.8 L12 17.4 L5.7 20.8 L7 13.8 L1.8 8.9 L8.9 8.0 Z",viewBox:[1.5,1.2,21,20]})}
function TitleRow(p,S,name,fav){const r=Fr(p,{name:"title row",width:"fill_container",layout:"horizontal",gap:S.ax?8:4,alignItems:"center"});Tx(r,name,jk(500,S.row,S.lh),V.t1,{name:"title"});if(fav)Star(r,S);return r}
// a finished take card (record 0061 as built), or the Day 1 card (o.day1): the same anatomy, its own words, the calendar badge
function FinRow(p,S,name,detail,o){o=o||{};const c=Card(p,{name:o.cardName||("Take card "+name+(o.sel===true?" (selected)":"")),pad:[8,2,8,8],sel:o.sel===true,op:o.op});
 const L=Fr(c,{name:"layout",width:"fill_container",layout:"horizontal",gap:4,alignItems:S.ax?"start":"center"});
 if(S.ax){const st=Fr(L,{name:"stack",width:"fill_container",layout:"vertical",gap:8});const top=Fr(st,{name:"picture and title",width:"fill_container",layout:"horizontal",gap:12,alignItems:"start"});Thumb(top,o.img,{split:o.split,day1:o.day1});TitleRow(top,S,name,o.fav);const w=Fr(st,{name:"words",width:"fill_container",layout:"vertical",padding:[0,0,0,6]});TxW(w,detail,jk(500,S.cap,S.lh),V.t2,{name:"summary"})}
 else{const tc=Fr(L,{name:"picture and words",width:"fill_container",layout:"horizontal",gap:12,alignItems:"center"});Thumb(tc,o.img,{split:o.split,day1:o.day1});const col=Fr(tc,{name:"words",width:"fill_container",layout:"vertical",gap:2});TitleRow(col,S,name,o.fav);TxW(col,detail,jk(500,S.cap,1.3),V.t2,{name:"summary"})}
 Trail(L,S,o.sel,name);return c}
function DayOneCard(p,S,o){o=o||{};return FinRow(p,S,WD.d1Name,o.detail||WD.d1Detail,Object.assign({img:IMG.d1sq,day1:true,cardName:"Day 1 card"+(o.op?" (Select mode: 45%, More hidden, inert)":"")},o))}

// ---- the prompt card: offer, making, failures, Today is Day N (ux.md 3 and 5). One look: camBg, radius 8, a 28 disc beside the title, the body full width, then the buttons.
// the prompt cards' buttons are the built EditButtonStyle's small size, as on the unfinished take card (TakeRows.swift): 30 drawn, 44 to the touch, side padding 10, radius 8; primary: footnoteStrong (SemiBold 13) accentInk, icon 14, gap 5; text: subheadline (SemiBold 15) accent. At accessibility sizes both fill the width.
function Btn36(p,S,label,icon,o){o=o||{};const ax=S.ax;const f=Fr(p,Object.assign({name:label+" (primary, EditButtonStyle small: 30 drawn, 44 to the touch)",fill:V.acc,cornerRadius:RAD,layout:"horizontal",gap:ax?12:5,padding:ax?[10,10]:[0,10],alignItems:"center",justifyContent:"center"},ax?{width:"fill_container"}:{height:30},o.op?{opacity:o.op}:{}));
 if(icon)Ic(f,ax?44:14,icon,V.ink,{name:icon});if(ax)Tx(f,label,Object.assign(jk(600,S.foot,1.22),{textAlign:"center"}),V.ink,{name:"label",width:icon?250:"fill_container",textGrowth:"fixed-width"});else Tx(f,label,jk(600,13,1.2),V.ink,{name:"label"});return f}
function TextBtn(p,S,label,o){o=o||{};const ax=S.ax;const f=Fr(p,Object.assign({name:label+" (text, EditButtonStyle small: 30 drawn, 44 to the touch)",layout:"horizontal",alignItems:"center",justifyContent:"center"},ax?{width:"fill_container",padding:[8,10]}:{height:30,padding:[0,10]}));Tx(f,label,jk(600,ax?S.sub:15,1.2),V.acc,{name:"label"});return f}
function Prompt(p,S,o){const ax=S.ax;const c=Fr(p,Object.assign({name:o.name||"prompt card",width:"fill_container",fill:V.camBg,cornerRadius:RAD,layout:"vertical",gap:ax?12:8,padding:ax?[14,14,14,14]:[12,14,12,14]},o.op?{opacity:o.op}:{}));
 const tr=Fr(c,{name:"title row: the 28 disc and the title",width:"fill_container",layout:"horizontal",gap:10,alignItems:ax?"start":"center"});
 const dw=Fr(tr,{name:"disc slot",width:28,layout:"vertical",padding:ax?[f2((S.pt*1.2-28)/2),0,0,0]:0});const d=Fr(dw,{name:"disc 28 (camControl over camBg, glyph 14 camText)",width:28,height:28,cornerRadius:14,fill:V.ctl,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(d,14,o.icon||"calendar",V.t1,{name:o.icon||"calendar"});
 TxW(tr,o.title,br(600,S.pt,1.2),V.t1,{name:"title"});
 if(o.pct)Tx(tr,o.pct,jk(600,S.foot,1.2),V.t2,{name:"percent (tabular)"});
 if(o.body)TxW(c,o.body,jk(500,S.pbody,ax?1.22:1.35),V.t2,{name:"body"});
 if(o.bar!=null){const b=Fr(c,{name:"progress bar (4, camLine track, accent fill, radius 2)",width:"fill_container",height:4,cornerRadius:2,fill:V.cl,layout:"none",clip:true});R(b,0,0,f2(346*o.bar),4,V.acc,2,{name:"fill "+Math.round(o.bar*100)+"%"})}
 if(o.primary||o.second){const bw=Fr(c,ax?{name:"buttons, stacked (AX)",width:"fill_container",layout:"vertical",gap:4,padding:[4,0,0,0]}:{name:"buttons (HStack spacing 8)",width:"fill_container",layout:"horizontal",gap:8,alignItems:"center",padding:[4,0,0,0]});
  if(o.primary)Btn36(bw,S,o.primary,o.primaryIcon);if(o.second)TextBtn(bw,S,o.second)}
 return c}
const PR={
 offer:S=>({name:"Prompt card: the offer",title:WD.offerTitle,body:WD.offerBody,primary:WD.keep,second:WD.notNow}),
 making:S=>({name:"Prompt card: making (40%)",title:WD.making,pct:"40%",bar:0.4,second:WD.cancel}),
 replacing:S=>({name:"Prompt card: replacing (40%)",title:WD.replacing,pct:"40%",bar:0.4,second:WD.cancel}),
 failLeft:S=>({name:"Prompt card: failed, left the app",icon:"triangle-alert",title:WD.failTitle,body:WD.failLeft,primary:WD.tryAgain,second:WD.notNow}),
 failSpace:S=>({name:"Prompt card: failed, no space",icon:"triangle-alert",title:WD.failTitle,body:WD.failSpace,primary:WD.tryAgain,second:WD.notNow}),
 failOther:S=>({name:"Prompt card: failed, other",icon:"triangle-alert",title:WD.failTitle,body:WD.failOther,primary:WD.tryAgain,second:WD.notNow}),
 failMenu:S=>({name:"Prompt card: failed, kept from a menu (OK)",icon:"triangle-alert",title:WD.failTitle,body:WD.failLeft,primary:WD.tryAgain,second:WD.ok}),
 failReplace:S=>({name:"Prompt card: Replace failed (the old Day 1 stays)",icon:"triangle-alert",title:WD.failReplace,body:WD.failLeft+" "+WD.replaceStays,primary:WD.tryAgain,second:WD.ok}),
 day30:S=>({name:"Prompt card: Today is Day 30",title:WD.day30Title,body:WD.day30Body,primary:WD.recordAgain,primaryIcon:"circle-dot",second:WD.notNow})};
function PromptOf(kind){return (p,S,o)=>Prompt(p,S,Object.assign(PR[kind](S),o||{}))}

// ---- the header line on Takes (words and the Listen disc)
function Disc(p,S,o){o=o||{};const f=Fr(p,Object.assign({name:"Listen disc (camControl, headphones camText)",width:S.hdisc,height:S.hdisc,cornerRadius:S.hdisc/2,fill:V.ctl,layout:"horizontal",justifyContent:"center",alignItems:"center"},o.op?{opacity:o.op}:{}));Ic(f,S.hicon,"headphones",V.t1);return f}
function Header(p,S,o){o=o||{};const f=Fr(p,{name:"Header line",width:"fill_container",layout:"horizontal",gap:12,alignItems:S.ax?"start":"center"});TxW(f,"142 words · 1 min 5 sec to read aloud",jk(500,S.sub,S.lh),V.t2,{name:"words and read time"});Disc(f,S,o);return f}

// ---- the Select row
function RowH(S){return S.ax?Math.round(S.rowFont*1.3+16):44}
function RowText(p,S,label,h){const b=Fr(p,{name:label+" (text button, accent, 44 to the touch)",height:h,layout:"horizontal",alignItems:"center"});Tx(b,label,jk(600,S.rowFont,1.3),V.acc,{name:"label"});return b}
function SelectRow(p,S,o){o=o||{};const fs=S.rowFont;const h=RowH(S);const sm=o.mode==="select";const n=o.n||0;
 const r=Fr(p,{name:"Select row ("+(sm?"Select mode":"at rest")+"): heads the takes only",width:"fill_container",height:h,layout:"horizontal",justifyContent:"space_between",alignItems:"center",gap:16});
 if(sm)Tx(r,n?W.count(n):"Tap to select",jk(600,fs,1.3),V.t2,{name:"count (camText2)"});else Fr(r,{name:"(nothing at the left at rest)",width:1,height:1});
 RowText(r,S,sm?W.cancel:W.select,h);return r}
function PinnedRow(s,S,o){const y=o.y||88;const h=RowH(S);const f=Fr(s,{name:"Select row pinned under the bar (black)",x:0,y,width:414,height:h,fill:V.blk,layout:"horizontal",padding:[0,20,0,20],alignItems:"center"});SelectRow(f,S,o);R(s,0,y-0.5,414,0.5,V.cl,null,{name:"the bar's own hairline"});return y+h}

// ---- floating primaries and docks (record 0067 as built)
function FloatBtn(p,kind,o){o=o||{};const rec=kind==="record";const f=Fr(p,Object.assign({name:(rec?"Record":"New script")+" (floating primary, 52 tall, content width)",height:52,fill:V.acc,cornerRadius:RAD,layout:"horizontal",gap:8,alignItems:"center",padding:[0,20],effect:[{type:"shadow",shadowType:"outer",offset:{x:0,y:4},blur:16,color:"#00000080"}]},o.x!=null?{x:o.x,y:o.y}:{}));
 Ic(f,22,rec?"circle-dot":"plus",V.ink,{name:rec?"record.circle":"plus"});Tx(f,rec?W.record:W.newScript,jk(700,17,1.2),V.ink,{name:"label"});return f}
function PlaceFloat(s,kind){const f=FloatBtn(s,kind,{x:0,y:0});const b=bOf(f);Update(f,{x:394-b.width,y:854-b.height});return f}
function DelBtn(p,S,o){o=o||{};const f=Fr(p,Object.assign({name:"Delete (EditButtonStyle .destructive, large)"+(o.on?"":" disabled 45%"),width:"fill_container",stroke:V.rec,strokeWidth:1,strokeAlignment:"inner",cornerRadius:RAD,layout:"horizontal",gap:8,justifyContent:"center",alignItems:"center",padding:S.ax?[14,16]:[0,16]},S.ax?{}:{height:44},o.on?{}:{opacity:0.45}));
 Ic(f,S.i18,"trash-2",V.rec,{name:"trash"});Tx(f,W.del,jk(700,S.btn,S.ax?1.22:1.2),V.rec,{name:"label"});return f}
function DeleteDock(s,S,o){o=o||{};const d=Fr(s,{name:"Delete dock (black)",x:0,y:0,width:414,fill:V.blk,layout:"vertical",padding:[12,20,42,20]});DelBtn(d,S,o);const h=hOf(d);Update(d,{y:896-h});return 896-h}
function AXDock(s,kind){const d=Fr(s,{name:"dock at AX sizes (black): the floating primary docks full width",x:0,y:0,width:414,fill:V.blk,layout:"vertical",padding:[12,20,42,20]});const b=Fr(d,{name:kind+" (docked full width at AX sizes)",width:"fill_container",fill:V.acc,cornerRadius:RAD,layout:"horizontal",gap:8,justifyContent:"center",alignItems:"center",padding:[14,16]});Ic(b,40,kind==="record"?"circle-dot":"plus",V.ink);Tx(b,kind==="record"?W.record:W.newScript,jk(700,49,1.22),V.ink);const h=hOf(d);Update(d,{y:896-h});R(s,0,896-h,414,0.5,V.cl,null,{name:"dock hairline (cards pass under)"});return 896-h}

// ---- the bar
function NavBack(s,o){o=o||{};const b=Fr(s,{name:"Navigation bar (system)",x:0,y:44,width:414,height:44,layout:"none"});
 if(o.inline)R(b,0,0,414,44,V.blk,null,{name:"bar background (scrolled)"});
 if(o.back){IcA(b,6,8,28,"chevron-left",V.acc,{name:"back chevron"});T(b,33,11,o.back,jk(600,17),V.acc,{name:"back"})}
 if(o.right){const r=Fr(b,{name:o.right+" item",x:294,y:11,width:100,layout:"horizontal",justifyContent:"end"});Tx(r,o.right,jk(600,17),V.acc,{name:o.right,opacity:o.rightOp||1})}
 if(o.inline){const tw=Fr(b,{name:"inline title",x:77,y:11,width:260,layout:"horizontal",justifyContent:"center"});Tx(tw,o.inline,br(600,18),V.t1,{name:"inline title"});R(s,0,87.5,414,0.5,V.cl,null,{name:"bar hairline"})}
 return b}

// ---- the page. o.slot: builders for the Day 1 section (the Day 30 card, then the Day 1 slot); o.rows: take card builders; o.mode "select"; o.offset: scroll distance
function TakesPage(name,x,y,S,o){o=o||{};const s=Screen(name,x,y);const sm=o.mode==="select";const rows=o.rows||[];const slot=o.slot||[];
 const sc=Fr(s,{name:"Scroll area (List, plain)",x:0,y:88,width:414,height:808,layout:"none",clip:true});
 const col=Fr(sc,{name:"Column",x:20,y:0,width:374,layout:"vertical",gap:0});
 const tf=Fr(col,{name:"Large title",width:"fill_container",layout:"vertical",padding:[5,0,14,0]});Tx(tf,"Our Coffee Story",br(700,S.title,1.2),V.t1,{name:"large title"});
 const hf=Fr(col,{name:"Header",width:"fill_container",layout:"vertical",padding:[0,0,S.ax?8:4,0]});Header(hf,S,{op:sm?0.45:null});
 let sec=null;if(slot.length){sec=Fr(col,{name:"Day 1 section (between the header line and the Select row; outside Select)",width:"fill_container",layout:"vertical",gap:10,padding:[S.ax?8:12,0,rows.length>=2?(S.ax?8:0):(rows.length||o.empty?16:0),0]});slot.forEach(f=>f(sec))}
 if(rows.length){if(rows.length>=2)SelectRow(col,S,{mode:o.mode,n:o.n});const list=Fr(col,{name:"List (takes)",width:"fill_container",layout:"vertical",gap:10});rows.forEach(r=>r(list))}
 if(o.empty)o.empty(col);
 Fr(col,{name:"bottom room",width:"fill_container",height:120});
 const off=o.offset||0;Update(col,{y:-off});StatusBar(s);
 const pinned=o.pinned;
 NavBack(s,{back:"Projects",right:"Script",rightOp:sm?0.45:1,inline:off>(S.ax?120:60)?"Our Coffee Story":null});if(pinned)PinnedRow(s,S,{mode:o.mode,n:o.n});
 if(sm)DeleteDock(s,S,{on:(o.n||0)>0});else if(!S.ax)PlaceFloat(s,"record");else AXDock(s,"record");
 Home(s);return s}
function EmptyWords(col,hint){const e=Fr(col,{name:"Empty words (unboxed, under the Day 1 card)",width:"fill_container",layout:"vertical",gap:2,padding:[4,0,0,0]});TxW(e,WD.noTakes,jk(500,15,1.3),V.t1,{name:"No takes yet"});TxW(e,hint||WD.noTakesHint,jk(500,13,1.3),V.t2,{name:"hint"})}

// ---- the take lists of the story (newest first)
const TKS={
 // T1 to T3: the first take, 28 Sep
 first:[["Take 1","1 min 4 sec · 52.1 MB · 1080p · today",{img:IMG.d1sq}]],
 // T4: 15 Oct (Day 18), the same takes and dates as T5 and the picker in C5
 day15:[["Take 5","1 min 6 sec · 54.8 MB · 1080p · today",{img:IMG.pf}],["Take 4","1 min 9 sec · 57.2 MB · 1080p · 12 Oct",{img:IMG.fp}],["Take 3","1 min 2 sec · 50.6 MB · 1080p · 9 Oct",{img:IMG.t3,fav:true}],["Take 2","58 sec · 47.3 MB · 1080p · 29 Sep",{img:IMG.t2,split:true}],["Take 1","1 min 4 sec · 52.1 MB · 1080p · 28 Sep",{img:IMG.d1sq}]],
 // T5: 27 Oct (Day 30), no take from day 30 yet
 day30:[["Take 5","1 min 6 sec · 54.8 MB · 1080p · 15 Oct",{img:IMG.pf}],["Take 4","1 min 9 sec · 57.2 MB · 1080p · 12 Oct",{img:IMG.fp}],["Take 3","1 min 2 sec · 50.6 MB · 1080p · 9 Oct",{img:IMG.t3,fav:true}],["Take 2","58 sec · 47.3 MB · 1080p · 29 Sep",{img:IMG.t2,split:true}],["Take 1","1 min 4 sec · 52.1 MB · 1080p · 28 Sep",{img:IMG.d1sq}]],
 // T6, T7, T9, T10: 27 Oct, Take 6 recorded today
 take6:[["Take 6","1 min 10 sec · 57.9 MB · 1080p · today",{img:IMG.d30sq}],["Take 5","1 min 6 sec · 54.8 MB · 1080p · 15 Oct",{img:IMG.pf}],["Take 4","1 min 9 sec · 57.2 MB · 1080p · 12 Oct",{img:IMG.fp}],["Take 3","1 min 2 sec · 50.6 MB · 1080p · 9 Oct",{img:IMG.t3,fav:true}],["Take 2","58 sec · 47.3 MB · 1080p · 29 Sep",{img:IMG.t2,split:true}]],
 // T8: 28 Oct, Take 7 recorded today
 take7:[["Take 7","1 min 3 sec · 51.4 MB · 1080p · today",{img:IMG.pw}],["Take 6","1 min 10 sec · 57.9 MB · 1080p · yesterday",{img:IMG.d30sq}],["Take 5","1 min 6 sec · 54.8 MB · 1080p · 15 Oct",{img:IMG.pf}],["Take 4","1 min 9 sec · 57.2 MB · 1080p · 12 Oct",{img:IMG.fp}],["Take 3","1 min 2 sec · 50.6 MB · 1080p · 9 Oct",{img:IMG.t3,fav:true}]]};
function TakeRows(S,list,o){o=o||{};const sm=o.mode==="select";const sel=o.sel||{};return list.map(t=>l=>FinRow(l,S,t[0],t[1],Object.assign({},t[2],{sel:sm?!!sel[t[0]]:undefined})))}

// ---- the system menu (iOS 18, dark: the app's window is dark since record 0063), anchored to its button, no dim
function Menu(s,o){const w=o.w||250;const m=Fr(s,{name:o.name||"system menu (iOS 18, dark)",x:o.right-w,y:o.y,width:w,fill:"#2C2C2EF5",cornerRadius:13,layout:"vertical",clip:true,effect:[{type:"shadow",shadowType:"outer",offset:{x:0,y:12},blur:40,color:"#000000A6"},{type:"background_blur",radius:30}]});
 let prevGroup=true;o.items.forEach(it=>{if(it.group){Fr(m,{name:"group separator (8, darker)",width:"fill_container",height:8,fill:"#0000005C"});prevGroup=true;return}
  if(!prevGroup)R(m,0,0,w,0.5,"#FFFFFF24",null,{name:"separator",width:"fill_container"});prevGroup=false;
  const col=it.red?"#FF453A":it.off?"#FFFFFF59":"#FFFFFF";const r=Fr(m,{name:"item "+it.t+(it.red?" (destructive, system red)":""),width:"fill_container",height:44,layout:"horizontal",alignItems:"center",gap:8,padding:[0,16,0,o.check?10:16]});
  if(o.check){const c=Fr(r,{name:"check slot",width:22,height:22,layout:"horizontal",alignItems:"center"});if(it.check)Ic(c,17,"check",col,{name:"checkmark (selected)"})}
  TxW(r,it.t,inr(400,17,1.2),col,{name:"title"});if(it.icon)Ic(r,20,it.icon,col,{name:it.icon})});
 return m}

// ---- the system action sheet (confirmationDialog, iOS 18 dark), as select-delete drew it
function ActionSheet(s,title,msg,btn){R(s,0,0,414,896,"#00000066",null,{name:"system dim (black 40%)"});
 const g=Fr(s,{name:"confirmation dialog (system action sheet, iOS 18 dark)",x:8,y:0,width:398,layout:"vertical",gap:8});
 const g1=Fr(g,{name:"group",width:"fill_container",fill:"#2C2C2E",cornerRadius:13,layout:"vertical",clip:true});
 const h=Fr(g1,{name:"header",width:"fill_container",layout:"vertical",gap:6,padding:[18,16,18,16],alignItems:"center"});TxW(h,title,Object.assign(inr(600,13),{textAlign:"center",lineHeight:1.3}),"#EBEBF599",{name:"title"});TxW(h,msg,Object.assign(inr(400,13),{textAlign:"center",lineHeight:1.3}),"#EBEBF599",{name:"message"});
 R(g1,0,0,"fill_container",0.5,"#FFFFFF26",null,{name:"separator",width:"fill_container"});const b1=Fr(g1,{name:btn,width:"fill_container",height:56,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(b1,btn,inr(400,20),"#FF453A",{name:"destructive"});
 const g2=Fr(g,{name:"Cancel",width:"fill_container",height:56,fill:"#2C2C2E",cornerRadius:13,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(g2,"Cancel",inr(600,20),V.acc,{name:"Cancel (tint)"});
 const hh=hOf(g);Update(g,{y:862-hh});Home(s);return g}

// ---- Projects (record 0063 as built), for T12
const PCARDS=[
 {title:"Our Coffee Story",read:"1 min 5 sec to read aloud",img:IMG.pw},
 {title:"Weekly Update for the Team",read:"2 min to read aloud",marks:"1 unfinished take",img:IMG.t2},
 {title:"Practice: Ordering Coffee",read:"20 sec to read aloud",marks:"Split take in progress",img:"tile"},
 {title:"My First Video",read:"30 sec to read aloud",img:IMG.pf},
 {title:"About Me for the Interview",read:"45 sec to read aloud",marks:"Draft",img:"tile"},
 {title:"Product Demo for the Shop",read:"1 min 30 sec to read aloud",img:IMG.fp},
 {title:"Thank You to Our Customers",read:"40 sec to read aloud",img:IMG.t3}];
function PThumb(p,img){if(img==="tile"){const t=Fr(p,{name:"ScriptTile (camControl, text.document 22 camText2, radius 6)",width:64,height:64,cornerRadius:RPIC,fill:V.ctl,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(t,22,"file-text",V.t2);return t}return Fr(p,{name:"TakeThumbnail (radius 6)",width:64,height:64,cornerRadius:RPIC,layout:"none",fill:{type:"image",url:img,mode:"cover"}})}
function Marks(p,S,text){const f=Fr(p,{name:"marks line",width:"fill_container",layout:"horizontal",gap:6,alignItems:"start"});const dw=Fr(f,{name:"dot slot",width:S.dot,height:16,layout:"horizontal",alignItems:"center"});R(dw,0,0,S.dot,S.dot,V.acc,S.dot/2,{name:"waiting dot"});TxW(f,text,jk(600,S.cap,S.lh),V.t1,{name:"marks"});return f}
function ProjectCard(p,S,o){const c=Card(p,{name:"Project card "+o.title,pad:[8,2,8,8]});
 const L=Fr(c,{name:"layout",width:"fill_container",height:64,layout:"horizontal",gap:4,alignItems:"center"});const pw=Fr(L,{name:"picture and words",width:"fill_container",layout:"horizontal",gap:12,alignItems:"center"});PThumb(pw,o.img);const col=Fr(pw,{name:"words",width:"fill_container",layout:"vertical",gap:2});
 TxW(col,o.title,br(600,S.bar,1.2),V.t1,{name:"title"});TxW(col,o.read,jk(500,S.cap,1.3),V.t2,{name:"read time"});if(o.marks)Marks(col,S,o.marks);More(L,S);return c}
function ProjectsPage(name,x,y,S){const s=Screen(name,x,y);
 const sc=Fr(s,{name:"Scroll area (List, plain)",x:0,y:88,width:414,height:808,layout:"none",clip:true});
 const col=Fr(sc,{name:"Column",x:20,y:0,width:374,layout:"vertical",gap:0});
 const tf=Fr(col,{name:"Large title",width:"fill_container",layout:"vertical",padding:[5,0,6,0]});Tx(tf,"Projects",br(700,S.title,1.2),V.t1,{name:"large title"});
 SelectRow(col,S,{});const list=Fr(col,{name:"List",width:"fill_container",layout:"vertical",gap:10});PCARDS.forEach(c=>ProjectCard(list,S,c));
 StatusBar(s);NavBack(s,{});PlaceFloat(s,"new");Home(s);return s}
