const ids=[];Get((n,c)=>{c.skipChildren();if(/^(F\d|00)/.test(n.name)){ids.push(n.id);Print("MAP",n.id,"|"+n.name+"|")}});
Export(ids,"png",OUT+"/final",{scale:2});
