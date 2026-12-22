Get((n,c)=>{c.skipChildren();if(n.name==="font warm-up")Delete(n.id)});
const wf=Insert(document,{type:"frame",name:"font warm-up",x:-20000,y:-20000,layout:"vertical"});
["400","500","600","700","800"].forEach(w=>{Insert(wf,Object.assign({type:"text",name:"j"+w,content:"Warm the Jakarta glyphs 0123456789 / 1:10 Couldn't · …",fill:"#fff"},jk(w,13)));Insert(wf,Object.assign({type:"text",name:"b"+w,content:"Warm Bricolage Take 4 Full screen",fill:"#fff"},br(w,16)));Insert(wf,Object.assign({type:"text",name:"i"+w,content:"Warm Inter 9:41",fill:"#fff"},inr(w,17)))});
Print("warm");
