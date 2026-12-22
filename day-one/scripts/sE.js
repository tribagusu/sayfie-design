// E1a to E4 (ux.md 7.9 and 8, E1 to E3), over the page as it was when Export was tapped: paused in the Day 30 part with the line written
function Under(name,x,y){return ComparePage(name,x,y,{stage:{mode:"seq",part:P.d30Small,line:{text:CW.lineText,style:"band"}},time:"0:41",controls:{note:true,d30:{playhead:11},line:{text:CW.lineText}}}).s}
let s=Under("E1a Export sheet, Free: 720p and the Pro line",0,2000);ExportRows(s,"free");Done(s);Probs(s);
s=Under("E1b Export sheet, Pro: 1080p",470,2000);ExportRows(s,"pro");Done(s);Probs(s);
s=Under("E2 Export, preparing the 720p video (40%), Cancel",940,2000);Sheet(s,{cancel:false,center:true},c=>{Preparing(c,0.4);Gap(c,6);TextBtn44(c,EW.cancel)});Done(s);Probs(s);
s=Under("E2b Export, Share preparing with the suggested caption (alternative for Q2)",1410,2000);Sheet(s,{cancel:false},c=>{Preparing(c,0.4);Gap(c,20);CaptionBlock(c);Gap(c,4);TextBtn44(c,EW.cancel)});Done(s);Probs(s);
s=Under("E3 Export, Saved to Photos with the suggested caption",1880,2000);Sheet(s,{cancel:false},c=>{TxW(c,EW.saved,br(600,20,1.2),V.t1,{name:"Saved to Photos. (headline, announced)"});Gap(c,16);CaptionBlock(c);Gap(c,4);TextBtn44(c,EW.done)});Done(s);Probs(s);
s=Under("E4 Export failed after leaving the app",2350,2000);Sheet(s,{cancel:false},c=>{TxW(c,EW.failTitle,br(600,20,1.2),V.t1,{name:"title"});Gap(c,12);TxW(c,EW.failLeft,jk(500,14,1.35),V.t1,{name:"message"});Gap(c,16);Large(c,EW.ok,null,"primary")});Done(s);Probs(s);
