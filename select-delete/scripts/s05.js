const a=TakesPage("05 Takes at rest, a Split take in progress and five takes",500,1000,S0,{rows:TakeRowsFor(S0,{})});Done(a);Probs(a);
const TK9=[["Take 9","1 min 2 sec · 50.6 MB · 1080p · today",{img:IMG.pw}],["Take 8","1 min 10 sec · 57.9 MB · 1080p · today",{img:IMG.t2}],["Take 7","1 min 5 sec · 53.4 MB · 1080p · today",{img:IMG.fl}],["Take 6","59 sec · 48.2 MB · 1080p · today",{img:IMG.unf}]].concat(TK);
const b=TakesPage("06 Takes scrolled, the Select row pinned (nine takes)",1000,1000,S0,{rows:TakeRowsFor(S0,{takes:TK9}),offset:236});Done(b);Probs(b);
