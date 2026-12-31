// The places at the end of the road, and how the coop changes as the story goes on. Only the main screen uses this.
"use strict";
// Every place stands on y=0 and is about 250 wide. SPOTS.ID belongs to the mission with that id
const words=(c,s,x,y,size,col=INK)=>{c.fillStyle=col;c.font=`800 ${size}px Grandstander,sans-serif`;c.textAlign='center';c.fillText(s,x,y)};
const boards=(c,x,y,w,h,col,line,n=8)=>{rr(c,x,y,w,h,2,col,INK,4.5);for(let i=1;i<n;i++)curve(c,`M${x+3} ${y+i*h/n}H${x+w-3}`,null,line,2)};
const bush=(c,x,y,s,col='#6f9a45')=>{for(const[a,b,r]of[[-16,0,13],[14,1,12],[0,-8,16]])el(c,x+a*s,y+b*s,r*s,r*.85*s,col,INK,3);el(c,x,y+4*s,20*s,8*s,col,null)};
// Two eyes in the dark. They blink now and then
const darkEyes=(c,x,y,t,s=1,col='#ffe79a')=>{if((t+x+999)%3.7>.16)for(const k of[-1,1])el(c,x+k*6*s,y,3*s,3.6*s,col,null)};
const picket=(c,x0,x1,h=44,col='#fffdf6')=>{for(const y of[-h*.72,-h*.3])rr(c,x0,y,x1-x0,7,1,col,INK,3);for(let x=x0+4;x<x1-6;x+=19)poly(c,[[x,2],[x,-h+8],[x+6,-h],[x+12,-h+8],[x+12,2]],col,INK,3)};
const SPOTS={
coop:(c,t)=>{c.save();c.scale(.88,.88);drawCoop(c,0,-30,{t,eyes:1});c.restore()},
crawl:(c,t)=>millieHouse(c,t),
shop(c,t){rr(c,-104,-128,208,128,3,'#b98459',INK,5);for(let x=-78;x<104;x+=26)curve(c,`M${x}-126V-2`,null,'#96653f',3);poly(c,[[-126,-122],[0,-204],[126,-122]],'#7a4a3a',INK,5);rr(c,-40,-86,80,86,3,'#7c5236',INK,4);curve(c,'M0-86V0M-38-80L-2-6M38-80L2-6',null,INK,3);c.save();c.translate(0,-150);c.rotate(still.matches?0:t*.5);const q=[];for(let i=0;i<28;i++){const a=i*TAU/28;q.push([Math.cos(a)*(i%2?20:26),Math.sin(a)*(i%2?20:26)])}poly(c,q,'#dfe7ee',INK,3);el(c,0,0,5,5,'#7d8a97',INK,2);c.restore();rr(c,54,-96,32,30,3,'#ffdf94',INK,3.5);if((t*.8%1)<2)smoke(c,-70,-178,t)},
royal:(c,t)=>rabbitPen(c,t),
// A trailer on blocks. Ted took the wheels when he left, and the flamingo has seen things
ted(c,t){for(const x of[-84,62])rr(c,x,-20,26,20,1,'#a9a5a0',INK,3.5);curve(c,'M-122-22V-96Q-122-122-96-122H92Q118-122 118-96V-22Z','#e9e2d0',INK,5);curve(c,'M-120-64H116V-46H-120Z','#5fa39b',null);curve(c,'M-122-22V-96Q-122-122-96-122H92Q118-122 118-96V-22Z',null,INK,5);for(const[x,y,r]of[[-104,-30,9],[96,-100,8],[30,-28,7]])el(c,x,y,r,r*.6,'#b8703f88',null);
  rr(c,-104,-104,48,34,4,'#2b1a24',INK,4);darkEyes(c,-80,-86,t,1.1,'#bfe0ff');curve(c,'M-104-104L-86-104L-104-84Z','#d9415d',INK,2.5);rr(c,64,-104,38,30,4,'#ffdf94',INK,4);curve(c,'M64-100L102-78M64-78L102-100',null,'#a9713f',5);
  c.save();c.translate(-20,-18);c.rotate(.05);rr(c,-18,-86,40,86,4,'#b97a4a',INK,4);el(c,14,-42,3,3,'#ffc933',INK,2);rr(c,-8,-74,20,18,3,'#8fc6d8',INK,3);c.restore();for(const[x,y]of[[-46,-12],[-54,-2]])rr(c,x,y,60,10,1,'#8b5f3c',INK,3);
  // On the roof: a tire, and an aerial with a tin can
  el(c,60,-128,26,11,'#3a3540',INK,4);el(c,60,-130,12,4.5,'#8b98a6',INK,2.5);curve(c,`M-60-122L${-66+wave(t,1.3,3)} -176M-60-122L-40-168`,null,INK,3.5);rr(c,-74+wave(t,1.3,3),-186,16,17,2,'#c3ccd6',INK,3);
  curve(c,'M94-2V-22M102-2V-22',null,INK,2.5);curve(c,'M82-26Q88-44 108-34Q118-28 104-22Q90-18 82-26Z','#ff9fb8',INK,3);curve(c,'M106-32Q124-44 112-58Q108-66 102-58',null,INK,8);curve(c,'M106-32Q124-44 112-58Q108-66 102-58',null,'#ff9fb8',4);
  el(c,-112,-6,15,15,'#b9c4ce',INK,3.5);el(c,-112,-6,6,6,'#dfe7ee',INK,2.4);bush(c,34,-4,.7,'#8f9a45')},
// Somebody is in the seeds again
feeders(c,t){picket(c,-124,124,46);curve(c,'M-78 0C-72-60-78-110-86-150',null,INK,22);curve(c,'M-78 0C-72-60-78-110-86-150',null,'#8b5a37',15);curve(c,'M-80-118Q-30-146 6-140',null,INK,13);curve(c,'M-80-118Q-30-146 6-140',null,'#8b5a37',7);for(const[x,y,r]of[[-116,-146,28],[-52,-164,30],[-88,-184,32],[-86,-146,30]])el(c,x,y,r,r*.85,'#5f9e45',INK,4);el(c,-86,-156,40,26,'#5f9e45',null);
  c.save();c.translate(2,-140);c.rotate(wave(t,1.5,.05));curve(c,'M0 0V22',null,INK,3);rr(c,-19,42,38,46,3,'#f1d264',INK,3.5);curve(c,'M-19 58H19',null,'#c99a3c',2);poly(c,[[-32,44],[0,18],[32,44]],'#d9415d',INK,4);rr(c,-30,86,60,8,3,'#b97a4a',INK,3.5);curve(c,`M14 84C40 86 48 62 ${36+wave(t,2.4,4)} 50C30 40 50 34 54 48C62 72 46 100 16 92Z`,'#cf6237',INK,3.2);c.restore();
  rr(c,84,-108,9,110,2,'#a9b6c2',INK,3.5);poly(c,[[60,-116],[88,-146],[118,-116]],'#4f8fb8',INK,4);rr(c,66,-116,45,28,2,'#fff1d6',INK,3.5);el(c,88,-102,7,7,'#2b1a24',INK,2.5);
  // A small, cross bird is waiting for its turn
  c.save();c.translate(70,-52+wave(t,3,1));el(c,0,0,13,11,'#6fb0e0',INK,3);el(c,-10,-10,8,8,'#6fb0e0',INK,3);poly(c,[[-17,-11],[-25,-8],[-17,-6]],'#ffb23c',INK,2);el(c,-12,-11,1.8,2.2,INK,null);curve(c,'M-17-17l8 3',null,INK,2.4);poly(c,[[10,-4],[26,-8],[24,3]],'#4f8fb8',INK,2.5);c.restore();
  for(let i=0;i<4;i++){const k=still.matches?i/4:(t*.5+i/4)%1;el(c,-10+i*9,-48+k*46,2.6,1.8,'#f1d264',INK,1.4)}},
sheshed(c,t){rr(c,-92,-112,184,112,3,'#b9a0dc',INK,5);for(let x=-69;x<92;x+=23)curve(c,`M${x}-110V-3`,null,'#9c82c4',2.5);poly(c,[[-116,-104],[0,-192],[116,-104]],'#fffdf6',INK,5);poly(c,[[-92,-108],[0,-178],[92,-108]],'#b9a0dc',INK,3);
  el(c,0,-136,19,19,'#2b1a3a',INK,4);if((t+1)%4>.16)for(const k of[-1,1]){el(c,k*7,-136,6,7,'#ffb400',INK,2);el(c,k*7,-136,2.6,3.6,INK,null)}
  curve(c,'M-24 0V-66A24 24 0 0 1 24-66V0Z','#ff9fb8',INK,4.5);curve(c,'M0-90V0',null,INK,3);for(const k of[-1,1])el(c,k*5,-40,2.6,2.6,'#ffc933',INK,1.6);heart(c,0,-66,.6);
  for(const k of[-1,1]){rr(c,k*60-17,-86,34,34,3,'#ffe9b0',INK,4);curve(c,`M${k*60}-86V-52M${k*60-17}-69H${k*60+17}`,null,'#fffdf6',3);rr(c,k*60-22,-48,44,12,3,'#8b5a37',INK,3);for(let i=0;i<4;i++)flower(c,k*60-15+i*10,-50,['#ff7aa2','#fff','#ffc933','#b48cf0'][i],1.1)}
  curve(c,'M-112-100Q-56-74 0-100T112-100',null,INK,2.5);for(let i=0;i<9;i++){const x=-98+i*24.5,y=-88+Math.abs(i%4-2)*-4;poly(c,[[x-7,y-4],[x+7,y-4],[x,y+10]],['#ffc933','#7ed8c3','#ff9fb8'][i%3],INK,2)}
  // A watering can, and a rake that somebody will step on
  rr(c,96,-24,24,24,3,'#7ed8c3',INK,3.5);curve(c,'M120-14L134-28M100-24Q108-42 118-24',null,INK,4);curve(c,'M-104 0L-116-92',null,INK,7);curve(c,'M-104 0L-116-92',null,'#c98d4c',3);curve(c,'M-128-90l22-4M-126-90v-10M-118-92v-10M-109-93v-10',null,INK,3)},
// Grandma's kitchen window. The pie is cooling, and a paw has found it
pantry(c,t){boards(c,-114,-142,228,142,'#ffe6a6','#e6c57c',10);poly(c,[[-132,-134],[-104,-188],[104,-188],[132,-134]],'#c25b3f',INK,5);curve(c,'M-122-150H122M-114-168H114',null,'#a3462e',3);rr(c,56,-212,28,44,2,'#a9694a',INK,4);smoke(c,70,-214,t);
  rr(c,-62,-120,124,80,4,'#fffdf6',INK,4.5);rr(c,-54,-112,108,66,2,'#6b4326',INK,3);for(const[x,k]of[[-40,'#d9415d'],[-20,'#7dc46a'],[20,'#8d6bd1'],[40,'#ffc933']]){rr(c,x-7,-104,14,19,3,k,INK,2.4);rr(c,x-8,-107,16,5,2,'#fff8ea',INK,2)}curve(c,'M-54-84H54',null,'#3f2618',4);
  for(const k of[-1,1])curve(c,`M${k*54}-112H${k*4}Q${k*20}-84 ${k*54}-66Z`,'#ff9fb8',INK,3);rr(c,-74,-42,148,12,3,'#fffdf6',INK,4);
  curve(c,'M-28-44L-34-58H34L28-44Z','#c3ccd6',INK,3.5);curve(c,'M-38-58Q-32-80 0-80T38-58Z','#e9a94e',INK,4);curve(c,'M-14-66l5-8M0-66v-9M14-66l-5-8',null,'#a5622c',3);if(!still.matches)for(const k of[-1,1])curve(c,`M${k*9}-88q${wave(t+k,2.4,7)}-9 0-17t0-15`,null,'#ffffffb0',4);
  // The paw comes up from under the sill and goes away again
  const up=Math.max(0,wave(t,.8,1.6)-.4);c.save();c.beginPath();c.rect(30,-120,60,78);c.clip();rope(c,`M58-30Q58 ${-50-up*18} ${48-up*6} ${-46-up*16}`,'#c9a386',7);el(c,48-up*6,-47-up*16,6,5,'#eab3a8',INK,2.6);c.restore();
  rr(c,-106,-58,24,58,2,'#7ba05b',INK,4);el(c,-88,-30,2,2,'#ffc933',null);for(const x of[-42,-8,30,66,98])bush(c,x,-4,.62);for(const x of[-26,14,82])flower(c,x,-8,'#fff',1.6)},
// The cellar doors beside the house. One is open, and it smells of lettuce
basement(c,t){boards(c,-118,-150,236,92,'#dbe6ea','#b9c9d0',7);rr(c,-122,-62,244,62,3,'#a9a5a0',INK,4.5);for(const[x,y,w]of[[-112,-54,40],[-66,-54,30],[60,-54,34],[-114,-28,26],[-84,-28,40],[70,-28,40]])rr(c,x,y,w,20,5,'#c6c1b9',INK,2.6);rr(c,-92,-134,44,42,3,'#ffdf94',INK,4);curve(c,'M-70-134V-92M-92-113H-48',null,'#fffdf6',3);rr(c,46,-134,44,42,3,'#ffdf94',INK,4);curve(c,'M68-134V-92M46-113H90',null,'#fffdf6',3);
  poly(c,[[-46,0],[-32,-66],[52,-66],[66,0]],'#7c5236',INK,5);poly(c,[[-36,-5],[-25,-60],[45,-60],[56,-5]],'#170f1c',INK,3);for(let i=0;i<3;i++)poly(c,[[-32+i*5,-9-i*14],[52-i*5,-9-i*14],[49-i*5,-17-i*14],[-29+i*5,-17-i*14]],['#8d857e','#6b645f','#4b4549'][i],INK,2);
  poly(c,[[-46,0],[-32,-66],[-76,-92],[-94,-26]],'#4f8f8d',INK,4.5);poly(c,[[66,0],[52,-66],[96,-92],[114,-26]],'#4f8f8d',INK,4.5);curve(c,'M-54-14L-46-66M74-14L66-66',null,'#79b3ae',4);for(const k of[-1,1])el(c,10+k*68,-44,4,4,'#ffc933',INK,2);
  // Very calm eyes, half closed, and an orange
  if(t%5>.2)for(const k of[-1,1]){el(c,10+k*9,-50,5,3.4,'#ffe79a',null);curve(c,`M${10+k*9-6}-53h12`,null,'#170f1c',4)}el(c,10,-60+wave(t,1.8,1),6,5.6,'#ffa32e',INK,2.4);
  curve(c,'M20 6l14-6m-4 0l8 5',null,INK,2);curve(c,'M-6 6Q4-10 14 4Q6 10-6 6Z','#9fd46a',INK,2.6)},
park(c,t){for(const[x,y,r]of[[-104,-132,30],[-70,-152,32],[96,-138,32],[66,-154,28]])el(c,x,y,r,r*.86,'#5f9e45',INK,4);for(const x of[-88,82])rr(c,x-7,-120,14,118,3,'#8b5a37',INK,4);
  rr(c,-88,-92,20,92,3,'#b9b3aa',INK,4.5);rr(c,-20,-92,20,92,3,'#b9b3aa',INK,4.5);for(const x of[-78,-10])el(c,x,-98,11,10,'#d5cfc6',INK,4);curve(c,'M-76-92Q-44-140-12-92',null,INK,11);curve(c,'M-76-92Q-44-140-12-92',null,'#4d6350',5);rr(c,-76,-140,64,24,5,'#fff8ea',INK,3.5);words(c,'PARK',-44,-121,17,'#4d6350');curve(c,'M-66 0L-52-76H-36L-22 0Z','#e8cf9c',null);
  // The Garden. Somebody inside is playing a video game
  c.save();c.translate(64,0);c.scale(.6,.6);const g=['#8fe0ff','#ffc0e6','#c9ffb0'][Math.floor(t*2.2)%3];poly(c,[[-88,-104],[88,-104],[96,-128],[-96,-128]],'#1d1420',INK,4);el(c,0,-114,70,16,g+'99',null);c.save();c.translate(0,-12);c.beginPath();c.rect(-130,-140,260,160);c.clip();rr(c,-104,-92,208,96,8,'#4f8f6d',INK,6);for(const x of[-66,-22,22,66])curve(c,`M${x}-80V-10`,null,'#3c7256',7);c.restore();
  poly(c,[[-112,-126],[112,-126],[102,-158+wave(t,3,2)],[-102,-150]],'#5fa680',INK,6);if((t+2)%3>.15)for(const k of[-1,1]){el(c,k*14,-114,9,7,'#2b2530',null);el(c,k*14,-114,4,4.6,'#fff',null)}for(const x of[-78,78])el(c,x,0,12,12,'#4a4450',INK,4);words(c,'THE GARDEN',0,-46,24,'#fff8ea');c.restore();
  curve(c,'M10 0Q14-14 26-8Q30 2 10 0Z','#ffe07a',INK,2.6);bush(c,-106,-4,.8)},
// The goose has the bridge. The goose always has the bridge
pond(c,t){curve(c,'M-128-18C-120-56 116-60 128-20C132 10-130 14-128-18Z','#cbb26e',INK,4.5);curve(c,'M-116-19C-106-48 104-50 116-20C118 2-116 4-116-19Z','#5cb8cf',INK,3);for(const[x,y]of[[-86,-20],[-30,-10],[64,-14],[14,-30]])curve(c,`M${x} ${y+wave(t+x,1.5,1.4)}q8-5 16 0`,null,'#c4ecf2',2.8);
  curve(c,'M-104-20Q0-128 104-20',null,INK,24);curve(c,'M-104-20Q0-128 104-20',null,'#d0644f',17);for(let i=1;i<10;i++){const k=i/10,x=-104+208*k,y=-20-216*k*(1-k);curve(c,`M${x} ${y-7}V${y+8}`,null,'#9c4334',2.6)}
  for(const k of[.1,.3,.7,.9]){const x=-104+208*k,y=-20-216*k*(1-k);rr(c,x-4,y-42,8,40,2,'#e8836d',INK,3)}curve(c,'M-84-76Q0-156 84-76',null,INK,9);curve(c,'M-84-76Q0-156 84-76',null,'#e8836d',4);
  c.save();c.translate(-6,-84);c.scale(-.5,.5);goose(c,t%6<1?'wind':'idle',t);c.restore();
  for(const[x,h]of[[-118,58],[-108,74],[-98,52],[112,66],[121,50]]){curve(c,`M${x} 2Q${x+wave(t+x,1.3,3)} ${-h/2} ${x+wave(t+x,1.3,4)} ${-h}`,null,'#4f8f3a',4);el(c,x+wave(t+x,1.3,4),-h,4.5,11,'#8b5a37',INK,2.4)}
  el(c,46,-10,15,5,'#7fbf5a',INK,2.6);flower(c,46,-8,'#ff9fb8',1.3);rr(c,-84,-28,4,30,1,'#8b5a37',INK,2.4);rr(c,-104,-48,46,24,3,'#fff8ea',INK,3);words(c,'NO',-81,-38,10,'#e0435e');words(c,'SWIMMING',-81,-28,8)},
// Poppy's garden gate. The plants look back, and the bonnet was not their idea
garden(c,t){poppyHouse(c,34,-24,1.32,t,true);picket(c,-126,-46,56);picket(c,34,126,56);for(const x of[-52,30])rr(c,x-1,-118,13,120,2,'#fffdf6',INK,3.5);curve(c,'M-46-112Q-6-176 36-112',null,INK,18);curve(c,'M-46-112Q-6-176 36-112',null,'#fffdf6',11);
  curve(c,'M-46-20Q-56-80-42-116Q-4-172 34-116Q44-70 36-24',null,'#4f8f3a',4);for(const[x,y]of[[-47,-46],[-46,-88],[-34,-126],[-6,-143],[22,-130],[36,-92],[38,-52]]){el(c,x,y,8,7,'#e23f3f',INK,2.4);el(c,x,y,2.6,2.6,INK,null)}
  rr(c,-39,-66,68,66,3,'#8fcfb5',INK,4);curve(c,'M-28-64V-2M-17-64V-2M-5-64V-2M7-64V-2M18-64V-2',null,'#6aa98f',3);el(c,20,-34,3.4,3.4,'#ffc933',INK,2);
  c.save();c.translate(-88,-34);c.scale(.52,.52);flytrap(c,t%4<.7?'wind':'idle',t);c.restore();picket(c,-126,-52,40);bush(c,86,-14,1.35,'#4b7a3c');darkEyes(c,86,-20,t,1.3,'#ffd83d')},
finale:(c,t)=>{c.save();c.translate(12,0);c.scale(1.45,1.45);catCarrier(c,t,0);c.restore()}};
// The house across the street, from close by or far away. who = the eyes, or the bonnet, in the upstairs window
function poppyHouse(c,x,y,s,t,near,who){c.save();c.translate(x,y);c.scale(s,s);rr(c,-36,-96,72,96,2,'#f3a9b4',INK,4/s+1);for(let i=1;i<8;i++)curve(c,`M-33 ${-96+i*12}H33`,null,'#dd8b99',1.6);poly(c,[[-48,-92],[0,-134],[48,-92]],'#7b5a8c',INK,4/s+1);
  rr(c,-15,-86,30,26,2,who||near?'#1d1426':'#ffdf94',INK,3);if(who==='eyes'&&t%5.3>.16&&!(t%11>9&&t*3%1<.4))for(const k of[-1,1])poly(c,[[k*2.5,-71],[k*11,-77],[k*9,-68]],'#ffd83d',null);
  if(who==='bonnet'){for(const k of[-1,1])el(c,k*5,-69,2.6,3,'#ffd83d',null);at0(c,0,-75,0,.52,c=>bonnet(c,true))}
  rr(c,-28,-34,16,34,2,'#7b5a8c',INK,3);rr(c,2,-36,24,20,2,'#ffdf94',INK,3);curve(c,'M14-36V-16',null,INK,2);c.restore()}
