// 07 day 31 (ux.md 8, 10.17, 10.18)
const P=i=>i*460;const Y=7000;let s,r;
s=ProjectsPage("07a Projects, day 31: the Welcome Month card",P(0),Y,{card:{title:"Your Welcome Month is over",body:"In your Welcome Month you recorded 9 takes and spent 42 minutes on camera.",button:"See your month"}});Done(s);Probs(s);
s=Screen("07b Summary sheet, with numbers",P(1),Y);StatusBar(s);r=SummarySheet(s,{});Print("INFO 07b body ends",r.end);Done(s);Probs(s);
s=Screen("07c Summary sheet, nothing recorded in the month",P(2),Y);StatusBar(s);r=SummarySheet(s,{zero:true});Done(s);Probs(s);
s=ProjectsPage("07d Projects, day 31, nothing recorded in the month",P(3),Y,{card:{title:"Your Welcome Month is over",body:"Sayfie stays free, with everything you need to record your first video.",button:"See what changes"},cards:[{title:"My First Video",read:"30 sec to read aloud",img:"tile"}],noSelect:true});Done(s);Probs(s);
s=ProjectsPage("07e Projects, Pro arrived outside the sheet (Ask to Buy approved, a link code)",P(4),Y,{card:{title:"Pro is on",glyph:"circle-check",glyphCol:V.mint,sym:"checkmark.circle (mint)",body:"Your purchase came through. Every Pro tool is open."}});Done(s);Probs(s);
s=Screen("07f Summary sheet at AX5, the whole scroll (tiles become rows, buttons end the scroll)",P(5),Y,{z:"AX5",h:2630});StatusBar(s);r=SummarySheet(s,{h:2630});Print("INFO 07f end",r.end);Fold(s);Done(s);Probs(s);
