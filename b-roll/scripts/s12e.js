const s=Phone("12e Couldn't add (the iCloud failure)",1896,0);StatusBar(s);TopBar(s,true);
SquareStage(s,{x:57,y:92,size:300,words:"so every cup tastes fresh.",hi:1,fs:14});
Playback(s,396,"0:52");const tk=Track(s,432,{tp:52,cap:"thin",brl:"full",items:[B1,B2]});
const c=PaneOpen(s,432+tk.H,0);AddBtn(c,12);Row(c,56,B1);Row(c,108,B2);const f=FailRow(c,160,W.failCloud,{retry:true});
const fb=bOf(f);T(c,16,fb.y+fb.height+8,W.gesture,jk(500,12,1.35),V.t2,{name:"gesture line"});T(c,16,fb.y+fb.height+28,W.sound,jk(500,12),V.t2,{name:"sound line"});
PaneBar(s,"B-Roll");Home(s);Print("FAIL12e",fb.height);Done(s);Probs(s);
