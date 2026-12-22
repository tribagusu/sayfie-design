const a=ListenPage("01 Listen at rest",0,3000,S0,{cur:0,state:"rest"});Done(a);Probs(a);
const b=ListenPage("02 Listen playing mid-sentence",500,3000,S0,{cur:3,word:6,state:"playing",follow:true});Done(b);Probs(b);
const c=ListenPage("03 Listen finished with Record",1000,3000,S0,{state:"finished"});Done(c);Probs(c);
const d=ListenPage("04 Listen with the basic-voice notice",1500,3000,S0,{cur:0,state:"rest",notice:"list"});Done(d);Probs(d);
const e=ListenPage("04-alt Listen, the notice at the top of the dock (ux.md)",1500,4100,S0,{cur:0,state:"rest",notice:"dock"});Done(e);Probs(e);
