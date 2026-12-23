const sel={split:true,"Take 4":true,"Take 1":true};
const a=TakesPage("07 Takes in Select mode, the Split take and two takes selected",1500,1000,S0,{mode:"select",n:3,rows:TakeRowsFor(S0,{mode:"select",sel})});Done(a);Probs(a);
const b=TakesPage("08 Takes, the confirmation",2000,1000,S0,{mode:"select",n:3,rows:TakeRowsFor(S0,{mode:"select",sel})});ActionSheet(b,DLG.t3.title,DLG.t3.msg,DLG.t3.btn);Done(b);Probs(b);
