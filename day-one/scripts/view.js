const ids=[];Get((n,c)=>{c.skipChildren();if(/^(T\d|C\d|E\d|00)/.test(n.name)){ids.push(n.id);Print("VIEW",n.id,"|"+n.name+"|")}});
Export(ids,"png",OUT.replace(/out$/,"view"),{scale:1});
