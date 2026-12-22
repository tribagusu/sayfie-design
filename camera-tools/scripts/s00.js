// 00 Board: the parts and their states, drawn at 1:1 on the worst case (Darkness 0 over a white wall) where it matters
const AN="#5AC8FA";
const B=Screen("00 Board, the camera tools' parts",0,-2100,{w:1680,h:1960,fill:"#0E0E0E"});
const H1=(x,y,t)=>T(B,x,y,t,{fontFamily:"Bricolage Grotesque",fontWeight:"700",fontSize:28,lineHeight:1.2},"#FFFFFF",{name:"board title"});
const H2=(x,y,t)=>T(B,x,y,t,jk(700,17,1.3),"#FFFFFF",{name:"section title"});
const Cap=(p,x,y,t,w,fill)=>T(p,x,y,t,jk(500,12,16/12),fill||V.t2,Object.assign({name:"board caption"},w?{width:w,textGrowth:"fixed-width"}:{}));
const Wall=(x,y,w,h,name)=>R(B,x,y,w,h,"#FFFFFF",null,{name:name||"white wall (the worst case: Darkness 0)"});
H1(40,32,"Camera tools: parts and states");
Cap(B,40,72,"Every sample sits on its real surface over a pure white picture with Darkness at 0, the case the contrast numbers in spec.md are computed for. Cyan lines are measurements, not UI.",1000);

// ---- 1. Tile states (95.5 wide: four tiles; ux.md 4.2)
H2(40,120,"1. Tile states (one tile: 95.5 x 56 with four tiles, 76.4 x 56 with five)");
Wall(40,156,712,88);R(B,40,156,712,88,BAND,null,{name:"band (camBg 85%) over white = #3C3C3C"});
const st=[["size","default","Default","White icon and label"],["size","pressed","Pressed","camControl face, radius 8"],["size","open","Open","Face stays, icon accent, label SemiBold, Selected trait"],["dual","on","On","Dual: icon accent and a 6 pt accent dot"],["dual","switching","Switching","Dual: spinner in the icon's place; taps wait"],["dual","pro","Pro","Dual on Free: PRO tag at the icon's top right; never a lock"],["dual","unavailable","Unavailable","Dual while the camera starts: camText3, disabled trait"]];
const tr=Fr(B,{name:"tile states",x:48,y:172,width:696,height:56,layout:"none"});
st.forEach((a,i)=>{Tile(tr,i*99.4,0,95.5,a[0],a[1]);Cap(B,48+i*99.4,256,a[2],95,"#FFFFFF");Cap(B,48+i*99.4,276,a[3],95)});
Cap(B,40,364,"Five tiles (Full take with Dual, slice 11): Size, Speed, Darkness, Dual, More, 76.4 pt each; \"Darkness\" (58 pt at 13) leaves 18 pt, and 9 pt at the xLarge cap (15). Past the cap, the Large Content Viewer.",712);
Wall(40,404,400,72);R(B,40,404,400,72,BAND,null,{name:"band"});Row(B,FIVE,{dark:"open",dual:"pro"},{x:49,y:412,w:382});
R(B,49,412,76.4,56,"#00000000",null,{name:"annotation: one tile = whole touch area",stroke:AN,strokeWidth:1,strokeAlignment:"inner"});Cap(B,456,412,"The whole tile is the touch target (76.4 or 95.5 x 56, never under 44).",296,AN);Cap(B,456,448,"More (circle.grid.2x3.fill, six dots): Default and Pressed only, no card; a tap closes any open tool and opens Camera settings.",296);

