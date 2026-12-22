// ---- Listen: bar, notice band, dock, page
function PlayGlyph(p,z,col,o){o=o||{};const f=Fr(p,Object.assign({name:"play.fill",width:z,height:z,layout:"none"},o));Insert(f,{type:"path",name:"triangle",x:z*0.24,y:z*0.13,width:z*0.6,height:z*0.74,fill:col,stroke:col,strokeWidth:z*0.09,strokeLinejoin:"round",geometry:"M0 0 L10 6 L0 12 Z",viewBox:[0,0,10,12]});return f}
function PauseGlyph(p,z,col){const f=Fr(p,{name:"pause.fill",width:z,height:z,layout:"none"});R(f,z*0.2,z*0.14,z*0.22,z*0.72,col,z*0.06,{name:"bar"});R(f,z*0.58,z*0.14,z*0.22,z*0.72,col,z*0.06,{name:"bar"});return f}
// the play disc: saffron (chosen), white or camControl (alternatives); camControl after the end, when Record is the primary
function PlayDisc(p,S,o){o=o||{};const k=o.kind||"acc";const face=k==="white"?"#FFFFFF":k==="acc"?V.acc:V.ctl;const ink=k==="white"?V.camBg:k==="acc"?V.ink:V.t1;const z=o.z||(S.ax?64:(k==="ctl44"?44:56));
 const d=Fr(p,{name:"Play/Pause disc "+z+" ("+(k==="white"?"white face, #1A1A1A glyph":k==="acc"?"accent face, accentInk glyph":"camControl face, camText glyph")+")",width:z,height:z,cornerRadius:z/2,fill:face,layout:"horizontal",justifyContent:"center",alignItems:"center"});
 const g=Math.round(z*0.43);if(o.playing)PauseGlyph(d,g,ink);else PlayGlyph(d,g,ink);return d}
