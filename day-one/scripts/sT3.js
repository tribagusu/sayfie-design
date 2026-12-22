// T10 to T13
let s=TakesPage("T10 Takes in Select mode, the Day 1 card dimmed, two takes picked",4230,0,S0,{mode:"select",n:2,slot:[l=>DayOneCard(l,S0,{op:0.45,sel:"none"})],rows:TakeRows(S0,TKS.take6,{mode:"select",sel:{"Take 6":true,"Take 4":true}})});Done(s);Probs(s);
s=TakesPage("T11 Takes, the Day 1 video and no takes",4700,0,S0,{slot:[l=>DayOneCard(l,S0)],rows:[],empty:col=>EmptyWords(col)});Done(s);Probs(s);
s=ProjectsPage("T12 Projects, deleting a project that has a Day 1 video",5170,0,S0);
ActionSheet(s,"Delete “Our Coffee Story”?","This deletes the script, its 6 takes (319.9 MB) and its Day 1 video.","Delete project");Done(s);Probs(s);
s=TakesPage("T13 Takes at AX5, Today is Day 30 and the Day 1 card, Record docked",5640,0,S5,{slot:[l=>PromptOf("day30")(l,S5),l=>DayOneCard(l,S5)],rows:TakeRows(S5,TKS.day30)});
(function(){let sec=null,col=null;Get(s,(n,c)=>{if(!sec&&/^Day 1 section/.test(n.name||""))sec=n.id;if(!col&&n.name==="Column")col=n.id});const off=bOf(sec).y-bOf(col).y-4;Update(col,{y:-off});
 let nb=null;Get(s,(n,c)=>{if(!nb&&n.name==="Navigation bar (system)")nb=n.id});Delete(nb);NavBack(s,{back:"Projects",right:"Script",inline:"Our Coffee Story"});Print("T13 offset",off)})();
Done(s);Probs(s);
s=TakesPage("T13b Takes at AX5, scrolled: the Day 1 card's AX layout above the Select row",6110,0,S5,{slot:[l=>PromptOf("day30")(l,S5),l=>DayOneCard(l,S5)],rows:TakeRows(S5,TKS.day30)});
(function(){let col=null;Get(s,(n,c)=>{if(!col&&n.name==="Column")col=n.id});const a=AbsIn(s,/^Day 1 card/);Update(col,{y:-(a.y-100)});
 let nb=null;Get(s,(n,c)=>{if(!nb&&n.name==="Navigation bar (system)")nb=n.id});Delete(nb);NavBack(s,{back:"Projects",right:"Script",inline:"Our Coffee Story"})})();
Done(s);Probs(s);