// ---- 2. Slim panel buttons (ux.md 5.8)
H2(40,512,"2. Slim panel buttons (36 drawn, 44 to the touch, as wide as their words)");
Wall(40,548,712,270);
const pn=Fr(B,{name:"panel sample (camBg 90% over white = #313131)",x:56,y:564,width:680,height:238,fill:CARD,cornerRadius:RAD,layout:"none"});
const row1=Fr(pn,{name:"camera palette",x:16,y:20,layout:"horizontal",gap:8});const pb=Slim(row1,"Play 4","play-fill");Slim(row1,"Redo 4","rotate-ccw");Slim(row1,"Keep it","check");Slim(row1,"Play all","square-play");Slim(row1,"Finish with 4 sentences","film");
Cap(pn,16,64,"Camera palette: camControl face, white Bold 14 (rowBold), icon 16, 6 between, 12 padding, radius 8. Pressed: 70%. Disabled: 45%.",640);
const row2=Fr(pn,{name:"prominent and states",x:16,y:100,layout:"horizontal",gap:8});Slim(row2,"Finish","film",{prom:true});Slim(row2,"Finish","film",{prom:true,pressed:true});Slim(row2,"Play 4","play-fill",{op:0.7});Slim(row2,"Play all","square-play",{op:0.45});
Cap(pn,16,144,"Prominent (Finish when every sentence is saved): accent face, accentInk words; pressed accentDark. Then a pressed and a disabled camera button.",640);
const lone=Slim(pn,"How Split take works","circle-help",{face:"#1A1A1A"});Update(lone,{x:16,y:186});
Cap(pn,208,188,"Alone on the picture (nothing recorded): the panel's camBg 90% face, so it reads on any picture.",440);
R(B,72,580,wOf(pb),44,"#00000000",null,{name:"annotation: 44 pt touch, rows 8 apart so targets meet, never overlap",stroke:AN,strokeWidth:1,strokeAlignment:"inner"});
Cap(B,40,830,"Rows: one row, centred, 8 apart, when the buttons fit the panel's inner width (358 on the XR); else they wrap, keeping Play beside Redo or Keep it and Finish under them. Measured on width alone (record 0055).",712);

// ---- 3. The card (ux.md 4.4)
H2(40,890,"3. The card: an open tool's control (382 x 76, in the knob's or the panel's place)");
Wall(40,926,712,120);R(B,40,926,712,120,BAND,null,{name:"band"});
const cd=Card(B,Object.assign({x:56,y:948},CARDS.size(38)));
const tick=(x,y,w,h,label,lx,ly)=>{R(B,x,y,w,h,"#00000000",null,{name:"annotation "+label,stroke:AN,strokeWidth:1,strokeAlignment:"inner"});Cap(B,lx,ly,label,null,AN)};
tick(56,948,382,8,"8",446,944);tick(56,956,382,16,"label row 16: name / value, SemiBold 13",446,958);tick(56,976,382,44,"control row 44: glyph 14, 8, rail 310, 8, glyph 18",446,990);tick(56,1020,382,4,"4",446,1016);
Cap(B,40,1060,"No Reset (revision 4): the slider takes its room, 310 pt of rail on the XR. Rail 2 pt white 20%, accent fill, 18 pt white knob with a shadow. The default tick is the way back: 2 x 12 white with a 1 pt camBg edge, so it shows on the empty rail (13.03 : 1) and over the accent fill (the edge, 9.39 : 1); a light selection haptic when the knob crosses it. The card is one size for every tool.",520);
const zoom=(x0,fillW,label)=>{R(B,x0,1056,82,64,"#313131",6,{name:"3x zoom of the rail: "+label});R(B,x0+6,1085,70,6,"#FFFFFF33",3,{name:"rail at 3x"});if(fillW)R(B,x0+6,1085,fillW,6,V.acc,3,{name:"fill at 3x"});R(B,x0+35,1067,12,42,V.camBg,4,{name:"tick edge at 3x"});R(B,x0+38,1070,6,36,"#FFFFFF",3,{name:"tick at 3x"});Cap(B,x0,1124,label,82,AN)};
zoom(580,70,"fill, 3x");zoom(670,0,"rail, 3x");
Card(B,Object.assign({x:40,y:1146,w:350},CARDS.speed(130)));Card(B,Object.assign({x:402,y:1146,w:350},CARDS.dark(75)));Card(B,Object.assign({x:40,y:1232,w:350},CARDS.size(26)));Card(B,Object.assign({x:402,y:1232,w:350},CARDS.size(44)));
Cap(B,40,1318,"Speed at 130 is on its default: the knob covers the tick and the value says it. Off the default the tick shows the way back: on the empty rail (Size 26) or over the accent fill (Darkness 75%, Size 44). The steps are 11 to 17 pt apart on the XR, easy to land on.",712);

// ---- 4. The script box as today (record 0025; revision 3)
H2(840,120,"4. The script box as today: outline and corner handle while ready (lens on the right, as the XR)");
Wall(840,156,380,250,"white wall");R(B,1240,156,400,250,{type:"image",url:"./images/camera-portrait.png",mode:"cover"},null,{name:"camera picture, Darkness 60% (below)"});R(B,1240,156,400,250,"#00000099",null,{name:"Darkness 60%"});
Box(B,{x:900,y:196,w:255,h:154,text:"I feel a little nervous, and that is okay.",ready:true,name:"box on white"});
Box(B,{x:1320,y:196,w:255,h:154,text:"I feel a little nervous, and that is okay.",ready:true,name:"box on the picture"});
R(B,900+14-22,196+154-14-22,44,44,"#00000000",null,{name:"annotation: 44 x 44 touch area",stroke:AN,strokeWidth:1,strokeAlignment:"inner"});
Cap(B,840,412,"White wall, Darkness 0: the white words, outline and handle vanish, as today (why Darkness starts at 60%).",380);Cap(B,1240,412,"The picture at Darkness 60%.",400);
Cap(B,840,460,"Drawn exactly as ScriptBox draws it now: outline white 40%, 1 pt, radius 12; handle a 28 pt white circle with arrow.up.right.and.arrow.down.left (13 bold, black) in a 44 x 44 frame at the inner bottom corner (the side away from the lens), its centre 14 in from both edges. No tile, no mode: it shows whenever the camera is ready and hides during the countdown and the take.",800);

