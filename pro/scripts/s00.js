// 00 Board: the PRO tag filled and outlined in every place, at 100% and Increase Contrast; the Plan card's states; Get Pro's pinned area at Large, AX3 and AX5; the glyphs; the Projects cards; the summary's numbers; the contrast pairs.
const BW=1800,BH=2720;
const B=Screen("00 Board, Pro's parts",0,-3200,{w:BW,h:BH,fill:"#0E0E0E"});
const H1=(x,y,t)=>T(B,x,y,t,br(700,28,1.2),"#FFFFFF",{name:"board title"});
const H2=(x,y,t)=>T(B,x,y,t,jk(700,17,1.3),"#FFFFFF",{name:"section title"});
const Cap=(x,y,t,w,fill)=>TW(B,x,y,w||400,t,jk(500,12,16/12),fill||V.t2,{name:"board caption"});
H1(40,32,"Pro (slice 12a): parts and rules");
Cap(40,72,"Cyan is annotation, not UI. Lucide icons stand in for the SF Symbols named in spec.md; Inter stands in for the system font. Every part on this board is drawn by the same functions as the screens.",1200);

// ---- 1. the PRO tag
H2(40,120,"1. The PRO tag: filled on Free (as built), outlined in the Welcome Month, none on Pro. Same box, same place, same size.");
const cols=[["Free: filled","filled",false],["Welcome Month: outlined","outlined",false],["Welcome Month, Increase Contrast","outlined",true],["Free, Increase Contrast","filled",true]];
cols.forEach((c,i)=>T(B,300+i*300,160,c[0],jk(700,13,1.3),"#FFFFFF"));
T(B,1500,160,"Pro",jk(700,13,1.3),"#FFFFFF");
const rowsY=[200,290,380,470,560];const ctx=["alone on camBg, at 4x","the Edit strip's tile (64 x 56; the tag over the icon's corner, as built)","the camera's Dual tile on the band","a pane bar's name","an Export row (camControl over camBg)"];
ctx.forEach((t,i)=>TW(B,40,rowsY[i]+8,240,t,jk(500,12,16/12),V.t2));
function bigTag(p,x,y,kind,hc){const k=4;const acc=hc?ACC_HC:V.acc;const f=Fr(p,Object.assign({name:"tag at 4x",x,y,height:56,layout:"horizontal",alignItems:"center",padding:[0,16],cornerRadius:16},kind==="outlined"?{fill:V.camBg,stroke:acc,strokeWidth:hc?6:4,strokeAlignment:"inner"}:{fill:acc}));Tx(f,"PRO",jk(800,36,1),kind==="outlined"?acc:V.ink);return f}
cols.forEach((c,i)=>{const x=300+i*300;
 const a=Fr(B,{name:"cell camBg",x,y:rowsY[0],width:260,height:76,fill:V.camBg,cornerRadius:8,layout:"none"});bigTag(a,20,10,c[1],c[2]);
 const b=Fr(B,{name:"cell strip",x,y:rowsY[1],width:260,height:76,fill:V.camBg,cornerRadius:8,layout:"none"});
 [["Captions","captions"],["B-Roll","images"]].forEach((t,j)=>{const f=Fr(b,{name:"strip tile "+t[0],x:20+j*80,y:10,width:64,height:56,layout:"none"});IcA(f,21,6,22,t[1],j===0&&c[1]==="outlined"?V.acc:V.t2);TW(f,0,35,64,t[0],Object.assign(jk(500,13,16/13),{textAlign:"center"}),V.t2);ProTag(f,c[1],{x:35,y:2,hc:c[2]})});
 const d=Fr(B,{name:"cell band",x,y:rowsY[2],width:260,height:76,fill:"#2A2622",cornerRadius:8,layout:"none",clip:true});R(d,0,0,260,76,"#1A1A1AD9",null,{name:"band (camBg 85%) over the picture"});const dt=Fr(d,{name:"Dual tile",x:20,y:10,width:76,height:56,layout:"none"});IcA(dt,27,8,22,"picture-in-picture-2","#FFFFFF");TW(dt,0,35,76,"Dual",Object.assign(jk(500,13,16/13),{textAlign:"center"}),"#FFFFFF");ProTag(dt,c[1],{x:41,y:2,hc:c[2]});
 const e=Fr(B,{name:"cell pane bar",x,y:rowsY[3],width:260,height:76,fill:V.camBg,cornerRadius:8,layout:"horizontal",justifyContent:"center",alignItems:"center",gap:6});Tx(e,"Captions",jk(600,15,1.3),"#FFFFFF");ProTag(e,c[1],{hc:c[2]});
 const g=Fr(B,{name:"cell export row",x,y:rowsY[4],width:260,height:76,fill:V.camBg,cornerRadius:8,layout:"vertical",padding:12});const rr=Fr(g,{name:"row",width:"fill_container",fill:V.ctl,cornerRadius:8,layout:"horizontal",gap:6,alignItems:"center",padding:[16,14]});Tx(rr,"Captions",jk(500,14,1.3),"#FFFFFF");ProTag(rr,c[1],{hc:c[2]})});
{const x=1500;const b=Fr(B,{name:"cell strip, Pro",x,y:rowsY[1],width:260,height:76,fill:V.camBg,cornerRadius:8,layout:"none"});[["Captions","captions"],["B-Roll","images"]].forEach((t,j)=>{const f=Fr(b,{name:"strip tile "+t[0],x:20+j*80,y:10,width:64,height:56,layout:"none"});IcA(f,21,6,22,t[1],j===0?V.acc:V.t2);TW(f,0,35,64,t[0],Object.assign(jk(500,13,16/13),{textAlign:"center"}),V.t2);if(j===0)E(f,43,4,6,6,V.acc,{stroke:V.camBg,strokeWidth:1.5,strokeAlignment:"outer"})});Cap(x,rowsY[1]+82,"Pro: no tag; an applied tool wears its dot (Captions).",260)}
Cap(300,660,"Filled: accent face, accentInk letters (production's ProTag). Outlined: camBg face, 1 pt accent outline inside, accent letters. Both 14 tall at Large (mark: Jakarta ExtraBold 9), 4 at the sides, radius 4, and grow with the mark style. The outlined tag keeps an opaque camBg face so it masks the icon's corner the way the filled one does, and its letters always sit on camBg (9.39 : 1) whatever is under it.",900);
Cap(1220,660,"Increase Contrast: the accent colour set's high-contrast value (#FFC766) for the face (filled) or the outline and letters (outlined); the outline goes to 1.5 pt. In the month an applied tool shows its saffron icon and the tag stands in its dot's place, the rule Free already has.",540);

