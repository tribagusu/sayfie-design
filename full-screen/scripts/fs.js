// Full screen (design/full-screen/ux.md): one geometry rule for every phone and orientation, then the parts. k scales a drawing (the board's 3x details).
// Geo: the output frame fitted to the screen minus the notch's inset (the top in portrait, both sides in landscape), centred on the screen; the band 88 on the safe area's bottom, 16 in from its sides; Close at the safe area's top left, 16 in.
function Geo(W,H,safe,ratio){const land=W>H,aw=W-(land?safe.l+safe.r:0),ah=H-(land?0:safe.t),s=Math.min(aw/ratio[0],ah/ratio[1]);
 const fw=ratio[0]*s,fh=ratio[1]*s;let fx=(W-fw)/2,fy=(H-fh)/2;if(!land&&fy<safe.t)fy=safe.t;
 const bb=H-Math.max(safe.b,8),bt=bb-88;return {W,H,land,safe,fx,fy,fw,fh,bt,bb,bl:safe.l+16,br:W-safe.r-16,cx:safe.l+16,cy:Math.max(safe.t,8)}}
const XR_P={l:0,r:0,t:48,b:34},XR_L={l:48,r:48,t:0,b:21};
const R916=[9,16],R169=[16,9];

// ---- glyphs (SF Symbols in code; drawn as their filled shapes): size is the symbol's point size, centred on (cx, cy)
function PlayG(p,cx,cy,size,col,k){k=k||1;const w=0.72*size,h=0.84*size,u=w/18*k,H=h/(w/18),q=(x,y)=>f2(x*u)+" "+f2(y*u);
 const g="M"+q(2.6,0.5)+" C"+q(1.3,-0.2)+" "+q(0,0.6)+" "+q(0,2)+" L"+q(0,H-2)+" C"+q(0,H-0.6)+" "+q(1.3,H+0.2)+" "+q(2.6,H-0.5)+" L"+q(17.1,H/2+0.9)+" C"+q(18,H/2+0.35)+" "+q(18,H/2-0.35)+" "+q(17.1,H/2-0.9)+" Z";
 return Path(p,(cx-w*0.46)*k,(cy-h/2)*k,w*k,h*k,g,{name:"play.fill "+size,fill:col})}
function PauseG(p,cx,cy,size,col,k){k=k||1;const bw=0.235*size,gap=0.2*size,h=0.82*size,w=2*bw+gap;
 const f=Fr(p,{name:"pause.fill "+size,x:(cx-w/2)*k,y:(cy-h/2)*k,width:w*k,height:h*k,layout:"none"});
 Rc(f,0,0,bw*k,h*k,col,0.3*bw*k,{name:"bar"});Rc(f,(bw+gap)*k,0,bw*k,h*k,col,0.3*bw*k,{name:"bar"});return f}
function AgainG(p,cx,cy,size,col,k){k=k||1;const s=0.96*size;return Ic(p,(cx-s/2)*k,(cy-s/2)*k,s*k,"rotate-ccw",col,{name:"arrow.counterclockwise "+size})}
function XG(p,cx,cy,size,col,k){k=k||1;const a=0.37*size,sw=0.15*size;const box=2*a+sw;
 return Path(p,(cx-box/2)*k,(cy-box/2)*k,box*k,box*k,"M"+sw/2*k+" "+sw/2*k+" L"+(box-sw/2)*k+" "+(box-sw/2)*k+" M"+(box-sw/2)*k+" "+sw/2*k+" L"+sw/2*k+" "+(box-sw/2)*k,{name:"xmark "+size,stroke:col,strokeWidth:sw*k,strokeLinecap:"round"})}
function Glyph(kind,p,cx,cy,size,col,k){return ({play:PlayG,pause:PauseG,again:AgainG})[kind](p,cx,cy,size,col,k)}

// ---- the picture: the output frame (black), the take at Fit (or filling a frame of its own shape), the b-roll on at that time, the caption
function Picture(s,r,o,k){k=k||1;const f=Fr(s,{name:"output frame "+(o.label||""),x:r.x*k,y:r.y*k,width:r.w*k,height:r.h*k,fill:V.blk,clip:true,layout:"none"});
 if(o.take){const th=Math.min(r.h,r.w*16/9),tw=th*9/16;Pic(f,(r.w-tw)/2*k,(r.h-th)/2*k,tw*k,th*k,IMG.face,{name:"the take (portrait, Fit)"})}
 if(o.broll)Pic(f,0,0,r.w*k,r.h*k,o.broll,{name:"B-roll 1, Full: the coffee photo, aspect fill"});
 let g=null;if(o.caption)g=Caption(f,o.video,o.caption,r.w,k);return {f,g}}
// the frame's outline: 1 pt camText3 just outside the frame's edge (with the controls, frames that are not Original)
function Outline(s,r,k){k=k||1;return Rc(s,(r.x-1)*k,(r.y-1)*k,(r.w+2)*k,(r.h+2)*k,"#00000000",0,{name:"frame outline (1 pt camText3, outside the edge)",stroke:V.t3,strokeWidth:1*k,strokeAlignment:"inner"})}
// the scrim behind the band: black 55% from the band's top to the screen's bottom, fading in over 24 pt above it
function Scrim(s,G,k){k=k||1;const top=G.bt-24,h=G.H-top;return Rc(s,0,top*k,G.W*k,h*k,{type:"gradient",gradientType:"linear",rotation:180,colors:[{color:"#00000000",position:0},{color:V.scrim,position:f2(24/h)},{color:V.scrim,position:1}]},null,{name:"scrim (black 55%; fades in over the 24 pt above the band)"})}
function Close(s,x,y,k,o){k=k||1;o=o||{};const t=Fr(s,{name:"Close (44 target)",x:x*k,y:y*k,width:44*k,height:44*k,layout:"none"});
 Insert(t,{type:"ellipse",name:"disc (32, scrim)",x:6*k,y:6*k,width:32*k,height:32*k,fill:o.disc||V.scrim});XG(t,22,22,15,V.t1,k);return t}
