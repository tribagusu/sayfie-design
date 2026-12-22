// 10b: the Takes page, a dual take's card with the Dual badge (ux.md 7.15); the page as built (design/select-delete 05)
const s=Screen("10b Takes page, a dual take's card with the Dual badge",3220,1600);
const col=Fr(s,{name:"Column",x:20,y:88,width:374,layout:"vertical",gap:0});
const tf=Fr(col,{name:"Large title",width:"fill_container",layout:"vertical",padding:[5,0,14,0]});Tx(tf,"Our Coffee Story",br(700,34,1.2),"#FFFFFF",{name:"large title"});
const hf=Fr(col,{name:"Header line",width:"fill_container",layout:"horizontal",gap:12,alignItems:"center",padding:[0,0,4,0]});TxW(hf,"142 words · 1 min 5 sec to read aloud",jk(500,15,1.3),V.t2,{name:"words"});const d=Fr(hf,{name:"Listen disc",width:44,height:44,cornerRadius:22,fill:V.ctl,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(d,18,"headphones","#FFFFFF");
const sr=Fr(col,{name:"Select row",width:"fill_container",height:44,layout:"horizontal",justifyContent:"end",alignItems:"center"});Tx(sr,"Select",jk(600,15,1.3),V.acc,{name:"Select"});
const list=Fr(col,{name:"List",width:"fill_container",layout:"vertical",gap:10});
TakeCard(list,"Take 5","1 min 24 sec · 154 MB · 1080p · today",{dual:true,badge:"dual"});
TakeCard(list,"Take 4","1 min 9 sec · 57.2 MB · 1080p · today",{});
TakeCard(list,"Take 3","1 min 4 sec · 52.1 MB · 1080p · yesterday",{fav:true,t:faceT(1)});
TakeCard(list,"Take 2","58 sec · 47.3 MB · 1080p · yesterday",{badge:"split"});
TakeCard(list,"Take 1","1 min 12 sec · 58.9 MB · 1080p · 12 Oct",{});
StatusBar(s,{});const nb=Fr(s,{name:"Navigation bar",x:0,y:44,width:414,height:44,layout:"none"});IcA(nb,6,8,28,"chevron-left",V.acc);T(nb,33,11,"Projects",jk(600,17),V.acc);T(nb,348,11,"Script",jk(600,17),V.acc);
const fb=Fr(s,{name:"Record (floating, 52)",height:52,fill:V.acc,cornerRadius:RAD,layout:"horizontal",gap:8,alignItems:"center",padding:[0,20],effect:[{type:"shadow",shadowType:"outer",offset:{x:0,y:4},blur:16,color:"#00000080"}]});Ic(fb,22,"circle-dot",V.ink);Tx(fb,"Record",jk(700,17,1.2),V.ink);const b=bOf(fb);Update(fb,{x:394-b.width,y:854-b.height});
Home(s);Done(s);Probs(s);