// ---- 2. the Plan card's states
H2(40,740,"2. The Plan card (Settings), every state, 374 wide on the black page");
const states=[["month","Welcome Month",{}],["lastDay","Welcome Month, day 30",{}],["free","Free",{}],["refund","Free after a refund",{}],["pro","Pro",{}],["month","Pending over the month",{pending:true}],["month","Checking (only after 0.3 s)",{checking:true}],["unknown","Unknown: the Keychain could not be read",{}]];
let px0=40,py0=790;
states.forEach((st,i)=>{const x=40+(i%4)*430,y=py0+Math.floor(i/4)*400;T(B,x,y,st[1],jk(700,13,1.3),"#FFFFFF");const w=Fr(B,{name:"plan card cell",x,y:y+28,width:374,layout:"vertical"});PlanCard(w,st[0],st[2])});

// ---- 3. Get Pro's pinned area at Large, AX3 and AX5
const y3=1610;H2(40,y3,"3. Get Pro's pinned area: Large, AX3, AX5. The buy button's label carries the price at every size; at AX3 and up the price line moves to the top of the scroll, so the pinned area stays under a third of the screen.");
[["L","Large: price line + Get Pro for $19.00 (52)"],["AX3","AX3: Get Pro for $19.00 only (price line under the headline)"],["AX5","AX5: the same, the label on two lines"]].forEach((z,i)=>{const x=40+i*470;T(B,x,y3+50,z[1],jk(700,13,1.3),"#FFFFFF");
 SZ=z[0];const f=Fr(B,{name:"sheet's lower part ("+z[0]+")",x,y:y3+80,width:414,height:420,fill:V.camBg,layout:"none",clip:true});const top=Pinned(f,p=>{if(SZ==="L")PriceLine(p,{});Btn(p,"Get Pro for $19.00","primary",{tall:true})},{H:420});SZ="L";
 R(B,x+420,y3+80+top,8,420-top,AN,null,{name:"measure"});Cap(x,y3+80+420+8,"Pinned area: "+Math.round(420-top)+" pt with the home area ("+Math.round((420-top)/896*100)+"% of the 896 pt screen)",414,AN)});

