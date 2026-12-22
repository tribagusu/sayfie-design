const V={camBg:"$camBg",t1:"$camText",t2:"$camText2",t3:"$camText3",ctl:"$camControl",cl:"$camLine",acc:"$accent",accD:"$accentDark",ink:"$accentInk",mint:"$mint",rec:"$rec",blk:"$black"};
const OUT="/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/954c2062-b1f2-460c-8a5e-1d1e6b1a893f/scratchpad/projdark/out";
const S0={ax:false,head:15,foot:13,hdisc:44,hicon:18,cdisc:32,cicon:16,chev:14,title:34,row:14,cap:12,small:13,btn:15,bar:16,cancel:15,nav:17,i18:18,i16:16,i14:14,disc:36,smallH:30,btnH:44,rowH:52,dotH:4,lh:1.3};
const S5={ax:true,head:49,foot:44,hdisc:56,hicon:30,cdisc:44,cicon:24,chev:20,title:56,row:45,cap:43,small:44,btn:49,bar:51,cancel:49,nav:17,i18:40,i16:34,i14:32,disc:44,smallH:0,btnH:0,rowH:0,dotH:6,lh:1.22};
const jk=(w,s,S)=>({fontFamily:"Plus Jakarta Sans",fontWeight:String(w),fontSize:s,lineHeight:S?S.lh:1.3});
const br=(w,s,lh)=>({fontFamily:"Bricolage Grotesque",fontWeight:String(w),fontSize:s,lineHeight:lh||1.2});
const inr=(w,s)=>({fontFamily:"Inter",fontWeight:String(w),fontSize:s});
function Fr(p,o){return Insert(p,Object.assign({type:"frame",name:"frame"},o))}
function Tx(p,s,st,fill,o){return Insert(p,Object.assign({type:"text",name:"t "+s.slice(0,24),content:s,fill},st,o||{}))}
function TxW(p,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({width:"fill_container",textGrowth:"fixed-width"},o||{}))}
function T(p,x,y,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({x,y},o||{}))}
function R(p,x,y,w,h,fill,r,o){return Insert(p,Object.assign({type:"rectangle",name:"rect",x,y,width:w,height:h,fill},r!=null?{cornerRadius:r}:{},o||{}))}
function Ic(p,s,icon,fill,o){return Insert(p,Object.assign({type:"icon",name:"i "+icon,width:s,height:s,library:"lucide",icon,fill},o||{}))}
function IcA(p,x,y,s,icon,fill,o){return Ic(p,s,icon,fill,Object.assign({x,y},o||{}))}
function Card(p,S,o){o=o||{};return Fr(p,Object.assign({name:o.name||"card",width:o.w||"fill_container",fill:o.fill||V.camBg,cornerRadius:4,layout:"vertical",padding:o.pad||(S.ax?[12,14,14,14]:[10,14,12,14]),gap:o.gap!=null?o.gap:2},o.h?{height:o.h}:{}))}
function Small(p,S,label,icon,kind,o){o=o||{};const del=kind==="del";const col=kind==="acc"?V.acc:del?V.rec:V.t1;
 const f=Fr(p,Object.assign({name:"small button "+label,layout:"horizontal",gap:5,alignItems:"center",justifyContent:S.ax&&o.full?"start":"center",padding:S.ax?[10,12]:[0,10],cornerRadius:4},S.smallH?{height:S.smallH}:{},o.full?{width:"fill_container"}:{},del?{stroke:V.rec,strokeWidth:1,strokeAlignment:"inner"}:{fill:o.face||V.ctl},o.op?{opacity:o.op}:{}));
 if(icon)Ic(f,S.i14,icon,col);Tx(f,label,jk(600,S.small,S),col);return f}
