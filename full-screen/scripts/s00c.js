const B=BoardId();const X0=1474;
Head(B,X0,1740,"The band against the caption margin (ux.md 8)");
Note(B,X0,1774,1330,"A caption sits between 6% margins of the frame; at Position 100% its bottom is on the bottom margin. The band is safe while it overlaps the frame by less than that margin. XR: 42 into a 44.2 margin, clear by 2.1. On a 393 pt iPhone: 45.3 into 41.9, so a caption set at 99.4% or more touches the band by up to 3.5 pt while paused; the default (93%) is 34 pt clear.");
const G393=Geo(393,852,{l:0,r:0,t:59,b:34},R916),OX={take:true,caption:{rows:C_SISTER_916.rows,hi:3,p:1},video:[1080,1920],controls:true,t:"0:24",frac:24/70,glyph:"play",home:true};
const py=1880;Lbl(B,X0,py-32,"iPhone 15 / 16, 393 x 852, Position 100%");
FullScreen(B,Object.assign({},OX,{name:"M393 The band on a 393 pt iPhone, caption at Position 100%",x:X0,y:py,G:G393}));
Rc(B,X0+40,py+690,200,110,"#00000000",0,{name:"the zoomed region",stroke:V.acc,strokeWidth:1.5});
function Zoom(x,y,G,ry,lines,title){Lbl(B,x,y-32,title);const z=Crop(B,x,y,Object.assign({},OX,{G}),40,ry,200,110,3,title);
 lines.forEach(l=>{const yy=y+(l[0]-ry)*3;Rc(B,x,yy-0.75,600,1.5,V.acc,null,{name:"zoom line "+l[0]});T(B,x+612,yy-8+(l[2]||0),l[1],jk(600,11),V.acc,{name:"zoom label "+l[0]})});return z}
const cb393=G393.fy+CapGeo([1080,1920],{rows:["a","b"],p:1},G393.fw).bottom;
Zoom(X0+433,py,G393,690,[[G393.bt-24,"706  the scrim starts"],[G393.bt,"730  the band's top",-6],[cb393,cb393.toFixed(1)+"  caption bottom at 100%: 3.5 under the band",6],[G393.fy+G393.fh,(G393.fy+G393.fh).toFixed(1)+"  frame bottom: the band overlaps 45.3, margin 41.9"]],"393 pt, 3x: the band touches a caption at 100%");
const GXR=Geo(414,896,XR_P,R916),cbxr=GXR.fy+CapGeo([1080,1920],{rows:["a","b"],p:1},GXR.fw).bottom;
Zoom(X0+433,py+400,GXR,734,[[GXR.bt-24,"750  the scrim starts"],[cbxr,cbxr.toFixed(1)+"  caption bottom at 100%: 2.1 clear",-6],[GXR.bt,"774  the band's top",6],[GXR.fy+GXR.fh,"816  frame bottom: the band overlaps 42, margin 44.2"]],"XR, 414 pt, 3x: clear at every Position");
// every phone, from the same rule (9:16 frame, two-row Banner caption)
const PH=[["SE 2nd, 3rd (375 x 667)",375,667,{l:0,r:0,t:0,b:0}],["12 to 14, 16e (390 x 844)",390,844,{l:0,r:0,t:47,b:34}],["15, 16 (393 x 852)",393,852,{l:0,r:0,t:59,b:34}],["16 Pro (402 x 874)",402,874,{l:0,r:0,t:62,b:34}],["XR, 11 (414 x 896)",414,896,{l:0,r:0,t:48,b:34}],["15 Pro Max, 16 Plus (430)",430,932,{l:0,r:0,t:59,b:34}],["16 Pro Max (440 x 956)",440,956,{l:0,r:0,t:62,b:34}]];
const rows=[["iPhone","Frame (y, h)","Band","Over frame","Margin","At 100%","At 93%","Touches from"]];
PH.forEach(q=>{const G=Geo(q[1],q[2],q[3],R916),sc=G.fw/1080,top=115.2,bot=1804.8,h=201;
 const c100=G.fy+CapGeo([1080,1920],{rows:["a","b"],p:1},G.fw).bottom,c93=G.fy+CapGeo([1080,1920],{rows:["a","b"],p:0.93},G.fw).bottom;
 const ov=G.fy+G.fh-G.bt,mg=0.06*G.fh,pt=((G.bt-G.fy)/sc-top-h)/(bot-top-h);
 const cl=v=>(v>=0?"clear "+f2(v):"covers "+f2(-v));
 rows.push([q[0],f2(G.fy)+", "+f2(G.fh),f2(G.bt)+" to "+f2(G.bb),f2(ov),f2(mg),cl(G.bt-c100),cl(G.bt-c93),pt>=1?"never":Math.ceil(pt*1000)/10+"%"]);Print("PHONE",JSON.stringify(rows[rows.length-1]))});
Sub(B,X0+433,py+800,"Every iPhone, the same rule (9:16 frame, two-row Banner caption, controls shown)");
const tb=Table(B,X0+433,py+826,[196,100,90,70,56,96,96,72],rows,{name:"phones table"});const tbb=bOf(tb);
Note(B,X0+433,tbb.y+tbb.height+12,890,"Home-button iPhones have no bottom inset; the band keeps 8 pt from the screen's bottom there. On the SE the band covers the default caption by about 20 pt while paused (a 9:16 frame fills that screen): accepted like landscape, or see the open questions in spec.md.");
Print("board c");
