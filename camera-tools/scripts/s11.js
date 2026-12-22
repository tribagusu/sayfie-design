// 11 to 15: Split take
const P=i=>i*460;const Y=1000;let s;
s=SplitTake("11 Split take, nothing recorded",P(0),Y,{sentence:"Hi, my name is Tim.",pager:"Sentence 1 of 9",dots:dotsOf(9,0),cur:0,caption:"Record",panel:Explainer});Done(s);Probs(s);
s=SplitTake("12 Split take, a sentence saved",P(1),Y,{sentence:"This is my first video in English.",pager:"Sentence 2 of 9",dots:dotsOf(9,1),cur:1,caption:"Resume",panel:SavedPanel(1,9)});Done(s);Probs(s);
s=SplitTake("13 Split take, Play all and Finish",P(2),Y,{sentence:"I feel a little nervous, and that is okay.",pager:"Sentence 3 of 584",dots:dotsOf(30,2),cur:2,fadeEnd:true,caption:"Resume",panel:PlayAllPanel(2)});Done(s);Probs(s);
s=SplitTake("14 Split take, a tool open (Darkness)",P(3),Y,{dark:0.7,sentence:"This is my first video in English.",pager:"Sentence 2 of 9",dots:dotsOf(9,1),cur:1,caption:"Resume",card:CARDS.dark(70),states:{dark:"open"}});Done(s);Probs(s);
s=SplitTake("15 Split take, a clip recording",P(4),Y,{rec:true,sentence:"This is my first video in English.",caption:"Pause",clock:"0:04"});Done(s);Probs(s);
