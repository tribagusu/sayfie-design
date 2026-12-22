// 00 Board: the face window's one drawing, the four corners, the layout tiles, the darkened area, the switch capsule, dual's chrome faces, the preview marks, the badge and the strip, the contrast pairs
const BW=1760,BH=3500;
const B=Screen("00 Board, dual camera's parts",0,-3600,{w:BW,h:BH,fill:"#0E0E0E"});
const H1=(x,y,t)=>T(B,x,y,t,br(700,28,1.2),"#FFFFFF",{name:"board title"});
const H2=(x,y,t)=>T(B,x,y,t,jk(700,17,1.3),"#FFFFFF",{name:"section title"});
const Cap=(x,y,t,w,fill,p)=>TW(p||B,x,y,w||400,t,jk(500,12,16/12),fill||V.t2,{name:"board caption"});
const Wall=(x,y,w,h,p)=>R(p||B,x,y,w,h,"#FFFFFF",null,{name:"white wall (the worst case)"});
const Ann=(x,y,w,h,p)=>R(p||B,x,y,w,h,"#00000000",null,{name:"annotation (not UI)",stroke:AN,strokeWidth:1,strokeAlignment:"inner"});
const HL=(x,y,w,p)=>R(p||B,x,y,w,1,AN,null,{name:"measure"});const VL=(x,y,h,p)=>R(p||B,x,y,1,h,AN,null,{name:"measure"});
H1(40,32,"Dual camera: parts and rules");
Cap(40,72,"Cyan is measurement, not UI. The pictures are stand-ins (the Edit page's speaker, the B-roll slice's coffee shop). Every window on this board is drawn by one function from the table in section 1, the same one the screens use.",1100);

