// day-one: the comparison page (ux.md 7). The Edit page's top bar, stage, playback row, trim look, segmented control, row button, field, Cover's tiles (design/edit-page/spec.md, the app as built); the composition (labels, line, dimming) is new and drawn in output pixels scaled onto the stage.
const CW={title:"Day 1 vs Day 30",exp:"Export",layout:"LAYOUT",seq:"One after the other",split:"Split screen",dragHalf:"Drag a half to move its picture.",parts:"PARTS · UP TO 30 SEC EACH",take:"Take",takeVal:"Take 6 · Day 30",
 hint:"Drag the ends of a part to trim it.",start:"Start here",end:"End here",line:"LINE AT THE TOP",placeholder:"For example: My English, Day 1 vs Day 30",lineText:"My English, Day 1 vs Day 30",max:"48 characters at most.",
 note:"Your script has changed since Day 1.",styles:["Band","Outline","Soft","Serif","Block"]};
const TH={d:i=>"./images/thumbs/d"+(i%6+1)+".jpg",p:i=>"./images/thumbs/p"+(i%6+1)+".jpg",w:i=>(i%2?"./images/thumbs/l":"./images/thumbs/w")+((i>>1)%3+1)+".jpg"};
// the output frame on the XR: 9:16 aspect-fit in the 380 pt stage (92 to 472)
function OutRect(top,h,ratio){ratio=ratio||9/16;const w=h*ratio;return {x:f2((414-w)/2),y:top,w:f2(w),h}}
const OUT916=OutRect(92,380);

// ---- the top bar: ✕ (Close), the title, the Export pill
function TopBarC(s,o){o=o||{};const x=Fr(s,{name:"Close (xmark 20 camText, 44 target)",x:4,y:44,width:44,height:44,layout:"none"});XG(x,22,22,20,V.t1);
 const c=Fr(s,{name:"title (Bricolage SemiBold 16, header)",x:87,y:56,width:240,layout:"horizontal",justifyContent:"center"});Tx(c,o.title||CW.title,br(600,16),V.t1,{name:"title"});
 const e=Fr(s,Object.assign({name:"Export pill (white, 80 x 30, radius 8, 44 to the touch)"+(o.exportOff?", disabled 45%":""),x:318,y:51,width:80,height:30,fill:"#FFFFFF",cornerRadius:RAD,layout:"horizontal",gap:5,justifyContent:"center",alignItems:"center"},o.exportOff?{opacity:0.45}:{}));Ic(e,14,"download","#1A1A1A");Tx(e,CW.exp,jk(700,13,1.2),"#1A1A1A",{name:"Export"})}
// ---- the playback row: the whole comparison's time at the left, play / pause centred; no full screen
function PlaybackC(s,y,time,total,o){o=o||{};const r=Fr(s,{name:"playback row (36)",x:0,y,width:414,height:36,layout:"none"});const t=Fr(r,{name:"time (SemiBold 12, tabular)",x:16,y:0,height:36,layout:"horizontal",alignItems:"center"});
 Tx(t,time,jk(600,12,1.2),o.off?V.t2:V.t1,{name:"position"});Tx(t," / "+total,jk(600,12,1.2),V.t2,{name:"total"});
 const b=Fr(r,{name:(o.playing?"Pause":"Play")+" (44 target)"+(o.off?", disabled":""),x:185,y:-4,width:44,height:44,layout:"none"});(o.playing?PauseG:PlayG)(b,22,22,20,o.off?V.t3:V.t1);return r}

// ---- pictures: fill a region (crop round a centre) or fit inside it
const ASPECT={face:704/1220,day1:704/1220,land:16/9};
function PicIn(p,rg,url,asp,o){o=o||{};const f=Fr(p,{name:o.name||"picture region",x:rg.x,y:rg.y,width:rg.w,height:rg.h,layout:"none",clip:true});
 let w,h;if(o.fit){if(rg.w/rg.h>asp){h=rg.h;w=h*asp}else{w=rg.w;h=w/asp}}else{if(rg.w/rg.h>asp){w=rg.w;h=w/asp}else{h=rg.h;w=h*asp}}
 const cx=o.cx!=null?o.cx:0.5,cy=o.cy!=null?o.cy:0.5;let px=rg.w/2-cx*w,py=rg.h/2-cy*h;if(!o.fit){px=Math.min(0,Math.max(rg.w-w,px));py=Math.min(0,Math.max(rg.h-h,py))}
 Pic(f,f2(px),f2(py),f2(w),f2(h),url,{name:o.picName||"frame"});return f}

