// 00 Board, part 2: the prompt card's states, the Day 1 card next to a take card, the composition rules, the line styles, the strip and the small parts
const B=BoardId();const x4=BX+4*PITCH+20,y4=ROW0+3*ROWH;
Head(B,x4,y4-4,"The prompt card: one look for every state (ux.md 3, 5; T2 in section 8)");
const COLS=[[["Offer (T1)","offer"],["Making, 40% (T2)","making"],["Replacing, 40% (from the menu)","replacing"]],
 [["Failed: no space (checked before the bar)","failSpace"],["Failed: left the app (T3)","failLeft"],["Failed: the write failed","failOther"]],
 [["Failed after Keep as Day 1 video from a menu: OK","failMenu"],["Replace failed: the old Day 1 stays","failReplace"],["Today is Day 30 (T5)","day30"]]];
COLS.forEach((col,j)=>{const c=Fr(B,{name:"column "+(j+1),x:x4+j*394,y:y4+36,width:374,layout:"vertical",gap:10});col.forEach(q=>{Tx(c,q[0],jk(700,13,1.3),V.t1,{name:"label"});PromptOf(q[1])(c,S0);Gap(c,8)})});
(function(){const c=Fr(B,{name:"column 4: the Day 1 card next to a take card",x:x4+3*394,y:y4+36,width:374,layout:"vertical",gap:10});
 Tx(c,"The Day 1 card (above the Select row)",jk(700,13,1.3),V.t1);DayOneCard(c,S0);
 Tx(c,"A take card (below it): its source, Take 1",jk(700,13,1.3),V.t1);FinRow(c,S0,"Take 1","1 min 4 sec · 52.1 MB · 1080p · 28 Sep",{img:IMG.d1sq});
 Tx(c,"The Day 1 card in Select mode: 45%, More hidden, inert",jk(700,13,1.3),V.t1);DayOneCard(c,S0,{op:0.45,sel:"none"});
 Tx(c,"Picture loading or unreadable: the camControl slot, no badge",jk(700,13,1.3),V.t1);FinRow(c,S0,WD.d1Name,WD.d1Detail,{img:null,cardName:"Day 1 card, picture loading"});
 TxW(c,"Apart at a glance by place (always first, above the Select row), name (“Day 1 video”), the date first in the detail, and the calendar badge (the Split take badge's form). No new colour. A tap plays it full screen; More holds Compare and Delete Day 1 video.",jk(500,12,1.45),V.t2,{name:"note"});
 Tx(c,"The badge (3x)",jk(700,13,1.3),V.t1);const z=Fr(c,{name:"badge 3x",width:192,height:192,cornerRadius:18,clip:true,layout:"none",fill:{type:"image",url:IMG.d1sq,mode:"cover"}});const b=Fr(z,{name:"badge 54 (18 at 1x)",x:12,y:126,width:54,height:54,cornerRadius:12,fill:"#00000099",layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(b,36,"calendar",V.t1)})();

Done(B);Probs(B);Print("board part 2");
