// the board's helpers (not the app)
function BoardId(){return Get((n,c)=>{c.skipChildren();return n.name.startsWith("00 Board")?n.id:undefined})[0]}
function ScreenId(prefix){return Get((n,c)=>{c.skipChildren();return n.name.startsWith(prefix+" ")?n.id:undefined})[0]}
function Lbl(p,x,y,t){return T(p,x,y,t,jk(700,15),V.t1,{name:"label "+t.slice(0,40)})}
function Head(p,x,y,t){return T(p,x,y,t,br(600,22),V.acc,{name:"section "+t.slice(0,40)})}
function Sub(p,x,y,t){return T(p,x,y,t,jk(700,13),V.t1,{name:"sub "+t.slice(0,40)})}
function Note(p,x,y,w,t){return TW(p,x,y,w,t,jk(500,12,1.45),V.t2,{name:"note "+t.slice(0,40)})}
// a measurement line in accent with its label
function HL(p,x1,x2,y,label,lx,o){o=o||{};Rc(p,x1,y-0.5,x2-x1,1,o.col||V.acc,null,{name:"measure "+label.slice(0,30)});if(label)T(p,lx!=null?lx:x2+8,y-8,label,jk(600,11),o.col||V.acc,{name:"measure label "+label.slice(0,30)})}
function VL(p,x,y1,y2,label,o){o=o||{};Rc(p,x-0.5,y1,1,y2-y1,o.col||V.acc,null,{name:"dimension "+label.slice(0,30)});Rc(p,x-4,y1-0.5,8,1,o.col||V.acc,null,{name:"tick"});Rc(p,x-4,y2-0.5,8,1,o.col||V.acc,null,{name:"tick"});if(label)T(p,x+8,(y1+y2)/2-8,label,jk(600,11),o.col||V.acc,{name:"dimension label "+label.slice(0,30)})}
// a crop of a full screen at scale k: the region (rx, ry, rw, rh) in screen points
function Crop(p,x,y,o,rx,ry,rw,rh,k,name){const c=Fr(p,{name:name||"crop",x,y,width:rw*k,height:rh*k,clip:true,layout:"none",fill:V.blk});
 const r=FullScreen(c,Object.assign({},o,{name:(name||"crop")+" (drawn at "+k+"x)",x:-rx*k,y:-ry*k,k}));return {c,r}}
// a table of text cells, fixed column widths
function Table(p,x,y,cols,rows,o){o=o||{};const t=Fr(p,{name:o.name||"table",x,y,layout:"vertical",gap:0});
 rows.forEach((r,i)=>{const row=Fr(t,{name:"row "+i,layout:"horizontal",gap:0,padding:[5,0],stroke:i===0?V.t3:V.cl,strokeWidth:{bottom:1},strokeAlignment:"inner"});
  r.forEach((c,j)=>Tx(row,String(c),jk(i===0?700:500,12,1.35),i===0?V.t1:(j===0?V.t1:V.t2),{name:"cell",width:cols[j],textGrowth:"fixed-width"}))});return t}
