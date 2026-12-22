Get((n,c)=>{c.skipChildren();if(n.name==="font warm-up")Delete(n.id)});
const wf=Insert(document,{type:"frame",name:"font warm-up",x:-20000,y:-20000,layout:"vertical"});
["400","500","600","700","800"].forEach(w=>{Insert(wf,Object.assign({type:"text",content:"Warm the Jakarta glyphs 0123 PRO Resize Darkness",fill:"#fff"},jk(w,17)));Insert(wf,Object.assign({type:"text",content:"Warm Inter 9:41 Hi, my name is Tim. Sentence 3 of 584",fill:"#fff"},sf(w,17)))});
Print("warm");