// ---- 1. the rule
H2(40,120,"1. One rule for the face window, in shares of the output frame (W x H, S = the shorter side)");
const rows=[["Part","Upright take","Sideways take"],["Shape","3:4","4:3"],["Shorter side, share of S","Small 0.25 (the camera's), Medium 1/3, Large 0.40","the same"],["Side inset, share of W","0.04","0.075"],["Top corners: top edge, share of H","0.18","0.18"],["Bottom corners: bottom edge, share of H","0.76 (24% up)","0.76"],["Corner radius, share of S","0.03","0.03"],["Edge, inside the window, share of S","0.005, white 100%","the same"],["Line, outside the window, share of S","0.0025, black 45%","the same"],["The camera's corner","top, away from the script box","bottom, on the box's side"]];
rows.forEach((r,i)=>{const y=160+i*28;if(i===0)R(B,40,y-4,820,26,"#1F1F1F",4,{name:"header row"});T(B,52,y,r[0],jk(i?500:700,13,1.3),"#FFFFFF");T(B,320,y,r[1],jk(i?600:700,13,1.3),i?V.acc:"#FFFFFF");T(B,690,y,r[2],jk(i?600:700,13,1.3),i?V.acc:"#FFFFFF");if(i)R(B,40,y+22,820,1,"#FFFFFF14",null,{name:"rule"})});
const ex=[["1080 x 1920 export, Small top left","270 x 360 at 43.2, 345.6; radius 32.4; edge 5.4; line 2.7 (px)"],["1080 x 1920, Medium bottom right","360 x 480 at 676.8, 979.2"],["1920 x 1080 export, Small bottom left","360 x 270 at 144, 550.8"],["XR camera upright (414 x 736)","103.5 x 138 at 16.56, 132.48; radius 12.42; edge 2.07; line 1.04 (pt)"],["XR camera sideways (736 x 414)","138 x 103.5 at 55.2, 211.1"],["Edit page preview (294.75 x 524)","73.7 x 98.3 at 11.8, 94.3 in the picture; radius 8.84; edge 1.47"],["Layout pane preview (168.75 x 300)","42.2 x 56.3 (Small), 56.25 x 75 (Medium); radius 5.06; edge 0.84"]];
T(B,40,456,"Worked examples (the same function, no other numbers):",jk(700,13,1.3),"#FFFFFF");
ex.forEach((e,i)=>{T(B,52,480+i*22,e[0],jk(500,12,1.3),V.t2);T(B,330,480+i*22,e[1],jk(600,12,1.3),"#FFFFFF")});
// diagrams at 0.2 of the export
const dU={x:880,y:160,w:216,h:384};const fu=OutFrame(B,dU.x,dU.y,dU.w,dU.h,{kind:"window",win:"face",corner:"tl",size:"small"});
["tr","bl","br"].forEach(c=>{const q=WinRect(dU.w,dU.h,c,"small");R(B,dU.x+q.x,dU.y+q.y,q.w,q.h,"#00000000",q.r,{name:"corner "+c+" (outline)",stroke:AN,strokeWidth:1,strokeAlignment:"inner"})});
{const q=WinRect(dU.w,dU.h,"tl","small");HL(dU.x,dU.y+dU.h*0.5,q.x);Cap(dU.x-2,dU.y+dU.h*0.5+4,"4% W",40,AN);VL(dU.x+q.x+q.w/2,dU.y,q.y);Cap(dU.x+q.x+q.w/2+4,dU.y+20,"18% H",50,AN);const qb=WinRect(dU.w,dU.h,"bl","small");VL(dU.x+qb.x+qb.w/2,dU.y+qb.y+qb.h,dU.h*0.24);Cap(dU.x+qb.x+qb.w/2+4,dU.y+dU.h-30,"24% H",50,AN)}
Cap(dU.x,dU.y+dU.h+8,"Upright 1080 x 1920 at 0.2: Small at the camera's top left, the other three corners outlined",216,AN);
const dS={x:1140,y:160,w:384,h:216};OutFrame(B,dS.x,dS.y,dS.w,dS.h,{kind:"window",win:"face",corner:"bl",size:"small"});
["tl","tr","br"].forEach(c=>{const q=WinRect(dS.w,dS.h,c,"small");R(B,dS.x+q.x,dS.y+q.y,q.w,q.h,"#00000000",q.r,{name:"corner "+c,stroke:AN,strokeWidth:1,strokeAlignment:"inner"})});
{const q=WinRect(dS.w,dS.h,"bl","small");HL(dS.x,dS.y+dS.h*0.5,q.x);Cap(dS.x+2,dS.y+dS.h*0.5-18,"7.5% W",60,AN)}
Cap(dS.x,dS.y+dS.h+8,"Sideways 1920 x 1080 at 0.2: Small at the camera's bottom left (lens on the left)",384,AN);
Cap(1140,420,"Why these insets: the top corners start under the camera's top row (Close and Microphone end at 108 on the XR, the window starts at 132.5, level with the script box), the bottom corners end 24% up so a two-row caption at its default place keeps 40 px of air, and 7.5% sideways lines the window up with the script box (56 pt from the lens edge on the XR) while clearing the notch.",560);

// ---- 2. the look
H2(40,660,"2. The window's look: three sizes, on a white wall and in a dim room, in a 1080 x 1920 export (drawn at 0.2)");
const looks=[["small","wall"],["medium","wall"],["large","wall"],["small","room"],["medium","room"],["large","room"]];
looks.forEach((l,i)=>{const x=40+i*232,y=700,w=216,h=384;
 if(l[1]==="wall"){const f=Fr(B,{name:"export on a white wall",x,y,width:w,height:h,fill:"#FFFFFF",clip:true,layout:"none"});FaceWindow(f,0,0,w,h,"tl",l[0])}
 else OutFrame(B,x,y,w,h,{kind:"window",win:"face",corner:"tl",size:l[0]});
 Cap(x,y+h+8,(l[0][0].toUpperCase()+l[0].slice(1))+(l[1]==="wall"?", white wall":", dim room"),216,"#FFFFFF");
 const q=WinRect(1080,1920,"tl",l[0]);Cap(x,y+h+26,Math.round(q.w)+" x "+Math.round(q.h)+" px, radius 32.4",216)});
