const B=BoardId();const Y=3060;
Head(B,40,Y,"The parts");
// ---- A: the band, portrait and landscape
Sub(B,40,Y+44,"The band, portrait (F2's bottom, 2x)");
const GP=Geo(414,896,XR_P,R916),OP={take:true,caption:C_SISTER_916,video:[1080,1920],controls:true,t:"0:24",frac:24/70,glyph:"play",home:true};
const ay=Y+72,ary=726;Crop(B,40,ay,Object.assign({},OP,{G:GP}),0,ary,414,170,2,"band portrait 2x");
[[750,"750  the scrim starts (0%), black 55% from 774"],[774,"774  the band: the scrubber row 774 to 818, the rail at 796"],[816,"816  the frame's bottom (the band overlaps it by 42)",-12],[818,"818  the playback row 818 to 862: time at x 16, play centred at 207",10],[862,"862  the safe area's bottom; the home indicator at 882"]].forEach(l=>{const yy=ay+(l[0]-ary)*2;Rc(B,40,yy-0.75,828,1.5,V.acc,null,{name:"band line "+l[0]});T(B,880,yy-8+(l[2]||0),l[1],jk(600,11),V.acc,{name:"band label "+l[0]})});
Note(B,40,ay+352,1180,"Across: 16 pt gutters. The rail runs x 16 to 398 (382), the knob's centre travels 25 to 389 (UISlider's inset of half the knob), the played part from 16 to the knob. The scrubber's target is its whole row inside the gutters, 382 x 44 (x 16 to 398); a touch anywhere on it moves the knob there and drags from there. The time is SemiBold 13 (position) and Medium 13 (\" / 1:10\"), both camText, tabular, vertically centred in its 44 row. Nothing at the right, because Close closes.");
Sub(B,40,ay+420,"The band, landscape (F4b's bottom, 1x)");
const GL=Geo(896,414,XR_L,R169),by=ay+448,bry=260;Crop(B,40,by,{G:GL,take:true,caption:C_SISTER_169,video:[1920,1080],controls:true,outline:true,t:"0:24",frac:24/70,glyph:"play",home:true},0,bry,896,154,1,"band landscape 1x");
[[281,"281  the scrim starts"],[305,"305  the band: the scrubber row 305 to 349"],[349,"349  the playback row 349 to 393"],[393,"393  the safe area's bottom (inset 21)"]].forEach(l=>{const yy=by+(l[0]-bry);Rc(B,40,yy-0.75,896,1.5,V.acc,null,{name:"band line "+l[0]});T(B,948,yy-8,l[1],jk(600,11),V.acc,{name:"band label "+l[0]})});
Note(B,40,by+166,1180,"The same rows, only wider: x 64 to 832 (the 48 pt side insets plus 16). The rail and the scrubber's target 768 wide, the time at x 64, play centred at 448. Close at (64, 8), aligned with the time's left edge.");
// ---- B: Close and the glyphs
const bx=1300;Sub(B,bx,Y+44,"Close on its disc (3x and 1x)");
[["over white","#FFFFFF",null,"camText on the scrim over white: 4.74 : 1"],["over black","#000000",null,"21 : 1, the disc does not show"],["over the coffee photo","#000000",IMG.beans,"the disc holds over any picture"]].forEach((q,i)=>{const x=bx+i*156;const f=Fr(B,{name:"Close "+q[0]+" 3x",x,y:Y+72,width:132,height:132,fill:q[1],clip:true,layout:"none"});if(q[2])Pic(f,0,0,132,132,q[2],{name:"photo"});Close(f,0,0,3);
 const g=Fr(B,{name:"Close "+q[0]+" 1x",x:x+44,y:Y+216,width:44,height:44,fill:q[1],clip:true,layout:"none"});if(q[2])Pic(g,0,0,44,44,q[2],{name:"photo"});Close(g,0,0,1);
 TW(B,x,Y+268,140,q[0]+": "+q[3],jk(500,11,1.35),V.t2,{name:"close note"})});
