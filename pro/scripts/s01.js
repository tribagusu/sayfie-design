// 01 Projects with the gear; 02 Settings (ux.md 4, 10.1 to 10.5)
const P=i=>i*460;let s,r;
s=ProjectsPage("01 Projects, the gear in the bar",P(0),0,{});Done(s);Probs(s);
r=SettingsPage("02a Settings, Welcome Month",P(1),0,{plan:"month"});Done(r.s);Probs(r.s);
r=SettingsPage("02b Settings, Free",P(2),0,{plan:"free"});Done(r.s);Probs(r.s);
r=SettingsPage("02c Settings, Pro",P(3),0,{plan:"pro"});Done(r.s);Probs(r.s);
r=SettingsPage("02d Settings, Welcome Month, a purchase waiting for approval",P(4),0,{plan:"month",pending:true});Done(r.s);Probs(r.s);
r=SettingsPage("02e Settings, Unknown (the Keychain could not be read)",P(5),0,{plan:"unknown"});Done(r.s);Probs(r.s);
r=SettingsPage("02f Settings, Free, restoring",P(6),0,{plan:"free",restoring:true});Done(r.s);Probs(r.s);
r=SettingsPage("02g Settings, Free, restore found nothing",P(7),0,{plan:"free",result:{glyph:"info",sym:"info.circle",title:"No Pro on this Apple ID",message:"If you bought it with another Apple ID, sign in with that one in the App Store, then try again."}});Done(r.s);Probs(r.s);
r=SettingsPage("02h Settings, restore found Pro",P(8),0,{plan:"pro",result:{glyph:"circle-check",glyphCol:V.mint,sym:"checkmark.circle (mint)",title:"Pro is back",message:"Found on this Apple ID. You weren't charged again."}});Done(r.s);Probs(r.s);
r=SettingsPage("02i Settings, Welcome Month, at AX5 (the whole page; the screen ends at the cyan line)",P(9),0,{plan:"month",z:"AX5",auto:true});Done(r.s);Probs(r.s);
r=SettingsPage("02j Settings once 12b lands (LATER: layout only, not in 12a)",P(10),0,{plan:"pro",later:true});Ann(r.s,214,100,"LATER, slice 12b: layout only");Done(r.s);Probs(r.s);
