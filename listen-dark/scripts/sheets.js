// ---- the dark sheets: bar, voice rows, picker, guide, sentence editor
function Dim(s){R(s,0,0,414,896,"#00000066",null,{name:"system dim"})}
// one row at every size: the bar's words stop at the large size (Large Content Viewer from there), so the bar stays 44
function SheetBar(p,S,o){o=o||{};const ax=false;const b=Fr(p,{name:"sheet bar (44; one row at every size)",width:"fill_container",height:ax?56:44,layout:"none"});
 const fs=ax?25:15;
 if(o.left){const l=Fr(b,{name:o.left+" (subheadlineMedium, accent)",x:0,y:0,height:ax?56:44,layout:"horizontal",alignItems:"center"});Tx(l,o.left,jk(500,fs),V.acc)}
 if(o.right){const r=Fr(b,{name:o.right+" (subheadlineBold, accent"+(o.rightOff?", disabled 45%":"")+")",x:0,y:0,width:382,height:ax?56:44,layout:"horizontal",alignItems:"center",justifyContent:"end"});Tx(r,o.right,jk(700,fs),V.acc,o.rightOff?{opacity:0.45}:{})}
 const tw=Fr(b,{name:"title (barCompact, camText"+(o.sub?"; pager captionMedium camText2":"")+")",x:91,y:0,width:200,height:ax?56:44,layout:"vertical",justifyContent:"center",alignItems:"center",gap:1});
 Tx(tw,o.title,br(600,o.titleSize||(ax&&!o.sub?26:16)),V.t1,{name:"title"});if(o.sub)Tx(tw,o.sub,jk(500,12),V.t2,{name:"pager"});return b}
function Badge(p,S,q){const nat=q!=="Basic";const f=Fr(p,{name:"quality badge "+q+(nat?" (mint face, #1A1A1A words)":" (camBg face, camText2 words)"),height:S.ax?0:18,layout:"horizontal",alignItems:"center",padding:S.ax?[3,8]:[0,6],cornerRadius:RMARK,fill:nat?V.mint:V.camBg});if(S.ax)Update(f,{height:"fit_content"});Tx(f,q,jk(600,S.ax?22:12,1.2),nat?V.camBg:V.t2,{name:"label"});return f}
function VoiceRow(p,S,o){const r=Fr(p,{name:"voice row "+o.name+(o.chosen?" (chosen)":""),width:"fill_container",layout:"horizontal",gap:12,alignItems:S.ax?"start":"center",padding:S.ax?[14,14]:[12,14]});
 const col=Fr(r,{name:"words",width:"fill_container",layout:"vertical",gap:S.ax?6:2});
 const top=Fr(col,{name:"name and badge",width:"fill_container",layout:S.ax?"vertical":"horizontal",gap:S.ax?6:8,alignItems:S.ax?"start":"center"});Tx(top,o.name,jk(600,S.sub,S.lh),V.t1,{name:"name (subheadline, camText)"});Badge(top,S,o.q);
 TxW(col,o.detail,jk(500,S.cap,S.lh),V.t2,{name:"detail (captionMedium, camText2)"});
 const tr=Fr(r,{name:"trailing (24 slot)",width:S.ax?34:24,height:S.ax?34:24,layout:"horizontal",justifyContent:"center",alignItems:"center"});
 if(o.playing)Ic(tr,S.ax?30:18,"audio-lines",V.acc,{name:"sample playing (waveform, accent)"});else if(o.chosen)Ic(tr,S.ax?30:18,"check",V.acc,{name:"checkmark (accent)"});return r}