Note(B,bx,Y+316,700,"44 x 44 target; the disc 32 (scrim, black 55%) centred in it; xmark 15 semibold, camText. Portrait at (16, 48) on the XR, landscape at (64, 8): the safe area's top left, 16 in.");
Sub(B,bx,Y+380,"Play, Pause, Play again (3x)");
[["play","play.fill"],["pause","pause.fill"],["again","arrow.counterclockwise"],["play","play.fill, disabled"]].forEach((q,i)=>{const x=bx+i*156;const f=Fr(B,{name:"glyph "+q[1]+" 3x",x,y:Y+408,width:132,height:132,fill:V.blk,layout:"none"});Glyph(q[0],f,22,22,26,i===3?V.t3:V.t1,3);
 T(B,x,Y+548,q[1]+(i===3?" (camText3)":""),jk(600,11),V.t2,{name:"glyph note"})});
Note(B,bx,Y+572,700,"SF Symbols at 26 pt, semibold, in a 44 x 44 target (the page's row uses 20). Play while paused, Pause while playing, Play again at the kept end; disabled (camText3) while loading. The swap is the symbol's replace transition.");
// ---- C: the scrubber
const cx=2040;Sub(B,cx,Y+44,"The scrubber (1x; left half over white under the scrim, right over black)");
[["idle, 0:24","idle",24/70],["held: rail 4, knob 24","held",24/70],["disabled (loading): camLine rail, camText3","disabled",24/70],["at the kept end","idle",1]].forEach((q,i)=>{const y=Y+72+i*76;T(B,cx,y,q[0],jk(600,11),V.t2,{name:"scrub label"});
 const f=Fr(B,{name:"scrubber "+q[0],x:cx,y:y+18,width:414,height:44,fill:V.blk,clip:true,layout:"none"});Rc(f,0,0,207,44,"#737373",null,{name:"white under the scrim (#737373)"});Scrub(f,16,398,0,q[2],q[1],1)});
Sub(B,cx,Y+392,"The knob, idle and held (3x)");
[["idle: knob 18, rail 2","idle"],["held: knob 24, rail 4","held"]].forEach((q,i)=>{const x=cx+i*390;const f=Fr(B,{name:"knob "+q[1]+" 3x",x,y:Y+420,width:360,height:132,fill:"#737373",clip:true,layout:"none"});Scrub(f,0,120,0,0.5,q[1],3);T(B,x,Y+560,q[0],jk(600,11),V.t2,{name:"knob note"})});
Note(B,cx,Y+584,764,"Rail 2 (4 while held), radius half its height. Played part camText; the rest scrubRail (white 30%, a local constant like the page slider's white 20%). Knob 18 white with the page's shadow (black 20%, y 2, blur 8), 24 while held (0.15 s). Disabled: the rail camLine, the played part and the knob camText3, no shadow.");
// ---- D: timing
Sub(B,bx,Y+700,"Timing");
Table(B,bx,Y+726,[300,1164],[["What","How"],["The controls hide","3 s after the last touch while playing; a 0.25 s fade (kept with Reduce Motion). Never while paused, at the end, or with VoiceOver or Switch Control"],["Open","The grow 0.3 s ease out, black fading in; then the controls fade in 0.25 s. Reduce Motion: a 0.2 s cross-fade"],["Close","The shrink into the stage 0.3 s ease in out, the controls fading out over its first 0.15 s. Landscape and Reduce Motion: a 0.2 s cross-fade"],["Swipe down","The picture follows the finger and scales to 90% at 200 pt; the black fades to 50%. Released past 100 pt or flicked faster than 800 pt/s: it closes; otherwise it springs back"],["The knob held","Grows 18 to 24 and the rail 2 to 4 in 0.15 s; back on release"],["The spinner","Shows 0.5 s after loading starts, so a quick seek never flashes it"]],{name:"timing table"});
let mb=0;Get(B,(n,c)=>{if(c.depth===1){mb=Math.max(mb,c.bounds.y+c.bounds.height)}if(c.depth>=1)c.skipChildren()});Update(B,{height:Math.ceil(mb+60)});Done(B);Print("board d",Math.ceil(mb+60));