function Dots(p,S,states){const f=Fr(p,{name:"sentence dots",width:"fill_container",height:S.dotH,layout:"horizontal",gap:3});states.forEach((s,i)=>R(f,0,0,"fill_container",S.dotH,s==="s"?V.mint:s==="o"?V.accD:V.cl,S.dotH/2,{name:"dot "+(i+1)+" "+(s==="s"?"saved":s==="o"?"old words":"not yet"),width:"fill_container"}));return f}
function More(p,S,o){o=o||{};const f=Fr(p,{name:"More (ellipsis, 44 target)",width:44,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(f,S.ax?28:20,"ellipsis",V.t2,{name:"ellipsis"});return f}
function Star(p,S){const z=S.ax?24:12;return Insert(p,{type:"path",name:"favorite star (star.fill, accent)",width:z,height:z,fill:V.acc,geometry:"M12 1.6 L15.1 8.0 L22.2 8.9 L17 13.8 L18.3 20.8 L12 17.4 L5.7 20.8 L7 13.8 L1.8 8.9 L8.9 8.0 Z",viewBox:[1.5,1.2,21,20]})}
function TitleRow(p,S,name,fav){const r=Fr(p,{name:"title row",width:"fill_container",layout:"horizontal",gap:S.ax?8:4,alignItems:"center"});Tx(r,name,jk(500,S.row,S),V.t1,{name:"title"});if(fav)Star(r,S);return r}
function SplitRow(p,S,o){o=o||{};const c=Card(p,S,{name:"Split take in progress row",fill:o.pressed?V.ctl:V.camBg,pad:S.ax?[12,2,14,14]:[10,2,12,14]});
 const L=Fr(c,{name:"layout",width:"fill_container",layout:"horizontal",gap:4,alignItems:S.ax?"start":"center"});
 const col=Fr(L,{name:"words",width:"fill_container",layout:"vertical",gap:2});
 TxW(col,"Split take in progress",jk(500,S.row,S),V.t1,{name:"title"});TxW(col,o.detail||"5 of 8 sentences · today",jk(500,S.cap,S),V.t2,{name:"detail"});
 const dw=Fr(col,{name:"dots wrap",width:"fill_container",layout:"vertical",padding:[8,0,0,0]});Dots(dw,S,o.dots||["s","s","o","s","s","n","n","n"]);
 More(L,S);return c}
const IMG={t3:"./images/take3.jpg",t2:"./images/take2.jpg",t1:"./images/take1-landscape.jpg",unf:"./images/unfinished.jpg"};
function Thumb(p,S,img,o){o=o||{};const t=Fr(p,Object.assign({name:img?"thumbnail (first frame, aspect-fill, radius 0)":"thumbnail loading (camControl, radius 0)",width:o.size||64,height:o.size||64,cornerRadius:0,layout:"none",fill:img?{type:"image",url:img,mode:"cover"}:V.ctl},o.x!=null?{x:o.x,y:o.y}:{}));if(o.split&&img){const z=o.size||64;const bd=Fr(t,{name:"Split take badge (rectangle.split.3x1.fill 12 camText on black 60%)",x:4,y:z-4-18,width:18,height:18,cornerRadius:3,fill:"#00000099",layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(bd,12,"columns-3",V.t1)}return t}
function UnfRow(p,S,o){o=o||{};const img=o.img===undefined?IMG.unf:o.img;const c=Card(p,S,{name:"Unfinished take row",gap:8,pad:[8,14,8,8]});
 const L=Fr(c,{name:"layout",width:"fill_container",layout:S.ax?"vertical":"horizontal",gap:S.ax?8:12,alignItems:S.ax?"start":"center"});
 let col;
 if(S.ax){const top=Fr(L,{name:"picture and title",width:"fill_container",layout:"horizontal",gap:12,alignItems:"start"});Thumb(top,S,img);TxW(top,"Unfinished take",jk(500,S.row,S),V.t1,{name:"title"});col=Fr(L,{name:"words",width:"fill_container",layout:"vertical",gap:2,padding:[0,0,0,6]})}
 else{Thumb(L,S,img);col=Fr(L,{name:"words",width:"fill_container",layout:"vertical",gap:2});TxW(col,"Unfinished take",jk(500,S.row,S),V.t1,{name:"title"})}
 TxW(col,"38 sec · 29.4 MB · 1080p · today",jk(500,S.cap,S),V.t2,{name:"summary"});
 const b=Fr(col,{name:"buttons",width:"fill_container",layout:S.ax?"vertical":"horizontal",gap:8,alignItems:S.ax?"start":"center",padding:S.ax?[12,0,0,0]:[8,0,0,0]});
 const op=o.keeping?0.45:null;Small(b,S,"Keep","circle-check",null,{op,full:S.ax});Small(b,S,"Delete","trash-2","del",{op,full:S.ax});
 if(o.keeping)Ic(b,S.i16,"loader",V.t2,{name:"spinner (system ProgressView)"});return c}
function FinRow(p,S,name,detail,o){o=o||{};const img=o.img===undefined?IMG.t3:o.img;const c=Card(p,S,{name:"Finished take row "+name,fill:o.pressed?V.ctl:V.camBg,pad:[8,2,8,8],gap:0});
 const L=Fr(c,{name:"layout",width:"fill_container",layout:"horizontal",gap:4,alignItems:S.ax?"start":"center"});
 if(S.ax){const st=Fr(L,{name:"stack",width:"fill_container",layout:"vertical",gap:8});const top=Fr(st,{name:"picture and title",width:"fill_container",layout:"horizontal",gap:12,alignItems:"start"});Thumb(top,S,img,{split:o.split});TitleRow(top,S,name,o.fav);const w=Fr(st,{name:"words",width:"fill_container",layout:"vertical",padding:[0,0,0,6]});TxW(w,detail,jk(500,S.cap,S),V.t2,{name:"summary"})}
 else{const tc=Fr(L,{name:"picture and words",width:"fill_container",layout:"horizontal",gap:12,alignItems:"center"});Thumb(tc,S,img,{split:o.split});const col=Fr(tc,{name:"words",width:"fill_container",layout:"vertical",gap:2});
 TitleRow(col,S,name,o.fav);TxW(col,detail,jk(500,S.cap,S),V.t2,{name:"summary"})}
 More(L,S);return c}
function SysMenu(p,x,y,items,o){o=o||{};const m=Fr(p,{name:"system menu (iOS 18, light)",x,y,width:250,fill:"#F2F2F2F5",cornerRadius:13,layout:"vertical",clip:true,effect:[{type:"background_blur",radius:30},{type:"shadow",shadowType:"outer",offset:{x:0,y:8},blur:40,color:"#00000059"}]});
 items.forEach((it,i)=>{if(i>0)R(m,0,0,"fill_container",0.5,"#3C3C434D",null,{name:"separator",width:"fill_container"});const r=Fr(m,{name:"item "+it[0],width:"fill_container",height:44,layout:"horizontal",alignItems:"center",justifyContent:"space_between",padding:[0,16,0,16]});const col=it[2]?"#FF3B30":"#000000";Tx(r,it[0],inr(400,17),col);Ic(r,18,it[1],col)});return m}
function Disc(p,S,o){o=o||{};const f=Fr(p,Object.assign({name:"Listen disc",width:S.hdisc,height:S.hdisc,cornerRadius:S.hdisc/2,fill:V.ctl,layout:"horizontal",justifyContent:"center",alignItems:"center"},o.pressed?{opacity:0.7}:{}));Ic(f,S.hicon,"headphones",V.t1);return f}
function Header(p,S,o){o=o||{};const f=Fr(p,{name:"Header line",width:"fill_container",layout:"horizontal",gap:12,alignItems:S.ax?"start":"center"});
 TxW(f,o.text||"142 words · 1 min 5 sec to read aloud",jk(500,S.head,S),V.t2,{name:"words and read time"});Disc(f,S);return f}
function Primary(p,S,label,icon,o){o=o||{};const f=Fr(p,Object.assign({name:"Record button",width:o.w||"fill_container",fill:o.pressed?V.accD:V.acc,cornerRadius:4,layout:"horizontal",gap:8,justifyContent:"center",alignItems:"center",padding:S.ax?[10,16]:[0,16]},S.btnH?{height:S.btnH}:{}));Ic(f,S.i18,icon,V.ink);Tx(f,label,jk(700,S.btn,S),V.ink);return f}
function Choice(p,S,kind,title,line,icon,o){o=o||{};const pr=kind==="p";const f=Fr(p,Object.assign({name:"choice "+title,width:"fill_container",fill:V.ctl,cornerRadius:4,layout:"horizontal",gap:12,alignItems:"center",padding:S.ax?[14,14]:[12,14]},S.ax?{}:{height:60},o.pressed?{opacity:0.7}:{}));
 const holder=S.ax?Fr(f,{name:"stack",width:"fill_container",layout:"vertical",gap:8}):f;
 const d=Fr(holder,{name:"disc",width:S.cdisc,height:S.cdisc,cornerRadius:S.cdisc/2,fill:pr?V.acc:V.camBg,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(d,S.cicon,icon,pr?V.ink:V.t1);
 const col=Fr(holder,{name:"words",width:"fill_container",layout:"vertical",gap:2});TxW(col,title,jk(700,S.btn,S),V.t1,{name:"title"});TxW(col,line,jk(500,S.cap,S),V.t2,{name:"line"});
 Ic(f,S.chev,"chevron-right",V.t2,{name:"chevron"});return f}
function ChoiceFilled(p,S,kind,title,line,icon){const pr=kind==="p";const f=Fr(p,{name:"alt button "+title,width:"fill_container",fill:pr?V.acc:V.ctl,cornerRadius:4,layout:"horizontal",gap:12,alignItems:"center",padding:[8,14],height:52});Ic(f,18,icon,pr?V.ink:V.t1);const col=Fr(f,{name:"words",width:"fill_container",layout:"vertical"});TxW(col,title,jk(700,15),pr?V.ink:V.t1);TxW(col,line,jk(500,12),pr?V.ink:V.t2);return f}
function StatusBar(s){T(s,37,12,"9:41",inr(600,17),"#FFFFFF",{name:"time"});R(s,103,-1,208,31,"#000000",[0,0,20,20],{name:"notch"});IcA(s,320,14,17,"signal","#FFFFFF");IcA(s,342,14,17,"wifi","#FFFFFF");IcA(s,364,12,24,"battery-full","#FFFFFF")}
function Home(s){R(s,140,882,134,5,"#FFFFFF",3,{name:"home indicator"})}
function NavBar(s,S){const b=Fr(s,{name:"Navigation bar (system, black)",x:0,y:44,width:414,height:44,layout:"none"});IcA(b,4,8,28,"chevron-left",V.acc,{name:"back chevron"});T(b,30,11,"Projects",jk(600,S.nav),V.acc,{name:"back"});const r=Fr(b,{name:"Script item",x:294,y:11,width:100,layout:"horizontal",justifyContent:"end"});Tx(r,"Script",jk(600,S.nav),V.acc,{name:"Script"});return b}
function Screen(name,x,y){Get((n,c)=>{c.skipChildren();if(n.name===name)Delete(n.id)});return Insert(document,{type:"frame",name,x,y,width:414,height:896,fill:V.blk,layout:"none",clip:true,placeholder:true})}
function Page(name,x,y,S,o){o=o||{};const s=Screen(name,x,y);StatusBar(s);NavBar(s,S);
 const dockH=12+(S.ax?80:44)+8+34;const dockY=896-dockH;
 const sc=Fr(s,{name:"Scroll area",x:0,y:88,width:414,height:dockY-88,layout:"none",clip:true});
 const col=Fr(sc,{name:"Column",x:20,y:o.scroll?-o.scroll:0,width:374,layout:"vertical",gap:0});
 const tf=Fr(col,{name:"Large title",width:"fill_container",layout:"vertical",padding:[S.ax?2:5,0,S.ax?14:14,0]});Tx(tf,o.title||"Our Coffee Story",br(700,S.title,S.ax?1.2:1.2),V.t1,{name:"large title"});
 const hf=Fr(col,{name:"Header",width:"fill_container",layout:"vertical",padding:[0,0,16,0]});Header(hf,S);
 const list=Fr(col,{name:"List",width:"fill_container",layout:"vertical",gap:10});
 if(o.fill)o.fill(list);
 if(o.scrolled){R(s,0,44,414,44,V.blk,null,{name:"bar background (scrolled)"});Move(Get(s,{depth:1}).children.find(n=>n.name==="Navigation bar (system, black)").id,s);const tw=Fr(s,{name:"inline title",x:107,y:55,width:200,layout:"horizontal",justifyContent:"center"});Tx(tw,o.inline||"Our Coffee Story",br(600,18),V.t1,{name:"inline title"});R(s,0,88,414,1,V.cl,null,{name:"bar hairline (scrolled)"})}
 const d=Fr(s,{name:"Dock",x:0,y:dockY,width:414,height:dockH,fill:V.blk,layout:"none"});
 const pw=Fr(d,{name:"record wrap",x:20,y:12,width:374,layout:"vertical"});Primary(pw,S,"Record","circle-dot");Home(s);return s}
function Sheet(s,S,o){o=o||{};R(s,0,0,414,896,"#00000066",null,{name:"system dim"});
 const sh=Fr(s,{name:"Record choice sheet",x:0,y:400,width:414,fill:V.camBg,cornerRadius:[4,4,0,0],layout:"vertical",gap:8,padding:[6,16,50,16]});
 if(S.ax){const b=Fr(sh,{name:"bar (AX: stacked)",width:"fill_container",layout:"vertical"});const cw=Fr(b,{name:"cancel",layout:"horizontal",alignItems:"center",height:"fit_content"});Tx(cw,"Cancel",jk(500,S.cancel,S),V.acc,{name:"Cancel"});Tx(b,"Record",br(600,S.bar,1.2),V.t1,{name:"sheet title"})}
 else{const b=Fr(sh,{name:"bar",width:"fill_container",height:44,layout:"none"});T(b,0,12,"Cancel",jk(500,S.cancel),V.acc,{name:"Cancel"});const c=Fr(b,{name:"title wrap",x:91,y:12,width:200,layout:"horizontal",justifyContent:"center"});Tx(c,"Record",br(600,S.bar),V.t1,{name:"sheet title"})}
 Choice(sh,S,"p","Full take","The whole script in one go.","video");Choice(sh,S,"s","Split take",o.carry?"Carry on from sentence 6\u00A0of\u00A08.":"One sentence at a time. Redo any sentence.","columns-3");
 let h=0;Get(sh,(n,c)=>{if(c.depth===0)h=c.bounds.height;c.skipChildren()});Update(sh,{y:896-h});Home(s);return sh}
function Done(s){Update(s,{placeholder:false})}
function Probs(s){Get(s,(n,c)=>{c.problems&&c.problems!=="partially clipped"&&Print("PROB",n.name,c.problems)})}