// ---- the labels drawn into the video (ux.md 7.3): white on black 60%, Bricolage Bold "Day N" over the date. Sizes in output pixels of a 1080-wide frame.
const LBL={large:{day:151,date:59,px:49,py:27,gap:4,r:22},small:{day:72,date:42,px:28,py:18,gap:2,r:14}};
const Y0=163; // the top zone: 8.5% of 1920, inside TikTok's and Reels' top safe area
function Plate(p,G,k,o){const L=LBL[o.size];const f=Fr(p,{name:"label in the video ("+o.size+"): “"+o.day+"”, "+o.date+" (white on black 60%)",x:0,y:0,layout:"vertical",gap:f2(L.gap*k),padding:[f2(L.py*k),f2(L.px*k)],fill:"#00000099",cornerRadius:f2(L.r*k),alignItems:o.size==="large"?"center":"start"});
 Tx(f,o.day,Object.assign(br(700,f2(L.day*k),1.05)),"#FFFFFF",{name:"Day N"});Tx(f,o.date,jk(600,f2(L.date*k),1.15),"#FFFFFF",{name:"date"});
 const b=bOf(f);if(o.size==="large")Update(f,{x:f2(G.x+(G.w-b.width)/2),y:f2(G.y+o.cy*k-b.height/2)});else Update(f,{x:f2(G.x+49*k),y:f2(G.y+o.top*k)});return f}
// the line at the top in a Cover text style (CoverTextRenderer: uppercased, Jakarta ExtraBold for Band, Outline and Block; Nunito for Soft; a serif for Serif). 50 px on a 1080-wide frame, at most two lines in 90% of the width.
const LINEFS=50;
function LineBlock(p,G,k,text,style,o){o=o||{};const fs=f2(LINEFS*k),up=text.toUpperCase(),maxW=f2(0.9*G.w);const name="the line at the top ("+style+")";
 const st={band:[jk(800,fs,1.15),"#1A1A1A"],block:[jk(800,fs,1.15),"#1A1A1A"],outline:[jk(800,fs,1.15),"#FFFFFF"],soft:[{fontFamily:"Nunito",fontWeight:"600",fontSize:fs,lineHeight:1.15},"#FFFFFF"],serif:[{fontFamily:"Source Serif 4",fontWeight:"700",fontSize:f2(fs*1.1),lineHeight:1.15},"#FFFFFF"]}[style];
 const pad={band:[0.1,0.3],block:[0.12,0.3],outline:[0.08,0.08],soft:[0.3,0.3],serif:[0.15,0.15]}[style];
 if(style==="outline")return OutlineBlock(p,G,k,up,st[0],fs,pad,room0(maxW,pad,fs),o);
 const f=Fr(p,Object.assign({name,x:0,y:0,layout:"vertical",alignItems:"center",padding:[f2(pad[0]*fs),f2(pad[1]*fs)]},style==="band"?{fill:"#FFFFFF",cornerRadius:f2(0.12*fs)}:style==="block"?{fill:"#FFFFFF",cornerRadius:0}:{}));
 const t=Tx(f,up,Object.assign({},st[0],{textAlign:"center"}),st[1],Object.assign({name:"words"},style==="soft"||style==="serif"?{effect:[{type:"shadow",shadowType:"outer",offset:{x:0,y:f2(fs*0.05)},blur:f2(fs*(style==="soft"?0.5:0.2)),color:"#0000008C"}]}:{}));
 const room=maxW-2*pad[1]*fs;if(wOf(t)>room)Update(t,{width:f2(room),textGrowth:"fixed-width"});
 const b=bOf(f);Update(f,{x:f2(G.x+(G.w-b.width)/2),y:f2(G.y+(o.top!=null?o.top:Y0)*k)});return f}