// 1:1 pixel zoom of the export's corner: the edge and the line at their true size
TW(B,40,1140,520,"The corner of the 1080 x 1920 export at 1 px = 1 pt: radius 32.4, edge 5.4 white inside, line 2.7 black 45% outside",jk(700,13,1.3),"#FFFFFF");
[["wall",40],["room",300]].forEach(z=>{const f=Fr(B,{name:"export corner at 1:1 ("+z[0]+")",x:z[1],y:1180,width:240,height:180,clip:true,layout:"none",fill:"#FFFFFF"});if(z[0]==="room")Pic(f,0,0,240,180,"scene",{t:[3,0,0,3,-1.6,-1.2]});
 const q=WinRect(1080,1920,"tl","small");FaceWindow(f,-q.x+40,-q.y+40,1080,1920,"tl","small");Cap(z[1],1366,z[0]==="wall"?"White wall: the grey line carries the shape (3.36 : 1)":"Dim room: the white edge carries it (14 : 1 or more)",240,"#FFFFFF")});
// the camera's window at 1:1 pt on the XR
TW(B,600,1140,400,"In the camera at 1:1 (XR, Small, 103.5 x 138 pt): radius 12.4, edge 2.1, line 1.0",jk(700,13,1.3),"#FFFFFF");
[["wall",600],["room",800]].forEach(z=>{const f=Fr(B,{name:"camera window at 1:1 ("+z[0]+")",x:z[1],y:1180,width:180,height:180,clip:true,layout:"none",fill:"#FFFFFF"});if(z[0]==="room")Pic(f,0,0,180,180,"scene",{t:[1.6,0,0,1.6,-0.5,-0.3]});const q=WinRect(414,736,"tl","small");FaceWindow(f,-q.x+38,-q.y+21,414,736,"tl","small")});
Cap(600,1366,"The same drawing, scaled: what the camera shows is what the export holds.",380,"#FFFFFF");
TW(B,1040,1140,680,"At the Edit page's two preview sizes",jk(700,13,1.3),"#FFFFFF");
OutFrame(B,1040,1180,101.3,180,{kind:"window",win:"face",corner:"tl",size:"small"});Cap(1150,1180,"Page preview 294.75 x 524 (drawn at 0.34): window 73.7 x 98.3, edge 1.47",220);
const pp=OutFrame(B,1380,1180,101.3,180,{kind:"window",win:"face",corner:"tl",size:"medium"});Cap(1490,1180,"Pane preview 168.75 x 300 (drawn at 0.6): Medium 56.25 x 75, edge 0.84. Increase Contrast does not change the window: it is part of the video",230);
Cap(40,1400,"Why a white edge with a grey line and no shadow: the edge must read on a white wall and in a dark room, and the drawing must be identical in SwiftUI, Core Image and the export compositor. A blur is drawn differently by each and costs a pass per frame; two strokes are exact at every scale and cost nothing. The same white-and-dark idea is the playhead's and B-roll's selection.",1100);

// ---- 3. the four corners with captions and an app's overlay
H2(40,1470,"3. The four corners, with the default captions and an app's overlay (TikTok and Reels, approximate) for reference");
function Overlay(p,x,y,w,h){const g=Fr(p,{name:"an app's overlay (schematic, not ours)",x,y,width:w,height:h,layout:"none"});
 R(g,w*0.30,h*0.045,w*0.14,h*0.012,"#FFFFFFB3",3,{name:"top tab"});R(g,w*0.52,h*0.045,w*0.18,h*0.012,"#FFFFFFB3",3,{name:"top tab"});
 for(let i=0;i<5;i++){const d=w*0.085;E(g,w*0.955-d,h*(0.52+i*0.072),d,d,"#FFFFFF8C",{name:"action button"})}
 [[0.84,0.30],[0.875,0.62],[0.905,0.50]].forEach(b=>R(g,w*0.035,h*b[0],w*b[1],h*0.012,"#FFFFFFB3",3,{name:"words"}));return g}