// ---- 5. Tokens
H2(840,530,"5. Tokens (sayfie-app Assets.xcassets and Theme.swift; no new token)");
const tok=[["camBg","#1A1A1A","Band at 85%, card and panel at 90%","#1A1A1A"],["camText","#FFFFFF","Labels, names, messages, knob, default tick","#FFFFFF"],["camText2","white 79%","Values, end glyphs","#FFFFFFC9"],["camText3","white 45%","Unavailable Dual only","#FFFFFF73"],["camControl","white 18%","Tile face (pressed, open), slim buttons, Record's ring over camBg","#FFFFFF2E"],["accent","#F0B449","Open icon, on dot, slider fill, PRO, prominent Finish","#F0B449"],["accentDark","#D0913A","Prominent Finish pressed","#D0913A"],["accentInk","#2E2008","Words on accent","#2E2008"],["rec","#E1573A","Record's disc and the Stop square (revision 3)","#E1573A"],["system red","#FF453A","The clock pill (as today)",RED],["system green","#30D158","Mic level, saved dots (as today)",GREEN],["black","Darkness","The preview's dim, 0 to 100%, default 60%","#00000099"]];
tok.forEach((t,i)=>{const y=566+i*31;R(B,840,y,28,28,t[3],6,{name:"swatch "+t[0],stroke:"#FFFFFF33",strokeWidth:1,strokeAlignment:"inner"});T(B,880,y+1,t[0],jk(600,13,16/13),"#FFFFFF",{name:"token"});T(B,880,y+15,t[1],jk(500,11,14/11),V.t2,{name:"value"});Cap(B,1020,y+6,t[2],600)});
Cap(B,840,946,"Radii: Theme.radius 8 for everything 24 pt or taller (tile face, card, panel, slim buttons; record 0063). Theme.radiusMark 4 for the PRO tag. The script box outline keeps its 12. Type: Plus Jakarta Sans for every new control; today's chrome (notices, pager, caption, clock) keeps the system font.",800);