function room0(maxW,pad,fs){return maxW-2*pad[1]*fs}
// Outline: white letters with a black stroke; pen.dev cannot stroke text, so the stroke is eight black copies under the white words
function OutlineBlock(p,G,k,up,font,fs,pad,room,o){const f=Fr(p,{name:"the line at the top (outline)",x:0,y:0,layout:"none"});const px=f2(pad[1]*fs),py=f2(pad[0]*fs);
 const m=Tx(f,up,Object.assign({},font,{textAlign:"center"}),"#FFFFFF",{name:"measure",x:px,y:py});if(wOf(m)>room)Update(m,{width:f2(room),textGrowth:"fixed-width"});const tb=bOf(m);Delete(m);
 Update(f,{width:f2(tb.width+2*px),height:f2(tb.height+2*py)});const q=f2(fs*0.07);
 [[-q,0],[q,0],[0,-q],[0,q],[-q,-q],[q,q],[-q,q],[q,-q]].forEach((d,i)=>Tx(f,up,Object.assign({},font,{textAlign:"center"}),"#000000",{name:"stroke copy "+(i+1),x:f2(px+d[0]),y:f2(py+d[1]),width:tb.width,textGrowth:"fixed-width"}));
 Tx(f,up,Object.assign({},font,{textAlign:"center"}),"#FFFFFF",{name:"words (white, over the stroke)",x:px,y:py,width:tb.width,textGrowth:"fixed-width"});
 const b=bOf(f);Update(f,{x:f2(G.x+(G.w-b.width)/2),y:f2(G.y+(o.top!=null?o.top:Y0)*k)});return f}
// ---- the stage. o.mode "seq": o.part {img, asp, fit, label:{day,date,size}}; "split": o.top / o.bot {img, asp, cy, dim, label}; o.line {text, style}; o.loading; o.err
function StageC(s,o){const G=o.G||OUT916;const k=G.w/1080;const st=Fr(s,{name:"stage (black, the output 9:16 aspect-fit; radius 0; one composition with the export)",x:0,y:o.stageTop||92,width:414,height:o.stageH||380,fill:V.blk,layout:"none",clip:true});
 const g={x:G.x,y:G.y-(o.stageTop||92),w:G.w,h:G.h};
 if(o.loading){Spinner(st,g.x+g.w/2,g.y+g.h/2,{name:"spinner (after 0.5 s), centred on the output"});return st}
 if(o.err){const m=Fr(st,{name:"couldn't make the preview (centred)",x:57,y:0,width:300,layout:"horizontal",justifyContent:"center"});TxW(m,o.err,Object.assign(jk(500,15,1.4),{textAlign:"center"}),V.t2,{name:"message"});Update(m,{y:f2(g.y+g.h/2-hOf(m)/2)});return st}
 let lineB=null;const lineTop=Y0;
 if(o.mode==="split"){const seam=6*k,hh=(g.h-seam)/2;const top={x:g.x,y:g.y,w:g.w,h:f2(hh)},bot={x:g.x,y:f2(g.y+hh+seam),w:g.w,h:f2(hh)};
  PicIn(st,top,o.top.img,o.top.asp,{cy:o.top.cy,name:"top half: "+o.top.label.day+" (fills its half, cropped)"});PicIn(st,bot,o.bot.img,o.bot.asp,{cy:o.bot.cy,name:"bottom half: "+o.bot.label.day+" (fills its half, cropped)"});
  R(st,g.x,f2(g.y+hh),g.w,f2(seam),"#000000",null,{name:"seam (6 px black)"});
  if(o.top.dim)R(st,top.x,top.y,top.w,top.h,"#00000080",null,{name:"dim: the waiting half (black 50%)"});if(o.bot.dim)R(st,bot.x,bot.y,bot.w,bot.h,"#00000080",null,{name:"dim: the waiting half (black 50%)"});
  let labTop=Y0;if(o.line){lineB=LineBlock(st,g,k,o.line.text,o.line.style,{top:lineTop});labTop=(bOf(lineB).y+bOf(lineB).height-g.y)/k+24}
  Plate(st,g,k,Object.assign({size:"small",top:labTop},o.top.label));Plate(st,{x:g.x,y:bot.y,w:g.w,h:bot.h},k,Object.assign({size:"small",top:Math.round(0.03*1920)},o.bot.label))}
 else{const P=o.part;if(P.fit){PicIn(st,g,P.img,P.asp,{fit:true,name:"the part (fitted whole on black, never cropped)"});R(st,g.x,g.y,g.w,g.h,"#00000000",null,{name:"output frame outline (1 pt camText3, inside; a control over the preview as on the Edit page, never in the video)",stroke:V.t3,strokeWidth:1,strokeAlignment:"inner"})}else PicIn(st,g,P.img,P.asp,{name:"the part (fills the output)"});
  if(o.line)lineB=LineBlock(st,g,k,o.line.text,o.line.style,{top:lineTop});
  if(P.label.size==="large"){const pl=Plate(st,g,k,Object.assign({cy:384},P.label));if(lineB){const lb=bOf(lineB),pb=bOf(pl),min=lb.y+lb.height+24*k;if(pb.y<min)Update(pl,{y:f2(min)})}}
  else{let labTop=Y0;if(lineB)labTop=(bOf(lineB).y+bOf(lineB).height-g.y)/k+24;Plate(st,g,k,Object.assign({top:labTop},P.label))}}
 return st}

