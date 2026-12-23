// select-delete: tokens, scale and parts (theme round 4/5 as built: black pages, camBg cards, radius 8 / mark 4 / picture 6).
const V={camBg:"$camBg",t1:"$camText",t2:"$camText2",t3:"$camText3",ctl:"$camControl",cl:"$camLine",acc:"$accent",accD:"$accentDark",ink:"$accentInk",mint:"$mint",rec:"$rec",blk:"$black"};
const OUT="/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/954c2062-b1f2-460c-8a5e-1d1e6b1a893f/scratchpad/seldel/out";
const RAD=8,RMARK=4,RPIC=6;
// S0: default text size. S5: AX5 (Jakarta and Bricolage scaled as their iOS styles: subheadline 49, callout 51, footnote 44, caption1 43); rowCap: the Select row capped at accessibility3 (subheadline 36).
const S0={ax:false,title:34,titleLh:1.2,sub:15,row:14,cap:12,foot:13,bar:16,btn:15,btnL:17,i18:18,i22:22,i14:14,circ:22,check:13,more:20,hdisc:44,hicon:18,lh:1.3,btnH:44,rowH:44,rowFont:15,rowBtn:13,dotH:4,dot:6,dotSlot:16,cardMin:80};
const S5={ax:true,title:56,titleLh:1.2,sub:49,row:45,cap:43,foot:44,bar:51,btn:49,btnL:53,i18:40,i22:48,i14:32,circ:30,check:18,more:28,hdisc:56,hicon:30,lh:1.22,btnH:0,rowH:0,rowFont:36,rowBtn:33,dotH:6,dot:10,dotSlot:52,cardMin:80};
const jk=(w,s,lh)=>({fontFamily:"Plus Jakarta Sans",fontWeight:String(w),fontSize:s,lineHeight:lh||1.3});
const br=(w,s,lh)=>({fontFamily:"Bricolage Grotesque",fontWeight:String(w),fontSize:s,lineHeight:lh||1.2});
const inr=(w,s)=>({fontFamily:"Inter",fontWeight:String(w),fontSize:s});
function Fr(p,o){return Insert(p,Object.assign({type:"frame",name:"frame"},o))}
function Tx(p,s,st,fill,o){return Insert(p,Object.assign({type:"text",name:"t "+s.slice(0,24),content:s,fill},st,o||{}))}
function TxW(p,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({width:"fill_container",textGrowth:"fixed-width"},o||{}))}
function T(p,x,y,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({x,y},o||{}))}
function R(p,x,y,w,h,fill,r,o){return Insert(p,Object.assign({type:"rectangle",name:"rect",x,y,width:w,height:h,fill},r!=null?{cornerRadius:r}:{},o||{}))}
function Ic(p,s,icon,fill,o){return Insert(p,Object.assign({type:"icon",name:"i "+icon,width:s,height:s,library:"lucide",icon,fill},o||{}))}
function IcA(p,x,y,s,icon,fill,o){return Ic(p,s,icon,fill,Object.assign({x,y},o||{}))}
function bOf(id){let b=null;Get(id,(n,c)=>{if(c.depth===0)b=c.bounds;c.skipChildren()});return b}
function hOf(id){return bOf(id).height}
function wOf(id){return bOf(id).width}
function Gap(p,h,name){return Fr(p,{name:name||("gap "+h),width:"fill_container",height:h})}
function Screen(name,x,y,o){o=o||{};Get((n,c)=>{c.skipChildren();if(n.name===name)Delete(n.id)});return Insert(document,{type:"frame",name,x,y,width:o.w||414,height:o.h||896,fill:o.fill||V.blk,layout:"none",clip:true,placeholder:true})}
function Done(s){Update(s,{placeholder:false})}
function Probs(s){Get(s,(n,c)=>{c.problems&&c.problems!=="partially clipped"&&Print("PROB",n.name,c.problems)})}
function StatusBar(s){T(s,37,12,"9:41",inr(600,17),"#FFFFFF",{name:"time"});R(s,103,-1,208,31,"#000000",[0,0,20,20],{name:"notch"});IcA(s,320,14,17,"signal","#FFFFFF");IcA(s,342,14,17,"wifi","#FFFFFF");IcA(s,364,12,24,"battery-full","#FFFFFF")}
function Home(s){R(s,140,882,134,5,"#FFFFFF",3,{name:"home indicator"})}
function Exp(ids){Export(ids,"png",OUT,{scale:2});Print("EXPORTED",JSON.stringify(ids))}

