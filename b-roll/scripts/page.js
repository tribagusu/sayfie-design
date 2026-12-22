// The Edit page's parts at the round 5 scale (design/edit-page/spec.md "The page", "The track", "07 B-Roll"), rebuilt for this file.
function StatusBar(s){T(s,37,12,"9:41",inr(600,17),"#FFFFFF",{name:"time"});Rc(s,103,-1,208,31,"#000000",[0,0,6,6],{name:"notch"});Ic(s,320,14,17,"signal","#FFFFFF");Ic(s,342,14,17,"wifi","#FFFFFF");Ic(s,364,12,24,"battery-full","#FFFFFF")}
function Home(s){Rc(s,140,882,134,5,"#FFFFFF",3,{name:"home indicator"})}
function TopBar(s,pane){const c=Fr(s,{name:"c Take 4",x:107,y:56,width:200,justifyContent:"center"});Tx(c,"Take 4",br(600,16),V.t1);
 if(pane)return;Ic(s,10,55,22,"chevron-left",V.t1,{name:"back chevron"});T(s,33,57,"Back",jk(500,15),V.t1,{name:"back"});
 const e=Fr(s,{name:"Export pill (30 high, 44 hit)",x:318,y:51,width:80,height:30,fill:"#FFFFFF",cornerRadius:4,gap:5,justifyContent:"center",alignItems:"center"});IcL(e,14,"download","#1A1A1A");Tx(e,"Export",jk(700,13),"#1A1A1A")}

// ---- the stage
// captions as the export lays them: centred on the output frame, the word being said in accent
function Caption(p,x,y,w,words,hi,fs){const c=Fr(p,{name:"caption banner",x,y,width:w,justifyContent:"center"});
 const b=Fr(c,{name:"band",fill:"#0000009E",cornerRadius:+(fs*0.22).toFixed(2),gap:+(fs*0.26).toFixed(2),padding:[+(fs*0.12).toFixed(2),+(fs*0.36).toFixed(2)]});
 words.split(" ").forEach((w,i)=>Tx(b,w,jk(800,fs),i===hi?V.acc:"#FFFFFF",{name:"w "+w}));return c}
// a 1:1 output frame with the take at Fit moved to its right edge (black left over: 43.75% of the frame, the usable empty area)
function SquareStage(s,o){const z=o.size,vw=z*9/16,ew=z-vw;
 const f=Fr(s,{name:"output frame 1:1, the video at the right edge (black left)",x:o.x,y:o.y,width:z,height:z,fill:V.blk,clip:true,layout:"none"});
 Pic(f,ew,0,vw,z,IMG.face,{name:"the take (Fit, at the right edge)"});
 if(o.broll==="fill")Pic(f,0,0,ew,z,IMG.latte,{name:"b-roll 2, Placed: fills the empty area",crop:LATTE_CUP});
 if(o.broll==="drag"){const b=o.drag;Pic(f,b.x,b.y,b.w,b.h,IMG.latte,{name:"b-roll 2, being dragged (keeps its shape until it snaps)",crop:LATTE_CUP})}
 if(o.dashed)Dashed(f,0,0,ew,z,{name:"usable empty area outline (while a finger is down)"});
 if(o.words)Caption(f,0,Math.round(z*0.8533),z,o.words,o.hi,o.fs);
 Rc(s,o.x,o.y,z,z,"#00000000",0,{stroke:V.t3,strokeWidth:1,name:"frame outline (1 pt camText3)"});
 if(o.sel)SelBox(s,o.x,o.y,ew,z);
 if(o.selRect)SelBox(s,o.x+o.selRect.x,o.y+o.selRect.y,o.selRect.w,o.selRect.h);
 return {f,ew}}
