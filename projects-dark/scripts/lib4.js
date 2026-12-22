// ---- theme round 4: Projects, New script, Script, camera primer (dark)
Object.assign(S0,{pt:16,body:17,ft:22,hl:20,sub:15,tile:44,tileIcon:22,bodyLh:25.4,ftLh:1.2});
Object.assign(S5,{pt:51,body:53,ft:56,hl:55,sub:49,tile:56,tileIcon:30,bodyLh:70.8,ftLh:1.15});
const PH=V.t2; // placeholder colour (camText3 is never text)
const PIMG={coffee:"./images/take3.jpg",weekly:"./images/project-weekly.jpg",first:"./images/project-first.jpg",t2:"./images/take2.jpg",land:"./images/take1-landscape.jpg"};
function ScriptTile(p,S,o){o=o||{};const t=Fr(p,{name:"script tile (no take yet): camControl, text.document 22 camText2, radius 0",width:64,height:64,cornerRadius:0,fill:V.ctl,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(t,22,"file-text",V.t2,{name:"text.document"});return t}
function PThumb(p,S,img){if(img==="tile")return ScriptTile(p,S);return Thumb(p,S,img==="loading"?null:img)}
function Marks(p,S,text){const f=Fr(p,{name:"marks line (waiting dot + marks)",width:"fill_container",layout:"horizontal",gap:6,alignItems:"start"});
 const lh=Math.round(S.cap*(S.ax?1.22:1.3));const dw=Fr(f,{name:"dot slot",width:S.ax?10:6,height:lh,layout:"horizontal",alignItems:"center"});const dz=S.ax?10:6;R(dw,0,0,dz,dz,V.acc,dz/2,{name:"waiting dot (accent, round; 6, scaled, 10 at most)"});
 TxW(f,text,jk(600,S.cap,S),V.t1,{name:"marks"});return f}
function ProjectCard(p,S,o){const c=Card(p,S,{name:"Project card "+o.title,fill:o.pressed?V.ctl:V.camBg,pad:[8,2,8,8],gap:0});
 const words=col=>{TxW(col,o.title,br(600,S.pt,1.2),V.t1,{name:"title"});TxW(col,o.read,jk(500,S.cap,S),V.t2,{name:"read time"});if(o.marks)Marks(col,S,o.marks)};
 if(S.ax){const st=Fr(c,{name:"stack",width:"fill_container",layout:"vertical",gap:8});const top=Fr(st,{name:"picture and More",width:"fill_container",layout:"horizontal",justifyContent:"space_between",alignItems:"start"});PThumb(top,S,o.img);More(top,S);const col=Fr(st,{name:"words",width:"fill_container",layout:"vertical",gap:4,padding:[0,12,4,6]});words(col)}
 else{const L=Fr(c,{name:"layout",width:"fill_container",layout:"horizontal",gap:4,alignItems:"center"});const pw=Fr(L,{name:"picture and words",width:"fill_container",layout:"horizontal",gap:12,alignItems:"center"});PThumb(pw,S,o.img);const col=Fr(pw,{name:"words",width:"fill_container",layout:"vertical",gap:2});words(col);More(L,S)}
 return c}
const CARDS=[{title:"Our Coffee Story",read:"1 min 5 sec to read aloud",marks:"Split take in progress",img:PIMG.coffee},{title:"Weekly Update for the Team",read:"2 min to read aloud",marks:"1 unfinished take",img:PIMG.weekly},{title:"About Me for the Interview",read:"45 sec to read aloud",marks:"Draft",img:"tile"},{title:"My First Video",read:"30 sec to read aloud",img:PIMG.first},{title:"Untitled",read:"10 sec to read aloud",img:"tile"}];
function BarLarge(s,S,o){o=o||{};const b=Fr(s,{name:"Navigation bar (system, transparent at rest)",x:0,y:44,width:414,height:44,layout:"none"});
 const a=Fr(b,{name:"New script (plus, 44 target)",x:303,y:0,width:44,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(a,24,"plus",V.acc,{name:"plus"});
 const g=Fr(b,{name:"Settings (gearshape, 44 target)",x:358,y:0,width:44,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(g,23,"settings",V.acc,{name:"gearshape"});
 if(o.scrolled){R(s,0,44,414,44,V.blk,null,{name:"bar background (scrolled)"});Move(b,s);const tw=Fr(s,{name:"inline title",x:107,y:55,width:200,layout:"horizontal",justifyContent:"center"});Tx(tw,o.title||"Projects",br(600,18),V.t1,{name:"inline title"});R(s,0,88,414,1,V.cl,null,{name:"bar hairline (scrolled)"})}
 return b}
function BarInline(s,S,o){const b=Fr(s,{name:"Navigation bar (system, black, inline)",x:0,y:44,width:414,height:44,layout:"none"});
 IcA(b,4,8,28,"chevron-left",V.acc,{name:"back chevron"});T(b,30,11,o.back,jk(600,17),V.acc,{name:"back label"});
 const tw=Fr(b,{name:"title wrap",x:157,y:11,width:100,layout:"horizontal",justifyContent:"center"});Tx(tw,o.title,br(600,18),V.t1,{name:"inline title"});
 if(o.save){const r=Fr(b,{name:"Save item",x:294,y:11,width:100,layout:"horizontal",justifyContent:"end"});Tx(r,"Save",jk(700,17),o.save==="on"?V.acc:"#FFFFFF4D",{name:o.save==="on"?"Save (accent)":"Save (disabled: the system's)"})}
 return b}
function IconTile(p,S,icon,col,o){o=o||{};const z=o.size||S.tile;const t=Fr(p,{name:"icon tile ("+icon+")",width:z,height:z,cornerRadius:4,fill:V.ctl,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(t,o.icon||S.tileIcon,icon,col,{name:icon});return t}
function EmptyBlock(p,S,o){const f=Fr(p,{name:"Dark empty state",width:"fill_container",layout:"vertical",gap:0});if(!S.ax)IconTile(f,S,o.icon,o.tone==="neutral"?V.t2:V.acc);
 const tw=Fr(f,{name:"title wrap",width:"fill_container",layout:"vertical",padding:[S.ax?0:16,0,0,0]});TxW(tw,o.title,br(600,S.hl,1.2),V.t1,{name:"title"});
 if(o.message){const mw=Fr(f,{name:"message wrap",width:"fill_container",layout:"vertical",padding:[6,0,0,0]});TxW(mw,o.message,jk(500,S.sub,S),V.t2,{name:"message"})}return f}
function Btn(p,S,label,kind,o){o=o||{};const pr=kind==="p";const f=Fr(p,Object.assign({name:(pr?"primary ":"secondary ")+label,width:o.w||"fill_container",fill:pr?(o.pressed?V.accD:V.acc):V.ctl,cornerRadius:4,layout:"horizontal",gap:8,justifyContent:"center",alignItems:"center",padding:S.ax?[14,16]:[0,16]},S.btnH?{height:S.btnH}:{},o.op?{opacity:o.op}:{}));
 if(o.icon)Ic(f,S.i18,o.icon,pr?V.ink:V.t1);Tx(f,label,jk(700,S.btn,S),pr?V.ink:V.t1,S.ax?{width:"fill_container",textGrowth:"fixed-width",textAlign:"center"}:{name:"label"});return f}
function TextBtn(p,S,label,o){o=o||{};const f=Fr(p,{name:"text button "+label,width:o.w||"fill_container",layout:"horizontal",justifyContent:o.align||"center",alignItems:"center",padding:S.ax?[8,0]:[0,0]},);if(!S.ax)Update(f,{height:44});Tx(f,label,jk(600,S.sub,S),V.acc,{name:"label"});return f}
function Dock(s,S,build){const d=Fr(s,{name:"Dock",x:0,y:0,width:414,fill:V.blk,layout:"vertical",gap:8,padding:[12,20,42,20]});build(d);let h=0;Get(d,(n,c)=>{if(c.depth===0)h=c.bounds.height;c.skipChildren()});Update(d,{y:896-h});return 896-h}
function ProjectsPage(name,x,y,S,o){o=o||{};const s=Screen(name,x,y);StatusBar(s);
 let dockY=896;if(o.dock)dockY=Dock(s,S,o.dock);
 const sc=Fr(s,{name:"Scroll area",x:0,y:88,width:414,height:dockY-88,layout:"none",clip:true});
 const col=Fr(sc,{name:"Column",x:20,y:o.scroll?-o.scroll:0,width:374,layout:"vertical",gap:0});
 const tf=Fr(col,{name:"Large title",width:"fill_container",layout:"vertical",padding:[5,0,14,0]});Tx(tf,"Projects",br(700,S.title),V.t1,{name:"large title"});
 const list=Fr(col,{name:"List",width:"fill_container",layout:"vertical",gap:10});if(o.fill)o.fill(list,s);
 BarLarge(s,S,{scrolled:o.scrolled});Home(s);return s}
// ---- the Script page
const REC="D";
const EDV={A:{name:"A: camText on black",col:V.t1,panel:false,size:17,lh:25.4},B:{name:"B: camText2 on black",col:V.t2,panel:false,size:17,lh:25.4},C:{name:"C: camText on a camBg panel",col:V.t1,panel:true,size:17,lh:25.4},D:{name:"D: camText2 on black, 17 on 27.4",col:V.t2,panel:false,size:17,lh:27.4}};
function hOf(id){let h=0;Get(id,(n,c)=>{if(c.depth===0)h=c.bounds.height;c.skipChildren()});return h}
function bOf(id){let b=null;Get(id,(n,c)=>{if(c.depth===0)b=c.bounds;c.skipChildren()});return b}
function Caret(p,x,y,h,o){return R(p,x,y,2,h,V.acc,1,Object.assign({name:"caret (the tint, accent)"},o||{}))}
function TitleField(s,S,y,o){o=o||{};const f=Fr(s,{name:"Title field (fieldTitle: Jakarta SemiBold 22)",x:20,y,width:374,layout:"vertical",padding:[12,0,12,0]});
 const st=jk(600,S.ft,{lh:S.ax?1.26:34/22});const t=TxW(f,o.text||"Give it a name",st,o.text?V.t1:PH,{name:o.text?"title":"prompt (camText2)"});
 const h=hOf(f);
 if(o.caret){const lh=S.ax?S.ft*1.26:34;let cx=20;if(o.text){const m=Insert(document,Object.assign({type:"text",name:"m",x:-9000,y:-9000,content:o.text,fill:"#fff"},st));cx=20+bOf(m).width+1;Delete(m)}Caret(s,cx,y+12+5,lh-10)}
 if(!o.noRule)R(s,20,y+h,374,1,V.cl,null,{name:"title rule (camLine 1, inset 20)"});return y+h+1}
function Editor(s,S,top,bottom,o){const v=EDV[o.v||REC];const size=S.ax?S.body:v.size;const lh=S.ax?Math.round((53*1.26+(v.lh-21.4))*10)/10:v.lh;const st={fontFamily:"Plus Jakarta Sans",fontWeight:"400",fontSize:size,lineHeight:lh/size};
 const pan=v.panel;const fx=pan?20:0,fy=pan?top+12:top,fw=pan?374:414,fh=(pan?bottom-12:bottom)-fy;
 const fr=Fr(s,Object.assign({name:"Editor ("+v.name+(S.ax?"":", 17 on "+lh)+")",x:fx,y:fy,width:fw,height:fh,layout:"none",clip:true},pan?{fill:V.camBg,cornerRadius:4}:{}));
 const tx=pan?17:21,tw=pan?340:372,ty0=pan?12:8;
 if(!o.paras||!o.paras.length){TxW(fr,o.placeholder,st,PH,{name:"placeholder",x:tx,y:ty0,width:tw});if(o.caretStart)Caret(fr,tx,ty0+(lh-size*1.3)/2,size*1.3);return fr}
 const col=Fr(fr,{name:"text",x:tx,y:ty0,width:tw,layout:"vertical",gap:o.lines?0:lh});
 const ids=o.paras.map((p,i)=>TxW(col,p,st,v.col,{name:"paragraph "+(i+1)}));
 let off=0;if(o.start){const b=bOf(ids[o.start]);off=b.y}Update(col,{y:ty0-off+(o.nudge||0)});
 if(o.caret){const pi=o.caret.para;const words=o.paras[pi].split(" ");const k=words.findIndex((w,i)=>i>=(o.caret.from||0)&&w===o.caret.after);
  const probe=(txt,fixed)=>{const m=Insert(document,Object.assign({type:"text",name:"probe",x:-9000,y:-9000,content:txt,fill:"#fff"},st,fixed?{width:tw,textGrowth:"fixed-width"}:{}));const b=bOf(m);Delete(m);return b};
  const lines=n=>Math.round(probe(words.slice(0,n).join(" "),true).height/lh);
  const L=lines(k+1);let start=k;while(start>0&&lines(start)===L)start--;
  const w=probe(words.slice(start,k+1).join(" "),false).width;const pb=bOf(ids[pi]);const cy=ty0-off+(o.nudge||0)+pb.y+(L-1)*lh;const ch=size*1.3;
  Caret(fr,tx+w+1,cy+(lh-ch)/2,ch)}
 return fr}
function FooterDown(s,S,o){o=o||{};if(o.S)S=o.S;const f=Fr(s,{name:"Footer (keyboard down)",x:0,y:0,width:414,layout:"vertical",gap:6,padding:[S.ax?10:16,8,S.ax?10:16,20],fill:V.blk});
 const row=Fr(f,{name:"count and Share",width:"fill_container",layout:"horizontal",gap:12,alignItems:S.ax?"start":"center"});
 const cw=Fr(row,{name:"count wrap",width:"fill_container",layout:"vertical",padding:S.ax?[0,0,0,0]:[0,0,0,0]});TxW(cw,o.count,jk(500,S.foot,S),V.t2,{name:"count"});
 if(o.share!==false){const sh=Fr(row,{name:"Share (44 target)",width:44,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(sh,S.ax?28:20,"share",V.acc,{name:"square.and.arrow.up"})}
 const sub=Fr(f,{name:"notes",width:"fill_container",layout:"vertical",gap:6,padding:[0,12,0,0]});
 if(o.failed){const r=Fr(sub,{name:"Draft not saved",width:"fill_container",layout:"horizontal",gap:6,alignItems:"start"});const iw=Fr(r,{name:"glyph slot",height:Math.round(S.foot*(S.ax?1.22:1.3)),layout:"horizontal",alignItems:"center"});Ic(iw,S.ax?30:14,"triangle-alert",V.rec,{name:"exclamationmark.triangle"});TxW(r,"Draft not saved",jk(600,S.foot,S),V.rec,{name:"Draft not saved"})}
 if(o.long){const r=Fr(sub,{name:"Long script advice",width:"fill_container",layout:"horizontal",gap:6,alignItems:"start"});const iw=Fr(r,{name:"glyph slot",height:Math.round(S.foot*(S.ax?1.22:1.3)),layout:"horizontal",alignItems:"center"});Ic(iw,S.ax?30:14,"triangle-alert",V.t2,{name:"exclamationmark.triangle"});TxW(r,"Long script. A take is at most 30 minutes; split it into a few scripts.",jk(500,S.foot,S),V.t2,{name:"advice"})}
 const h=hOf(f);const y=896-34-h;Update(f,{y});R(s,0,y,414,1,V.cl,null,{name:"footer rule (camLine 1, full width)"});return y}
function FooterKb(s,S,o){o=o||{};const kt=o.kbTop||550;let y=kt-44;const f=Fr(s,{name:"Footer (keyboard up): count, hide keyboard",x:0,y,width:414,height:44,fill:V.blk,layout:"horizontal",alignItems:"center",gap:8,padding:[0,8,0,20]});
 if(o.long){const a=Fr(s,{name:"Long script advice (keyboard up)",x:0,y:0,width:414,fill:V.blk,layout:"horizontal",gap:6,alignItems:"start",padding:[10,20,0,20]});Ic(Fr(a,{name:"glyph slot",height:17,layout:"horizontal",alignItems:"center"}),14,"triangle-alert",V.t2);TxW(a,"Long script. A take is at most 30 minutes; split it into a few scripts.",jk(500,S.foot,S),V.t2,{name:"advice"});const ah=hOf(a);y=y-ah;Update(a,{y})}
 R(s,0,y,414,1,V.cl,null,{name:"footer rule"});
 Tx(f,o.count,jk(500,S.foot,S),V.t2,{name:"count"});if(o.failed){const r=Fr(f,{name:"Draft not saved",layout:"horizontal",gap:4,alignItems:"center"});Ic(r,14,"triangle-alert",V.rec);Tx(r,"Draft not saved",jk(600,S.foot,S),V.rec)}
 Fr(f,{name:"spacer",width:"fill_container",height:1});const hk=Fr(f,{name:"Hide keyboard (keyboard.chevron.compact.down, 44 target)",width:44,height:44,layout:"vertical",justifyContent:"center",alignItems:"center",gap:0});Ic(hk,20,"keyboard",V.acc,{name:"keyboard"});Ic(hk,12,"chevron-down",V.acc,{name:"chevron"});return y}
function Keyboard(s,o){o=o||{};const qt=o.qt!==false;const top=qt?550:595;const k=Fr(s,{name:"Keyboard (system, dark"+(qt?", QuickType":", no QuickType")+"; a drawing of iOS 18 on the XR)",x:0,y:top,width:414,height:896-top,fill:"#2B2B2D",layout:"none"});
 const r0=qt?52:8;
 if(qt){(o.sugg||["We","The","I"]).forEach((w,i)=>{const f=Fr(k,{name:"suggestion "+w,x:i*138,y:0,width:138,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(f,w,inr(400,17),"#FFFFFF")});
 R(k,138,10,1,24,"#FFFFFF33",null,{name:"divider"});R(k,276,10,1,24,"#FFFFFF33",null,{name:"divider"})}
 const key=(x,y,w,label,fn,icon,lit)=>{const f=Fr(k,{name:"key "+label,x,y,width:w,height:42,cornerRadius:5,fill:lit?"#FFFFFF":fn?"#464648":"#68686C",layout:"horizontal",justifyContent:"center",alignItems:"center",effect:[{type:"shadow",shadowType:"outer",offset:{x:0,y:1},blur:0,color:"#00000066"}]});if(icon)Ic(f,22,icon,lit?"#000000":"#FFFFFF");else Tx(f,label,inr(400,fn||label.length>1?16:23),"#FFFFFF");return f};
 const up=!!o.upper;const L=c=>up?c.toUpperCase():c;const p=40.8,kw=34.8;
 [..."qwertyuiop"].forEach((c,i)=>key(3+i*p,r0,kw,L(c)));[..."asdfghjkl"].forEach((c,i)=>key(23.4+i*p,r0+54,kw,L(c)));
 key(3,r0+108,47.5,"shift",true,"arrow-big-up",up);[..."zxcvbnm"].forEach((c,i)=>key(65+i*p,r0+108,kw,L(c)));key(362.5,r0+108,48,"delete",true,"delete");
 key(3,r0+162,46,"123",true);key(56,r0+162,45,"emoji",true,"smile");key(108,r0+162,199,"space",false);key(313,r0+162,98,o.ret||"return",true);
 const iy=r0+162+42+(qt?26:22);IcA(k,24,iy,26,"globe","#FFFFFFD9",{name:"next keyboard (globe)"});IcA(k,366,iy,25,"mic","#FFFFFFD9",{name:"dictation"});R(s,140,882,134,5,"#FFFFFF",3,{name:"home indicator"});return top}
function Band(p,S,lines,o){o=o||{};const f=Fr(p,{name:"Notice band (camControl over black, radius 4)",width:"fill_container",fill:V.ctl,cornerRadius:4,layout:"horizontal",gap:8,alignItems:"start",padding:[10,12,10,12]});
 const iw=Fr(f,{name:"glyph slot",height:Math.round(S.foot*(S.ax?1.22:1.3)),layout:"horizontal",alignItems:"center"});Ic(iw,S.ax?30:14,o.icon||"history",V.t2,{name:o.icon||"clock.arrow.circlepath"});
 const col=Fr(f,{name:"lines",width:"fill_container",layout:"vertical",gap:2});lines.forEach((l,i)=>{const stale=i===1;const st=jk(stale?600:500,S.foot,S),fill=stale||lines.length===1?V.t1:V.t2,nm={name:stale?"stale line (camText, SemiBold)":"restored line"};
  if(i===0&&o.discard){const row=Fr(col,{name:"first line, Discard changes at the right end",width:"fill_container",layout:"horizontal",gap:12,alignItems:"start"});TxW(row,l,st,fill,nm);const b=Fr(row,{name:"Discard changes (text button, footnoteStrong 13 accent, 44 tall to the touch, centred on this line)",layout:"horizontal"});Tx(b,"Discard changes",jk(600,S.foot,S),V.acc,{name:"label"})}
  else TxW(col,l,st,fill,nm)});return f}
function ScriptPage(name,x,y,S,o){const s=Screen(name,x,y);StatusBar(s);BarInline(s,S,{back:o.back||"Our Coffee Story",title:o.title||"Script",save:o.save===null?null:(o.save||"off")});
 let top=88;if(o.notes){const nw=Fr(s,{name:"Notes",x:20,y:100,width:374,layout:"vertical"});Band(nw,S,o.notes,{discard:true});top=100+hOf(nw)}
 if(o.deleted){const w=Fr(s,{name:"Deleted",x:20,y:108,width:374,layout:"vertical"});EmptyBlock(w,S,{icon:"trash-2",tone:"neutral",title:"This script was deleted"});Home(s);return s}
 const rule=TitleField(s,S,top,{text:o.titleText,caret:o.titleCaret,noRule:EDV[(o.editor&&o.editor.v)||REC].panel});
 let bottom;if(o.keyboard){const kt=Keyboard(s,o.kb);bottom=o.footer?FooterKb(s,S,Object.assign({kbTop:kt},o.footer)):kt}else{bottom=o.footer?FooterDown(s,S,o.footer):896-34;if(!o.footer)Home(s)}
 if(!o.keyboard&&o.footer)Home(s);
 Editor(s,S,rule,bottom,o.editor);return s}
// ---- the camera primer
function PrimerSheet(s,S,o){o=o||{};R(s,0,0,414,896,"#00000066",null,{name:"system dim"});
 const off=o.off;const sh=Fr(s,{name:off?"Camera primer, switched off":"Camera primer, asking",x:0,y:300,width:414,fill:V.camBg,cornerRadius:[4,4,0,0],layout:"vertical",gap:0,padding:[24,20,34+4,20]});
 const gap=(h)=>Fr(sh,{name:"gap "+h,width:"fill_container",height:h});
 IconTile(sh,S,"video",V.acc);gap(12);
 TxW(sh,off?"The camera and microphone are switched off for Sayfie":"See yourself, hear yourself",br(600,S.hl,1.2),V.t1,{name:"title"});gap(12);
 TxW(sh,off?"Recording needs them. Two taps in Settings turn them back on. Then come back to Sayfie.":"Sayfie records you on this phone so you can watch it back, and only when you tap Record.",jk(500,S.row,S),V.t1,{name:"body"});
 if(!off){gap(12);TxW(sh,"Your voice, your videos and your scripts stay on your phone. No account. No tracking.",jk(500,S.foot,S),V.t2,{name:"privacy promise"})}
 else{gap(16);TxW(sh,"Still works:",jk(600,S.foot,S),V.t1,{name:"Still works:"});gap(8);
  ["Writing and editing your scripts","Listening to your script"].forEach((t,i)=>{if(i)gap(8);const r=Fr(sh,{name:"still works row",width:"fill_container",layout:"horizontal",gap:8,alignItems:"start"});const iw=Fr(r,{name:"glyph slot",height:Math.round(S.row*(S.ax?1.22:1.3)),layout:"horizontal",alignItems:"center"});Ic(iw,S.ax?32:14,"check",V.mint,{name:"checkmark 14 (mint)"});TxW(r,t,jk(500,S.row,S),V.t1,{name:"item"})})}
 gap(16);Btn(sh,S,off?"Open Settings":"Allow camera and microphone","p");gap(4);
 TextBtn(sh,S,off?"Not now":"Not yet");
 const h=hOf(sh);Update(sh,{y:896-h});Home(s);return sh}
function Takes(name,x,y,S){return Page(name,x,y,S,{fill:l=>{SplitRow(l,S);FinRow(l,S,"Take 3","1 min 4 sec · 52.1 MB · 1080p · today",{img:IMG.t3,fav:true});FinRow(l,S,"Take 2","58 sec · 47.3 MB · 1080p · yesterday",{img:IMG.t2,split:true});FinRow(l,S,"Take 1","1 min 12 sec · 58.9 MB · 1080p · 12 Oct",{img:IMG.t1})}})}
function SysMenuDark(p,x,y,items){const m=Fr(p,{name:"system menu (iOS 18, dark)",x,y,width:250,fill:"#2C2C2EF2",cornerRadius:13,layout:"vertical",clip:true,effect:[{type:"background_blur",radius:30},{type:"shadow",shadowType:"outer",offset:{x:0,y:8},blur:40,color:"#000000A6"}]});
 items.forEach((it,i)=>{if(i>0)R(m,0,0,"fill_container",0.5,"#FFFFFF26",null,{name:"separator",width:"fill_container"});const r=Fr(m,{name:"item "+it[0],width:"fill_container",height:44,layout:"horizontal",alignItems:"center",justifyContent:"space_between",padding:[0,16,0,16]});const col=it[2]?"#FF453A":"#FFFFFF";Tx(r,it[0],inr(400,17),col);Ic(r,18,it[1],col)});return m}
function Exp(ids,names){Export(ids,"png",OUT,{scale:2});Print("EXPORTED",JSON.stringify(ids),JSON.stringify(names||[]))}

function PrimerSheetAX(s,S,o){o=o||{};R(s,0,0,414,896,"#00000066",null,{name:"system dim"});const top=54;
 const sh=Fr(s,{name:"Camera primer at AX5 (large detent)",x:0,y:top,width:414,height:896-top,fill:V.camBg,cornerRadius:[4,4,0,0],layout:"none",clip:true});
 const pin=Fr(sh,{name:"Pinned actions",x:0,y:0,width:414,fill:V.camBg,layout:"vertical",gap:4,padding:[12,20,34+6,20]});Btn(pin,S,"Allow camera and microphone","p");TextBtn(pin,S,"Not yet");const ph=hOf(pin);Update(pin,{y:896-top-ph});
 const sc=Fr(sh,{name:"Scrolling words",x:0,y:0,width:414,height:896-top-ph,layout:"none",clip:true});
 const col=Fr(sc,{name:"column",x:20,y:24-(o.scroll||0),width:374,layout:"vertical",gap:14});
 TxW(col,"See yourself, hear yourself",br(600,S.hl,1.15),V.t1,{name:"title"});TxW(col,"Sayfie records you on this phone so you can watch it back, and only when you tap Record.",jk(500,S.row,S),V.t1,{name:"body"});TxW(col,"Your voice, your videos and your scripts stay on your phone. No account. No tracking.",jk(500,S.foot,S),V.t2,{name:"privacy promise"});
 const ry=896-top-ph;const cb=bOf(col);let shift=0;Get(col,(n,c)=>{if(n.type!=="text")return;const t0=cb.y+c.bounds.y,t1=t0+c.bounds.height;if(t0<ry&&t1>ry){const lh=Math.round(n.fontSize*S.lh);const k=Math.floor((ry-t0)/lh);shift=ry-(t0+k*lh)}});if(shift)Update(col,{y:cb.y+shift});
 R(sh,0,ry,414,1,V.cl,null,{name:"rule over the pinned actions (words scroll under)"});Home(s);return sh}