// ---- 4. glyphs
const y4=2170;H2(40,y4,"4. Glyphs (lucide stand-ins; the SF Symbols to use)");
const gl=[["circle-check-disc","Purchased, restored, a code: 56 mint disc, checkmark accentInk (3.5 stroke)","checkmark"],["clock-disc","Pending: 56 camControl disc, clock 28 accent","clock"],["wifi-off","Offline / restore failed","wifi.slash"],["hourglass","Purchases turned off","hourglass"],["circle-alert","Failed / not verified","exclamationmark.circle"],["info","Nothing to restore","info.circle"],["calendar","The month banner","calendar"],["clock-3","Pending line in Settings","clock"],["circle-check","Pro is back / Pro is on (mint)","checkmark.circle"],["settings","The gear on Projects","gearshape"]];
gl.forEach((g,i)=>{const x=40+(i%5)*350,y=y4+40+Math.floor(i/5)*110;const cell=Fr(B,{name:"glyph cell",x,y,width:330,height:96,fill:V.camBg,cornerRadius:8,layout:"horizontal",gap:14,alignItems:"center",padding:[0,16]});
 if(g[0]==="circle-check-disc"||g[0]==="clock-disc"){const d=Fr(cell,{name:"disc",width:56,height:56,cornerRadius:28,fill:g[0]==="clock-disc"?V.ctl:V.mint,layout:"horizontal",justifyContent:"center",alignItems:"center"});if(g[0]==="clock-disc")Ic(d,28,"clock-3",V.acc);else Insert(d,{type:"path",width:26,height:26,stroke:V.ink,strokeWidth:3.5,strokeLinecap:"round",strokeLinejoin:"round",geometry:"M4 12.5 L9.5 18 L20 6.5",viewBox:[0,0,24,24],fill:"#00000000"})}
 else{const d=Fr(cell,{name:"glyph",width:56,height:56,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(d,24,g[0],g[0]==="circle-check"?V.mint:g[0]==="settings"?V.acc:V.t2)}
 const w=Fr(cell,{name:"words",width:"fill_container",layout:"vertical",gap:2});TxW(w,g[1],jk(500,12,1.3),"#FFFFFF");TxW(w,g[2],jk(700,12,1.3),V.acc)});

// ---- 5. the one-time cards on Projects, the Settings code line, the summary's numbers
const y5=2440;H2(40,y5,"5. Projects' one-time cards (one slot, above the Select row) and the Settings line after a code");
const c5=[{title:"Your Welcome Month is over",body:"In your Welcome Month you recorded 9 takes and spent 42 minutes on camera.",button:"See your month"},{title:"Your Welcome Month is over",body:"Sayfie stays free, with everything you need to record your first video.",button:"See what changes"},{title:"Pro is on",glyph:"circle-check",glyphCol:V.mint,body:"Your purchase came through. Every Pro tool is open."}];
c5.forEach((c,i)=>{const w=Fr(B,{name:"card cell",x:40+i*420,y:y5+40,width:374,layout:"vertical"});TopCard(w,c)});
{const w=Fr(B,{name:"Settings code line",x:1300,y:y5+40,width:374,layout:"vertical"});Notice(w,{glyph:"circle-check",glyphCol:V.mint,title:"Your code worked. Pro is on.",message:"Shown only when Pro arrives while Apple's code sheet, opened from Redeem a code, is open."});Cap(1300,y5+120,"Settings' line when the code sheet opened from its Redeem row brings Pro (the founder's default). Anywhere else Pro arriving is the plain \"Pro is on\" card.",374)}
Done(B);Probs(B);

// ---- 6 and 7 on a second board: the summary's numbers and the contrast pairs
const B2=Screen("00b Board, the summary's numbers and the contrast pairs",1900,-3200,{w:1100,h:1000,fill:"#0E0E0E"});
T(B2,40,32,"Summary numbers and contrast",br(700,28,1.2),"#FFFFFF");
T(B2,40,100,"6. The summary's numbers: three tiles at Large, three rows at accessibility sizes (one element: 9 takes, 42 minutes on camera, 3 scripts)",jk(700,15,1.3),"#FFFFFF",{width:1000,textGrowth:"fixed-width"});
{const w=Fr(B2,{name:"tiles at Large",x:40,y:150,width:382,layout:"vertical",padding:0});MonthTiles(w);SZ="AX3";const w2=Fr(B2,{name:"rows at AX3",x:480,y:150,width:382,layout:"vertical"});MonthTiles(w2);SZ="L";
 TW(B2,40,280,382,"Under a minute on camera the middle tile reads \"40\" / \"seconds on camera\"; singulars: 1 take, 1 minute on camera, 1 script.",jk(500,12,16/12),V.t2)}
T(B2,40,450,"7. Contrast (WCAG 2.x, composited; scripts/contrast.py)",jk(700,15,1.3),"#FFFFFF");
const CR=[["17.40","camText on camBg (titles, sheet words)"],["11.16","camText2 on camBg (bodies, lines)"],["12.74","camText2 on black (Settings footer, version)"],["9.86","camText on camControl over camBg (notice titles, tiles)"],["6.89","camText2 on camControl over camBg (notice messages)"],["9.09","camText2 on camControl over black (Settings restore line)"],["9.39","accent on camBg (Redeem, Restore, Open, text buttons, outlined tag letters)"],["11.33","accent on black (the gear, Back)"],["8.54","accentInk on accent (primary buttons, filled tag)"],["5.32","outlined tag's outline vs a camControl tile over camBg (non-text, needs 3)"],["11.28","Increase Contrast: accent high contrast on camBg"],["5.32","mint disc vs camBg (non-text, needs 3)"],["4.84","accentInk check on the mint disc (non-text, needs 3)"],["5.89","Get Pro on the camera notice, a white wall under Darkness 60% (worst case)"],["10.91","white words on the camera notice, the same worst case"],["7.52","accent Get Pro on the system Form row (#2C2C2E)"]];
CR.forEach((c,i)=>{const y=490+i*26;T(B2,40,y,c[0],jk(700,13,1.3),V.acc);T(B2,110,y,c[1],jk(500,13,1.3),"#FFFFFF")});
TW(B2,40,490+CR.length*26+16,1000,"Every text pair passes 4.5 : 1; every non-text pair passes 3 : 1. camText3 (4.47 on camBg) carries no text on these screens. Disabled controls (45%) are exempt and each has a visible reason beside it.",jk(500,12,16/12),V.t2);
Done(B2);Probs(B2);
