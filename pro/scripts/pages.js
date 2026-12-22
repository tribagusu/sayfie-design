// pages.js - slice 12a's Pro moments: the Pro sheets and short pane with Get Pro, the Export sheet, the tags in place, day 31, the take limit, Tight cuts.

// ---- a fitted sheet's parts, padded as DualProSheet / CoverProSheet are built: 16 at the sides, the sentence 4 under the bar, the first button 20 under the content, 8 between buttons, 16 under the last
function Pad(p,pad,name){return Fr(p,{name:name||"padding",width:"fill_container",layout:"vertical",padding:pad})}
function ProSheetBody(c,o){SheetBar(c,{title:o.title});const sp=Pad(c,[4,16,0,16],"sentence (row, camText2)");TxW(sp,o.sentence,ty("row"),V.t2);if(o.extra)o.extra(c);
 const b=Pad(c,[20,16,16,16],"exits: Get Pro (primary, new) over the way to carry on free (secondary, as built), both full width, 8 apart");Update(b,{gap:8});Btn(b,"Get Pro","primary",{});Btn(b,o.exit,"secondary",{})}

// ---- 04 the Dual Pro sheet over the camera (Free)
function DualProScreen(name,x,y){const s=Screen(name,x,y);Camera(s,{dualTag:"filled"});FittedSheet(s,c=>ProSheetBody(c,{title:"Two cameras at once",sentence:"Show your face and what you are talking about, in one take.",exit:"Not now"}),{name:"DualProSheet (fitted, camBg, radius 8)"});return s}

