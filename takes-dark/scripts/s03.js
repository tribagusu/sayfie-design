const a=Page("03a Takes page at AX5",1800,1100,S5,{fill:FILL(S5),title:"Our Coffee…"});Done(a);Probs(a);
const b=Page("03b Takes page at AX5, scrolled",2300,1100,S5,{fill:FILL(S5),title:"Our Coffee…",scroll:720,scrolled:true});Done(b);
const c=Page("03c Record choice sheet at AX5",2800,1100,S5,{fill:FILL(S5),title:"Our Coffee…"});Sheet(c,S5,{carry:true});Done(c);Probs(c);
Export([a,b,c],"png",OUT,{scale:2});