// Millie's cat carrier. Its opening faces left. shut = how far the door is closed, from 0 to 1
function catCarrier(c,t,shut=0,inside=false){curve(c,'M-14-96Q-12-116 10-116H26Q46-116 48-96',null,INK,13);curve(c,'M-14-96Q-12-116 10-116H26Q46-116 48-96',null,'#e0435e',7);const S='M-66-84Q-64-98-46-98H64Q84-98 84-78V-16Q84 0 66 0H-52Q-68 0-68-16Z';curve(c,S,'#a9d6ea',INK,5);curve(c,'M-66-46H82V-16Q82-2 66-2H-52Q-66-2-66-16Z','#5f8fb8',null);curve(c,'M-68-46H84',null,INK,4);for(let x=6;x<72;x+=14)for(const y of[-82,-68])rr(c,x,y,7,9,3,'#2b1d33',null);curve(c,S,null,INK,5);
  rr(c,-78,-90,44,84,15,'#1a1120',INK,5);if(inside)darkEyes(c,-56,-46,t,1.3,'#b5e0a4');
  // The coupon that Millie clipped to it
  c.save();c.translate(36,-28);c.rotate(.07);rr(c,-31,-14,62,30,2,'#fff8ea',INK,2.6);words(c,'GROOMER',0,-3,11.5,'#e0435e');words(c,'good for 1 cat',0,9,8);c.restore();
  c.save();c.translate(-78,0);c.scale(shut*1.45-.45,1);rr(c,0,-90,44,84,15,null,INK,7);rr(c,0,-90,44,84,15,null,'#dfe7ee',3);for(const x of[11,22,33])curve(c,`M${x}-88V-8`,null,INK,3);for(const y of[-70,-48,-26])curve(c,`M2 ${y}H42`,null,INK,3);c.restore()}

