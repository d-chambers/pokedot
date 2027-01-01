// How Poppy's House looks and sounds. scenes.js says what every part is for, and the rules are in rules-garden.js.
"use strict";
(()=>{
const YARD=0,GLASS=1,PLAY=2,THRONE=3,FUR='#322a40',say=(c,s,x,y,size,col=INK)=>{c.fillStyle=col;c.font=`800 ${size}px Grandstander,sans-serif`;c.textAlign='center';c.fillText(s,x,y)};
// ---------- Prince's things ----------
const pawPrint=(c,x,y,k=1,col=INK)=>{el(c,x,y+4*k,9*k,7*k,col,null);for(const[a,b]of[[-10,-3],[-4,-9],[4,-9],[10,-3]])el(c,x+a*k,y+b*k,3.6*k,4.6*k,col,null)};
const banner=(c,x,y,t,k=1)=>at0(c,x,y,0,k,c=>{const s=wave(t+x*.01,1.8,4);curve(c,'M-28 0H28',null,INK,8);curve(c,`M-22 0H22V62L${s} 50L-22 62Z`,'#b79be6',INK,4);curve(c,'M-15 6H15',null,'#ffc933',3);pawPrint(c,s*.3,30,1.05)});
const crowned=(c,t,o)=>{CAST.prince.draw(c,t,o);at0(c,0,-190,0,1.9,HATS.crown)};
const portrait=(c,x,y,k,label,t=0,o={})=>at0(c,x,y,o.rot||0,k,c=>{rr(c,-52,-62,104,124,8,'#ffc933',INK,5);rr(c,-41,-51,82,102,4,o.bg||'#7d5fb0',INK,3.5);c.save();c.beginPath();c.rect(-39,-49,78,98);c.clip();at0(c,o.dx||0,o.dy||86,0,o.z||.62,c=>crowned(c,1));o.more?.(c);c.restore();const w=Math.max(70,label.length*9.4+18);rr(c,-w/2,56,w,25,5,'#fff4dc',INK,3.5);say(c,label,0,74,15)});
// Somebody is always marching. The leader carries the flag
const parade=(c,cam,t,y,k=.62,n=7,gap=30)=>{const long=VIEW+700;for(let r=0;r<2;r++){const x0=((t*34-cam+r*820)%long+long)%long-330;for(let i=0;i<n;i++){const x=x0-i*gap*k*1.55;if(x<-60||x>VIEW+60)continue;at0(c,x,y,0,k,c=>{BUGS.ant(c,t+i*.1,true);if(!i){curve(c,'M20-26V-78',null,INK,4);poly(c,[[20,-78],[-14,-69+wave(t,6,3)],[20,-56]],'#b79be6',INK,3);pawPrint(c,8,-68,.55)}})}}};
const sheen=(c,x,y,w,h)=>curve(c,`M${x+w*.18} ${y+h*.8}L${x+w*.62} ${y+h*.16}M${x+w*.46} ${y+h*.86}L${x+w*.84} ${y+h*.3}`,null,'#ffffff55',6);
const stripeFloor=(c,cam,w,a,b)=>{c.fillStyle=a;c.fillRect(0,FLOOR-8,VIEW,EDGE-FLOOR+8);const go=x=>VIEW/2+(x-VIEW/2)*(1+(EDGE-FLOOR+8)*.0012);c.fillStyle=b;for(let i=Math.floor((cam-400)/w);i<=(cam+VIEW+400)/w;i++){if(i%2)continue;const x=i*w-cam;c.beginPath();c.moveTo(x,FLOOR-8);c.lineTo(x+w,FLOOR-8);c.lineTo(go(x+w),EDGE);c.lineTo(go(x),EDGE);c.fill()}};
const underWall=c=>{c.fillStyle='#0000001f';c.fillRect(0,FLOOR-8,VIEW,12)};

// ---------- The front garden ----------
const cloud=(c,x,y,k)=>at0(c,x,y,0,k,c=>{for(const[a,b,r]of[[-34,6,20],[0,-6,28],[34,5,21]])el(c,a,b,r,r*.7,'#ffe9dc',null)});
// Poppy's house. Upstairs, somebody is watching the street
function poppyHouse(c,x,t){c.save();c.translate(x,0);rr(c,-250,84,500,250,3,'#fbe3c4',INK,5);for(let y=104;y<330;y+=18)curve(c,`M-247 ${y}H247`,null,'#efcfa9',2.5);poly(c,[[-286,90],[-214,-20],[214,-20],[286,90]],'#8c4f6b',INK,5);for(const y of[16,52])curve(c,`M${-262+(90-y)*.62} ${y}H${262-(90-y)*.62}`,null,'#a5647f',3);
  const glass=(X,Y,lit)=>{rr(c,X-36,Y-34,72,68,4,lit?'#ffe9a3':'#4b4668',INK,5);curve(c,`M${X} ${Y-34}V${Y+34}M${X-36} ${Y}H${X+36}`,null,'#fff8ea',4);rr(c,X-42,Y+32,84,11,3,'#fff8ea',INK,4)};
  glass(-160,146,0);glass(160,146,1);glass(-160,254,1);glass(160,254,1);const shut=t%5<.16;for(const d of[-9,9])el(c,-160+d,150,5.5,shut?.8:6.5,'#ffd83d',null),shut||el(c,-160+d,150,1.6,5,INK,null);
  curve(c,'M124 112Q136 140 128 176M196 112Q184 140 192 176',null,'#ff9fb8',9);
  rr(c,-44,170,88,170,6,'#e23f3f',INK,5);el(c,0,212,20,20,'#ffe9a3',INK,4);el(c,30,262,4.5,4.5,'#ffc933',INK,2);poly(c,[[-74,172],[0,124],[74,172]],'#fbe3c4',INK,5);c.restore()}
// A hedge, clipped with a ruler. Every other bush is a portrait
const topiary=(c,x,i)=>at0(c,x,FLOOR-16,0,1,c=>{const g='#4f8f4a',l='#6fae5a';rr(c,-7,-46,14,46,2,'#8b5a37',INK,4);if(i%2){for(const[y,r]of[[-62,30],[-108,23],[-143,15]]){el(c,0,y,r,r*.9,g,INK,4.5);curve(c,`M${-r*.55} ${y-r*.25}Q${-r*.3} ${y-r*.65} ${r*.1} ${y-r*.62}`,null,l,5)}return}
  poly(c,[[-30,-120],[-28,-160],[-8,-138]],g,INK,4.5);poly(c,[[30,-120],[28,-160],[8,-138]],g,INK,4.5);el(c,0,-74,33,34,g,INK,4.5);el(c,0,-118,33,27,g,INK,4.5);el(c,0,-94,20,10,g,null);curve(c,'M-20-128Q-8-138 6-138',null,l,5);curve(c,'M-15-118l10 4M15-118l-10 4',null,INK,4.5);at0(c,0,-145,0,1.1,HATS.crown)});
const tulip=(c,x,y,col,lean=0)=>at0(c,x,y,lean,1,c=>{curve(c,'M0 0V-34',null,INK,7);curve(c,'M0 0V-34',null,'#5f9a3f',3.5);curve(c,'M0-6Q-13-10-12-24M0-6Q13-10 12-24',null,'#5f9a3f',4.5);curve(c,'M-10-52L-5-44L0-54L5-44L10-52Q13-32 0-31Q-13-32-10-52Z',col,INK,3)});
const gnome=(c,x,k,shy)=>at0(c,x,FLOOR-8,0,k,c=>{if(shy)c.translate(wave(performance.now()/1000,26,1.2),0);curve(c,'M-19 0Q-24-34 0-36Q24-34 19 0Z','#4b86b4');rr(c,-19,-14,38,7,0,'#5b3b2b',INK,2.5);el(c,0,-42,14,12,'#ffd2b4');curve(c,'M-14-42Q-15-14 0-10Q15-14 14-42Q0-30-14-42Z','#fff8ea');curve(c,'M-17-48Q0-56 17-48L3-94Z','#e0435e');el(c,-5,-45,2,shy?3.4:2,INK,null);el(c,5,-45,2,shy?3.4:2,INK,null);el(c,0,-39,3.6,3,'#f0a58c',INK,2)});
function yardWall(c,cam,t){const g=c.createLinearGradient(0,0,0,FLOOR);g.addColorStop(0,'#7a78b8');g.addColorStop(.55,'#f0a9a0');g.addColorStop(1,'#ffdca6');c.fillStyle=g;c.fillRect(0,-60,VIEW,FLOOR+60);
  placed([260,880,1500,2080],cam*.25+t*5%60,200,(x,p)=>cloud(c,x,96+hash(p)*50,.8+hash(p)*.5));el(c,VIEW*.8-cam*.05,124,30,30,'#fff7dc',null);
  curve(c,`M0 ${FLOOR}V270Q${VIEW*.25} 236 ${VIEW*.5} 262T${VIEW} 250V${FLOOR}Z`,'#9a7fa6',null);
  placed([700],cam*.3,420,x=>poppyHouse(c,x,t));
  // The hedge, the bushes and a fence as straight as a ruler
  const a=cam*.88;rr(c,-20,FLOOR-104,VIEW+40,100,0,'#5d9a52',INK,5);for(let i=Math.floor(a/46);i<=(a+VIEW)/46+1;i++)curve(c,`M${i*46-a} ${FLOOR-92}q10-8 20 0`,null,'#7ab868',4);
  for(let i=Math.floor(a/330);i<=(a+VIEW)/330+1;i++)topiary(c,i*330-a+190,i);
  for(let i=Math.floor(cam/44)-1;i<=(cam+VIEW)/44+1;i++){const x=i*44-cam;poly(c,[[x,FLOOR-8],[x,FLOOR-66],[x+11,FLOOR-80],[x+22,FLOOR-66],[x+22,FLOOR-8]],'#fffaf0',INK,3.5)}for(const y of[FLOOR-58,FLOOR-28])rr(c,-10,y,VIEW+20,9,0,'#fffaf0',INK,3);
  for(let i=Math.floor(cam/528);i<=(cam+VIEW)/528+1;i++){const x=i*528-cam+99;curve(c,`M${x} ${FLOOR-10}V${FLOOR-196}`,null,INK,9);curve(c,`M${x} ${FLOOR-10}V${FLOOR-196}`,null,'#ffc933',4);banner(c,x+32,FLOOR-190,t)}
  // Gnomes, by height. The last one has heard about Prince
  placed([350,1660],cam,240,x=>[1.05,.94,.83,.72,.61].forEach((k,i)=>gnome(c,x+i*46,k,i===4)));
  placed([900,2010],cam,130,x=>{curve(c,`M${x} ${FLOOR-6}V${FLOOR-60}`,null,INK,12);curve(c,`M${x} ${FLOOR-6}V${FLOOR-60}`,null,'#c98d4c',6);rr(c,x-76,FLOOR-126,152,68,7,'#fff4dc',INK,4.5);say(c,'KEEP OFF',x-12,FLOOR-98,21);say(c,'THE GRASS',x-12,FLOOR-74,21);pawPrint(c,x+57,FLOOR-88,.9)});
  stripeFloor(c,cam,120,'#86b850','#97c75f');underWall(c);
  // Tulips, exactly 34 apart. One of them is having a day off
  for(let i=Math.floor(cam/34)-1;i<=(cam+VIEW)/34+1;i++){if((i%22+22)%22>13)continue;tulip(c,i*34-cam,FLOOR-2,['#e0435e','#ffc933'][Math.abs(i)%2],(i%22+22)%22===9?.55:0)}
  placed([360,1108,1856],cam,60,x=>at0(c,x-8,FLOOR+3,0,.7,c=>{BUGS.ant(c,t,false);rr(c,30,-46,8,46,1,'#ffe07a',INK,2.5);for(let i=1;i<5;i++)curve(c,`M31 ${-i*9}h4`,null,INK,1.8)}));
  parade(c,cam,t,FLOOR+9);
  for(let i=Math.floor(cam/90)-1;i<=(cam+VIEW)/90+1;i++){const z=22+hash(i+40)*(EDGE-400),x=scatter(cam,i*90+hash(i)*50,z);curve(c,`M${x} ${FLOOR+z}q3-11 6 0q4-8 7 1`,null,'#6f9f3c',3)}}

// ---------- The greenhouse ----------
const pot=(c,x,y,k,leaf=0)=>at0(c,x,y,0,k,c=>{if(leaf===0)for(const s of[-1,0,1])curve(c,`M0-30Q${s*20}-44 ${s*22}-${64-Math.abs(s)*12}Q${s*4+6}-52 0-30Z`,'#5f9a3f',INK,3);else if(leaf===1){curve(c,'M0-30V-58',null,INK,6);curve(c,'M0-30V-58',null,'#5f9a3f',3);el(c,0,-64,13,12,'#ff9fb8');el(c,0,-64,5,5,'#ffc933',null)}else{el(c,0,-44,14,18,'#6fae5a');for(const[a,b]of[[-6,-50],[5,-46],[-2,-38],[7,-36]])curve(c,`M${a} ${b}l-3-5m3 5l4-4`,null,'#fff8ea',2)}curve(c,'M-15-24L-11 0H11L15-24Z','#d0764a',INK,3.4);rr(c,-18,-32,36,10,3,'#e08a5c',INK,3.4)});
function glassWall(c,cam,t){const g=c.createLinearGradient(0,0,0,FLOOR);g.addColorStop(0,'#6f86b8');g.addColorStop(.6,'#c4b9cf');g.addColorStop(1,'#e8d6b8');c.fillStyle=g;c.fillRect(0,-60,VIEW,FLOOR+60);
  for(let i=Math.floor(cam*.5/170)-1;i<=(cam*.5+VIEW)/170+1;i++){const x=i*170-cam*.5;el(c,x+hash(i)*60,276,92,70+hash(i+2)*40,'#6f9a86',null);el(c,x+90,300,70,50,'#5f8a72',null)}el(c,VIEW*.24-cam*.03+60,130,30,30,'#fff7dc',null);
  // Glass from the shelves up to the roof
  for(let i=Math.floor(cam/150)-1;i<=(cam+VIEW)/150+1;i++){const x=i*150-cam;c.fillStyle=hash(i)>.5?'#d8f2ee33':'#ffffff1c';c.fillRect(x,70,150,214);if(hash(i+3)>.45)sheen(c,x,80,150,190);curve(c,`M${x} -40V${FLOOR}`,null,INK,14);curve(c,`M${x} -40V${FLOOR}`,null,'#f2f7f2',7)}
  for(const y of[70,176])curve(c,`M0 ${y}H${VIEW}`,null,INK,13),curve(c,`M0 ${y}H${VIEW}`,null,'#f2f7f2',6);
  c.fillStyle='#a8c7b8';c.fillRect(0,284,VIEW,FLOOR-284);curve(c,`M0 284H${VIEW}`,null,INK,5);for(let i=Math.floor(cam/60)-1;i<=(cam+VIEW)/60+1;i++)curve(c,`M${i*60-cam} 288V${FLOOR}`,null,'#8fb0a0',3);
  // Hanging baskets, and lamps for plants that stay up late
  placed([3240,3820,4400,4960],cam,120,(x,p)=>at0(c,x,70,wave(t+p,1.1,.04),1,c=>{curve(c,'M0 0L-28 62M0 0L28 62',null,INK,3.5);for(const s of[-22,-6,12,26])curve(c,`M${s} 66Q${s+6} 96 ${s-4} ${112+s%7*3}`,null,'#5f9a3f',6);curve(c,'M-34 60H34Q28 92 0 92Q-28 92-34 60Z','#c98d4c',INK,4);for(const[a,b]of[[-22,54],[0,48],[21,55]])el(c,a,b,9,9,'#ff9fb8',INK,2.8)}));
  placed([3560,4180,4720],cam,220,x=>{curve(c,`M${x} 0V96`,null,INK,5);c.save();c.beginPath();c.rect(0,0,VIEW,EDGE);c.clip();const q=c.createLinearGradient(0,110,0,EDGE);q.addColorStop(0,'#ff8ad855');q.addColorStop(1,'#ff8ad800');c.fillStyle=q;c.beginPath();c.moveTo(x-46,114);c.lineTo(x+46,114);c.lineTo(x+170,EDGE);c.lineTo(x-170,EDGE);c.fill();c.restore();curve(c,`M${x-56} 114Q${x-46} 90 ${x} 90Q${x+46} 90 ${x+56} 114Z`,'#8d6bd1',INK,4.5);rr(c,x-44,112,88,8,4,'#ffc9f0',INK,3)});
  // A shelf of pots, by size of course
  placed([3400,4060,4640],cam,230,(x,p)=>{for(let i=0;i<6;i++)pot(c,x-150+i*60,258,.72+i*.1,(i+p/20)%3);rr(c,x-186,256,372,14,3,'#c98d4c',INK,4.5);for(const s of[-166,154])rr(c,x+s,268,12,FLOOR-276,2,'#a8683c',INK,4);for(let i=0;i<4;i++)pot(c,x-116+i*78,FLOOR-8,1.05-i*.12,3);rr(c,x+126,FLOOR-54,34,46,5,'#8fb0c8',INK,4);curve(c,`M${x+126} ${FLOOR-40}L${x+102} ${FLOOR-62}M${x+134} ${FLOOR-54}q10-22 24 0`,null,INK,5)});
  // Somebody has eaten a corner of the sign
  placed([3850,4860],cam,130,x=>at0(c,x,222,-.03,1,c=>{curve(c,'M-84-50H84V22L72 14L66 28L54 20L46 34L32 26V44H-84Z','#fff4dc',INK,4.5);say(c,'PLEASE DO NOT',-2,-26,17);say(c,'FEED THE PLANTS',-2,-5,17);say(c,'thank you',-34,18,14,'#8d6bd1');pawPrint(c,-62,33,.55)}));
  placed([3700],cam,120,x=>portrait(c,x,206,.72,'HEAD GARDENER',t,{bg:'#5f9a72'}));
  // Brick floor, and a drain
  c.fillStyle='#b98b78';c.fillRect(0,FLOOR-8,VIEW,EDGE-FLOOR+8);underWall(c);c.strokeStyle='#a37664';c.lineWidth=2.5;for(let r=0;r<7;r++){const y=FLOOR+4+r*r*4.6+r*18;if(y>EDGE)break;c.beginPath();c.moveTo(0,y);c.lineTo(VIEW,y);c.stroke()}for(let i=Math.floor(cam/84)-3;i<=(cam+VIEW)/84+3;i++)floorLine(c,i*84-cam);
  for(let i=Math.floor(cam/110)-1;i<=(cam+VIEW)/110+1;i++){const z=14+hash(i+40)*(EDGE-390),x=scatter(cam,i*110+hash(i)*60,z);el(c,x,FLOOR+z,9,4,'#5f9a3f88',null,0,hash(i)*3)}parade(c,cam,t,FLOOR+8)}

// ---------- The playroom ----------
// Stuffed animals. They have all seen a lot
const plush=(c,k,x,y,s,o={})=>at0(c,x,y,0,s,c=>{const[f,l]={bear:['#c98d4c','#f0cf98'],bunny:['#d9c7ea','#fff4f8'],ele:['#8fb0c8','#c9dcea'],duck:['#ffd34d','#ff9a3c']}[k];if(k==='bunny')for(const s of[-1,1])at0(c,s*11,-74,s*(s>0?.5:.12),1,c=>{el(c,0,-20,8,24,f);el(c,0,-18,3.6,15,'#ff9fb8',null)});if(k==='bear')for(const s of[-1,1])el(c,s*20,-76,9,9,f);if(k==='ele')for(const s of[-1,1])el(c,s*26,-58,15,17,f);
  for(const s of[-1,1])el(c,s*17,-6,12,8,f);el(c,0,-22,23,23,f);el(c,0,-20,13,14,l,null);for(const s of[-1,1])el(c,s*22,-30,7,12,f,INK,3,s*-.5);if(o.back){el(c,0,-58,24,21,f);return}el(c,0,-58,24,21,f);
  if(k==='ele')curve(c,'M0-54Q-2-34 10-36',null,INK,14),curve(c,'M0-54Q-2-34 10-36',null,f,8);else if(k==='duck')curve(c,'M-10-54Q0-60 10-54Q0-42-10-54Z',l,INK,2.8);else{el(c,0,-51,10,8,l,null);el(c,0,-54,3.6,2.8,INK,null);curve(c,'M-5-47Q0-44 5-47',null,INK,2.4)}
  el(c,-9,-61,3.2,3.6,INK,null);if(o.button)curve(c,'M5-65l8 8m0-8l-8 8',null,INK,2.8);else el(c,9,-61,3.2,3.6,INK,null);if(o.hat)at0(c,0,-76,o.hat*.12,.85,c=>bonnet(c,1))});
const crayon=(c,x,y,rot,k,f)=>at0(c,x,y,rot,k,c=>{rr(c,-48,-38,96,76,2,'#fffdf6',INK,3.5);f(c);for(const s of[-1,1])rr(c,s*40-9,-43,18,10,1,'#ffe07acc',null)});
const scribbleCat=(c,dress)=>{curve(c,'M-14 26V2Q-14-22 0-22Q14-22 14 2V26M-14-10L-18-28L-5-20M14-10L18-28L5-20',null,INK,4);curve(c,'M-8 0Q0 12 8 0',null,INK,2.6);el(c,-6,-8,2,2.6,INK,null);el(c,6,-8,2,2.6,INK,null);if(dress)curve(c,'M-10 10L-26 30H26L10 10Q0 16-10 10Z','#ff9fb8','#e0435e',3)};
// The dollhouse has tenants
function dollhouse(c,x,t){c.save();c.translate(x,FLOOR-6);rr(c,-150,-190,300,190,4,'#ffc9d6',INK,5.5);poly(c,[[-176,-186],[0,-272],[176,-186]],'#8d6bd1',INK,5.5);el(c,0,-220,18,18,'#ffe9a3',INK,4);rr(c,96,-262,24,50,2,'#d9708c',INK,4);curve(c,'M-147-96H147M-48-190V0M52-190V0',null,INK,4.5);
  const cell=(X,Y,col,f)=>{rr(c,X-44,Y-40,88,78,3,col,INK,3.5);c.save();c.beginPath();c.rect(X-42,Y-38,84,74);c.clip();f(c,X,Y);c.restore()},peep=(k,o,ph)=>(c,X,Y)=>{const u=smoothUp(t+ph);at0(c,X-6,Y+50+(1-u)*46,0,.8,c=>drawRodent(c,k,{t:t+ph,...o}))};
  cell(-98,-142,'#ffe9a3',peep('mouse',{},0));cell(2,-142,'#c9e8f0',(c,X,Y)=>{rr(c,X-36,Y+10,72,26,4,'#8fb0c8',INK,3.5);rr(c,X-30,Y+2,24,14,4,'#fff',INK,3);at0(c,X+2,Y+18,0,.62,c=>drawRodent(c,'hamster',{t,sleep:1}));rr(c,X-10,Y+12,46,24,4,'#ff9fb8',INK,3)});cell(102,-142,'#d9f0c4',peep('gerbil',{},2.4));
  cell(-98,-48,'#ffd9b8',(c,X,Y)=>{rr(c,X-34,Y+12,68,8,2,'#a8683c',INK,3);drawIcon(c,'cheese',X-12,Y,.7);drawIcon(c,'milk',X+16,Y-2,.62)});cell(102,-48,'#e4d4f7',peep('rat',{},4));rr(c,-28,-74,60,74,4,'#e23f3f',INK,4.5);el(c,20,-36,3.6,3.6,'#ffc933',INK,2);
  board(c,2,-104,78,'TO LET','#fff4dc',15);c.restore()}
const smoothUp=t=>{const v=Math.max(0,Math.min(1,.5+1.6*Math.sin(t*.8)));return still.matches?1:v*v*(3-2*v)};
// From here you can see the house across the street. There is a light on
const acrossTheStreet=(c,x,y,t)=>{rr(c,x-94,y-76,188,152,6,'#3f3c68',INK,7);c.save();c.beginPath();c.rect(x-90,y-72,180,144);c.clip();for(const[a,b]of[[-70,-50],[-20,-60],[40,-54],[74,-30]])star(c,x+a,y+b,3,'#fff7dc',null);c.fillStyle='#4f7a4a';c.fillRect(x-94,y+44,188,40);rr(c,x-62,y-10,112,62,2,'#e8e4da',INK,3.5);poly(c,[[x-76,y-8],[x-52,y-44],[x+40,y-44],[x+64,y-8]],'#4d6350',INK,3.5);rr(c,x-12,y+4,46,32,2,'#ffe9a3',INK,3);
  // A cat with tall ears sits in that window, and looks this way
  curve(c,`M${x+2} ${y+36}Q${x} ${y+20} ${x+6} ${y+17}L${x+5} ${y+8}L${x+11} ${y+13}L${x+17} ${y+8}L${x+16} ${y+17}Q${x+22} ${y+20} ${x+20} ${y+36}Z`,'#4a3b30',null);for(const d of[8.5,13.5])el(c,x+d,y+17,1.5,t%4<.14?.3:1.8,'#e6cf4e',null);c.restore();
  curve(c,`M${x} ${y-74}V${y+74}M${x-92} ${y}H${x+92}`,null,INK,9);curve(c,`M${x} ${y-74}V${y+74}M${x-92} ${y}H${x+92}`,null,'#fff8ea',4.5);rr(c,x-104,y+72,208,13,4,'#fff8ea',INK,4.5);for(const s of[-1,1])curve(c,`M${x+s*112} ${y-92}Q${x+s*62} ${y-20} ${x+s*112} ${y+66}Z`,'#ff9fb8',INK,4.5);rr(c,x-126,y-98,252,13,6,'#ffc933',INK,4.5)};
function playWall(c,cam,t){c.fillStyle='#fbd9dd';c.fillRect(0,-60,VIEW,FLOOR+60);for(let i=Math.floor(cam/76)-1;i<=(cam+VIEW)/76+1;i++){const x=i*76-cam;c.fillStyle='#f6c6cd';c.fillRect(x,-60,38,400);for(let r=0;r<4;r++)star(c,x+57,60+r*66+(i%2)*26,5,'#fff8ea',null)}
  rr(c,-10,300,VIEW+20,62,0,'#fffaf0',INK,4.5);for(let i=Math.floor(cam/76)-1;i<=(cam+VIEW)/76+1;i++)rr(c,i*76-cam+12,312,52,38,3,null,'#e4d5c8',3);
  placed([6080,7680],cam,260,x=>acrossTheStreet(c,x,176,t));placed([6680],cam,220,x=>dollhouse(c,x,t));
  // What Poppy draws
  placed([6350],cam,90,x=>crayon(c,x,150,-.06,1,c=>{scribbleCat(c);say(c,'KITTY',0,-26,12,'#4b86b4')}));placed([6412],cam,90,x=>crayon(c,x,222,.05,.9,c=>{scribbleCat(c,1);heart(c,34,-18,.8)}));placed([7130],cam,90,x=>crayon(c,x,132,.04,1.05,c=>{at0(c,-18,2,0,.8,c=>scribbleCat(c,1));curve(c,'M24 30V8M24 8L14 20M24 8L34 20M24 30L16 38M24 30L32 38',null,'#e23f3f',4);el(c,24,-2,9,9,'#ffd2b4','#5a3328',3)}));placed([7060],cam,90,x=>portrait(c,x,232,.66,'NOT FLUFFY',t));
  // The toy shelf, with a train that never stops
  placed([7360],cam,330,x=>{rr(c,x-150,214,300,13,3,'#c98d4c',INK,4.5);for(const s of[-120,120])poly(c,[[x+s-8,227],[x+s+8,227],[x+s,246]],'#a8683c',INK,3.5);const u=still.matches?.4:Math.abs((t*.09)%2-1),X=x-106+u*200,dir=(t*.09)%2>1?-1:1;at0(c,X,212,0,.8,c=>{c.scale(dir,1);for(const w of[-52,-34,-8,14])el(c,w,-6,7,7,'#4a4560',INK,3);rr(c,-62,-32,36,22,4,'#ffc933',INK,3.5);at0(c,-46,-30,0,.6,c=>BUGS.ant(c,t,false));rr(c,-18,-28,40,18,4,'#e0435e',INK,3.5);rr(c,-18,-46,20,20,3,'#e0435e',INK,3.5);rr(c,10,-42,9,14,2,'#4a4560',INK,3)})});
  placed([6930],cam,130,x=>{for(const[a,b,l,k]of[[-46,0,'O','#7fb2e5'],[0,0,'B','#ffc933'],[-24,44,'E','#b5e0a4'],[22,44,'Y','#ff9fb8']])rr(c,x+a,FLOOR-52-b,44,44,5,k,INK,4),say(c,l,x+a+22,FLOOR-20-b,28)});
  // Tea is served. Nobody has said a word for hours
  placed([7520],cam,260,x=>{plush(c,'bear',x-104,FLOOR-4,1.12,{hat:1});plush(c,'bunny',x+4,FLOOR-22,1.06,{button:1});plush(c,'ele',x+112,FLOOR-4,1.1,{hat:-1});rr(c,x-66,FLOOR-52,136,12,5,'#fff',INK,4);curve(c,`M${x-66} ${FLOOR-42}q14 16 27 0q14 16 27 0q14 16 27 0q14 16 27 0q14 16 28 0`,'#ff9fb8',INK,3.5);for(const s of[-46,50])rr(c,x+s-5,FLOOR-32,10,28,2,'#c98d4c',INK,3.5);curve(c,`M${x-16} ${FLOOR-54}Q${x-18} ${FLOOR-78} ${x+2} ${FLOOR-78}Q${x+22} ${FLOOR-78} ${x+20} ${FLOOR-54}Z`,'#8fd0e0',INK,3.5);curve(c,`M${x+20} ${FLOOR-66}l14-9`,null,INK,7);for(const s of[-42,46])rr(c,x+s-8,FLOOR-66,16,13,4,'#fff8ea',INK,3)});
  placed([7820],cam,120,x=>banner(c,x,150,t,1.1));placed([5900],cam,120,x=>banner(c,x,150,t,1.1));
  // Boards, and a rug
  c.fillStyle='#dba97a';c.fillRect(0,FLOOR-8,VIEW,EDGE-FLOOR+8);underWall(c);c.strokeStyle='#c08e60';c.lineWidth=2.5;for(let i=Math.floor(cam/110)-2;i<=(cam+VIEW)/110+2;i++)floorLine(c,i*110-cam);
  placed([6500,7360],cam,480,x=>{const y=FLOOR+(EDGE-FLOOR)*.5,h=(EDGE-FLOOR)*.33;el(c,x,y,330,h,'#8fd0c8',null);el(c,x,y,286,h*.84,'#fff4dc',null);el(c,x,y,236,h*.68,'#ff9fb8',null);el(c,x,y,150,h*.42,'#ffc9d6',null)});
  for(let i=Math.floor(cam/210)-1;i<=(cam+VIEW)/210+1;i++){const z=12+hash(i+40)*(EDGE-400),x=scatter(cam,i*210+hash(i)*110,z),y=FLOOR+z;hash(i+6)>.5?rr(c,x,y-9,20,10,2,['#e0435e','#4b86b4','#ffc933'][Math.abs(i)%3],INK,2.6):curve(c,`M${x} ${y}l22-7`,null,INK,8),hash(i+6)>.5||curve(c,`M${x} ${y}l22-7`,null,['#8d6bd1','#5f9a3f'][Math.abs(i)%2],4)}parade(c,cam,t,FLOOR+7,.56)}

// ---------- The throne room, in the toy closet ----------
const letterBlock=(c,x,y,s,l,k)=>{rr(c,x,y,s,s,s*.12,k,INK,4);rr(c,x+s*.14,y+s*.14,s*.72,s*.72,s*.08,null,'#ffffff88',2.5);say(c,l,x+s/2,y+s*.72,s*.62)};
const envelope=(c,x,y,rot,k=1)=>at0(c,x,y,rot,k,c=>{rr(c,-22,-15,44,30,3,'#fff4dc',INK,3);curve(c,'M-21-13L0 4L21-13',null,INK,2.6);el(c,0,3,7,7,'#8d6bd1',INK,2.4);pawPrint(c,0,2.6,.42,'#fff')});
// Where he writes his letters, with a pad of ink that is just the size of a paw
const desk=(c,x,t)=>{rr(c,x-82,FLOOR-74,164,14,3,'#8c5a7a',INK,4.5);for(const s of[-70,56])rr(c,x+s,FLOOR-60,14,54,2,'#74486a',INK,4);envelope(c,x-52,FLOOR-86,-.1);envelope(c,x-40,FLOOR-96,.16);envelope(c,x+4,FLOOR-20,.3,.9);rr(c,x-14,FLOOR-84,44,10,2,'#2b1d33',INK,3);pawPrint(c,x+8,FLOOR-80,.5,'#8d6bd1');rr(c,x+42,FLOOR-94,20,20,4,'#4a4560',INK,3.5);at0(c,x+52,FLOOR-94,.3+wave(t,1.4,.03),1,c=>{curve(c,'M0 0Q-4-34 18-58Q20-28 0 0Z','#fff',INK,3);curve(c,'M0 0Q4-30 15-50',null,'#cfc3d6',2)})};
function throneWall(c,cam,t){c.fillStyle='#4a3a6b';c.fillRect(0,-60,VIEW,FLOOR+60);for(let i=Math.floor(cam/130)-1;i<=(cam+VIEW)/130+1;i++){const x=i*130-cam;curve(c,`M${x} -60H${x+130}V${FLOOR}H${x}Z`,i%2?'#54427a':'#4d3c70',null);curve(c,`M${x+30} -60Q${x+18} 160 ${x+34} ${FLOOR}M${x+88} -60Q${x+102} 170 ${x+84} ${FLOOR}`,null,'#3f3160',5)}
  // Fairy lights, because this is still somebody's toy closet
  for(let i=Math.floor(cam/300)-1;i<=(cam+VIEW)/300+1;i++){const x=i*300-cam;curve(c,`M${x} 76Q${x+150} 132 ${x+300} 76`,null,INK,3.5);for(let j=0;j<7;j++){const u=(j+.5)/7,X=x+u*300,Y=76+Math.sin(u*Math.PI)*28+6,on=Math.floor(t*1.5+j+i)%3>0;if(on)el(c,X,Y+5,15,15,['#ffe07a44','#ff9fb844','#8fd0e044'][(j+i+9)%3],null);el(c,X,Y+5,5.5,7.5,['#ffe07a','#ff9fb8','#8fd0e0'][(j+i+9)%3],INK,2.6)}}
  placed([8850,9200,9470,9900,10200,10470],cam,140,(x,p)=>{const i=[8850,9200,9470,9900,10200,10470].indexOf(p);[()=>banner(c,x,146,t,1.2),()=>portrait(c,x,184,1.02,'PRINCE',t),()=>portrait(c,x,184,1.02,'ALSO PRINCE',t,{bg:'#a8485f',z:1.05,dy:196}),()=>portrait(c,x,184,1.02,'PRINCE, BRAVE',t,{bg:'#4b86b4',more:c=>{el(c,26,36,10,8,'#6b5a8e',INK,2);curve(c,'M18 38l-8 6m24-6l8 6M20 32l-8-4m20 4l8-4',null,INK,2.4)}}),()=>portrait(c,x,184,1.02,'PRINCE’S BACK',t,{bg:'#5f9a72',z:.01,more:c=>{curve(c,'M-24 60Q-30-4 0-4Q30-4 24 60Z',FUR,INK,3);el(c,0,-14,21,18,FUR,INK,3);poly(c,[[-19,-20],[-16,-42],[-4,-29]],FUR,INK,3);poly(c,[[19,-20],[16,-42],[4,-29]],FUR,INK,3);curve(c,'M18 44Q40 40 32 16',null,INK,12);curve(c,'M18 44Q40 40 32 16',null,FUR,7)}}),()=>banner(c,x,146,t,1.2)][i]()});
  placed([9080],cam,130,x=>desk(c,x,t));
  // Walls of blocks, and an audience that had no choice
  for(let i=Math.floor(cam/50)-1;i<=(cam+VIEW)/50+1;i++){const x=i*50-cam,w=i*50;if(w>8950&&w<9190||w>9820&&w<10080)continue;const up=hash(i+3)>.5&&![9200,9470,9900,10200].some(p=>Math.abs(p-w-25)<95)?2:1;for(let j=0;j<up;j++)letterBlock(c,x,FLOOR-54-j*48,47,'FEARMINESIT'[Math.abs(i*3+j)%11],['#7fb2e5','#ffc933','#ff9fb8','#b5e0a4','#c9b1f2'][Math.abs(i*2+j)%5])}
  placed([9330,9560,10300,10400,8850],cam,90,(x,p)=>plush(c,['duck','bear','bunny','ele','duck'][[9330,9560,10300,10400,8850].indexOf(p)],x,FLOOR-6,1.15,{button:p%20===0}));
  c.fillStyle='#7a6698';c.fillRect(0,FLOOR-8,VIEW,EDGE-FLOOR+8);underWall(c);c.strokeStyle='#6b5889';c.lineWidth=2.5;for(let i=Math.floor(cam/96)-2;i<=(cam+VIEW)/96+2;i++)floorLine(c,i*96-cam);
  // A red carpet, knitted by Poppy's grandma for somebody's neck
  const m=EDGE-FLOOR,y0=FLOOR+m*.3,y1=FLOOR+m*.62,x0=8820-cam,x1=10040-cam;curve(c,`M${x0} ${y0}H${x1}V${y1}H${x0}Z`,'#c23a55',INK,4);for(let x=x0+30;x<x1-10;x+=60)curve(c,`M${x} ${y0+7}V${y1-7}`,null,'#d95a72',6);for(let i=0;i<8;i++){const y=y0+(i+.5)*(y1-y0)/8;curve(c,`M${x1} ${y}h20M${x0} ${y}h-20`,null,INK,7);curve(c,`M${x1} ${y}h19M${x0} ${y}h-19`,null,'#d95a72',3.5)}}

// ---------- The ways through ----------
function wayThrough(c,x,room,t,open){c.save();c.translate(x,FLOOR-4);
  if(room===YARD){rr(c,-112,-214,224,214,4,'#e6f3ee',INK,6);poly(c,[[-130,-210],[0,-276],[130,-210]],'#e6f3ee',INK,6);curve(c,'M0-272V-212M-64-242V-212M64-242V-212M-112-110H-54M54-110H112M-84-212V0M84-212V0',null,'#8fb0a0',5);sheen(c,-108,-208,52,100);sheen(c,58,-100,50,96);rr(c,-56,-172,112,172,4,open?'#2f4a44':'#a8c7b8',INK,6);if(open){for(const[a,b]of[[-30,-20],[4,-34],[32,-16]])el(c,a,b,26,30,'#5f9a5a',null);curve(c,'M-56-172L-96-160V8L-56 0Z','#c4dcd2',INK,5)}else{curve(c,'M0-172V0M-56-92H56',null,'#6f9a86',5);el(c,40,-82,5,5,'#ffc933',INK,2.5)}board(c,0,-196,168,'GREENHOUSE','#fff4dc',19)}
  else if(room===GLASS){rr(c,-74,-226,148,226,4,'#fbe3c4',INK,6);rr(c,-60,-212,120,212,4,'#e23f3f',INK,5);rr(c,-44,-198,88,74,4,'#ffe9a3',INK,4.5);curve(c,'M0-198V-124M-44-161H44',null,'#fff8ea',4);el(c,44,-104,5.5,5.5,'#ffc933',INK,2.5);rr(c,-44,-84,88,80,10,'#fff8ea',INK,5);rr(c,-34,-74,68,66,7,'#2b1d33',INK,3);if(!open)rr(c,-34,-74,68,66,7,'#c9b1f2',INK,3),pawPrint(c,0,-40,1.5);else at0(c,0,-74,0,1,c=>{c.scale(1,.35+wave(t,3,.12));rr(c,-34,0,68,66,7,'#c9b1f2',INK,3)})}
  else{for(const s of[-1,1])for(let j=0;j<5;j++)letterBlock(c,s*82-24,-48-j*46,46,'KEEPOUTYOU'[(s>0?5:0)+j],['#7fb2e5','#ffc933','#ff9fb8','#b5e0a4','#c9b1f2'][(j+(s>0?2:0))%5]);curve(c,'M-58 0V-150Q0-222 58-150V0Z','#1d1420',INK,6);if(open){for(const d of[-9,9])el(c,d,-74,5.5,t%4<.15?.8:6.5,'#ffd83d',null);curve(c,'M-58 0V-150Q-46-172-34-180Q-26-90-40 0ZM58 0V-150Q46-172 34-180Q26-90 40 0Z','#8d6bd1',INK,4.5)}else{curve(c,'M-58 0V-150Q0-222 58-150V0Z','#8d6bd1',INK,6);curve(c,'M0-184V0M-28-168Q-20-80-30 0M28-168Q20-80 30 0',null,'#6f50b0',5)}at0(c,0,-218,-.04,1,c=>{rr(c,-66,-22,132,42,3,'#fff4dc',INK,4.5);say(c,'KEEP OUT',-12,8,20,'#8d6bd1');pawPrint(c,50,-2,.8)})}
  c.restore()}
function place(c,cam,room,t,open=0){[yardWall,glassWall,playWall,throneWall][room](c,cam,t);for(const d of STAGES.garden.doors){const x=d.x-cam;if(roomOf(STAGES.garden,d.x)===room&&x>-160&&x<VIEW+160)wayThrough(c,x,room,t,open)}}

// ---------- Prince, his tower and his bugs ----------
// Little paper hats, so that everybody can see whose they are
const paper=(c,x,y,k)=>at0(c,x,y,-.12,k,c=>{poly(c,[[-13,3],[0,-14],[13,3]],'#8d6bd1',INK,2.6);curve(c,'M-15 4H15',null,INK,5.5);curve(c,'M-14 4H14',null,'#b79be6',2.6)});
const uniform=(of,x,y,k)=>(c,f,t,go)=>{if(f.order==='court'&&!still.matches)c.translate(Math.sin(t*46)*1.3,0);BUGS[of](c,t,go,f.st==='wind');if(!(of==='centi'&&f.st==='wind'))paper(c,x,y,k);if(f.order==='court'){const s=(t*1.3+f.off)%1;c.globalAlpha=1-s;curve(c,`M${x+20} ${y-8+s*10}q6 8 0 11q-6-3 0-11`,'#8fd0e0',INK,1.8);c.globalAlpha=1}};
FOE_ART.pant=uniform('ant',16,-29,.8);FOE_ART.pspider=uniform('spider',11,-32,.85);FOE_ART.pcenti=uniform('centi',74,-32,.95);
const BLOCKS=['#7fb2e5','#ffc933','#ff9fb8','#b5e0a4','#c9b1f2'];
function tower(c,b,t){const n=Math.ceil(b.blocks/4),worn=n*4-b.blocks,w=b.shake>0&&!still.matches?Math.sin(b.f*2.2)*4:0;for(let r=0;r<n;r++){const low=r===0,y=-(r+1)*40,off=low?w+worn*5:w*.4;for(let i=0;i<3;i++)letterBlock(c,-63+i*42+off*(i===1?-1:1)*(low?1:0),y,41,'PRINCEBOO'[(2-r)*3+i],BLOCKS[(r*3+i)%5])}
  // The chair is from the dollhouse
  c.translate(w*.4,-n*40);rr(c,-40,-112,80,112,14,'#ffc933',INK,5);rr(c,-29,-101,58,101,9,'#a8485f',INK,3.5);for(const s of[-1,1])el(c,s*34,-114,8,8,'#ffc933',INK,4);rr(c,-46,-14,92,14,5,'#eda823',INK,4.5)}
const arm=(c,d,x,y)=>{limb(c,d,12,FUR);el(c,x,y,11,9.5,'#3f3650')};
// One of his front legs (up) comes off the chair to swat or to point
function onThrone(c,b,t){tower(c,b,t);const f=b.face,e=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)},m=(a,b,k)=>a+(b-a)*k;at0(c,0,-10,0,.66,c=>crowned(c,t,b.swat||b.point?{up:f}:{}));
  if(b.swat){const h=Math.ceil(b.blocks/4)*40,up=e(b.swat/12),down=e((b.swat-42)/7),back=e((b.swat-54)/26),x=m(m(m(14,44,up),92,down),16,back),y=m(m(m(-40,-132,up),h-8,down),-12,back);
    arm(c,`M${f*14}-62Q${f*(x/2+7+16*(1-Math.abs(up-down)*.4))} ${(y-62)/2-10} ${f*x} ${y}`,f*x,y);
    if(b.swat>=48&&b.swat<62)for(const e of[0,14,28])curve(c,`M${f*(112+e)} ${h-66+e}Q${f*(136+e)} ${h-20} ${f*(104+e)} ${h+4}`,null,'#fffaf0',5.5)}
  else if(b.point){const k=e(Math.min(60-b.point,b.point)/8),x=m(14,82,k),y=m(-12,-70+wave(t,12,3),k);arm(c,`M${f*14}-60Q${f*m(20,46,k)} ${m(-36,-74,k)} ${f*x} ${y}`,f*x,y)}}
