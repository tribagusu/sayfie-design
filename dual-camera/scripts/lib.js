// lib.js - dual camera's parts, prepended to every screen script (pen.dev CLI, headless). Geometry: iPhone XR 414 x 896 pt; iPhone 13 390 x 844; iPhone SE 375 x 667.
// Started from design/camera-tools/scripts/lib.js (source read only, no .pen opened); every path here points at design/dual-camera/ or /tmp/dualcam-work.
const V={camBg:"$camBg",t1:"$camText",t2:"$camText2",t3:"$camText3",ctl:"$camControl",cl:"$camLine",acc:"$accent",accD:"$accentDark",ink:"$accentInk",mint:"$mint",rec:"$rec",blk:"$black"};
// Surfaces with an opacity of a token (a fill's opacity is only its hex alpha in pen.dev).
const BAND="#1A1A1AD9", CARD="#1A1A1AE6", DISC="#00000059", RED="#FF453A", GREEN="#30D158";
// Dual's darker chrome faces (ux.md 11.4), in dual only: discs and the countdown camBg 60%, notices and the switch capsule camBg 90%, the knob black 60%.
const DDISC="#1A1A1A99", DNOTE="#1A1A1AE6", DKNOB="#00000099";
const RAD=8, RMARK=4, RPIC=6;
const OUT="/tmp/dualcam-work/out";
const AN="#5AC8FA";
const SCENE="./images/scene.jpg", FACE="./images/face.png";
const jk=(w,s,lh)=>({fontFamily:"Plus Jakarta Sans",fontWeight:String(w),fontSize:s,lineHeight:lh||1.25});
const br=(w,s,lh)=>({fontFamily:"Bricolage Grotesque",fontWeight:String(w),fontSize:s,lineHeight:lh||1.2});
// The system font (SF Pro) is drawn with Inter.
const sf=(w,s,lh)=>({fontFamily:"Inter",fontWeight:String(w),fontSize:s,lineHeight:lh||1.2});
function Fr(p,o){return Insert(p,Object.assign({type:"frame",name:"frame"},o))}
function Tx(p,s,st,fill,o){return Insert(p,Object.assign({type:"text",name:"t "+s.slice(0,24),content:s,fill},st,o||{}))}
function TxW(p,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({width:"fill_container",textGrowth:"fixed-width"},o||{}))}
function T(p,x,y,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({x,y},o||{}))}
function TW(p,x,y,w,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({x,y,width:w,textGrowth:"fixed-width"},o||{}))}
function R(p,x,y,w,h,fill,r,o){return Insert(p,Object.assign({type:"rectangle",name:"rect",x,y,width:w,height:h,fill},r!=null?{cornerRadius:r}:{},o||{}))}
function E(p,x,y,w,h,fill,o){return Insert(p,Object.assign({type:"ellipse",name:"ellipse",x,y,width:w,height:h,fill},o||{}))}
function Ic(p,s,icon,fill,o){return Insert(p,Object.assign({type:"icon",name:"i "+icon,width:s,height:s,library:"lucide",icon,fill},o||{}))}
function IcA(p,x,y,s,icon,fill,o){return Ic(p,s,icon,fill,Object.assign({x,y},o||{}))}
function Pth(p,x,y,w,h,geo,o){return Insert(p,Object.assign({type:"path",name:"path",x,y,width:w,height:h,geometry:geo,viewBox:[0,0,w,h],fill:"#00000000"},o||{}))}
function bOf(id){let b=null;Get(id,(n,c)=>{if(c.depth===0)b=c.bounds;c.skipChildren()});return b}
function hOf(id){return bOf(id).height}
function wOf(id){return bOf(id).width}
const SHADOW=(b,c,y)=>({type:"shadow",shadowType:"outer",offset:{x:0,y:y!=null?y:(b>3?1:0)},blur:b,color:c||"#00000055"});
const hex2=a=>Math.round(a*255).toString(16).padStart(2,"0").toUpperCase();
function Screen(name,x,y,o){o=o||{};Get((n,c)=>{c.skipChildren();if(n.name===name)Delete(n.id)});return Insert(document,{type:"frame",name,x,y,width:o.w||414,height:o.h||896,fill:o.fill||"#000000",layout:"none",clip:true,placeholder:true})}
function Done(s){Update(s,{placeholder:false})}
function Probs(s){Get(s,(n,c)=>{c.problems&&c.problems!=="partially clipped"&&Print("PROB",n.name,c.problems)})}
globalThis.MW=globalThis.MW||{};
function mw(txt,st){const k=st.fontFamily+st.fontWeight+st.fontSize+"|"+txt;if(MW[k]==null){const m=Insert(document,Object.assign({type:"text",name:"probe",x:-9000,y:-9000,content:txt,fill:"#fff"},st));MW[k]=bOf(m).width;Delete(m)}return MW[k]}
function wrap(text,st,width){const sp=mw("x x",st)-mw("xx",st);const lines=[];let cur="",cw=0;text.split(" ").forEach(w=>{const ww=mw(w,st);if(cur&&cw+sp+ww>width){lines.push(cur);cur=w;cw=ww}else{cur=cur?cur+" "+w:w;cw=cur===w?ww:cw+sp+ww}});if(cur)lines.push(cur);return lines}
const SCRIPT="Hi, my name is Tim. This is my first video in English. I feel a little nervous, and that is okay. I practise one sentence at a time, and then I record it.";