function Group(p,rows){const g=Fr(p,{name:"group (camControl over camBg, radius 8)",width:"fill_container",fill:V.ctl,cornerRadius:RAD,layout:"vertical",clip:true});rows.forEach((fn,i)=>{if(i){const l=Fr(g,{name:"hairline inset 14",width:"fill_container",layout:"vertical",padding:[0,0,0,14]});R(l,0,0,"fill_container",1,V.cl,null,{name:"camLine",width:"fill_container"})}fn(g)});return g}
function LinkRow(p,S,label){const f=Fr(p,{name:"guide link row (row button 44)",width:"fill_container",fill:V.ctl,cornerRadius:RAD,layout:"horizontal",gap:10,alignItems:"center",padding:S.ax?[12,14]:[0,14]});if(!S.ax)Update(f,{height:44});Ic(f,S.ax?34:16,"circle-arrow-down",V.acc,{name:"arrow.down.circle (accent)"});TxW(f,label,jk(500,S.row,S.lh),V.t1,{name:"label (row, camText)"});Ic(f,S.ax?24:14,"chevron-right",V.t2,{name:"chevron (camText2)"});return f}
function PickerSheet(s,S,o){o=o||{};Dim(s);const ax=S.ax;
 const sh=Fr(s,{name:"Voice picker (fitted dark sheet)",x:0,y:300,width:414,fill:V.camBg,cornerRadius:[RAD,RAD,0,0],layout:"vertical",gap:0,padding:[6,16,34+16,16],clip:true});
 SheetBar(sh,S,{title:"Voice",right:"Done"});Gap(sh,8);
 Group(sh,[g=>VoiceRow(g,S,{name:"Female",q:o.fq||"Basic",detail:o.fd||"Samantha reads until you download Ava.",chosen:true,playing:o.playing}),g=>VoiceRow(g,S,{name:"Male",q:o.mq||"Basic",detail:o.md||"Aaron reads until you download Tom."})]);
 const fw=Fr(sh,{name:"footer",width:"fill_container",layout:"vertical",padding:[8,14,0,14]});TxW(fw,"Choosing a voice plays a short sample.",jk(500,S.foot,S.lh),V.t2,{name:"footer (footnote, camText2)"});
 if(o.link!==false){Gap(sh,16);LinkRow(sh,S,o.link||"How to get Ava and Tom")}
 if(o.top!=null){Update(sh,{y:o.top,height:896-o.top})}else{const h=hOf(sh);Update(sh,{y:896-h})}Home(s);return sh}
function StatusRow(p,S,name,label,ready){const r=Fr(p,{name:"status row "+name,width:"fill_container",layout:"horizontal",gap:12,alignItems:"center",padding:[10,14]});
 Ic(r,20,ready?"circle-check":"circle-arrow-down",ready?V.mint:V.t2,{name:ready?"checkmark.circle.fill (mint)":"arrow.down.circle (camText2)"});
 const c=Fr(r,{name:"words",width:"fill_container",layout:"vertical",gap:2});Tx(c,name,jk(600,15),V.t1,{name:"name (subheadline, camText)"});Tx(c,label,jk(500,12),V.t2,{name:"detail (captionMedium, camText2)"});
 Tx(r,ready?"Downloaded":"Not yet",jk(500,13),ready?V.t1:V.t2,{name:"status word (footnote)"});return r}