// ---- words (aligned with ux.md where it has them; see spec.md "Copy")
const W={select:"Select",cancel:"Cancel",none:"Tap to select",count:n=>n+" selected",del:"Delete",newScript:"New script",record:"Record"};

// ---- the trailing slot: More at rest, the selection circle in Select mode (same 44 x 44 slot, same place)
function More(p,S){const f=Fr(p,{name:"More (ellipsis, 44 target)",width:44,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(f,S.more,"ellipsis",V.t2,{name:"ellipsis"});return f}
function Circle(p,S,on,o){o=o||{};const f=Fr(p,{name:on?"selection circle, checked (44 target)":"selection circle, empty (44 target)",width:44,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});
 const z=S.circ;if(on){const d=Fr(f,{name:"checkmark.circle.fill: accent disc, accentInk check",width:z,height:z,cornerRadius:z/2,fill:V.acc,layout:"horizontal",justifyContent:"center",alignItems:"center"});Insert(d,{type:"path",name:"check (accentInk, 2 pt stroke)",width:S.check,height:S.check,stroke:V.ink,strokeWidth:S.ax?2.6:2,strokeLinecap:"round",strokeLinejoin:"round",geometry:"M4 12.5 L9.5 18 L20 6.5",viewBox:[0,0,24,24]})}
 else Fr(f,{name:"circle: 1.5 pt camText2 ring",width:z,height:z,cornerRadius:z/2,stroke:o.ring||V.t2,strokeWidth:S.ax?2:1.5,strokeAlignment:"inner",layout:"none"});return f}
function Trail(p,S,sel){return sel==null?More(p,S):Circle(p,S,sel)}
function Card(p,o){o=o||{};return Fr(p,Object.assign({name:o.name||"card",width:o.w||"fill_container",fill:o.pressed?V.ctl:V.camBg,cornerRadius:RAD,layout:"vertical",padding:o.pad,gap:o.gap||0},o.sel?{stroke:V.acc,strokeWidth:2,strokeAlignment:"inner"}:{},o.op?{opacity:o.op}:{}))}

// ---- Projects card (record 0063 as built)
const PIMG={coffee:"./images/take3.jpg",weekly:"./images/project-weekly.jpg",first:"./images/project-first.jpg",demo:"./images/frame-portrait.jpg",thanks:"./images/take2.jpg",land:"./images/take1-landscape.jpg"};
function PThumb(p,img){if(img==="tile"){const t=Fr(p,{name:"ScriptTile (camControl, text.document 22 camText2, radius 6)",width:64,height:64,cornerRadius:RPIC,fill:V.ctl,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(t,22,"file-text",V.t2);return t}return Fr(p,{name:"TakeThumbnail (radius 6)",width:64,height:64,cornerRadius:RPIC,layout:"none",fill:{type:"image",url:img,mode:"cover"}})}
function Marks(p,S,text){const f=Fr(p,{name:"marks line",width:"fill_container",layout:"horizontal",gap:6,alignItems:"start"});const dw=Fr(f,{name:"dot slot",width:S.dot,height:S.ax?S.cap*1.22:16,layout:"horizontal",alignItems:"center"});R(dw,0,0,S.dot,S.dot,V.acc,S.dot/2,{name:"waiting dot"});TxW(f,text,jk(600,S.cap,S.lh),V.t1,{name:"marks"});return f}
function ProjectCard(p,S,o){const c=Card(p,{name:"Project card "+o.title+(o.sel===true?" (selected)":o.sel===false?" (Select mode)":""),pad:S.ax?[8,2,14,0]:[8,2,8,8],sel:o.sel===true,pressed:o.pressed});
 if(S.ax){const top=Fr(c,{name:"picture and trailing slot",width:"fill_container",layout:"horizontal",justifyContent:"space_between",alignItems:"start",padding:[0,0,0,8]});PThumb(top,o.img);Trail(top,S,o.sel);
  const col=Fr(c,{name:"words",width:"fill_container",layout:"vertical",gap:2,padding:[10,12,0,14]});TxW(col,o.title,br(600,S.bar,1.2),V.t1,{name:"title"});TxW(col,o.read,jk(500,S.cap,S.lh),V.t2,{name:"read time"});if(o.marks)Marks(col,S,o.marks);return c}
 const L=Fr(c,{name:"layout",width:"fill_container",height:64,layout:"horizontal",gap:4,alignItems:"center"});const pw=Fr(L,{name:"picture and words",width:"fill_container",layout:"horizontal",gap:12,alignItems:"center"});PThumb(pw,o.img);const col=Fr(pw,{name:"words",width:"fill_container",layout:"vertical",gap:2});
 TxW(col,o.title,br(600,S.bar,1.2),V.t1,{name:"title"});TxW(col,o.read,jk(500,S.cap,1.3),V.t2,{name:"read time"});if(o.marks)Marks(col,S,o.marks);Trail(L,S,o.sel);return c}
const PCARDS=[
 {title:"Our Coffee Story",read:"1 min 5 sec to read aloud",marks:"Split take in progress",img:PIMG.coffee},
 {title:"Weekly Update for the Team",read:"2 min to read aloud",marks:"1 unfinished take",img:PIMG.weekly},
 {title:"Practice: Ordering Coffee",read:"20 sec to read aloud",marks:"Split take in progress",img:"tile"},
 {title:"My First Video",read:"30 sec to read aloud",img:PIMG.first},
 {title:"About Me for the Interview",read:"45 sec to read aloud",marks:"Draft",img:"tile"},
 {title:"Product Demo for the Shop",read:"1 min 30 sec to read aloud",img:PIMG.demo},
 {title:"Thank You to Our Customers",read:"40 sec to read aloud",img:PIMG.thanks},
 {title:"Untitled",read:"10 sec to read aloud",img:"tile"}];

// ---- Takes cards (record 0061 as built, radii of record 0063)
const IMG={t3:"./images/take3.jpg",t2:"./images/take2.jpg",t1:"./images/take1-landscape.jpg",unf:"./images/unfinished.jpg",fp:"./images/frame-portrait.jpg",fl:"./images/frame-landscape.jpg",pf:"./images/project-first.jpg",pw:"./images/project-weekly.jpg"};
function Thumb(p,img,o){o=o||{};const t=Fr(p,{name:"TakeThumbnail (first frame, aspect-fill, radius 6)",width:64,height:64,cornerRadius:RPIC,layout:"none",clip:true,fill:img?{type:"image",url:img,mode:"cover"}:V.ctl});
 if(o.split&&img){const bd=Fr(t,{name:"Split take badge (black 60%, radius 4)",x:4,y:42,width:18,height:18,cornerRadius:RMARK,fill:"#00000099",layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(bd,12,"columns-3",V.t1)}return t}
function Star(p,S){const z=S.ax?24:12;return Insert(p,{type:"path",name:"favorite star (star.fill, accent)",width:z,height:z,fill:V.acc,geometry:"M12 1.6 L15.1 8.0 L22.2 8.9 L17 13.8 L18.3 20.8 L12 17.4 L5.7 20.8 L7 13.8 L1.8 8.9 L8.9 8.0 Z",viewBox:[1.5,1.2,21,20]})}
function TitleRow(p,S,name,fav){const r=Fr(p,{name:"title row",width:"fill_container",layout:"horizontal",gap:S.ax?8:4,alignItems:"center"});Tx(r,name,jk(500,S.row,S.lh),V.t1,{name:"title"});if(fav)Star(r,S);return r}
function Dots(p,S,states){const f=Fr(p,{name:"sentence dots",width:"fill_container",height:S.dotH,layout:"horizontal",gap:3});states.forEach((s,i)=>R(f,0,0,"fill_container",S.dotH,s==="s"?V.mint:s==="o"?V.acc:V.cl,S.dotH/2,{name:"dot "+(i+1),width:"fill_container"}));return f}
function SplitRow(p,S,o){o=o||{};const c=Card(p,{name:"Split take in progress card"+(o.sel===true?" (selected)":""),pad:S.ax?[12,2,14,14]:[10,2,12,14],sel:o.sel===true,pressed:o.pressed});
 const L=Fr(c,{name:"layout",width:"fill_container",layout:"horizontal",gap:4,alignItems:S.ax?"start":"center"});const col=Fr(L,{name:"words",width:"fill_container",layout:"vertical",gap:2});
 TxW(col,"Split take in progress",jk(500,S.row,S.lh),V.t1,{name:"title"});TxW(col,o.detail||"5 of 8 sentences · today",jk(500,S.cap,S.lh),V.t2,{name:"detail"});
 const dw=Fr(col,{name:"dots wrap",width:"fill_container",layout:"vertical",padding:[S.ax?10:6,0,0,0]});Dots(dw,S,o.dots||["s","s","o","s","s","n","n","n"]);Trail(L,S,o.sel);return c}
function FinRow(p,S,name,detail,o){o=o||{};const c=Card(p,{name:"Take card "+name+(o.sel===true?" (selected)":""),pad:[8,2,8,8],sel:o.sel===true&&!o.noRing,pressed:o.pressed});
 const L=Fr(c,{name:"layout",width:"fill_container",layout:"horizontal",gap:4,alignItems:S.ax?"start":"center"});
 if(S.ax){const st=Fr(L,{name:"stack",width:"fill_container",layout:"vertical",gap:8});const top=Fr(st,{name:"picture and title",width:"fill_container",layout:"horizontal",gap:12,alignItems:"start"});Thumb(top,o.img,{split:o.split});TitleRow(top,S,name,o.fav);const w=Fr(st,{name:"words",width:"fill_container",layout:"vertical",padding:[0,0,0,6]});TxW(w,detail,jk(500,S.cap,S.lh),V.t2,{name:"summary"})}
 else{const tc=Fr(L,{name:"picture and words",width:"fill_container",layout:"horizontal",gap:12,alignItems:"center"});Thumb(tc,o.img,{split:o.split});const col=Fr(tc,{name:"words",width:"fill_container",layout:"vertical",gap:2});TitleRow(col,S,name,o.fav);TxW(col,detail,jk(500,S.cap,1.3),V.t2,{name:"summary"})}
 Trail(L,S,o.sel);return c}
function Small(p,S,label,icon,kind,o){o=o||{};const del=kind==="del";const col=del?V.rec:V.t1;
 const f=Fr(p,Object.assign({name:"small button "+label,layout:"horizontal",gap:5,alignItems:"center",justifyContent:"center",padding:S.ax?[10,12]:[0,10],cornerRadius:RAD},S.ax?{}:{height:30},del?{stroke:V.rec,strokeWidth:1,strokeAlignment:"inner"}:{fill:V.ctl},o.op?{opacity:o.op}:{}));
 Ic(f,S.i14,icon,col);Tx(f,label,jk(600,S.foot,S.lh),col);return f}
function UnfRow(p,S,o){o=o||{};const c=Card(p,{name:"Unfinished take card"+(o.mode?" ("+o.mode+")":""),pad:[8,(o.sel!=null||o.keepSlot)?2:14,8,8],op:o.op,sel:o.sel===true});
 const L=Fr(c,{name:"layout",width:"fill_container",layout:"horizontal",gap:4,alignItems:"center"});
 const pw=Fr(L,{name:"picture and words",width:"fill_container",layout:"horizontal",gap:12,alignItems:"center"});Thumb(pw,IMG.unf);const col=Fr(pw,{name:"words",width:"fill_container",layout:"vertical",gap:2});
 TxW(col,"Unfinished take",jk(500,S.row,1.3),V.t1,{name:"title"});TxW(col,"38 sec · 29.4 MB · 1080p · today",jk(500,S.cap,1.3),V.t2,{name:"summary"});
 if(!o.noButtons){const b=Fr(col,{name:"buttons",width:"fill_container",layout:"horizontal",gap:8,alignItems:"center",padding:[8,0,0,0]});Small(b,S,"Keep","circle-check",null,{op:o.btnOp});Small(b,S,"Delete","trash-2","del",{op:o.btnOp});if(o.keeping)Ic(b,16,"loader",V.t2,{name:"spinner (system ProgressView)"})}
 if(o.keepSlot){const f=Fr(L,{name:"slot: the system spinner (being kept, cannot be picked)",width:44,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(f,18,"loader",V.t2,{name:"spinner"})}
 else if(o.sel!=null)Trail(L,S,o.sel);return c}

// ---- the header line on Takes (words and the Listen disc)
function Disc(p,S,o){o=o||{};const f=Fr(p,Object.assign({name:"Listen disc (camControl, headphones camText)",width:S.hdisc,height:S.hdisc,cornerRadius:S.hdisc/2,fill:V.ctl,layout:"horizontal",justifyContent:"center",alignItems:"center"},o.op?{opacity:o.op}:{}));Ic(f,S.hicon,"headphones",V.t1);return f}
function Header(p,S,o){o=o||{};const f=Fr(p,{name:"Header line",width:"fill_container",layout:"horizontal",gap:12,alignItems:S.ax?"start":"center"});TxW(f,o.text||"142 words · 1 min 5 sec to read aloud",jk(500,S.sub,S.lh),V.t2,{name:"words and read time"});Disc(f,S,o);return f}

// ---- the Select row: Select at rest; the count and Cancel in Select mode; pinned under the bar once the list scrolls
function RowH(S){return S.ax?Math.round(S.rowFont*1.3+16):44}
// Select / Cancel: plain saffron text (the founder's call, 2026-10-18), subheadline SemiBold 15, 44 to the touch; the count camText2
function RowText(p,S,label,h){const b=Fr(p,{name:label+" (text button, accent, 44 to the touch)",height:h,layout:"horizontal",alignItems:"center"});Tx(b,label,jk(600,S.rowFont,1.3),V.acc,{name:"label"});return b}
function SelectRow(p,S,o){o=o||{};const fs=S.rowFont;const h=RowH(S);const sm=o.mode==="select";const n=o.n||0;const cnt=n?W.count(n):W.none;
 if(o.stack){const r=Fr(p,{name:"Select row (Select mode, stacked: the fallback when one line does not fit)",width:"fill_container",layout:"vertical",gap:0,padding:[0,0,8,0]});const l1=Fr(r,{name:"line 1",width:"fill_container",layout:"horizontal",justifyContent:"end"});RowText(l1,S,W.cancel,Math.round(fs*1.3+16));TxW(r,cnt,jk(600,fs,1.3),V.t2,{name:"count"});return r}
 const r=Fr(p,{name:"Select row ("+(sm?"Select mode":"at rest")+(o.pinned?", pinned":"")+")",width:"fill_container",height:h,layout:"horizontal",justifyContent:"space_between",alignItems:"center",gap:16});
 if(sm)Tx(r,cnt,jk(600,fs,1.3),V.t2,{name:"count (camText2)"});else Fr(r,{name:"(nothing at the left at rest)",width:1,height:1});
 RowText(r,S,sm?W.cancel:W.select,h);return r}
// pinned: the row under the bar, opaque black; the bar keeps its own hairline at its bottom and none goes under the row (CTO review)
function PinnedRow(s,S,o){const y=o.y||88;const h=RowH(S);const f=Fr(s,{name:"Select row pinned under the bar (black)",x:0,y,width:414,height:h,fill:V.blk,layout:"horizontal",padding:[0,20,0,20],alignItems:"center"});SelectRow(f,S,o);R(s,0,y-0.5,414,0.5,V.cl,null,{name:"the bar's own hairline (camLine, 1 px), kept"});return y+h}

// ---- floating primaries
function FloatBtn(p,S,kind,o){o=o||{};const rec=kind==="record";const big=true;const h=52;const fs=S0.btnL;const iz=22;
 const f=Fr(p,Object.assign({name:(rec?"Record":"New script")+" (floating primary, "+h+" tall, content width)",height:h,fill:o.pressed?V.accD:V.acc,cornerRadius:RAD,layout:"horizontal",gap:8,alignItems:"center",padding:[0,big?20:16],effect:[{type:"shadow",shadowType:"outer",offset:{x:0,y:4},blur:16,color:"#00000080"}]},o.x!=null?{x:o.x,y:o.y}:{},o.capsule?{cornerRadius:h/2}:{}));
 Ic(f,iz,rec?"circle-dot":"plus",V.ink,{name:rec?"record.circle":"plus"});Tx(f,rec?W.record:W.newScript,jk(700,fs,1.2),V.ink,{name:"label"});return f}
function PlaceFloat(s,kind,o){const f=FloatBtn(s,S0,kind,Object.assign({x:0,y:0},o||{}));const b=bOf(f);Update(f,{x:394-b.width,y:854-b.height,name:bOf(f)&&(kind==="record"?"Record":"New script")+" floating: right edge at the layout margin (x 394), bottom 8 above the safe area (y 854)"});return f}

// ---- Select mode's dock: Delete, the destructive Edit button, full width
function DelBtn(p,S,o){o=o||{};const f=Fr(p,Object.assign({name:"Delete (EditButtonStyle .destructive, large)"+(o.on?"":" disabled 45%"),width:"fill_container",stroke:V.rec,strokeWidth:1,strokeAlignment:"inner",cornerRadius:RAD,layout:"horizontal",gap:8,justifyContent:"center",alignItems:"center",padding:S.ax?[14,16]:[0,16]},S.ax?{}:{height:44},o.on?(o.pressed?{opacity:0.7}:{}):{opacity:0.45}));
 Ic(f,S.i18,"trash-2",V.rec,{name:"trash"});Tx(f,o.label||W.del,jk(700,S.btn,S.ax?1.22:1.2),V.rec,{name:"label"});return f}
function DeleteDock(s,S,o){o=o||{};const d=Fr(s,{name:"Delete dock (black)",x:0,y:0,width:414,fill:V.blk,layout:"vertical",padding:[12,20,42,20]});DelBtn(d,S,o);const h=hOf(d);Update(d,{y:896-h});if(o.line)R(s,0,896-h,414,0.5,V.cl,null,{name:"dock hairline (camLine, while cards pass under)"});return 896-h}

// ---- the bars
function NavBack(s,o){o=o||{};const b=Fr(s,{name:"Navigation bar (system)",x:0,y:44,width:414,height:44,layout:"none"});
 if(o.back){IcA(b,6,8,28,"chevron-left",V.acc,{name:"back chevron"});T(b,33,11,o.back,jk(600,17),V.acc,{name:"back"})}
 if(o.right){const r=Fr(b,{name:o.right+" item",x:294,y:11,width:100,layout:"horizontal",justifyContent:"end"});Tx(r,o.right,jk(600,17),V.acc,{name:o.right,opacity:o.rightOp||1})}
 if(o.inline){R(s,0,44,414,44,V.blk,null,{name:"bar background (scrolled)"});Move(b.id||b,s);const tw=Fr(b,{name:"inline title",x:77,y:11,width:260,layout:"horizontal",justifyContent:"center"});Tx(tw,o.inline,br(600,18),V.t1,{name:"inline title"})}
 return b}

// ---- the system action sheet (confirmationDialog, iOS 18 dark)
function ActionSheet(s,title,msg,btn){R(s,0,0,414,896,"#00000066",null,{name:"system dim (black 40%)"});
 const g=Fr(s,{name:"confirmation dialog (system action sheet, iOS 18 dark)",x:8,y:0,width:398,layout:"vertical",gap:8});
 const g1=Fr(g,{name:"group",width:"fill_container",fill:"#2C2C2EF2",cornerRadius:13,layout:"vertical",clip:true,effect:[{type:"background_blur",radius:30}]});
 const h=Fr(g1,{name:"header",width:"fill_container",layout:"vertical",gap:6,padding:[18,16,18,16],alignItems:"center"});TxW(h,title,Object.assign(inr(600,13),{textAlign:"center",lineHeight:1.3}),"#EBEBF599",{name:"title"});TxW(h,msg,Object.assign(inr(400,13),{textAlign:"center",lineHeight:1.3}),"#EBEBF599",{name:"message"});
 R(g1,0,0,"fill_container",0.5,"#FFFFFF26",null,{name:"separator",width:"fill_container"});const b1=Fr(g1,{name:btn,width:"fill_container",height:56,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(b1,btn,inr(400,20),"#FF453A",{name:"destructive"});
 const g2=Fr(g,{name:"Cancel",width:"fill_container",height:56,fill:"#2C2C2EF2",cornerRadius:13,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(g2,"Cancel",inr(600,20),V.acc,{name:"Cancel (tint)"});
 const hh=hOf(g);Update(g,{y:862-hh});Home(s);return g}
