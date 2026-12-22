// 04 the Pro sheets and the short pane with Get Pro above their way out (ux.md 6, 9, 10.13, 10.14); 05 the Export sheet (ux.md 7.4, 10.15, 10.16)
const P=i=>i*460;const Y=5000;let s;
s=DualProScreen("04a Dual Pro sheet with Get Pro (camera, Free)",P(0),Y);Done(s);Probs(s);
s=ShortPaneScreen("04b Captions short pane with Get Pro (Edit page, Free, captions kept from the month)",P(1),Y,{});Done(s);Probs(s);
s=CoverProScreen("04c Cover style sheet with Get Pro (Edit page, Free)",P(2),Y);Done(s);Probs(s);
s=EditPage("05a Export sheet, Welcome Month, with its month line",P(3),Y,{caption:true,tag:"outlined",applied:["Captions"]});
ExportSheet(s,{rows:[{title:"Quality",tag:"outlined",value:"1080p",detail:"Saves and shares in 1080p."},{title:"Captions",tag:"outlined",sw:"on",detail:"Spotlight, in the video"}],monthLine:"Welcome Month until 15 December. After that, this take saves in 720p, without its captions.",captionsFile:true});Done(s);Probs(s);
s=EditPage("05b Export sheet, Free, a take made in the month",P(4),Y,{tag:"filled"});
ExportSheet(s,{rows:[{title:"Quality",value:"720p",detail:"Saves a 720p copy. The take stays in full quality in Sayfie.",pro:"Pro saves in 1080p."},{title:"Captions",tag:"filled",sw:"disabled",detail:"Kept on this take. Pro puts them in the video."},{title:"B-roll",tag:"filled",detail:"Kept on this take. Pro puts it in the video."}],getPro:true});Done(s);Probs(s);
