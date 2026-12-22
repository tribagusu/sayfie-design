// C5 to C8
let r=ComparePage("C5 Comparison, the take picker open (later takes, newest first)",2350,1000,{stage:{mode:"seq",part:P.d1Large},time:"0:00",controls:{note:true,d1:{playhead:0},endOff:true}});
(function(){const ty=r.C.top+r.C.A.take-r.C.offset;const items=[{t:"Take 6 · Day 30 · 27 Oct",check:true},{t:"Take 5 · Day 18 · 15 Oct"},{t:"Take 4 · Day 15 · 12 Oct"},{t:"Take 3 · Day 12 · 9 Oct"},{t:"Take 2 · Day 2 · 29 Sep"}];
 const m=Menu(r.s,{name:"take picker (system menu, dark; a Picker: the check on the current take)",right:398,y:0,w:262,check:true,items});const h=hOf(m);Update(m,{y:ty-6-h})})();Done(r.s);Probs(r.s);
r=ComparePage("C6 Comparison, the Day 30 start handle held, the stage paused on that frame",2820,1000,{stage:{mode:"seq",part:P.d30Large},time:"0:30",total:"0:52",controls:{note:true,d30:{keep:[8.2,30],playhead:8.2,held:"start",bubble:"0:08.2",range:"0:08 to 0:30 · 22 sec"}}});Done(r.s);Probs(r.s);
(function(){const s=Screen("C7 Comparison, writing the line: the field and the styles ride on the keyboard (Free)",3290,1000);StatusBar(s);TopBarC(s,{});
 const G=OutRect(92,323);StageC(s,{G,stageTop:92,stageH:323,mode:"seq",part:P.d30Small,line:{text:CW.lineText,style:"band"}});
 const rd=Fr(s,{name:"rider (camBg, on the keyboard): the style tiles, then the field and Done",x:0,y:419,width:414,height:131,fill:V.camBg,layout:"none"});R(rd,0,0,414,0.5,V.cl,null,{name:"hairline"});
 TilesC(rd,10,{chosen:"Band",plan:"free"});const fy=83;FieldC(rd,16,fy,318,{text:CW.lineText,focus:true});const d=Fr(rd,{name:"Done (text button, accent, 44)",x:340,y:fy,width:58,height:40,layout:"horizontal",justifyContent:"end",alignItems:"center"});Tx(d,"Done",jk(600,15,1.2),V.acc);
 Keyboard(s);Done(s);Probs(s)})();
r=ComparePage("C8 Comparison, the stage loading, Export disabled",3760,1000,{exportOff:true,playOff:true,stage:{loading:true},time:"0:00",controls:{note:true,loading:true,d1:{playhead:0},endOff:true}});Done(r.s);Probs(r.s);
