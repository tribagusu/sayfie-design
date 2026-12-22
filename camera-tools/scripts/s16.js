// 16, 17 landscape; 18 iPhone SE
let s;
s=Landscape("16 Landscape, Full take, Darkness open",0,2000,{dark:0.75,card:CARDS.dark(75),states:{dark:"open",dual:"pro"}});Done(s);Probs(s);
s=Landscape("17 Landscape, Split take, saved panel",960,2000,{split:true,boxH:186,sentence:"I feel a little nervous, and that is okay.",pager:"Sentence 3 of 9",dots:dotsOf(9,2),cur:2,caption:"Resume",panel:SavedPanel(2,9,{x:380,w:280,bottom:LBOT})});Done(s);Probs(s);
s=SE("18 iPhone SE, Split take, old words panel",1920,2000);Done(s);Probs(s);