function Caption(p,x,y,w,h,rows){const fs=Math.round(Math.min(w,h)*0.062*1.2);const up=h>=w;const lh=fs*1.2;const bh=rows.length*lh+2*fs*0.06;const top=h*(up?0.06:0.05),bot=h*(up?0.94:0.95);const by=top+0.93*(bot-top-bh);
 const g=Fr(p,{name:"default captions (Spotlight, size 1.2, position 0.93): block "+Math.round(bh)+" tall at "+Math.round(by),x,y:y+by,width:w,height:bh,layout:"none"});
 rows.forEach((r,i)=>{const t=TW(g,0,fs*0.06+i*lh,w,r,Object.assign(jk(800,fs,1.2),{textAlign:"center"}),"#FFFFFF",{name:"caption row",effect:SHADOW(fs*0.12,"#00000073",fs*0.05)})});return by}
{const x=40,y=1510,w=270,h=480;OutFrame(B,x,y,w,h,{kind:"window",win:"face",corner:"tl",size:"small"});["tr","bl","br"].forEach(c=>{const q=WinRect(w,h,c,"small");FaceWindow(B,x,y,w,h,c,"small")});
 Overlay(B,x,y,w,h);const by=Caption(B,x,y,w,h,["This grinder is","the one I use"]);HL(x+w+4,y+h*0.76,30);Cap(x+w+38,y+h*0.76-8,"bottom corners end",120,AN);HL(x+w+4,y+by,30);Cap(x+w+38,y+by-2,"caption block starts (2 rows)",120,AN);
 Cap(x,y+h+8,"Upright 1080 x 1920 at 0.25: all four Small windows, the default two-row caption, an app's overlay",270,AN)}
{const x=520,y=1510,w=480,h=270;OutFrame(B,x,y,w,h,{kind:"window",win:"face",corner:"bl",size:"small"});["tl","tr","br"].forEach(c=>FaceWindow(B,x,y,w,h,c,"small"));Caption(B,x,y,w,h,["This grinder is the one I use"]);
 Cap(x,y+h+8,"Sideways 1920 x 1080 at 0.25: four Small windows, the default one-row caption (a sideways caption holds about 26 characters a row). TikTok and Reels show a sideways video letterboxed, so their overlay sits mostly outside it",480,AN)}
Cap(1040,1510,"What the board shows",300,"#FFFFFF");
Cap(1040,1532,"- The top corners start 18% down, below where TikTok's and Reels' top tabs sit (about 4 to 8% down; the overlay here is approximate, drawn from their usual layout, not measured).\n- The default captions (two rows upright) start 40 px under the bottom corners' edge: the defaults never meet.\n- A bottom right window sits partly under TikTok's and Reels' column of buttons on the right. That is true of any bottom right picture in those apps; the user sees it on the preview and moves the window with one tap. Recommended: no change to the rule, and no warning in release 1 (open question in spec.md).\n- Sideways, the bottom corners end 24% up, above a one-row caption (79.6% down).",660);

// ---- 4. the layout tiles
H2(40,2080,"4. The Layout pane's tiles and their mini-frames (filled = your face, empty = the scene)");
LayoutTiles(B,40,2120,"wf",false);Cap(40,2200,"Upright take: Window / your face chosen (2 pt accent ring inside, glyph accent). Tiles share the row like Frame's built tiles: 89.5 x 72 on the XR.",382);
LayoutTiles(B,460,2120,"sr",true);Cap(460,2200,"Sideways take: the mini-frames turn; the split tiles read face right and face left. Split / face right chosen.",382);
const mk=[["wf",false],["ws",false],["sb",false],["sa",false],["wf",true],["ws",true],["sr",true],["sl",true]];
mk.forEach((m,i)=>{const cell=Fr(B,{name:"mini-frame cell at 4x",x:900+i*104,y:2120,width:96,height:96,fill:"#434343",cornerRadius:RAD,layout:"none"});MiniFrame(cell,m[1]?0:20,m[1]?20:0,m[0],"#FFFFFF",m[1],4)});
Cap(900,2224,"Mini-frames (drawn 1:1 above; spec 5.3 gives them at 4x): 14 x 24 upright, 24 x 14 sideways, outline 1.5, radius 2; the window 6 x 8 (8 x 6) inset 3 and 4 from its corner; a filled window is your face, a hollow one the scene; a split fills the face's half.",820);

