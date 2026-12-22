// The story (ux.md 1): Take 4, portrait, 1:10 kept, captions on (Banner), B-roll 1 the coffee photo, Full, 0:12 to 0:17, Pro.
// Caption lines are the Edit page's (design/b-roll/scripts/story.js) with ux.md's three words put in: 0:12.6 "and this is our shop." (F1), 0:22.6 "I worked there with my sister." (F2 to F4), and the last line running to the kept end (F5).
const CAPS=[[0.4,2.0,"Hi, I'm Sari."],[2.0,5.2,"This is the story of our coffee."],[6.0,8.4,"It started in 2019"],[8.4,10.0,"with one small cart"],[10.2,12.6,"outside a bookshop"],[12.6,15.1,"and this is our shop."],[15.6,17.3,"Every morning,"],[17.5,19.6,"First, we pick"],[19.6,22.4,"every bean by hand."],[22.6,25.0,"I worked there with my sister."],[25.0,27.6,"Then we roast them"],[27.6,30.2,"in small batches"],[30.4,33.0,"right here in the shop,"],[34.0,36.8,"a little darker"],[36.8,39.6,"than most people expect."],[40.2,43.0,"We grind it fresh"],[43.0,45.6,"for every single order"],[46.2,49.0,"and pour it slowly,"],[49.0,51.6,"one cup at a time,"],[51.6,55.0,"so every cup tastes fresh."],[55.8,58.6,"Come and say hello."],[58.6,61.4,"We open at seven,"],[62.0,65.6,"every day but Monday."],[66.4,70.0,"See you soon."]];
const LEN=70;
const B1={n:1,a:12,b:17,img:IMG.beans};
const W={close:"Close",play:"Play",pause:"Pause",again:"Play again",err:"Couldn't play this take.\nIts video file can't be read.",total:"1:10"};
// the captions on screen (rows as CaptionMetrics breaks them on that frame: 22 characters a row on a 9:16 frame, 31 on a 16:9 one)
const C_SHOP={rows:["and this is our shop."],hi:3,p:0.93};
const C_SISTER_916={rows:["I worked there with my","sister."],hi:3,p:0.93};
const C_SISTER_169={rows:["I worked there with my sister."],hi:3,p:0.93};
const C_SOON={rows:["See you soon."],hi:2,p:0.93};
const C_BOOK={rows:["outside a bookshop"],hi:1,p:0.93};
