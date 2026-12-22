const ids=[];Get((n,c)=>{c.skipChildren();if(/^(F\d|G\d|00)/.test(n.name)){ids.push(n.id);Print("VIEW",n.id,"|"+n.name+"|")}});
Export(ids,"png",OUT+"/view",{scale:1});