// ---------- How the coop changes. n = how many missions are finished, from 0 to 13 ----------
// The time of year: spring, summer, autumn, then late evenings, and the night of the party. drift = what blows past
const SEASONS=[[2,{sky:['#7cc4e8','#e6f6ee'],hill:'#7fae48',grass:'#93c353',tree:'#8fc45a',drift:'#ffc1d6'}],[6,{sky:['#58b1e6','#fdf3cf'],hill:'#74a83f',grass:'#8ccb49',tree:'#5f9e45',drift:null}],[9,{sky:['#8cc0da','#ffe2b4'],hill:'#a9a148',grass:'#c0bb57',tree:'#e8983c',drift:'#e8983c'}],[12,{sky:['#6a5c98','#ffb887'],hill:'#7f7f48',grass:'#9a9a50',tree:'#c8553a',drift:'#c8553a',dusk:1}],[99,{sky:['#1d2150','#7a5296'],hill:'#3b6a55',grass:'#4d8a5e',tree:'#47785a',drift:null,night:1}]];
const seasonOf=n=>SEASONS.find(([k])=>n<=k)[1];
// Millie is still waiting for her art studio
const STUDIO=['opening soon!','opening soon!','opening very soon!','opening any day now!','opening any day now!','any minute now!','just add paint!','opening this year!','opening this year?','is that hammering?','so close! I can feel it!','opening TOMORROW!','opening TOMORROW!!!'];
const skyOf=(c,S)=>{const g=c.createLinearGradient(0,0,0,400);g.addColorStop(0,S.sky[0]);g.addColorStop(1,S.sky[1]);c.fillStyle=g;flood(c);
  if(S.night||S.dusk){for(let i=0;i<(S.night?60:18);i++){const x=i*197%1600-FAR,y=i*83%230;c.globalAlpha=S.night?.9:.5;el(c,x,y,1.4+i%3*.5,1.4+i%3*.5,'#fff7d6',null)}c.globalAlpha=1}};
