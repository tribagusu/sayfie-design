// edit.js - the Edit page with a dual take (ux.md 7.8 to 7.14), on the Edit page's approved geometry (design/edit-page/spec.md) at production's radius 8.
// o: L (the layout), side (a sideways take), pane ("layout" | "free" | null), time, total, sum (summary line), warn (the stopped-camera line), applied, chosen (tile), size (0 Small, 1 Medium, 2 Large), drag (rect in frame units), stopAt (x on the track where the face takes over)
function EditPage(name,x,y,o){o=o||{};const s=Screen(name,x,y);const pane=o.pane;EStatus(s);ETop(s,o.title||"Take 5",{pane:!!pane});
 let stageTop=92,stageBot,playY,trackY;
 if(pane){stageBot=392;playY=396;trackY=432}else{const sumY=o.warn?690:728;trackY=sumY-8-64;playY=trackY-36;stageBot=playY-4}
 const sh=stageBot-stageTop;let fw,fh,fx,fy;
 if(o.side){fw=374;fh=374*9/16;fx=20;fy=stageTop+(sh-fh)/2}else{fh=sh;fw=sh*9/16;fx=(414-fw)/2;fy=stageTop}
 let win=null;
 if(o.only){Pic(s,fx,fy,fw,fh,o.only,{side:!!o.side,name:"after the back camera stopped: the face fills the frame"})}
 else{let drag=null;if(o.drag){const q=WinRect(fw,fh,o.L.corner,o.L.size);drag=Object.assign({},q,{x:o.drag.x*fw,y:o.drag.y*fh})}
  const r=OutFrame(s,fx,fy,fw,fh,o.L,{drag});if(r.win)win=Object.assign({},r.win,{x:fx+r.win.x,y:fy+r.win.y})}
 // the Layout pane's preview marks: the window's selection, the other corners' outlines (dashed; the nearest solid while dragging)
 if(pane==="layout"&&o.L.kind==="window"){["tl","tr","bl","br"].forEach(c=>{if(c===o.L.corner&&!o.drag)return;const q=WinRect(fw,fh,c,o.L.size);CornerOutline(s,{x:fx+q.x,y:fy+q.y,w:q.w,h:q.h,r:q.r},o.drag&&c===o.L.corner)});
  if(win)SelBand(s,win);if(o.drag&&win)Finger(s,win.x+win.w/2,win.y+win.h/2)}
 PlayRow(s,playY,o.time||"0:08",o.total||"1:24");
 Track(s,trackY,{secs:o.secs||8,cut:o.stopAt,which:o.L&&o.L.kind==="window"&&o.L.win==="scene"?"face":(o.L&&o.L.kind==="split"&&o.L.first==="face"?"face":null),side:!!o.side});
 if(!pane){Summary(s,o.warn?690:728,o.sum||"1 min 24 sec · 154 MB · 1080p · 2 cameras",{warn:o.warn});Strip(s,{applied:o.applied,pro:o.pro})}
 else{PaneBg(s,496);if(pane==="layout")LayoutBody(s,496,o);else FreeBody(s,496,o);PaneBar(s,"Layout",{pro:pane==="free"})}
 return s}
function LayoutBody(s,top,o){const sideways=!!o.side;LayoutTiles(s,16,top+12,o.chosen,sideways);
 if(o.L.kind==="window"){T(s,16,top+100,"Size",jk(600,13,16/13),"#FFFFFF",{name:"Size (footnoteStrong 13)"});Segmented(s,16,top+120,382,["Small","Medium","Large"],o.size||0);
  TW(s,16,top+162,382,"Tap a corner of the picture to move the window there, or drag it.",jk(500,12,16/12),V.t2,{name:"the line (captionMedium 12, camText2)"})}
 else TW(s,16,top+100,382,"Each camera fills half of the video.",jk(500,12,16/12),V.t2,{name:"the line (captionMedium 12, camText2)"})}
// the short pane on Free (ShortPaneBody as built): headline bar 18, sentence row 14 camText2, kept line row 14 camText2, the teaser 14 below, Not now
function FreeBody(s,top,o){const c=Fr(s,{name:"short pane body (padding 14 / 16 / 12)",x:0,y:top,width:414,layout:"vertical",padding:[14,16,12,16]});
 TxW(c,"Arrange your two cameras",br(700,18,1.25),"#FFFFFF",{name:"headline (bar: Bricolage Bold 18)"});
 const g1=Fr(c,{name:"gap 6",width:"fill_container",height:6});TxW(c,"Put your face or the scene in a window, or split the video in two.",jk(500,14,1.3),V.t2,{name:"sentence (row 14, camText2)"});
 Fr(c,{name:"gap 6",width:"fill_container",height:6});TxW(c,"This take keeps its layout. Changing it needs Pro.",jk(500,14,1.3),V.t2,{name:"kept line (row 14, camText2)"});
 Fr(c,{name:"gap 14",width:"fill_container",height:14});const tz=Fr(c,{name:"teaser: the four tiles as a still (no ring, inert)",width:382,height:72,layout:"none"});LayoutTiles(tz,0,0,null,!!o.side);
 Fr(c,{name:"gap 4",width:"fill_container",height:4});const nn=Fr(c,{name:"Not now (rowBold 14, accent, 44 tall)",width:"fill_container",height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Tx(nn,"Not now",jk(700,14,1.2),V.acc,{name:"Not now"})}
