// lib.js - slice 12a (Pro): tokens, the app's type scale with its Dynamic Type sizes, and the parts. Prepended to every screen script (pen.dev CLI, headless).
// Conventions follow design/dual-camera/scripts and design/select-delete/scripts (source read only, no .pen opened). Geometry: iPhone XR 414 x 896 pt.
const V={camBg:"$camBg",t1:"$camText",t2:"$camText2",t3:"$camText3",ctl:"$camControl",cl:"$camLine",acc:"$accent",accD:"$accentDark",ink:"$accentInk",mint:"$mint",rec:"$rec",blk:"$black"};
const RAD=8,RMARK=4,RPIC=6;
const AN="#5AC8FA"; // annotation cyan: measurement, never UI
const DIM="#00000066"; // the system's dimming behind a sheet
const ACC_HC="#FFC766"; // accent under Increase Contrast (the colour set's high-contrast appearance)
const OUT="/tmp/pro-work/out";
const IMG={face:"./images/face.png",cam:"./images/camera-portrait.png",scene:"./images/scene.jpg",first:"./images/project-first.jpg",weekly:"./images/project-weekly.jpg",t3:"./images/take3.jpg",t2:"./images/take2.jpg",fp:"./images/frame-portrait.jpg",beans:"./images/broll-beans.jpg"};

// ---- the type scale (Theme+Type.swift): family, weight, size at Large, and the iOS text style it scales with
const TSTY={largeTitle:["br",700,34,"largeTitle"],title:["br",700,28,"title1"],title2:["br",700,22,"title2"],headline:["br",600,20,"title3"],bar:["br",600,18,"headline"],barCompact:["br",600,16,"callout"],
 body:["jk",400,17,"body"],bodyStrong:["jk",600,17,"body"],button:["jk",700,17,"body"],subheadline:["jk",600,15,"subhead"],subheadlineMedium:["jk",500,15,"subhead"],subheadlineBold:["jk",700,15,"subhead"],
 row:["jk",500,14,"callout"],rowBold:["jk",700,14,"callout"],footnote:["jk",500,13,"footnote"],footnoteStrong:["jk",600,13,"footnote"],footnoteBold:["jk",700,13,"footnote"],
 caption:["jk",700,12,"caption1"],captionMedium:["jk",500,12,"caption1"],captionStrong:["jk",600,12,"caption1"],mark:["jk",800,9,"caption2"]};
// Apple's sizes per text style at Large, AX3 and AX5 (UIFontMetrics scales each Theme style by its text style's ratio)
const UIS={L:{largeTitle:34,title1:28,title2:22,title3:20,headline:17,body:17,callout:16,subhead:15,footnote:13,caption1:12,caption2:11},
 AX3:{largeTitle:52,title1:48,title2:44,title3:43,headline:40,body:40,callout:38,subhead:36,footnote:33,caption1:32,caption2:29},
 AX5:{largeTitle:60,title1:58,title2:56,title3:55,headline:53,body:53,callout:51,subhead:49,footnote:44,caption1:43,caption2:40}};
let SZ="L"; // the text size the current screen is drawn at
function px(name,z){const t=TSTY[name];z=z||SZ;return Math.round(t[2]*UIS[z][t[3]]/UIS.L[t[3]]*2)/2}
function ty(name,o){o=o||{};const t=TSTY[name];const s=px(name,o.z);const lh=o.lh||(t[0]==="br"?1.2:(SZ==="L"?1.3:1.22));
 return {fontFamily:t[0]==="br"?"Bricolage Grotesque":"Plus Jakarta Sans",fontWeight:String(t[1]),fontSize:s,lineHeight:lh}}
const jk=(w,s,lh)=>({fontFamily:"Plus Jakarta Sans",fontWeight:String(w),fontSize:s,lineHeight:lh||1.3});
const br=(w,s,lh)=>({fontFamily:"Bricolage Grotesque",fontWeight:String(w),fontSize:s,lineHeight:lh||1.2});
const sf=(w,s,lh)=>({fontFamily:"Inter",fontWeight:String(w),fontSize:s,lineHeight:lh||1.2}); // the system font (SF Pro) is drawn with Inter

// ---- primitives
function Fr(p,...os){return Insert(p,Object.assign({type:"frame",name:"frame"},...os))}
function Tx(p,s,st,fill,o){return Insert(p,Object.assign({type:"text",name:"t "+s.slice(0,28),content:s,fill},st,o||{}))}
function TxW(p,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({width:"fill_container",textGrowth:"fixed-width"},o||{}))}
function T(p,x,y,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({x,y},o||{}))}
function TW(p,x,y,w,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({x,y,width:w,textGrowth:"fixed-width"},o||{}))}
function R(p,x,y,w,h,fill,r,o){return Insert(p,Object.assign({type:"rectangle",name:"rect",x,y,width:w,height:h,fill},r!=null?{cornerRadius:r}:{},o||{}))}
function E(p,x,y,w,h,fill,o){return Insert(p,Object.assign({type:"ellipse",name:"ellipse",x,y,width:w,height:h,fill},o||{}))}
function Ic(p,s,icon,fill,o){return Insert(p,Object.assign({type:"icon",name:"i "+icon,width:s,height:s,library:"lucide",icon,fill},o||{}))}
function IcA(p,x,y,s,icon,fill,o){return Ic(p,s,icon,fill,Object.assign({x,y},o||{}))}
function Gap(p,h,name){return Fr(p,{name:name||("gap "+h),width:"fill_container",height:h})}
function bOf(id){let b=null;Get(id,(n,c)=>{if(c.depth===0)b=c.bounds;c.skipChildren()});return b}
function hOf(id){return bOf(id).height}
function wOf(id){return bOf(id).width}
const SHADOW=(b,c,y)=>({type:"shadow",shadowType:"outer",offset:{x:0,y:y!=null?y:(b>3?1:0)},blur:b,color:c||"#00000055"});
const hex2=a=>Math.round(a*255).toString(16).padStart(2,"0").toUpperCase();
function Screen(name,x,y,o){o=o||{};Get((n,c)=>{c.skipChildren();if(n.name===name)Delete(n.id)});SZ=o.z||"L";return Insert(document,{type:"frame",name,x,y,width:o.w||414,height:o.h||896,fill:o.fill||"#000000",layout:"none",clip:true,placeholder:true})}
function Done(s){Update(s,{placeholder:false});SZ="L"}
function Probs(s){Get(s,(n,c)=>{c.problems&&c.problems!=="partially clipped"&&Print("PROB",n.name,c.problems)})}
// a cyan label pinned on a frame (annotation, not UI)
function Ann(s,x,y,text,w){const f=Fr(s,{name:"annotation (not UI)",x,y,layout:"horizontal",padding:[4,8],cornerRadius:4,fill:"#0B3A4ACC",stroke:AN,strokeWidth:1,strokeAlignment:"inner"});Tx(f,text,jk(700,11,1.3),AN,w?{width:w,textGrowth:"fixed-width"}:{});return f}

