const ids=[];Get((n,c)=>{c.skipChildren();if(n.type==="frame"&&/^\d\d/.test(n.name)){ids.push(n.id);Print("MAP",n.id,"|"+n.name+"|")}});
Export(ids,"png","/tmp/dualcam-work/final",{scale:2});