// Original: the take as recorded, no outline
function OriginalStage(s,o){const w=o.h*9/16,x=207-w/2;const f=Fr(s,{name:"the take as recorded (Frame: Original)",x,y:o.y,width:w,height:o.h,clip:true,layout:"none"});
 Pic(f,0,0,w,o.h,IMG.face,{name:"the take"});
 if(o.box){const b=o.box;Pic(f,b.x,b.y,b.w,b.h,IMG.latte,{name:"b-roll 2, Placed with no empty area: its own shape, Size 50%, top right, inset 4%"})}
 if(o.words)Caption(f,0,Math.round(o.h*0.83),w,o.words,o.hi,o.fs);
 if(o.box)SelBox(s,x+o.box.x,o.y+o.box.y,o.box.w,o.box.h);
 return {f,x,w}}
function Playback(s,y,time,o){o=o||{};const r=Fr(s,{name:"playback row",x:0,y,width:414,height:36,layout:"none"});const t=Fr(r,{name:"time",x:16,y:0,width:140,height:36,alignItems:"center"});
 Tx(t,time,jk(600,12),V.t1);Tx(t," / 1:10",jk(600,12),V.t2);Ic(r,197,8,20,"play",V.t1,{name:"play"});Ic(r,380,9,18,"maximize-2",V.t1,{name:"full screen"});return r}

// ---- the track
function CapBlock(p,x,y,w,c,playing){const f=Fr(p,{name:"caption block "+c[0]+(playing?" (playing)":""),x,y,width:w,height:22,fill:playing?V.acc:V.ctl,cornerRadius:3,clip:true,layout:"none"});
 const vl=Math.max(0,-x),vw=Math.min(x+w,414)-Math.max(x,0);if(vw<24)return f;
 const words=c[2].split(" ");const t=T(f,vl+6,3,words[0],jk(600,12),playing?V.ink:V.t1,{name:"first words"});
 for(let i=2;i<=words.length;i++){Update(t,{content:words.slice(0,i).join(" ")});if(wOf(t)>vw-12){Update(t,{content:words.slice(0,i-1).join(" ")});break}}
 if(wOf(t)>vw-12)Delete(t);return f}
// a b-roll block: 22 tall, camControl, radius 3; content kept at the visible leading edge; decision 3's width table
function BBlock(p,o){const k=o.k||1,Wpt=o.w/k;const f=Fr(p,{name:"b-roll block "+o.n+(o.placed?" (Placed)":" (Full)")+" "+Math.round(Wpt)+" pt",x:o.x,y:o.y,width:o.w,height:22*k,fill:V.ctl,cornerRadius:3*k,clip:true,layout:"none"});
 const off=o.visL!=null?Math.max(0,o.visL-o.x):0;
 const thumb=Wpt>=60||(!o.placed&&Wpt>=40),num=o.placed?Wpt>=40:Wpt>=24,gl=o.placed&&Wpt>=24;let cx;
 if(thumb){Pic(f,off+2*k,2*k,20*k,18*k,o.img,{name:"thumb 20 x 18"});cx=off+26*k}else cx=off+4*k;
 if(num){const t=T(f,cx,3*k,String(o.n),jk(700,12*k),V.t1,{name:"number"});cx+=wOf(t)+4*k}
 if(gl)Glyph(f,12*k,"placed",V.t1,{x:cx,y:5*k});return f}
function SelRing(p,x,y,w,k){k=k||1;Rc(p,x-3*k,y-2*k,w+6*k,26*k,"#00000000",4*k,{stroke:"#FFFFFF",strokeWidth:2*k,strokeAlignment:"inner",name:"selected ring"});
 [[x-17*k,[3*k,0,0,3*k],"start handle"],[x+w+3*k,[0,3*k,3*k,0],"end handle"]].forEach(h=>{const f=Fr(p,{name:h[2],x:h[0],y:y-2*k,width:14*k,height:26*k,fill:V.acc,cornerRadius:h[1],layout:"none"});Rc(f,6*k,7*k,2*k,12*k,V.ink,1*k,{name:"grip"})})}
