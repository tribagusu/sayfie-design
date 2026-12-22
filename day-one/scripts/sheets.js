// day-one: the Export sheet's steps (the Edit page's dark sheet as built: ExportSheetView, SaveToPhotosView, SharePrepareView), the system keyboard, and the line's rider.
const EW={cancel:"Cancel",title:"Export",quality:"Quality",free:"720p",pro:"1080p",freeDetail:"Saves and shares in 720p.",proDetail:"Saves and shares in 1080p.",proLine:"Pro saves in 1080p.",
 foot:"Sayfie doesn't keep this video. You can make it again any time.",save:"Save to Photos",share:"Share",preparing:"Preparing the 720p video…",
 saved:"Saved to Photos.",capCaption:"SUGGESTED CAPTION",caption:"My English, Day 1 vs Day 30. #Day1vsToday #sayfieapp",capLine:"For your post. Nothing is added to the video.",copy:"Copy caption",copied:"Copied",done:"Done",
 failTitle:"Couldn't make the video",failLeft:"Sayfie stopped when you left the app. Nothing was saved.",failOther:"The video couldn't be made. Try again.",ok:"OK"};
function Large(p,label,icon,role,o){o=o||{};const pri=role==="primary";const f=Fr(p,{name:label+" (large button 44, "+(pri?"accent":"camControl")+", radius 8)",width:"fill_container",height:44,fill:pri?V.acc:V.ctl,cornerRadius:RAD,layout:"horizontal",gap:8,justifyContent:"center",alignItems:"center"});
 if(icon)Ic(f,18,icon,pri?V.ink:V.t1,{name:icon});Tx(f,label,jk(700,15,1.2),pri?V.ink:V.t1,{name:"label"});return f}
