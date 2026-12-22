// 06 the outlined PRO tag in place, next to the filled one (ux.md 7.1, 7.2)
const P=i=>i*460;const Y=6000;let s;
s=EditPage("06a Edit page, Welcome Month: outlined PRO tags (Captions applied)",P(0),Y,{caption:true,tag:"outlined",applied:["Captions"]});Done(s);Probs(s);
s=EditPage("06b Edit page, Free: filled PRO tags (as built, for comparison)",P(1),Y,{tag:"filled"});Done(s);Probs(s);
s=Screen("06c Camera, Welcome Month: Dual with the outlined tag",P(2),Y);Camera(s,{dualTag:"outlined"});Done(s);Probs(s);
s=Screen("06d Camera, Free: Dual with the filled tag (as built, for comparison)",P(3),Y);Camera(s,{dualTag:"filled"});Done(s);Probs(s);
s=CaptionsPaneMonth("06e Captions pane in the Welcome Month, the first-touch line above the bar",P(4),Y);Done(s);Probs(s);
