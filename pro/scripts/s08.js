// 08 the take limit and Tight cuts (ux.md 3 F10, 6, 10.19, 10.20)
const P=i=>i*460;const Y=10600;let s;
s=Screen("08a Camera, Free: the 9-minute notice with Get Pro",P(0),Y);Camera(s,{dualTag:"filled"});LimitNotice(s);Done(s);Probs(s);
s=EditPage("08b Take-limit sheet over the Edit page (the first stop at 9:00, once per install)",P(1),Y,{tag:"filled",time:"9:00",total:"9:00",sum:"9 min · 402 MB · 1080p"});
FittedSheet(s,c=>ProSheetBody(c,{title:"Takes as long as you need",sentence:"Free takes stop at 9 minutes, and everything you said is kept. With Pro, a take runs until you stop it.",exit:"Not now"}),{name:"take-limit sheet (new, DualProSheet's shape)"});Done(s);Probs(s);
s=Screen("08c Split take camera settings, Free: Tight cuts with PRO and Get Pro",P(2),Y);Camera(s,{});CamSettings(s,"free");Done(s);Probs(s);
s=Screen("08d Split take camera settings, Welcome Month: Tight cuts with the outlined tag",P(3),Y);Camera(s,{});CamSettings(s,"month");Done(s);Probs(s);
