// lib.js - the camera tools' parts, prepended to every screen script (pen.dev CLI, headless). Geometry: iPhone XR 414 x 896 pt (ux.md 4 and 7).
const V={camBg:"$camBg",t1:"$camText",t2:"$camText2",t3:"$camText3",ctl:"$camControl",cl:"$camLine",acc:"$accent",accD:"$accentDark",ink:"$accentInk",mint:"$mint",rec:"$rec",blk:"$black"};
// Surfaces with an opacity of a token (a fill's opacity is only its hex alpha in pen.dev).
const BAND="#1A1A1AD9", CARD="#1A1A1AE6", DISC="#00000059", RED="#FF453A", GREEN="#30D158", YELLOW="#FFD60A";
const RAD=8, RMARK=4;
const OUT="/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/954c2062-b1f2-460c-8a5e-1d1e6b1a893f/scratchpad/camtools/out";
const jk=(w,s,lh)=>({fontFamily:"Plus Jakarta Sans",fontWeight:String(w),fontSize:s,lineHeight:lh||1.25});
// The system font (SF Pro) is drawn with Inter: today's camera chrome (notices, pager, caption, clock, the script) uses the system font.
const sf=(w,s,lh)=>({fontFamily:"Inter",fontWeight:String(w),fontSize:s,lineHeight:lh||1.2});
function Fr(p,o){return Insert(p,Object.assign({type:"frame",name:"frame"},o))}
function Tx(p,s,st,fill,o){return Insert(p,Object.assign({type:"text",name:"t "+s.slice(0,24),content:s,fill},st,o||{}))}
function TxW(p,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({width:"fill_container",textGrowth:"fixed-width"},o||{}))}
function T(p,x,y,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({x,y},o||{}))}
function R(p,x,y,w,h,fill,r,o){return Insert(p,Object.assign({type:"rectangle",name:"rect",x,y,width:w,height:h,fill},r!=null?{cornerRadius:r}:{},o||{}))}
function E(p,x,y,w,h,fill,o){return Insert(p,Object.assign({type:"ellipse",name:"ellipse",x,y,width:w,height:h,fill},o||{}))}
function Ic(p,s,icon,fill,o){return Insert(p,Object.assign({type:"icon",name:"i "+icon,width:s,height:s,library:"lucide",icon,fill},o||{}))}
function IcA(p,x,y,s,icon,fill,o){return Ic(p,s,icon,fill,Object.assign({x,y},o||{}))}
function bOf(id){let b=null;Get(id,(n,c)=>{if(c.depth===0)b=c.bounds;c.skipChildren()});return b}
function hOf(id){return bOf(id).height}
function wOf(id){return bOf(id).width}
function Gap(p,h,name){return Fr(p,{name:name||("gap "+h),width:"fill_container",height:h})}
const SHADOW=(b,c)=>({type:"shadow",shadowType:"outer",offset:{x:0,y:b>3?1:0},blur:b,color:c||"#00000055"});
const hex2=a=>Math.round(a*255).toString(16).padStart(2,"0").toUpperCase();
function Screen(name,x,y,o){o=o||{};Get((n,c)=>{c.skipChildren();if(n.name===name)Delete(n.id)});return Insert(document,{type:"frame",name,x,y,width:o.w||414,height:o.h||896,fill:o.fill||"#000000",layout:"none",clip:true,placeholder:true})}
function Done(s){Update(s,{placeholder:false})}
function Probs(s){Get(s,(n,c)=>{c.problems&&c.problems!=="partially clipped"&&Print("PROB",n.name,c.problems)})}
function Exp(ids){Export(ids,"png",OUT,{scale:2});Print("EXPORTED",JSON.stringify(ids))}
// ---- word measuring (cached) for the script's line breaks
globalThis.MW=globalThis.MW||{};
function mw(txt,st){const k=st.fontFamily+st.fontWeight+st.fontSize+"|"+txt;if(MW[k]==null){const m=Insert(document,Object.assign({type:"text",name:"probe",x:-9000,y:-9000,content:txt,fill:"#fff"},st));MW[k]=bOf(m).width;Delete(m)}return MW[k]}
function wrap(text,st,width){const sp=mw("x x",st)-mw("xx",st);const lines=[];let cur="",cw=0;text.split(" ").forEach(w=>{const ww=mw(w,st);if(cur&&cw+sp+ww>width){lines.push(cur);cur=w;cw=ww}else{cur=cur?cur+" "+w:w;cw=cur===w?ww:cw+sp+ww}});if(cur)lines.push(cur);return lines}
const SCRIPT="Hi, my name is Tim. This is my first video in English. I feel a little nervous, and that is okay. I practise one sentence at a time, and then I record it.";

