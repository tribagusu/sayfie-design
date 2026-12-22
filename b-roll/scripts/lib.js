// b-roll: tokens, scale and primitives. The Edit page's round 5 scale (design/edit-page/spec.md), values read from edit-page.pen (read only, never opened in pen).
const V={camBg:"$camBg",t1:"$camText",t2:"$camText2",t3:"$camText3",ctl:"$camControl",cl:"$camLine",acc:"$accent",ink:"$accentInk",blk:"$black"};
const IMG={face:"./images/camera-front.png",beans:"./images/coffee-beans.jpg",latte:"./images/latte.jpg",shop:"./images/shop.jpg",th:i=>"./images/thumbs/p"+(((i%6)+6)%6+1)+".jpg"};
const OUT="/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/954c2062-b1f2-460c-8a5e-1d1e6b1a893f/scratchpad/broll";
// the latte photo cropped round the cup (it sits left of centre in the picture)
const LATTE_CUP=[1/0.6,0,0,1,-0.13/0.6,0];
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
function bOf(id){let b=null;Get(id,(n,c)=>{if(c.depth===0)b=c.bounds;c.skipChildren()});return b}
function hOf(id){return bOf(id).height}
function wOf(id){return bOf(id).width}
function Phone(name,x,y,parent){Get((n,c)=>{c.skipChildren();if(n.name===name)Delete(n.id)});return Insert(parent||document,{type:"frame",name,x,y,width:414,height:896,fill:V.blk,layout:"none",clip:true,placeholder:true})}
function Done(s){Update(s,{placeholder:false})}
function Probs(s){Get(s,(n,c)=>{c.problems&&c.problems!=="partially clipped"&&Print("PROB",n.name,c.problems)})}

// ---- the two layout glyphs, drawn on a 24 grid (SF Symbols in code: rectangle.fill for Full, pip.fill for Placed)
function Glyph(p,s,kind,col,o){const u=s/24;const f=Fr(p,Object.assign({name:(kind==="placed"?"Placed glyph (pip.fill) ":"Full glyph (rectangle.fill) ")+s,width:s,height:s,layout:"none"},o||{}));
 if(kind==="full")Rc(f,1.5*u,4.5*u,21*u,15*u,col,2.5*u,{name:"filled frame"});
 else{Rc(f,1.5*u,4.5*u,21*u,15*u,"#00000000",2.5*u,{stroke:col,strokeWidth:2*u,strokeAlignment:"inner",name:"frame (2 on the 24 grid)"});Rc(f,10.5*u,10*u,8.5*u,6*u,col,1*u,{name:"the placed box (filled)"})}
 return f}

// ---- the dashed outline of the usable empty area (1 pt camText3, dash 4 gap 3), drawn while a finger is down
function Dashed(p,x,y,w,h,o){o=o||{};const d=o.dash||4,g=o.gap||3,k=o.k||1;let s="";const a=0.5*k,W=w-0.5*k,H=h-0.5*k;
 const run=(x0,y0,x1,y1)=>{const L=Math.hypot(x1-x0,y1-y0);for(let t=0;t<L;t+=(d+g)*k){const e=Math.min(L,t+d*k);s+="M"+(x0+(x1-x0)*t/L).toFixed(2)+" "+(y0+(y1-y0)*t/L).toFixed(2)+" L"+(x0+(x1-x0)*e/L).toFixed(2)+" "+(y0+(y1-y0)*e/L).toFixed(2)+" "}};
 run(a,a,W,a);run(W,a,W,H);run(W,H,a,H);run(a,H,a,a);
 return Insert(p,{type:"path",name:o.name||"empty area outline (1 pt camText3, dashed 4 / 3)",x,y,width:w,height:h,viewBox:[0,0,w,h],geometry:s,stroke:V.t3,strokeWidth:1*k,strokeLinecap:"butt"})}

// ---- the hatched block of an item being added (stripes of camControl on black, 1 pt camText3 edge, radius 3)
function Hatch(p,x,y,w,h,k,o){k=k||1;const f=Fr(p,Object.assign({name:"adding block (hatched, not selectable)",x,y,width:w,height:h,fill:V.blk,cornerRadius:3*k,clip:true,layout:"none"},o||{}));
 let g="";const per=6*k;for(let i=-h;i<w+h;i+=per)g+="M"+i.toFixed(2)+" "+h+" L"+(i+h).toFixed(2)+" 0 ";
 Insert(f,{type:"path",name:"stripes (camControl, 45 degrees, period 6)",x:0,y:0,width:w,height:h,viewBox:[0,0,w,h],geometry:g,stroke:V.ctl,strokeWidth:2.5*k});
 Rc(f,0,0,w,h,"#00000000",3*k,{stroke:V.t3,strokeWidth:1*k,strokeAlignment:"inner",name:"edge (1 pt camText3)"});return f}

// ---- the selection box round a Placed item on the preview: Cover's box (1.5 pt white, 8 pt knobs) plus a 1 pt black edge outside
function SelBox(p,x,y,w,h,k){k=k||1;Rc(p,x-1*k,y-1*k,w+2*k,h+2*k,"#00000000",0,{stroke:"#000000",strokeWidth:1*k,strokeAlignment:"inner",name:"selection box: black edge (1 pt, outside)"});
 Rc(p,x,y,w,h,"#00000000",0,{stroke:"#FFFFFF",strokeWidth:1.5*k,strokeAlignment:"inner",name:"selection box (1.5 pt white)"});
 const c=0.75*k,kn=8*k;[[x+c,y+c],[x+w-c,y+c],[x+c,y+h-c],[x+w-c,y+h-c]].forEach(q=>Insert(p,{type:"ellipse",name:"corner knob (8, white, 1 pt black edge)",x:q[0]-kn/2,y:q[1]-kn/2,width:kn,height:kn,fill:"#FFFFFF",stroke:"#000000",strokeWidth:1*k,strokeAlignment:"outer"}))}
