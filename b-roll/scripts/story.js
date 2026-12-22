// The story (ux.md 3): Take 4, portrait, 1:10 kept, captions on. Caption times up to 0:45.6 are the Edit page's own (07's thin bars, 01a's blocks); the last seven are stand-ins.
const CAPS=[[0.4,2.0,"Hi, I'm Sari."],[2.0,5.2,"This is the story of our coffee."],[6.0,8.4,"It started in 2019"],[8.4,10.0,"with one small cart"],[10.2,12.6,"outside a bookshop"],[12.6,15.1,"on a quiet street."],[15.6,17.3,"Every morning,"],[17.5,19.6,"First, we pick"],[19.6,23.4,"every bean by hand."],[25.0,27.6,"Then we roast them"],[27.6,30.2,"in small batches"],[30.4,33.0,"right here in the shop,"],[34.0,36.8,"a little darker"],[36.8,39.6,"than most people expect."],[40.2,43.0,"We grind it fresh"],[43.0,45.6,"for every single order"],[46.2,49.0,"and pour it slowly,"],[49.0,51.6,"one cup at a time,"],[51.6,55.0,"so every cup tastes fresh."],[55.8,58.6,"Come and say hello."],[58.6,61.4,"We open at seven,"],[62.0,65.6,"every day but Monday."],[66.4,69.6,"See you soon."]];
const LEN=70;
// B-roll 1: the coffee photo, Full, 0:12 to 0:17. B-roll 2: the latte photo, 0:20 to 0:25 (Placed in the screens that say so).
const B1={n:1,a:12,b:17,img:IMG.beans,title:"B-roll 1",detail:"0:12 to 0:17 · 5 sec · Photo"};
const B2={n:2,a:20,b:25,img:IMG.latte,title:"B-roll 2",detail:"0:20 to 0:25 · 5 sec · Photo · Placed",placed:true};
// the words ux.md section 6 owns
const W={
 layout:"Layout",full:"Full",placed:"Placed",
 fullLine:"Covers the whole frame.",
 placedLine:"Sits in part of the frame. Drag or tap the preview to move it, pinch to resize it.",
 size:"Size",fill:"Fill the empty area",
 frameLine:"To keep your video uncovered, make an empty area in Frame: pick a shape that leaves black, then move your video to one edge.",
 starts:"Starts",length:"Length",add:"Add from Photos",
 gesture:"Drag a block on the track to move it, or its ends to resize it.",
 sound:"B-roll videos play without their sound.",
 adding:p=>"Adding… "+p+"%",downloading:p=>"Downloading from iCloud… "+p+"%",
 failCloud:"This video is in iCloud and couldn't be downloaded. Check your connection and try again.",
 failVideo:"Couldn't add this video. Try another one.",
 failPhoto:"Couldn't add this photo. Try another one.",
 failSpace:"There isn't enough free space on this iPhone to add this video. Free some space, then try again.",
 tryAgain:"Try again",
 noStretch:"There's no free stretch of 1 second left. Shorten or remove a b-roll first.",
 empty:"Show a photo or video over your take for a few seconds. Your voice keeps playing."};