// ---- controls (scroll under the fixed stage and playback row). Built at absolute y in a 414-wide content frame; returns the anchors.
function Caption(c,y,t){return T(c,16,y,t,Object.assign(jk(700,12,1.3),{letterSpacing:0.6}),V.t2,{name:"caption "+t})}
function NoteBand(c,y){const f=Fr(c,{name:"script note band (camControl, radius 8; information only)",x:16,y,width:382,height:40,fill:V.ctl,cornerRadius:RAD,layout:"horizontal",alignItems:"center",gap:8,padding:[0,12]});Ic(f,14,"pencil-line",V.t1,{name:"pencil.line 14"});Tx(f,CW.note,jk(600,13,1.2),V.t1,{name:"note"});return f}
function SegC(c,y,chosen){const f=Fr(c,{name:"LAYOUT segmented ("+(chosen==="split"?CW.split:CW.seq)+" chosen), 382 x 30",x:16,y,width:382,height:30,fill:V.ctl,cornerRadius:RAD,layout:"horizontal",padding:2});
 [["seq",CW.seq],["split",CW.split]].forEach(q=>{const on=q[0]===chosen;const h=Fr(f,Object.assign({name:"option "+q[1]+(on?" (chosen: white face, radius 4)":""),width:"fill_container",height:"fill_container",cornerRadius:RMARK,layout:"horizontal",justifyContent:"center",alignItems:"center"},on?{fill:"#FFFFFF",effect:[{type:"shadow",shadowType:"outer",offset:{x:0,y:1},blur:6,color:"#0000003D"}]}:{}));Tx(h,q[1],jk(on?700:600,13,1.2),on?"#1A1A1A":V.t2,{name:"label"})});return f}
function TakeRowC(c,y,o){o=o||{};const multi=o.multi!==false;const f=Fr(c,Object.assign({name:multi?"Take row (row button: camControl face, 44; opens the system menu)":"Take row (one later take: words only, not a button)",x:16,y,width:382,height:44,layout:"horizontal",alignItems:"center",gap:10,padding:multi?[0,12]:[0,0]},multi?{fill:V.ctl,cornerRadius:RAD}:{}));
 if(multi)Ic(f,16,"film",V.t1,{name:"film 16"});Tx(f,CW.take,jk(700,14,1.2),V.t1,{name:"Take"});Fr(f,{name:"spacer",width:"fill_container",height:1});Tx(f,o.value||CW.takeVal,jk(500,12,1.2),V.t2,{name:"value"});if(multi)Ic(f,14,"chevrons-up-down",V.t2,{name:"chevron.up.chevron.down 14"});return f}
