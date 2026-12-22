// 01 to 04: the camera upright with Dual on (ux.md 7.1 to 7.4)
const P=i=>i*460;let s;
const NOTE="Two cameras use about twice the space: about 40 min left.";
s=DualCam("01a Camera, Dual on, ready (XR, lens on the right)",P(0),0,{notice:NOTE});Done(s);Probs(s);
s=DualCam("01b Camera, Dual on, ready (iPhone 13, lens on the left)",P(1),0,{phone:"i13",lensLeft:true,notice:NOTE});Done(s);Probs(s);
s=DualCam("02 Camera, switching to two cameras",P(2),0,{stage:"switching"});Done(s);Probs(s);
s=DualCam("03 Camera, Dual on, recording",P(3),0,{stage:"recording",clock:"0:12"});Done(s);Probs(s);
s=DualCam("04 Camera, Dual on, warm and low on space",P(4),0,{notice:["About 6 min of space left with two cameras, or 12 min with one.","The phone is getting warm. Two cameras make it warmer, so a long take may stop by itself."]});Done(s);Probs(s);
