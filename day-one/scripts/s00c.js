// 00b Board: the composition rules, the line in the five styles, the strip, the Take row, Copied, the field at its limit, no space, the preview error
// 00b Board: the parts (an extra export, so 00-board stays at 2x)
const B=(function(){Get((n,c)=>{c.skipChildren();if(n.name.startsWith("00b Board"))Delete(n.id)});return Insert(document,{type:"frame",name:"00b Board: the composition, the line styles, the strip and the small parts",x:4200,y:-4400,width:2800,height:960,fill:V.blk,layout:"none",clip:true,placeholder:true})})();
const y5=24;
// D: the composition
Head(B,BX,y5,"The composition: pixels in the video, one compositor for the preview and the export (ux.md 7.3)");
[["Large label, the part's first 1.5 s",{img:IMG.day1,asp:ASPECT.day1,label:{day:"Day 1",date:"28 Sep",size:"large"}}],["Small label under the line (Band)",{img:IMG.face,label:{day:"Day 30",date:"27 Oct",size:"small"},line:{text:CW.lineText,style:"band"}}],["Worst case: the plate over a white frame",{white:true,label:{day:"Day 30",date:"27 Oct",size:"small"},line:{text:CW.lineText,style:"band"}}]].forEach((q,i)=>{const x=BX+i*290;Tx(B,q[0],jk(700,13,1.3),V.t1,{x,y:y5+40,name:"label"});MiniOut(B,x,y5+64,270,Object.assign({name:"output 1080 x 1920 drawn at 0.25: "+q[0]},q[1]))});
Table(B,BX,y5+564,[250,600],[["Part","Rule, in px of a 1080 x 1920 frame (scale with the output's width)"],
 ["Large label","Day N Bricolage Bold 151, the date Jakarta SemiBold 59, centred; plate padding 49 x 27, radius 22; centred at y 384 (20%), or 24 under the line"],
 ["Small label","72 and 42; padding 28 x 18, radius 14; x 49, top 163, or 24 under the line"],
 ["Plate","Black 60%, white words: 5.74 : 1 over a white frame (the worst case), so it reads over any picture"],
 ["The line","A Cover style (CoverTextRenderer), uppercased, 50 px, centred, at most two lines in 90% of the width; top 163 (8.5%, under the platforms' top bar)"],
 ["Split screen","Two halves of 957 px with a 6 px black seam; each picture fills its half (cropped, centre 43% of the height for a portrait part); the bottom half's label 58 px under the seam"],
 ["Waiting half","Black 50% over the picture; its label stays at full strength"],
 ["Mixed shapes","A portrait output: One after the other fits a landscape part whole on black; Split screen fills each half. Both landscape: 1920 x 1080, halves side by side, Day 1 left"]],{name:"composition rules"});
