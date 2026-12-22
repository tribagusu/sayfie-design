// T1 to T4 (ux.md 8, T1 to T3; section 16)
let s=TakesPage("T1 Takes, the offer after the first take",0,0,S0,{slot:[l=>PromptOf("offer")(l,S0)],rows:TakeRows(S0,TKS.first)});Done(s);Probs(s);
s=TakesPage("T2 Takes, the offer making the Day 1 video (40%)",470,0,S0,{slot:[l=>PromptOf("making")(l,S0)],rows:TakeRows(S0,TKS.first)});Done(s);Probs(s);
s=TakesPage("T3 Takes, the offer failed after leaving the app",940,0,S0,{slot:[l=>PromptOf("failLeft")(l,S0)],rows:TakeRows(S0,TKS.first)});Done(s);Probs(s);
s=TakesPage("T4 Takes, the Day 1 card above the Select row and five takes",1410,0,S0,{slot:[l=>DayOneCard(l,S0)],rows:TakeRows(S0,TKS.day15)});Done(s);Probs(s);