// ---- 6. Contrast, Darkness 0 on a white wall
H2(840,1020,"6. Contrast, worst case (Darkness 0 on a white wall); WCAG AA");
const cr=[["White label on the band","#3C3C3C","#FFFFFF","10.97","4.5"],["White label on the open tile","#5F5F5F","#FFFFFF","6.35","4.5"],["Accent icon on the open tile","#5F5F5F","#F0B449","3.42","3 (icon)"],["Accent icon and dot on the band","#3C3C3C","#F0B449","5.92","3 (icon)"],["accentInk on accent (PRO, Finish)","#F0B449","#2E2008","8.54","4.5"],["White on the card or panel","#313131","#FFFFFF","13.03","4.5"],["camText2 on the card (values, glyphs)","#313131","#D6D6D6","8.76","4.5"],["White on camControl in the panel","#565656","#FFFFFF","7.34","4.5"],["Slider fill and knob on the card","#313131","#F0B449","7.03","3"],["rec disc on its opaque camBg plate","#1A1A1A","#E1573A","4.66","3"],["accent disc (Record again) on camBg","#1A1A1A","#F0B449","9.39","3"]];
cr.forEach((c,i)=>{const y=1056+i*30;const sw=Fr(B,{name:"pair "+c[0],x:840,y,width:64,height:26,fill:c[1],cornerRadius:4,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(sw,"Aa",jk(600,13,1),c[2]);T(B,916,y+5,c[0],jk(500,13,16/13),"#FFFFFF",{name:"pair"});T(B,1250,y+5,c[3]+" : 1",jk(700,13,16/13),"#FFFFFF",{name:"ratio"});T(B,1340,y+5,"needs "+c[4],jk(500,12,16/12),V.t2,{name:"needs"})});

// ---- 7. Record (revision 3) and its neighbours
H2(40,1410,"7. Record, revision 3: no white ring; a 2 pt dark ring, a fuller disc while ready, a see-through circle while recording");
Wall(40,1446,440,200);R(B,40,1446,440,200,BAND,null,{name:"band"});Cap(B,56,1454,"Ready, on the band (Darkness 0, white wall)",400,"#FFFFFF");
[["record",V.rec,"Record, Resume","rec disc 62"],["record",V.acc,"Record again","accent disc (record 0055)"],["dis",V.rec,"Disabled","45% (storage, heat)"]].forEach((b,i)=>{const cx=120+i*140;const m=MainBtn(B,cx,1526,b[0]==="dis"?"record":b[0],b[1]);if(b[0]==="dis")Update(m,{opacity:0.45});Cap(B,cx-60,1572,b[2],120,"#FFFFFF");Cap(B,cx-60,1590,b[3],120)});
R(B,500,1446,560,200,{type:"image",url:"./images/camera-portrait.png",mode:"cover"},null,{name:"camera picture (dim room)"});R(B,500,1446,560,200,"#00000099",null,{name:"Darkness 60%"});Cap(B,516,1454,"Countdown and take, over the picture (the band is hidden; Darkness 60%)",520,"#FFFFFF");
Wall(1080,1446,560,200);R(B,1080,1446,560,200,"#00000099",null,{name:"Darkness 60% over the white wall = #666666"});Cap(B,1096,1454,"The same over a white wall at Darkness 60% (the bright case)",520,"#FFFFFF");
const recs=[["cancel","Cancel (countdown)","white xmark 26"],["stop","Stop (Full take)","rec square 28, radius 6"],["pause","Pause (Split take)","white bars 7 x 24"]];
[600,1180].forEach(x0=>recs.forEach((b,i)=>{const cx=x0+i*180;MainBtn(B,cx,1526,b[0]);Cap(B,cx-70,1572,b[1],140,"#FFFFFF");Cap(B,cx-70,1590,b[2],140,"#FFFFFF")}));
// anatomy, drawn at 2x
const an=(x,y,lines,w)=>lines.forEach((t,i)=>Cap(B,x,y+i*22,t,w,AN));
Wall(40,1664,780,184);R(B,40,1664,780,184,BAND,null,{name:"band"});
const big=Fr(B,{name:"Record at 2x",x:64,y:1684,width:144,height:144,layout:"none"});
E(big,0,0,144,144,V.camBg,{name:"plate"});E(big,0,0,144,144,"#00000000",{name:"ring",stroke:RING,strokeWidth:4,strokeAlignment:"inner"});E(big,10,10,124,124,V.rec,{name:"disc"});
an(224,1690,["72 outside (drawn here at 2x)","ring 2: camControl over camBg = #434343, no white","gap 3: camBg, opaque","disc 62 (86% of the outside): rec, or accent for Record again","the plate is opaque, so the disc's 4.66 holds on any picture"],580);
R(B,840,1664,800,184,{type:"image",url:"./images/camera-portrait.png",mode:"cover"},null,{name:"camera picture"});R(B,840,1664,800,184,"#00000099",null,{name:"Darkness 60%"});
const big2=Fr(B,{name:"Stop at 2x",x:864,y:1684,width:144,height:144,layout:"none"});
E(big2,0,0,144,144,"#1A1A1A99",{name:"plate camBg 60%"});E(big2,0,0,144,144,"#00000000",{name:"ring",stroke:RING,strokeWidth:4,strokeAlignment:"inner"});R(big2,44,44,56,56,V.rec,12,{name:"stop square"});
an(1024,1690,["72 outside, the same 2 pt ring (#434343, opaque)","inside: camBg 60%, so the picture shows through","Stop: a rec square 28, radius 6, centred","Pause: two white bars 7 x 24, radius 2, 8 apart","Increase Contrast: the plate turns opaque camBg"],600);
Cap(B,40,1864,"Flip and Listen: 44 discs, black 35%, centred on Record, 32 pt from its edge on each side (Listen is icon only; VoiceOver \"Listen\"). Full take keeps Flip in this place and leaves the right side empty. Landscape: Listen 32 above Record, Flip 32 below. During a Split take clip Flip and Listen dim to 35%.",1600);
Cap(B,40,1904,"Contrast while recording at Darkness 60% (default): rec square on the plate 3.12 over a white wall, 4.86 in a dim room; white bars 11.65 and 18.13. At Darkness 0 over a white wall the square drops to 1.22 (bars 4.57): the one case Increase Contrast fixes (opaque plate, 4.66).",1600);
Done(B);Probs(B);