const drops=(c,t,x,y)=>{for(let i=0;i<4;i++){const k=(t*1.1+i*.27)%1,s=i%2?1:-1;c.globalAlpha=1-k;at0(c,x+s*(20+k*26),y-10+k*k*46-k*30,0,.75,c=>curve(c,'M0-9Q9 3 0 7Q-9 3 0-9Z','#7fd0e8',INK,2.4));c.globalAlpha=1}};
const RINGS=(c,x,y,t)=>{for(let i=0;i<3;i++){const a=still.matches?i/3:(t*2.4+i/3)%1;c.globalAlpha=1-a;curve(c,`M${x+a*52} ${y-14-a*20}Q${x+16+a*62} ${y} ${x+a*52} ${y+14+a*20}`,null,'#ffe07a',6);c.globalAlpha=1}};
function princeOnFoot(c,b,t){const st=b.st;if(st==='rest'){c.translate(0,wave(t,11,1.6));c.rotate(.05);princeFight(c,'idle',t);drops(c,t,58,-128);return}
  if(st==='scold'){c.rotate(wave(t,9,.03));princeFight(c,'hit',t);return}
  princeFight(c,{hurt:'hurt',ouch:'hurt',wind:'wind',leap:'hit',prowl:b.moving?'walk':'idle',alone:'idle'}[st]||'idle',t)}