// Petals or leaves on the wind
const drifting=(c,t,S)=>{if(S.drift)for(let i=0;i<14;i++){const k=still.matches?i/14:(t*.045+i*.137)%1,x=(i*173+t*(still.matches?0:22))%1600-FAR;el(c,x+Math.sin(k*9+i)*22,150+k*380,5,3,S.drift,INK,1.4,k*9+i)}};
// Small houses that the rodents made from what people throw away. They stand on the hill behind the fence
const HUTS=[c=>{rr(c,-19,-42,38,42,3,'#d9415d',INK,3);rr(c,-19,-32,38,12,0,'#fff8ea',INK,2);el(c,0,-42,19,5,'#c3ccd6',INK,3)},c=>{curve(c,'M-24-30Q-26 0-12 0H12Q26 0 24-30Q14-40 0-40T-24-30Z','#7fb2e5',INK,3);curve(c,'M22-26Q38-26 36-12Q32-4 22-8M-22-20L-38-32',null,INK,4);curve(c,'M-16-37Q0-54 16-37Z','#5f8fc7',INK,3);el(c,0,-49,3,3,'#ffc933',INK,2)},c=>{curve(c,'M-18 0V-46H8V-20Q28-18 28 0Z','#b97a4a',INK,3);rr(c,-21,-51,32,8,3,'#8b5a37',INK,3);curve(c,'M8-30l-9 3M8-23l-9 3',null,'#fff8ea',2.4)},c=>{rr(c,-17,-40,34,40,2,'#fff8ea',INK,3);poly(c,[[-17,-40],[0,-58],[17,-40]],'#8cc7ea',INK,3);rr(c,-7,-62,14,7,2,'#d9415d',INK,2.4)},c=>{curve(c,'M-11 0L-9-26H9L11 0Z','#fff1d6',INK,3);curve(c,'M-30-22Q0-60 30-22Q0-12-30-22Z','#d9415d',INK,3);for(const[x,y]of[[-12,-30],[4,-38],[15,-27]])el(c,x,y,3.4,2.8,'#fff',null)}];
const hut=(c,i,x,y,s,lit)=>at0(c,x,y,0,s,c=>{HUTS[i](c);curve(c,'M-6 0V-10Q0-18 6-10V0Z','#4a2c26',INK,2);if(lit)el(c,i===2?-6:0,-24,9,9,'#ffdf9466',null);el(c,i===2?-6:0,-24,4.6,4.6,lit?'#ffe07a':'#6b7f92',INK,2)});
const HUT_AT=[[372,382,1.05],[566,378,1.05],[414,376,.85],[516,372,.8]];
// Millie's house at the left edge, with Ivy at the window. She has read all of these, and one is turned around so that nobody can see the title
// Now and then something flashes in her window, and then the eyes across the street blink. Nobody has noticed
function ivyWindow(c,t,n){boards(c,-340,176,446,204,'#f6f3ec','#d9d4c8',17);rr(c,-346,150,466,30,3,'#4d6350',INK,5);rr(c,8,206,86,88,3,'#fffdf6',INK,4.5);rr(c,15,213,72,74,2,n>6?'#8a6a4a':'#a8c4c9',INK,3);if(n>6)el(c,50,244,34,32,'#ffdf9455',null);
  c.save();c.beginPath();c.rect(15,213,72,74);c.clip();if(n<12)at0(c,38,288,0,.33,c=>CAST.ivy.draw(c,t));
  for(const[i,k]of['#c8453b','#3f7fb0','','#7a9a4a'].entries()){rr(c,58+i*7,262,7,26,1,k||'#fbf3dd',INK,1.8);if(!k)curve(c,`M${60+i*7} 264V286M${62.5+i*7} 264V286`,null,'#cdbf9c',1)}if(n>4&&n<12&&t%11>7.8&&t%11<8.7&&t*3%1<.5)star(c,56,232,13,'#fffbe0',null);c.restore();rr(c,2,288,98,9,2,'#fffdf6',INK,3.5)}
