// The Edit page at the round 5 scale, only what the grow's first frames show (ported from design/b-roll/scripts/page.js, read only).
function StatusBar(s){T(s,37,12,"9:41",inr(600,17),"#FFFFFF",{name:"time"});Rc(s,103,-1,208,31,"#000000",[0,0,6,6],{name:"notch"});Ic(s,320,14,17,"signal","#FFFFFF");Ic(s,342,14,17,"wifi","#FFFFFF");Ic(s,364,12,24,"battery-full","#FFFFFF")}
function TopBar(s){const c=Fr(s,{name:"c Take 4",x:107,y:56,width:200,justifyContent:"center"});Tx(c,"Take 4",br(600,16),V.t1);
 Ic(s,10,55,22,"chevron-left",V.t1,{name:"back chevron"});T(s,33,57,"Back",jk(500,15),V.t1,{name:"back"});
 const e=Fr(s,{name:"Export pill (30 high, 44 hit)",x:318,y:51,width:80,height:30,fill:"#FFFFFF",cornerRadius:4,gap:5,justifyContent:"center",alignItems:"center"});IcL(e,14,"download","#1A1A1A");Tx(e,"Export",jk(700,13),"#1A1A1A")}
// the page's playback row (36): time 12, play or pause 20 (SF play.fill / pause.fill), full screen 18 at x 380
function PagePlayback(s,y,time,playing,o){o=o||{};const r=Fr(s,{name:"playback row (the page)",x:0,y,width:414,height:36,layout:"none"});const t=Fr(r,{name:"time",x:16,y:0,width:140,height:36,alignItems:"center"});
 Tx(t,time,jk(600,12),V.t1);Tx(t," / 1:10",jk(600,12),V.t2);(playing?PauseG:PlayG)(r,207,18,20,V.t1,1);Ic(r,380,9,18,"maximize-2",V.t1,{name:"full screen (arrow.up.left.and.arrow.down.right 18)"});
 if(o.tap)Insert(r,{type:"ellipse",name:"the tap (not drawn in the app)",x:367,y:-4,width:44,height:44,fill:"#FFFFFF33",stroke:"#FFFFFF80",strokeWidth:1});return r}
function CapBlock(p,x,y,w,c,playing){const f=Fr(p,{name:"caption block "+c[0]+(playing?" (playing)":""),x,y,width:w,height:22,fill:playing?V.acc:V.ctl,cornerRadius:3,clip:true,layout:"none"});
 const vl=Math.max(0,-x),vw=Math.min(x+w,414)-Math.max(x,0);if(vw<24)return f;
 const words=c[2].split(" ");const t=T(f,vl+6,3,words[0],jk(600,12),playing?V.ink:V.t1,{name:"first words"});
 for(let i=2;i<=words.length;i++){Update(t,{content:words.slice(0,i).join(" ")});if(wOf(t)>vw-12){Update(t,{content:words.slice(0,i-1).join(" ")});break}}
 if(wOf(t)>vw-12)Delete(t);return f}
function BBlock(p,o){const f=Fr(p,{name:"b-roll block "+o.n+" (Full)",x:o.x,y:o.y,width:o.w,height:22,fill:V.ctl,cornerRadius:3,clip:true,layout:"none"});
 Pic(f,2,2,20,18,o.img,{name:"thumb 20 x 18"});T(f,26,3,String(o.n),jk(700,12),V.t1,{name:"number"});return f}
function Track(s,y,tp){const pps=32,X=t=>207+(t-tp)*pps,H=4+28+28+56+4;
 const tr=Fr(s,{name:"Track (32 pt a second)",x:0,y,width:414,height:H,layout:"none",clip:true});
 const L=Fr(tr,{name:"lane captions",x:0,y:0,width:414,height:H,layout:"none"});
 CAPS.forEach(c=>{const x0=X(c[0])+1,w=(c[1]-c[0])*pps-2;if(x0+w<0||x0>414)return;CapBlock(L,x0,5,w,c,tp>=c[0]&&tp<c[1])});
 const B=Fr(tr,{name:"lane b-roll",x:0,y:0,width:414,height:H,layout:"none"});BBlock(B,{x:X(B1.a)+1,y:33,w:(B1.b-B1.a)*pps-2,n:1,img:B1.img});
 const fs=Fr(tr,{name:"filmstrip",x:X(0),y:60,width:LEN*pps,height:56,fill:V.ctl,cornerRadius:4,clip:true,layout:"none"});
 for(let i=0;i*32<LEN*pps;i++){const ax=X(0)+i*32;if(ax<-32||ax>414)continue;Pic(fs,i*32,0,32,56,IMG.th(i),{name:"thumb "+(i+1)})}
 Rc(tr,205,3,4,H-5,"#000000",1,{name:"playhead edge"});Rc(tr,206,4,2,H-7,"#FFFFFF",0,{name:"playhead"});return H}
function Summary(s){T(s,16,733,"1 min 10 sec · 61 MB · 1080p",jk(600,12),V.t2,{name:"summary detail"});Ic(s,378,731,20,"star",V.t1,{name:"favourite star"});T(s,16,753,"Stored only on this iPhone. Saving to Photos keeps a copy.",jk(500,12),V.t2,{name:"privacy line"})}
function Strip(s,applied){Rc(s,0,780,414,116,V.camBg,null,{name:"strip panel"});const st=Fr(s,{name:"Tool strip",x:15,y:792,width:384,height:56});
 [["Trim","scissors"],["Captions","captions"],["Music","music"],["Cover","image"],["Frame","crop"],["B-Roll","images"]].forEach(t=>{const on=applied.includes(t[0]);const f=Fr(st,{name:"tile "+t[0],width:64,height:56,layout:"none"});
  Ic(f,21,8,22,t[1],on?V.acc:V.t1);const c=Fr(f,{name:"c "+t[0],x:0,y:35,width:64,justifyContent:"center"});Tx(c,t[0],jk(500,13),V.t2);
  if(on)Insert(f,{type:"ellipse",name:"applied dot",x:40,y:5,width:6,height:6,fill:V.acc,stroke:V.camBg,strokeWidth:1.5,strokeAlignment:"outer"})})}
// the whole page at 0:10, playing (01a's layout: stage 92 to 560, playback 564, track 600 to 720)
function EditPage(s,tp,o){o=o||{};StatusBar(s);TopBar(s);const pic={x:207-468*9/32,y:92,w:468*9/16,h:468};
 Picture(s,pic,{take:true,caption:C_BOOK,video:[1080,1920]},1);PagePlayback(s,564,"0:10",true,{tap:o.tap});Track(s,600,tp);Summary(s);Strip(s,["Trim","Captions","B-Roll"]);HomeBar(s,Geo(414,896,XR_P,R916),1);return pic}