function Track(s,y,o){const pps=o.pps||32,X=t=>207+(t-o.tp)*pps;const lh=m=>m==="full"?24:m==="thin"?6:0;
 const H=4+(o.cap?lh(o.cap)+4:0)+(o.brl?lh(o.brl)+4:0)+56+4;
 const tr=Fr(s,{name:"Track ("+pps+" pt a second)",x:0,y,width:414,height:H,layout:"none",clip:true});let ly=4;
 if(o.cap){const L=Fr(tr,{name:"lane cap ("+o.cap+")",x:0,y:0,width:414,height:H,layout:"none"});
  CAPS.forEach(c=>{const x0=X(c[0])+1,w=(c[1]-c[0])*pps-2;if(x0+w<0||x0>414)return;if(o.cap==="thin")Rc(L,x0,ly,w,6,V.ctl,3,{name:"caption bar (thin)"});else CapBlock(L,x0,ly+1,w,c,o.tp>=c[0]&&o.tp<c[1])});ly+=lh(o.cap)+4}
 if(o.brl){const L=Fr(tr,{name:"lane brl ("+o.brl+")",x:0,y:0,width:414,height:H,layout:"none"});const sel=[];
  (o.items||[]).forEach(it=>{const x0=X(it.a)+1,w=(it.b-it.a)*pps-2;if(x0+w<-20||x0>434)return;
   if(o.brl==="thin")Rc(L,x0,ly,w,6,V.ctl,3,{name:"b-roll bar (thin)"});else if(it.adding)Hatch(L,x0,ly+1,w,22);else{BBlock(L,{x:x0,y:ly+1,w,visL:0,n:it.n,img:it.img,placed:it.placed});if(it.sel)sel.push([x0,ly+1,w])}});
  sel.forEach(q=>SelRing(L,q[0],q[1],q[2]));ly+=lh(o.brl)+4}
 const fl=Fr(tr,{name:"filmstrip lane",x:0,y:0,width:414,height:H,layout:"none"});
 const fs=Fr(fl,{name:"filmstrip ("+pps+" pt a second)",x:X(0),y:ly,width:LEN*pps,height:56,fill:V.ctl,cornerRadius:4,clip:true,layout:"none"});
 for(let i=0;i*32<LEN*pps;i++){const ax=X(0)+i*32;if(ax<-32||ax>414)continue;Pic(fs,i*32,0,32,56,IMG.th(i),{name:"thumb "+(i+1)})}
 Rc(tr,205,3,4,H-5,"#000000",1,{name:"playhead edge"});Rc(tr,206,4,2,H-7,"#FFFFFF",0,{name:"playhead (fixed at the centre)"});return {tr,H}}

// ---- page without a pane: summary and strip
function Summary(s){T(s,16,733,"1 min 10 sec · 61 MB · 1080p",jk(600,12),V.t2,{name:"summary detail"});Ic(s,378,731,20,"star",V.t1,{name:"favourite star (44 hit)"});T(s,16,753,"Stored only on this iPhone. Saving to Photos keeps a copy.",jk(500,12),V.t2,{name:"privacy line"})}
function Strip(s,applied){Rc(s,0,780,414,116,V.camBg,null,{name:"strip panel"});const st=Fr(s,{name:"Tool strip (6 x 64 x 56)",x:15,y:792,width:384,height:56});
 [["Trim","scissors"],["Captions","captions"],["Music","music"],["Cover","image"],["Frame","crop"],["B-Roll","images"]].forEach(t=>{const on=applied.includes(t[0]);const f=Fr(st,{name:"tile "+t[0],width:64,height:56,layout:"none"});
  Ic(f,21,8,22,t[1],on?V.acc:V.t1);const c=Fr(f,{name:"c "+t[0],x:0,y:35,width:64,justifyContent:"center"});Tx(c,t[0],jk(500,13),V.t2);
  if(on)Insert(f,{type:"ellipse",name:"applied dot",x:40,y:5,width:6,height:6,fill:V.acc,stroke:V.camBg,strokeWidth:1.5,strokeAlignment:"outer"})})}

// ---- the pane
function PaneOpen(s,top,off){Rc(s,0,top,414,896-top,V.camBg,null,{name:"pane panel"});const body=Fr(s,{name:"pane content (scrolls, clipped at the bar)",x:0,y:top,width:414,height:814-top,clip:true,layout:"none"});
 return Fr(body,{name:"content"+(off?" (scrolled "+off+")":""),x:0,y:-(off||0),width:414,height:900,layout:"none"})}
