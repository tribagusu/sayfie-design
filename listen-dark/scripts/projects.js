// ---- Projects (theme round 4 as built, radii 8 / 6), the bar without the gear
const PIMG={coffee:"./images/take3.jpg",weekly:"./images/project-weekly.jpg",first:"./images/project-first.jpg"};
function More(p){const f=Fr(p,{name:"More (ellipsis, 44 target)",width:44,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(f,20,"ellipsis",V.t2,{name:"ellipsis"});return f}
function PThumb(p,img){if(img==="tile"){const t=Fr(p,{name:"script tile (camControl, text.document camText2, radius 6)",width:64,height:64,cornerRadius:RPIC,fill:V.ctl,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(t,22,"file-text",V.t2);return t}return Fr(p,{name:"thumbnail (radius 6)",width:64,height:64,cornerRadius:RPIC,layout:"none",fill:{type:"image",url:img,mode:"cover"}})}
function Marks(p,text){const f=Fr(p,{name:"marks line",width:"fill_container",layout:"horizontal",gap:6,alignItems:"start"});const dw=Fr(f,{name:"dot slot",width:6,height:16,layout:"horizontal",alignItems:"center"});R(dw,0,0,6,6,V.acc,3,{name:"waiting dot"});TxW(f,text,jk(600,12),V.t1,{name:"marks"});return f}
function ProjectCard(p,o){const c=Fr(p,{name:"Project card "+o.title,width:"fill_container",fill:V.camBg,cornerRadius:RAD,layout:"vertical",padding:[8,2,8,8]});
 const L=Fr(c,{name:"layout",width:"fill_container",layout:"horizontal",gap:4,alignItems:"center"});const pw=Fr(L,{name:"picture and words",width:"fill_container",layout:"horizontal",gap:12,alignItems:"center"});PThumb(pw,o.img);const col=Fr(pw,{name:"words",width:"fill_container",layout:"vertical",gap:2});
 TxW(col,o.title,br(600,16),V.t1,{name:"title"});TxW(col,o.read,jk(500,12),V.t2,{name:"read time"});if(o.marks)Marks(col,o.marks);More(L);return c}
const CARDS=[{title:"Our Coffee Story",read:"5 min 20 sec to read aloud",marks:"Split take in progress",img:PIMG.coffee},{title:"Weekly Update for the Team",read:"2 min to read aloud",marks:"1 unfinished take",img:PIMG.weekly},{title:"About Me for the Interview",read:"45 sec to read aloud",marks:"Draft",img:"tile"},{title:"My First Video",read:"30 sec to read aloud",img:PIMG.first},{title:"Untitled",read:"10 sec to read aloud",img:"tile"}];
function ProjectsPage(name,x,y,o){o=o||{};const s=Screen(name,x,y);StatusBar(s);
 const col=Fr(s,{name:"Column",x:20,y:88,width:374,layout:"vertical",gap:0});const tf=Fr(col,{name:"Large title",width:"fill_container",layout:"vertical",padding:[5,0,14,0]});Tx(tf,"Projects",br(700,34),V.t1,{name:"large title"});
 const list=Fr(col,{name:"List",width:"fill_container",layout:"vertical",gap:10});CARDS.forEach(c=>ProjectCard(list,c));
 const b=Fr(s,{name:"Navigation bar (transparent at rest)",x:0,y:44,width:414,height:44,layout:"none"});
 const a=Fr(b,{name:"New script (plus, 44 target, the bar's only item)",x:358,y:0,width:44,height:44,layout:"horizontal",justifyContent:"center",alignItems:"center"});Ic(a,24,"plus",V.acc,{name:"plus"});
 if(o.ghost){const g=Fr(b,{name:"where the gear was (removed)",x:o.ghostX||303,y:0,width:44,height:44,cornerRadius:RAD,stroke:"#FFFFFF33",strokeWidth:1,layout:"none"})}
 Home(s);return s}
