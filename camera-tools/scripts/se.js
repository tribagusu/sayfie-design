// iPhone SE (375 x 667, 20 pt status bar, no home indicator; revision 2: caption 641 to 659, Record 563, row 495, band 487, slot content ends 475): Split take's tallest real panel, capped so the box keeps three lines (ux.md 7.6)
function SEStatus(s){T(s,0,3,"9:41 AM",Object.assign(sf(600,12,1.2),{textAlign:"center"}),"#FFFFFF",{name:"time",width:375,textGrowth:"fixed-width"});IcA(s,8,3,14,"signal","#FFFFFF");IcA(s,345,1,22,"battery-full","#FFFFFF")}
function SE(name,x,y){const s=Screen(name,x,y,{w:375,h:667});
 Picture(s,"camera-se.png",0.6,{w:375,h:667});SEStatus(s);
 Disc(s,16,36,"x",{name:"Close (44)"});MicDisc(s,315,36,0.5);
 Box(s,{x:130,y:104,w:229,h:154,text:"I feel a little nervous, and that is okay.",name:"sentence box (standard 229 x 154 on the SE)",ready:true});
 Pencil(s,78,104);Pager(s,130,266,229,"Sentence 5 of 9",{});Dots(s,130,318,229,["s","s","s","s","o","s",".",".","."],4);
 Band(s,487,{w:375,h:180});
 // the panel keeps the most room that leaves the box three lines: 475 - 338 = 137; its content (176) scrolls by 39
 const p=Fr(s,{name:"guidance panel, capped at 137 (content 176 scrolls by 39)",x:16,y:338,width:343,height:137,fill:CARD,cornerRadius:RAD,layout:"none",clip:true});
 const inner=Fr(p,{name:"panel content (scrolls)",x:0,y:0,width:343,layout:"vertical",alignItems:"center",padding:12});OldWordsPanel(5,6)(inner);
 R(p,337,4,3,Math.round(137*137/hOf(inner)),"#FFFFFF66",1.5,{name:"scroll indicator (system)"});
 R(p,0,113,343,24,{type:"gradient",gradientType:"linear",rotation:180,colors:[{color:"#1A1A1A00",position:0},{color:"#1A1A1AE6",position:1}]},null,{name:"bottom fade (shows more below)"});
 Row(s,FOUR,{},{x:16,y:495,w:343});
 // no home indicator: 8 pt under the caption (revision 2: max(0, 8 - the bottom safe area))
 Controls(s,{y:563,cx:187.5,w:375,col:V.acc,listen:true,caption:"Record again"});
 return s}
