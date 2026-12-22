// C9 and C9b: the comparison at AX5 (ux.md 10, Dynamic Type): the stage at 30%, the time grown and play at the right, LAYOUT as two rows with a check, the Take row and the part labels stacked
function AXCompare(name,x,y,off){const s=Screen(name,x,y);StatusBar(s);TopBarC(s,{});
 const G=OutRect(92,269);StageC(s,{G,stageTop:92,stageH:269,mode:"seq",part:P.d1Large});
 const pr=Fr(s,{name:"playback row at AX5 (60): the time grown, play 44 at the right",x:0,y:365,width:414,height:60,layout:"none"});const t=Fr(pr,{name:"time (SemiBold, tabular, grown)",x:16,y:0,height:60,layout:"horizontal",alignItems:"center"});
 Tx(t,"0:00",jk(600,43,1.22),V.t1,{name:"position"});Tx(t," / 1:00",jk(600,43,1.22),V.t2,{name:"total"});const pb=Fr(pr,{name:"Play (44 target, glyph 20)",x:354,y:8,width:44,height:44,layout:"none"});PlayG(pb,22,22,20,V.t1);
 const top=429;const clip=Fr(s,{name:"Controls at AX5 (scroll)",x:0,y:top,width:414,height:896-top,layout:"none",clip:true});const c=Fr(clip,{name:"controls content",x:0,y:-off,width:414,height:1600,layout:"none"});
 let yy=12;const A={};const put=(id,gap)=>{yy+=hOf(id)+(gap==null?8:gap);return id};
 const cap=t=>put(TW(c,16,yy,382,t,Object.assign(jk(700,43,1.22),{letterSpacing:0.6}),V.t2,{name:"caption "+t}),8);
 cap(CW.layout);
 [[CW.seq,true],[CW.split,false]].forEach(q=>{const r=Fr(c,{name:"layout choice row: "+q[0]+(q[1]?" (chosen: accent check)":""),x:16,y:yy,width:382,fill:V.ctl,cornerRadius:RAD,layout:"horizontal",gap:12,padding:[10,14],alignItems:"center"});TxW(r,q[0],jk(600,45,1.22),V.t1,{name:"label"});const ck=Fr(r,{name:"check slot",width:32,height:32,layout:"horizontal",justifyContent:"center",alignItems:"center"});if(q[1])Ic(ck,30,"check",V.acc,{name:"checkmark (chosen)"});put(r,8)});
 yy+=8;cap(CW.parts);A.take=yy;
 const tr=Fr(c,{name:"Take row at AX5 (row button, stacked: the name over the value)",x:16,y:yy,width:382,fill:V.ctl,cornerRadius:RAD,layout:"vertical",gap:2,padding:[10,14]});const tt=Fr(tr,{name:"name line",width:"fill_container",layout:"horizontal",gap:10,alignItems:"center"});Ic(tt,30,"film",V.t1);Tx(tt,CW.take,jk(700,45,1.22),V.t1,{name:"Take"});Fr(tt,{name:"spacer",width:"fill_container",height:1});Ic(tt,28,"chevrons-up-down",V.t2);TxW(tr,CW.takeVal,jk(500,43,1.22),V.t2,{name:"value"});put(tr,14);
 [["Day 1","28 Sep",TH.d,30,null],["Day 30","27 Oct",TH.p,70,null]].forEach(q=>{const lb=Fr(c,{name:"part label, stacked at AX: "+q[0],x:16,y:yy,width:382,layout:"vertical",gap:2});const l1=Fr(lb,{name:"part (12 pt between the day and the date; drawn 3.5 after a two-digit day because pen measures that text 8.5 pt wide)",layout:"horizontal",gap:q[0].length>5?3.5:12});Tx(l1,q[0],jk(600,44,1.22),V.t1);Tx(l1,"· "+q[1],jk(600,44,1.22),V.t2);TxW(lb,"0:00 to 0:30 · 30 sec",jk(600,43,1.22),V.t2,{name:"range"});put(lb,10);
  StripC(c,yy+2,{name:q[0]+" (fixed size at every text size)",total:q[3],keep:[0,30],tile:q[2]});yy+=48+14});
 Update(c,{height:yy+40});if(off)R(s,0,top,414,0.5,V.cl,null,{name:"hairline: scrolled"});Home(s);return {s,A}}
let r=AXCompare("C9 Comparison at AX5: the stage at 30%, LAYOUT as two rows",4230,1000,0);Done(r.s);Probs(r.s);
const take=r.A.take;r=AXCompare("C9b Comparison at AX5, scrolled: the Take row and the part labels stacked",4700,1000,take-12);Done(r.s);Probs(r.s);