// the scrubber row: 44 tall, the rail 2 (4 held) across x1 to x2, the knob's centre 9 in from each end (UISlider's travel)
function Scrub(s,x1,x2,y,frac,state,k){k=k||1;const held=state==="held",off=state==="disabled",rh=held?4:2,kn=held?24:18,kx=x1+9+frac*(x2-x1-18);
 const r=Fr(s,{name:"scrubber row (44 tall; the target is x1 to x2, the whole row inside the gutters)"+(state&&state!=="idle"?", "+state:""),x:0,y:y*k,width:(x2+16)*k,height:44*k,layout:"none"});
 Rc(r,x1*k,(22-rh/2)*k,(x2-x1)*k,rh*k,off?V.cl:V.rail,rh/2*k,{name:"rail, unplayed ("+(off?"camLine":"scrubRail, white 30%")+")"});
 if(frac>0)Rc(r,x1*k,(22-rh/2)*k,(kx-x1)*k,rh*k,off?V.t3:V.t1,rh/2*k,{name:"rail, played ("+(off?"camText3":"camText")+")"});
 const e={type:"ellipse",name:"knob "+kn+(off?" (camText3, no shadow)":" (white, shadow)"),x:(kx-kn/2)*k,y:(22-kn/2)*k,width:kn*k,height:kn*k,fill:off?V.t3:"#FFFFFF"};
 if(!off)e.effect={type:"shadow",shadowType:"outer",color:"#00000033",offset:{x:0,y:2*k},blur:8*k};Insert(r,e);return kx}
// the playback row: the time at the left (SemiBold 13 + Medium 13, both camText), play / pause / play again 26 centred
function FSRow(s,x1,x2,y,time,glyph,off,k){k=k||1;const t=Fr(s,{name:"time (VoiceOver: hidden, the scrubber says it)",x:x1*k,y:y*k,height:44*k,alignItems:"center"});
 Tx(t,time,jk(600,13*k),V.t1,{name:"position"});Tx(t," / "+W.total,jk(500,13*k),V.t1,{name:"kept length"});
 const b=Fr(s,{name:(glyph==="again"?W.again:glyph==="pause"?W.pause:W.play)+" (44 target)"+(off?", disabled":""),x:((x1+x2)/2-22)*k,y:y*k,width:44*k,height:44*k,layout:"none"});
 Glyph(glyph,b,22,22,26,off?V.t3:V.t1,k);return t}
function HomeBar(s,G,k){k=k||1;const w=G.land?210:134;return Rc(s,(G.W-w)/2*k,(G.H-(G.land?13:14))*k,w*k,5*k,"#FFFFFF",3*k,{name:"home indicator (shown with the controls)"})}
// UIActivityIndicatorView .large, white: 8 spokes
function Spinner(s,cx,cy,k){k=k||1;const f=Fr(s,{name:"spinner (ProgressView .large, white; after 0.5 s)",x:(cx-18.5)*k,y:(cy-18.5)*k,width:37*k,height:37*k,layout:"none"});
 const op=[1,0.86,0.72,0.6,0.5,0.4,0.32,0.25];for(let i=0;i<8;i++){const a=(-90-i*45)*Math.PI/180,c=Math.cos(a),n=Math.sin(a);
  Path(f,0,0,37*k,37*k,"M"+f2((18.5+8.5*c)*k)+" "+f2((18.5+8.5*n)*k)+" L"+f2((18.5+16*c)*k)+" "+f2((18.5+16*n)*k),{name:"spoke "+(i+1),stroke:"#FFFFFF",strokeWidth:3.4*k,strokeLinecap:"round",opacity:op[i]})}return f}

// ---- a whole full screen. o: {name, x, y, G, frame label, take, broll, caption, video, controls, t, frac, glyph, scrub, outline, loading, error, home}
function FullScreen(parent,o){const G=o.G,k=o.k||1;Get((n,c)=>{c.skipChildren();if(n.name===o.name)Delete(n.id)});
 const s=Insert(parent||document,{type:"frame",name:o.name,x:o.x,y:o.y,width:G.W*k,height:G.H*k,fill:V.blk,layout:"none",clip:true,placeholder:true});
 const r={x:G.fx,y:G.fy,w:G.fw,h:G.fh};const P=Picture(s,r,o,k);
 if(o.loading)Spinner(s,G.fx+G.fw/2,G.fy+G.fh/2,k);
 if(o.error){const m=Fr(s,{name:"couldn't play (centred in the frame)",x:(G.fx+G.fw/2-150)*k,y:0,width:300*k,justifyContent:"center"});TxW(m,W.err,jk(500,15*k,1.4),V.t2,{name:"message",textAlign:"center"});Update(m,{y:(G.fy+G.fh/2)*k-hOf(m)/2})}
 if(o.controls){if(o.outline)Outline(s,r,k);
  if(!o.error){Scrim(s,G,k);Scrub(s,G.bl,G.br,G.bt,o.frac,o.scrub||"idle",k);FSRow(s,G.bl,G.br,G.bt+44,o.t,o.glyph,o.scrub==="disabled",k)}
  Close(s,G.cx,G.cy,k)}
 if(o.home)HomeBar(s,G,k);
 Done(s);Probs(s);return {s,G,P}}