function PaneBar(s,title,okOff){Rc(s,0,814,414,1,V.cl,null,{name:"bar hairline"});Ic(s,25,828,20,"x",V.t2,{name:"cancel x"});
 const b=Fr(s,{name:"bar title",x:80,y:814,width:254,height:48,gap:6,justifyContent:"center",alignItems:"center"});Tx(b,title,jk(600,15),V.t1,{name:"title"});
 Ic(s,367,827,22,"check",okOff?V.t3:V.acc,{name:okOff?"check (Apply), disabled while adding":"check (Apply)"})}
function AddBtn(c,y,state){const prim=state==="primary",off=state==="disabled",col=prim?V.ink:off?V.t3:V.t1;
 const b=Fr(c,{name:"Add from Photos (36 high)"+(off?", disabled":"")+(prim?", primary":""),x:16,y,width:382,height:36,fill:prim?V.acc:V.ctl,cornerRadius:4,gap:6,justifyContent:"center",alignItems:"center"});
 IcL(b,16,"image-plus",col);Tx(b,W.add,jk(600,14),col);return b}
function Thumb(r,x,y,img,n){Pic(r,x,y,32,32,img,{name:"thumb (32, sharp)"});if(n){const b=Fr(r,{name:"badge",x:x-4,y:y-4,width:14,height:14,fill:"#000000B3",cornerRadius:3,justifyContent:"center",alignItems:"center"});Tx(b,String(n),jk(800,9),"#FFFFFF")}}
function Tile(r,x,y,icon,name){const t=Fr(r,{name:name||"tile 32 (camControl)",x,y,width:32,height:32,fill:V.ctl,cornerRadius:0,justifyContent:"center",alignItems:"center"});IcL(t,16,icon,V.t1);return t}
// a closed row (48): thumbnail, name, detail, trash; an adding row adds the 2 pt bar and swaps the trash for x
function Row(c,y,it,o){o=o||{};const r=Fr(c,{name:o.name||("b-roll item "+it.n),x:16,y,width:382,height:48,cornerRadius:4,layout:"none"});
 if(o.placeholder)Tile(r,8,8,"images","placeholder tile (photo.on.rectangle on camControl)");else Thumb(r,8,8,it.img,it.n);
 T(r,50,7,it.title,jk(600,14),V.t1,{name:"name"});T(r,50,26,o.detail||it.detail,jk(500,12),V.t2,{name:"detail"});
 Ic(r,354,16,16,o.x?"x":"trash-2",V.t2,{name:o.x?"stop adding x (44 hit)":"delete (44 hit)"});
 if(o.progress!=null){Rc(r,8,44,366,2,V.cl,1,{name:"progress track (camLine)"});Rc(r,8,44,366*o.progress,2,V.acc,1,{name:"progress fill (accent)"})}
 return r}
function FailRow(c,y,msg,o){o=o||{};const r=Fr(c,{name:"failure row (not part of the draft)",x:16,y,width:382,height:48,cornerRadius:4,layout:"none"});
 Tile(r,8,8,"triangle-alert","warning tile (exclamationmark.triangle 16 camText on camControl)");
 const m=TW(r,50,8,292,msg,jk(600,13,1.3),V.t1,{name:"message"});let h=8+hOf(m);
 if(o.retry){const b=Fr(r,{name:"Try again (text button, 30 drawn, 44 hit)",x:50,y:h+2,height:30,alignItems:"center"});Tx(b,W.tryAgain,jk(600,13),V.acc);h+=32}
 Ic(r,354,16,16,"x",V.t2,{name:"Dismiss x (44 hit)"});Update(r,{height:Math.max(48,h+(o.retry?4:10))});return r}
