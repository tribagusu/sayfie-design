const b=board("11-transitions-board",12700,"Switching modes","Tap the Listen toggle (last bar item, x = width - 60): inactive in Script, active in Listen. On: the toggle fills with accent and the Listen dock rises from below the screen edge, 0.25 s ease-in-out. Off: the dock goes down below the edge, 0.2 s ease-in-out. The dock rises as one stack with the voice chip, the AI voice bar and the fade above it. The text view never moves. Reduce Motion: nothing slides, the stack crossfades in place in 0.2 s.");
const scale=1200;
const kids=(id)=>{const m={};Get(id,(n,c)=>{if(c.depth===1){c.skipChildren();m[n.name]={id:n.id,y:n.y}}});return m};
const firstChild=(id,name)=>{let r=null;Get(id,(n,c)=>{if(c.depth===1){c.skipChildren();if(n.name===name&&!r)r=n.id}});return r};
// A mid-move frame: the Listen screen with the bottom stack pushed down by `frac` of its travel, Save / credits / Record at the given opacities.
const mid=(parent,label,note,frac,saveOp,credOp,recOp,toggle)=>{
  const c=Insert(parent,{type:"frame",name:"Column "+label,layout:"vertical",gap:10,width:402});
  Insert(c,T(label,{name:"Label",textGrowth:"fixed-width",width:"fill_container",fontSize:20,fontWeight:"700",fill:"$camText"}));
  Insert(c,T(note,{name:"Note",textGrowth:"fixed-width",width:"fill_container",fontSize:14,lineHeight:1.4}));
  const fr=Copy(SC["05-listen-paused"],c,{name:"Screen"});const k=kids(fr);
  const travel=874-k["Fade"].y;const dy=Math.round(travel*frac);
  for(const nm of ["Fade","Voice chip","Dock","Home area"])Update(k[nm].id,{y:k[nm].y+dy});
  Update(k["Credits chip"].id,{opacity:credOp});
  Copy(firstChild(SC["02-script"],"Save"),fr,{name:"Save (crossfading)",opacity:saveOp});
  Copy(firstChild(SC["02-script"],"Record"),fr,{name:"Record (fading)",opacity:recOp});
  if(toggle==="inactive"){Delete(k["Listen toggle"].id);Copy(firstChild(SC["02-script"],"Listen toggle"),fr,{name:"Listen toggle"});}
  return travel};
const ruler=(tl)=>{const ru=Insert(tl,{type:"frame",name:"Ruler",width:480,height:16,layout:"none"});[0,0.1,0.2,0.3,0.4].forEach(t=>Insert(ru,T(t===0?"0 s":String(t),{name:"Tick "+t,x:Math.min(t*scale,456),y:0,fontSize:12,fill:"$camText3"})))};
const timeline=(parent,heading,lanes,foot)=>{const tl=Insert(parent,{type:"frame",name:"Timeline "+heading,layout:"vertical",gap:14,width:540,padding:[40,0,0,0]});
  Insert(tl,T(heading,{name:"Heading",fontSize:20,fontWeight:"700",fill:"$camText"}));ruler(tl);
  for(const [label,a,d,color,note] of lanes){const l=Insert(tl,{type:"frame",name:"Lane "+label,layout:"vertical",gap:4,width:"fill_container"});Insert(l,T(label+":  "+note,{name:"Lane label",textGrowth:"fixed-width",width:520,fontSize:13,fill:"$camText"}));const tr=Insert(l,{type:"frame",name:"Track",width:480,height:14,layout:"none",fill:"#262626",cornerRadius:4});Insert(tr,{type:"rectangle",name:"Span",x:a*scale,y:0,width:Math.max(3,d*scale),height:14,cornerRadius:4,fill:color})}
  Insert(tl,T(foot,{name:"Foot",textGrowth:"fixed-width",width:"fill_container",fontSize:14,lineHeight:1.4}));return tl};
// Row 1: Script to Listen
const r1=row(b,"Script to Listen",40);
col(r1,"t = 0, Script","Listen toggle inactive (glass, white glyph). The tap.",SC["02-script"]);
const tr1=mid(r1,"t = 0.125 s, halfway","Ease-in-out midpoint: the stack sits half its travel below its place. Save and the credits chip crossfade in place; Record is almost gone. Text colours (end values shown) change in 0.2.",0.5,0.35,0.65,0.1,"active");
col(r1,"t = 0.25 s, Listen","Listen toggle active (accent, accentInk glyph). Paused on the sentence that held the caret, or the first visible one.",SC["05-listen-paused"]);
timeline(r1,"Script to Listen (toggle on)",[
 ["Listen toggle turns on",0,0.15,"$accent","0 to 0.15, glass to accent, glyph camText to accentInk"],
 ["Save out, credits chip in",0,0.2,"$accent","0 to 0.2, crossfade in place"],
 ["Record fades out",0,0.15,"$recFace","0 to 0.15 (the rising dock passes its place)"],
 ["Keyboard goes down (if open)",0,0.25,"#8E8E93","system timing; page scroll compensates so the text keeps its screen position"],
 ["Dock rises from below the screen edge",0,0.25,"$accent","0 to 0.25, ease-in-out; voice chip, AI voice bar and fade ride with it ("+tr1+" pt travel here)"],
 ["Words line fades to 0 (keeps its space)",0,0.15,"#8E8E93","0 to 0.15"],
 ["Text view",0,0,"$camText","never moves; colours only (current sentence white, others camText2) in 0.2"]],
 "Travel = screen height minus the top of the stack (the top of the fade), so the stack starts fully off screen: "+tr1+" pt in 05, more with the AI voice bar (06a). The same 0.25 s for any travel.");
// Row 2: Listen to Script
const r2=row(b,"Listen to Script",40);
col(r2,"t = 0, Listen","Listen toggle active. The tap: playback pauses at once.",SC["05-listen-paused"]);
mid(r2,"t = 0.1 s, halfway","Ease-in-out midpoint of 0.2 s: the stack is half way below the edge. The toggle is back to glass; Save and the credits chip crossfade; Record starts to fade in.",0.5,0.5,0.5,0.05,"inactive");
col(r2,"t = 0.25 s, Script","Listen toggle inactive. No keyboard until the user taps the text.",SC["02-script"]);
timeline(r2,"Listen to Script (toggle off)",[
 ["Playback pauses",0,0,"$camText","at the tap"],
 ["Listen toggle turns off",0,0.15,"$accent","0 to 0.15, accent to glass"],
 ["Dock goes down below the screen edge",0,0.2,"$accent","0 to 0.2, ease-in-out, the same stack"],
 ["Credits chip out, Save in",0,0.2,"$accent","0 to 0.2, crossfade in place"],
 ["Record fades in",0.1,0.15,"$recFace","0.1 to 0.25, once the dock has cleared its place"],
 ["Words line fades in",0.05,0.15,"#8E8E93","0.05 to 0.2"],
 ["Text view",0,0,"$camText","never moves; colours back to camText in 0.2"]],
 "A second tap while the dock moves reverses it from where it is (state-driven animation, no jump, no queue). Reduce Motion: the stack does not slide; it fades in (on) or out (off) in 0.2 s in its final place, and every other lane is the same crossfade.");
Update(b,{placeholder:false});
