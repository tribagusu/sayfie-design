const V={camBg:"$camBg",t1:"$camText",t2:"$camText2",t3:"$camText3",ctl:"$camControl",cl:"$camLine",acc:"$accent",accD:"$accentDark",ink:"$accentInk",mint:"$mint",rec:"$rec",blk:"$black"};
const HC={acc:"#FFC766"};
const OUT="/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/954c2062-b1f2-460c-8a5e-1d1e6b1a893f/scratchpad/listendark-ui/out";
const RAD=8,RMARK=4,RPIC=6;
const S0={ax:false,read:22,readLs:8,readPad:8,foot:13,sub:15,cap:12,row:14,bar:16,hl:20,body:17,pt:16,title:34,nav:17,lh:1.3,btnH:44,smallH:30,i14:14,i16:16,i18:18,i22:22,disc:56,glyph:24,tile:44};
const S5={ax:true,read:56,readLs:20.4,readPad:20.4,foot:44,sub:49,cap:43,row:45,bar:51,hl:55,body:53,pt:51,title:56,nav:17,lh:1.22,btnH:0,smallH:0,i14:32,i16:34,i18:40,i22:22,disc:56,glyph:24,tile:56};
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
function hOf(id){let h=0;Get(id,(n,c)=>{if(c.depth===0)h=c.bounds.height;c.skipChildren()});return h}
function wOf(id){let w=0;Get(id,(n,c)=>{if(c.depth===0)w=c.bounds.width;c.skipChildren()});return w}
function bOf(id){let b=null;Get(id,(n,c)=>{if(c.depth===0)b=c.bounds;c.skipChildren()});return b}
function Gap(p,h,name){return Fr(p,{name:name||("gap "+h),width:"fill_container",height:h})}
function StatusBar(s,o){o=o||{};const c=o.dark?"#000000":"#FFFFFF";T(s,37,12,"9:41",inr(600,17),c,{name:"time"});R(s,103,-1,208,31,"#000000",[0,0,20,20],{name:"notch"});IcA(s,320,14,17,"signal",c);IcA(s,342,14,17,"wifi",c);IcA(s,364,12,24,"battery-full",c)}
function Home(s){R(s,140,882,134,5,"#FFFFFF",3,{name:"home indicator"})}
function Screen(name,x,y,o){o=o||{};Get((n,c)=>{c.skipChildren();if(n.name===name)Delete(n.id)});return Insert(document,{type:"frame",name,x,y,width:o.w||414,height:o.h||896,fill:o.fill||V.blk,layout:"none",clip:true,placeholder:true})}
function Done(s){Update(s,{placeholder:false})}
function Probs(s){Get(s,(n,c)=>{c.problems&&c.problems!=="partially clipped"&&Print("PROB",n.name,c.problems)})}
// ---- word measuring (cached across calls) and the reading text
globalThis.MW=globalThis.MW||{};
function mw(txt,st){const k=st.fontFamily+st.fontWeight+st.fontSize+"|"+txt;if(MW[k]==null){const m=Insert(document,Object.assign({type:"text",name:"probe",x:-9000,y:-9000,content:txt,fill:"#fff"},st,{lineHeight:1.26}));MW[k]=bOf(m).width;Delete(m)}return MW[k]}
function spaceW(st){return mw("x x",st)-mw("xx",st)}
// tokens: [{w:"word,", c:fill, band:true}] ; lays out words greedily at width, returns height of the block (lines only)
function Words(p,x,y,width,size,ls,tokens,o){o=o||{};const st={fontFamily:"Plus Jakarta Sans",fontWeight:String(o.weight||400),fontSize:size,lineHeight:1.26};const box=size*1.26,pitch=box+ls,sp=spaceW(st);
 const lines=[[]];let lw=0;tokens.forEach(t=>{const w=mw(t.w,st);const need=lines[lines.length-1].length?sp+w:w;if(lw+need>width&&lines[lines.length-1].length){lines.push([]);lw=0}const L=lines[lines.length-1];t.x=L.length?lw+sp:0;t.wd=w;lw=t.x+w;L.push(t)});
 lines.forEach((L,i)=>{const ly=y+i*pitch;L.forEach(t=>{
  if(t.band){const m=t.w.match(/^(.*?)([,.;:!?’"]*)$/);const core=m[1],pun=m[2];const cw=mw(core,st);const base=ly+1.038*size;const bl=Math.round(4*size/22)/2;R(p,x+t.x-bl,base-0.757*size-bl,cw+2*bl,0.977*size+2*bl,o.bandFill||V.acc,RMARK,{name:"spoken-word face (accent, radius 4; bleed 2 scaled with title2; bleed above the ascenders to bleed below the descenders)"});T(p,x+t.x,ly,core,st,o.inkFill||V.ink,{name:"spoken word (accentInk)"});if(pun)T(p,x+t.x+cw,ly,pun,st,t.pc||V.t1,{name:"punctuation"})}
  else if(t.under){const m=t.w.match(/^(.*?)([,.;:!?’"]*)$/);const cw=mw(m[1],st);T(p,x+t.x,ly,t.w,st,t.c,{name:"word"});R(p,x+t.x,ly+box-2,cw,2,V.acc,1,{name:"underline 2 pt accent"})}
  else T(p,x+t.x,ly,t.w,st,t.c,{name:"word"})})});
 return (lines.length-1)*pitch+box}
// a sentence as Listen draws it: 6 above and below the text block
function SentenceBlock(p,x,y,width,S,tokens,o){const pad=(o&&o.pad)||S.readPad;const h=Words(p,x,y+pad,width,(o&&o.size)||S.read,(o&&o.ls!=null)?o.ls:S.readLs,tokens,o);return h+2*pad}
// states: "read" | "ahead" | "current" (word: index of the spoken word, or -1). Two levels: the current sentence camText, every other camText2.
// o.trail: words already spoken dim (not chosen); o.mode: "text" | "under" | "faint" for the board's alternatives; o.three: read sentences camText3 (not chosen)
function toks(sentence,state,word,ic,o){o=o||{};const ws=sentence.split(" ");const other=V.t2;
 return ws.map((w,i)=>{if(state==="read")return{w,c:o.three?V.t3:other};if(state!=="current")return{w,c:other};
  if(word<0)return{w,c:V.t1};if(i<word)return{w,c:o.trail?(o.three?V.t3:V.t2):V.t1};
  if(i===word){if(o.mode==="text")return{w,c:V.acc};if(o.mode==="under")return{w,c:V.t1,under:true};if(o.mode==="faint")return{w,band:true};return{w,band:true,pc:V.t1}}return{w,c:V.t1}})}
// ---- buttons and small parts on the Edit scale (radius 8 / 4 / 6)
function Btn(p,S,label,kind,o){o=o||{};const pr=kind==="p";const f=Fr(p,Object.assign({name:(pr?"primary ":"secondary ")+label,width:o.w||"fill_container",fill:pr?(o.pressed?V.accD:V.acc):V.ctl,cornerRadius:RAD,layout:"horizontal",gap:8,justifyContent:"center",alignItems:"center",padding:S.ax?[14,16]:[0,16]},S.btnH?{height:S.btnH}:{},o.op?{opacity:o.op}:{}));
 if(o.icon)Ic(f,S.ax?36:18,o.icon,pr?V.ink:V.t1);Tx(f,label,jk(700,S.sub),pr?V.ink:V.t1,S.ax?{width:"fill_container",textGrowth:"fixed-width",textAlign:"center"}:{name:"label"});return f}
function TextBtn(p,S,label,o){o=o||{};const f=Fr(p,{name:"text button "+label,width:o.w||"fill_container",layout:"horizontal",justifyContent:o.align||"center",alignItems:"center",padding:S.ax?[8,0]:[0,0]});if(!S.ax)Update(f,{height:44});Tx(f,label,jk(600,S.sub),V.acc,{name:"label"});return f}
function Small(p,S,label,icon,o){o=o||{};const f=Fr(p,Object.assign({name:"small button "+label,layout:"horizontal",gap:5,alignItems:"center",justifyContent:o.full?"start":"center",padding:S.ax?[8,12]:[0,10],cornerRadius:RAD,fill:o.face||V.ctl},S.smallH?{height:S.smallH}:{},o.full?{width:"fill_container"}:{}));if(icon)Ic(f,o.is||S.i14,icon,V.t1);Tx(f,label,jk(600,o.fs||S.foot),V.t1);return f}
function IconTile(p,S,icon,col,o){o=o||{};const z=o.size||44;const t=Fr(p,{name:"icon tile ("+icon+")",width:z,height:z,cornerRadius:RAD,fill:V.ctl,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(t,o.icon||22,icon,col,{name:icon});return t}
function Exp(ids){Export(ids,"png",OUT,{scale:2});Print("EXPORTED",JSON.stringify(ids))}
// ---- the system keyboard (a drawing of iOS 18 dark on the XR), return key "done" in the system blue
function Keyboard(s,o){o=o||{};const qt=o.qt!==false;const top=qt?550:595;const k=Fr(s,{name:"Keyboard (system, dark"+(qt?", QuickType":"")+"; a drawing of iOS 18 on the XR)",x:0,y:top,width:414,height:896-top,fill:"#2B2B2D",layout:"none"});
 const r0=qt?52:8;
 if(qt){(o.sugg||["I","The","We"]).forEach((w,i)=>{const f=Fr(k,{name:"suggestion "+w,x:i*138,y:0,width:138,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(f,w,inr(400,17),"#FFFFFF")});R(k,138,10,1,24,"#FFFFFF33",null,{name:"divider"});R(k,276,10,1,24,"#FFFFFF33",null,{name:"divider"})}
 const key=(x,y,w,label,fn,icon,lit)=>{const f=Fr(k,{name:"key "+label,x,y,width:w,height:42,cornerRadius:5,fill:lit?lit:fn?"#464648":"#68686C",layout:"horizontal",justifyContent:"center",alignItems:"center",effect:[{type:"shadow",shadowType:"outer",offset:{x:0,y:1},blur:0,color:"#00000066"}]});if(icon)Ic(f,22,icon,"#FFFFFF");else Tx(f,label,inr(400,fn||label.length>1?16:23),"#FFFFFF");return f};
 const p=40.8,kw=34.8;
 [..."qwertyuiop"].forEach((c,i)=>key(3+i*p,r0,kw,c));[..."asdfghjkl"].forEach((c,i)=>key(23.4+i*p,r0+54,kw,c));
 key(3,r0+108,47.5,"shift",true,"arrow-big-up");[..."zxcvbnm"].forEach((c,i)=>key(65+i*p,r0+108,kw,c));key(362.5,r0+108,48,"delete",true,"delete");
 key(3,r0+162,46,"123",true);key(56,r0+162,45,"emoji",true,"smile");key(108,r0+162,199,"space",false);key(313,r0+162,98,o.ret||"done",true,null,o.ret==="return"?null:"#0A84FF");
 const iy=r0+162+42+(qt?26:22);IcA(k,24,iy,26,"globe","#FFFFFFD9",{name:"next keyboard (globe)"});IcA(k,366,iy,25,"mic","#FFFFFFD9",{name:"dictation"});R(s,140,882,134,5,"#FFFFFF",3,{name:"home indicator"});return top}
// ---- system alert, dark (iOS 18)
function Alert(s,x,y,title,msg,btns){const a=Fr(s,{name:"system alert (iOS 18, dark)",x,y,width:270,fill:"#252525F2",cornerRadius:14,layout:"vertical",clip:true,effect:[{type:"background_blur",radius:30}]});
 const top=Fr(a,{name:"words",width:"fill_container",layout:"vertical",gap:4,padding:[19,16,19,16]});TxW(top,title,Object.assign(inr(600,17),{textAlign:"center"}),"#FFFFFF",{name:"title"});if(msg)TxW(top,msg,Object.assign(inr(400,13),{textAlign:"center"}),"#FFFFFF",{name:"message"});
 btns.forEach(b=>{R(a,0,0,"fill_container",0.5,"#FFFFFF2E",null,{name:"separator",width:"fill_container"});const r=Fr(a,{name:"button "+b[0],width:"fill_container",height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(r,b[0],inr(b[1]==="bold"?600:400,17),b[1]==="red"?"#FF453A":V.acc)});return a}