const glowAt=(c,x,y,r,col)=>{const g=c.createRadialGradient(x,y,8,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
function drawPrince(b,t){const[x,y]=at(b.x,b.z),n=near(b.z),sh=b.shake>0&&!still.matches?Math.sin(b.f*2.4)*3:0;
  if(b.st==='taken'||b.st==='end'){shadow(b.x,b.z,62);at0(cx,x,y,0,1.5*n,c=>{c.scale(b.face,1);princeFight(c,'end',t)});return}
  if(b.st==='throne'){shadow(b.x,b.z,78);at0(cx,x,y,0,n*1.08,c=>onThrone(c,b,t));const top=y-(Math.ceil(b.blocks/4)*40+150)*n;if(b.swat&&b.swat<50)alarm(x,top);else if(!b.point&&!b.lanes.length&&!b.swat&&Math.abs(G.cat.x-b.x)>150){const m=y-64+wave(t,4,5);for(const s of[-1])poly(cx,[[x+s*104-9,m-14],[x+s*104+15,m],[x+s*104-9,m+14]],'#ffc933',INK,3.5)}return}
  // Two black cats on a dark floor: a pale light goes with this one, so that nobody mixes them up
  cx.save();cx.globalAlpha=.6;glowAt(cx,x,y-74*n,150*n,'#e6d4ffcc');cx.restore();
  const hop=b.st==='leap'?Math.sin(Math.min(1,b.f/26)*Math.PI)*46:b.y;shadow(b.x,b.z,62,hop);at0(cx,x+sh,y-hop,0,1.32*n,c=>{c.scale(b.face,1);princeOnFoot(c,b,t)});const top=y-168*n;
  if(b.st==='wind')alarm(x,top);if(b.st==='scold')RINGS(cx,x+b.face*104,y-118*n,b.face>0?t:-t);
  if(b.st==='alone')say(cx,'?',x+44,top-6+wave(t,3,4),44,'#ffe07a');
  if(b.st==='rest'||b.st==='scold'){const m=top-12+wave(t,6,6);poly(cx,[[x-15,m],[x+15,m],[x,m+20]],'#b5e0a4',INK,4)}}

// ---------- Flytraps, Poppy and doll clothes ----------
function drawTrap(p,t){const[x,y]=at(p.x,p.z),k=.79*near(p.z),sh=p.shake>0&&!still.matches?Math.sin(p.f*2.4)*4:0;shadow(p.x,p.z,42);const hides=G.cat.z<p.z&&Math.abs(G.cat.x-p.x)<74&&p.st!=='wind';cx.save();if(hides)cx.globalAlpha=.55;
  at0(cx,x+sh,y,0,k,c=>{c.scale(p.face,1);if(p.st==='chew'){const m=wave(t,13,.045);c.scale(1+m,1-m)}flytrap(c,{wind:'wind',hit:'hit',end:'end',rest:p.shake?'hurt':'idle'}[p.st]||(p.shake?'hurt':'idle'),t+p.x);
    // Legs are still sticking out
    if(p.st==='chew'||p.st==='hit'&&p.mouth)for(const q of[-12,2,16])curve(c,p.st==='hit'?`M124 ${-96+q}l${20+wave(t+q,22,4)} ${q*.5}`:`M${66} ${-154+q}l${24+wave(t+q,22,5)} ${q*.6+wave(t+q,17,5)}`,null,INK,5)});cx.restore();
  if(p.st==='wind')alarm(x-p.face*56*k,y-206*k);if(p.st!=='end'&&p.hp<44){const w=52,Y=y-204*k;rr(cx,x-w/2,Y,w,9,4,'#fff8ea',INK,2.5);rr(cx,x-w/2+1.5,Y+1.5,Math.max(1,(w-3)*p.hp/44),6,3,'#5f9a3f',null)}}
// A bonnet and a frilly dress over whatever he is doing. off goes from 0 to 1 while he shakes them loose
function dressUp(c,p,off,t){c.save();c.translate(0,-(p.bob||0));if(Math.abs(p.lean)>.6){c.translate(0,-44);c.rotate(p.lean*.92);c.translate(0,44)}const small=Math.abs(p.lean)>.6?0:p.lean;c.translate(0,-36);c.rotate(small);c.translate(0,36);
  c.save();c.translate(0,off*13);c.rotate(off*.12);const s=wave(t,5,2);curve(c,`M-12-79H16Q20-62 36-${20-s}Q3-${8+s} -32-${20+s}Q-18-60-12-79Z`,'#ffb3c7');c.save();for(const[x,y]of[[-8,-58],[8,-66],[4,-46],[20,-42],[-15,-38],[-2,-30],[15,-28]])el(c,x,y,3,3,'#fff',null);c.restore();for(let i=0;i<7;i++)el(c,-29+i*10.6,-17+Math.sin(i/6*3.14)*6,6.8,6.5,'#fff',INK,2.2);curve(c,'M-13-56Q3-49 21-57',null,INK,8);curve(c,'M-13-56Q3-49 21-57',null,'#e0435e',4);
  // A puffed sleeve, and then the arm in front of it again
  const[a]=p.aF,A=armsOf(p),x=A.sF,[px,py]=A.front,q=-.22*Math.max(-1,Math.min(1,(px-x+6)/16)),mx=(x+px)/2+(py+72)*q,my=(-72+py)/2-(px-x)*q;if(!A.up){rope(c,`M${x}-72Q${mx} ${my} ${px} ${py}`,'#3a3145',10);el(c,px,py,8,7.5,'#fff8ea')}el(c,x+Math.cos(a)*8,-72+Math.sin(a)*8,10,9,'#ffc9d6',INK,2.6);c.restore();
  if(off<.72){c.save();if(Math.abs(p.lean)>.6){c.translate(8,-92);c.rotate(-p.lean*.75);c.translate(-8,92)}for(const q of[-1,1])curve(c,`M${9+q*23}-112Q${9+q*22}-88 ${9+q*5}-82`,null,INK,6),curve(c,`M${9+q*23}-112Q${9+q*22}-88 ${9+q*5}-82`,null,'#e0435e',3);at0(c,9-off*16,-126-off*4,-off*.7,1.12,c=>bonnet(c,true));at0(c,10,-80,0,.72,HATS.bow);c.restore()}
  c.restore()}
function hero(c,k,t,p,G){if(G.held)return;drawFighter(c,p);if(G.doll>0&&k.st!=='down')dressUp(c,p,1-G.doll/600,t)}
function drawPoppy(p,t){if(p.st==='call')return;const[x,y]=at(p.x,p.z),st={run:p.f<6?'hit':'walk',look:p.f<20?'idle':'wind',got:'end',aww:'hurt'}[p.st];shadow(p.x,p.z,62);at0(cx,x,y,0,1.5*near(p.z),c=>{c.scale(p.dir,1);poppyRun(c,p.st==='run'&&!p.done&&Math.abs(p.x-G.cat.x)<130?'hit':st,t)})}
// Her lane is pink, and full of hearts
function pinkLane(p,t){if(p.done)return;const y=FLOOR+p.z,warn=p.st==='call'||p.st==='look'&&p.f>20;cx.fillStyle=warn&&Math.floor(p.f/12)%2?'#ff5f9a66':'#ff5f9a33';cx.fillRect(0,y-24,VIEW,48);for(let i=0;i<=VIEW/150+1;i++){const x=((i*150+p.dir*t*90)%(VIEW+150)+VIEW+150)%(VIEW+150)-60;heart(cx,x,y,1.1)}
  if(p.st==='call'){const x=p.dir>0?46:VIEW-46;at0(cx,x,y-64+wave(t,7,5),0,1.25,c=>{c.scale(p.dir,1);bonnet(c)})}}

// ---------- Pictures for the talks ----------
const say2=(c,t,x,o={},dir=1,k=.78)=>pageDot(c,t,x,94,k,o,dir);
const book=(c,x,y,rot,k,a,b,col)=>at0(c,x,y,rot,k,c=>{rr(c,-46,-62,92,124,5,col,INK,5);rr(c,-37,-53,74,106,3,null,'#ffe07a',3);say(c,a,0,-14,19,'#ffe07a');say(c,b,0,10,19,'#ffe07a');at0(c,0,36,0,.9,HATS.crown)});

SCENES.garden={after:'prince',n:'Poppy’s House',blurb:'The last letter leads across the street. The garden is very, very neat.',alt:'Polkadot at Poppy’s house',crate:'#e9b0c4',place,
things:{envelope,crowned,paper,portrait,letterBlock},
wall:(c,cam)=>place(c,cam,G.room,G.t/60,doorsOpen(G)),hero,
tips:t=>['Ants, marching in a row! And what kind of plant is that?','','Lead the bugs to the flytraps, and stay out of reach yourself.','A snake is too big to swallow. But a bite still helps!','Mice live in the dollhouse! And Poppy is home.','Everybody is here. Is that a tea party?',''],
goal:G=>G.love>=LOVE?(G.foes.some(f=>!FOES[f.k].bug)?'Catch any that are left!':'Good night, Mister Fluffy.'):G.boss?['Knock his tower down! Watch for his paw.','Hit him when he’s out of breath, or let a plant bite him!','Swipe him while he’s shouting at the others!'][G.love]:'Lead the bugs to the plant, and let it eat!',
won:G=>['Poppy’s House is clear!',`Dot caught ${G.caught.length} rodents, and the flytraps had ${G.eaten===1?'1 snack':`${G.eaten||'no'} snacks`}. Prince has a new hat.`],
back(){},
items(G,t,add){const b=G.boss,p=G.poppy;for(const q of G.traps)if(q.x>G.cam-200&&q.x<G.cam+VIEW+200){if(q.st==='wind')add(-1,()=>{const[x,y]=at(q.x+q.face*54,q.z);el(cx,x,y,58,22,'#e0435e44','#e0435e',3)});add(q.z,()=>drawTrap(q,t))}
  if(p){add(-2,()=>pinkLane(p,t));add(p.z+.2,()=>drawPoppy(p,t))}
  if(doorsOpen(G))for(const d of doorsIn(G))add(200,()=>{const X=d.x-G.cam,y=FLOOR-44+wave(t,4,5);poly(cx,[[X-16,y+20],[X+16,y+20],[X,y]],'#ffc933',INK,4)});
  if(!b)return;
  for(const l of b.lanes)add(-1,()=>{const y=FLOOR+l.z,on=l.f<84&&l.f%16<8;cx.globalAlpha=Math.min(1,(140-l.f)/30);cx.fillStyle=on?'#e0435e66':'#e0435e30';cx.fillRect(0,y-20,VIEW,40);cx.fillStyle='#fff8ea88';for(let i=0;i<VIEW/160+1;i++){const x=((i*160+l.dir*l.f*4)%(VIEW+160)+VIEW+160)%(VIEW+160)-80;poly(cx,[[x-l.dir*10,y-9],[x+l.dir*10,y],[x-l.dir*10,y+9]],'#fff8ea99',null)}cx.globalAlpha=1});
  if(b.st==='wind')add(-1,()=>{const[x,y]=at(b.x+b.face*150,b.z);el(cx,x,y,170,24,b.f%14<7?'#e0435e55':'#e0435e33',null)});
  if(b.st==='throne'&&b.swat&&b.swat<56)add(-1,()=>{const[x,y]=at(b.x,b.z);el(cx,x,y,140,46,b.swat%14<7?'#e0435e66':'#e0435e33','#e0435e',3)});
  // The third layer of the tower falls down with him
  if(b.st==='hurt'&&G.love===1&&b.f<60)for(let i=0;i<5;i++)add(b.z+1,()=>{const[x,y]=at(b.x,b.z),u=b.f/60;cx.globalAlpha=1-u*u;at0(cx,x+(i-2)*(20+u*70),y-20-Math.sin(u*3.1)*50,u*(i-2)*1.4,1,c=>letterBlock(c,-20,-20,40,'EBOOP'[i],BLOCKS[i]));cx.globalAlpha=1});
  add(b.z,()=>drawPrince(b,t))},
over(c,G,t){if(G.room!==THRONE)return;const g=c.createRadialGradient(VIEW/2,300,260,VIEW/2,300,Math.max(620,VIEW*.62));g.addColorStop(0,'#1d142000');g.addColorStop(1,'#1d142077');c.fillStyle=g;c.fillRect(-20,TOP-20,VIEW+40,EDGE-TOP+40)},
talks:[
[{s:'That plant just ate an ant! It’s a Venus flytrap. It snaps at anybody who comes close.',art:(c,t)=>{pageAt(c,30,104,1.02,c=>flytrap(c,t%2<1?'wind':'hit',t));pageDot(c,t,-170,96,.66,{lean:-.2,hurt:1,aF:[-1.1,30],aB:[-2,28]})}},
 {s:'So I don’t have to chase these bugs. I’ll just lead them to dinner.',art:(c,t)=>{const u=still.matches?.3:t*.3%1;pageAt(c,150,104,.86,c=>{c.scale(-1,1);flytrap(c,'idle',t)});pageDot(c,t,-10+u*30,96,.66,{lean:.12,lF:wave(t,9,.7),lB:-wave(t,9,.7),happy:1});for(let i=0;i<3;i++)pageAt(c,-120-i*50+u*30,96,.9,c=>BUGS.ant(c,t+i,true))}}],
// Machiavelli, The Prince: chapter 17 says it is safer to be feared than loved if you cannot be both, and chapters 17 and 19 that he must not be hated
[{who:'Prince',v:'prhello',s:'So, you came. I am Prince, the Feared. Everybody here does what I say.',art:(c,t)=>{rr(c,-300,-150,600,300,0,'#5b4a86',null);pageAt(c,0,176,1.28,c=>crowned(c,t))}},
 {s:'Machiavelli wrote that if you can’t be both, it’s safer to be feared than loved.',art:(c,t)=>{book(c,70,12,.08,1.25,'THE','PRINCE','#7a2b8c');pageDot(c,t,-120,96,.82,{aF:[-.4,38],lean:.06})}},
 {s:'He also wrote that a prince must never be hated. I think somebody skipped that page.',art:(c,t)=>{for(const[x,k,o]of[[-190,'pant',0],[-110,'pspider',1],[130,'pant',2],[205,'pspider',3]])pageAt(c,x,98,1.25,c=>{c.scale(x<0?1:-1,1);FOE_ART[k](c,{order:'court',off:o/3},t,false)});pageAt(c,10,104,.96,c=>princeFight(c,'wind',t))}}],
[{who:'Prince',v:'prdown',s:'Put me down, please. I am the Feared.',art:(c,t)=>{rr(c,-300,-150,600,300,0,'#5b4a86',null);pageAt(c,0,206,1.4,c=>{CAST.prince.draw(c,t);at0(c,0,-190,0,1.7,c=>bonnet(c,true))})}},
 {who:'Poppy',v:'popfluffy',s:'No, silly. You are Mister Fluffy!',art:(c,t)=>pageAt(c,-20,150,1.24,c=>princeFight(c,'end',t))},
 {s:'I think it suits him.',art:(c,t)=>pageDot(c,t,0,96,1,{happy:1,aF:[-.4,34]})}]],
hear:{
 snap:()=>{beep(300,90,.09,'square',.09);beep(1300,500,.05,'square',.04)},
 gulp:e=>{pop(e,'GULP!','#b5e0a4',1);beep(420,110,.22,'sine',.13);if(e.n>1&&e.n<4)tell(['','','Two! It really is hungry.','Three! Good plant.'][e.n],200)},
 spit:e=>{pop(e,'PTOO!','#d9e36b');beep(200,700,.12,'square',.05)},
 wilt:e=>{pop(e,'WILTED!','#b5e0a4',1);burst(e,12,'#6fae45');beep(520,90,.5,'triangle',.08)},
 poppy:()=>{bossSay('popkitty');tell('Somebody wants to play dress-up! Get out of the pink lane.',230);[784,988,880].forEach((f,i)=>beep(f,f,.12,'sine',.06,i*.13))},
 patter:()=>beep(210,130,.05,'triangle',.07),spotted:e=>{bossSay('popthere');pop(e,'KITTY!','#ff9fb8',1);tell('She’s looking for Dot. Keep moving!',150);beep(660,1100,.16,'sine',.07)},
 grabbed:e=>{bossSay('popgot');pop(e,'GOTCHA!','#ff9fb8',1);for(let i=0;i<8;i++)burst({x:e.x+(Math.random()-.5)*90,z:e.z,y:e.y},1,'#ff9fb8',{star:1});[660,784,988,1175].forEach((f,i)=>beep(f,f,.12,'sine',.07,i*.1));tell('Oh no. Doll clothes.',150)},
 dressed:()=>{barks.at=-999;tell(`He’s slower in a dress. ${touchy?'Jump and swipe':'Jump (Space) and swipe (J)'} to shake it off!`,300)},
 loosen:e=>{for(let i=0;i<2;i++)burst(e,1,i?'#ff9fb8':'#fff',{});beep(700,500,.06,'triangle',.05)},
 undressed:e=>{barks.at=-999;pop(e,'FREE!','#b5e0a4',1);burst(e,12,'#ff9fb8');burst(e,6,'#ffffff');[520,780].forEach((f,i)=>beep(f,f,.1,'square',.05,i*.09))},
 aww:()=>{bossSay('popaww');beep(520,330,.4,'sine',.06)},
 row:()=>{for(let i=0;i<6;i++)beep(160,120,.05,'square',.04,i*.12)},send:e=>{if(e.n===0||e.n===1)bossSay(e.n?'prfast':'prsend');tell(e.n?'':'Here they come, in a row. Get out of their lane, or jump!',260)},
 blocks:e=>{burst(e,4,'#ffc933');beep(330,150,.09,'square',.07)},layer:e=>{shakeT=12;burst(e,16,'#ff9fb8');pop(e,'CRASH!','#ffc933',1);beep(160,50,.28,'square',.08);tell('One row less! Mind his paw.',200)},
 tumble:e=>{bossSay('prfall');shakeT=16;burst(e,24,'#ffc933');pop(e,'TIMBER!','#ffc933',1);beep(200,40,.5,'square',.09)},
 guards:()=>{bossSay('prguard');tell('He’s hiding behind them. Hit him when he’s out of breath, or let a plant bite him!',420)},nextup:()=>bossSay('prnext'),
 court:()=>{bossSay('prstay');tell('They’re all so scared of him. Swipe him while he’s shouting at them!',420)},
 scold:()=>{if(!G.scolds){G.scolds=1;bossSay('prscold')}beep(300,210,.3,'sawtooth',.05)},shield:e=>{pop(e,e.by?'BLOCKED!':'TOO QUICK!','#cdbcf0');beep(300,240,.08,'square',.05)},
 pounced:()=>beep(260,620,.2,'sawtooth',.035),prow:e=>{pop(e,'REOW!','#ff9fb8',1);beep(760,240,.26,'sawtooth',.05)},yeow:e=>{bossSay('prbite');pop(e,'CHOMP!','#b5e0a4',1);tell('The plant got him! Good plant.',200)},
 leave:e=>{pop(e,'BYE!','#d9e36b');beep(500,1200,.18,'triangle',.05)},alone:()=>{bossSay('pralone');tell('...Nobody is left.',130)},newkitty:()=>{bossSay('popnew');tell('That wasn’t for Dot!',170);[784,988,880].forEach((f,i)=>beep(f,f,.12,'sine',.06,i*.13))},
 crowned:e=>{bossSay('popgot');pop(e,'GOTCHA!','#ff9fb8',1);for(let i=0;i<4;i++)burst(e,4,'#ff9fb8',{star:1});[660,784,988,1175,1319].forEach((f,i)=>beep(f,f,.14,'sine',.07,i*.1))},
 fork:e=>{tell(['The greenhouse door is open. Stand in front of it and push up.','A cat flap! How civilized. Push up to go in.','“Keep out.” That must be the place.'][e.n]||'',1e9);[660,880].forEach((f,i)=>beep(f,f,.12,'square',.04,i*.12))},hole:()=>beep(320,90,.4,'sine',.09),
 room:e=>tell(['','It’s warm in here, and something is chewing.','Poppy’s playroom! Tread softly.','A throne room, made of toys.'][e.n]||'',300),
 roll:()=>beep(160,420,.5,'sawtooth',.035)},
barks:['Everything here is so tidy. It makes my whiskers itch.','Even the ants walk in straight lines here.'],
foeBarks:{dressed:['I am choosing to wear this.','It has pockets. I will allow it.','Not a word, anybody.'],undressed:['We will never speak of this.','Pink was never my color.']},
shouts:{prsend:['prince','You, you and you. Get him!'],prfast:['prince','Faster! Do not make me come down there.'],prfall:['prince','My throne!'],prguard:['prince','Stand in front of me. All of you!'],prnext:['prince','Next!'],prbite:['prince','Let go of my tail!'],prstay:['prince','Nobody leaves. That is an order!'],prscold:['prince','Stop shaking! He is the one who should be shaking!'],pralone:['prince','Hello? Anybody?'],
 popkitty:['poppy','Kitty! Where are you, kitty?'],popthere:['poppy','There you are!'],popgot:['poppy','Oh, you look so pretty!'],popaww:['poppy','Aww. Come back, kitty!'],popnew:['poppy','Oh! A new kitty!']}};
})();
