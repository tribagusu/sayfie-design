// T5 to T9
let s=TakesPage("T5 Takes, Today is Day 30 above the Day 1 card",1880,0,S0,{slot:[l=>PromptOf("day30")(l,S0),l=>DayOneCard(l,S0)],rows:TakeRows(S0,TKS.day30)});Done(s);Probs(s);
s=TakesPage("T6 Takes, Take 6's More menu open",2350,0,S0,{slot:[l=>DayOneCard(l,S0)],rows:TakeRows(S0,TKS.take6)});
let b=AbsIn(s,/^More, Take 6/);
Menu(s,{name:"Take 6's More menu (system, dark): Favorite, Compare with Day 1, Replace Day 1 video, Delete take",right:b.x+b.w-6,y:b.y+b.h+2,items:[{t:"Favorite",icon:"star"},{t:"Compare with Day 1",icon:"rows-2"},{t:"Replace Day 1 video",icon:"calendar-clock"},{group:true},{t:"Delete take",icon:"trash-2",red:true}]});Done(s);Probs(s);
s=TakesPage("T7 Takes, the Day 1 card's More menu open",2820,0,S0,{slot:[l=>DayOneCard(l,S0)],rows:TakeRows(S0,TKS.take6)});
b=AbsIn(s,/^More, Day 1 video/);
Menu(s,{name:"Day 1 card's More menu (system, dark): Compare, Delete Day 1 video",right:b.x+b.w-6,y:b.y+b.h+2,items:[{t:"Compare",icon:"rows-2"},{group:true},{t:"Delete Day 1 video",icon:"trash-2",red:true}]});Done(s);Probs(s);
s=TakesPage("T8 Takes, Replace Day 1 video's confirmation",3290,0,S0,{slot:[l=>DayOneCard(l,S0)],rows:TakeRows(S0,TKS.take7)});
ActionSheet(s,"Replace your Day 1 video?","Your Day 1 video from 28 Sep will be deleted, and Take 7 (28 Oct) becomes Day 1.","Replace Day 1 video");Done(s);Probs(s);
s=TakesPage("T9 Takes, Delete Day 1 video's confirmation",3760,0,S0,{slot:[l=>DayOneCard(l,S0)],rows:TakeRows(S0,TKS.take6)});
ActionSheet(s,"Delete your Day 1 video?","This deletes the Day 1 video from 28 Sep (11.8 MB). Your takes stay.","Delete Day 1 video");Done(s);Probs(s);
