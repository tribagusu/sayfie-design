// Landscape on the XR, 896 x 414 (ux.md 5.9): the lens on the left (notch side), the box at its top corner; the slot, the tool column and the record column on the far side
const LW=896,LH=414,LTOP=8,LBOT=385;
function Notch(s){R(s,-1,103,31,208,"#000000",[0,20,20,0],{name:"notch (front camera side)"})}
function ToolColumn(s,keys,states){const n=keys.length,h=n*56+(n-1)*4+16,y=Math.round((LTOP+LBOT)/2-h/2);R(s,668,y,76,h,BAND,RAD,{name:"band, tool column (camBg 85%, radius 8, 76 wide)"});const c=Fr(s,{name:"tool column ("+n+" tiles, 4 apart)",x:668,y:y+8,width:76,height:h-16,layout:"none"});keys.forEach((k,i)=>Tile(c,0,i*60,76,k,(states||{})[k]||"default"));return c}
function Landscape(name,x,y,o){o=o||{};const s=Screen(name,x,y,{w:LW,h:LH});
 Picture(s,"camera-landscape.png",o.dark==null?0.6:o.dark,{w:LW,h:LH});Notch(s);
 const bw=o.split?203:205,bh=o.boxH||154;Box(s,{x:56,y:LTOP,w:bw,h:bh,text:o.sentence,side:"left",ready:true,name:"script box ("+bw+" x "+bh+(bh===154?", standard":", resized to 4 lines")+"; lens-side top corner)"});
 if(o.split){Pencil(s,56+bw+8,LTOP);Pager(s,56,LTOP+bh+8,bw,o.pager,{prev:true});Dots(s,56,LTOP+bh+60,bw,o.dots,o.cur)}
 MicDisc(s,616,LTOP,0.4);
 if(o.card)Card(s,Object.assign({x:380,y:LBOT-76,w:280},o.card));if(o.panel)o.panel(s);
 ToolColumn(s,o.split?FOUR:FIVE,o.states);
 // the record column: Listen above and Flip below Record, each 32 from it (revision 2); Full take keeps Flip in Split take's place
 const cx=796;Disc(s,cx-22,LTOP,"x",{name:"Close (44)"});
 if(o.split)Disc(s,cx-22,160-SIDE_GAP-44,"volume-2",{name:"Listen (icon only, 44; 32 above Record)",sym:"speaker.wave.2.fill"});
 MainBtn(s,cx,196,"record");
 if(o.caption)T(s,752,238,o.caption,Object.assign(sf(600,13,18/13),{textAlign:"center"}),"#FFFFFF",{name:"caption",width:88,textGrowth:"fixed-width",effect:SHADOW(2,"#00000088")});
 Disc(s,cx-22,232+SIDE_GAP,"refresh-cw",{name:"Flip camera (44; 32 below Record)",sym:"arrow.triangle.2.circlepath (22)"});
 Home(s,{w:LW,h:LH,hw:210});return s}