function SmallDisc(p,S,icon,nm){const z=S.ax?56:44;const d=Fr(p,{name:nm+" (DiscButtonStyle "+z+": camControl over camBg, camText glyph)",width:z,height:z,cornerRadius:z/2,fill:V.ctl,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(d,S.ax?30:18,icon,V.t1,{name:nm==="Previous sentence"?"backward.end":nm==="Next sentence"?"forward.end":"arrow.counterclockwise"});return d}
function Transport(p,S,o){o=o||{};const r=Fr(p,{name:"Transport (previous, play or pause, next)",width:"fill_container",height:S.ax?64:56,layout:"horizontal",gap:o.gap||28,justifyContent:"center",alignItems:"center"});
 if(o.replayInRow)SmallDisc(r,S,"rotate-ccw","Replay sentence");
 SmallDisc(r,S,"skip-back","Previous sentence");PlayDisc(r,S,o);SmallDisc(r,S,"skip-forward","Next sentence");return r}
function Segmented(p,S,labels,chosen,o){o=o||{};const f=Fr(p,Object.assign({name:"Speed (our segmented: camControl track 30, radius 8, 2 inset; chosen face white radius 6)",fill:V.ctl,cornerRadius:RAD,layout:"horizontal",padding:2,gap:0},o.full?{width:"fill_container"}:{}));
 labels.forEach((l,i)=>{const on=i===chosen;const s=Fr(f,Object.assign({name:"segment "+l+(on?" (chosen)":""),height:S.ax?0:26,layout:"horizontal",justifyContent:"center",alignItems:"center",cornerRadius:RAD-2,padding:S.ax?[6,10]:[0,10]},o.full?{width:"fill_container"}:{width:o.segW||52},on?{fill:"#FFFFFF"}:{}));if(S.ax)Update(s,{height:"fit_content"});Tx(s,l,jk(on?700:600,o.fs||13),on?V.camBg:V.t2,{name:"label"})});return f}
function SpeedButtons(p,S,labels,chosen){const f=Fr(p,{name:"Speed as three small buttons (not chosen)",layout:"horizontal",gap:6});labels.forEach((l,i)=>{const on=i===chosen;const b=Fr(f,{name:"small button "+l,height:30,padding:[0,10],layout:"horizontal",alignItems:"center",cornerRadius:RAD,fill:on?V.acc:V.ctl});Tx(b,l,jk(on?700:600,13),on?V.ink:V.t1)});return f}
function Row2(p,S,o){o=o||{};const fs=S.ax?23:13;
 if(S.ax){const c=Fr(p,{name:"Replay and speed, stacked (AX sizes; text capped at accessibility1)",width:"fill_container",layout:"vertical",gap:8});Small(c,S,"Replay sentence","rotate-ccw",{fs,is:22});Segmented(c,S,["0.75x","0.9x","1x"],1,{full:true,fs});return c}
 const r=Fr(p,{name:"Replay and speed (44 tall to the touch)",width:"fill_container",height:44,layout:"horizontal",justifyContent:"space_between",alignItems:"center"});
 if(!o.replayInRow)Small(r,S,"Replay sentence","rotate-ccw");else Fr(r,{name:"spacer",width:1,height:1});
 if(o.speed==="buttons")SpeedButtons(r,S,["0.75x","0.9x","1x"],1);else Segmented(r,S,["0.75x","0.9x","1x"],1);return r}
// the voice notice as a NoticeBand: the list's first row (chosen) or the top of the dock (ux.md's lean, 04-alt)
function VoiceBand(p,S,o){o=o||{};const inDock=o.inDock;const f=Fr(p,{name:"Voice notice (NoticeBand: camControl"+(inDock?" over camBg":" over black")+", radius 8)",width:"fill_container",fill:V.ctl,cornerRadius:RAD,layout:"horizontal",gap:8,alignItems:"start",padding:[10,12,10,12]});
 const iw=Fr(f,{name:"glyph slot",height:Math.round(S.foot*(S.ax?1.22:1.3)),layout:"horizontal",alignItems:"center"});Ic(iw,S.ax?30:14,"volume-2",V.t2,{name:"speaker.wave.2 (camText2)"});
 const col=Fr(f,{name:"lines",width:"fill_container",layout:o.oneLine?"horizontal":"vertical",gap:o.oneLine?12:6});TxW(col,o.line||"Samantha reads until you download Ava.",jk(500,S.foot,S.lh),V.t1,{name:"notice (footnote, camText)"});
 Tx(col,o.link||"How to get Ava",jk(600,S.foot,S.lh),V.acc,{name:"How to get Ava (footnoteStrong, accent; 44 tall to the touch)"});return f}
// the dock: camBg, a camLine edge on top; the slot (notice, paused note, finished block) sits above the transport, so the transport never moves
function ListenDock(s,S,o){o=o||{};const d=Fr(s,{name:"Dock (camBg)",x:0,y:0,width:414,fill:V.camBg,layout:"vertical",gap:0,padding:[12,20,0,20]});const cap=S.ax?23:13;
 if(o.dockNotice){const n=Fr(d,{name:"notice slot",width:"fill_container",layout:"vertical",padding:[0,0,12,0]});VoiceBand(n,S,{inDock:true,oneLine:!S.ax})}
 if(o.paused){const n=Fr(d,{name:"paused note",width:"fill_container",layout:"vertical",padding:[0,0,8,0]});TxW(n,o.paused,jk(500,cap),V.t2,{name:"paused note (footnote, camText2)"})}
 if(o.finished){const f=Fr(d,{name:"finished block",width:"fill_container",layout:"vertical",gap:8,padding:[0,0,14,0]});TxW(f,"Now say it in your own voice.",jk(600,S.ax?25:15),V.t1,{name:"Now say it in your own voice. (subheadline, camText)"});Btn(f,S0,"Record","p",{icon:"circle-dot"})}
 Transport(d,S,Object.assign({},o,{kind:o.finished?"ctl":o.kind}));Gap(d,S.ax?10:6);Row2(d,S,o);Gap(d,(S.ax?8:4)+34,"home area");
 const h=hOf(d);Update(d,{y:896-h});R(s,0,896-h,414,1,V.cl,null,{name:"dock top edge (camLine 1)"});Home(s);return 896-h}
function ListenBar(s,S,o){o=o||{};if(o.scrolled){R(s,0,44,414,44,V.blk,null,{name:"bar background (black once content scrolls under)"});R(s,0,88,414,1,V.cl,null,{name:"bar hairline (camLine)"})}
 const b=Fr(s,{name:"Navigation bar",x:0,y:44,width:414,height:44,layout:"none"});IcA(b,4,8,28,"chevron-left",V.acc,{name:"back chevron"});T(b,30,11,o.back||"Our Coffee Story",jk(600,17),V.acc,{name:"back label"});
 const tw=Fr(b,{name:"title wrap",x:157,y:11,width:100,layout:"horizontal",justifyContent:"center"});Tx(tw,"Listen",br(600,18),V.t1,{name:"inline title"});
 const v=Fr(b,{name:"Voice (person.wave.2, 44 target)",x:358,y:0,width:44,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(v,26,"speech",V.acc,{name:"person.wave.2"});return b}
// o: cur, word, state ("rest"|"playing"|"paused"|"finished"), notice ("list"|"dock"), ic; the list follows the current sentence (anchor y 0.3; the top at AX sizes), or shows its end when finished
function ListenPage(name,x,y,S,o){o=o||{};const s=Screen(name,x,y);StatusBar(s);const fin=o.state==="finished";
 const dockY=ListenDock(s,S,{playing:o.state==="playing",paused:o.pausedNote,finished:fin,kind:o.kind,speed:o.speed,replayInRow:o.replayInRow,dockNotice:o.notice==="dock"});
 const vh=dockY-88;const sc=Fr(s,{name:"Sentence list (scrolls)",x:0,y:88,width:414,height:vh,layout:"none",clip:true});
 const col=Fr(sc,{name:"content",x:0,y:0,width:414,height:6000,layout:"none"});
 let yy=12;if(o.notice==="list"){const nw=Fr(col,{name:"notice wrap (the list's first row)",x:20,y:12,width:374,layout:"vertical"});VoiceBand(nw,S,o.noticeText||{});yy=12+hOf(nw)+4}
 const sents=o.sents||SENT;const cur=fin?sents.length-1:(o.cur||0);const from=fin?sents.length-14:0,to=fin?sents.length:Math.min(sents.length,cur+(S.ax?6:16));let top=0,hc=0;
 for(let i=from;i<to;i++){const st=i<cur?"read":i===cur?"current":"ahead";
  const tk=toks(sents[i],st,i===cur&&!fin?(o.word==null?-1:o.word):-1,o.ic,{mode:o.mode,trail:o.trail,three:o.three});
  const g=Fr(col,{name:"sentence "+(i+1)+" ("+st+")",x:20,y:yy,width:374,height:10,layout:"none"});const h=SentenceBlock(g,0,0,374,S,tk,{bandFill:o.ic?HC.acc:undefined});Update(g,{height:h});if(i===cur){top=yy;hc=h}yy+=h}
 let scroll=0;if(fin)scroll=yy+12-vh;else if(o.follow)scroll=S.ax?top:Math.max(0,Math.round(top+0.3*hc-0.3*vh));if(o.scroll!=null)scroll=o.scroll;
 Update(col,{y:-scroll});ListenBar(s,S,{scrolled:scroll>0});return s}