function LabelRow(p,label,h,build){const r=Fr(p,{name:"label row "+label,width:"fill_container",height:h,justifyContent:"space_between",alignItems:"center"});Tx(r,label,jk(600,13),V.t1,{name:"label"});build(r);return r}
function Stepper(p,value,o){o=o||{};const vw=o.vw||60;const f=Fr(p,{name:"stepper "+value,width:64+vw,height:28,layout:"none"});
 [["minus",0,o.minusOff],["plus",32+vw,o.plusOff]].forEach(q=>{const b=Fr(f,{name:"step "+q[0]+(q[2]?" (at a limit)":""),x:q[1],y:0,width:32,height:28,fill:V.ctl,cornerRadius:4,justifyContent:"center",alignItems:"center"});IcL(b,14,q[0],q[2]?V.t3:V.t1)});
 const v=Fr(f,{name:"c "+value,x:32,y:0,width:vw,height:28,justifyContent:"center",alignItems:"center"});Tx(v,value,jk(600,14),V.t1);return f}
function Segmented(p,chosen,o){o=o||{};const f=Fr(p,Object.assign({name:"Layout segmented ("+chosen+" chosen), 166 x 30",width:166,height:30,fill:V.ctl,cornerRadius:4,gap:2,padding:2},o.pos||{}));
 [["full",W.full],["placed",W.placed]].forEach(q=>{const on=q[0]===chosen,col=on?"#1A1A1A":V.t1;const s=Fr(f,Object.assign({name:"seg "+q[1]+(on?" (chosen)":""),width:"fill_container",height:"fill_container",cornerRadius:3,gap:5,justifyContent:"center",alignItems:"center"},on?{fill:"#FFFFFF"}:{}));
  Glyph(s,14,q[0],col);Tx(s,q[1],jk(on?700:600,13),col)});return f}
function SmallBtn(p,label,icon,o){o=o||{};const col=o.off?V.t3:V.t1;const b=Fr(p,Object.assign({name:"small button "+label+(o.off?" (disabled)":""),height:30,fill:V.ctl,cornerRadius:4,gap:5,padding:[0,10],alignItems:"center"},o.pos||{}));if(icon)IcL(b,14,icon,col);Tx(b,label,jk(600,13),col);return b}
// the selected item's open row (camControl face): header, Layout, its line, the place controls when Placed, Starts, Length
function OpenRow(c,y,it,o){const r=Fr(c,{name:"b-roll item "+it.n+", selected and open ("+o.layout+")",x:16,y,width:382,fill:V.ctl,cornerRadius:4,layout:"vertical"});
 const hd=Fr(r,{name:"header",width:382,height:49,layout:"none"});Thumb(hd,8,8,it.img,it.n);T(hd,50,7,it.title,jk(600,14),V.t1,{name:"name"});
 T(hd,50,26,o.layout==="placed"?it.detail:it.detail.replace(" · Placed",""),jk(500,12),V.t2,{name:"detail"});Ic(hd,354,16,16,"trash-2",V.t2,{name:"delete (44 hit)"});Rc(hd,12,48,358,1,V.cl,null,{name:"hairline"});
 const b=Fr(r,{name:"settings",width:"fill_container",layout:"vertical",gap:8,padding:[7,12,8,12]});
 const lg=Fr(b,{name:"Layout and its line",width:"fill_container",layout:"vertical",gap:4});
 LabelRow(lg,W.layout,30,q=>Segmented(q,o.layout));TxW(lg,o.layout==="placed"?W.placedLine:W.fullLine,jk(500,12,1.3),V.t2,{name:"layout line"});
 if(o.layout==="placed"){LabelRow(b,W.size,28,q=>Stepper(q,o.size,{vw:56,plusOff:o.size==="100%"}));
  if(o.frameLine)TxW(b,W.frameLine,jk(500,12,1.3),V.t2,{name:"the Frame line (replaces Fill the empty area)"});
  else{const fw=Fr(b,{name:"Fill row",width:"fill_container",height:30});SmallBtn(fw,W.fill,"square-dashed",{off:o.fillOff})}}
 LabelRow(b,W.starts,28,q=>Stepper(q,o.starts||"0:20.0"));LabelRow(b,W.length,28,q=>Stepper(q,o.len||"5.0 s"));return r}