// E: the line in the five styles
const xs=BX+3*290+20;
Tx(B,"LINE AT THE TOP in Cover's five styles (white, the default colour; PRO on Free but Band)",jk(700,13,1.3),V.t1,{x:xs,y:y5+40,name:"label"});
["band","outline","soft","serif","block"].forEach((st,i)=>{const x=xs+i*186;MiniOut(B,x,y5+64,170,{name:"the line in "+st,img:IMG.face,line:{text:CW.lineText,style:st},label:{day:"Day 30",date:"27 Oct",size:"small"}});Tx(B,CW.styles[i]+(i?"  (PRO on Free)":"  (free)"),jk(600,12,1.3),V.t2,{x,y:y5+64+302+8,name:"style name"})});
Note(B,xs,y5+400,900,"One size and one place: no colour, size or position control. Typed live onto the preview. A PRO tile on Free opens Cover's dark Pro sheet on the current frame (“Four more styles with Pro”, “Keep the free style”); the choice stays on Band. Pro chosen, then Pro ends: the export falls back to Band.");
// F: the strip and the small parts
const xf=xs+5*186+30;Tx(B,"A part's strip (382 x 44): the Edit page's trim look, small",jk(700,13,1.3),V.t1,{x:xf,y:y5+40,name:"label"});
(function(){const p=Fr(B,{name:"strip sample panel (black, 414 wide)",x:xf,y:y5+64,width:414,height:150,fill:V.blk,layout:"none"});PartLabel(p,30,"Day 30","27 Oct","0:08 to 0:30 · 22 sec",true);StripC(p,74,{name:"Day 30, the start handle held",total:70,keep:[8.2,30],tile:TH.p,playhead:8.2,held:"start",bubble:"0:08.2"})})();
Note(B,xf,y5+222,414,"Tiles 24.75 x 44 (9:16 frames of the whole source; camControl until loaded). Kept range: a 2 pt white outline above and below; saffron handles 14 x 48 just outside each end (outer corners 4, grip 2 x 14 accentInk; 44 x 60 to the touch), so at the strip's ends they sit in the 16 gutter. Outside the range: black 65%. Playhead: 2 pt white with a 1 pt black edge, on the strip of the part under the time only. Held: the bubble 62 x 22, 5 above the outline; the part's own words fade under it. Day 1: about 12.7 pt a second; a 1 min 10 sec take: 5.5.");
Tx(B,"The Take row: two or more later takes / exactly one",jk(700,13,1.3),V.t1,{x:xf,y:y5+380,name:"label"});
(function(){const p=Fr(B,{name:"take rows panel",x:xf,y:y5+404,width:414,height:120,fill:V.blk,layout:"none"});TakeRowC(p,8,{multi:true});TakeRowC(p,64,{multi:false})})();
Tx(B,"Copy caption, the 2 s after a tap (VoiceOver: “Copied.”)",jk(700,13,1.3),V.t1,{x:xf+450,y:y5+40,name:"label"});
(function(){const p=Fr(B,{name:"copied panel (camBg)",x:xf+450,y:y5+64,width:414,fill:V.camBg,layout:"vertical",padding:16});Large(p,EW.copied,"check","primary")})();
Tx(B,"The line field at its limit",jk(700,13,1.3),V.t1,{x:xf+450,y:y5+150,name:"label"});
(function(){const p=Fr(B,{name:"field at the limit",x:xf+450,y:y5+174,width:414,height:80,fill:V.blk,layout:"none"});FieldC(p,16,0,382,{text:"Day 1 vs Day 30: my English, one take at a time.",focus:true});T(p,16,46,CW.max,jk(500,12,1.3),V.t2,{name:"48 characters at most."})})();
Tx(B,"Export: not enough space (checked on the tap, before any progress)",jk(700,13,1.3),V.t1,{x:xf+450,y:y5+270,name:"label"});
(function(){const p=Fr(B,{name:"no space (the sheet's failed layout)",x:xf+450,y:y5+294,width:414,fill:V.camBg,layout:"vertical",padding:16,gap:12});TxW(p,EW.failTitle,br(600,20,1.2),V.t1);TxW(p,"There isn't enough space on this iPhone. This video needs about 40 MB free.",jk(500,14,1.35),V.t1);Large(p,EW.ok,null,"primary")})();
Tx(B,"The stage when the preview can't be made (outline: board only)",jk(700,13,1.3),V.t1,{x:xf+450,y:y5+500,name:"label"});
(function(){const p=Fr(B,{name:"preview error (stage sample; the 1 pt camLine outline is a board aid, not in the app)",x:xf+450,y:y5+524,width:414,height:200,fill:V.blk,layout:"none",stroke:V.cl,strokeWidth:1,strokeAlignment:"inner"});const m=Fr(p,{name:"message",x:57,y:70,width:300,layout:"horizontal",justifyContent:"center"});TxW(m,"Couldn't make the preview. The Day 1 video's file can't be read.",Object.assign(jk(500,15,1.4),{textAlign:"center"}),V.t2)})();
Done(B);Probs(B);Print("board part 3");
