const s=Phone("12a Placed, filling the empty area",0,0);StatusBar(s);TopBar(s,true);
SquareStage(s,{x:57,y:92,size:300,broll:"fill",sel:true,words:"every bean by hand.",hi:2,fs:14});
Playback(s,396,"0:22");const tk=Track(s,432,{tp:22,cap:"thin",brl:"full",items:[B1,Object.assign({},B2,{sel:true})]});
const c=PaneOpen(s,432+tk.H,106);AddBtn(c,12);Row(c,56,B1);const r=OpenRow(c,108,B2,{layout:"placed",size:"100%",fillOff:true});
const rb=bOf(r);T(c,16,rb.y+rb.height+8,W.gesture,jk(500,12,1.35),V.t2,{name:"gesture line"});
PaneBar(s,"B-Roll");Home(s);Print("ROW12a",rb.y,rb.height);Done(s);Probs(s);