// ================= THE ONE LAYOUT RULE (spec.md section 3) =================
// Every number is a share of the OUTPUT FRAME (W x H, S = the shorter side). The camera, the Edit preview, full screen, the thumbnail and the export call the same function.
const LAY={small:0.25,medium:1/3,large:0.40,insetUp:0.04,insetSide:0.075,top:0.18,bottom:0.76,radius:0.03,edge:0.005,line:0.0025};
function WinRect(W,H,corner,size){const up=H>=W,S=Math.min(W,H),k=LAY[size||"small"];
 const w=up?k*S:k*S*4/3,h=up?k*S*4/3:k*S,ins=(up?LAY.insetUp:LAY.insetSide)*W;
 const x=corner[1]==="l"?ins:W-ins-w,y=corner[0]==="t"?LAY.top*H:LAY.bottom*H-h;
 return {x,y,w,h,r:LAY.radius*S,edge:LAY.edge*S,line:LAY.line*S}}
// a picture filling a rect: the scene (back camera) or the face (front camera); crops are the image fill's normalised transform
function cropX(a,w){return [1/w,0,0,1,-a/w,0]}
// Each camera's own frame, inside the stand-in photos: the scene upright is the photo's x 0.47 to 0.845 (9:16), sideways its y 0.078 to 0.922 (16:9); the face is the whole portrait photo (about 9:16).
// A rect of ratio r is a CENTRE CROP of that frame (ux.md 3.2 and 5.3): this returns the image fill's normalised transform.
const SA=0.47,SW=0.375;
function sceneT(r,side){if(side){const fr=16/9;if(r<=fr){const ws=r/fr;return [1/ws,0,0,1/0.844,-((1-ws)/2)/ws,-0.078/0.844]}const hs=fr/r*0.844;return [1,0,0,1/hs,0,-((1-hs)/2)/hs]}
 const fr=9/16;if(r>=fr){const hs=fr/r;return [1/SW,0,0,1/hs,-SA/SW,-((1-hs)/2)/hs]}const ws=SW*r/fr;return [1/ws,0,0,1,-(SA+(SW-ws)/2)/ws,0]}
function faceT(r){const fr=704/1220;if(r>=fr){const hs=fr/r;return [1,0,0,1/hs,0,-((1-hs)/2)/hs]}const ws=r/fr;return [1/ws,0,0,1,-((1-ws)/2)/ws,0]}
function Pic(p,x,y,w,h,which,o){o=o||{};const f={type:"image",url:which==="face"?FACE:SCENE,mode:"cover"};f.transform=o.t||(which==="face"?faceT(w/h):sceneT(w/h,o.side));return R(p,x,y,w,h,f,o.r!=null?o.r:null,{name:o.name||(which==="face"?"the face (front camera), centre crop":"the scene (back camera), centre crop")})}
// The face window, as the output frame draws it (spec 3): content clipped to the rounded rect; a white edge inside (0.5% of S); a black 45% line outside (0.25% of S).
function FaceWindow(p,ox,oy,W,H,corner,size,o){o=o||{};const q=o.rect||WinRect(W,H,corner,size);const x=ox+q.x,y=oy+q.y;
 R(p,x,y,q.w,q.h,"#00000000",q.r,{name:"window line (black 45%, "+q.line.toFixed(2)+" outside)",stroke:"#00000073",strokeWidth:q.line,strokeAlignment:"outer"});
 const c=Fr(p,{name:"face window "+(size||"small")+" "+corner+" ("+q.w.toFixed(1)+" x "+q.h.toFixed(1)+", radius "+q.r.toFixed(2)+")",x,y,width:q.w,height:q.h,cornerRadius:q.r,clip:true,layout:"none"});
 Pic(c,0,0,q.w,q.h,o.which||"face",{t:o.t,side:W>H,name:o.which==="scene"?"the scene in the window":"the face in the window"});
 R(c,0,0,q.w,q.h,"#00000000",q.r,{name:"window edge (white, "+q.edge.toFixed(2)+" inside)",stroke:"#FFFFFF",strokeWidth:q.edge,strokeAlignment:"inner"});
 return {x,y,w:q.w,h:q.h,r:q.r}}
// A whole output frame in a layout. L: {kind:"window"|"split", win:"face"|"scene" (window kinds), first:"scene"|"face" (split), corner, size}
function OutFrame(p,x,y,W,H,L,o){o=o||{};const f=Fr(p,{name:"output frame "+Math.round(W)+" x "+Math.round(H)+" ("+(L.kind==="split"?"split, "+L.first+" first":L.win+" in the window, "+L.corner+" "+L.size)+")",x,y,width:W,height:H,clip:true,layout:"none",fill:"#000000"});
 const up=H>=W;
 if(L.kind==="split"){const a=L.first,b=a==="scene"?"face":"scene";
  if(up){Pic(f,0,0,W,H/2,a,{name:a+", top half (centre crop)"});Pic(f,0,H/2,W,H/2,b,{name:b+", bottom half (centre crop)"})}
  else{Pic(f,0,0,W/2,H,a,{side:true,name:a+", left half (centre crop)"});Pic(f,W/2,0,W/2,H,b,{side:true,name:b+", right half (centre crop)"})}
  return {frame:f}}
 const big=L.win==="face"?"scene":"face";Pic(f,0,0,W,H,big,{side:!up,name:big+" fills the frame"});
 const win=FaceWindow(f,0,0,W,H,L.corner,L.size,{which:L.win,rect:o.drag});return {frame:f,win}}

