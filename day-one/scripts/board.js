// the board's helpers (not the app)
// 00-board fits 4096 pt a side, so its 2x export stays under the exporter's 8192 px limit
const BX=40,PITCH=434,ROW0=140,ROWH=966;
function BoardId(pre){pre=pre||"00 Board";return Get((n,c)=>{c.skipChildren();return n.name.startsWith(pre)?n.id:undefined})[0]}
function ScreenId(prefix){return Get((n,c)=>{c.skipChildren();return n.name.startsWith(prefix+" ")?n.id:undefined})[0]}
function Lbl(p,x,y,t){return T(p,x,y,t,jk(700,15),V.t1,{name:"label "+t.slice(0,40)})}
function Head(p,x,y,t){return T(p,x,y,t,br(600,22),V.acc,{name:"section "+t.slice(0,40)})}
function Note(p,x,y,w,t){return TW(p,x,y,w,t,jk(500,12,1.45),V.t2,{name:"note "+t.slice(0,40)})}
function Table(p,x,y,cols,rows,o){o=o||{};const t=Fr(p,{name:o.name||"table",x,y,layout:"vertical",gap:0});
 rows.forEach((r,i)=>{const row=Fr(t,{name:"row "+i,layout:"horizontal",gap:0,padding:[5,0],stroke:i===0?V.t3:V.cl,strokeWidth:{bottom:1},strokeAlignment:"inner"});
  r.forEach((c,j)=>Tx(row,String(c),jk(i===0?700:500,12,1.35),i===0?V.t1:(j===0?V.t1:V.t2),{name:"cell",width:cols[j],textGrowth:"fixed-width"}))});return t}
// a 9:16 output drawn small: the picture, then the composition at k = w / 1080
function MiniOut(p,x,y,w,o){const h=w*16/9;const f=Fr(p,{name:o.name||"output 9:16 (drawn at "+f2(w/1080)+" of 1080 px)",x,y,width:w,height:h,fill:V.blk,layout:"none",clip:true});const G={x:0,y:0,w,h},k=w/1080;
 if(o.white)R(f,0,0,w,h,"#FFFFFF",null,{name:"a white frame (the worst case under a plate)"});else PicIn(f,G,o.img||IMG.face,o.asp||ASPECT.face,{name:"the picture"});
 let lb=null;if(o.line)lb=LineBlock(f,G,k,o.line.text,o.line.style);
 if(o.label){if(o.label.size==="large")Plate(f,G,k,Object.assign({cy:384},o.label));else{let top=Y0;if(lb)top=(bOf(lb).y+bOf(lb).height)/k+24;Plate(f,G,k,Object.assign({top},o.label))}}
 return f}