// ---- the picture: the camera (a drawing, no photo) under Darkness (black at the setting, ux.md 5.2)
function Picture(s,img,dark,o){o=o||{};const w=o.w||414,h=o.h||896;R(s,0,0,w,h,{type:"image",url:"./images/"+img,mode:"cover"},null,{name:"camera preview (a drawn stand-in: "+img+")"});if(dark>0)R(s,0,0,w,h,"#000000"+hex2(dark),null,{name:"Darkness (black "+Math.round(dark*100)+"%)"})}
function StatusBar(s){T(s,37,14,"9:41",sf(600,17),"#FFFFFF",{name:"time"});R(s,103,-1,208,31,"#000000",[0,0,20,20],{name:"notch"});IcA(s,318,16,17,"signal","#FFFFFF");IcA(s,340,16,17,"wifi","#FFFFFF");IcA(s,362,14,24,"battery-full","#FFFFFF")}
function Home(s,o){o=o||{};const w=o.w||414,h=o.h||896,hw=o.hw||134;R(s,(w-hw)/2,h-14,hw,5,"#FFFFFF",3,{name:"home indicator"})}
// a 44 pt chrome disc: black 35%, the symbol at title2 (22)
function Disc(p,x,y,icon,o){o=o||{};const d=Fr(p,{name:o.name||("chrome button "+icon+" (44, black 35%)"),x,y,width:44,height:44,cornerRadius:22,fill:DISC,layout:"none"},o.op!=null?{opacity:o.op}:{});IcA(d,11,11,22,icon,o.fill||"#FFFFFF",{name:o.sym||icon});if(o.op!=null)Update(d,{opacity:o.op});return d}
// the microphone button is the live meter (MicrophoneLevelIcon): green fills the glyph from the bottom
const MIC="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z M19 10v2a7 7 0 0 1-14 0v-2 M12 19v3";
function MicGlyph(p,x,y,col,fillCap,name){return Insert(p,{type:"path",name:name||"mic",x,y,width:22,height:22,fill:fillCap?col:"#00000000",stroke:col,strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",geometry:MIC,viewBox:[0,0,24,24]})}
function MicDisc(p,x,y,level,o){o=o||{};const d=Fr(p,{name:"Microphone (MicrophoneLevelIcon: live level, green from the bottom)",x,y,width:44,height:44,cornerRadius:22,fill:o.pressed?"#FFFFFF40":DISC,layout:"none"});MicGlyph(d,11,11,"#FFFFFF",false,"mic (white)");const fh=Math.round(22*level);if(fh>0){const m=Fr(d,{name:"level mask "+Math.round(level*100)+"%",x:11,y:11+22-fh,width:22,height:fh,clip:true,layout:"none"});MicGlyph(m,0,-(22-fh),GREEN,true,"mic.fill (green)")}return d}
// revision 3: no gear; the microphone button takes the gear's corner
function TopRow(s,o){o=o||{};if(o.close!==false)Disc(s,16,64,"x",{name:"Close (44)"});if(o.chrome!==false)MicDisc(s,354,64,o.level==null?0.55:o.level,{pressed:o.micPressed})}
function ClockPill(s,cx,y,t){const f=Fr(s,{name:"clock pill (red, as today)",y,layout:"horizontal",gap:6,alignItems:"center",padding:[6,12],cornerRadius:16,fill:RED});E(f,0,0,8,8,"#FFFFFF",{name:"dot"});Tx(f,t,sf(600,15),"#FFFFFF",{name:"time (tabular)"});Update(f,{x:cx-wOf(f)/2});return f}

// ---- the script box (ScriptBox): the system font at the text size, line height = size, 44 above and 14 below the lines, 12 at the sides; no outline outside Resize mode
function Box(s,o){const x=o.x,y=o.y,w=o.w,h=o.h,size=o.size||32,st=sf(400,size,1.0);
 const b=Fr(s,{name:o.name||("script box "+Math.round(w)+" x "+Math.round(h)+" (lens side; no outline)"),x,y,width:w,height:h,clip:true,layout:"none"});
 const lines=wrap(o.text||SCRIPT,st,w-24);const n=Math.min(lines.length,Math.ceil((h-44)/size));
 for(let i=0;i<n;i++){const ly=44+i*size-(o.scroll||0);if(ly+size<=0)continue;T(b,12,ly,lines[i],st,"#FFFFFF",{name:"line "+(i+1)})}
 if(o.ready){R(s,x,y,w,h,"#00000000",12,{name:"box outline (white 40%, 1 pt, radius 12; as production, while ready)",stroke:"#FFFFFF66",strokeWidth:1,strokeAlignment:"inner"});
  const cx=o.side==="left"?x+w-14:x+14,cy=y+h-14;const c=Fr(s,{name:"resize handle (28 white, 44 x 44 touch; as production, while ready)",x:cx-14,y:cy-14,width:28,height:28,cornerRadius:14,fill:"#FFFFFF",layout:"none"});IcA(c,7,7,14,o.side==="left"?"move-diagonal-2":"move-diagonal","#000000",{name:(o.side==="left"?"arrow.up.left.and.arrow.down.right":"arrow.up.right.and.arrow.down.left")+" (13 bold, black)"})}
 return b}
function Notice(s,bottom,text,o){o=o||{};const f=Fr(s,{name:"notice (thinMaterial, as today)",layout:"vertical",padding:8,cornerRadius:12,fill:"#2B2B2BB3",effect:[{type:"background_blur",radius:20}]});Tx(f,text,Object.assign(sf(400,13,1.3),{textAlign:"center"}),"#FFFFFF",o.w?{width:o.w,textGrowth:"fixed-width"}:{});const b=bOf(f);Update(f,{x:(o.cx||207)-b.width/2,y:bottom-b.height});return f}
// the knob (ThumbKnob): 72 x 104 drawn, 88 x 120 to the touch; its touch area sits on the row's top edge
function Knob(s,cx,top,o){o=o||{};const k=Fr(s,{name:"Thumb scroll knob (72 x 104; touch 88 x 120 from y "+top+")",x:cx-36,y:top+8,width:72,height:104,cornerRadius:36,fill:"#00000073",stroke:"#FFFFFFB3",strokeWidth:1.5,strokeAlignment:"inner",layout:"none"},o.half?{opacity:0.5}:{});
 if(o.half)Update(k,{opacity:0.5});IcA(k,27,12,18,"chevron-up","#FFFFFF");Insert(k,{type:"path",name:"arrowtriangle.right.fill",x:31,y:46,width:11,height:12,fill:"#FFFFFF",geometry:"M0 0 L11 6 L0 12 Z",viewBox:[0,0,11,12]});IcA(k,27,74,18,"chevron-down","#FFFFFF");return k}

// ---- the band, the row and its tiles (ux.md 4.2, 4.3)
const TOOLS={more:{label:"More",icon:"six-dots",sym:"circle.grid.3x2.fill"},size:{label:"Size",icon:"a-large-small",sym:"textformat.size"},speed:{label:"Speed",icon:"gauge",sym:"gauge.with.dots.needle.33percent"},dark:{label:"Darkness",icon:"contrast",sym:"circle.lefthalf.filled"},dual:{label:"Dual",icon:"picture-in-picture-2",sym:"rectangle.inset.bottomtrailing.filled"}};
function Band(s,y,o){o=o||{};return R(s,o.x||0,y,o.w||414,o.h||(896-y),BAND,o.r||null,{name:"band (camBg 85%)"})}
function ProTag(p,x,y){const t=Fr(p,{name:"ProTag (14 high, accent, radius 4)",x,y,height:14,layout:"horizontal",alignItems:"center",padding:[0,4],cornerRadius:RMARK,fill:V.acc});Tx(t,"PRO",jk(800,9,1),V.ink,{name:"PRO (mark: ExtraBold 9, accentInk)"});return t}
// st: default | pressed | open | on | switching | pro | unavailable
function Tile(p,x,y,w,key,st){const t=TOOLS[key];const face=st==="open"||st==="pressed";
 const f=Fr(p,{name:"tile "+t.label+" ("+st+")",x,y,width:w,height:56,layout:"none",cornerRadius:RAD,fill:face?V.ctl:"#00000000"});
 const ix=Math.round((w-22)/2);const icol=(st==="open"||st==="on")?V.acc:st==="unavailable"?V.t3:"#FFFFFF";
 if(st==="switching")IcA(f,ix+1,9,20,"loader","#FFFFFF",{name:"spinner (system ProgressView) in the icon's place"});
 else if(t.icon==="six-dots"){const g=Fr(f,{name:t.sym+" (22): six dots, 3 across, 2 down",x:ix,y:8,width:22,height:22,layout:"none"});for(let r=0;r<2;r++)for(let c=0;c<3;c++)E(g,1+c*7.5,5+r*7.5,5,5,icol,{name:"dot"})}
 else IcA(f,ix,8,22,t.icon,icol,{name:t.sym+" (22)"});
 T(f,0,35,t.label,Object.assign(jk(st==="open"?600:500,13,16/13),{textAlign:"center"}),st==="unavailable"?V.t3:"#FFFFFF",{name:"label (Jakarta "+(st==="open"?"SemiBold":"Medium")+" 13)",width:w,textGrowth:"fixed-width"});
 if(st==="on")E(f,ix+19,5,6,6,V.acc,{name:"on dot (6, accent, 1.5 camBg ring)",stroke:V.camBg,strokeWidth:1.5,strokeAlignment:"outer"});
 if(st==="pro")ProTag(f,ix+14,2);
 return f}
function Row(s,keys,states,o){o=o||{};const x=o.x==null?16:o.x,y=o.y==null?698:o.y,w=o.w||382;const r=Fr(s,{name:"tool row ("+keys.length+" tiles, equal shares of "+w+")",x,y,width:w,height:56,layout:"none"});const tw=w/keys.length;keys.forEach((k,i)=>Tile(r,i*tw,0,tw,k,(states||{})[k]||"default"));return r}
const FOUR=["size","speed","dark","more"], FIVE=["size","speed","dark","dual","more"];

// ---- Record, Flip, Listen and the caption (CameraControlsSlot): the main button at y 750, side buttons centred on it
// The main button, revision 3. Ready: 72 outside, a 2 pt ring (camControl over camBg = #434343), a 3 pt camBg gap, a 62 pt disc (rec; accent for Record again).
// Recording: the same ring round a camBg 60% circle; Stop a 28 pt rec square, radius 6; Pause two white bars 7 x 24, radius 2, 8 apart; Cancel a white xmark.
const RING="#434343";
function MainBtn(p,cx,cy,kind,col){col=col||V.rec;const label={record:"Record",stop:"Stop",pause:"Pause",cancel:"Cancel"}[kind];const ready=kind==="record";
 const f=Fr(p,{name:label+(ready?" (72: ring 2 #434343, gap 3 camBg, disc 62 "+(col===V.acc?"accent":"rec")+")":" (72: ring 2 #434343, camBg 60% inside)"),x:cx-36,y:cy-36,width:72,height:72,layout:"none"});
 E(f,0,0,72,72,ready?V.camBg:"#1A1A1A99",{name:ready?"plate (camBg)":"plate (camBg 60%)",effect:SHADOW(4,"#0000004D")});
 E(f,0,0,72,72,"#00000000",{name:"ring (2, camControl over camBg = #434343)",stroke:RING,strokeWidth:2,strokeAlignment:"inner"});
 if(ready)E(f,5,5,62,62,col,{name:"disc (62)"});
 if(kind==="stop")R(f,22,22,28,28,V.rec,6,{name:"stop square (28, radius 6, rec)"});
 if(kind==="pause"){R(f,25,24,7,24,"#FFFFFF",2,{name:"pause bar (7 x 24, white)"});R(f,40,24,7,24,"#FFFFFF",2,{name:"pause bar (7 x 24, white)"})}
 if(kind==="cancel")IcA(f,23,23,26,"x","#FFFFFF",{name:"xmark (white)"});
 return f}
const SIDE_GAP=32;
function Controls(s,o){o=o||{};const y=o.y||766,cx=o.cx||207,W=o.w||414;
 if(o.flip!==false)Disc(s,cx-36-SIDE_GAP-44,y+14,"refresh-cw",{name:"Flip camera (44; 32 from Record)",sym:"arrow.triangle.2.circlepath (22)",op:o.flipOp});
 MainBtn(s,cx,y+36,o.main||"record",o.col);
 if(o.listen)Disc(s,cx+36+SIDE_GAP,y+14,"volume-2",{name:"Listen (icon only, 44; 32 from Record; VoiceOver label Listen)",sym:"speaker.wave.2.fill",op:o.listenOp});
 if(o.caption)T(s,0,y+78,o.caption,Object.assign(sf(600,13,18/13),{textAlign:"center"}),"#FFFFFF",{name:"caption (footnote SemiBold, shadow)",width:W,textGrowth:"fixed-width",effect:SHADOW(2,"#00000088")})}

// ---- the card: an open tool's control (ux.md 4.4), 76 tall, in the slot's place
// Reset was removed from the cards in revision 4
function Slider(p,x,y,w,frac,def){R(p,x,y+21,w,2,"#FFFFFF33",1,{name:"rail (2, white 20%)"});R(p,x,y+21,Math.max(1,w*frac),2,V.acc,1,{name:"fill (accent)"});if(def!=null){R(p,x+w*def-2,y+15,4,14,V.camBg,1.5,{name:"default tick edge (1 pt camBg round the tick)"});R(p,x+w*def-1,y+16,2,12,"#FFFFFF",1,{name:"default tick (2 x 12, camText)"})}E(p,x+w*frac-9,y+13,18,18,"#FFFFFF",{name:"knob (18, white)",effect:SHADOW(4,"#00000059")})}
function Glyph(p,x,y,g,size,name){if(g.text)return T(p,x,y+(18-size)/2-1,g.text,jk(600,size,1),V.t2,{name});return IcA(p,x,y+(18-size)/2,size,g.icon,V.t2,{name})}
function Card(s,o){const x=o.x==null?16:o.x,y=o.y==null?602:o.y,w=o.w||382;
 const c=Fr(s,{name:"card: "+o.name+" (76; camBg 90%, radius 8, padding 12; no Reset since revision 4)",x,y,width:w,height:76,fill:CARD,cornerRadius:RAD,layout:"none"});
 T(c,12,8,o.name,jk(600,13,16/13),"#FFFFFF",{name:"name (SemiBold 13, camText)"});
 const v=T(c,0,8,o.value,jk(600,13,16/13),V.t2,{name:"value (SemiBold 13, camText2, tabular)"});Update(v,{x:w-12-wOf(v)});
 if(o.hint){T(c,12,42,o.hint,jk(500,13,16/13),V.t2,{name:"hint (Medium 13, camText2)"})}
 else{Glyph(c,12,41,o.lo,14,"end glyph, low (14, camText2)");const hx=w-12-18;Glyph(c,hx,41,o.hi,18,"end glyph, high (18, camText2)");const r0=12+14+8,r1=hx-8;Slider(c,r0,28,r1-r0,o.frac,o.def)}
 return c}
const CARDS={
 size:v=>({name:"Text size",value:String(v),lo:{text:"A"},hi:{text:"A"},frac:(v-20)/28,def:12/28}),
 speed:v=>({name:"Speed",value:v+" words a minute",lo:{icon:"turtle"},hi:{icon:"rabbit"},frac:(v-90)/90,def:40/90}),
 dark:v=>({name:"Darkness",value:v+"%",lo:{icon:"sun"},hi:{icon:"moon"},frac:v/100,def:0.6})};

// ---- Split take: pencil, pager, dots, the panel and its slim buttons (ux.md 5.8)
function Pencil(s,x,y,o){return Disc(s,x,y,"pencil",{name:"Edit sentence (pencil, 44)",op:o&&o.op})}
function Pager(s,x,y,w,label,o){o=o||{};const p=Fr(s,{name:"pager (44)"+(o.dim?" - dimmed 40%, inert in Resize mode":""),x,y,width:w,height:44,layout:"none"});
 const a=(ax,icon,en)=>{const d=Fr(p,{name:icon+" (30 drawn, 44 touch)",x:ax+7,y:7,width:30,height:30,cornerRadius:15,fill:DISC,layout:"none"});IcA(d,7,7,16,icon,"#FFFFFF");if(!en)Update(d,{opacity:0.35})};
 a(0,"chevron-left",o.prev!==false);a(w-44,"chevron-right",o.next!==false);
 T(p,44,13,label,Object.assign(sf(600,13,18/13),{textAlign:"center"}),"#FFFFFFE6",{name:"Sentence N of M (footnote SemiBold, white 90%)",width:w-88,textGrowth:"fixed-width"});
 if(o.dim)Update(p,{opacity:0.4});return p}
// states: "s" saved, "o" old words, "." not yet; cur: index of the shown one
function Dots(s,x,y,w,states,cur,o){o=o||{};const d=Fr(s,{name:"sentence dots (12)"+(o.dim?" - dimmed 40%":""),x,y,width:w,height:12,layout:"none"});const n=states.length,g=3,inner=w-24;const wide=24;const each=(inner-wide-g*(n-1))/(n-1);let cx=12;
 states.forEach((st,i)=>{const ww=i===cur?wide:each,hh=i===cur?6:4;const col=st==="s"?GREEN:st==="o"?YELLOW:(i===cur?"#FFFFFF":"#FFFFFF4D");const r=R(d,cx,(12-hh)/2,ww,hh,col,hh/2,{name:"dot "+(i+1)});if(o.fadeEnd&&i===n-1)Update(r,{opacity:0.5});cx+=ww+g});if(o.dim)Update(d,{opacity:0.4});return d}
function Slim(p,label,icon,o){o=o||{};const pr=o.prom;const f=Fr(p,{name:(pr?"slim button, prominent ":"slim button ")+label+" (36 drawn, 44 touch)",height:36,layout:"horizontal",gap:6,alignItems:"center",padding:[0,12],cornerRadius:RAD,fill:o.face||(pr?(o.pressed?V.accD:V.acc):V.ctl)});if(icon==="play-fill")Insert(f,{type:"path",name:"play.fill",width:16,height:16,fill:pr?V.ink:"#FFFFFF",geometry:"M4 2.5 L13.5 8 L4 13.5 Z",viewBox:[0,0,16,16]});else if(icon)Ic(f,16,icon,pr?V.ink:"#FFFFFF",{name:icon});Tx(f,label,jk(700,14,1.2),pr?V.ink:"#FFFFFF",{name:"label (rowBold: Jakarta Bold 14)"});if(o.op!=null)Update(f,{opacity:o.op});return f}
function BtnRow(p){return Fr(p,{name:"button row (8 apart, centred)",width:"fill_container",layout:"horizontal",gap:8,justifyContent:"center"})}
function Panel(s,bottom,fill,o){o=o||{};const x=o.x==null?16:o.x,w=o.w||382;const p=Fr(s,{name:"guidance panel (camBg 90%, radius 8, padding 12)",x,y:0,width:w,fill:CARD,cornerRadius:RAD,layout:"vertical",alignItems:"center",padding:12});fill(p);const h=hOf(p);Update(p,{y:bottom-h});return p}
function Msg(p,s,o){o=o||{};return TxW(p,s,Object.assign(jk(o.w||500,o.size||15,(o.lh||20)/(o.size||15)),{textAlign:"center"}),o.fill||"#FFFFFF",{name:o.name||"message (Medium 15, camText)"})}
