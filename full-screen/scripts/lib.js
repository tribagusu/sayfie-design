// full-screen: tokens, primitives and the caption layout. The Edit page's round 5 tokens (design/edit-page/spec.md), primitives as in design/b-roll/scripts/lib.js (read only).
const V={camBg:"$camBg",t1:"$camText",t2:"$camText2",t3:"$camText3",ctl:"$camControl",cl:"$camLine",acc:"$accent",ink:"$accentInk",blk:"$black",scrim:"$scrim",rail:"$scrubRail"};
const IMG={face:"./images/camera-front.png",beans:"./images/coffee-beans.jpg",th:i=>"./images/thumbs/p"+(((i%6)+6)%6+1)+".jpg"};
const OUT="/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/954c2062-b1f2-460c-8a5e-1d1e6b1a893f/scratchpad/fs";
const jk=(w,s,lh)=>Object.assign({fontFamily:"Plus Jakarta Sans",fontWeight:String(w),fontSize:s},lh?{lineHeight:lh}:{});
const br=(w,s,lh)=>Object.assign({fontFamily:"Bricolage Grotesque",fontWeight:String(w),fontSize:s},lh?{lineHeight:lh}:{});
const inr=(w,s)=>({fontFamily:"Inter",fontWeight:String(w),fontSize:s});
function Fr(p,o){return Insert(p,Object.assign({type:"frame",name:"frame"},o))}
function Tx(p,s,st,fill,o){return Insert(p,Object.assign({type:"text",name:"t "+s.slice(0,26),content:s,fill},st,o||{}))}
function TxW(p,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({width:"fill_container",textGrowth:"fixed-width"},o||{}))}
function T(p,x,y,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({x,y},o||{}))}
function TW(p,x,y,w,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({x,y,width:w,textGrowth:"fixed-width"},o||{}))}
function Rc(p,x,y,w,h,fill,r,o){return Insert(p,Object.assign({type:"rectangle",name:"rect",x,y,width:w,height:h,fill},r!=null?{cornerRadius:r}:{},o||{}))}
function Ic(p,x,y,s,icon,fill,o){return Insert(p,Object.assign({type:"icon",name:"i "+icon,x,y,width:s,height:s,library:"lucide",icon,fill},o||{}))}
function IcL(p,s,icon,fill,o){return Insert(p,Object.assign({type:"icon",name:"i "+icon,width:s,height:s,library:"lucide",icon,fill},o||{}))}
function Pic(p,x,y,w,h,url,o){o=o||{};const f={type:"image",url,mode:"cover"};if(o.crop)f.transform=o.crop;return Insert(p,{type:"rectangle",name:o.name||"picture",x,y,width:w,height:h,fill:f,cornerRadius:0})}
function Path(p,x,y,w,h,geo,o){return Insert(p,Object.assign({type:"path",name:"path",x,y,width:w,height:h,viewBox:[0,0,w,h],geometry:geo},o||{}))}
function bOf(id){let b=null;Get(id,(n,c)=>{if(c.depth===0)b=c.bounds;c.skipChildren()});return b}
function hOf(id){return bOf(id).height}
function wOf(id){return bOf(id).width}
function Done(s){Update(s,{placeholder:false})}
function Probs(s){Get(s,(n,c)=>{c.problems&&c.problems!=="partially clipped"&&Print("PROB",n.name,c.problems)})}
const f2=v=>+v.toFixed(2);

// ---- the caption as the export lays it (SayfieCore CaptionMetrics + CaptionRenderer, Banner, size 1.2): in video pixels, scaled onto the frame.
// video: the output frame in pixels; c: {rows, hi (the spoken word's index across rows), p (Position, 0 to 1)}; fw: the frame's width on screen; k: the drawing scale.
function CapGeo(video,c,fw){const short=Math.min(video[0],video[1]),portrait=video[1]>=video[0];
 const fsPx=Math.round(short*0.052*1.2),sc=fw/video[0],rowPx=1.26*fsPx+2*0.12*fsPx,n=c.rows.length,hPx=Math.ceil(rowPx*n);
 const top=video[1]*(portrait?0.06:0.05),bot=video[1]*(portrait?0.94:0.95);const yPx=Math.round(top+c.p*Math.max(0,bot-top-hPx));
 return {fs:fsPx*sc,rowH:rowPx*sc,y:yPx*sc,h:hPx*sc,bottom:(yPx+hPx)*sc,margin:(video[1]-bot)*sc}}
function Caption(f,video,c,fw,k){k=k||1;const g=CapGeo(video,c,fw);let wi=0;
 c.rows.forEach((row,i)=>{const r=Fr(f,{name:"caption row "+(i+1)+" (Banner band, black 62%)",x:0,y:(g.y+i*g.rowH)*k,fill:"#0000009E",cornerRadius:f2(g.fs*0.22*k),gap:f2(g.fs*0.26*k),padding:[f2(g.fs*0.12*k),f2(g.fs*0.36*k)],alignItems:"center"});
  row.split(" ").forEach(w=>{Tx(r,w,jk(800,f2(g.fs*k),1.26),wi===c.hi?V.acc:"#FFFFFF",{name:"w "+w});wi++});
  Update(r,{x:f2((fw*k-wOf(r))/2)})});
 return g}
