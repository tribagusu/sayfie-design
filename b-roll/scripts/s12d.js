const s=Phone("12d Adding a video",1422,0);StatusBar(s);TopBar(s,true);
SquareStage(s,{x:57,y:92,size:300,words:"so every cup tastes fresh.",hi:1,fs:14});
Playback(s,396,"0:52");const B3={n:3,a:52,b:62,img:IMG.shop,title:"B-roll 3",adding:true};
const tk=Track(s,432,{tp:52,cap:"thin",brl:"full",items:[B1,B2,B3]});
const c=PaneOpen(s,432+tk.H,0);AddBtn(c,12,"disabled");Row(c,56,B1);Row(c,108,B2);Row(c,160,B3,{name:"b-roll item 3, adding",detail:W.adding(40),x:true,progress:0.4});
T(c,16,216,W.gesture,jk(500,12,1.35),V.t2,{name:"gesture line"});T(c,16,236,W.sound,jk(500,12),V.t2,{name:"sound line"});
PaneBar(s,"B-Roll",true);Home(s);Done(s);Probs(s);
