Get((n,c)=>{c.skipChildren();if(n.name==="font warm-up")Delete(n.id)});
const wf=Insert(document,{type:"frame",name:"font warm-up",x:-20000,y:-20000,layout:"vertical"});
["400","500","600","700","800"].forEach(w=>{Insert(wf,Object.assign({type:"text",content:"Warm the Jakarta glyphs 0123456789 Day 1 video · Keeping… % AA",fill:"#fff"},jk(w,17)));Insert(wf,Object.assign({type:"text",content:"Warm Bricolage Day 30 Our Coffee Story",fill:"#fff"},br(w,22)));Insert(wf,Object.assign({type:"text",content:"Warm Inter 9:41 Cancel Replace",fill:"#fff"},inr(w,17)));Insert(wf,{type:"text",content:"AA Nunito",fill:"#fff",fontFamily:"Nunito",fontWeight:w,fontSize:14});Insert(wf,{type:"text",content:"AA Serif",fill:"#fff",fontFamily:"Source Serif 4",fontWeight:w,fontSize:14})});
Print("warm");
