// day-one: tokens, scale and primitives. The app's dark tokens and radii as built (Theme.swift: radius 8, mark 4, picture 6; record 0063), the Edit page's component scale (design/edit-page/spec.md), the Takes page parts of design/select-delete/scripts (read only, rewritten here).
const V={camBg:"$camBg",t1:"$camText",t2:"$camText2",t3:"$camText3",ctl:"$camControl",cl:"$camLine",acc:"$accent",accD:"$accentDark",ink:"$accentInk",mint:"$mint",rec:"$rec",blk:"$black",scrim:"$scrim"};
const OUT="/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/954c2062-b1f2-460c-8a5e-1d1e6b1a893f/scratchpad/dayone/out";
const RAD=8,RMARK=4,RPIC=6;
// S0: default text size. S5: AX5 (Jakarta and Bricolage scaled as their iOS styles: subheadline 49, callout 51, footnote 44, caption1 43).
const S0={ax:false,title:34,sub:15,row:14,cap:12,foot:13,bar:16,btn:15,i14:14,i18:18,circ:22,check:13,more:20,hdisc:44,hicon:18,lh:1.3,rowFont:15,dotH:4,dot:6,pt:16,pbody:13,pbtn:14};
const S5={ax:true,title:56,sub:49,row:45,cap:43,foot:44,bar:51,btn:49,i14:32,i18:40,circ:30,check:18,more:28,hdisc:56,hicon:30,lh:1.22,rowFont:36,dotH:6,dot:10,pt:51,pbody:44,pbtn:45};
const jk=(w,s,lh)=>({fontFamily:"Plus Jakarta Sans",fontWeight:String(w),fontSize:s,lineHeight:lh||1.3});
const br=(w,s,lh)=>({fontFamily:"Bricolage Grotesque",fontWeight:String(w),fontSize:s,lineHeight:lh||1.2});
const inr=(w,s,lh)=>Object.assign({fontFamily:"Inter",fontWeight:String(w),fontSize:s},lh?{lineHeight:lh}:{});
const f2=v=>+(+v).toFixed(2);
function Fr(p,o){return Insert(p,Object.assign({type:"frame",name:"frame"},o))}
function Tx(p,s,st,fill,o){return Insert(p,Object.assign({type:"text",name:"t "+s.slice(0,26),content:s,fill},st,o||{}))}
function TxW(p,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({width:"fill_container",textGrowth:"fixed-width"},o||{}))}
function T(p,x,y,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({x,y},o||{}))}
function TW(p,x,y,w,s,st,fill,o){return Tx(p,s,st,fill,Object.assign({x,y,width:w,textGrowth:"fixed-width"},o||{}))}
function R(p,x,y,w,h,fill,r,o){return Insert(p,Object.assign({type:"rectangle",name:"rect",x,y,width:w,height:h,fill},r!=null?{cornerRadius:r}:{},o||{}))}
function Ic(p,s,icon,fill,o){return Insert(p,Object.assign({type:"icon",name:"i "+icon,width:s,height:s,library:"lucide",icon,fill},o||{}))}
function IcA(p,x,y,s,icon,fill,o){return Ic(p,s,icon,fill,Object.assign({x,y},o||{}))}
function Pic(p,x,y,w,h,url,o){o=o||{};return Insert(p,Object.assign({type:"rectangle",name:o.name||"picture",x,y,width:w,height:h,fill:{type:"image",url,mode:"cover"},cornerRadius:o.r||0},o.op!=null?{opacity:o.op}:{}))}
function Path(p,x,y,w,h,geo,o){return Insert(p,Object.assign({type:"path",name:"path",x,y,width:w,height:h,viewBox:[0,0,w,h],geometry:geo},o||{}))}
function bOf(id){let b=null;Get(id,(n,c)=>{if(c.depth===0)b=c.bounds;c.skipChildren()});return b}
// the first node under root whose name matches re, with its bounds in root's coordinates (Get's bounds are relative to the parent)
function AbsIn(root,re){const st=[];let hit=null;Get(root,(n,c)=>{const b=c.bounds;const base=c.depth===0?{x:0,y:0}:st[c.depth-1];const a={x:(c.depth===0?0:base.x+b.x),y:(c.depth===0?0:base.y+b.y),w:b.width,h:b.height};st[c.depth]=a;if(!hit&&c.depth>0&&re.test(n.name||""))hit=Object.assign({id:n.id},a)});return hit}
function hOf(id){return bOf(id).height}
function wOf(id){return bOf(id).width}
function Gap(p,h,name){return Fr(p,{name:name||("gap "+h),width:"fill_container",height:h})}
function Screen(name,x,y,o){o=o||{};Get((n,c)=>{c.skipChildren();if(n.name===name)Delete(n.id)});return Insert(o.parent||document,{type:"frame",name,x,y,width:o.w||414,height:o.h||896,fill:o.fill||V.blk,layout:"none",clip:true,placeholder:true})}
function Done(s){Update(s,{placeholder:false})}
function Probs(s){Get(s,(n,c)=>{c.problems&&c.problems!=="partially clipped"&&c.problems!=="fully clipped"&&Print("PROB",n.name,c.problems)})}
function StatusBar(s,o){o=o||{};const op=o.op||1;T(s,37,12,"9:41",inr(600,17),"#FFFFFF",{name:"time",opacity:op});IcA(s,320,14,17,"signal","#FFFFFF",{opacity:op});IcA(s,342,14,17,"wifi","#FFFFFF",{opacity:op});IcA(s,364,12,24,"battery-full","#FFFFFF",{opacity:op})}
function Home(s){R(s,140,882,134,5,"#FFFFFF",3,{name:"home indicator"})}

