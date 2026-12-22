// the confirmations' words: ux.md section 7 (ux.md owns them)
const DLG={
 p2:{title:"Delete 2 projects?",msg:"This deletes their scripts, 15 takes (331.8 MB) and 1 Split take in progress.",btn:"Delete 2 projects"},
 t3:{title:"Delete 3 items?",msg:"This deletes 2 takes (116.1 MB) and 1 Split take in progress (5 sentences, 21.4 MB).",btn:"Delete 3 items"}};
const DLGB=[
 Object.assign({label:"Projects, two with a Split take (04)",note:"ux.md 7.2: the title counts what was picked; the message names their scripts first, then the takes with their size, then the Split takes. The decision's example drops \"their scripts\" (ux.md 0.4, open)."},DLG.p2),
 {label:"Projects, one picked",title:"Delete \u201cMy First Video\u201d?",msg:"This deletes the script and its 15 takes (331.8 MB).",btn:"Delete project",note:"One card: today's dialog for it, word for word."},
 {label:"Takes, four takes, one a favourite",title:"Delete 4 takes?",msg:"This deletes their videos (820 MB). 1 of the takes is a favorite.",btn:"Delete 4 takes",note:"Decision 7's example, and ux.md's favourites sentence when a starred take is in the pick (open)."},
 Object.assign({label:"Takes, two takes and the Split take (08)",note:"\"items\" when takes and a Split take are mixed, so the number matches \"3 selected\"."},DLG.t3),
 {label:"Takes, one take",title:"Delete Take 4?",msg:"This deletes the take's video (57.2 MB).",btn:"Delete take",note:"One card: today's dialog, word for word."}];
// the empty Projects page, now only after every project was deleted (the sample is made on first launch): ux.md's words
const EMPTY={title:"No projects yet",msg:"Tap New script to write or paste what you want to say."};
