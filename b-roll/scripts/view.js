const ids=[];Get((n,c)=>{c.skipChildren();if(/^\d\d/.test(n.name)){ids.push(n.id);Print("VIEW",n.id,"|"+n.name+"|")}});
Export(ids,"png",OUT+"/view",{scale:2});