// ---- SF Symbols drawn as their filled shapes (as design/full-screen/scripts/fs.js draws them), centred on (cx, cy)
function PlayG(p,cx,cy,size,col){const w=0.72*size,h=0.84*size,u=w/18,H=h/(w/18),q=(x,y)=>f2(x*u)+" "+f2(y*u);
 const g="M"+q(2.6,0.5)+" C"+q(1.3,-0.2)+" "+q(0,0.6)+" "+q(0,2)+" L"+q(0,H-2)+" C"+q(0,H-0.6)+" "+q(1.3,H+0.2)+" "+q(2.6,H-0.5)+" L"+q(17.1,H/2+0.9)+" C"+q(18,H/2+0.35)+" "+q(18,H/2-0.35)+" "+q(17.1,H/2-0.9)+" Z";
 return Path(p,cx-w*0.46,cy-h/2,w,h,g,{name:"play.fill "+size,fill:col})}
function PauseG(p,cx,cy,size,col){const bw=0.235*size,gap=0.2*size,h=0.82*size,w=2*bw+gap;
 const f=Fr(p,{name:"pause.fill "+size,x:cx-w/2,y:cy-h/2,width:w,height:h,layout:"none"});
 R(f,0,0,bw,h,col,0.3*bw,{name:"bar"});R(f,bw+gap,0,bw,h,col,0.3*bw,{name:"bar"});return f}
function XG(p,cx,cy,size,col){const a=0.37*size,sw=0.12*size;const box=2*a+sw;
 return Path(p,cx-box/2,cy-box/2,box,box,"M"+f2(sw/2)+" "+f2(sw/2)+" L"+f2(box-sw/2)+" "+f2(box-sw/2)+" M"+f2(box-sw/2)+" "+f2(sw/2)+" L"+f2(sw/2)+" "+f2(box-sw/2),{name:"xmark "+size,stroke:col,strokeWidth:sw,strokeLinecap:"round"})}
function Spinner(p,cx,cy,o){o=o||{};const r=o.r||18.5,col=o.col||"#FFFFFF",sw=o.sw||3.4;const f=Fr(p,{name:o.name||"spinner (system ProgressView .large, white)",x:cx-r,y:cy-r,width:2*r,height:2*r,layout:"none"});
 const op=[1,0.86,0.72,0.6,0.5,0.4,0.32,0.25];for(let i=0;i<8;i++){const a=(-90-i*45)*Math.PI/180,c=Math.cos(a),n=Math.sin(a);
  Path(f,0,0,2*r,2*r,"M"+f2(r+r*0.46*c)+" "+f2(r+r*0.46*n)+" L"+f2(r+r*0.86*c)+" "+f2(r+r*0.86*n),{name:"spoke "+(i+1),stroke:col,strokeWidth:sw,strokeLinecap:"round",opacity:op[i]})}return f}
// the Split take badge's form, used for the Day 1 badge (calendar 12 on black 60%, 18 x 18, radius 4)
function Badge(p,x,y,icon,name){const b=Fr(p,{name:name||"badge (black 60%, radius 4)",x,y,width:18,height:18,cornerRadius:RMARK,fill:"#00000099",layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(b,12,icon,V.t1);return b}
function ProTag(p,o){const t=Fr(p,Object.assign({name:"PRO tag (14 high, accent, radius 4)",height:14,fill:V.acc,cornerRadius:RMARK,layout:"horizontal",alignItems:"center",padding:[0,4]},o||{}));Tx(t,"PRO",jk(800,9,1),V.ink,{name:"PRO"});return t}
