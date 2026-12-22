// 01 to 10: Full take
const P=i=>i*460;
let s;
s=FullTake("01 Full take, ready, four tiles, no tool open",P(0),0,{});Done(s);Probs(s);
s=FullTake("02 Full take, five tiles, Dual on Free (PRO)",P(1),0,{five:true,states:{dual:"pro"}});Done(s);Probs(s);
s=FullTake("03 Size open",P(2),0,{size:38,card:CARDS.size(38),states:{size:"open"},notice:"Free takes are 9 minutes long. This script reads in about 11 minutes."});Done(s);Probs(s);
s=FullTake("04 Speed open",P(3),0,{card:CARDS.speed(130),states:{speed:"open"}});Done(s);Probs(s);
s=FullTake("05 Darkness open",P(4),0,{dark:0.75,card:CARDS.dark(75),states:{dark:"open"}});Done(s);Probs(s);
s=FullTake("06 The box resized by its corner handle (no tool open; the outline and handle as today)",P(5),0,{boxW:300,boxH:186});Done(s);Probs(s);