function oak(c,t,S){curve(c,'M436 392C442 350 438 320 430 286H456C450 320 452 350 462 392Z','#8b5a37',INK,4);for(const[x,y,r]of[[404,262,30],[482,254,32],[442,226,38]])el(c,x,y,r,r*.82,S.tree,INK,4);el(c,444,252,44,28,S.tree,null)}
// Who has joined, and where they spend the day: many of them on a roof, in the tree or in the pond, so that the grass stays open. [mission, x, y, drawing]
const FRIENDS=[
['feeders',442,312,(c,t)=>at0(c,0,0,0,.38,c=>feeder(c,'idle',t))],
['coop',908,424,(c,t)=>at0(c,0,0,0,.46,c=>CAST.bessie.draw(c,t,true))],
['shop',604,284,(c,t)=>at0(c,0,0,0,.46,c=>carpenter(c,t%6<.5?'wind':t%6<.8?'hit':'idle',t))],
['pond',44,150,(c,t)=>at0(c,0,0,0,.36,c=>goose(c,t%9<1.2?'wind':'idle',t))],
['sheshed',752,216,(c,t)=>at0(c,0,0,0,.4,c=>{owl(c,'idle',t);mailBag(c)})],
['crawl',536,428,(c,t)=>at0(c,0,0,0,.6,c=>mayor(c,'idle',t))],
['pantry',602,432,(c,t)=>at0(c,0,0,0,.44,c=>mouseChef(c,'idle',t))],
['royal',850,474,(c,t)=>at0(c,0,0,0,.52,c=>CAST.royal.draw(c,t))],
['basement',66,484,(c,t)=>{curve(c,'M-92-4C-84-26 76-28 84-4C86 18-94 18-92-4Z','#5cb8cf',INK,3.5);at0(c,0,0,0,.5,c=>capybara(c,'idle',t));curve(c,'M-66-8C-40 4 40 4 64-8V8C30 18-40 18-66 8Z','#5cb8cf',null);curve(c,`M-50 ${wave(t,1.5,1.4)}q10-6 20 0m24 4q10-6 20 0`,null,'#c4ecf2',2.6)}],
['park',916,506,(c,t)=>at0(c,0,0,0,.6,c=>{c.scale(-1,1);raccoon(c,'idle',t)})]];
const mailBag=(c,letter)=>{curve(c,'M-44-98Q-4-84 38-50',null,INK,9);curve(c,'M-44-98Q-4-84 38-50',null,'#a5693f',4.5);rr(c,16,-58,46,34,5,'#c98d4c',INK,4);curve(c,'M17-56L39-38L61-56',null,INK,3);if(letter)at0(c,40,-62,.12,1,c=>{rr(c,-17,-18,34,24,2,'#fff8ea',INK,3);curve(c,'M-17-18L0-3L17-18',null,INK,2.4);pawPrint(c,0,0,.36)})};
const pawPrint=(c,x,y,s,col=INK)=>{el(c,x,y+5*s,11*s,9*s,col,null);for(const[a,b]of[[-13,-5],[-5,-13],[5,-13],[13,-5]])el(c,x+a*s,y+b*s,4.4*s,5.6*s,col,null)};
const shadowAt=(c,x,y,w)=>el(c,x,y,w,w*.2,'#2b1d3333',null);
// Millie's paint, from the middle of the game on. The rodents have already found it
const paintCans=(c,n)=>{for(const[x,k]of[[646,'#7ed8c3'],[628,'#ffc933']]){rr(c,x-8,428,16,17,2,'#dfe7ee',INK,3);el(c,x,428,8,3.4,k,INK,2.4);curve(c,`M${x-5} 429v7`,null,k,4)}curve(c,'M652 428L662 410',null,INK,5);curve(c,'M652 428L662 410',null,'#c98d4c',2);if(n>7)for(const[x,y,k]of[[632,392,'#7ed8c3'],[655,404,'#ffc933'],[640,372,'#ff9fb8'],[806,396,'#ffc933'],[826,378,'#7ed8c3']])pawPrint(c,x,y,.6,k)};

