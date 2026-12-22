// words measured before the fonts load are measured wrong, and every line break is placed by its measure
Get((n,c)=>{c.skipChildren();if(n.name==="font warm-up")Delete(n.id)});
const wf=Insert(document,{type:"frame",name:"font warm-up",x:-20000,y:-20000,layout:"vertical"});
["400","500","600","700","800"].forEach(w=>{Insert(wf,Object.assign({type:"text",content:"Warm the Jakarta glyphs 0123 PRO Layout Darkness",fill:"#fff"},jk(w,17)));Insert(wf,Object.assign({type:"text",content:"Warm Inter 9:41 Hi, my name is Tim. Two cameras",fill:"#fff"},sf(w,17)));Insert(wf,Object.assign({type:"text",content:"Bricolage Arrange your two cameras",fill:"#fff"},br(w,18)))});
Print("warm");
