const B=BoardId();
// ---- the grow
Head(B,40,1740,"Opening: the grow (decision 5)");
Note(B,40,1774,1354,"The picture grows from where it sits on the stage to its full-screen place in 0.3 s (ease out) while black fades in round it; the controls fade in at the end (0.25 s). The sound carries on with no gap. Closing is the reverse, the picture shrinking into the stage; in landscape it always cross-fades (the page is portrait). Reduce Motion: a 0.2 s cross-fade, no growth.");
const gy=1880;
const G1=Fr(B,{name:"G1 The page at 0:10, playing (the tap)",x:40,y:gy,width:414,height:896,fill:V.blk,layout:"none",clip:true});EditPage(G1,10.5,{tap:true});
const G2=Fr(B,{name:"G2 Halfway",x:510,y:gy,width:414,height:896,fill:V.blk,layout:"none",clip:true});const st=EditPage(G2,10.5);
Rc(G2,0,0,414,896,"#00000080",null,{name:"black fading in (50% at halfway)"});
const m={x:st.x/2,y:(st.y+80)/2,w:(st.w+414)/2,h:(st.h+736)/2};Picture(G2,m,{take:true,caption:C_BOOK,video:[1080,1920]},1);
const r3=FullScreen(B,{name:"G3 Full screen, the controls fading in",x:980,y:gy,G:Geo(414,896,XR_P,R916),take:true,caption:C_BOOK,video:[1080,1920],controls:true,t:"0:10",frac:10.5/70,glyph:"pause",home:true});
[["1  The page (0 s)","Playing at 0:10. The tap on Full screen at the playback row's right (the circle marks the touch; it is not drawn in the app)."],["2  Halfway (0.15 s)","The picture at "+[m.x,m.y,m.w,m.h].map(v=>f2(v)).join(", ")+" (x, y, w, h), between the stage's 75.4, 92, 263.3 x 468 and full screen's 0, 80, 414 x 736; black at 50% over the page."],["3  Full screen (0.3 s, then 0.25 s)","At its place, Pause because it plays; the controls fade in (drawn at the end). VoiceOver focus moves to Pause."]].forEach((q,i)=>{const x=40+i*470;Lbl(B,x,gy-32,q[0]);Note(B,x,gy+908,414,q[1])});
Print("board b",JSON.stringify(m));
