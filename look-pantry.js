// How Grandma's Pantry looks and sounds. Its rules are in rules-pantry.js, and scenes.js says what every part is for.
"use strict";
(()=>{
const RULE=STAGES.pantry,label=(c,s,x,y,size,col=INK)=>{c.fillStyle=col;c.font=`800 ${size}px Grandstander,sans-serif`;c.textAlign='center';c.fillText(s,x,y)};
const puffs=(c,t,x,y,n=3,up=60,k=1)=>{if(still.matches)return;for(let i=0;i<n;i++){const q=(t*.32+i/n)%1;c.globalAlpha=.55*Math.sin(q*Math.PI);el(c,x+Math.sin(q*5+i*2)*9*k,y-q*up,(6+q*11)*k,(5+q*8)*k,'#fff',null)}c.globalAlpha=1};
// ---------- Things in the pantry ----------
const JAM=['#e0435e','#f0a03c','#8cc05c','#8d6bd1','#e8c08a'];
function glass(c,x,y,w,h,col,word,full=.78){rr(c,x-w/2,y-h,w,h,9,'#eef8f5',INK,4);c.save();c.beginPath();c.roundRect(x-w/2+2,y-h+2,w-4,h-4,8);c.clip();c.fillStyle=col;c.fillRect(x-w/2,y-h*full,w,h);c.restore();rr(c,x-w/2+5,y-h+9,5,h*.5,3,'#ffffffaa',null);rr(c,x-w/2-3,y-h-8,w+6,12,4,'#c98d4c',INK,3.5);if(word){rr(c,x-w/2+4,y-h*.55,w-8,17,3,'#fff8ea',INK,2.4);label(c,word,x,y-h*.55+13,Math.min(13,(w-10)/word.length*1.55))}}
// One lonely pickle, saved for a special day
const lastPickle=(c,x,y)=>{glass(c,x,y,50,66,'#dcefc0','',.8);el(c,x+2,y-18,7,15,'#6f9a3f',INK,2.5,.5);rr(c,x-30,y+3,60,15,3,'#fff8ea',INK,2.4);label(c,'LAST ONE',x,y+15,11)};
const shelf=(c,x,y,w)=>{rr(c,x-w/2,y,w,13,3,'#a8683c',INK,4);for(const k of[-1,1])curve(c,`M${x+k*(w/2-26)} ${y+13}v18q0 9 ${-k*14} 9`,null,INK,6)};
function pie(c,t,bite){el(c,0,-3,62,12,'#c3ccd6');curve(c,'M-56-6Q-52-40 0-42Q52-40 56-6Z','#e6a955');curve(c,'M-34-32L24-9M-10-39L46-14M34-32L-24-9M10-39L-46-14',null,'#b9742f',5);for(let i=0;i<9;i++)el(c,-56+i*14,-8,9,7,'#f0bf72',INK,2.6);// A slice is missing: the filling shows
if(bite){curve(c,'M18-40Q44-36 54-14L20-17Z','#a3324a',INK,3.4);curve(c,'M24-34L30-22M36-31L40-20',null,'#d9566e',4)}puffs(c,t,0,-48,3,64)}
function windowPie(c,x,t){const glassy='#bfe3f0';rr(c,x-92,66,184,140,6,glassy,INK,6);c.save();c.beginPath();c.rect(x-89,69,178,134);c.clip();el(c,x+44,104,18,18,'#fff0b8',null);curve(c,`M${x-100} 206Q${x-40} 150 ${x+10} 182T${x+100} 170V210H${x-100}Z`,'#8fc06a',null);c.restore();curve(c,`M${x} 66V206M${x-92} 128H${x+92}`,null,INK,4.5);
  // Checked curtains that move a little
  for(const k of[-1,1]){const s=wave(t,1.4+k*.1,4);curve(c,`M${x+k*98} 60H${x+k*30}Q${x+k*(40+s)} 120 ${x+k*(84+s*.5)} 158L${x+k*98} 160Z`,'#f08a7c',INK,4);curve(c,`M${x+k*80} 64Q${x+k*82} 110 ${x+k*(88+s*.4)} 150M${x+k*56} 64Q${x+k*62} 104 ${x+k*(74+s*.6)} 142`,null,'#fff4dc',4)}
  curve(c,`M${x-112} 57H${x+112}`,null,INK,8);rr(c,x-112,204,224,14,4,'#fff4dc',INK,4);pageAt(c,x-8,206,.92,c=>pie(c,t))}
// A rail with pans that swing, and one gap
const PANS=[(c)=>{el(c,0,48,30,28,'#4b4a58');el(c,0,48,21,19,'#5f5e6e',null)},c=>{curve(c,'M-26 34H26V58Q24 72 0 72T-26 58Z','#c97a4a');curve(c,'M-26 42H26',null,'#e6a27a',4)},c=>{el(c,0,44,20,18,'#dfe7ee');for(let i=0;i<9;i++)el(c,-10+i%3*10,37+Math.floor(i/3)*7,1.7,1.7,INK,null)},c=>curve(c,'M-7 30Q-20 66 0 74Q20 66 7 30M0 30V74',null,'#8b98a6',4)];
function panRail(c,x,t){curve(c,`M${x-170} 92H${x+170}`,null,INK,11);curve(c,`M${x-170} 92H${x+170}`,null,'#c98d4c',5);for(let i=0;i<6;i++){const X=x-140+i*56;if(i===3){curve(c,`M${X} 92v14`,null,INK,4);rr(c,X-23,112,46,28,3,'#fff8ea',INK,3);label(c,'GONE',X,124,11);label(c,'ROLLING',X,135,9);continue}at0(c,X,94,wave(t+i*1.7,1.5,.06),1,c=>{curve(c,'M0 0V34',null,INK,9);curve(c,'M0 0V34',null,i%2?'#b9c4d0':'#8a5232',4);PANS[i%4](c)})}}
// She counts her cookies every day. There is one less on every board
function board(c,x,n){rr(c,x-66,FLOOR-190,132,138,5,'#b97a4a',INK,5);rr(c,x-57,FLOOR-181,114,120,3,'#3f5a50',INK,3);label(c,'COOKIES',x,FLOOR-160,17,'#fff8ea');for(let i=0;i<2;i++){label(c,144-n+1-i,x,FLOOR-134+i*26,20,i?'#ffe07a':'#cfe0d6');if(!i)curve(c,`M${x-24} ${FLOOR-138}L${x+24} ${FLOOR-144}`,null,'#ff9d85',4)}label(c,'WHO?!',x,FLOOR-76,22,'#ff9d85');for(const k of[-1,1])curve(c,`M${x+k*50} ${FLOOR-54}L${x+k*62} ${FLOOR-6}`,null,INK,9)}
function stove(c,x,t){rr(c,x-120,FLOOR-168,240,166,8,'#f6efe2',INK,5);rr(c,x-120,FLOOR-168,240,34,6,'#d9e3e6',INK,4);for(let i=0;i<5;i++){el(c,x-88+i*44,FLOOR-151,10,10,'#e0435e',INK,3);curve(c,`M${x-88+i*44} ${FLOOR-151}l${i*3-6}-7`,null,'#fff',3)}rr(c,x-84,FLOOR-118,168,88,10,'#4a3a3c',INK,5);rr(c,x-72,FLOOR-106,144,64,8,'#ffb347',null);for(let i=0;i<4;i++)pageAt(c,x-50+i*34,FLOOR-52,.75,c=>{curve(c,'M-15 0Q-18-30 0-31T15 0Z','#e6a955',INK,3)});curve(c,`M${x-66} ${FLOOR-126}H${x+66}`,null,INK,8);curve(c,`M${x-66} ${FLOOR-126}H${x+66}`,null,'#b9c4d0',3.5);
  // The lid hops on the boiling pot
  const hop=Math.max(0,wave(t,9,5)),X=x-40,Y=FLOOR-170;rr(c,X-44,Y-56,88,58,8,'#e0435e',INK,5);for(const k of[-1,1])curve(c,`M${X+k*44} ${Y-40}q${k*14} 4 0 14`,null,INK,5);puffs(c,t,X+30,Y-62,3,54);at0(c,X,Y-56-hop,hop*.012,1,c=>{curve(c,'M-48 0Q-40-17 0-18T48 0Z','#c4344c',INK,4.5);el(c,0,-21,7,6,'#ffc933',INK,3)});
  curve(c,`M${x+34} ${Y}V${Y-22}Q${x+34} ${Y-40} ${x+60} ${Y-40}T${x+88} ${Y-22}V${Y}Z`,'#7fb2e5',INK,4.5);curve(c,`M${x+88} ${Y-24}l22-12`,null,INK,9);curve(c,`M${x+88} ${Y-24}l22-12`,null,'#7fb2e5',4)}
// Grandma knows her cat
function fridge(c,x,t){rr(c,x-84,FLOOR-296,168,290,14,'#bfe0d4',INK,5);curve(c,`M${x-84} ${FLOOR-200}H${x+84}`,null,INK,4);for(const y of[-228,-176])rr(c,x-72,FLOOR+y,9,y===-228?20:44,4,'#dfe7ee',INK,3);at0(c,x+16,FLOOR-160,.05,1,c=>{rr(c,-48,-14,96,86,2,'#fff8ea',INK,3);label(c,'DO NOT OPEN.',0,6,12);label(c,'THIS MEANS',0,24,12);label(c,'YOU, DOT.',0,40,14,'#e0435e');heart(c,0,58,.62);el(c,0,-12,6,6,'#e0435e',INK,2.5)});for(let i=0;i<4;i++)at0(c,x-34+i*26,FLOOR-252+(i%2)*9,.2*(i%2?1:-1),1,c=>label(c,'CATS'[i],0,8,25,['#e0435e','#4b86b4','#e09a1f','#6f9a3f'][i]));
  for(let i=0;i<4;i++)curve(c,`M${x-62+i*5} ${FLOOR-60}l5 26`,null,'#8fb8aa',3)}
function spices(c,x){for(let r=0;r<2;r++){shelf(c,x,150+r*74,210);for(let i=0;i<5;i++){const X=x-80+i*40,Y=150+r*74;rr(c,X-13,Y-36,26,36,4,JAM[(i+r*2)%5],INK,3.4);rr(c,X-11,Y-45,22,11,3,'#dfe7ee',INK,3);rr(c,X-11,Y-26,22,14,2,'#fff8ea',null);curve(c,`M${X-7} ${Y-19}h${8+i%3*3}`,null,INK,2)}}rr(c,x-58,256,116,24,3,'#fff8ea',INK,3);label(c,'TOO MANY PEPPERS',x,273,12)}
const garlic=(c,x,t)=>at0(c,x,64,wave(t,1.2,.04),1,c=>{curve(c,'M0 0V132',null,INK,5);for(let i=0;i<5;i++){const k=i%2?1:-1;curve(c,`M${k*3} ${26+i*24}q${k*24} 4 ${k*18} 18q${-k*10} 12 ${-k*22} 2Z`,'#fff4e6',INK,3)}});
const flourSack=(c,x,t)=>{curve(c,`M${x-46} ${FLOOR-4}Q${x-58} ${FLOOR-70} ${x-38} ${FLOOR-96}H${x+38}Q${x+58} ${FLOOR-70} ${x+46} ${FLOOR-4}Z`,'#f8f1e2',INK,4.5);curve(c,`M${x-40} ${FLOOR-94}l-6-14l20 6l24-7l24 7l18-6l-4 14Z`,'#ece0c6',INK,4);label(c,'FLOUR',x,FLOOR-52,19,'#4b86b4');for(const[a,b]of[[-20,-30],[-6,-22],[10,-32],[24,-24]])el(c,x+a,FLOOR+b,3.4,2.6,'#cbb892',null);el(c,x+64,FLOOR+2,44,8,'#fffaf0',null)};
const secret=(c,x)=>at0(c,x,218,-.04,1,c=>{rr(c,-62,-46,124,92,4,'#fff8ea',INK,4);label(c,'SECRET RECIPE',0,-26,13,'#e0435e');curve(c,'M-48-18H48',null,'#e0435e',2.4);label(c,'1. BUTTER',0,-1,13);label(c,'2. MORE BUTTER',0,16,13);label(c,'3. HIDE THIS',0,33,13)});
const jarsRow=(c,x,y)=>{shelf(c,x,y,250);glass(c,x-92,y,52,62,JAM[0],'JAM');glass(c,x-32,y,56,74,JAM[1],'HONEY');lastPickle(c,x+34,y);glass(c,x+94,y,54,58,JAM[3],'JAM 2')};
const PARTS=[(c,x,t)=>{windowPie(c,x-90,t);jarsRow(c,x+150,176)},(c,x,t,n)=>{panRail(c,x-60,t);board(c,x+20,n);flourSack(c,x-130)},(c,x,t)=>{stove(c,x-80,t);secret(c,x+130)},(c,x,t)=>{spices(c,x-70);garlic(c,x+80,t);flourSack(c,x+170)},(c,x,t)=>{fridge(c,x-90,t);jarsRow(c,x+130,196)}];
const PART=580;
// ---------- The pantry ----------
function pantryWall(c,cam,t=0){const a=cam*.92;c.fillStyle='#f6dca6';c.fillRect(0,-60,VIEW,FLOOR+60);for(let i=Math.floor(a/46);i<=(a+VIEW)/46;i++)if(i%2){c.fillStyle='#f2d398';c.fillRect(i*46-a,-60,46,FLOOR+60)}
  // Wooden boards along the bottom of the wall
  c.fillStyle='#dca66b';c.fillRect(0,FLOOR-84,VIEW,84);for(let i=Math.floor(a/38);i<=(a+VIEW)/38;i++)curve(c,`M${i*38-a} ${FLOOR-82}V${FLOOR-10}`,null,'#c48a50',2.5);rr(c,-10,FLOOR-94,VIEW+20,13,2,'#b97a4a',INK,3.5);
  for(let i=Math.floor((a-420)/PART);i<=(a+VIEW+420)/PART;i++){const x=i*PART+290-a;c.save();c.lineCap='round';PARTS[((i%5)+5)%5](c,x,t,i+1);c.restore()}
  // Tiles
  const y0=FLOOR-8,X=(x,y)=>VIEW/2+(x-cam-VIEW/2)*(1+(y-y0)*.0012);c.fillStyle='#f4e4c8';c.fillRect(0,y0,VIEW,EDGE-y0+4);let y=y0;for(let r=0;y<EDGE;r++){const Y=y+24+r*9;c.fillStyle='#d98f6c';for(let i=Math.floor((cam-160)/92);i<=(cam+VIEW+160)/92;i++)if((i+r)%2){c.beginPath();c.moveTo(X(i*92,y),y);c.lineTo(X(i*92+92,y),y);c.lineTo(X(i*92+92,Y),Y);c.lineTo(X(i*92,Y),Y);c.fill()}y=Y}
  c.fillStyle='#fff4dc66';c.fillRect(0,y0,VIEW,EDGE-y0);c.fillStyle='#00000022';c.fillRect(0,y0,VIEW,12);
  // Flour, with small prints in it
  for(let i=Math.floor(cam/210)-1;i<=(cam+VIEW)/210+1;i++){const z=30+hash(i+40)*(EDGE-FLOOR-70),x=scatter(cam,i*210+hash(i)*120,z),Y=FLOOR+z;if(hash(i+7)>.45){el(c,x,Y,46+hash(i)*30,9+hash(i+2)*5,'#fffdf5cc',null);for(let k=0;k<4;k++)el(c,x-26+k*17,Y+(k%2?3:-3),3.6,2.4,'#d9b48a',null)}else for(let k=0;k<3;k++)el(c,x+k*13,Y+k%2*5,3.4,2.3,'#b97a4a88',null)}}
// ---------- The counter, the soup and the cookie jar ----------
function counter(c,G,t){const X=RULE.EDGE_X-G.cam;if(X>VIEW+40)return;const top=FLOOR-RULE.TOP_Y,front=FLOOR+DEPTH-RULE.TOP_Y,W=VIEW-X+80;el(c,X+20,FLOOR+DEPTH,60,9,'#2b1d3333',null);rr(c,X+10,front,W,RULE.TOP_Y,4,'#8fc4c0',INK,5);for(let i=0;i<4;i++){rr(c,X+34+i*150,front+24,126,RULE.TOP_Y-38,5,'#a9d6d1',INK,4);el(c,X+142+i*150,front+56,6,6,'#ffc933',INK,3)}
  poly(c,[[X-12,top],[X+W,top],[X+W,front+14],[X-12,front+14]],'#e8bd84',INK,5);curve(c,`M${X-10} ${front}H${X+W}`,null,'#b97a4a',3);for(let i=0;i<5;i++)curve(c,`M${X+20+i*70} ${top+16+i%3*30}q24-5 46 0`,null,'#d3a066',3);el(c,X+120,top+DEPTH*.72,46,9,'#fffaf0',null)}
// The pot tips over the edge, and stands up again. Its left foot stays where it is
function soupPot(c,G,x,y,t){const b=G.boss,q=b.st==='tip'?Math.min(1,b.f/RULE.TIP)-Math.max(0,(b.f-RULE.TIP)/16):0,shaky=b.st==='tip'&&b.f<RULE.TIP&&!still.matches?Math.sin(b.f*1.3)*.02:0;c.save();c.translate(x-46,y);c.rotate(-1.15*q*q+shaky);c.translate(46,0);rr(c,-46,-76,92,76,9,'#8e9bab',INK,5);for(const k of[-1,1])curve(c,`M${k*46}-56q${k*15} 4 0 17`,null,INK,5.5);el(c,0,-76,46,10,'#f29a3c',INK,4.5);el(c,-12,-77,7,4,'#ffcf6b',null);el(c,16,-75,6,3.5,'#6f9a3f',null);label(c,'SOUP',0,-28,20,'#fff8ea');c.restore();if(q<.2)puffs(c,t,x,y-86,3,50);if(q>.6){curve(c,`M${x-92} ${y-28}Q${x-122} ${y} ${x-120} ${y+RULE.TOP_Y}H${x-70}Q${x-74} ${y+10} ${x-52} ${y-6}Z`,'#f29a3c',INK,4)}}
// One long ridge from the back of the floor to the front: many small breaking waves in a row. list = the points along it that are behind Dot, or in front of him
function soupWave(c,list,last,f){const grow=Math.min(1,f/10),go=still.matches?0:f*.2,ridge=list.map(([x,y,i])=>{const h=(40+Math.sin(go+i*1.1)*4)*grow;return{x,y,h,i}});
  // One breaking wave after another, from the back of the floor to the front: a round back, a curl that leans the way it goes, and foam
  for(const{x,y,h,i}of ridge){if(i%3)continue;c.save();c.translate(x,y+4);c.scale(1,h/40);curve(c,'M70 2C44 2 34-14 20-32C10-46-14-50-30-38C-40-30-42-18-36-12C-32-20-22-22-16-14C-10-6-20 0-34 2Z','#f29a3c',INK,4.5);curve(c,'M46-4C34-10 26-24 14-34C4-41-10-42-20-36',null,'#ffcf83',5);curve(c,'M-36-12C-42-18-40-30-30-38C-22-44-12-46-4-44',null,'#fff1d0',6);if(i%2)el(c,14,-16,6.5,4.5,i%4===3?'#ff7043':'#8cc05c',INK,2.2);else rr(c,2,-22,11,7,2,'#ffe08a',INK,2.2);c.restore()}}
const noHat={...CHEF,hat:()=>{}},crumbs=(c,n)=>{for(let i=0;i<n;i++)el(c,Math.cos(i*2.4)*(12+i*5),Math.sin(i*2.4)*(3+i*1.1),4-i%3,2.6-i%3*.5,i%2?'#d98a49':'#b9742f',INK,1.6)};
// The jar without its lid, on its side. Nothing in it but crumbs
const emptyJar=c=>{c.save();c.translate(0,-40);c.rotate(-1.42);c.translate(0,40);curve(c,'M-48-78C-74-60-70-2-44 0H44C70-2 74-60 48-78Z','#7fc4d8');el(c,0,-79,48,13,'#3d6f80',INK,4.5);rr(c,-41,-52,82,25,6,'#fff4dc',INK,2.4);label(c,'COOKIES',0,-34,17);c.restore();c.save();c.translate(-96,2);crumbs(c,8);c.restore()};
const lid=c=>{rr(c,-56,-13,112,14,7,'#4f9bb5',INK,3.5)};
const steamy=(c,t)=>{for(const k of[-1,1])for(let i=0;i<2;i++){const q=(t*1.6+i*.5)%1;c.globalAlpha=1-q;el(c,k*(34+q*30),-112-q*14,6+q*7,5+q*6,'#fff',INK,2)}c.globalAlpha=1};
function drawChef(c,G,t){const b=G.boss,st=b.st,[x,y0]=at(b.x,b.z),k=1;
  if(st==='end'){shadow(b.x,b.z,60);const poof=Math.min(1,b.f/34);pageAt(c,x+92,y0-14,.94,emptyJar);pageAt(c,x-86,y0+10,.8,lid);el(c,x,y0+4,92,15,'#fffaf0',null);at0(c,x,y0,0,1.16,c=>{c.scale(-1,1);upright(c,CHEF,'end',t)});if(poof<1)for(let i=0;i<9;i++){const a=i*TAU/9;c.globalAlpha=.9*(1-poof);el(c,x+Math.cos(a)*(30+poof*110),y0-26+Math.sin(a)*(12+poof*40),26+poof*20,22+poof*14,'#fffdf5',null)}c.globalAlpha=1;return}
  const falls=st==='fall',y=y0-RULE.TOP_Y*(falls?Math.max(0,1-(b.f/26)**2):1),rage=st==='hurt'&&b.f>26,hop=rage&&!still.matches?Math.abs(Math.sin(b.f*.26))*11:0,tilt=st==='teeter'?-.05-Math.sin(b.f*.19)*.09-Math.max(0,b.f-50)*.012:falls?-.5-b.f*.045:rage&&!still.matches?Math.sin(b.f*.52)*.035:0;
  if(!falls)el(c,x,y+2,62,11,'#2b1d3333',null);c.save();c.translate(x,y);c.scale(k,k);c.translate(-44,0);c.rotate(tilt);c.translate(44,0);jar(c);c.translate(0,-88-hop);c.scale(-.92,.92);
  const struck=st==='hurt'&&b.f<46,pose=st==='hurt'?rage?'wind':'hurt':st==='teeter'?b.f%24<12?'hurt':'wind':falls?'hurt':st==='tip'?b.f<RULE.TIP*.6?'wind':'hit':st==='call'?'hit':st;upright(c,struck?noHat:CHEF,pose,t);
  // Her hat goes up, and comes down again where it belongs
  if(struck){const q=b.f/46;at0(c,5-Math.sin(q*Math.PI)*16,-90-Math.sin(q*Math.PI)*74,Math.sin(q*TAU)*.7,1,c=>toque(c,24));if(b.f<30)at0(c,24,-92,.2,.8,c=>splat(c,0,0,.8))}
  if(rage)steamy(c,t);c.restore();
  if(st==='wind'&&b.held){const q=Math.min(1,b.f/16),r=RULE.FOOD[b.held].r/28;at0(c,x-14,y-232*k+(1-q)*60,b.f*.03,q*r*1.05,FOODS[b.held]);alarm(x-74,y-196)}
  if(st==='tip'&&b.f<RULE.TIP)alarm(x-74,y-150);if(st==='teeter')sweat(c,t,x,y-190)}
// ---------- The cooks ----------
const POSE={come:'idle',wind:'wind',lunge:'hit',rest:'idle',hurt:'hurt',fall:'hurt',dizzy:'end',caught:'end'},bare={...COOKS.pot,hat:()=>{},high:1.7};
const poseFor=(f,walk)=>f.st==='come'&&walk?'walk':POSE[f.st]||'idle';
FOE_ART.cook_pin=(c,f,t,walk)=>{if(f.scared&&!still.matches)c.translate(Math.sin(t*44)*1.7,0);upright(c,COOKS.pin,f.scared&&f.st==='come'?'idle':poseFor(f,walk),t);if(f.scared&&f.st==='come')sweat(c,t,2,-112)};
FOE_ART.cook_pan=(c,f,t,walk)=>upright(c,COOKS.pan,poseFor(f,walk),t);
// Up and down goes the knife. When it is tired, it leans forward and pants
FOE_ART.cook_knife=(c,f,t,walk)=>{const tired=f.st==='rest';if(tired){c.translate(0,Math.abs(Math.sin(t*7))*3);c.scale(1,.96)}upright(c,COOKS.knife,f.st==='lunge'?(f.f-1)%RULE.CHOP<12?'hit':'wind':poseFor(f,walk),t);if(tired)sweat(c,t,4,-108)};
FOE_ART.cook_pot=(c,f,t,walk)=>upright(c,f.hat?COOKS.pot:bare,poseFor(f,walk),t);
FOE_ART.cook_roll=(c,f,t,walk)=>{const busy=f.food&&(f.st==='come'||f.st==='wind');upright(c,COOKS.roll,busy?walk||f.st==='wind'?'push':'idle':poseFor(f,walk),t);if(!busy)return;const r=RULE.FOOD[f.food].r/28/FOES.cook_roll.size,x=f.st==='wind'?42+Math.min(1,f.f/30)*-6:60;el(c,x,1,26*r,5,'#2b1d3322',null);at0(c,x,-28*r,walk&&!still.matches?t*5:0,r,FOODS[f.food])};
FOE_ART.sugar_ant=(c,f,t,walk)=>{BUGS.ant(c,t,walk,f.st==='wind');at0(c,-12,-31+(walk?wave(t,14,2):0),-.12,1,c=>{rr(c,-9,-9,18,17,2.5,'#fff',INK,2.6);curve(c,'M-4-4h4M2 3h3',null,'#cfd8e6',2)})};
function drawFood(c,q,t){const [x,y]=at(q.x,q.z,q.y),r=RULE.FOOD[q.k].r;shadow(q.x,q.z,r,q.y);if(q.back&&!still.matches)for(let i=1;i<4;i++){c.globalAlpha=.32-i*.08;at0(c,x-Math.sign(q.vx)*i*19,y-r,0,r/28,c=>el(c,0,0,27,27,'#fff7c9',null));c.globalAlpha=1}
  at0(c,x,y-r,still.matches?0:q.x/r,r/28,FOODS[q.k]);if(!q.back&&!q.y&&(G.wave===1||G.boss&&G.love===0)){const m=y-r*2-26+wave(t,6,4);poly(c,[[x-12,m],[x+12,m],[x,m+16]],'#ffc933',INK,3.5)}}
const dotIn=(c,t,x,o={},dir=1,k=.78)=>pageDot(c,t,x,94,k,o,dir),pinMice=(c,t,x,y,s)=>{for(const[a,b]of[[62,-26],[70,0],[34,-13],[36,8],[0,0]])pageAt(c,x+a*s*1.6,y+b*s*1.2,s,c=>{c.scale(-1,1);upright(c,COOKS.pin,'idle',t+a)})};

// ---------- Grandma's secret snacks ----------
const tag=(c,s,x,y,z,col,line=INK)=>{c.font=`800 ${z}px Grandstander,Figtree,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';if(line){c.strokeStyle=line;c.lineWidth=z*.28;c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)};
const TREAT={
oreos:c=>{rr(c,-46,-21,92,42,8,'#2f6fc0',INK,4);for(const x of[-46,40])rr(c,x,-21,6,42,2,'#9fc4ee',INK,2);tag(c,'OREOS',-4,-4,19,'#fff');for(const x of[20,31]){rr(c,x-8,9,16,5,2,'#3a2620',INK,2);rr(c,x-7,13,14,3.5,1,'#fff',null);rr(c,x-8,16,16,5,2,'#3a2620',INK,2)}},
mms:c=>{poly(c,[[-36,-24],[36,-24],[32,24],[-32,24]],'#7a4a2c',INK,4);tag(c,'M&Ms',0,-5,21,'#fff');[['#e0432f',-20,14],['#ffc933',-4,16],['#58a84b',11,14],['#3f7fd0',25,17]].forEach(([k,x,y])=>el(c,x,y,7,6,k,INK,2.4))},
cookies:c=>{for(const[x,y,r]of[[-25,8,.3],[25,9,-.4],[0,-6,0]]){c.save();c.translate(x,y);c.rotate(r);el(c,0,0,23,20,'#e08a35',INK,4);el(c,-5,-7,11,6,'#f0a95a',null);for(const[a,b]of[[-11,2],[-2,-8],[9,-4],[3,7],[-6,11],[13,6]])el(c,a,b,3.6,3.2,'#4a2a1c',null);c.restore()}curve(c,'M0-26q0-7 5-9',null,'#4f8a2f',4)},
dove:c=>{rr(c,-44,-25,88,50,9,'#5a3324',INK,4);rr(c,-44,-25,88,12,6,'#c9a063',INK,3);tag(c,'Dove',0,0,22,'#fff3dc');for(const x of[-26,0,26]){poly(c,[[x-14,18],[x-8,14],[x-8,24]],'#c9a063',INK,2);poly(c,[[x+14,18],[x+8,14],[x+8,24]],'#c9a063',INK,2);rr(c,x-9,12,18,13,4,'#e9c98f',INK,2.4)}}};
const HIDE={
oreos:c=>{rr(c,-27,-70,54,74,4,'#cdb184',INK,4.5);rr(c,-27,-58,54,26,0,'#7c6a4a',INK,3);tag(c,'BRAN',0,-44,18,'#fff8ea');el(c,0,-15,15,9,'#fff8ea',INK,3);for(const x of[-6,2,8])el(c,x,-17,2.6,2,'#a9854d',null)},
mms:c=>{rr(c,-35,-42,70,46,10,'#8fa3b5',INK,4.5);for(const x of[-42,42])rr(c,x-7,-32,14,10,4,'#5f7183',INK,3);rr(c,-39,-50,78,11,5,'#aebfce',INK,4);el(c,0,-55,7,5,'#5f7183',INK,3);rr(c,-24,-34,8,24,4,'#c8d5e0',null)},
cookies:c=>{curve(c,'M-32 4Q-40-30-24-58Q0-50 24-58Q40-30 32 4Z','#fbf3df',INK,4.5);curve(c,'M-24-58Q-32-70-18-72Q0-64 18-72Q32-70 24-58Q0-50-24-58Z','#efe2c2',INK,4);tag(c,'FLOUR',0,-28,17,'#3f7fb0','#fff')},
dove:c=>{rr(c,-28,-52,56,56,6,'#8a5a9c',INK,4.5);rr(c,-31,-62,62,13,5,'#d9c3e3',INK,4);rr(c,-28,-40,56,24,0,'#fff3dc',INK,3);tag(c,'PRUNES',0,-27,13.5,'#6a3f7d',null)}};
const GRUMBLES=['How long is this going to take? I have bread in the oven!','Can we hurry? I have to check on my bread.','Do you smell that? Something is burning.','My bread! It was going to be PERFECT!'];
SCENES.pantry={after:'chef',n:'Grandma’s Pantry',blurb:'A whole kitchen full of cooks, and a cookie thief on the loose.',alt:'Polkadot in Grandma’s pantry',crate:'#e0b57c',
wall:(c,cam,t)=>pantryWall(c,cam,t??(typeof G==='undefined'||!G?0:G.t/60)),
tips:t=>[`They are only brave together. ${t?'Tap Pounce':'Press K'} and land right in the middle!`,'Net a whole heap at once!','A frying pan! Get behind it, or wait until it swings.','They’re standing there like bowling pins...','Three chops, and then it needs a rest.','Tomatoes splat. Cheese bounces!',''],
goal:G=>G.love>=LOVE?'Catch any that are left!':G.boss?'Swipe her food back at her!':'Swipe the food back!',
won:G=>['The pantry is clear!',`Dot caught ${G.caught.length} rodents, and nobody has touched the pie. Almost nobody.`],
back(c,G,t){counter(c,G,t)},
items(G,t,add){for(const q of G.treats)add(q.z+.1,()=>{const[x,y]=at(q.x,q.z),k=Math.min(1,q.f/16),up=still.matches?1:1-(1-k)**3+Math.sin(k*Math.PI)*.25;cx.globalAlpha=Math.min(1,(170-q.f)/20);at0(cx,x,y-26-up*44,still.matches?0:wave(t,4,.07),.5+k*.7,TREAT[q.k]);cx.globalAlpha=1});for(const q of G.food)add(q.fly?DEPTH*.4:q.z,()=>drawFood(cx,q,t));
  const s=G.soup;if(s){add(-1,()=>{const[x]=at(s.x,0);const len=Math.min(230,s.f*WAVE_PACE);const g=cx.createLinearGradient(x,0,x+len,0);g.addColorStop(0,'#f29a3cbb');g.addColorStop(1,'#f29a3c00');cx.fillStyle=g;cx.fillRect(x,FLOOR-2,len,DEPTH+8)});const n=Math.max(6,Math.round(DEPTH/11)),all=Array.from({length:n+1},(_,i)=>{const z=DEPTH*i/n,[x,y]=at(s.x,z);return{z,p:[x,y,i]}});for(const front of[false,true]){const cut=all.filter(q=>q.z<=G.cat.z).length,list=(front?all.slice(Math.max(0,cut-1)):all.slice(0,cut)).map(q=>q.p);if(list.length>1)add(front?G.cat.z+.2:G.cat.z,()=>soupWave(cx,list,n,s.f))}}
  const b=G.boss;if(!b)return;if(!['fall','end'].includes(b.st)||G.love>=2){const[x,y]=at(RULE.EDGE_X+52,DEPTH*.86,RULE.TOP_Y);if(G.love>=1)add(DEPTH*.86,()=>soupPot(cx,G,x,y,t))}
  add(b.st==='end'?b.z:DEPTH*.38,()=>drawChef(cx,G,t))},
over(c,G,t){const g=c.createLinearGradient(0,TOP,0,EDGE);g.addColorStop(0,'#ffb65a26');g.addColorStop(.5,'#ffb65a00');c.fillStyle=g;c.fillRect(-20,TOP-20,VIEW+40,EDGE-TOP+40);if(still.matches)return;for(let i=0;i<9;i++)el(c,(hash(i)*VIEW*1.3+t*(9+i*2)-G.cam*.2%VIEW+VIEW*2)%VIEW,90+hash(i+5)*230+wave(t+i,.8,12),2.2,2.2,'#fffdf5aa',null)},
talks:[
[{s:'A cabbage! I could jump over it. That would be easy.',art:(c,t)=>{pageDot(c,t,-60,26,.74,{aF:[-.72,42],aB:[-2.45,40],lF:.9,lB:-.4});at0(c,-40,72,-t*4,.95,FOODS.cabbage);pageAt(c,170,96,.86,c=>{c.scale(-1,1);upright(c,COOKS.roll,'hit',t)})}},
 {s:'Or I could swipe it back. I’ve always wanted to go bowling.',art:(c,t)=>{dotIn(c,t,-180,{lean:.2,aF:[-.1,44]},1,.72);const x=still.matches?-60:-100+t*90%130;at0(c,x,66,t*8,.95,FOODS.cabbage);pinMice(c,t,60,88,.7)}}],
[{who:'The mouse chef',v:'jar',s:'Who has been in my cookie jar?',art:(c,t)=>pageAt(c,0,122,1.02,c=>{jar(c);c.translate(0,-88);c.scale(-.92,.92);upright(c,CHEF,'wind',t)})},
 {s:'Not me. I only ever ask questions about cookies.',art:(c,t)=>{dotIn(c,t,-70,{aF:[-.6,34],aB:[-2.4,30]},1,.92);pageAt(c,110,70,1,c=>{el(c,0,0,34,32,'#d98a49',INK,4);for(const[x,y]of[[-12,-9],[9,-13],[13,8],[-6,13],[1,0]])el(c,x,y,5,4.6,'#5a3426',null);el(c,29,-23,14,13,'#fffdf6',null)})}},
 {s:'I can’t reach her up there. But I can send her food back!',art:(c,t)=>{dotIn(c,t,-170,{lean:.2,aF:[-.1,44]},1,.72);curve(c,'M-96 40Q-10-60 74-24',null,INK,8);curve(c,'M-96 40Q-10-60 74-24',null,'#ffc933',4);at0(c,-22,-22,t*6,.8,FOODS.tomato);pageAt(c,132,112,.78,c=>{jar(c);c.translate(0,-88);c.scale(-.92,.92);upright(c,CHEF,'hurt',t)})}}],
[{who:'The mouse chef',v:'hungry',s:'All right, all right, you win! Are you hungry? You look hungry.',art:(c,t)=>pageAt(c,-6,112,1.42,c=>{el(c,0,2,70,12,'#eadfca',null);upright(c,CHEF,'end',t)})},
 {s:'I only had breakfast and second breakfast. So yes, very hungry.',art:(c,t)=>{dotIn(c,t,-80,{happy:1,aF:[-.2,38]},1,.95);pageAt(c,104,92,1,c=>pie(c,t))}}]],
// Grandma hides her snacks where nobody would ever look
box(c,b,x,y){const f=HIDE[b.item];if(f)at0(c,x,y,0,1,f);return!!f},
barks:['I smell pie. Stay focused, Dot.','So much flour. I’m going to be a gray cat.'],
foeBarks:{stash:['Oh, gluten-free Oreos. Yuck. These must be Grandpa’s.','M&Ms, in a soup pot? Grandma, you are sneaky.','Pumpkin chocolate chip cookies in the flour! So that’s why nobody else may bake.','Dove chocolates, behind the prunes. Nobody ever looks behind the prunes.'],cook_pin:['So many tiny hats!'],cook_pan:['Hiding behind a pan? That’s cheating.'],cook_knife:['Careful with that. Mind your whiskers!'],cook_pot:['I think that pot is for soup.'],cook_roll:['You should never play with your food.'],sugar_ant:['They’re only here for the sugar.']},
shouts:Object.fromEntries(GRUMBLES.map((s,i)=>['bread'+i,['the-mouse-chef',s]])),
hear:{
grumble:e=>{if(spoken&&!spoken.ended&&!spoken.paused)return;remarkNow(GRUMBLES[e.n],BOSS_SAYS['bread'+e.n],()=>G.boss?at(G.boss.x,G.boss.z,RULE.TOP_Y+70):null)},
treat:e=>{const i=RULE.stash.indexOf(e.s);burst(e,16,'#ffe07a',{star:1});[784,988,1175,1568].forEach((f,i)=>beep(f,f,.1,'triangle',.06,i*.07));remarkNow(BARKS.stash[i],DOT_BARKS['stash'+i])},
// When many are hit or caught at once, one word is enough
hit:e=>{burst(e,e.big?7:4,'#ffe07a',{star:1});if((e.big||Math.random()<.35)&&!pops.some(p=>p.age<24))pop(e,HITS[Math.floor(Math.random()*5)],e.big?'#ff7043':'#ffe07a',e.big);if(e.big)shakeT=8;beep(e.big?190:280,60,e.big?.16:.09,'square',.07)},
caught:e=>{burst(e,10,'#b5e0a4',{star:1});const n=G.net||1;if(n<2)pop(e,'GOTCHA!','#b5e0a4',1);[520,660,880].forEach((f,i)=>beep(f*(1+n*.09),f*(1+n*.09),.1,'square',.045,i*.07));if(G.caught.length===1&&!G.boss&&!G.foes.some(f=>f.st!=='caught'))tell('Got one! Now head right.',300)},
back:e=>{burst(e,8,'#ffe07a',{star:1});pop(e,'THWACK!','#ffe07a',1);shakeT=Math.max(shakeT,5);beep(210,720,.16,'triangle',.12);beep(90,50,.1,'square',.06)},
splat:e=>{burst(e,14,{tomato:'#e0432f',cabbage:'#a9d678',cheese:'#ffc933'}[e.s]);beep(260,70,.16,'sawtooth',.05)},
strike:e=>{pop(e,'STRIKE!','#ffc933',1);shakeT=14;burst(e,20,'#ffe07a',{star:1});for(let i=0;i<6;i++)beep(620+Math.random()*700,300,.07,'triangle',.07,i*.035);[523,659,784].forEach((f,i)=>beep(f,f,.14,'square',.045,.16+i*.09))},
scoop:e=>{const n=Math.min(e.n,7);pop(e,['','','TWO AT ONCE!','THREE AT ONCE!','FOUR AT ONCE!','FIVE AT ONCE!','SIX AT ONCE!','THE WHOLE KITCHEN!'][n],'#b5e0a4',1);burst(e,6*n,'#b5e0a4',{star:1});shakeT=Math.max(shakeT,n*2);for(let i=0;i<n+1;i++)beep(440*2**([0,4,7,12,16,19,24,28][i]/12),440*2**([0,4,7,12,16,19,24,28][i]/12),.13,'square',.045,.1+i*.07)},
pan:e=>{pop(e,'CLANG!','#dfe7ee',1);shakeT=Math.max(shakeT,5);beep(980,900,.3,'triangle',.09);beep(1470,1380,.22,'sine',.05)},
chop:()=>{beep(1300,240,.08,'sawtooth',.045);beep(150,70,.07,'square',.06,.05)},pant:e=>{pop(e,'PHEW!','#b5e0a4');beep(500,260,.25,'sine',.04)},
hatoff:e=>{pop(e,'POP!','#c3ccd6',1);beep(700,1200,.12,'triangle',.07)},thump1:()=>beep(130,60,.08,'triangle',.08),roll:()=>beep(110,260,.4,'triangle',.06),serve:()=>beep(700,240,.2,'triangle',.06),
tip:e=>{if(e.n<2)bossSay('soup');tell('The soup is coming. Jump over it!',150);beep(200,120,.6,'sawtooth',.03)},soup:()=>{shakeT=9;hissOut(.6);beep(300,60,.6,'triangle',.12)},
call:e=>{bossSay(e.n===1?'order':'cooks');[1568,1568].forEach((f,i)=>beep(f,f,.22,'sine',.08,i*.14));tell(e.n===1?'More mice! Send a cabbage through all of them.':'Watch out for the big pot. And there’s milk by the wall.',300)},
stamp:()=>{shakeT=Math.max(shakeT,4);beep(140,70,.06,'square',.06)},
chefhit:e=>{const R=RULE.ROUNDS;if(e.n===1||e.n===4||e.n===7)bossSay('hat');pop(e,e.n===R[2]?'UH-OH!':'MY HAT!','#ff9fb8',1);burst(e,14,'#ffe07a',{star:1});if(e.n===1)tell('It works! The jar is sliding towards the edge.',260)},
teeter:()=>{for(let i=0;i<5;i++)beep(500+i%2*180,420+i%2*180,.12,'sine',.06,i*.24);tell('It’s tipping over...',90)},
crash:e=>{shakeT=18;burst(e,26,'#fffdf5');burst(e,10,'#d98a49');pop(e,'POOF!','#fff8ea',1);beep(160,40,.35,'square',.12);for(let i=0;i<5;i++)beep(1400+Math.random()*900,700,.1,'sine',.05,.04+i*.05)}},
// The scene after this level uses these too
pie,pinMice,emptyJar,crumbs};
const WAVE_PACE=5.6;
})();