// ---- 5. Darkness behind the script
H2(40,2300,"5. Darkness in dual: only behind the script, with a soft edge (the default 60%)");
{const x=40,y=2340;Wall(x,y,420,260);const bx={x:x+80,y:y+50,w:255,h:154};DarkBehind(B,bx,0.6);Box(B,Object.assign({},bx,{ready:true,text:"Hi, my name is Tim. This is my first video in English."}));
 HL(bx.x+bx.w,bx.y+bx.h+20,16);Cap(bx.x+bx.w-30,bx.y+bx.h+26,"fades out by 16",120,AN);Cap(x,y+268,"On a white wall: the words keep 5.74 : 1 inside the box, as one camera at 60%",420,"#FFFFFF")}
{const x=480,y=2340;const f=Fr(B,{name:"on the scene",x,y,width:420,height:260,clip:true,layout:"none"});Pic(f,0,0,420,260,"scene",{t:[1.4,0,0,1.4,-0.3,-0.1]});const bx={x:x+80,y:y+50,w:255,h:154};DarkBehind(B,bx,0.6);Box(B,Object.assign({},bx,{ready:true,text:"Hi, my name is Tim. This is my first video in English."}));Cap(x,y+268,"On the scene: the rest of the picture shows as filmed",420,"#FFFFFF")}
{// the profile
 const x=940,y=2340,w=380,h=200;R(B,x,y,w,h,"#161616",4,{name:"chart"});const ox=x+40,oy=y+h-30,sx=(w-60)/36,sy=(h-50)/100;
 VL(ox,y+16,h-46);HL(ox,oy,w-56);T(B,x+6,y+16,"100%",jk(500,11,1.2),V.t2);T(B,x+14,oy-8,"0",jk(500,11,1.2),V.t2);
 const phi=z=>0.5*(1+Math.tanh(0.7978845608*(z+0.044715*z*z*z)));let geo="";for(let d=-12;d<=24;d+=0.5){const v=phi((6-d)/5);const px=(d+12)*sx,py=(h-50)-v*100*sy;geo+=(geo?" L":"M")+px.toFixed(1)+" "+py.toFixed(1)}
 Insert(B,{type:"path",name:"Darkness profile",x:ox,y:y+20,width:w-60,height:h-50,geometry:geo,viewBox:[0,0,w-60,h-50],fill:"#00000000",stroke:V.acc,strokeWidth:2});
 VL(ox+12*sx,y+16,h-46);T(B,ox+12*sx-26,oy+6,"box edge",jk(500,11,1.2),V.t2);[0,6,12,16].forEach(d=>T(B,ox+(12+d)*sx-6,oy+6+(d?0:12),d?("+"+d):"",jk(500,11,1.2),V.t2));
 Cap(x,y+h+6,"Strength of the value against the distance from the box's edge (pt): 100% under the words (12 in), 88% at the edge, 50% at 6 out, 12% at 12, 2% at 16. Built as the box grown by 6 on every side, radius 18, black at the value, a Gaussian blur with a standard deviation of 5 pt.",380)}

// ---- 6. the switch capsule
H2(1360,2300,"6. The switch's words");
{const x=1360,y=2340;const f=Fr(B,{name:"frozen picture",x,y,width:360,height:150,clip:true,layout:"none"});const pc=Pic(f,-20,-20,400,190,"face");Update(pc,{effect:{type:"blur",radius:20}});R(f,0,0,360,150,"#00000066",null,{name:"veil black 40%"});SwitchCapsule(B,x+180,y+75,"Starting two cameras…");
 Wall(x,y+160,360,90);R(B,x,y+160,360,90,"#00000066",null,{name:"veil"});SwitchCapsule(B,x+180,y+205,"Back to one camera…");
 Cap(x,y+258,"camBg 90%, radius 20 (a capsule), padding 10 / 16, Jakarta Medium 15 white; centred on the picture (upright y 448 on the XR, sideways the frame's centre). White on it: 13.01 : 1 on any picture. Reduce Motion: no blur animation, a cross-fade.",360)}

