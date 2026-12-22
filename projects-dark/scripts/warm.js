Get((n,c)=>{c.skipChildren();if(n.name==="font warm-up")Delete(n.id)});
const wf=Insert(document,{type:"frame",name:"font warm-up",x:-20000,y:-20000,layout:"vertical"});
["400","500","600","700","800"].forEach(w=>{Insert(wf,Object.assign({type:"text",content:"Warm the Jakarta glyphs 0123 “quotes” · o’clock",fill:"#fff"},jk(w,17)));Insert(wf,Object.assign({type:"text",content:"Warm Bricolage Projects 34",fill:"#fff"},br(w,22)));Insert(wf,Object.assign({type:"text",content:"Warm Inter 9:41 qwerty",fill:"#fff"},inr(w,17)))});
Print("warm");
