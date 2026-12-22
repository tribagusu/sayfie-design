// 03 The Get Pro sheet, every state (ux.md 5, 10.6 to 10.12). The page behind is Settings (black), so only the sheet's top edge shows.
const P=i=>i*460;const Y=2200;let s,g;
const GP=(name,i,o)=>{s=Screen(name,P(i),Y);StatusBar(s);g=GetProSheet(s,o);Done(s);Probs(s);Print("INFO",name,"pinTop",g.pinTop,"bodyEnd",g.bodyEnd);return s};
GP("03a Get Pro, loading the price (Free)",0,{plan:"free",state:"loading"});
GP("03b Get Pro, ready (Welcome Month, with its banner)",1,{plan:"month",state:"ready"});
GP("03c Get Pro, ready (Free)",2,{plan:"free",state:"ready"});
GP("03d Get Pro, offline (no price)",3,{plan:"free",state:"offline"});
GP("03e Get Pro, purchases turned off in Screen Time",4,{plan:"free",state:"off"});
GP("03f Get Pro, purchasing (Apple's payment sheet comes over this)",5,{plan:"free",state:"purchasing"});
GP("03g Get Pro, purchased",6,{plan:"free",state:"purchased"});
GP("03h Get Pro, the purchase failed",7,{plan:"free",state:"failed"});
GP("03i Get Pro, pending (Ask to Buy or the bank)",8,{plan:"free",state:"pending"});
GP("03j Get Pro, restore found nothing",9,{plan:"free",state:"none"});
GP("03k Get Pro, restored",10,{plan:"free",state:"restored"});
GP("03m Get Pro, a code worked (Apple's code sheet opened from Redeem a code)",11,{plan:"free",state:"code"});
s=Screen("03l Get Pro at AX5, the screen: the buy button carries the price, pinned",P(12),Y,{z:"AX5"});StatusBar(s);g=GetProSheet(s,{plan:"free",state:"ready",priceUnderHeadline:true});Done(s);Probs(s);Print("INFO 03l pinTop",g.pinTop,"bodyEnd",g.bodyEnd);
s=Screen("03n Get Pro at AX5, the whole scroll",P(13),Y,{z:"AX5",h:2600});StatusBar(s);g=GetProSheet(s,{plan:"free",state:"ready",priceUnderHeadline:true,h:2600});Fold(s);Done(s);Probs(s);Print("INFO 03n pinTop",g.pinTop,"bodyEnd",g.bodyEnd);