// ---- 7. chrome faces in dual, on a white wall
H2(40,2700,"7. Dual's darker chrome faces, on a white wall (dual only; one camera keeps today's)");
{const x=40,y=2740;Wall(x,y,900,240);
 Disc(B,x+24,y+24,"x",{face:DDISC});MicDisc(B,x+80,y+24,0.55,{face:DDISC});Cap(x+24,y+76,"Close, Microphone: camBg 60% = #767676, white 4.54 : 1 (today's black 35%: 2.43)",200,"#1A1A1A");
 Disc(B,x+24,y+140,"x",{});Cap(x+76,y+150,"today's face, for comparison",120,"#1A1A1A");
 Knob(B,x+300,y+10,{face:DKNOB});Cap(x+250,y+132,"Knob: black 60% = #666666, white glyphs 5.74 : 1 (black 45%: 3.3)",160,"#1A1A1A");
 const n=Notice(B,0,"Two cameras use about twice the space: about 40 min left.",{dual:true,cx:x+600,top:y+24});Cap(x+430,y+76,"Notices: camBg 90% = #313131, white 13.01 : 1 (thinMaterial is unknown over a bright scene)",340,"#1A1A1A");
 E(B,x+500,y+110,120,120,DDISC,{name:"countdown disc (camBg 60%, 120)"});TW(B,x+500,y+118,120,"3",Object.assign(sf(700,80,1.2),{textAlign:"center"}),"#FFFFFF",{name:"countdown (120 bold rounded in the app)"});Cap(x+632,y+150,"Countdown: a 160 pt camBg 60% disc behind the number (drawn at 120 here), 4.54 : 1",240,"#1A1A1A")}
{const x=40,y=3000;const f=Fr(B,{name:"status shade on a white wall",x,y,width:414,height:90,fill:"#FFFFFF",clip:true,layout:"none"});StatusShade(f,{});StatusBar(f,{});Cap(x+430,y+8,"Status shade (dual only, upright): black 45% from the top to y 30 (the status bar's words), fading to 0 at y 64. White status words on a white wall: 3.36 : 1. Without it they vanish once Darkness no longer covers the picture. The alternative is hiding the status bar while Dual is on (iOS Camera's choice): open question.",470)}

// ---- 8. the Layout preview's marks at 3x
H2(960,2700,"8. On the Layout preview, at 3x (Medium window, pane preview)");
{const x=960,y=2740,w=380,h=340;const f=Fr(B,{name:"preview marks at 3x",x,y,width:w,height:h,clip:true,layout:"none",fill:"#FFFFFF"});
 const q={x:40,y:40,w:56.25*3*0.6,h:75*3*0.6,r:5.06*3*0.6};
 const win=FaceWindow(f,0,0,1,1,"tl","small",{rect:{x:q.x,y:q.y,w:q.w,h:q.h,r:q.r,edge:0.84*1.8,line:0.42*1.8}});SelBand(f,{x:q.x,y:q.y,w:q.w,h:q.h,r:q.r});
 CornerOutline(f,{x:220,y:40,w:q.w,h:q.h,r:q.r},false);CornerOutline(f,{x:220,y:180,w:q.w,h:q.h,r:q.r},true);
 Cap(x+400,y,"The window: the selection, the playhead's line bent round it (1 black, 2 white, 1 black, centred 2.5 pt outside the window's edge, radius + 2.5). 21 : 1 against its own edges, on any picture. No knobs: there is no pinch.",340,"#FFFFFF");
 Cap(x+400,y+90,"The other corners: the window's outline at that corner, dashed 4 on 3 off, white 1.5 over black 60% 3 (white against its edge 5.74 : 1 on a white wall).",340,"#FFFFFF");
 Cap(x+400,y+160,"While dragging: every corner outlined; the nearest one solid (same strokes, no dash). On release the window glides there in 0.2 s (a cut with Reduce Motion) with a light haptic.",340,"#FFFFFF")}