// ---- selection on the Layout preview (spec 5.4): the playhead's line bent round the window: 1 black, 2 white, 1 black, centred 2.5 outside the window's edge
function SelBand(p,q,o){o=o||{};const g=2.5;R(p,q.x-g,q.y-g,q.w+2*g,q.h+2*g,"#00000000",q.r+g,{name:"selection, black edges (4, centred)",stroke:"#000000",strokeWidth:4,strokeAlignment:"center"});R(p,q.x-g,q.y-g,q.w+2*g,q.h+2*g,"#00000000",q.r+g,{name:"selection, white (2, centred)",stroke:"#FFFFFF",strokeWidth:2,strokeAlignment:"center"})}
// a rounded rect's outline as dashes (dash 4, gap 3), as subpaths in the node's own box
function rrPoints(w,h,r){const pts=[];const arc=(cx,cy,a0)=>{for(let i=0;i<=8;i++){const a=(a0+i*90/8)*Math.PI/180;pts.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}};
 pts.push([r,0],[w-r,0]);arc(w-r,r,-90);pts.push([w,h-r]);arc(w-r,h-r,0);pts.push([r,h]);arc(r,h-r,90);pts.push([0,r]);arc(r,r,180);pts.push([r,0]);return pts}
function dashGeo(w,h,r,dash,gap,off){const pts=rrPoints(w,h,r);let geo="",d=-(off||0),on=true,lim=dash;let pen=null;
 const step=(x,y)=>{if(on){geo+=(pen?" L":" M")+x.toFixed(2)+" "+y.toFixed(2);pen=true}};
 for(let i=1;i<pts.length;i++){let [x0,y0]=pts[i-1];const [x1,y1]=pts[i];let seg=Math.hypot(x1-x0,y1-y0);
  if(i===1&&on){geo+="M"+x0.toFixed(2)+" "+y0.toFixed(2);pen=true}
  while(seg>0){const left=lim-d;if(left>=seg){d+=seg;if(on)step(x1,y1);seg=0}else{const t=left/seg;const xm=x0+(x1-x0)*t,ym=y0+(y1-y0)*t;if(on)step(xm,ym);on=!on;lim=on?dash:gap;d=0;if(on){geo+=" M"+xm.toFixed(2)+" "+ym.toFixed(2);pen=true}else pen=null;x0=xm;y0=ym;seg-=left}}}
 return geo.trim()}
function CornerOutline(p,q,solid,o){o=o||{};const pad=2,w=q.w,h=q.h;const geo=solid?null:dashGeo(w,h,q.r,4,3,0);
 if(solid){R(p,q.x,q.y,w,h,"#00000000",q.r,{name:"nearest corner, solid: black 60% (3)",stroke:"#00000099",strokeWidth:3,strokeAlignment:"center"});R(p,q.x,q.y,w,h,"#00000000",q.r,{name:"nearest corner, solid: white (1.5)",stroke:"#FFFFFF",strokeWidth:1.5,strokeAlignment:"center"});return}
 const g=Fr(p,{name:"corner outline, dashed (4 on, 3 off): white 1.5 over black 60% 3",x:q.x-pad,y:q.y-pad,width:w+2*pad,height:h+2*pad,layout:"none"});
 Insert(g,{type:"path",name:"dashes, black 60% (3)",x:pad,y:pad,width:w,height:h,geometry:geo,viewBox:[0,0,w,h],fill:"#00000000",stroke:"#00000099",strokeWidth:3,strokeLinecap:"butt"});
 Insert(g,{type:"path",name:"dashes, white (1.5)",x:pad,y:pad,width:w,height:h,geometry:geo,viewBox:[0,0,w,h],fill:"#00000000",stroke:"#FFFFFF",strokeWidth:1.5,strokeLinecap:"butt"})}
function Finger(p,cx,cy){E(p,cx-20,cy-20,40,40,"#5AC8FA33",{name:"annotation: the finger (not UI)",stroke:AN,strokeWidth:1.5,strokeAlignment:"inner"})}

