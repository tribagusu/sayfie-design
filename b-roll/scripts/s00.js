const B=(function(){Get((n,c)=>{c.skipChildren();if(n.name.startsWith("00 Board"))Delete(n.id)});return Insert(document,{type:"frame",name:"00 Board: B-Roll, the screens, the new parts and their states",x:0,y:-2600,width:2844,height:2400,fill:V.blk,layout:"none",clip:true,placeholder:true})})();
T(B,40,32,"B-Roll (slice 14): the screens, the new parts and their states",br(700,28),V.t1,{name:"board title"});
TW(B,40,74,2760,"Drawn at the Edit page's round 5 scale on the XR (414 x 896): black page, camBg pane, camControl faces, radius 4 (3 on marks, 0 on pictures), 44 pt to the touch, no new token. The words are ux.md section 6's. 1 pt = 2 px in this export.",jk(500,13,1.35),V.t2,{name:"board note"});
// ---- row 1: the six screens (copies of the exported frames)
const SC=[["12a","Placed, filling the empty area"],["12b","Placed, no empty area (Original)"],["12c","The page: a Full and a Placed block"],["12d","Adding a video"],["12e","Couldn't add (iCloud)"],["12f","Empty"]];
SC.forEach((q,i)=>{const x=40+i*470;T(B,x,124,q[0]+"  "+q[1],jk(700,15),V.t1,{name:"screen label "+q[0]});const id=Get(n=>n.name.startsWith(q[0]+" ")?n.id:undefined)[0];if(id)Copy(id,B,{x,y:156,name:q[0]+" (copy on the board)"});else Print("PROB missing screen",q[0])});
// ---- row 2: the parts
function Col(x,name,w){return Fr(B,{name,x,y:1112,width:w,layout:"vertical",gap:30})}
function Head(c,t){Tx(c,t,br(600,20),V.acc,{name:"column head"})}
function Item(c,title,note,o){o=o||{};const f=Fr(c,{name:"item "+title,width:"fill_container",layout:"vertical",gap:8});Tx(f,title,jk(700,13),V.t1,{name:"label"});if(note)TxW(f,note,jk(500,12,1.4),V.t2,{name:"note"});
 return Fr(f,{name:"sample",width:"fill_container",layout:o.row?"horizontal":"vertical",gap:o.gap!=null?o.gap:12,alignItems:o.row?"center":"start"})}
function Panel(p,h,name,fill){return Fr(p,{name:name||"pane panel (camBg, 414 wide)",width:414,height:h,fill:fill||V.camBg,layout:"none",clip:true})}
function Cap(p,x,y,t){return T(p,x,y,t,jk(600,11),V.t2,{name:"caption "+t})}

// A: the Layout row
const A=Col(40,"A: the Layout row",640);Head(A,"The Layout row (decisions 1, 2, 4)");
let it=Item(A,"Open row, Full chosen (the default, no screen of its own)","The first row under the header. The segmented control 166 x 30, right-aligned with the steppers (its right edge 12 in); the line under it 12 camText2, 4 below. Full: Starts and Length follow. Row 49 (header and hairline) + 7 + 30 + 4 + 16 + 8 + 28 + 8 + 28 + 8 = 186.");
(function(){const p=Panel(it,201);OpenRow(p,8,Object.assign({},B2,{detail:"0:20 to 0:25 · 5 sec · Photo"}),{layout:"full"})})();
it=Item(A,"The segmented control, both states (3x)","2 pt inset on a camControl face, radius 4; the chosen half white (radius 3) with the glyph and the word #1A1A1A Bold 13; the other camText SemiBold 13 (not camText2: on the row's doubled face, #656565, camText2 is 4.37 : 1; camText is 5.83). Glyph 14, gap 5, centred in each 80 pt half. Each half 44 tall to the touch.",{gap:16});
(function(){[["full","Full chosen"],["placed","Placed chosen"]].forEach(q=>{const r=Fr(it,{name:"state "+q[1],layout:"vertical",gap:6});Cap(r,0,0,q[1]+" (1x)");const p1=Fr(r,{name:"1x on the row face",fill:V.ctl,cornerRadius:4,padding:8});Segmented(p1,q[0]);
 Cap(r,0,0,q[1]+" (3x)");const k=3,f=Fr(r,{name:"segmented 3x",width:166*k,height:30*k,fill:V.ctl,cornerRadius:4*k,gap:2*k,padding:2*k});
 [["full",W.full],["placed",W.placed]].forEach(z=>{const on=z[0]===q[0],col=on?"#1A1A1A":V.t1;const s=Fr(f,Object.assign({name:"seg "+z[1],width:"fill_container",height:"fill_container",cornerRadius:3*k,gap:5*k,justifyContent:"center",alignItems:"center"},on?{fill:"#FFFFFF"}:{}));Glyph(s,14*k,z[0],col);Tx(s,z[1],jk(on?700:600,13*k),col)})})})();
