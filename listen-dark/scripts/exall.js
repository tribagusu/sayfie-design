const ids=[];Get((n,c)=>{c.skipChildren();if(n.type==="frame"&&/^\d\d/.test(n.name)){ids.push(n.id);Print("MAP",n.id,"|"+n.name+"|")}});
Export(ids,"png","/private/tmp/claude-501/-Users-agent-biz-sayfie-repo-sayfie-dev-progress/954c2062-b1f2-460c-8a5e-1d1e6b1a893f/scratchpad/listendark-ui/final",{scale:2});