// ---- 04 the Captions short pane with Get Pro (Edit page, Free): ShortPaneBody as built plus Get Pro above Not now
function ShortPaneScreen(name,x,y,o){o=o||{};const s=EditPage(name,x,y,{pane:true});
 const c=Fr(s,{name:"short pane body (ShortPaneBody: padding 14 / 16 / 8; scrolls if taller)",x:0,y:496,width:414,layout:"vertical",padding:[14,16,8,16]});
 TxW(c,"For viewers with the sound off",ty("bar"),V.t1,{name:"headline (bar: Bricolage SemiBold 18)"});Gap(c,6);
 TxW(c,"Sayfie spells every word from your script and times it to your voice.",ty("row"),V.t2,{name:"sentence (row, camText2)"});
 if(o.kept!==false){Gap(c,6);TxW(c,"Your captions on this take are kept. They come back with Pro.",ty("row"),V.t2,{name:"kept line (row, camText2; only when the take holds captions)"})}
 Gap(c,12);Swatches(c,{teaser:true});Gap(c,12);Btn(c,"Get Pro","primary",{name:"Get Pro (new)"});Gap(c,4);
 const nn=Fr(c,{name:"Not now (text button: rowBold accent, 44 tall, as built)",width:"fill_container",height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(nn,"Not now",ty("rowBold"),V.acc);
 Print("INFO short pane body ends at",496+hOf(c),"(the bar's hairline is at 814)");PaneBar(s,"Captions",{tag:"filled"});return s}

// ---- 04 the Cover style sheet with Get Pro (CoverProSheet as built: the four Pro styles on the still, 80 x 142, 12 apart)
function CoverStill(p,style){const c=Fr(p,{name:"still: "+style+" (80 x 142, radius 4; the frame picked, the draft's words in the style)",layout:"vertical",gap:6,alignItems:"center"});
 const f=Fr(c,{name:"cover thumbnail",width:80,height:142,cornerRadius:RMARK,clip:true,layout:"none",fill:{type:"image",url:IMG.face,mode:"cover"}});
 const w=Fr(f,{name:"the words in "+style,x:4,y:20,width:72,layout:"horizontal",justifyContent:"center"});
 if(style==="Outline")Tx(w,"OUR COFFEE STORY",Object.assign(jk(800,8.5,1.1),{textAlign:"center"}),"#FFFFFF",{width:70,textGrowth:"fixed-width",stroke:"#1A1A1A",strokeWidth:0.8,effect:SHADOW(1.5,"#000000CC",0)});
 if(style==="Soft"){const b=Fr(w,{name:"soft pill",padding:[3,6],cornerRadius:8,fill:"#FFFFFFE6"});Tx(b,"Our Coffee Story",Object.assign({fontFamily:"Nunito",fontWeight:"800",fontSize:8.5,lineHeight:1.1},{textAlign:"center"}),"#2E2008",{width:56,textGrowth:"fixed-width"})}
 if(style==="Serif")Tx(w,"Our Coffee Story",Object.assign({fontFamily:"DM Serif Display",fontWeight:"400",fontSize:11,lineHeight:1.05},{textAlign:"center"}),"#FFFFFF",{width:70,textGrowth:"fixed-width",effect:SHADOW(2,"#000000AA",1)});
 if(style==="Block"){const b=Fr(w,{name:"block",padding:[3,5],fill:"#FFFFFF"});Tx(b,"OUR COFFEE STORY",Object.assign(jk(800,8,1.1),{textAlign:"center"}),"#1A1A1A",{width:56,textGrowth:"fixed-width"})}
 Tx(c,style,ty("footnoteStrong"),V.t1,{name:"label (footnoteStrong, camText)"});return c}
function CoverProScreen(name,x,y){const s=EditPage(name,x,y,{pane:true,title:"Take 4"});
 const pb=Fr(s,{name:"Cover pane behind (as built, dimmed): the style tiles",x:16,y:512,width:382,layout:"vertical",gap:10});TxW(pb,"TEXT",jk(600,12,1.3),V.t2);const tl=Fr(pb,{name:"style tiles",width:"fill_container",layout:"horizontal",gap:8});
 ["Band","Outline","Soft","Serif","Block"].forEach((n,i)=>{const t=Fr(tl,{name:"style tile "+n,width:64,height:56,cornerRadius:RAD,fill:V.ctl,layout:"none"},i===0?{stroke:V.acc,strokeWidth:2,strokeAlignment:"inner"}:{});T(t,18,16,"Aa",jk(800,18,1.2),"#FFFFFF");if(i)ProTag(t,"filled",{x:35,y:2})});
 PaneBar(s,"Cover",{apply:true});
 FittedSheet(s,c=>ProSheetBody(c,{title:"Four more styles with Pro",sentence:"Here is how each one looks on the frame you picked.",exit:"Keep the free style",extra:cc=>{const r=Fr(cc,{name:"the four stills (12 apart, centred, 16 under the sentence; one element each: <style> style, image)",width:"fill_container",layout:"horizontal",justifyContent:"center",gap:12,padding:[16,16,0,16]});["Outline","Soft","Serif","Block"].forEach(st=>CoverStill(r,st))}}),{name:"CoverProSheet (fitted)"});return s}

// ---- 05 the Export sheet (ExportSheetView as built): rows on camControl (no separators), then Save to Photos, Share
function Switch(p,on,o){o=o||{};const f=Fr(p,{name:"switch (PaneToggleStyle: 40 x 24 capsule, 20 knob; 44 touch)"+(o.off?" disabled 45%":""),width:40,height:24,cornerRadius:12,fill:on?V.acc:"#FFFFFF33",layout:"none"},o.off?{opacity:0.45}:{});E(f,on?18:2,2,20,20,"#FFFFFF",{name:"knob",effect:SHADOW(2,"#0000004D",1)});return f}
function ExportRow(g,o){const r=Fr(g,{name:"row: "+o.title,width:"fill_container",layout:"horizontal",alignItems:"center",padding:[8,o.sw?12:14,8,14],gap:16});
 const c=Fr(r,{name:"words (min height 52)",width:"fill_container",layout:"vertical",gap:2});const tr=Fr(c,{name:"title row",width:"fill_container",layout:"horizontal",gap:6,alignItems:"center"});
 Tx(tr,o.title,ty("row"),V.t1,{name:"title (row, camText)"});if(o.tag)ProTag(tr,o.tag,{});Fr(tr,{name:"spacer",width:"fill_container",height:1});if(o.value)Tx(tr,o.value,ty("row"),V.t2,{name:"value (row, camText2)"});
 TxW(c,o.detail,ty("captionMedium"),V.t2,{name:"detail (captionMedium, camText2)"});if(o.pro)TxW(c,o.pro,ty("captionMedium"),V.t2,{name:"pro line (captionMedium, camText2)"});
 if(o.sw)Switch(r,o.sw==="on",{off:o.sw==="disabled"});return r}
function ExportSheet(s,o){return FittedSheet(s,c=>{SheetBar(c,{cancel:"Cancel",title:"Export"});const b=Pad(c,[8,16,16,16],"rows and buttons (16 at the sides)");
  const g=Fr(b,{name:"rows group (camControl, radius 8, no separators)",width:"fill_container",layout:"vertical",cornerRadius:RAD,fill:V.ctl});o.rows.forEach(r=>ExportRow(g,r));
  if(o.monthLine){const m=Pad(b,[12,14,0,14],"the month line (new, Welcome Month only: captionMedium camText2, under the rows, 14 in to line up with their words)");TxW(m,o.monthLine,ty("captionMedium"),V.t2)}
  Gap(b,16);Btn(b,"Save to Photos","primary",{icon:"arrow-down-to-line",sym:"arrow.down.to.line"});Gap(b,8);Btn(b,"Share","secondary",{icon:"share",sym:"square.and.arrow.up"});
  if(o.captionsFile){Gap(b,8);Btn(b,"Share captions file","text",{icon:"file-text",sym:"doc.text"});Gap(b,4);TxW(b,"For YouTube and other sites. Upload it with a video saved without captions.",Object.assign(ty("captionMedium"),{textAlign:"center"}),V.t2)}
  if(o.getPro){Gap(b,4);Btn(b,"Get Pro","text",{name:"Get Pro (new, text button: subheadline accent, 44; only when a row differs from Pro)"})}},{name:"Export sheet (fitted, camBg, radius 8)"})}

// ---- 06 the Captions pane as on Pro, in the Welcome Month, with the first-touch line above the bar (NoticeRow inPane as built)
function CaptionsPaneMonth(name,x,y){const s=EditPage(name,x,y,{pane:true,caption:true});
 const c=Fr(s,{name:"Captions pane body (as built, design/edit-page 03a)",x:0,y:496,width:414,layout:"vertical",padding:[12,16,0,16],gap:0});
 const r1=Fr(c,{name:"Captions on this take (switch on)",width:"fill_container",layout:"horizontal",alignItems:"center",gap:12,padding:[0,0,12,0]});const w=Fr(r1,{name:"words",width:"fill_container",layout:"vertical",gap:2});TxW(w,"Captions on this take",jk(500,15,1.3),V.t1);TxW(w,"They show on the take and go into what you export.",jk(500,12,1.3),V.t2);Switch(r1,true);
 R(c,0,0,"fill_container",1,V.cl,null,{name:"hairline",width:"fill_container"});Gap(c,10);TxW(c,"STYLE",jk(600,12,1.3),V.t2);Gap(c,6);Swatches(c,{chosen:0});Gap(c,12);
 ["Customize","Lines"].forEach((l,i)=>{const r=Fr(c,{name:l+" row (camControl, 44)",width:"fill_container",height:44,layout:"horizontal",alignItems:"center",gap:10,padding:[0,14],cornerRadius:RAD,fill:V.ctl});Ic(r,18,i?"list":"sliders-horizontal","#FFFFFF");TxW(r,l,jk(500,15,1.3),V.t1);if(i)Tx(r,"23 lines",jk(500,14,1.3),V.t2);Ic(r,14,"chevron-right",V.t2);if(!i)Gap(c,8)});
 // the notice stands just above the bar over the body's end: camBg behind, 8 above and below, camControl face radius 4, 16 in, 14 inside
 const nb=Fr(s,{name:"notice above the bar (TakeView+Pane: NoticeRow inPane, camBg behind, 8 above and below)",x:0,y:0,width:414,layout:"vertical",padding:[8,16],fill:V.camBg});
 const nr=Fr(nb,{name:"NoticeRow inPane (camControl, radius 4, min 40, 14 in; captionMedium camText2; announced; 5 s)",width:"fill_container",layout:"horizontal",alignItems:"center",padding:[11,14],cornerRadius:RMARK,fill:V.ctl});TxW(nr,"PRO tools are open in your Welcome Month, until 15 December.",jk(500,12,16/12),V.t2);
 Update(nb,{y:814-hOf(nb)});PaneBar(s,"Captions",{tag:"outlined",apply:true});return s}

// ---- 07 day 31: the summary sheet (large). o.zero: nothing recorded in the month
function MonthTiles(p,o){const ax=SZ!=="L";const t=Fr(p,{name:ax?"the three numbers as rows (accessibility sizes; one element)":"the three tiles (camControl, radius 8, 8 apart; one element: 9 takes, 42 minutes on camera, 3 scripts)",width:"fill_container",layout:ax?"vertical":"horizontal",gap:8});
 const tiles=[];[["9","takes"],["42","minutes on camera"],["3","scripts"]].forEach(n=>{if(ax){const r=Fr(t,{name:"row "+n[1],width:"fill_container",layout:"horizontal",gap:12,alignItems:"center",padding:[12,14],cornerRadius:RAD,fill:V.ctl});Tx(r,n[0],br(700,px("largeTitle")*0.8,1.1),V.t1,{name:"number"});TxW(r,n[1],ty("footnote"),V.t2,{name:"label"})}
  else{const c=Fr(t,{name:"tile "+n[1],width:"fill_container",layout:"vertical",gap:2,alignItems:"center",padding:[14,6,14,6],cornerRadius:RAD,fill:V.ctl});Tx(c,n[0],br(700,34,1.1),V.t1,{name:"number (largeTitle: Bricolage Bold 34, camText)"});TxW(c,n[1],Object.assign(ty("footnote"),{textAlign:"center"}),V.t2,{name:"label (footnote, camText2, centred)"});tiles.push(c)}});
 if(tiles.length){const mh=Math.max(...tiles.map(hOf));tiles.forEach(c=>Update(c,{height:mh,justifyContent:"start"}))}return t}
function DayOneRow(p){const r=Fr(p,{name:"Day 1 row (camControl, radius 8; Open: text button accent, 44)",width:"fill_container",layout:"horizontal",gap:12,alignItems:"center",padding:SZ==="L"?[8,4,8,8]:[12,12],cornerRadius:RAD,fill:V.ctl},SZ!=="L"?{layout:"vertical",alignItems:"start"}:{});
 Fr(r,{name:"Day 1 still (48, radius 6)",width:48,height:48,cornerRadius:RPIC,fill:{type:"image",url:IMG.first,mode:"cover"},layout:"none"});TxW(r,"Your Day 1 video is kept, in “My First Video”.",ty("row"),V.t1,{name:"words (row, camText)"});
 const o=Fr(r,{name:"Open",height:44,layout:"horizontal",alignItems:"center",padding:[0,12]});Tx(o,"Open",ty("subheadline"),V.acc);return r}
function SummarySheet(s,o){o=o||{};const FH=o.h||896;const sh=LargeSheet(s,{h:FH,name:"summary sheet (large, camBg, radius 8)"});
 const col=Fr(sh,{name:"scrolling body",x:0,y:0,width:414,layout:"vertical",padding:[0,16,0,16]});SheetBar(col,{close:true});
 TxW(col,o.zero?"Your Welcome Month is over":"Your Welcome Month",ty("title"),V.t1,{name:"title (title: Bricolage Bold 28; VoiceOver heading)"});Gap(col,4);TxW(col,"16 November to 15 December",ty("row"),V.t2,{name:"dates (row, camText2)"});
 if(!o.zero){Gap(col,20);MonthTiles(col);Gap(col,10);DayOneRow(col)}
 Gap(col,24);TxW(col,"What happens now",ty("subheadlineBold"),V.t1,{name:"heading (subheadlineBold; VoiceOver heading)"});Gap(col,8);
 const lines=o.zero?["Everything you made stays. From today, Sayfie is free: takes up to 9 minutes, saved and shared in 720p.","Tools marked PRO need Pro from today."]:["Everything you made stays. From today, Sayfie is free: takes up to 9 minutes, saved and shared in 720p.","The captions and b-roll you added are kept, and come back with Pro.","Your two-camera takes keep their layout.","Tools marked PRO need Pro from today."];
 const ll=Fr(col,{name:"what happens now: the sentences this user's takes call for, 8 apart",width:"fill_container",layout:"vertical",gap:8});lines.forEach(l=>TxW(ll,l,ty("row"),V.t1,{name:"sentence (row, camText)"}));Gap(col,24);
 const buttons=f=>{Btn(f,"Keep Pro","primary",{});Btn(f,"Carry on free","secondary",{});TxW(f,"One payment of $19.00. Not a subscription.",Object.assign(ty("captionMedium"),{textAlign:"center"}),V.t2,{name:"price line (captionMedium camText2)"})};
 if(SZ==="L"){Pinned(sh,f=>{Update(f,{gap:8});buttons(f)},{H:FH-54})}else{const e=Fr(col,{name:"buttons end the scroll at accessibility sizes",width:"fill_container",layout:"vertical",gap:8,padding:[0,0,42,0]});buttons(e)}
 Home(s,{h:FH});return {sh,end:54+hOf(col)}}

// ---- 08 the camera's 9-minute notice with Get Pro: the notice box (thinMaterial as built, radius 12), words leading, Get Pro at the trailing edge; the whole box is the button
function LimitNotice(s){const f=Fr(s,{name:"notice with Get Pro (thinMaterial, radius 12, padding 10 / 12; the whole notice is one button: Get Pro, hint Opens Sayfie Pro)",x:24,y:0,width:366,layout:"horizontal",gap:12,alignItems:"center",padding:[10,12],cornerRadius:12,fill:"#2B2B2BB3",effect:[{type:"background_blur",radius:20}]});
 TxW(f,"Free takes are 9 minutes long. This script reads in about 11 minutes.",sf(400,13,1.3),"#FFFFFF",{name:"words (system footnote 13, white)"});Tx(f,"Get Pro",sf(600,13,1.3),V.acc,{name:"Get Pro (system footnote SemiBold, accent)"});Update(f,{y:550-hOf(f)});return f}
// ---- 08 the camera settings sheet (system Form, large detent) with the Split take section; tight: "free" | "month"
const SEP="#545458A6";
function SysToggle(p,x,y,on){const t=Fr(p,{name:"toggle "+(on?"on (tint accent)":"off"),x,y,width:51,height:31,cornerRadius:15.5,fill:on?V.acc:"#39393D",layout:"none"});E(t,on?22:2,2,27,27,"#FFFFFF",{name:"knob",effect:SHADOW(4,"#00000040")});return t}
function SysSeg(p,x,y,w,items,chosen){const g=Fr(p,{name:"segmented: "+items.join(" | "),x,y,width:w,height:32,cornerRadius:9,fill:"#7676803D",layout:"none"});const sw=w/items.length;items.forEach((it,i)=>{if(i===chosen)R(g,i*sw+2,2,sw-4,28,"#636366",7,{name:"selected",effect:SHADOW(4,"#00000033")});T(g,i*sw,8,it,Object.assign(sf(i===chosen?600:500,13,16/13),{textAlign:"center"}),"#FFFFFF",{name:it,width:sw,textGrowth:"fixed-width"})});return g}
function CamSettings(s,tight){R(s,0,0,414,896,"#00000066",null,{name:"system dim"});const top=54;
 const sh=Fr(s,{name:"Camera settings (system Form, large detent; opened from More on the Split take camera)",x:0,y:top,width:414,height:896-top,fill:"#1C1C1E",cornerRadius:[12,12,0,0],layout:"none",clip:true});
 R(sh,189,5,36,5,"#5A5A5E",3,{name:"grabber"});T(sh,0,19,"Camera settings",Object.assign(sf(600,17,22/17),{textAlign:"center"}),"#FFFFFF",{name:"title",width:414,textGrowth:"fixed-width"});let y=70;
 const group=(rows)=>{const g=Fr(sh,{name:"group",x:20,y,width:374,height:rows.length*44,cornerRadius:10,fill:"#2C2C2E",layout:"none"});rows.forEach((r,i)=>{const ry=i*44;if(i)R(g,20,ry,354,0.5,SEP,null,{name:"separator"});
   if(r.seg)SysSeg(g,20,ry+6,334,r.seg,r.chosen);else{const lr=Fr(g,{name:"label"+(r.tag?" with the PRO tag ("+r.tag+")":""),x:20,y:ry,height:44,layout:"horizontal",gap:6,alignItems:"center"});Tx(lr,r.label,sf(400,17,22/17),"#FFFFFF");if(r.tag)ProTag(lr,r.tag,{});
    if(r.toggle!=null)SysToggle(g,303,ry+6.5,r.toggle);if(r.link){const lk=Fr(g,{name:"Get Pro (button, tint accent, 44 tall; replaces the switch on Free)",x:254,y:ry,width:100,height:44,layout:"horizontal",justifyContent:"end",alignItems:"center"});Tx(lk,"Get Pro",sf(400,17,22/17),V.acc)}}});y+=rows.length*44;return g};
 const head=t=>{T(sh,40,y+17,t,sf(400,13,16/13),"#8D8D93",{name:"section header"});y+=17+16+7};
 const foot=(t,nm)=>{const f=T(sh,40,y+7,t,sf(400,13,18/13),"#8D8D93",{name:nm||"section footer",width:334,textGrowth:"fixed-width"});y+=7+hOf(f)};
 group([{label:"Mirror output",toggle:true},{label:"Thumb scroll",toggle:true},{seg:["720p","1080p"],chosen:1}]);
 head("SCRIPT");group([{seg:["Auto","Left","Right"],chosen:0},{label:"Pause on silence",toggle:true}]);foot("The text waits when you stop talking. In a noisy place, turn this off.");
 head("SPLIT TAKE");group([tight==="free"?{label:"Tight cuts",tag:"filled",link:true}:{label:"Tight cuts",tag:"outlined",toggle:true}]);
 foot("Cuts the quiet between your sentences short when the video is joined."+(tight==="free"?" Part of Pro.":""),tight==="free"?"section footer (\"Part of Pro.\" added on Free)":"section footer (as built)");
 Home(s);return sh}
