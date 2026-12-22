// Full take screens: the picture, the top row, the box, the slot (knob or card), the band and row, Record (ux.md 6.1 to 6.8)
function FullTake(name,x,y,o){o=o||{};const s=Screen(name,x,y);
 Picture(s,o.img||"camera-portrait.png",o.dark==null?0.6:o.dark);
 StatusBar(s);
 if(o.rec)ClockPill(s,207,71,o.clock||"0:12");
 TopRow(s,{chrome:!o.rec,level:o.level,micPressed:o.micPressed});
 const size=o.size||32,bh=o.boxH||(44+3*size+14),bw=o.boxW||255;
 Box(s,{x:398-bw,y:132,w:bw,h:bh,size,ready:!o.rec,scroll:o.scroll,text:o.text,name:o.boxName});
 if(o.notice)Notice(s,550,o.notice,{w:320});
 if(!o.rec)Band(s,690);
 if(o.card)Card(s,o.card);else if(o.knob!==false)Knob(s,207,566,{half:o.rec});
 if(!o.rec)Row(s,o.five?FIVE:FOUR,o.states);
 Controls(s,{main:o.rec?"stop":"record"});
 Home(s);return s}
