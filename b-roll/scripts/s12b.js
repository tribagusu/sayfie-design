const s=Phone("12b Placed, no empty area (Frame: Original)",474,0);StatusBar(s);TopBar(s,true);
const bw=168.75*0.5,bh=bw*721/1080,ins=168.75*0.04;
OriginalStage(s,{y:92,h:300,words:"every bean by hand.",hi:2,fs:13,box:{x:168.75-ins-bw,y:ins,w:bw,h:bh}});
Playback(s,396,"0:22");const tk=Track(s,432,{tp:22,cap:"thin",brl:"full",items:[B1,Object.assign({},B2,{sel:true})]});
const c=PaneOpen(s,432+tk.H,106);AddBtn(c,12);Row(c,56,B1);const r=OpenRow(c,108,B2,{layout:"placed",size:"50%",frameLine:true});
const rb=bOf(r);T(c,16,rb.y+rb.height+8,W.gesture,jk(500,12,1.35),V.t2,{name:"gesture line"});
PaneBar(s,"B-Roll");Home(s);Print("ROW12b",rb.y,rb.height);Done(s);Probs(s);
