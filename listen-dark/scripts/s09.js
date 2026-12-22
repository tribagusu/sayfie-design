const a=ListenPage("09a Listen at AX5",2000,4100,S5,{cur:3,word:6,state:"playing",follow:true});Done(a);Probs(a);
const b=ListenPage("09b Voice picker at AX5",2500,4100,S0,{cur:0,state:"rest"});PickerSheet(b,S5,{top:54});Done(b);Probs(b);
const c=Screen("09c Sentence editor at AX5",3000,4100);Camera(c);EditorSheet(c,S5,{notes:["Your recording keeps its old words until you record it again or keep it."]});Done(c);Probs(c);