it=Item(A,"The two glyphs on a 24 grid (SF Symbols: rectangle.fill and pip.fill)","Full: a filled frame 21 x 15 at (1.5, 4.5), radius 2.5. Placed: the same frame as a 2 pt stroke inside, with a filled box 8.5 x 6 at (10.5, 10), radius 1, in its lower right. Drawn 14 in the segmented control, 12 on a track block (camText, 13.58 : 1 on a block).",{row:true,gap:28});
(function(){[["full","Full"],["placed","Placed"]].forEach(q=>{const g=Fr(it,{name:"glyph "+q[1],layout:"vertical",gap:8,alignItems:"center"});const box=Fr(g,{name:"grid 72",width:72,height:72,fill:"#FFFFFF0D",layout:"none"});Glyph(box,72,q[0],V.t1,{x:0,y:0});Cap(g,0,0,q[1]+" 72 (3x)")});
 const sm=Fr(it,{name:"glyphs at size",layout:"vertical",gap:10});[14,12].forEach(z=>{const r=Fr(sm,{name:"at "+z,gap:10,alignItems:"center"});Glyph(r,z,"full",V.t1);Glyph(r,z,"placed",V.t1);Tx(r,z+" pt",jk(600,11),V.t2)})})();
it=Item(A,"Size and Fill the empty area: the visible alternatives to pinch and drag","Size: the compact stepper (120 wide, value 56), steps of 10%, 100% the largest in the item's shape; (+) camText3 at 100%, (-) camText3 at the smallest (a quarter of the frame's shorter side; 38% for the latte photo in Original). Fill the empty area: a small button 30 high, square-dashed 14 + 13 SemiBold (SF rectangle.dashed), disabled (camText3) while the item already fills the area.",{gap:10});
(function(){const p=Panel(it,236);const rows=[["100%",{vw:56,plusOff:true},"largest, (+) off"],["50%",{vw:56},"both on"],["38%",{vw:56,minusOff:true},"smallest, (-) off"]];
 rows.forEach((q,i)=>{const y=12+i*36;T(p,16,y+5,W.size,jk(600,13),V.t1,{name:"label"});const st=Stepper(p,q[0],q[1]);Update(st,{x:166,y});Cap(p,298,y+7,q[2])});
 SmallBtn(p,W.fill,"square-dashed",{pos:{x:16,y:124}});Cap(p,196,133,"enabled: a drag left the area");SmallBtn(p,W.fill,"square-dashed",{off:true,pos:{x:16,y:162}});Cap(p,196,171,"disabled: it already fills it (12a)");
 TW(p,16,202,382,"With no usable empty area the button is hidden and the Frame line takes its place (12b).",jk(500,12,1.35),V.t2,{name:"note"})})();