function Step(p,n,html){const r=Fr(p,{name:"step "+n,width:"fill_container",layout:"horizontal",gap:12,alignItems:"start"});const d=Fr(r,{name:"number disc (accent, accentInk)",width:24,height:24,cornerRadius:12,fill:V.acc,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(d,String(n),jk(700,13,1),V.ink,{name:"number"});
 const w=Fr(r,{name:"words",width:"fill_container",layout:"vertical",padding:[2,0,0,0]});
 // bold names: a run of text nodes in a wrapping line is not possible in pen, so a step is one text with the names in Bold drawn as separate nodes only when the step fits one line
 const parts=html.split("**");if(parts.length===1){TxW(w,html,jk(500,14),V.t1)}else{const line=Fr(w,{name:"line",width:"fill_container",layout:"horizontal",gap:0});parts.forEach((t,i)=>{if(t)Tx(line,t.replace(/ /g," "),jk(i%2?700:500,14),V.t1,{name:i%2?"bold name":"words"})})}return r}
function GuideSheet(s,S,o){o=o||{};Dim(s);const ready=o.ready;let top=54;
 const sh=Fr(s,{name:"Voice guide (dark sheet, large detent)",x:0,y:top,width:414,height:896-top,fill:V.camBg,cornerRadius:[RAD,RAD,0,0],layout:"none",clip:true});
 const pin=Fr(sh,{name:"Pinned actions (safeAreaInset bottom)",x:0,y:0,width:414,fill:V.camBg,layout:"vertical",gap:4,padding:[12,20,34+4,20]});
 if(ready)Btn(pin,S,"Start listening","p");else{Btn(pin,S,"Got it","p");TextBtn(pin,S,"Keep the basic voice")}
 const ph=hOf(pin);Update(pin,{y:896-top-ph});
 const sc=Fr(sh,{name:"Scrolling content",x:0,y:0,width:414,height:896-top-ph,layout:"none",clip:true});
 const col=Fr(sc,{name:"column",x:20,y:24,width:374,layout:"vertical",gap:0});
 IconTile(col,S,ready?"check":"volume-2",ready?V.mint:V.acc);Gap(col,16);
 TxW(col,ready?"Ava and Tom are ready":"Get two natural voices",br(600,20),V.t1,{name:"title (headline, camText)"});Gap(col,8);
 TxW(col,ready?"Listen now reads with a natural voice. Switch between Ava and Tom with the voice button at the top.":"The voices on this iPhone sound robotic. Apple has two natural ones, Ava and Tom. They are free, and you download them once.",jk(500,14),V.t1,{name:"message (row, camText)"});Gap(col,20);
 Group(col,[g=>StatusRow(g,S,"Ava","Female voice, American English",ready),g=>StatusRow(g,S,"Tom","Male voice, American English",ready)]);
 if(!ready){const wn=Fr(col,{name:"Wi-Fi note",width:"fill_container",layout:"horizontal",gap:8,alignItems:"start",padding:[10,14,0,14]});const iw=Fr(wn,{name:"glyph slot",height:17,layout:"horizontal",alignItems:"center"});Ic(iw,14,"wifi",V.t2);TxW(wn,"The voices are free from Apple. They are large downloads, so use Wi-Fi.",jk(500,13),V.t2,{name:"note (footnote, camText2)"});
  Gap(col,20);const st=Fr(col,{name:"steps",width:"fill_container",layout:"vertical",gap:12});
  ["Open the **Settings** app.","Tap **Accessibility**.","Tap **Spoken Content**.","Tap **Voices**, then **English**.","In the **English (US)** section, find **Ava** and download **Ava (Enhanced)**.","Do the same for **Tom**.","Come back to Sayfie. It switches to the new voice by itself."].forEach((t,i)=>Step2(st,i+1,t));}
 if(!ready)R(sh,0,896-top-ph,414,1,V.cl,null,{name:"rule over the pinned actions (content scrolls under)"});
 if(ready){const ch=24+hOf(col)+16;const H=ch+ph;top=896-H;Update(sh,{y:top,height:H});Update(sc,{height:ch});Update(pin,{y:ch})}
 Home(s);return sh}
// a step with bold names that wraps: words laid out like the reading text
function Step2(p,n,md){const r=Fr(p,{name:"step "+n,width:"fill_container",layout:"horizontal",gap:12,alignItems:"start"});const d=Fr(r,{name:"number disc (accent, accentInk)",width:24,height:24,cornerRadius:12,fill:V.acc,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(d,String(n),jk(700,13,1),V.ink,{name:"number (footnoteBold, accentInk)"});
 const w=Fr(r,{name:"words",width:338,height:20,layout:"none"});const toks=[];md.split("**").forEach((t,i)=>{t.split(" ").filter(x=>x).forEach(x=>toks.push({w:x,b:i%2===1}))});
 const st=b=>({fontFamily:"Plus Jakarta Sans",fontWeight:b?"700":"500",fontSize:14,lineHeight:1.26});const sp=spaceW(st(false));let x=0,line=0;const lh=18.6;
 toks.forEach(t=>{const wd=mw(t.w,st(t.b));const glue=/^[.,]$/.test(t.w);if(x>0&&!glue&&x+sp+wd>338){line++;x=0}const tx=x>0&&!glue?x+sp:x;T(w,tx,3+line*lh,t.w,st(t.b),V.t1,{name:t.b?"name (Bold)":"word"});x=tx+wd});Update(w,{height:3+(line+1)*lh});return r}
// ---- the Split take camera behind the editor (a drawing of the built camera, darkness black 60%)
function Camera(s,o){o=o||{};R(s,0,0,414,896,{type:"image",url:"./images/camera-front.png",mode:"cover"},null,{name:"camera preview (stand-in photo)"});R(s,0,0,414,896,"#00000099",null,{name:"Darkness (black 60%, default)"});
 const disc=(x,y,icon)=>{const d=Fr(s,{name:"camera chrome "+icon+" (black 35% disc 44)",x,y,width:44,height:44,cornerRadius:22,fill:"#00000059",layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(d,22,icon,"#FFFFFF")};
 disc(16,60,"x");disc(302,60,"mic");disc(354,60,"settings");disc(91,120,"pencil");
 const box=Fr(s,{name:"sentence box (the camera's own)",x:143,y:120,width:254,height:186,cornerRadius:16,stroke:"#FFFFFF80",strokeWidth:1,layout:"vertical",padding:[44,13,0,13]});TxW(box,o.sentence||"First, we choose the beans by hand.",{fontFamily:"Inter",fontWeight:"500",fontSize:31,lineHeight:1.05},"#FFFFFFE6");
 const pg=Fr(s,{name:"pager",x:143,y:322,width:254,height:30,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(pg,"Sentence 4 of 12",inr(600,15),"#FFFFFFE6");
 StatusBar(s)}
function EditorSheet(s,S,o){o=o||{};const ax=S.ax;const kt=550;Dim(s);
 const sh=Fr(s,{name:"Sentence editor (fitted dark sheet on the keyboard)",x:0,y:300,width:414,fill:V.camBg,cornerRadius:[RAD,RAD,0,0],layout:"vertical",gap:0,padding:[6,16,16,16],clip:true});
 SheetBar(sh,S,{left:"Cancel",right:"Save",rightOff:o.saveOff,title:"Edit sentence",titleSize:16,sub:"Sentence 4 of 12"});Gap(sh,8);
 const size=ax?53:17,ls=ax?18.7:6;const box=size*1.26,pitch=box+ls;
 const f=Fr(sh,{name:"field (camControl over camBg, radius 8; Jakarta Regular 17 camText on a 27.4 pt line; 3 to 6 lines)",width:"fill_container",fill:V.ctl,cornerRadius:RAD,layout:"none",clip:true});
 const text=o.text==null?"First, we pick every bean by hand.":o.text;const minH=12+3*box+2*ls+12;let h=minH;
 if(text){const tk=text.split(" ").map(w=>({w,c:V.t1}));const th=Words(f,14,12,354,size,ls,tk);h=Math.max(minH,12+th+12);
  if(o.caret!==false){const st={fontFamily:"Plus Jakarta Sans",fontWeight:"400",fontSize:size};const lines=Math.round((th-box)/pitch);const last=tk.filter(t=>t.x!=null);const lt=tk[tk.length-1];R(f,14+lt.x+lt.wd+1,12+lines*pitch+(box-size*1.3)/2,2,size*1.3,V.acc,1,{name:"caret (accent)"})}}
 else{T(f,14,12,"Sentence 4",{fontFamily:"Plus Jakarta Sans",fontWeight:"400",fontSize:size,lineHeight:1.26},V.t2,{name:"prompt (camText2)"});R(f,14,12+(box-size*1.3)/2,2,size*1.3,V.acc,1,{name:"caret (accent)"})}
 Update(f,{height:Math.min(h,ax?400:12+6*box+5*ls+12)});
 if(o.notes&&o.notes.length){Gap(sh,8);const n=Fr(sh,{name:"notes (footnote, camText2; aligned with the field's text)",width:"fill_container",layout:"vertical",gap:6,padding:[0,14,0,14]});o.notes.forEach(t=>TxW(n,t,jk(500,S.foot,S.lh),V.t2,{name:"note"}))}
 const sh_h=hOf(sh);Update(sh,{y:kt-sh_h});if(kt-sh_h<54){Update(sh,{y:54,height:kt-54})}Keyboard(s,{sugg:o.sugg});return sh}