// ================= CAMERA =================
function Notch(s,o){o=o||{};R(s,o.x!=null?o.x:103,-1,o.w||208,31,"#000000",[0,0,20,20],{name:"notch"})}
function StatusBar(s,o){o=o||{};const W=o.w||414;T(s,o.tx!=null?o.tx:37,14,"9:41",sf(600,17),"#FFFFFF",{name:"time"});Notch(s,o.notch||{});IcA(s,W-96,16,17,"signal","#FFFFFF");IcA(s,W-74,16,17,"wifi","#FFFFFF");IcA(s,W-52,14,24,"battery-full","#FFFFFF")}
// in dual the picture under the status bar is not darkened, so a shade keeps the system's white status text readable (spec 4.4; a departure from ux.md)
function StatusShade(s,o){o=o||{};const W=o.w||414,H=o.h||64;R(s,0,0,W,H,{type:"gradient",gradientType:"linear",rotation:180,colors:[{color:"#00000073",position:0},{color:"#00000073",position:(o.solid||30)/H},{color:"#00000000",position:1}]},null,{name:"status shade (dual only): black 45% to y "+(o.solid||30)+", fading to 0 at y "+H})}
function Home(s,o){o=o||{};const w=o.w||414,h=o.h||896,hw=o.hw||134;R(s,(w-hw)/2,h-14,hw,5,"#FFFFFF",3,{name:"home indicator"})}
function Disc(p,x,y,icon,o){o=o||{};const d=Fr(p,{name:o.name||("chrome button "+icon),x,y,width:44,height:44,cornerRadius:22,fill:o.face||DISC,layout:"none"});IcA(d,11,11,22,icon,o.fill||"#FFFFFF",{name:o.sym||icon});if(o.op!=null)Update(d,{opacity:o.op});return d}
const MIC="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z M19 10v2a7 7 0 0 1-14 0v-2 M12 19v3";
function MicGlyph(p,x,y,col,fillCap,name){return Insert(p,{type:"path",name:name||"mic",x,y,width:22,height:22,fill:fillCap?col:"#00000000",stroke:col,strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",geometry:MIC,viewBox:[0,0,24,24]})}
function MicDisc(p,x,y,level,o){o=o||{};const d=Fr(p,{name:"Microphone (live level; face camBg 60% in dual)",x,y,width:44,height:44,cornerRadius:22,fill:o.face||DISC,layout:"none"});MicGlyph(d,11,11,"#FFFFFF",false,"mic (white)");const fh=Math.round(22*level);if(fh>0){const m=Fr(d,{name:"level mask",x:11,y:11+22-fh,width:22,height:fh,clip:true,layout:"none"});MicGlyph(m,0,-(22-fh),GREEN,true,"mic.fill (green)")}return d}
function ClockPill(s,cx,y,t,o){o=o||{};const f=Fr(s,{name:"clock pill (red, as today)",y,layout:"horizontal",gap:6,alignItems:"center",padding:[6,12],cornerRadius:16,fill:RED});E(f,0,0,8,8,"#FFFFFF",{name:"dot"});Tx(f,t,sf(600,15),"#FFFFFF",{name:"time (tabular)"});const w=wOf(f);Update(f,{x:o.right!=null?o.right-w:cx-w/2});return f}
// the script box (ScriptBox): system font at the text size, line = size, 44 above, 14 below, 12 at the sides; the outline and handle while ready
function Box(s,o){const x=o.x,y=o.y,w=o.w,h=o.h,size=o.size||32,st=sf(400,size,1.0);
 const b=Fr(s,{name:o.name||("script box "+Math.round(w)+" x "+Math.round(h)),x,y,width:w,height:h,clip:true,layout:"none"});
 const lines=wrap(o.text||SCRIPT,st,w-24);const n=Math.min(lines.length,Math.ceil((h-44)/size)+1);
 for(let i=0;i<n;i++){const ly=44+i*size-(o.scroll||0);if(ly+size<=0||ly>=h)continue;T(b,12,ly,lines[i],st,"#FFFFFF",{name:"line "+(i+1)})}
 if(o.ready){R(s,x,y,w,h,"#00000000",12,{name:"box outline (white 40%, 1 pt, radius 12; as production, while ready)",stroke:"#FFFFFF66",strokeWidth:1,strokeAlignment:"inner"});
  const left=o.side==="left";const cx=left?x+w-14:x+14,cy=y+h-14;const c=Fr(s,{name:"resize handle (28 white; as production, while ready)",x:cx-14,y:cy-14,width:28,height:28,cornerRadius:14,fill:"#FFFFFF",layout:"none"});IcA(c,7,7,14,left?"move-diagonal-2":"move-diagonal","#000000",{name:"handle glyph"})}
 return b}
// Darkness in dual: only behind the box, soft edge. The box grown by 6 on every side, radius 18, black at the value, Gaussian sigma 5 (pen's blur radius is about 1.87 sigma: 9.4)
function DarkBehind(s,bx,dark){return R(s,bx.x-6,bx.y-6,bx.w+12,bx.h+12,"#000000"+hex2(dark),18,{name:"Darkness behind the script (dual): box + 6, radius 18, black "+Math.round(dark*100)+"%, Gaussian sigma 5",effect:{type:"blur",radius:9.4}})}
function Notice(s,bottom,lines,o){o=o||{};const f=Fr(s,{name:"notice ("+(o.dual?"dual: camBg 90%":"thinMaterial, as today")+"; one box, lines 4 apart, as production)",layout:"vertical",gap:4,padding:8,cornerRadius:12,fill:o.dual?DNOTE:"#2B2B2BB3"},o.dual?{}:{effect:[{type:"background_blur",radius:20}]});
 const ls=Array.isArray(lines)?lines:[lines];const st=sf(400,13,1.3);const mx=o.w||366;const tw=Math.min(mx,Math.ceil(Math.max(...ls.map(t=>mw(t,st))))+1);ls.forEach(t=>Tx(f,t,Object.assign({},st,{textAlign:"center"}),"#FFFFFF",{width:tw,textGrowth:"fixed-width",name:"notice line (system footnote 13)"}));
 const b=bOf(f);Update(f,{x:(o.cx||207)-b.width/2,y:o.top!=null?o.top:bottom-b.height});return f}
function Knob(s,cx,top,o){o=o||{};const k=Fr(s,{name:"Thumb scroll knob (72 x 104; face "+(o.face===DKNOB?"black 60% in dual":"black 45%")+")",x:cx-36,y:top+8,width:72,height:104,cornerRadius:36,fill:o.face||"#00000073",stroke:"#FFFFFFB3",strokeWidth:1.5,strokeAlignment:"inner",layout:"none"});
 if(o.half)Update(k,{opacity:0.5});IcA(k,27,12,18,"chevron-up","#FFFFFF");Insert(k,{type:"path",name:"arrowtriangle.right.fill",x:31,y:46,width:11,height:12,fill:"#FFFFFF",geometry:"M0 0 L11 6 L0 12 Z",viewBox:[0,0,11,12]});IcA(k,27,74,18,"chevron-down","#FFFFFF");return k}
const TOOLS={more:{label:"More",icon:"six-dots",sym:"circle.grid.3x2.fill"},size:{label:"Size",icon:"a-large-small",sym:"textformat.size"},speed:{label:"Speed",icon:"gauge",sym:"gauge.with.dots.needle.33percent"},dark:{label:"Darkness",icon:"contrast",sym:"circle.lefthalf.filled"},dual:{label:"Dual",icon:"picture-in-picture-2",sym:"rectangle.inset.bottomtrailing.filled"}};
function Band(s,y,o){o=o||{};return R(s,o.x||0,y,o.w||414,o.h||((o.H||896)-y),BAND,o.r||null,{name:"band (camBg 85%)"})}
function ProTag(p,x,y,o){o=o||{};const t=Fr(p,{name:"ProTag (accent, radius 4)",x,y,height:o.h||14,layout:"horizontal",alignItems:"center",padding:[0,4],cornerRadius:RMARK,fill:V.acc});Tx(t,"PRO",jk(800,o.size||9,1),V.ink,{name:"PRO"});return t}
function Tile(p,x,y,w,key,st){const t=TOOLS[key];const face=st==="open"||st==="pressed";
 const f=Fr(p,{name:"tile "+t.label+" ("+st+")",x,y,width:w,height:56,layout:"none",cornerRadius:RAD,fill:face?V.ctl:"#00000000"});
 const ix=Math.round((w-22)/2);const icol=(st==="open"||st==="on")?V.acc:st==="unavailable"?V.t3:"#FFFFFF";
 if(st==="switching")IcA(f,ix+1,9,20,"loader","#FFFFFF",{name:"spinner (system ProgressView) in the icon's place"});
 else if(t.icon==="six-dots"){const g=Fr(f,{name:t.sym+" (22)",x:ix,y:8,width:22,height:22,layout:"none"});for(let r=0;r<2;r++)for(let c=0;c<3;c++)E(g,1+c*7.5,5+r*7.5,5,5,icol,{name:"dot"})}
 else IcA(f,ix,8,22,t.icon,icol,{name:t.sym+" (22)"});
 T(f,0,35,t.label,Object.assign(jk(st==="open"?600:500,13,16/13),{textAlign:"center"}),st==="unavailable"?V.t3:"#FFFFFF",{name:"label",width:w,textGrowth:"fixed-width"});
 if(st==="on")E(f,ix+19,5,6,6,V.acc,{name:"on dot (6, accent, 1.5 camBg ring)",stroke:V.camBg,strokeWidth:1.5,strokeAlignment:"outer"});
 if(st==="pro")ProTag(f,ix+14,2);
 return f}
function Row(s,keys,states,o){o=o||{};const x=o.x==null?16:o.x,y=o.y==null?698:o.y,w=o.w||382;const r=Fr(s,{name:"tool row ("+keys.length+" tiles)",x,y,width:w,height:56,layout:"none"});const tw=w/keys.length;keys.forEach((k,i)=>Tile(r,i*tw,0,tw,k,(states||{})[k]||"default"));return r}
const FIVE=["size","speed","dark","dual","more"];
const RING="#434343";
function MainBtn(p,cx,cy,kind,o){o=o||{};const ready=kind==="record";
 const f=Fr(p,{name:{record:"Record",stop:"Stop",cancel:"Cancel"}[kind]+" (72)",x:cx-36,y:cy-36,width:72,height:72,layout:"none"});
 E(f,0,0,72,72,ready?V.camBg:"#1A1A1A99",{name:ready?"plate (camBg)":"plate (camBg 60%)",effect:SHADOW(4,"#0000004D")});
 E(f,0,0,72,72,"#00000000",{name:"ring (2, #434343)",stroke:RING,strokeWidth:2,strokeAlignment:"inner"});
 if(ready)E(f,5,5,62,62,V.rec,{name:"disc (62, rec)"});
 if(kind==="stop")R(f,22,22,28,28,V.rec,6,{name:"stop square"});
 if(kind==="cancel")IcA(f,23,23,26,"x","#FFFFFF",{name:"xmark"});
 if(o.op!=null)Update(f,{opacity:o.op});return f}
// the switch's words over the frozen picture (spec 4.6): camBg 90% capsule, Jakarta Medium 15 white, 10 / 16 padding
function SwitchCapsule(p,cx,cy,text){const f=Fr(p,{name:"switch capsule (camBg 90%, 40 tall, padding 10 / 16)",layout:"horizontal",alignItems:"center",padding:[10,16],cornerRadius:20,fill:DNOTE});Tx(f,text,jk(500,15,20/15),"#FFFFFF",{name:"words (subheadlineMedium)"});const b=bOf(f);Update(f,{x:cx-b.width/2,y:cy-b.height/2});return f}

// Phones (upright): top row y, safe bottom, script region top, slot (knob touch) top, band, row, record
const PH={
 xr:{W:414,H:896,close:64,region:132,knobTop:566,band:690,row:698,rec:766,notch:{x:103,w:208},tx:37,home:true},
 i13:{W:390,H:844,close:63,region:131,knobTop:514,band:638,row:646,rec:714,notch:{x:114,w:162},tx:42,home:true},
 se:{W:375,H:667,close:36,region:104,knobTop:363,band:487,row:495,rec:563,home:false}};
// One camera upright, Dual on (ux.md 7.1 to 7.4). o: phone, lensLeft, stage ("ready" | "switching" | "recording"), notice, dark
function DualCam(name,x,y,o){o=o||{};const ph=PH[o.phone||"xr"],W=ph.W,H=ph.H;const s=Screen(name,x,y,{w:W,h:H});
 const FH=W*16/9;const left=!!o.lensLeft;const dark=o.dark==null?0.6:o.dark;const sw=o.stage==="switching",rec=o.stage==="recording";
 // the box: standard width two thirds of the region's shorter side, at the lens side
 const bw=Math.round((W-32)*2/3),bh=44+3*32+14;const bx=left?16:W-16-bw;const box={x:bx,y:ph.region,w:bw,h:bh};
 if(sw){// the frozen last frame of one camera (the face, full screen), blurred, under the switch's black 40% veil
  const fz=Fr(s,{name:"frozen last frame (one camera), blurred 20",x:0,y:0,width:W,height:H,clip:true,layout:"none"});const pic=Pic(fz,-20,-20,W+40,H+40,"face",{name:"the face, full screen, frozen"});Update(pic,{effect:{type:"blur",radius:20}});
  R(s,0,0,W,H,"#00000066",null,{name:"the switch's veil (black 40%)"});
 }else{
  const fr=Fr(s,{name:"the video's whole 9:16 frame ("+W+" x "+FH.toFixed(1)+" from y 0); black below",x:0,y:0,width:W,height:FH,clip:true,layout:"none"});
  Pic(fr,0,0,W,FH,"scene",{name:"the scene (back camera), as filmed"});
  FaceWindow(fr,0,0,W,FH,left?"tr":"tl","small");
  DarkBehind(s,box,dark);
 }
 if(ph.home||o.phone!=="se")StatusShade(s,{w:W});else StatusShade(s,{w:W,h:36,solid:18});
 if(o.phone==="se")SEStatus(s);else StatusBar(s,{w:W,notch:ph.notch,tx:ph.tx});
 if(rec)ClockPill(s,W/2,ph.close+7,o.clock||"0:12");
 Disc(s,16,ph.close,"x",{name:"Close (44; camBg 60% in dual)",face:sw?DISC:DDISC});
 if(!rec)MicDisc(s,W-60,ph.close,0.55,{face:sw?DISC:DDISC});
 Box(s,Object.assign({},box,{ready:!rec,side:left?"left":"right",scroll:rec?64:0,name:"script box "+bw+" x "+bh+" (standard)"}));
 if(o.notice&&!rec&&!sw)Notice(s,ph.knobTop-16,o.notice,{dual:true,cx:W/2,w:W-48});
 if(sw)SwitchCapsule(s,W/2,H/2,o.words||"Starting two cameras…");
 if(!rec)Band(s,ph.band,{w:W,H});
 Knob(s,W/2,ph.knobTop,{half:rec,face:sw?"#00000073":DKNOB});
 if(!rec)Row(s,FIVE,sw?{dual:"switching",more:"unavailable"}:{dual:"on"},{x:16,y:ph.row,w:W-32});
 if(sw)Disc(s,W/2-36-32-44,ph.rec+14,"refresh-cw",{name:"Flip camera, fading out (drawn at 40%)",op:0.4});
 MainBtn(s,W/2,ph.rec+36,rec?"stop":"record",{op:sw?0.45:null});
 if(ph.home)Home(s,{w:W,h:H});return s}
function SEStatus(s){T(s,0,3,"9:41 AM",Object.assign(sf(600,12,1.2),{textAlign:"center"}),"#FFFFFF",{name:"time",width:375,textGrowth:"fixed-width"});IcA(s,8,3,14,"signal","#FFFFFF");IcA(s,345,1,22,"battery-full","#FFFFFF")}

// Sideways, lens on the left (ux.md 7.6, 7.7): frame 736 x 414 from x 0, black from 736
const LW=896,LH=414,LTOP=8,LBOT=385;
function DualLand(name,x,y,o){o=o||{};const s=Screen(name,x,y,{w:LW,h:LH});const rec=o.stage==="recording";const dark=o.dark==null?0.6:o.dark;
 const FW=736;const fr=Fr(s,{name:"the video's whole 16:9 frame (736 x 414 from the lens edge); black beyond",x:0,y:0,width:FW,height:LH,clip:true,layout:"none"});
 Pic(fr,0,0,FW,LH,"scene",{side:true,name:"the scene (back camera), as filmed"});FaceWindow(fr,0,0,FW,LH,"bl","small");
 R(s,-1,103,31,208,"#000000",[0,20,20,0],{name:"notch (front camera side)"});
 const box={x:56,y:LTOP,w:205,h:154};DarkBehind(s,box,dark);
 Box(s,Object.assign({},box,{ready:!rec,side:"left",scroll:rec?64:0,name:"script box 205 x 154 (standard)"}));
 if(!rec)MicDisc(s,616,LTOP,0.4,{face:DDISC});
 if(rec)ClockPill(s,0,LTOP+6,o.clock||"0:12",{right:660});
 if(o.notice&&!rec){Notice(s,0,o.notice,{dual:true,cx:520,w:232,top:60})}
 if(!rec){const n=5,h=n*56+(n-1)*4+16,ty=Math.round((LTOP+LBOT)/2-h/2);R(s,668,ty,76,h,BAND,RAD,{name:"band, tool column (camBg 85%, radius 8)"});const c=Fr(s,{name:"tool column (5 tiles, 4 apart)",x:668,y:ty+8,width:76,height:h-16,layout:"none"});FIVE.forEach((k,i)=>Tile(c,0,i*60,76,k,k==="dual"?"on":"default"))}
 Disc(s,774,LTOP,"x",{name:"Close (44; camBg 60% in dual)",face:DDISC});
 MainBtn(s,796,196.5,rec?"stop":"record");
 Home(s,{w:LW,h:LH,hw:210});return s}

// ================= EDIT PAGE =================
function EStatus(s){StatusBar(s,{})}
function ETop(s,title,o){o=o||{};if(!o.pane){IcA(s,10,55,22,"chevron-left","#FFFFFF",{name:"back chevron"});T(s,34,57,"Back",jk(500,15,1.2),"#FFFFFF",{name:"Back"})}
 TW(s,107,56,200,title,Object.assign(br(600,16,1.25),{textAlign:"center"}),"#FFFFFF",{name:"title (Bricolage SemiBold 16)"});
 if(!o.pane){const e=Fr(s,{name:"Export pill (white, 80 x 30, radius 8)",x:318,y:51,width:80,height:30,cornerRadius:RAD,fill:"#FFFFFF",layout:"horizontal",gap:5,justifyContent:"center",alignItems:"center"});Ic(e,14,"download","#1A1A1A");Tx(e,"Export",jk(700,13,1.2),"#1A1A1A",{name:"Export"})}}
function PlayRow(s,y,t,total){const r=Fr(s,{name:"playback row (36)",x:0,y,width:414,height:36,layout:"none"});const tt=Fr(r,{name:"time",x:16,y:10,layout:"horizontal"});Tx(tt,t,jk(600,12,16/12),"#FFFFFF",{name:"now"});Tx(tt," / "+total,jk(600,12,16/12),V.t2,{name:"total"});IcA(r,197,8,20,"play","#FFFFFF",{name:"play (20)"});IcA(r,380,9,18,"maximize-2","#FFFFFF",{name:"full screen (18)"})}
// the filmstrip: 32 x 56 tiles of the large picture's frames; the playhead fixed at x 207. o.split: x where the face takes over (a camera stopped early)
function Track(s,y,o){o=o||{};const t=Fr(s,{name:"track (filmstrip only, 64)",x:0,y,width:414,height:64,layout:"none",clip:true});const x0=207-(o.secs||8)*32;
 for(let i=0;;i++){const tx=x0+i*32;if(tx>414)break;if(tx+32<0)continue;const faceTile=o.which==="face"||(o.cut!=null&&tx>=o.cut);
  const a=0.43+0.05*Math.sin(i*0.35);Pic(t,tx,4,32,56,faceTile?"face":"scene",{t:faceTile?null:(o.side?cropX(0.25+0.1*Math.sin(i*0.3),0.36):cropX(a,0.36)),name:"filmstrip tile"})}
 if(x0>0)R(t,0,4,x0,56,"#000000",null,{name:"before the clip"});
 R(t,205,0,4,64,"#000000",null,{name:"playhead edge"});R(t,206,0,2,64,"#FFFFFF",null,{name:"playhead (2, white)"});return t}
function Summary(s,y,l1,o){o=o||{};T(s,16,y+6,l1,jk(600,12,16/12),V.t2,{name:"summary (captionStrong 12, camText2)"});IcA(s,378,y+4,20,"star",V.t2,{name:"Favorite (20, 44 touch)"});
 let yy=y+24;if(o.warn){IcA(s,16,yy+1,13,"triangle-alert",V.acc,{name:"exclamationmark.triangle.fill (13, accent)"});TW(s,34,yy,330,o.warn,jk(500,12,16/12),V.t2,{name:"the stopped-camera line (captionMedium 12, camText2)"});yy+=38}
 T(s,16,yy,"Stored only on this iPhone. Saving to Photos keeps a copy.",jk(500,12,16/12),V.t2,{name:"stored line (captionMedium 12)"})}
const ETOOLS=[["Trim","scissors"],["Captions","captions"],["Cover","image"],["Layout","picture-in-picture-2"],["Frame","crop"],["B-Roll","images"]];
function Strip(s,o){o=o||{};R(s,0,780,414,116,V.camBg,null,{name:"strip panel (camBg)"});const tools=o.tools||ETOOLS;
 tools.forEach((t,i)=>{const x=15+i*64;const ap=(o.applied||[]).includes(t[0]),pro=(o.pro||[]).includes(t[0]);const f=Fr(s,{name:"strip tile "+t[0]+(ap?" (applied)":"")+(pro?" (PRO)":""),x,y:792,width:64,height:56,layout:"none",cornerRadius:RAD});
  IcA(f,21,8,22,t[1],ap?V.acc:V.t2,{name:t[0]+" icon (22)"});TW(f,0,35,64,t[0],Object.assign(jk(500,13,16/13),{textAlign:"center"}),V.t2,{name:"label (Medium 13, camText2)"});
  if(ap)E(f,43,6,6,6,V.acc,{name:"applied dot",stroke:V.camBg,strokeWidth:1.5,strokeAlignment:"outer"});if(pro)ProTag(f,33,2)});
 Home(s)}
function PaneBg(s,y){R(s,0,y,414,896-y,V.camBg,null,{name:"pane (camBg)"})}
function PaneBar(s,name,o){o=o||{};R(s,0,814,414,1,V.cl,null,{name:"hairline (camLine)"});IcA(s,25,828,20,"x",V.t2,{name:"Cancel (xmark 20, camText2)"});
 const c=Fr(s,{name:"pane name",y:826,layout:"horizontal",gap:6,alignItems:"center"});Tx(c,name,jk(600,15,1.3),"#FFFFFF",{name:"name (SemiBold 15)"});if(o.pro)ProTag(c,0,0,{h:16,size:9});Update(c,{x:207-wOf(c)/2});
 if(!o.pro)IcA(s,367,827,22,"check",V.acc,{name:"Apply (checkmark 22, accent)"});Home(s)}
// the Layout tile (Frame's shape tile as built: min 72 x 72, sharing the row; camControl face, radius 8, chosen: 2 pt accent ring inside, glyph accent)
const LTILES={up:[["Window","your face","wf"],["Window","the scene","ws"],["Split","face below","sb"],["Split","face above","sa"]],side:[["Window","your face","wf"],["Window","the scene","ws"],["Split","face right","sr"],["Split","face left","sl"]]};
function MiniFrame(p,x,y,kind,col,sideways,k){k=k||1;const w=(sideways?24:14)*k,h=(sideways?14:24)*k;const g=Fr(p,{name:"mini-frame "+kind+" ("+(sideways?"24 x 14":"14 x 24")+(k>1?", at "+k+"x":"")+"; filled = your face, empty = the scene)",x,y,width:w,height:h,layout:"none",clip:true,cornerRadius:2*k});
 const solid=(x0,y0,ww,hh,nm)=>R(g,x0,y0,ww,hh,col,0,{name:nm});
 if(kind==="sb")solid(0,h/2,w,h/2,"face half");else if(kind==="sa")solid(0,0,w,h/2,"face half");else if(kind==="sr")solid(w/2,0,w/2,h,"face half");else if(kind==="sl")solid(0,0,w/2,h,"face half");
 else{const ww=(sideways?8:6)*k,hh=(sideways?6:8)*k;const wx=3*k,wy=sideways?h-3*k-hh:4*k;
  if(kind==="wf")R(g,wx,wy,ww,hh,col,1*k,{name:"window (your face, filled)"});
  else{solid(0,0,w,h,"your face fills the frame");R(g,wx-k,wy-k,ww+2*k,hh+2*k,"#434343",1.5*k,{name:"gap round the window"});R(g,wx,wy,ww,hh,"#434343",1*k,{name:"window (the scene, hollow)",stroke:col,strokeWidth:1*k,strokeAlignment:"inner"})}}
 R(g,0,0,w,h,"#00000000",2*k,{name:"outline (1.5)",stroke:col,strokeWidth:1.5*k,strokeAlignment:"inner"});return g}
function LayoutTile(p,x,y,w,t,chosen,sideways,o){o=o||{};const f=Fr(p,{name:"layout tile "+t[0]+" / "+t[1]+(chosen?" (chosen)":""),x,y,width:w,height:72,cornerRadius:RAD,fill:V.ctl,layout:"none"},chosen?{stroke:V.acc,strokeWidth:2,strokeAlignment:"inner"}:{});
 if(chosen)Update(f,{stroke:V.acc,strokeWidth:2,strokeAlignment:"inner"});
 const col=chosen?V.acc:"#FFFFFF";MiniFrame(f,sideways?(w-24)/2:(w-14)/2,sideways?11:6,t[2],col,sideways);
 TW(f,0,34,w,t[0],Object.assign(jk(600,13,16/13),{textAlign:"center"}),"#FFFFFF",{name:"label (footnoteStrong 13)"});TW(f,0,51,w,t[1],Object.assign(jk(700,12,15/12),{textAlign:"center"}),V.t2,{name:"sub-label (caption 12, camText2)"});return f}
function LayoutTiles(p,x,y,chosen,sideways,o){o=o||{};const w=o.w||382,tw=(w-24)/4;(sideways?LTILES.side:LTILES.up).forEach((t,i)=>LayoutTile(p,x+i*(tw+8),y,tw,t,t[2]===chosen,sideways))}
function Segmented(p,x,y,w,labels,ch){const f=Fr(p,{name:"segmented (PaneSegmented: 30 drawn, 44 touch)",x,y,width:w,height:30,cornerRadius:RAD,fill:V.ctl,layout:"none"});const sw=(w-4)/labels.length;
 labels.forEach((l,i)=>{if(i===ch)R(f,2+i*sw,2,sw,26,"#FFFFFF",RMARK,{name:"chosen face (white, radius 4)",effect:SHADOW(3,"#0000003D",1)});TW(f,2+i*sw,7,sw,l,Object.assign(jk(i===ch?700:600,13,16/13),{textAlign:"center"}),i===ch?"#1A1A1A":V.t2,{name:l})});return f}

// ================= TAKES PAGE (from design/select-delete/scripts, source read only) =================
function Thumb(p,o){o=o||{};const t=Fr(p,{name:"TakeThumbnail (64, aspect-fill, radius 6)",width:64,height:64,cornerRadius:RPIC,layout:"none",clip:true,fill:"#000000"});
 if(o.dual){// a 9:16 dual take aspect-filled into the square: its middle shows, the top window partly
  const fw=64,fh=64*16/9;OutFrame(t,0,-(fh-64)/2,fw,fh,{kind:"window",win:"face",corner:"tl",size:"small"})}
 else Pic(t,0,0,64,64,"face",{t:o.t,name:"first frame"});
 if(o.badge){const bd=Fr(t,{name:o.badge+" badge (glyph 12 semibold, black 60%, radius 4, 4 in)",x:4,y:42,width:18,height:18,cornerRadius:RMARK,fill:"#00000099",layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(bd,12,o.badge==="dual"?"picture-in-picture-2":"columns-3","#FFFFFF")}return t}
function TakeCard(p,name,detail,o){o=o||{};const c=Fr(p,{name:"Take card "+name,width:"fill_container",fill:V.camBg,cornerRadius:RAD,layout:"horizontal",padding:[8,2,8,8],gap:4,alignItems:"center"});
 const tc=Fr(c,{name:"picture and words",width:"fill_container",layout:"horizontal",gap:12,alignItems:"center"});Thumb(tc,o);const col=Fr(tc,{name:"words",width:"fill_container",layout:"vertical",gap:2});
 const tr=Fr(col,{name:"title row",layout:"horizontal",gap:4,alignItems:"center"});Tx(tr,name,jk(500,14,1.3),"#FFFFFF",{name:"title"});if(o.fav)Insert(tr,{type:"path",name:"star.fill",width:12,height:12,fill:V.acc,geometry:"M12 1.6 L15.1 8.0 L22.2 8.9 L17 13.8 L18.3 20.8 L12 17.4 L5.7 20.8 L7 13.8 L1.8 8.9 L8.9 8.0 Z",viewBox:[1.5,1.2,21,20]});
 TxW(col,detail,jk(500,12,1.3),V.t2,{name:"summary"});const m=Fr(c,{name:"More (44)",width:44,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(m,20,"ellipsis",V.t2);return c}