// ---- 9. the badge and the strip
H2(40,3130,"9. The Dual badge on a take's card, and the Edit strip once Music lands");
{const x=40,y=3170;
 const th=Fr(B,{name:"thumbnail 1:1",x:x+212,y,width:64,height:64,layout:"none",cornerRadius:RPIC,clip:true});OutFrame(th,0,-(64*16/9-64)/2,64,64*16/9,{kind:"window",win:"face",corner:"tl",size:"small"});const bd=Fr(th,{name:"Dual badge",x:4,y:42,width:18,height:18,cornerRadius:RMARK,fill:"#00000099",layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(bd,12,"picture-in-picture-2","#FFFFFF");
 const t3=Fr(B,{name:"thumbnail at 3x",x,y,width:192,height:192,layout:"none",cornerRadius:RPIC*3,clip:true});OutFrame(t3,0,-(192*16/9-192)/2,192,192*16/9,{kind:"window",win:"face",corner:"tl",size:"small"});const b3=Fr(t3,{name:"Dual badge at 3x",x:12,y:126,width:54,height:54,cornerRadius:RMARK*3,fill:"#00000099",layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(b3,36,"picture-in-picture-2","#FFFFFF");
 Cap(x+300,y,"The Dual badge where the Split take badge sits: rectangle.inset.bottomtrailing.filled 12 semibold white, padding 3, on black 60%, radius 4, 4 in from the bottom left. 5.74 : 1 at worst. The thumbnail is the take as laid out, aspect-filled: an upright take shows its middle, so a top window shows partly. VoiceOver: \"Take 5, two cameras\".",380)}
{const x=760,y=3170;const T7=[["Trim","scissors"],["Captions","captions"],["Music","music"],["Cover","image"],["Layout","picture-in-picture-2"],["Frame","crop"],["B-Roll","images"]];
 [[64,0,"As built: 64 pt tiles. The seventh starts at 399 and shows 15 pt, only the edge of its label's B: no real cue that the strip scrolls."],[399/6.5,160,"Proposed for the Music round: with more than six tools, tiles of (width - 15) / 6.5 = 61.4 pt on the XR, so the seventh shows half its icon. \"Captions\" (56 pt at 13) still fits."]].forEach(v=>{const tw=v[0],oy=y+v[1];
  const f=Fr(B,{name:"strip with seven tiles, "+tw.toFixed(1)+" pt",x,y:oy,width:414,height:80,fill:V.camBg,clip:true,layout:"none"});
  T7.forEach((t,i)=>{const tx=15+i*tw;IcA(f,tx+(tw-22)/2,12,22,t[1],V.t2);TW(f,tx,39,tw,t[0],Object.assign(jk(500,13,16/13),{textAlign:"center"}),V.t2)});
  Cap(x,oy+86,v[2],414)})}

// ---- 10. contrast
H2(1220,3130,"10. New pairs (WCAG 2.x)");
const cr=[["White on Close / Mic, camBg 60% over white","#767676","#FFFFFF","4.54","3"],["White on a notice, camBg 90% over white","#313131","#FFFFFF","13.01","4.5"],["White on the knob, black 60% over white","#666666","#FFFFFF","5.74","3"],["Window edge, white on a dark room","#1E1E1E","#FFFFFF","16.7","3"],["Window line, black 45% on white","#FFFFFF","#8C8C8C","3.36","3"],["Status words over the shade on white","#8C8C8C","#FFFFFF","3.36","3"],["Tile label, white on #434343","#434343","#FFFFFF","9.89","4.5"],["Sub-label, camText2 on #434343","#434343","#D6D6D6","6.94","4.5"],["Chosen glyph and ring, accent on #434343","#434343","#F0B449","5.34","3"],["Stopped line, camText2 on black","#000000","#D6D6D6","12.68","4.5"],["Its glyph, accent on black","#000000","#F0B449","11.33","3"]];
cr.forEach((c,i)=>{const y=3170+i*22;const sw=Fr(B,{name:"pair",x:1220,y,width:40,height:18,fill:c[1],cornerRadius:3,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(sw,"Aa",jk(700,11,1),c[2]);T(B,1268,y+2,c[0],jk(500,11,1.2),"#FFFFFF");T(B,1610,y+2,c[3],jk(700,11,1.2),"#FFFFFF");T(B,1660,y+2,"needs "+c[4],jk(500,11,1.2),V.t2)});
Done(B);Probs(B);