// ---------- The party, once everything is done ----------
const LAMPS=['#ffc933','#ff9fb8','#7ed8c3','#b48cf0'];
function lanterns(c,t){for(const[y0,dip,ph]of[[150,46,0],[176,56,2]]){const p=[];for(let x=-FAR;x<=960+FAR;x+=10){const u=((x+ph*90)%320+320)%320/320;p.push([x,y0+dip*4*u*(1-u)])}curve(c,'M'+p.map(q=>q.join(' ')).join('L'),null,INK,2.6);for(let i=2+ph;i<p.length;i+=6){const[x,y]=p[i],k=LAMPS[(i/2|0)%4];c.globalAlpha=.3+wave(t*2+i,1,.12);el(c,x,y+10,19,19,k,null);c.globalAlpha=1;el(c,x,y+10,8,10,k,INK,2.4)}}}
// Every third firework is a paw print
function fireworks(c,t){if(still.matches)return pawPrint(c,150,96,2.4,'#ffc933');for(let i=0;i<3;i++){const p=t*.38+i/3,n=Math.floor(p)*3+i,u=p%1,x=[205,850,300,700,40,930][n%6],y=[92,110,60,70,150,60][n%6],k=LAMPS[n%4];if(u<.22){curve(c,`M${x} ${330-(330-y)*u/.22}v18`,null,k,3);continue}const g=(u-.22)/.78,r=1-(1-g)**3;c.globalAlpha=1-g*g;if(n%3===0)pawPrint(c,x,y,.6+r*2.6,k);else for(let j=0;j<16;j++){const a=j*TAU/16;for(const q of[1,.6])el(c,x+Math.cos(a)*r*70*q,y+Math.sin(a)*r*70*q+g*14,3.4,3.4,q<1?'#fff7d6':k,null)}c.globalAlpha=1}}
// Everybody else came too, even Cousin Buck, who never leaves his trailer. [name, x, y, size]. PARTY_AT: friends who move over to make room
const GUESTS=[['millie',386,388,.46],['grandpa',424,384,.46],['grandma',468,384,.46],['ellie',512,386,.46],['ada',548,388,.46]],PARTY_AT={feeders:[442,286],crawl:[484,440]},LATE_GUESTS=[['possums',668,436,.4],['buck',790,446,.42]];
