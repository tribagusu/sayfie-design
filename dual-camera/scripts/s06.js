// 06 to 10a: the Edit page with a dual take (ux.md 7.8 to 7.14)
const P=i=>i*460;const Y=1600;let s;
const WIN={kind:"window",win:"face",corner:"tl",size:"small"};
s=EditPage("06 Edit page, a dual take, no pane",P(0),Y,{L:WIN,time:"0:08"});Done(s);Probs(s);
s=EditPage("07a Layout pane, window layout, after a tap at the bottom right (Medium)",P(1),Y,{pane:"layout",L:{kind:"window",win:"face",corner:"br",size:"medium"},chosen:"wf",size:1,time:"0:12",secs:12});Done(s);Probs(s);
s=EditPage("07b Layout pane, dragging the window (the nearest corner solid)",P(2),Y,{pane:"layout",L:{kind:"window",win:"face",corner:"bl",size:"medium"},drag:{x:0.16,y:0.43},chosen:"wf",size:1,time:"0:12",secs:12});Done(s);Probs(s);
s=EditPage("08a Layout pane, Split, face below",P(3),Y,{pane:"layout",L:{kind:"split",first:"scene"},chosen:"sb",time:"0:12",secs:12});Done(s);Probs(s);
s=EditPage("08b Edit page, a sideways dual take, Split, face right",P(4),Y,{side:true,L:{kind:"split",first:"scene"},applied:["Layout"],time:"0:41",total:"2:05",secs:41,sum:"2 min 5 sec · 228 MB · 1080p · 2 cameras"});Done(s);Probs(s);
s=EditPage("09 Layout pane on Free (the short pane; a split made while Pro, kept)",P(5),Y,{pane:"free",L:{kind:"split",first:"scene"},time:"0:12",secs:12});Done(s);Probs(s);
s=EditPage("10a Edit page, the back camera stopped early",P(6),Y,{only:"face",L:WIN,time:"2:13",total:"2:40",secs:133,stopAt:111,sum:"2 min 40 sec · 210 MB · 1080p · 2 cameras",warn:"The back camera stopped at 2:10. After that, only your face shows."});Done(s);Probs(s);
