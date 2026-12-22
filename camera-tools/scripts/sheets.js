// System parts drawn for iOS 18 dark on the XR: the pull-down menu (UIMenu from the microphone button) and the gear sheet (a Form at the medium detent)
const SEP="#545458A6", SEC="#EBEBF599", TER="#EBEBF54D";
function MicMenu(s,o){o=o||{};const m=Fr(s,{name:"Microphone menu (system pull-down UIMenu, anchored to the button; drawn, not built)",x:o.x||148,y:o.y||116,width:250,fill:"#2A2A2CF0",cornerRadius:13,layout:"vertical",clip:true,effect:[{type:"background_blur",radius:40},SHADOW(30,"#00000080")]});
 const t=Fr(m,{name:"menu title",width:"fill_container",layout:"horizontal",padding:[10,16,8,16]});Tx(t,"Microphone",sf(400,13,1.3),SEC,{name:"title (13, secondary)"});R(m,0,0,"fill_container",0.5,SEP,null,{name:"separator",width:"fill_container"});
 (o.rows||[]).forEach((r,i)=>{if(i)R(m,0,0,"fill_container",0.5,SEP,null,{name:"separator",width:"fill_container"});const row=Fr(m,Object.assign({name:"row "+r.name+(r.on?" (checked)":""),width:"fill_container",layout:"horizontal",alignItems:"center",padding:r.note?[11,16,11,16]:[0,16],gap:0},r.note?{}:{height:44}));
  const ck=Fr(row,{name:"check column",width:28,height:20,layout:"none"});if(r.on)IcA(ck,0,2,16,"check","#FFFFFF",{name:"checkmark"});
  TxW(row,r.name,sf(400,r.note?15:17,1.25),r.note?TER:"#FFFFFF",{name:r.note?"dimmed line (disabled item)":"microphone name"})});
 return m}
function Toggle(p,x,y,on){const t=Fr(p,{name:"toggle "+(on?"on (tint: accent)":"off"),x,y,width:51,height:31,cornerRadius:15.5,fill:on?V.acc:"#39393D",layout:"none"});E(t,on?22:2,2,27,27,"#FFFFFF",{name:"knob",effect:SHADOW(4,"#00000040")});return t}
function Segmented(p,x,y,w,items,chosen){const g=Fr(p,{name:"segmented: "+items.join(" | "),x,y,width:w,height:32,cornerRadius:9,fill:"#7676803D",layout:"none"});const sw=w/items.length;items.forEach((it,i)=>{if(i===chosen)R(g,i*sw+2,2,sw-4,28,"#636366",7,{name:"selected segment",effect:SHADOW(4,"#00000033")});else if(i!==chosen+1&&i>0)R(g,i*sw,8,1,16,"#8E8E9359",null,{name:"divider"});T(g,i*sw,8,it,Object.assign(sf(i===chosen?600:500,13,16/13),{textAlign:"center"}),"#FFFFFF",{name:it,width:sw,textGrowth:"fixed-width"})});return g}
function GearSheet(s,o){o=o||{};R(s,0,0,414,896,"#00000040",null,{name:"system dim behind the sheet"});const top=o.top||412;
 const sh=Fr(s,{name:"Camera settings sheet, opened by the More tile (system Form, medium detent; Text size, Darkness, Speed and Microphone removed)",x:0,y:top,width:414,height:896-top,fill:"#1C1C1E",cornerRadius:[12,12,0,0],layout:"none",clip:true});
 R(sh,189,5,36,5,"#5A5A5E",3,{name:"grabber"});T(sh,0,19,"Camera settings",Object.assign(sf(600,17,22/17),{textAlign:"center"}),"#FFFFFF",{name:"navigation title (inline)",width:414,textGrowth:"fixed-width"});
 let y=70;
 const group=(rows)=>{const g=Fr(sh,{name:"group",x:20,y,width:374,height:rows.length*44,cornerRadius:10,fill:"#2C2C2E",layout:"none"});rows.forEach((r,i)=>{const ry=i*44;if(i)R(g,20,ry,354,0.5,SEP,null,{name:"separator"});if(r.toggle!=null){T(g,20,ry+11,r.label,sf(400,17,22/17),"#FFFFFF",{name:r.label});Toggle(g,303,ry+6.5,r.toggle)}else if(r.seg)Segmented(g,20,ry+6,334,r.seg,r.chosen)});y+=rows.length*44;return g};
 const head=t=>{T(sh,40,y+17,t,sf(400,13,16/13),"#8D8D93",{name:"section header"});y+=17+16+7};
 const foot=t=>{const f=T(sh,40,y+7,t,sf(400,13,18/13),"#8D8D93",{name:"section footer",width:334,textGrowth:"fixed-width"});y+=7+hOf(f)};
 group([{label:"Mirror output",toggle:true},{label:"Thumb scroll",toggle:true},{seg:["720p","1080p"],chosen:1}]);
 y+=0;head("SCRIPT");group([{seg:["Auto","Left","Right"],chosen:0},{label:"Pause on silence",toggle:true}]);foot("The text waits when you stop talking. In a noisy place, turn this off.");
 if(o.split){head("SPLIT TAKE");group([{label:"Tight cuts",toggle:true}]);foot("Cuts the quiet between your sentences short when the video is joined.")}
 Print("SHEET content ends at",top+y,"of",896-34);return sh}
