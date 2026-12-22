// Split take screens (ux.md 6.12 to 6.18): sentence box, pencil, pager and dots, the slot (panel, card or knob), the band and row, Flip, Record and Listen
function dotsOf(n,saved,cur,o){o=o||{};const a=[];for(let i=0;i<n;i++)a.push(i<saved?"s":".");(o.old||[]).forEach(i=>a[i]="o");return a}
function SplitTake(name,x,y,o){o=o||{};const s=Screen(name,x,y);
 Picture(s,"camera-portrait.png",o.dark==null?0.6:o.dark);StatusBar(s);
 if(o.rec)ClockPill(s,207,71,o.clock||"0:04");
 TopRow(s,{close:!o.rec,chrome:!o.rec});
 const bh=o.rec?154+72:154;
 Box(s,{x:143,y:132,w:255,h:bh,text:o.sentence,name:o.rec?"sentence box, grown by the pager's and dots' 72 while a clip records (255 x 226)":"sentence box (standard 255 x 154)",ready:!o.rec});
 if(!o.rec)Pencil(s,91,132);
 if(!o.rec){Pager(s,143,294,255,o.pager,{prev:o.cur>0});Dots(s,143,346,255,o.dots,o.cur,{fadeEnd:o.fadeEnd})}
 if(!o.rec)Band(s,690);
 if(o.card)Card(s,o.card);else if(o.panel)o.panel(s);
 if(o.rec)Knob(s,207,566,{half:true});
 if(!o.rec)Row(s,FOUR,o.states);
 Controls(s,{main:o.rec?"pause":"record",col:o.col,listen:true,listenOp:o.rec?0.35:null,flipOp:o.rec?0.35:null,caption:o.caption});
 Home(s);return s}
// the lone "How Split take works" (nothing recorded yet): a slim button on a camBg 90% face, bottom 12 above the row
function Explainer(s){const f=Slim(s,"How Split take works","circle-help",{face:CARD});const w=wOf(f);Update(f,{x:207-w/2,y:642});return f}
function SavedPanel(n,total,o){o=o||{};return s=>Panel(s,o.bottom||678,p=>{Msg(p,"Sentence "+n+" is saved. Breathe, then carry on.");Gap(p,8);const r=BtnRow(p);Slim(r,"Play "+n,"play-fill");Slim(r,"Redo "+n,"rotate-ccw");Gap(p,8);const r2=BtnRow(p);Slim(r2,"Finish with "+n+(n===1?" sentence":" sentences"),"film")},o)}
function PlayAllPanel(saved){return s=>Panel(s,678,p=>{const r=BtnRow(p);Slim(r,"Play all","square-play");Slim(r,"Finish with "+saved+" sentences","film")})}
function OldWordsPanel(shown,saved,o){o=o||{};return p=>{const t=Fr(p,{name:"title row",layout:"horizontal",gap:6,alignItems:"center",height:20});Ic(t,16,"triangle-alert",V.acc,{name:"exclamationmark.triangle.fill (accent)"});Tx(t,"Old words",jk(600,15,20/15),V.acc,{name:"title (SemiBold 15, accent)"});Gap(p,4);Msg(p,"You changed this sentence after you recorded it. Record it again, or keep it.");Gap(p,8);const r=BtnRow(p);Slim(r,"Play "+shown,"play-fill");Slim(r,"Keep it","check");Gap(p,8);const r2=BtnRow(p);Slim(r2,"Finish with "+saved+" sentences","film")}}