// B: the track
const Bc=Col(720,"B: the track",660);Head(Bc,"The b-roll lane (decisions 3 and 5)");
it=Item(Bc,"A block at each width (2x): Full as approved, Placed with the glyph","Content keeps to the visible leading edge: the 20 x 18 thumbnail 2 in, the number Bold 12 4 after it, the glyph 12 4 after the number (y 5). Placed drops the thumbnail first, then the number; the glyph stays down to 24 pt. At the default 32 pt a second the shortest item (1 s) is 32 pt, so every block shows its layout.",{gap:14});
(function(){const k=2;[[80,"60 pt and wider"],[50,"40 to 60"],[32,"24 to 40"],[20,"under 24"]].forEach(q=>{const r=Fr(it,{name:"width "+q[1],width:"fill_container",height:22*k+8,layout:"none"});Cap(r,0,14,q[1]+" ("+q[0]+" pt)");
 BBlock(r,{x:150,y:4,w:q[0]*k,k,n:1,img:IMG.beans});BBlock(r,{x:150+q[0]*k+40,y:4,w:q[0]*k,k,n:2,img:IMG.latte,placed:true})});
 const lg=Fr(it,{name:"legend",width:"fill_container",height:16,layout:"none"});Cap(lg,150,0,"Full (block 1)");Cap(lg,150+160+40,0,"Placed (block 2)")})();
it=Item(Bc,"The selected Placed block (2x)","As approved: the 2 pt white ring 3 out at the sides and 2 above and below (radius 4), saffron handles 14 x 26 with a 2 x 12 accentInk grip; the content and the glyph unchanged inside it.");
(function(){const k=2,r=Fr(it,{name:"selected sample",width:"fill_container",height:60,layout:"none"});BBlock(r,{x:60,y:8,w:150*k,k,n:2,img:IMG.latte,placed:true});SelRing(r,60,8,150*k,k)})();
it=Item(Bc,"The adding block (2x and 1x)","Stripes of camControl on black at 45 degrees (2.5 wide, every 6), a 1 pt camText3 edge (4.43 : 1 on black), radius 3, nothing inside. It acts as a neighbour: it cannot be selected or moved. Its length is the item's, or 4 s (or the free stretch, if shorter) until a downloading video's length is known.");
(function(){const r=Fr(it,{name:"adding samples",width:"fill_container",height:96,layout:"none"});Hatch(r,0,0,320,44,2);Cap(r,336,15,"2x");
 const L=Fr(r,{name:"lane at 1x",x:0,y:58,width:414,height:30,fill:V.blk,layout:"none",clip:true});Hatch(L,208,4,206,22,1);Rc(L,205,0,4,30,"#000000",1,{name:"playhead edge"});Rc(L,206,0,2,30,"#FFFFFF",0,{name:"playhead"});Cap(r,424,66,"1x, from the playhead (12d)")})();
it=Item(Bc,"The page's lane (12c, 1x): Full blocks carry no mark, the exception does","Thin bars in other panes show no layout (they are inert). VoiceOver: \"B-roll 2, photo, placed, 0:20 to 0:25\".");
(function(){const r=Fr(it,{name:"page lane crop",width:414,height:92,fill:V.blk,layout:"none",clip:true});Track(r,0,{tp:22,cap:"full",brl:"full",items:[B1,B2]})})();