function TextBtn44(p,label){const f=Fr(p,{name:label+" (text button, accent, 44)",width:"fill_container",height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(f,label,jk(600,15,1.2),V.acc,{name:"label"});return f}
// the sheet: the system dim, a camBg panel with radius 8 at the top, the 44 bar (Cancel only on the rows step), the content, the home area
function Sheet(s,o,build){R(s,0,0,414,896,"#00000066",null,{name:"system dim (black 40%)"});
 const pn=Fr(s,{name:"Export sheet (camBg, radius 8 at the top, one fitted detent, no grabber)",x:0,y:0,width:414,fill:V.camBg,cornerRadius:[RAD,RAD,0,0],layout:"vertical",padding:[6,0,34,0]});
 const bar=Fr(pn,{name:"sheet bar (44)",width:"fill_container",height:44,layout:"none"});if(o.cancel!==false)T(bar,16,12,EW.cancel,jk(500,15,1.3),V.acc,{name:"Cancel (accent, 44 to the touch)"});
 const tc=Fr(bar,{name:"title",x:107,y:12,width:200,layout:"horizontal",justifyContent:"center"});Tx(tc,EW.title,br(600,16,1.2),V.t1,{name:"Export (header)"});
 const c=Fr(pn,{name:"content",width:"fill_container",layout:"vertical",gap:0,padding:[8,16,16,16],alignItems:o.center?"center":"start"});build(c);
 const h=hOf(pn);Update(pn,{y:896-h});Home(s);return pn}
function QualityGroup(c,plan){const g=Fr(c,{name:"rows group (camControl, radius 8): Quality only",width:"fill_container",fill:V.ctl,cornerRadius:RAD,layout:"vertical"});
 const r=Fr(g,{name:"Quality row (52 min; title 14, detail 12)",width:"fill_container",layout:"vertical",gap:2,padding:[8,14,8,14]});const t=Fr(r,{name:"title line",width:"fill_container",layout:"horizontal",alignItems:"center"});
 Tx(t,EW.quality,jk(500,14,1.3),V.t1,{name:"Quality"});Fr(t,{name:"spacer",width:"fill_container",height:1});Tx(t,plan==="pro"?EW.pro:EW.free,jk(500,14,1.3),V.t2,{name:"value"});
 TxW(r,plan==="pro"?EW.proDetail:EW.freeDetail,jk(500,12,1.3),V.t2,{name:"detail"});if(plan!=="pro")TxW(r,EW.proLine,jk(500,12,1.3),V.t2,{name:"Pro line (Free only)"});return g}
function ExportRows(s,plan){return Sheet(s,{},c=>{QualityGroup(c,plan);const fw=Fr(c,{name:"footnote",width:"fill_container",layout:"vertical",padding:[8,14,0,14]});TxW(fw,EW.foot,jk(500,12,1.35),V.t2,{name:"Sayfie doesn't keep this video"});
 Gap(c,16);Large(c,EW.save,"download","primary");Gap(c,8);Large(c,EW.share,"share","secondary")})}
function ProgressRow(c,frac){const r=Fr(c,{name:"progress (the bar 4, camLine track, accent fill; the percent 12 camText2, tabular)",width:"fill_container",layout:"horizontal",gap:10,alignItems:"center"});
 const t=Fr(r,{name:"track",width:"fill_container",height:4,fill:V.cl,cornerRadius:2,layout:"none",clip:true});R(t,0,0,f2(340*frac),4,V.acc,2,{name:"fill"});Tx(r,Math.round(frac*100)+"%",jk(600,12,1.2),V.t2,{name:"percent"});return r}
function Preparing(c,frac){TxW(c,EW.preparing,Object.assign(br(600,20,1.2),{textAlign:"center"}),V.t1,{name:"Preparing the 720p video… (headline)"});Gap(c,14);ProgressRow(c,frac)}
function CaptionBlock(c,o){o=o||{};T(c,0,0,EW.capCaption,Object.assign(jk(700,12,1.3),{letterSpacing:0.6}),V.t2,{name:"caption SUGGESTED CAPTION"});Gap(c,6);
 const f=Fr(c,{name:"caption field (editable, camControl, radius 8, padding 12)",width:"fill_container",fill:V.ctl,cornerRadius:RAD,layout:"vertical",padding:[10,12]});TxW(f,EW.caption,jk(500,14,1.4),V.t1,{name:"caption text"});
 Gap(c,6);TxW(c,EW.capLine,jk(500,12,1.3),V.t2,{name:"For your post"});Gap(c,16);
 if(o.copied){const b=Large(c,EW.copied,"check","primary");}else Large(c,EW.copy,"copy","primary")}

// ---- the system keyboard (iOS 18 dark, on the XR), as design/projects-dark drew it
function Keyboard(s,o){o=o||{};const top=550;const k=Fr(s,{name:"Keyboard (system, dark, QuickType; a drawing of iOS 18 on the XR)",x:0,y:top,width:414,height:896-top,fill:"#2B2B2D",layout:"none"});const r0=52;
 (o.sugg||["“30”","30th","30s"]).forEach((w,i)=>{const f=Fr(k,{name:"suggestion "+w,x:i*138,y:0,width:138,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(f,w,inr(400,17),"#FFFFFF")});
 R(k,138,10,1,24,"#FFFFFF33",null,{name:"divider"});R(k,276,10,1,24,"#FFFFFF33",null,{name:"divider"});
 const key=(x,y,w,label,fn,icon)=>{const f=Fr(k,{name:"key "+label,x,y,width:w,height:42,cornerRadius:5,fill:fn?"#464648":"#68686C",layout:"horizontal",justifyContent:"center",alignItems:"center",effect:[{type:"shadow",shadowType:"outer",offset:{x:0,y:1},blur:0,color:"#00000066"}]});if(icon)Ic(f,22,icon,"#FFFFFF");else Tx(f,label,inr(400,fn||label.length>1?16:23),"#FFFFFF");return f};
 const p=40.8,kw=34.8;[..."qwertyuiop"].forEach((c,i)=>key(3+i*p,r0,kw,c));[..."asdfghjkl"].forEach((c,i)=>key(23.4+i*p,r0+54,kw,c));
 key(3,r0+108,47.5,"shift",true,"arrow-big-up");[..."zxcvbnm"].forEach((c,i)=>key(65+i*p,r0+108,kw,c));key(362.5,r0+108,48,"delete",true,"delete");
 key(3,r0+162,46,"123",true);key(56,r0+162,45,"emoji",true,"smile");key(108,r0+162,199,"space",false);key(313,r0+162,98,"done",true);
 const iy=r0+162+42+26;IcA(k,24,iy,26,"globe","#FFFFFFD9",{name:"next keyboard"});IcA(k,366,iy,25,"mic","#FFFFFFD9",{name:"dictation"});R(s,140,882,134,5,"#FFFFFF",3,{name:"home indicator"});return top}
