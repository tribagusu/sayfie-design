const ids=[];Get((n,c)=>{c.skipChildren();if(/^\d\d/.test(n.name)){ids.push(n.id);Print("MAP",n.id,"|"+n.name+"|")}});
Export(ids,"png",OUT+"/final",{scale:2});
