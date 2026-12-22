const P=i=>i*460;
let s;
// 07 Dual on: the back camera fills the screen, the face in a window (slice 11 decides its place and size)
s=FullTake("07 Dual on (Pro)",P(6),0,{img:"camera-back.png",five:true,states:{dual:"on"},notice:"Two cameras use about twice the space."});
const fw=Fr(s,{name:"face window (front camera; slice 11 decides its place, size and look)",x:16,y:132,width:108,height:144,cornerRadius:RAD,clip:true,fill:{type:"image",url:"./images/camera-face.png",mode:"cover"},stroke:"#FFFFFF59",strokeWidth:1,strokeAlignment:"inner",layout:"none"});
Done(s);Probs(s);
s=FullTake("08 Full take recording",P(7),0,{rec:true,scroll:64,text:SCRIPT});Done(s);Probs(s);
s=FullTake("09 The microphone menu open",P(8),0,{level:0.7,micPressed:true});MicMenu(s,{rows:[{name:"iPhone Microphone",on:true},{name:"AirPods Pro"},{name:"USB Audio"}]});Done(s);Probs(s);
s=FullTake("09b The microphone menu, only the built-in microphone",P(9),0,{level:0.7,micPressed:true});MicMenu(s,{rows:[{name:"iPhone Microphone",on:true},{name:"Connect AirPods or a mic to see it here.",note:true}]});Done(s);Probs(s);
s=FullTake("10 Camera settings from More (Full take)",P(10),0,{});GearSheet(s,{});Home(s);Done(s);Probs(s);
s=FullTake("10b Camera settings from More (Split take: Tight cuts)",P(11),0,{});GearSheet(s,{split:true});Home(s);Done(s);Probs(s);
