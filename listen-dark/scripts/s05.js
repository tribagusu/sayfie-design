const a=ListenPage("05 Voice picker",2000,3000,S0,{cur:0,state:"rest",notice:"list"});PickerSheet(a,S0,{});Done(a);Probs(a);
const b=ListenPage("06a Voice guide, voices missing",2500,3000,S0,{cur:0,state:"rest",notice:"list"});GuideSheet(b,S0,{});Done(b);Probs(b);
const c=ListenPage("06b Voice guide, voices ready",3000,3000,S0,{cur:0,state:"rest"});GuideSheet(c,S0,{ready:true});Done(c);Probs(c);
