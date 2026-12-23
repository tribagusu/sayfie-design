// ---- page builders. o.mode: "rest" | "select"; o.sel: selection map by index; o.offset: scroll distance (pins the row); o.bottomAt: scroll so the list ends at this y
function placeColumn(s,col,o){const H=hOf(col);let off=0;if(o.bottomAt!=null)off=Math.max(0,88+H-o.bottomAt);if(o.offset!=null)off=o.offset;Update(col,{y:-off});return off}
function ProjectsPage(name,x,y,S,o){o=o||{};const s=Screen(name,x,y);const sm=o.mode==="select";
 const sc=Fr(s,{name:"Scroll area (List, plain)",x:0,y:88,width:414,height:808,layout:"none",clip:true});
 const col=Fr(sc,{name:"Column",x:20,y:0,width:374,layout:"vertical",gap:0});
 const cards=o.cards||PCARDS;const tf=Fr(col,{name:"Large title",width:"fill_container",layout:"vertical",padding:[5,0,cards.length===1?14:(S.ax?8:6),0]});Tx(tf,"Projects",br(700,S.title,1.2),V.t1,{name:"large title"});
 // the Select row shows from two cards up
 if(cards.length){if(cards.length>=2)SelectRow(col,S,{mode:o.mode,n:o.n});const list=Fr(col,{name:"List",width:"fill_container",layout:"vertical",gap:10});cards.forEach((c,i)=>ProjectCard(list,S,Object.assign({},c,{sel:sm?!!(o.sel&&o.sel[i]):undefined})))}
 if(o.empty)o.empty(col);
 const off=placeColumn(s,col,o);StatusBar(s);
 if(off>48){NavBack(s,{inline:"Projects"});PinnedRow(s,S,{mode:o.mode,n:o.n})}else NavBack(s,{});
 if(o.dock)o.dock(s);else if(sm)DeleteDock(s,S,{on:(o.n||0)>0,line:o.dockLine});else if(!S.ax)PlaceFloat(s,"new");else AXDock(s,"new");
 Home(s);return s}
function TakesPage(name,x,y,S,o){o=o||{};const s=Screen(name,x,y);const sm=o.mode==="select";
 const sc=Fr(s,{name:"Scroll area (List, plain)",x:0,y:88,width:414,height:808,layout:"none",clip:true});
 const col=Fr(sc,{name:"Column",x:20,y:0,width:374,layout:"vertical",gap:0});
 const tf=Fr(col,{name:"Large title",width:"fill_container",layout:"vertical",padding:[5,0,14,0]});Tx(tf,"Our Coffee Story",br(700,S.title,1.2),V.t1,{name:"large title"});
 const hf=Fr(col,{name:"Header",width:"fill_container",layout:"vertical",padding:[0,0,S.ax?8:4,0]});Header(hf,S,{op:sm?0.45:o.discOp});
 if(o.rows&&o.rows.length){if(o.rows.length>=2)SelectRow(col,S,{mode:o.mode,n:o.n});const list=Fr(col,{name:"List",width:"fill_container",layout:"vertical",gap:10});o.rows.forEach(r=>r(list))}
 if(o.empty)o.empty(col);
 const off=placeColumn(s,col,o);StatusBar(s);
 const pinned=off>(S.ax?260:104);
 NavBack(s,{back:"Projects",right:"Script",rightOp:sm?0.45:1,inline:pinned?"Our Coffee Story":null});if(pinned)PinnedRow(s,S,{mode:o.mode,n:o.n});
 if(sm)DeleteDock(s,S,{on:(o.n||0)>0,line:o.dockLine});else if(!S.ax)PlaceFloat(s,"record");else AXDock(s,"record");
 Home(s);return s}
// At the accessibility sizes the primary docks full width (the built dock), see spec.md "AX sizes"
function AXDock(s,kind){const d=Fr(s,{name:"dock at AX sizes (black)",x:0,y:0,width:414,fill:V.blk,layout:"vertical",padding:[12,20,42,20]});const b=Fr(d,{name:kind+" (docked full width at AX sizes)",width:"fill_container",fill:V.acc,cornerRadius:RAD,layout:"horizontal",gap:8,justifyContent:"center",alignItems:"center",padding:[14,16]});Ic(b,40,kind==="record"?"circle-dot":"plus",V.ink);Tx(b,kind==="record"?W.record:W.newScript,jk(700,49,1.22),V.ink);Update(d,{y:896-hOf(d)});return d}
// the Takes rows for the story: the Split take in progress, then Take 5 to Take 1 (newest first)
const TK=[["Take 5","1 min 6 sec · 54.8 MB · 1080p · today",{img:IMG.pf}],["Take 4","1 min 9 sec · 57.2 MB · 1080p · today",{img:IMG.fp}],["Take 3","1 min 4 sec · 52.1 MB · 1080p · yesterday",{img:IMG.t3,fav:true}],["Take 2","58 sec · 47.3 MB · 1080p · yesterday",{img:IMG.t2,split:true}],["Take 1","1 min 12 sec · 58.9 MB · 1080p · 12 Oct",{img:IMG.t1}]];
function TakeRowsFor(S,o){o=o||{};const sm=o.mode==="select";const sel=o.sel||{};const rows=[];
 if(!o.noSplit)rows.push(l=>SplitRow(l,S,{sel:sm?!!sel.split:undefined}));
 if(o.unf)rows.push(l=>UnfRow(l,S,o.unfOpts||{}));
 (o.takes||TK).forEach(t=>rows.push(l=>FinRow(l,S,t[0],t[1],Object.assign({},t[2],{sel:sm?!!sel[t[0]]:undefined}))));return rows}