function PartLabel(c,y,day,date,range,held){const f=Fr(c,{name:"part label row: "+day+(held?" (a handle held: the words of the part fade under the bubble)":""),x:16,y,width:382,height:18,layout:"horizontal",justifyContent:"space_between",alignItems:"center"});
 const l=Fr(f,Object.assign({name:"part (4 pt between the day and the date; drawn 1.5 after a two-digit day because pen measures that text 2.5 pt wide)",layout:"horizontal",alignItems:"center",gap:day.length>5?1.5:4},held?{opacity:0}:{}));Tx(l,day,jk(600,13,1.2),V.t1,{name:"Day N"});Tx(l,"· "+date,jk(600,13,1.2),V.t2,{name:"date"});Tx(f,range,jk(600,12,1.2),V.t2,{name:"range (tabular)"});return f}
// a part's strip: the whole source as tiles (24.75 x 44, 9:16), the kept range outlined between saffron handles, the rest under black 65%
function StripC(c,y,o){const x0=16,W=382,pps=W/o.total,a=x0+o.keep[0]*pps,b=x0+o.keep[1]*pps;
 const f=Fr(c,{name:"strip: "+o.name+" (382 x 44, ends radius 6)",x:x0,y,width:W,height:44,cornerRadius:RPIC,clip:true,layout:"none",fill:V.ctl});
 if(!o.loading){const tw=24.75;for(let i=0;i*tw<W;i++)Pic(f,f2(i*tw),0,tw,44,o.tile(i),{name:"tile "+(i+1)})}
 if(a>x0+0.5)R(f,0,0,f2(a-x0),44,"#000000A6",null,{name:"cut part (black 65%)"});if(b<x0+W-0.5)R(f,f2(b-x0),0,f2(x0+W-b),44,"#000000A6",null,{name:"cut part (black 65%)"});
 R(c,f2(a),y-2,f2(b-a),2,V.t1,null,{name:"kept range outline, top (2 pt white)"});R(c,f2(a),y+44,f2(b-a),2,V.t1,null,{name:"kept range outline, bottom (2 pt white)"});
 [["start",f2(a-14),[RMARK,0,0,RMARK]],["end",f2(b),[0,RMARK,RMARK,0]]].forEach(q=>{const h=Fr(c,{name:q[0]+" handle (14 x 48, accent, outer corners 4; 44 x 60 to the touch)"+(o.held===q[0]?", held":""),x:q[1],y:y-2,width:14,height:48,fill:V.acc,cornerRadius:q[2],layout:"none"});R(h,6,17,2,14,V.ink,1,{name:"grip (2 x 14 accentInk)"})});
 if(o.playhead!=null){const px=x0+o.playhead*pps;R(c,f2(px-2),y-6,4,56,"#000000",null,{name:"playhead edge (black)"});R(c,f2(px-1),y-6,2,56,"#FFFFFF",null,{name:"playhead (2 pt white)"})}
 if(o.bubble){const hx=o.held==="start"?a-7:b+7;const bb=Fr(c,{name:"held bubble (62 x 22, accent, radius 4, Bold 13 accentInk), 5 above the outline",x:f2(hx-31),y:y-2-5-22,width:62,height:22,fill:V.acc,cornerRadius:RMARK,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(bb,o.bubble,jk(700,13,1.2),V.ink,{name:"time"})}
 return {a,b}}
function SmallBtnC(p,label,icon,o){o=o||{};const col=o.off?V.t3:V.t1;const b=Fr(p,{name:"small button "+label+(o.off?" (disabled: camText3)":""),height:30,fill:V.ctl,cornerRadius:RAD,gap:5,padding:[0,10],layout:"horizontal",alignItems:"center"});Ic(b,14,icon,col);Tx(b,label,jk(600,13,1.2),col,{name:"label"});return b}
function HintRowC(c,y,o){o=o||{};const r=Fr(c,{name:"trim hint row (32): the hint (140 wide, two lines), Start here, End here",x:16,y,width:382,height:32,layout:"horizontal",alignItems:"center",gap:8});
 Tx(r,CW.hint,jk(500,12,1.3),V.t2,{name:"hint (140 wide, wraps to two lines)",width:140,textGrowth:"fixed-width"});Fr(r,{name:"spacer",width:"fill_container",height:1});SmallBtnC(r,CW.start,"arrow-right-to-line",{off:o.startOff});SmallBtnC(r,CW.end,"arrow-left-to-line",{off:o.endOff});return r}
function FieldC(c,x,y,w,o){o=o||{};const f=Fr(c,Object.assign({name:"line field (camControl, 40, radius 8)"+(o.focus?", focused: 2 pt accent border":""),x,y,width:w,height:40,fill:V.ctl,cornerRadius:RAD,layout:"horizontal",alignItems:"center",padding:[0,12],gap:1},o.focus?{stroke:V.acc,strokeWidth:2,strokeAlignment:"inner"}:{}));
 if(o.text)Tx(f,o.text,jk(500,14,1.2),V.t1,{name:"text"});else Tx(f,CW.placeholder,jk(500,14,1.2),V.t2,{name:"placeholder (camText2)"});if(o.focus)R(f,0,0,2,20,V.acc,1,{name:"caret (tint)"});return f}
// Cover's five style tiles as built (CoverPaneBody): 64 x 40 camControl, radius 8, "AA" in the style at 14 white; the name 13 SemiBold under; PRO on the four on Free; the chosen one ringed
function Swatch(t,style){const fs=14;const up="AA";
 if(style==="Band"){const b=Fr(t,{name:"Band swatch",layout:"horizontal",fill:"#FFFFFF",cornerRadius:1.7,padding:[1.4,4.2]});Tx(b,up,jk(800,fs,1.15),"#1A1A1A")}
 else if(style==="Block"){const b=Fr(t,{name:"Block swatch",layout:"horizontal",fill:"#FFFFFF",padding:[1.7,4.2]});Tx(b,up,jk(800,fs,1.15),"#1A1A1A")}
 else if(style==="Outline"){const b=Fr(t,{name:"Outline swatch",width:30,height:18,layout:"none"});[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,1],[-1,1],[1,-1]].forEach(d=>T(b,1.5+d[0],0+d[1],up,jk(800,fs,1.15),"#000000",{name:"stroke copy"}));T(b,1.5,0,up,jk(800,fs,1.15),"#FFFFFF",{name:"AA"})}
 else if(style==="Soft")Tx(t,up,{fontFamily:"Nunito",fontWeight:"600",fontSize:fs,lineHeight:1.15},"#FFFFFF",{name:"Soft AA",effect:[{type:"shadow",shadowType:"outer",offset:{x:0,y:0.7},blur:7,color:"#0000008C"}]});
 else Tx(t,up,{fontFamily:"Source Serif 4",fontWeight:"700",fontSize:15.4,lineHeight:1.15},"#FFFFFF",{name:"Serif AA",effect:[{type:"shadow",shadowType:"outer",offset:{x:0,y:0.6},blur:3,color:"#00000099"}]})}
function TilesC(c,y,o){o=o||{};const chosen=o.chosen||"Band";const free=o.plan!=="pro";CW.styles.forEach((st,i)=>{const x=16+i*72;
 const t=Fr(c,Object.assign({name:"style tile "+st+(st===chosen?" (chosen: 2 pt accent ring)":"")+(free&&st!=="Band"?" (PRO on Free)":""),x,y,width:64,height:40,fill:V.ctl,cornerRadius:RAD,layout:"horizontal",justifyContent:"center",alignItems:"center"},st===chosen?{stroke:V.acc,strokeWidth:2,strokeAlignment:"inner"}:{}));Swatch(t,st);
 if(free&&st!=="Band")ProTag(c,{x:x+64+4-28,y:y-6});
 const l=Fr(c,{name:"tile name "+st,x:x-6,y:y+46,width:76,layout:"horizontal",justifyContent:"center"});Tx(l,st,jk(600,13,1.3),st===chosen?V.t1:V.t2,{name:"name"})})}

// ---- the whole controls column. o: {offset, note, layout, multi, takeVal, d1:{keep, playhead, range}, d30:{...}, line:{text, focus}, chosen, plan, startOff, endOff, d30tiles}
function ControlsC(s,o){o=o||{};const top=o.top||512,H=896-top;const clip=Fr(s,{name:"Controls (scroll; the stage and the playback row stay fixed)",x:0,y:top,width:414,height:H,layout:"none",clip:true});
 const c=Fr(clip,{name:"controls content",x:0,y:-(o.offset||0),width:414,height:700,layout:"none"});const A={};let y=12;
 if(o.note){NoteBand(c,y);y+=40+14}
 Caption(c,y,CW.layout);y+=16+6;A.seg=y;SegC(c,y,o.layout||"seq");y+=30;
 if(o.layout==="split"){T(c,16,y+6,CW.dragHalf,jk(500,12,1.3),V.t2,{name:"split hint"});y+=22}
 y+=14;Caption(c,y,CW.parts);y+=16+6;A.take=y;TakeRowC(c,y,{multi:o.multi,value:o.takeVal});y+=44+10;
 const d1=o.d1||{},d30=o.d30||{};
 PartLabel(c,y,"Day 1","28 Sep",d1.range||"0:00 to 0:30 · 30 sec");y+=18+8;A.d1=y;StripC(c,y,{name:"Day 1 (the whole Day 1 video, 30 sec)",total:30,keep:d1.keep||[0,30],tile:TH.d,playhead:d1.playhead,loading:o.loading});y+=44+12;
 PartLabel(c,y,"Day 30","27 Oct",d30.range||"0:00 to 0:30 · 30 sec",!!d30.held);y+=18+8;A.d30=y;StripC(c,y,{name:"Day 30, Take 6 (the take's whole kept range, 1 min 10 sec)",total:d30.total||70,keep:d30.keep||[0,30],tile:o.d30tiles||TH.p,playhead:d30.playhead,held:d30.held,bubble:d30.bubble,loading:o.loading});y+=44+12;
 HintRowC(c,y,{startOff:o.startOff,endOff:o.endOff});y+=32+16;
 Caption(c,y,CW.line);y+=16+6;A.field=y;FieldC(c,16,y,382,o.line||{});y+=40+10;
 A.tiles=y;TilesC(c,y,{chosen:o.chosen,plan:o.plan});y+=63+24;Update(c,{height:y});
 if(o.offset)R(s,0,top,414,0.5,V.cl,null,{name:"hairline: the controls scroll under the playback row"});
 return {A,top,offset:o.offset||0,clip}}

// ---- a whole comparison page
function ComparePage(name,x,y,o){const s=Screen(name,x,y);StatusBar(s);TopBarC(s,{title:o.title,exportOff:o.exportOff});
 StageC(s,o.stage);PlaybackC(s,476,o.time||"0:00",o.total||"1:00",{playing:o.playing,off:o.playOff});
 const C=ControlsC(s,o.controls||{});Home(s);return {s,C}}
// the story's parts
const P={
 d1Large:{img:IMG.day1,asp:ASPECT.day1,label:{day:"Day 1",date:"28 Sep",size:"large"}},
 d1Small:{img:IMG.day1,asp:ASPECT.day1,label:{day:"Day 1",date:"28 Sep",size:"small"}},
 d30Large:{img:IMG.face,asp:ASPECT.face,label:{day:"Day 30",date:"27 Oct",size:"large"}},
 d30Small:{img:IMG.face,asp:ASPECT.face,label:{day:"Day 30",date:"27 Oct",size:"small"}},
 landSmall:{img:IMG.land,asp:ASPECT.land,fit:true,label:{day:"Day 30",date:"27 Oct",size:"small"}}};