// ---- system chrome
function Notch(s){R(s,103,-1,208,31,"#000000",[0,0,20,20],{name:"notch"})}
function StatusBar(s,o){o=o||{};const c=o.dark?"#000000":"#FFFFFF";T(s,37,14,"9:41",sf(600,17),c,{name:"time"});Notch(s);IcA(s,318,16,17,"signal",c);IcA(s,340,16,17,"wifi",c);IcA(s,362,14,24,"battery-full",c)}
function Home(s,o){o=o||{};const h=o.h||896;R(s,140,h-14,134,5,o.col||"#FFFFFF",3,{name:"home indicator"})}
// the navigation bar at rest (y 44, 44 tall): Back at the leading edge, an item at the trailing edge
function NavBar(s,o){o=o||{};const b=Fr(s,{name:"navigation bar (system, at rest: nothing behind it)",x:0,y:44,width:414,height:44,layout:"none"});
 if(o.back){IcA(b,6,8,28,"chevron-left",V.acc,{name:"chevron.backward (accent)"});T(b,33,11,o.back,jk(600,17,1.2),V.acc,{name:"back title (bodyStrong 17, accent)"})}
 if(o.gear){const g=Fr(b,{name:"Settings (gearshape, accent, 44 x 44; VoiceOver: Settings, button)",x:352,y:0,width:44,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(g,24,"settings",V.acc,{name:"gearshape (22 pt symbol, accent)"});if(o.gearOp)Update(g,{opacity:o.gearOp})}
 return b}

// ---- the PRO tag. Free: filled (accent face, accentInk letters; production's ProTag). Welcome Month: outlined (1 pt accent outline inside, accent letters, no face). Same box, same place.
function ProTag(p,kind,o){o=o||{};const hc=!!o.hc;const z=o.z||SZ;const fs=px("mark",z);const h=Math.max(14,Math.round(fs*1.55));const acc=hc?ACC_HC:V.acc;
 const f=Fr(p,Object.assign({name:"ProTag "+(kind==="outlined"?"outlined (Welcome Month: camBg face, 1 pt accent outline inside, accent letters"+(hc?"; Increase Contrast: 1.5 pt, accent high contrast":"")+")":"filled (Free: accent face, accentInk letters)"),height:h,layout:"horizontal",alignItems:"center",justifyContent:"center",padding:[0,Math.max(4,Math.round(fs*0.44))],cornerRadius:RMARK},
  kind==="outlined"?{fill:V.camBg,stroke:acc,strokeWidth:hc?1.5:1,strokeAlignment:"inner"}:{fill:acc},o.x!=null?{x:o.x,y:o.y}:{}));
 Tx(f,"PRO",jk(800,fs,1),kind==="outlined"?acc:V.ink,{name:"PRO (mark: Jakarta ExtraBold 9)"});return f}
function TagW(kind){return 27}

// ---- buttons (EditButtonStyle): primary accent/accentInk, secondary camControl/camText, text accent; large 44 tall, full width, radius 8; disabled 45%. The buy button: 52 tall, button 17 Bold (FloatingPrimary's height and type).
function Btn(p,label,role,o){o=o||{};const tall=!!o.tall;const st=role==="text"?ty("subheadline"):tall?ty("button"):ty("subheadlineBold");const ax=SZ!=="L";
 const face=role==="primary"?V.acc:role==="secondary"?V.ctl:"#00000000";const col=role==="primary"?V.ink:role==="secondary"?V.t1:role==="destructive"?V.rec:V.acc;
 const f=Fr(p,Object.assign({name:(o.name||label)+" ("+role+(tall?", 52 tall":", 44 tall")+(o.op?", disabled 45%":"")+")",width:o.w||"fill_container",layout:"horizontal",gap:8,justifyContent:"center",alignItems:"center",padding:ax?[14,16]:[0,16],cornerRadius:RAD,fill:face},ax?{}:{height:tall?52:44},role==="destructive"?{stroke:V.rec,strokeWidth:1,strokeAlignment:"inner"}:{},o.op?{opacity:o.op}:{}));
 if(o.spin)Ic(f,ax?Math.round(st.fontSize*0.9):18,"loader",col,{name:"spinner (system ProgressView)"});else if(o.icon)Ic(f,ax?Math.round(st.fontSize*0.85):18,o.icon,col,{name:o.sym||o.icon});
 const t=Tx(f,label,Object.assign({},st,{textAlign:"center"}),col,{name:"label"});if(ax)Update(t,{width:"fill_container",textGrowth:"fixed-width"});if(ax&&(o.spin||o.icon))Update(f,{alignItems:"start"});return f}

// ---- the notice band (NoticeBand as built: camControl face, radius 8, padding 10 / 12, glyph 14 camText2), with the title line this slice adds: footnoteStrong camText over footnote camText2
function Notice(p,o){const f=Fr(p,{name:"NoticeBand"+(o.title?" with a title (new: title footnoteStrong camText, message footnote camText2)":" (as built)"),width:o.w||"fill_container",layout:"horizontal",gap:8,alignItems:"start",padding:[10,12],cornerRadius:RAD,fill:o.face||V.ctl});
 const gz=SZ==="L"?14:Math.round(px("footnote")*0.95);const gw=Fr(f,{name:"glyph slot",width:gz,height:Math.round(px("footnote")*1.3),layout:"horizontal",alignItems:"center"});Ic(gw,gz,o.glyph,o.glyphCol||V.t2,{name:o.sym||o.glyph});
 const c=Fr(f,{name:"words",width:"fill_container",layout:"vertical",gap:2});if(o.title)TxW(c,o.title,ty("footnoteStrong"),V.t1,{name:"title (footnoteStrong, camText)"});
 if(o.message)TxW(c,o.message,ty("footnote"),o.title?V.t2:V.t1,{name:o.title?"message (footnote, camText2)":"message (footnote, camText)"});
 if(o.action){const a=Fr(c,{name:"action (footnoteStrong accent, 44 to the touch)",layout:"horizontal",padding:[6,0,0,0]});Tx(a,o.action,ty("footnoteStrong"),V.acc)}
 return f}

// ---- the dark sheets
// SheetBar (as built): 44 tall, the title centred in barCompact; Close here is an xmark (20, camText2) in a 44 x 44 target at the leading edge, as the pane bar's Cancel
function SheetBar(p,o){o=o||{};const f=Fr(p,{name:"SheetBar (44)",width:"fill_container",height:SZ==="L"?44:Math.max(44,Math.round(px("barCompact")*1.25+8)),layout:"none"});
 if(o.close){const c=Fr(f,{name:"Close (xmark 20 camText2, 44 x 44; VoiceOver: Close)",x:4,y:0,width:44,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(c,20,"x",V.t2,{name:"xmark"});if(o.closeOp)Update(c,{opacity:o.closeOp})}
 if(o.cancel){T(f,16,SZ==="L"?12:8,o.cancel,ty("subheadlineMedium"),V.acc,{name:"Cancel (subheadlineMedium, accent)"})}
 if(o.title){const tw=Fr(f,{name:"title (barCompact, camText, centred)",x:o.close||o.cancel?60:16,y:0,width:o.close||o.cancel?294:382,height:hOf(f),layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(tw,o.title,Object.assign(ty("barCompact"),{textAlign:"center"}),V.t1,{name:"title"})}
 return f}
// a large sheet (presentationDetents .large): from y 54 on the XR, camBg, radius 8 at the top, no grabber; the body scrolls, the pinned area sits over its end
function LargeSheet(s,o){o=o||{};const top=o.top||54;const sh=Fr(s,{name:o.name||"large sheet (camBg, radius 8, no grabber; top at 54)",x:0,y:top,width:414,height:(o.h||896)-top,fill:V.camBg,cornerRadius:[RAD,RAD,0,0],layout:"none",clip:true});return sh}
// the pinned area: a camLine hairline, then its content, 8 above the home area (34)
function Pinned(sh,build,o){o=o||{};const H=o.H||842;const f=Fr(sh,{name:"pinned area (camBg, hairline camLine at its top)",x:0,y:0,width:414,layout:"vertical",gap:o.gap!=null?o.gap:10,padding:[12,16,42,16],fill:V.camBg});build(f);const h=hOf(f);Update(f,{y:H-h});R(sh,0,H-h,414,1,V.cl,null,{name:"hairline (camLine)"});return H-h}
// a fitted sheet (height detent: its content's height) at the bottom of the screen over the dimmed page
function FittedSheet(s,build,o){o=o||{};R(s,0,0,414,896,DIM,null,{name:"the system's dimming (black 40%)"});const sh=Fr(s,{name:o.name||"fitted sheet (camBg, radius 8, no grabber, height = content)",x:0,y:0,width:414,fill:V.camBg,cornerRadius:[RAD,RAD,0,0],layout:"vertical",padding:[0,0,34,0]});
 const c=Fr(sh,{name:"content",width:"fill_container",layout:"vertical"});build(c);const h=hOf(sh);Update(sh,{y:896-h});Home(s);return 896-h}

// ---- Get Pro's parts
const ADDS=[["arrow-down-to-line","arrow.down.to.line","Save and share in 1080p, including every take you've already recorded"],["infinity","infinity","Takes as long as you need"],["captions","captions.bubble","Captions in your videos"],["picture-in-picture-2","rectangle.inset.bottomtrailing.filled","Two cameras at once"],["images","photo.on.rectangle.angled","B-roll from your photos and videos"],["fold-horizontal","arrow.right.and.line.vertical.and.arrow.left","Tight cuts in Split take"],["type","textformat","Four more cover styles"]];
function AddsList(p,o){o=o||{};const l=Fr(p,{name:"What Pro adds: seven lines, each one element",width:"fill_container",layout:"vertical",gap:SZ==="L"?12:14});
 ADDS.forEach(a=>{const r=Fr(l,{name:"line: "+a[2],width:"fill_container",layout:"horizontal",gap:10,alignItems:"start"});const gs=SZ==="L"?18:Math.round(px("row")*0.9);const g=Fr(r,{name:"glyph slot",width:SZ==="L"?24:gs+4,height:Math.round(px("row")*1.3),layout:"horizontal",alignItems:"center"});Ic(g,gs,a[0],V.acc,{name:a[1]+" (accent, 18)"});TxW(r,a[2],ty("row"),V.t1,{name:"row, camText"})});return l}
function PriceLine(p,o){o=o||{};const f=Fr(p,{name:"price line: the App Store's displayPrice in subheadlineBold camText, then subheadlineMedium camText2",width:"fill_container",layout:"horizontal",justifyContent:"center",alignItems:"center",gap:0});
 if(o.loading){Ic(f,16,"loader",V.t2,{name:"spinner (system ProgressView, small)"});Gap2(f,8);Tx(f,"Getting the price from the App Store…",ty("subheadlineMedium"),V.t2,{name:"loading words"});return f}
 if(SZ!=="L"){Update(f,{layout:"vertical",alignItems:"start"});TxW(f,(o.price||"$19.00")+" · One payment. Not a subscription.",ty("subheadlineMedium"),V.t1);return f}
 Tx(f,o.price||"$19.00",ty("subheadlineBold"),V.t1,{name:"price (displayPrice)"});Tx(f," · One payment. Not a subscription.",ty("subheadlineMedium"),V.t2,{name:"words"});return f}
function Gap2(p,w){return Fr(p,{name:"gap",width:w,height:1})}
function LinkPair(p,o){o=o||{};const f=Fr(p,{name:"Restore Purchases · Redeem a code (two text buttons, 44 tall each)",width:"fill_container",layout:"horizontal",justifyContent:"center",alignItems:"center",gap:10},o.op?{opacity:o.op}:{});
 const a=Fr(f,{name:"Restore Purchases (text button, subheadline accent, 44)",height:44,layout:"horizontal",alignItems:"center",gap:6});if(o.restoring){Ic(a,16,"loader",V.t2,{name:"spinner"});Tx(a,"Looking for your purchase…",ty("subheadline"),V.t2)}else Tx(a,"Restore Purchases",ty("subheadline"),V.acc);
 Tx(f,"·",ty("subheadline"),V.t2,{name:"middle dot (camText2, not read)"});
 const b=Fr(f,{name:"Redeem a code (text button, subheadline accent, 44)",height:44,layout:"horizontal",alignItems:"center"},o.restoring?{opacity:0.45}:{});Tx(b,"Redeem a code",ty("subheadline"),V.acc);return f}
function ResultBody(p,o){const c=Fr(p,{name:"replaced body: "+o.title+" (centred at 42% of the room above the pinned area)",width:"fill_container",layout:"vertical",alignItems:"center",gap:0,padding:[0,8,0,8]});
 const d=Fr(c,{name:o.pending?"clock disc (56, camControl, clock accent)":"check disc (56, mint, checkmark accentInk)",width:56,height:56,cornerRadius:28,fill:o.pending?V.ctl:V.mint,layout:"horizontal",justifyContent:"center",alignItems:"center"});
 if(o.pending)Ic(d,28,"clock-3",V.acc,{name:"clock (28, accent)"});else Insert(d,{type:"path",name:"checkmark (accentInk, 3.5 stroke)",width:26,height:26,stroke:V.ink,strokeWidth:3.5,strokeLinecap:"round",strokeLinejoin:"round",geometry:"M4 12.5 L9.5 18 L20 6.5",viewBox:[0,0,24,24],fill:"#00000000"});
 Gap(c,16);TxW(c,o.title,Object.assign(ty("title2"),{textAlign:"center"}),V.t1,{name:"title (title2, camText, centred)"});Gap(c,8);TxW(c,o.body,Object.assign(ty("row"),{textAlign:"center"}),V.t2,{name:"words (row, camText2, centred)"});return c}

// ---- the Get Pro sheet, every state (ux.md 5.2). o.plan "month"|"free"; o.state; o.z text size
function GetProSheet(s,o){o=o||{};const st=o.state||"ready";const month=o.plan==="month";
 const replaced={purchased:["Pro is yours","Thank you. Every Pro tool is open now, and on any iPhone signed in to this Apple ID."],restored:["Pro is back","Found on this Apple ID. You weren't charged again."],code:["Pro is yours","Your code worked. Every Pro tool is open now."],pending:["Waiting for approval","Your purchase needs an OK first, from a parent or guardian, or from your bank. You can keep using Sayfie. Pro turns on by itself when it comes through."]}[st];
 const busy=st==="purchasing";
 const FH=o.h||896;const sh=LargeSheet(s,{h:FH,name:"Get Pro sheet, "+st+(month?" (Welcome Month)":" (Free)")});
 const col=Fr(sh,{name:"scrolling body",x:0,y:0,width:414,layout:"vertical",padding:[0,16,0,16]});
 SheetBar(col,{close:true,title:"Sayfie Pro",closeOp:busy?0.45:null});
 let rb=null;if(replaced){rb=ResultBody(col,{title:replaced[0],body:replaced[1],pending:st==="pending"})}
 else{
  if(month){Gap(col,8);Notice(col,{glyph:"calendar",sym:"calendar",message:"Welcome Month: 12 days left. Buy Pro now and it stays after 15 December."})}
  Gap(col,month?20:16);TxW(col,"Pay once. Pro is yours for good.",ty("title2"),V.t1,{name:"headline (title2, camText)"});
  if(o.priceUnderHeadline){Gap(col,10);PriceLine(col,{})}
  Gap(col,SZ==="L"?26:28);TxW(col,"What Pro adds",ty("subheadlineBold"),V.t1,{name:"section (subheadlineBold, camText; VoiceOver heading)"});Gap(col,SZ==="L"?12:16);AddsList(col);
  Gap(col,20);TxW(col,"Free stays free: no watermark, no limit on scripts or takes.",ty("captionMedium"),V.t2,{name:"free line (captionMedium, camText2)"});
  Gap(col,12);TxW(col,"Pro belongs to your Apple ID. There's no Sayfie account."+(month?" Your Welcome Month is kept on this iPhone.":""),ty("captionMedium"),V.t2,{name:"Apple ID line (captionMedium, camText2)"});
  Gap(col,8);if(SZ==="L")LinkPair(col,{op:busy?0.45:null,restoring:st==="restoring"});else{const a=Fr(col,{name:"Restore Purchases (text button, stacked at accessibility sizes)",width:"fill_container",layout:"horizontal",padding:[8,0]});TxW(a,"Restore Purchases",ty("subheadline"),V.acc);const b=Fr(col,{name:"Redeem a code (text button, stacked)",width:"fill_container",layout:"horizontal",padding:[8,0]});TxW(b,"Redeem a code",ty("subheadline"),V.acc)}
  Gap(col,24)}
 // the pinned area
 const notices={offline:["wifi-off","wifi.slash","Can't reach the App Store right now.","Check your connection, then try again."],off:["hourglass","hourglass","Purchases are turned off on this iPhone","They're turned off in Screen Time. Whoever manages Screen Time can turn them on."],failed:["circle-alert","exclamationmark.circle","The purchase didn't go through.","Try again in a moment. If the App Store says you paid, tap Restore Purchases."],unverified:["circle-alert","exclamationmark.circle","Your purchase couldn't be checked","Tap Restore Purchases to check it again with the App Store."],none:["info","info.circle","No Pro on this Apple ID","If you bought it with another Apple ID, sign in with that one in the App Store, then try again."],restoreFailed:["wifi-off","wifi.slash","Couldn't reach the App Store","Check your connection, then try again."]};
 const top=Pinned(sh,f=>{
  if(replaced){Btn(f,st==="pending"?"OK":"Done","primary",{tall:true});return}
  const n=notices[st];if(n)Notice(f,{glyph:n[0],sym:n[1],title:n[2],message:n[3]});
  if(st==="loading"){PriceLine(f,{loading:true});Btn(f,"Get Pro","primary",{tall:true,op:0.45});return}
  if(st==="offline"){Btn(f,"Try again","primary",{tall:true});return}
  if(!o.priceUnderHeadline)PriceLine(f,{});
  if(st==="failed"){Btn(f,"Try again","primary",{tall:true});return}
  if(busy){Btn(f,"Waiting for the App Store…","primary",{tall:true,op:0.45,spin:true});return}
  Btn(f,"Get Pro for $19.00","primary",{tall:true,op:st==="off"||st==="restoring"?0.45:null})},{H:FH-54});
 if(rb){const h=hOf(rb);Update(rb,{padding:[Math.max(32,Math.round((top-44)*0.42-h/2)),8,0,8]})}
 const bodyEnd=54+hOf(col);
 if(bodyEnd>54+top)Print("NOTE body runs under the pinned area by",bodyEnd-(54+top),"(scrolls)");
 Home(s,{h:FH});return {sheet:sh,pinTop:54+top,bodyEnd}}

// ---- Settings (the page and its Plan section)
const PLAN={
 month:{title:"Welcome Month",trail:"12 days left",body:["Every Pro tool is open until 15 December. No card, nothing to cancel. After that, Sayfie stays free."],get:true,rows:true,footer:"Pro belongs to your Apple ID. There's no Sayfie account. Your Welcome Month is kept on this iPhone."},
 lastDay:{title:"Welcome Month",trail:"Last day",body:["Every Pro tool is open until the end of today. No card, nothing to cancel. After that, Sayfie stays free."],get:true,rows:true,footer:"Pro belongs to your Apple ID. There's no Sayfie account. Your Welcome Month is kept on this iPhone."},
 free:{title:"Free",body:["Record in full quality, up to 9 minutes a take. Save and share in 720p.","As many scripts and takes as you like, with no watermark."],small:"Your Welcome Month ended on 15 December.",get:true,rows:true,footer:"Pro belongs to your Apple ID. There's no Sayfie account."},
 refund:{title:"Free",body:["Record in full quality, up to 9 minutes a take. Save and share in 720p.","As many scripts and takes as you like, with no watermark."],small:"Your Pro purchase was refunded, so Sayfie is free again. Everything you made stays.",get:true,rows:true,footer:"Pro belongs to your Apple ID. There's no Sayfie account."},
 pro:{title:"Sayfie Pro",trail:"Yours for good",body:["Save and share in 1080p, including every take you've already recorded. Every Pro tool is open.","Paid once with your Apple ID. On a new iPhone, Restore Purchases brings it back."],rows:false,footer:"Pro belongs to your Apple ID. There's no Sayfie account."},
 unknown:{title:"Plan",body:["Sayfie couldn't check your Welcome Month on this iPhone just now."],tryAgain:true,rows:true,footer:"Pro belongs to your Apple ID. There's no Sayfie account."}};
function Hair(p,inset){const f=Fr(p,{name:"separator (camLine, inset 16)",width:"fill_container",height:1,layout:"horizontal",padding:[0,0,0,inset==null?16:inset]});R(f,0,0,"fill_container",1,V.cl,null,{name:"line",width:"fill_container"});return f}
function ActionRow(p,label,o){o=o||{};const f=Fr(p,{name:label+" (action row: subheadline accent, 52 tall, no chevron)",width:"fill_container",layout:"horizontal",alignItems:"center",gap:8,padding:SZ==="L"?[0,16]:[14,16]},SZ==="L"?{height:52}:{},o.op?{opacity:o.op}:{});
 if(o.spin){Ic(f,16,"loader",V.t2,{name:"spinner"});TxW(f,"Looking for your purchase…",ty("subheadline"),V.t2,{name:"restoring (camText2)"})}else TxW(f,label,ty("subheadline"),V.acc,{name:"label"});return f}
function PlanCard(p,key,o){o=o||{};const d=PLAN[key];const ax=SZ!=="L";
 const g=Fr(p,{name:"Plan group (camBg, radius 8): the card"+(d.rows?", Redeem a code, Restore Purchases":""),width:"fill_container",layout:"vertical",cornerRadius:RAD,fill:V.camBg,clip:true});
 const c=Fr(g,{name:"plan card: "+key+" (one VoiceOver element for its words)",width:"fill_container",layout:"vertical",padding:[16,16,16,16],gap:0});
 if(o.checking){const r=Fr(c,{name:"checking (after 0.3 s)",width:"fill_container",height:110,layout:"horizontal",gap:8,alignItems:"center",justifyContent:"center"});Ic(r,16,"loader",V.t2);Tx(r,"Checking your plan…",ty("row"),V.t2);return g}
 const tr=Fr(c,{name:"title row",width:"fill_container",layout:ax?"vertical":"horizontal",justifyContent:"space_between",alignItems:ax?"start":"center",gap:ax?4:12});
 TxW(tr,d.title,ty("headline"),V.t1,{name:"title (headline: Bricolage SemiBold 20, camText)"}); if(d.trail)Tx(tr,d.trail,ty("rowBold"),V.acc,{name:"trailing (rowBold, accent)"});
 d.body.forEach((b,i)=>{Gap(c,i?8:6);TxW(c,b,ty("row"),V.t2,{name:"body (row, camText2)"})});
 if(o.pending){Gap(c,12);Notice(c,{glyph:"clock-3",sym:"clock",message:"Waiting for approval. Pro turns on by itself when your purchase comes through."})}
 if(d.small){Gap(c,8);TxW(c,d.small,ty("captionMedium"),V.t2,{name:"small line (captionMedium, camText2)"})}
 if(d.get){Gap(c,14);Btn(c,"Get Pro","primary",{});Gap(c,6);TxW(c,"One payment of $19.00. Not a subscription.",Object.assign(ty("captionMedium"),{textAlign:"center"}),V.t2,{name:"price line (captionMedium camText2; folded into Get Pro's VoiceOver hint)"})}
 if(d.tryAgain){Gap(c,14);Btn(c,"Try again","secondary",{})}
 if(d.rows){Hair(g,0);ActionRow(g,"Redeem a code",{op:o.restoring?0.45:null});Hair(g);ActionRow(g,"Restore Purchases",{spin:o.restoring})}
 return g}
function SectionHead(p,t){const f=Fr(p,{name:"section header",width:"fill_container",layout:"vertical",padding:[0,16,8,16]});TxW(f,t,ty("footnoteStrong"),V.t2,{name:t+" (footnoteStrong, camText2; VoiceOver heading)"});return f}
function SectionFoot(p,t){const f=Fr(p,{name:"section footer",width:"fill_container",layout:"vertical",padding:[8,16,0,16]});TxW(f,t,ty("captionMedium"),V.t2,{name:"footer (captionMedium, camText2)"});return f}
function ChevronRow(p,label,value){const f=Fr(p,{name:label+" (row: row camText, value camText2, chevron camText2; 52)",width:"fill_container",height:52,layout:"horizontal",alignItems:"center",gap:8,padding:[0,12,0,16]});TxW(f,label,ty("row"),V.t1);if(value)Tx(f,value,ty("row"),V.t2,{name:"value"});Ic(f,16,"chevron-right",V.t2,{name:"chevron.right (camText2)"});return f}
function SettingsPage(name,x,y,o){o=o||{};const s=Screen(name,x,y,{h:o.h,z:o.z});
 const col=Fr(s,{name:"Column (x 20, 374 wide)",x:20,y:88,width:374,layout:"vertical",gap:0});
 const tf=Fr(col,{name:"Large title",width:"fill_container",layout:"vertical",padding:[5,0,SZ==="L"?18:22,0]});Tx(tf,"Settings",br(700,SZ==="L"?34:56,1.2),V.t1,{name:"large title (largeTitle, Bricolage Bold 34)"});
 SectionHead(col,"Plan");PlanCard(col,o.plan||"month",o);
 if(o.result){Gap(col,12);Notice(col,o.result)}
 SectionFoot(col,PLAN[o.plan||"month"].footer);
 if(o.later){Gap(col,28);SectionHead(col,"Storage");const g1=Fr(col,{name:"Storage group (12b)",width:"fill_container",layout:"vertical",cornerRadius:RAD,fill:V.camBg});ChevronRow(g1,"Storage","2.4 GB");
  Gap(col,28);SectionHead(col,"Privacy");const g2=Fr(col,{name:"Privacy group (12b)",width:"fill_container",layout:"vertical",cornerRadius:RAD,fill:V.camBg});ChevronRow(g2,"Privacy");Hair(g2);ChevronRow(g2,"Speech recognition","On");
  Gap(col,28);SectionHead(col,"Developer");const g3=Fr(col,{name:"Developer group (debug builds only, 12b)",width:"fill_container",layout:"vertical",cornerRadius:RAD,fill:V.camBg});ChevronRow(g3,"Speech diagnostics")}
 Gap(col,32);const ft=Fr(col,{name:"foot of the page (selectable)",width:"fill_container",layout:"horizontal",justifyContent:"center"});Tx(ft,"Sayfie 1.0 (42)",ty("captionMedium"),V.t2,{name:"version (captionMedium camText2)"});
 if(o.auto){const need=Math.max(896,Math.ceil(88+hOf(col)+48));Update(s,{height:need});o.h=need}
 const HH=o.h||896;StatusBar(s);NavBar(s,{back:"Projects"});if(HH>896)Fold(s);Home(s,{h:HH});return {s,col}}

// ---- Projects (record 0067 as built; design/select-delete): cards x 20, 374 wide, 10 apart; Select row; New script floating
function PThumb(p,img){if(img==="tile"){const t=Fr(p,{name:"ScriptTile (camControl, text.document 22 camText2, radius 6)",width:64,height:64,cornerRadius:RPIC,fill:V.ctl,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(t,22,"file-text",V.t2);return t}return Fr(p,{name:"TakeThumbnail (radius 6)",width:64,height:64,cornerRadius:RPIC,layout:"none",fill:{type:"image",url:img,mode:"cover"}})}
function ProjectCard(p,o){const c=Fr(p,{name:"Project card "+o.title,width:"fill_container",fill:V.camBg,cornerRadius:RAD,layout:"vertical",padding:[8,2,8,8]});
 const L=Fr(c,{name:"layout",width:"fill_container",height:64,layout:"horizontal",gap:4,alignItems:"center"});const pw=Fr(L,{name:"picture and words",width:"fill_container",layout:"horizontal",gap:12,alignItems:"center"});PThumb(pw,o.img);const w=Fr(pw,{name:"words",width:"fill_container",layout:"vertical",gap:2});
 TxW(w,o.title,br(600,16,1.2),V.t1,{name:"title"});TxW(w,o.read,jk(500,12,1.3),V.t2,{name:"read time"});
 if(o.marks){const m=Fr(w,{name:"marks",width:"fill_container",layout:"horizontal",gap:6,alignItems:"center"});E(m,0,0,6,6,V.acc,{name:"dot"});TxW(m,o.marks,jk(600,12,1.3),V.t1)}
 const mo=Fr(L,{name:"More (44)",width:44,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(mo,20,"ellipsis",V.t2);return c}
const PCARDS=[{title:"Our Coffee Story",read:"1 min 5 sec to read aloud",marks:"Split take in progress",img:IMG.t3},{title:"Weekly Update for the Team",read:"2 min to read aloud",img:IMG.weekly},{title:"Practice: Ordering Coffee",read:"20 sec to read aloud",img:"tile"},{title:"My First Video",read:"30 sec to read aloud",img:IMG.first},{title:"About Me for the Interview",read:"45 sec to read aloud",marks:"Draft",img:"tile"},{title:"Product Demo for the Shop",read:"1 min 30 sec to read aloud",img:IMG.fp},{title:"Thank You to Our Customers",read:"40 sec to read aloud",img:IMG.t2}];
function SelectRowAtRest(p){const r=Fr(p,{name:"Select row (at rest)",width:"fill_container",height:44,layout:"horizontal",justifyContent:"end",alignItems:"center"});Tx(r,"Select",jk(600,15,1.3),V.acc,{name:"Select (subheadline, accent)"});return r}
function NewScript(s){const f=Fr(s,{name:"New script (floating primary, 52, content width)",height:52,fill:V.acc,cornerRadius:RAD,layout:"horizontal",gap:8,alignItems:"center",padding:[0,20],effect:[SHADOW(16,"#00000080",4)]});Ic(f,22,"plus",V.ink);Tx(f,"New script",jk(700,17,1.2),V.ink);const b=bOf(f);Update(f,{x:394-b.width,y:854-b.height});return f}
// the one-time card at the top of Projects (day 31, Pro arrived): camBg, radius 8, padding 16, the title in barCompact with Close (xmark 16 camText2, 44) at its trailing edge
function TopCard(p,o){const c=Fr(p,{name:"Projects top card: "+o.title+" (one container)",width:"fill_container",fill:V.camBg,cornerRadius:RAD,layout:"vertical",padding:[14,6,16,16],gap:0});
 const tr=Fr(c,{name:"title row",width:"fill_container",layout:"horizontal",alignItems:"start",gap:8});
 if(o.glyph){const g=Fr(tr,{name:"glyph slot",width:20,height:24,layout:"horizontal",alignItems:"center"});Ic(g,18,o.glyph,o.glyphCol||V.acc,{name:o.sym||o.glyph})}
 const tw=Fr(tr,{name:"title (barCompact: Bricolage SemiBold 16; VoiceOver heading)",width:"fill_container",layout:"vertical",padding:[2,0,0,0]});TxW(tw,o.title,ty("barCompact"),V.t1);
 const x=Fr(tr,{name:"Close (xmark 16 camText2, 44 x 44; VoiceOver: Close)",width:44,height:28,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(x,16,"x",V.t2);
 const b=Fr(c,{name:"body",width:"fill_container",layout:"vertical",padding:[4,10,0,0]});TxW(b,o.body,ty("row"),V.t2,{name:"body (row, camText2)"});
 if(o.button){const bw=Fr(c,{name:"button wrap",width:"fill_container",layout:"vertical",padding:[12,10,0,0]});Btn(bw,o.button,"secondary",{})}
 return c}
function ProjectsPage(name,x,y,o){o=o||{};const s=Screen(name,x,y);
 const sc=Fr(s,{name:"Scroll area (List, plain)",x:0,y:88,width:414,height:808,layout:"none",clip:true});
 const col=Fr(sc,{name:"Column",x:20,y:0,width:374,layout:"vertical",gap:0});
 const tf=Fr(col,{name:"Large title",width:"fill_container",layout:"vertical",padding:[5,0,6,0]});Tx(tf,"Projects",br(700,34,1.2),V.t1,{name:"large title (largeTitle 34)"});
 if(o.card){const cw=Fr(col,{name:"top card slot (in the list's flow, above the Select row)",width:"fill_container",layout:"vertical",padding:[6,0,4,0]});TopCard(cw,o.card)}
 if(!o.noSelect)SelectRowAtRest(col);const list=Fr(col,{name:"List",width:"fill_container",layout:"vertical",gap:10});(o.cards||PCARDS).forEach(c=>ProjectCard(list,c));
 StatusBar(s);NavBar(s,{gear:true,gearOp:o.gearOp});NewScript(s);Home(s);return s}

// ---- the Edit page (design/dual-camera/scripts/edit.js geometry, production radii): stage 92 to 616 at rest; with a pane the stage is 300 (PaneLayout 0.335), the body 496 to 814, the bar 814 to 862
function ETop(s,title,o){o=o||{};if(!o.pane){IcA(s,10,55,22,"chevron-left","#FFFFFF",{name:"back chevron"});T(s,34,57,"Back",jk(500,15,1.2),"#FFFFFF",{name:"Back"})}
 TW(s,107,56,200,title,Object.assign(br(600,16,1.25),{textAlign:"center"}),"#FFFFFF",{name:"title (Bricolage SemiBold 16)"});
 if(!o.pane){const e=Fr(s,{name:"Export pill (white, 80 x 30, radius 8)",x:318,y:51,width:80,height:30,cornerRadius:RAD,fill:"#FFFFFF",layout:"horizontal",gap:5,justifyContent:"center",alignItems:"center"});Ic(e,14,"download","#1A1A1A");Tx(e,"Export",jk(700,13,1.2),"#1A1A1A",{name:"Export"})}}
function Stage(s,top,bot,o){o=o||{};const h=bot-top,w=h*9/16,x=(414-w)/2;const f=Fr(s,{name:"stage: the take (9:16, "+w.toFixed(1)+" x "+h+")",x,y:top,width:w,height:h,clip:true,layout:"none",fill:{type:"image",url:IMG.face,mode:"cover"}});
 if(o.caption){const cw=Fr(f,{name:"caption (Spotlight)",x:0,y:h*0.78,width:w,layout:"horizontal",justifyContent:"center",gap:4});[["every","#FFFFFF"],["bean","#F0B449"],["by","#FFFFFF"],["hand.","#FFFFFF"]].forEach(a=>Tx(cw,a[0],jk(800,Math.round(w/14),1.1),a[1],{effect:SHADOW(3,"#000000CC",1)}))}
 return f}
function PlayRow(s,y,t,total){const r=Fr(s,{name:"playback row (36)",x:0,y,width:414,height:36,layout:"none"});const tt=Fr(r,{name:"time",x:16,y:10,layout:"horizontal"});Tx(tt,t,jk(600,12,16/12),"#FFFFFF",{name:"now"});Tx(tt," / "+total,jk(600,12,16/12),V.t2,{name:"total"});IcA(r,197,8,20,"play","#FFFFFF",{name:"play (20)"});IcA(r,380,9,18,"maximize-2","#FFFFFF",{name:"full screen (18)"})}
function Track(s,y){const t=Fr(s,{name:"track (filmstrip, 64)",x:0,y,width:414,height:64,layout:"none",clip:true});const x0=207-8*32;
 for(let i=0;;i++){const tx=x0+i*32;if(tx>414)break;if(tx+32<0)continue;R(t,tx,4,32,56,{type:"image",url:IMG.face,mode:"cover"},null,{name:"filmstrip tile"})}
 if(x0>0)R(t,0,4,x0,56,"#000000",null,{name:"before the clip"});R(t,205,0,4,64,"#000000",null,{name:"playhead edge"});R(t,206,0,2,64,"#FFFFFF",null,{name:"playhead (2, white)"});return t}
function Summary(s,y,l1){T(s,16,y+6,l1,jk(600,12,16/12),V.t2,{name:"summary (captionStrong 12, camText2)"});IcA(s,378,y+4,20,"star",V.t2,{name:"Favorite (20, 44 touch)"});T(s,16,y+24,"Stored only on this iPhone. Saving to Photos keeps a copy.",jk(500,12,16/12),V.t2,{name:"stored line (captionMedium 12)"})}
const ETOOLS=[["Trim","scissors","scissors"],["Captions","captions","captions.bubble"],["Cover","image","photo"],["Frame","crop","crop"],["B-Roll","images","photo.on.rectangle.angled"]];
// o.tag: "filled" | "outlined" | null for the Pro tools; o.applied: tools wearing the saffron icon (and the dot where no tag stands)
function Strip(s,o){o=o||{};R(s,0,780,414,116,V.camBg,null,{name:"strip panel (camBg)"});const tools=o.tools||ETOOLS;const pro=["Captions","B-Roll","Music","Layout"];
 tools.forEach((t,i)=>{const x=15+i*64;const ap=(o.applied||[]).includes(t[0]);const tg=pro.includes(t[0])?o.tag:null;const f=Fr(s,{name:"strip tile "+t[0]+(ap?" (applied)":"")+(tg?" (PRO "+tg+")":""),x,y:792,width:64,height:56,layout:"none",cornerRadius:RAD});
  IcA(f,21,6,22,t[1],ap?V.acc:V.t2,{name:t[2]+" (22)"});TW(f,0,35,64,t[0],Object.assign(jk(500,13,16/13),{textAlign:"center"}),V.t2,{name:"label (footnote 13, camText2)"});
  if(ap&&!tg)E(f,43,4,6,6,V.acc,{name:"applied dot",stroke:V.camBg,strokeWidth:1.5,strokeAlignment:"outer"});if(tg)ProTag(f,tg,{x:35,y:2})});
 Home(s)}
function EditPage(name,x,y,o){o=o||{};const s=Screen(name,x,y);StatusBar(s);const pane=!!o.pane;ETop(s,o.title||"Take 4",{pane});
 if(pane){Stage(s,92,392,o);PlayRow(s,396,o.time||"0:07",o.total||"1:10");Track(s,432);R(s,0,496,414,400,V.camBg,null,{name:"pane (camBg)"})}
 else{Stage(s,92,616,o);PlayRow(s,620,o.time||"0:07",o.total||"1:10");Track(s,656);
  if(o.notice){const n=Fr(s,{name:"notice row in the summary's place (captionMedium camText2, 16 in)",x:0,y:728,width:414,height:52,layout:"horizontal",alignItems:"center",padding:[0,16]});TxW(n,o.notice,jk(500,12,16/12),V.t2)}
  else Summary(s,728,o.sum||"1 min 10 sec · 61 MB · 1080p");Strip(s,{tag:o.tag,applied:o.applied})}
 return s}
// the pane bar (PaneBar as built): hairline at 814, Cancel xmark at the leading edge, the name centred with its tag, Apply (checkmark accent) only on a full pane
function PaneBar(s,name,o){o=o||{};R(s,0,814,414,1,V.cl,null,{name:"hairline (camLine)"});IcA(s,25,828,20,"x",V.t2,{name:"Cancel (xmark 20, camText2)"});
 const c=Fr(s,{name:"pane name",y:826,layout:"horizontal",gap:6,alignItems:"center"});Tx(c,name,jk(600,15,1.3),"#FFFFFF",{name:"name (SemiBold 15)"});if(o.tag)ProTag(c,o.tag,{});Update(c,{x:207-wOf(c)/2});
 if(o.apply)IcA(s,367,827,22,"check",V.acc,{name:"Apply (checkmark 22, accent)"});Home(s)}
// caption style swatches (the strip's StyleSwatch look): 72 x 48 camControl, the words in the style, the label under
function Swatches(p,o){o=o||{};const r=Fr(p,{name:o.teaser?"teaser: the three styles as a still (inert, one element)":"style swatches",width:"fill_container",layout:"horizontal",gap:8});
 [["Spotlight","hl"],["Banner","band"],["Calm","calm"]].forEach((st,i)=>{const c=Fr(r,{name:"swatch "+st[0],layout:"vertical",gap:6,alignItems:"center"});const b=Fr(c,{name:"swatch face (72 x 48, camControl, radius 4)",width:72,height:48,cornerRadius:RMARK,fill:V.ctl,layout:"horizontal",justifyContent:"center",alignItems:"center",gap:4},(o.chosen===i)?{stroke:V.acc,strokeWidth:2,strokeAlignment:"inner"}:{});
  if(st[1]==="band"){const bd=Fr(b,{name:"band",layout:"horizontal",gap:4,padding:[2,5],fill:"#000000",cornerRadius:2});Tx(bd,"say",jk(800,12,1.2),"#FFFFFF");Tx(bd,"hello",jk(800,12,1.2),V.acc)}
  else{Tx(b,"say",jk(st[1]==="hl"?800:500,12,1.2),"#FFFFFF");Tx(b,"hello",jk(st[1]==="hl"?800:500,12,1.2),st[1]==="hl"?V.acc:"#FFFFFF")}
  Tx(c,st[0],jk(500,13,1.3),(o.chosen===i)?V.t1:V.t2,{name:"label (footnote)"})});return r}

// ---- the camera, one camera upright (design/camera-tools: the picture under Darkness 60%, the top row, the box, the knob, the band and five tiles, Record)
function Box(s,o){const x=o.x,y=o.y,w=o.w,h=o.h,size=32,st=sf(400,size,1.0);const b=Fr(s,{name:"script box "+w+" x "+h,x,y,width:w,height:h,clip:true,layout:"none"});
 ["Hi, my name is","Tim. This is my","first video in","English. I feel a"].forEach((l,i)=>T(b,12,44+i*size,l,st,"#FFFFFF",{name:"line "+(i+1)}));
 R(s,x,y,w,h,"#00000000",12,{name:"box outline (white 40%, 1 pt, radius 12)",stroke:"#FFFFFF66",strokeWidth:1,strokeAlignment:"inner"});const c=Fr(s,{name:"resize handle (28 white)",x:x+14-14,y:y+h-14-14,width:28,height:28,cornerRadius:14,fill:"#FFFFFF",layout:"none"});IcA(c,7,7,14,"move-diagonal","#000000");return b}
function Disc(p,x,y,icon,o){o=o||{};const d=Fr(p,{name:o.name||("chrome button "+icon+" (44, black 35%)"),x,y,width:44,height:44,cornerRadius:22,fill:"#00000059",layout:"none"});IcA(d,11,11,22,icon,o.fill||"#FFFFFF");return d}
function MicDisc(p,x,y){const d=Fr(p,{name:"Microphone (live level)",x,y,width:44,height:44,cornerRadius:22,fill:"#00000059",layout:"none"});const MIC="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z M19 10v2a7 7 0 0 1-14 0v-2 M12 19v3";Insert(d,{type:"path",name:"mic",x:11,y:11,width:22,height:22,fill:"#00000000",stroke:"#FFFFFF",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",geometry:MIC,viewBox:[0,0,24,24]});return d}
function Knob(s,cx,top){const k=Fr(s,{name:"Thumb scroll knob (72 x 104)",x:cx-36,y:top+8,width:72,height:104,cornerRadius:36,fill:"#00000073",stroke:"#FFFFFFB3",strokeWidth:1.5,strokeAlignment:"inner",layout:"none"});IcA(k,27,12,18,"chevron-up","#FFFFFF");Insert(k,{type:"path",name:"play",x:31,y:46,width:11,height:12,fill:"#FFFFFF",geometry:"M0 0 L11 6 L0 12 Z",viewBox:[0,0,11,12]});IcA(k,27,74,18,"chevron-down","#FFFFFF");return k}
const CTOOLS={more:["More","six-dots"],size:["Size","a-large-small"],speed:["Speed","gauge"],dark:["Darkness","contrast"],dual:["Dual","picture-in-picture-2"]};
function CamTile(p,x,w,key,tag){const t=CTOOLS[key];const f=Fr(p,{name:"tile "+t[0]+(tag?" (PRO "+tag+")":""),x,y:0,width:w,height:56,layout:"none",cornerRadius:RAD});const ix=Math.round((w-22)/2);
 if(t[1]==="six-dots"){const g=Fr(f,{name:"circle.grid.3x2.fill (22)",x:ix,y:8,width:22,height:22,layout:"none"});for(let r=0;r<2;r++)for(let c=0;c<3;c++)E(g,1+c*7.5,5+r*7.5,5,5,"#FFFFFF",{name:"dot"})}else IcA(f,ix,8,22,t[1],"#FFFFFF");
 T(f,0,35,t[0],Object.assign(jk(500,13,16/13),{textAlign:"center"}),"#FFFFFF",{name:"label",width:w,textGrowth:"fixed-width"});if(tag)ProTag(f,tag,{x:ix+14,y:2});return f}
function Camera(s,o){o=o||{};R(s,0,0,414,896,{type:"image",url:IMG.cam,mode:"cover"},null,{name:"camera preview (stand-in)"});R(s,0,0,414,896,"#00000099",null,{name:"Darkness (black 60%)"});
 StatusBar(s);Disc(s,16,64,"x",{name:"Close (44)"});MicDisc(s,354,64);Box(s,{x:143,y:132,w:255,h:154});
 R(s,0,690,414,206,"#1A1A1AD9",null,{name:"band (camBg 85%)"});Knob(s,207,566);
 const r=Fr(s,{name:"tool row (5 tiles)",x:16,y:698,width:382,height:56,layout:"none"});const tw=382/5;["size","speed","dark","dual","more"].forEach((k,i)=>CamTile(r,i*tw,tw,k,k==="dual"?o.dualTag:null));
 Disc(s,207-36-32-44,780,"refresh-cw",{name:"Flip camera (44)"});const m=Fr(s,{name:"Record (72)",x:171,y:766,width:72,height:72,layout:"none"});E(m,0,0,72,72,V.camBg);E(m,0,0,72,72,"#00000000",{stroke:"#434343",strokeWidth:2,strokeAlignment:"inner"});E(m,5,5,62,62,V.rec,{name:"disc (62, rec)"});
 Home(s);return s}

// the screen's lower edge on a frame drawn taller than the screen (the page scrolls past it): annotation, not UI
function Fold(s){R(s,0,895,414,2,AN,null,{name:"annotation: the XR screen ends here (896); the rest is reached by scrolling"});Ann(s,214,900,"896: the screen ends here, the rest scrolls")}