// C: the preview
const Cc=Col(1440,"C: the preview",640);Head(Cc,"On the preview (decision 4)");
it=Item(Cc,"The selection box (3x, over a light picture)","Cover's box round the selected Placed item while the pane is open: 1.5 pt white inside the item's edge, a 1 pt black edge outside it (21 : 1, so it holds on light pictures), four 8 pt white knobs with the same black edge, centred on the corners. Inert: a touch anywhere on the preview moves or resizes the item. Nothing is drawn with the pane closed.");
(function(){const k=3,r=Fr(it,{name:"selection box 3x",width:600,height:250,fill:V.blk,layout:"none",clip:true});Pic(r,0,0,600,250,IMG.latte,{name:"a light picture (the latte photo)"});SelBox(r,60,40,300,170,k)})();
it=Item(Cc,"While a finger is down: the usable empty area, dashed (1x)","Drawn only while a drag or pinch is on the preview: a 1 pt camText3 outline, dashes 4 and gaps 3, round the usable empty area, the snap target made visible. Here B-roll 2, placed earlier as a box in its own shape, is dragged toward the area: an edge within 8 pt snaps it to fill the area (a light haptic); dragged on past, it goes back to the shape and size it had when the drag started. Frame's thirds are not drawn.");
(function(){const r=Fr(it,{name:"stage crop 1x",width:414,height:316,fill:V.blk,layout:"none",clip:true});SquareStage(r,{x:57,y:8,size:300,broll:"drag",drag:{x:112,y:56,w:150,h:100},dashed:true,selRect:{x:112,y:56,w:150,h:100},words:"every bean by hand.",hi:2,fs:14})})();
it=Item(Cc,"The dashed outline (4x detail)","Stroke 1 pt camText3 (4.43 : 1 on black), butt caps, the dash pattern restarts at each corner.");
(function(){const r=Fr(it,{name:"dash detail",width:600,height:150,fill:V.blk,layout:"none",clip:true});Dashed(r,20,15,400,120,{k:4});Cap(r,436,66,"100 x 30 pt at 4x")})();

// D: rows
const D=Col(2160,"D: rows",640);Head(D,"Rows in the pane (decision 5)");
it=Item(D,"Adding a video (12d)","A plain 48 pt row in its place in time order: the thumbnail once the file is here, \"Adding… 40%\" 12 camText2, a 2 pt bar along the row's foot (x 8 to 374, camLine track, accent fill, radius 1), the trash replaced by x 16 camText2 (\"Stop adding B-roll 3\"). Add from Photos and ✓ dimmed meanwhile; a photo shows this only past 0.5 s.");
(function(){const p=Panel(it,64);Row(p,8,{n:3,img:IMG.shop,title:"B-roll 3"},{detail:W.adding(40),x:true,progress:0.4})})();
it=Item(D,"Downloading from iCloud","The same row with the placeholder tile (photo.on.rectangle 16 camText on camControl) until the file arrives, and \"Downloading from iCloud… 40%\". The block on the lane is 4 s until the length is known.");
(function(){const p=Panel(it,64);Row(p,8,{n:3,title:"B-roll 3"},{placeholder:true,detail:W.downloading(40),x:true,progress:0.4})})();
it=Item(D,"Couldn't add: the three messages","No face (a camControl face means the selected, open row). A warning tile (exclamationmark.triangle 16 camText on camControl) in the thumbnail's place, the message 13 SemiBold camText (292 wide), x as Dismiss. Try again (13 SemiBold accent text button, 30 drawn, 44 hit) only where waiting or freeing space can fix it. Not part of the draft: ✓ works; it goes when dismissed, on the next add or when the pane closes.",{gap:8});
(function(){[[W.failCloud,true],[W.failSpace,true],[W.failVideo,false]].forEach(q=>{const p=Panel(it,10);const f=FailRow(p,4,q[0],{retry:q[1]});Update(p,{height:hOf(f)+8})})})();
it=Item(D,"No free stretch (a note, no screen)","Add from Photos disabled as Start here is (face kept, glyph and label camText3), the approved line under it, 12 camText2, read by VoiceOver as the button's hint.");
(function(){const p=Panel(it,96);AddBtn(p,12,"disabled");TW(p,16,56,382,W.noStretch,jk(500,12,1.35),V.t2,{name:"no free stretch line"})})();
// fit the board to its columns
(function(){let m=0;[A,Bc,Cc,D].forEach(c=>{const b=bOf(c);m=Math.max(m,b.y+b.height)});Update(B,{height:Math.ceil(m+60)})})();
Done(B);Probs(B);
