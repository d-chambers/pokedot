// How the park looks and sounds. scenes.js says what every part is for. The rules are in rules-park.js
"use strict";
(()=>{
const {BIN,FLIGHT,WARN,DROP,GONE,CELL,PAUSE,PERCH,TOPS}=STAGES.park;
// ---------- Pixels, for everything that comes out of Epicurus's games ----------
// Every letter is five rows of three squares
const LETTERS=Object.fromEntries('A2 5 7 5 5 B6 5 6 5 6 C3 4 4 4 3 D6 5 5 5 6 E7 4 6 4 7 F7 4 6 4 4 G3 4 5 5 3 H5 5 7 5 5 I7 2 2 2 7 J1 1 1 5 2 K5 5 6 5 5 L4 4 4 4 7 M5 7 7 5 5 N6 5 5 5 5 O2 5 5 5 2 P6 5 6 4 4 Q2 5 5 6 3 R6 5 6 5 5 S3 4 2 1 6 T7 2 2 2 2 U5 5 5 5 7 V5 5 5 5 2 W5 5 7 7 5 X5 5 2 5 5 Y5 5 2 2 2 Z7 1 2 4 7 07 5 5 5 7 12 6 2 2 7 27 1 7 4 7 37 1 7 1 7 45 5 7 1 1 57 4 7 1 7 67 4 7 5 7 77 1 1 1 1 87 5 7 5 7 97 5 7 1 7 !2 2 2 0 2 ?6 1 2 0 2 -0 0 7 0 0'.match(/.\d \d \d \d \d/g).map(s=>[s[0],s.slice(1).split(' ').map(Number)]));
function pixels(c,text,x,y,s,col,back=INK){const w=(text.length*4-1)*s,X=Math.round(x-w/2);for(const[g,k]of back?[[s*.6,back],[0,col]]:[[0,col]]){c.fillStyle=k;[...text].forEach((ch,i)=>LETTERS[ch]?.forEach((row,r)=>{for(let b=0;b<3;b++)if(row>>2-b&1)c.fillRect(X+(i*4+b)*s-g,y+r*s-g,s+g*2+.5,s+g*2+.5)}))}}
// A picture made of squares: each letter in a row is a colour
const PAINT={r:'#e0435e',p:'#ff9fb8',w:'#fffaf0',k:INK,y:'#ffc933',o:'#ff8a3d',g:'#7ed8a3',b:'#6f5bd0',c:'#7fe0e8',n:'#8a4a2e',d:'#5a5478'};
function sprite(c,rows,x,y,s,swap){rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch===' ')return;c.fillStyle=swap?.[ch]||PAINT[ch];c.fillRect(x+(i-r.length/2)*s,y+j*s,s+.4,s+.4)}))}
const HEART=[' kk kk ','krrkrrk','krwrrrk','krrrrrk',' krrrk ','  krk  ','   k   '],GHOST={r:'#4a4470',w:'#4a4470'};
const SNACKS=[['  kkk  ',' knnnk ','kyyyyyk','kyryyrk',' kyyyk ',' kyryk ','  kyk  ','   k   '],['  k k  ',' kwkwk ','kwwwwwk','krwrwrk','krwrwrk',' krwrk ',' kkkkk '],[' kkkkk ',' kcwck ',' kcccck',' krwrk ',' krrrk ',' kcwck ',' kkkkk ']];
const CATCH=['w w  ','www  ','kwk w','wwwww','wwww ','w  w '];

// ---------- Dumpsters ----------
const PAINTS=['#5fa680','#6d8fc4','#d98a5a','#8f7fc0'],SAYS=['TRASH','NO CATS','SNACKS?','TRASH','LOST SOCKS','NOT A BED','TRASH'];
const JUNK=[c=>{curve(c,'M0-13C2 0 15 1 17 11Q7 11 2 3Q0 13-3 14Q-5 6-5 2Q-10 10-18 9Q-14-2-5-6L-5-13Z','#ffd83d',INK,3)},c=>{rr(c,-9,-13,18,26,4,'#c3ccd6',INK,3);rr(c,-9,-5,18,11,0,'#e0435e',INK,2)},c=>{curve(c,'M-8-11Q0-7 8-11Q2 0 8 11Q0 7-8 11Q-2 0-8-11Z','#fff4dc',INK,3);curve(c,'M0-10q1-6 5-8',null,'#7a4a2e',3)},c=>{curve(c,'M-15 0H8M-8-6V6M-2-7V7M4-6V6',null,INK,7);curve(c,'M-15 0H8M-8-6V6M-2-7V7M4-6V6',null,'#fff8ea',3);el(c,13,0,7,6,'#fff8ea',INK,2.6);el(c,14,-1,1.6,1.6,INK,null);poly(c,[[-14,0],[-22,-7],[-22,7]],'#fff8ea',INK,2.6)}];
const junkArt=(c,k,s=1)=>k<4?at0(c,0,0,0,s,JUNK[k]):sprite(c,SNACKS[k-4],0,-15*s,4.4*s);
// It stands with its back edge on y=0. lift: how far the lid is open. inside(c) draws whoever is in it, with the rim of the front at y=0
function dumpster2(c,o){const{lift=0,sag=0,col=PAINTS[0],say='',shake=0,inside,glow,wheels,t=0}=o,W=BIN.w,D=BIN.d,H=BIN.h,dark=shade(col,-.24),rim=D-H,wob=shake>0&&!still.matches?Math.sin(shake*2.3)*2.6:0;
  c.save();c.translate(wob,0);el(c,0,D-1,W+10,9,'#2b1d3355',null);
  const k=Math.max(lift,shake>0&&lift<.1?.09*Math.abs(Math.sin(shake*1.4)):0),a=k*1.9,y=-H+Math.cos(a)*D-Math.sin(a)*54,dip=Math.sin(sag/12*Math.PI)*15;
  const lid=()=>{curve(c,`M${-W+4} ${-H}Q0 ${-H+dip*.6} ${W-4} ${-H}L${W+4} ${y}Q0 ${y+dip} ${-W-4} ${y}Z`,k>.5?shade(col,-.4):shade(col,.2));if(k<=.5){curve(c,`M${-W-4} ${y}Q0 ${y+dip} ${W+4} ${y}`,null,INK,12);curve(c,`M${-W-4} ${y}Q0 ${y+dip} ${W+4} ${y}`,null,col,6);if(k<.06)curve(c,`M${-W*.6} ${-H+9+dip*.4}H${-W*.2}`,null,shade(col,.45),4)}else curve(c,`M-18 ${(y-H)/2-6}h36`,null,dark,6)};
  if(k>.02){poly(c,[[-W+4,-H],[W-4,-H],[W,rim],[-W,rim]],'#2b2145');if(glow)poly(c,[[-W+8,-H+2],[W-8,-H+2],[W-4,rim],[-W+4,rim]],glow,null);
    if(k<.3){for(const d of[-6,6])el(c,d,rim-7,3.6,4.4,'#ffe79a',null)}}
  if(k>.35)lid();
  if(inside&&k>.35){c.save();c.beginPath();c.rect(-160,-420,320,420+rim);c.clip();c.translate(0,rim);inside(c);c.restore()}
  poly(c,[[-W,rim],[W,rim],[W-5,D-5],[-W+5,D-5]],col,INK,4.5);for(const x of[-50,-26,26,50])curve(c,`M${x} ${rim+9}V${D-13}`,null,dark,5);
  for(const s of[-1,1]){rr(c,s*(W+3)-6,rim+12,12,18,3,dark,INK,3);if(wheels){el(c,s*48,D-1,14,14,'#3a3145',INK,4);const q=still.matches?0:t*wheels;curve(c,`M${s*48-Math.cos(q)*9} ${D-1-Math.sin(q)*9}L${s*48+Math.cos(q)*9} ${D-1+Math.sin(q)*9}`,null,'#c3ccd6',4)}else el(c,s*54,D-3,7,7,'#3a3145',INK,3)}
  if(say){c.font='800 15px Grandstander,sans-serif';c.textAlign='center';const w=c.measureText(say).width+16;rr(c,-w/2,rim+11,w,23,4,'#fff4dc',INK,2.6);c.fillStyle=INK;c.fillText(say,0,rim+28);
    // What is trash to one is treasure to another, so somebody has corrected it
    if(o.fixed)curve(c,`M${-w/2+5} ${rim+23}H${w/2-5}`,null,'#e0435e',4)}
  o.front?.(c,rim);if(k<=.35)lid();c.restore()}
// His home: flowers on the outside, and everything he needs on the inside
const flowersOn=(c,rim)=>{for(const[x,y,k]of[[-58,24,'#ff9fb8'],[-40,33,'#ffc933'],[40,32,'#fffaf0'],[58,22,'#ff9fb8']])flower(c,x,rim+y,k,1.7);rr(c,-34,rim+8,68,19,4,'#fff4dc',INK,2.6);c.fillStyle='#3c7256';c.font='800 11.5px Grandstander,sans-serif';c.textAlign='center';c.fillText('THE GARDEN',0,rim+22)};
const garden=(c,o)=>dumpster2(c,{col:'#5fbf83',front:flowersOn,glow:'#7fe0e888',...o});
// A picture of him, drawn on a pizza box. It fools nobody twice
const cutout=c=>{rr(c,-5,-40,10,80,2,'#b98a4f',INK,3);at0(c,0,-74,.05,1,c=>{rr(c,-42,-46,84,88,5,'#e0b67c',INK,4);for(const s of[-1,1]){el(c,s*24,-28,9,10,null,'#5a4038',4);el(c,s*13,-6,11,8,'#5a4038',null);el(c,s*13,-7,3,3,'#fff',null)}curve(c,'M-16 14Q0 28 16 14',null,'#5a4038',4);c.fillStyle='#5a4038';c.font='800 12px Grandstander,sans-serif';c.textAlign='center';c.fillText('THIS IS ME',0,36)})};

// ---------- Screens ----------
const SHOWS={
hiss:(c,w,h,t)=>{for(let i=0;i<34;i++){c.fillStyle=['#cfd8e6','#8f9ac4','#fff'][i%3];const n=still.matches?i:i+Math.floor(t*9)*37;c.fillRect((hash(n)*.94-.47)*w,(hash(n+.5)*.94-.47)*h,w*.09,h*.05)}},
fish:(c,w,h,t)=>{const x=((t*.25%1)-.5)*w*1.3;c.save();c.translate(x,wave(t,4,h*.06));c.scale(w/100,w/100);sprite(c,['  ooo k','oooooko','owooooo','oooooko','  ooo k'],0,-12,5);c.restore()},
bars:(c,w,h)=>['#e0435e','#ffc933','#7ed8a3','#7fe0e8','#8f7fe0'].forEach((k,i)=>{c.fillStyle=k;c.fillRect(-w/2+i*w/5,-h/2,w/5+.5,h)}),
heart:(c,w,h,t)=>sprite(c,HEART,0,-h*.32,h*.09*(1+wave(t,5,.08))),
best:(c,w,h)=>{const s=Math.min(w/44,h/32);pixels(c,'BEST',0,-h*.42,s,'#ffc933',null);['1 EPI','2 EPI','3 EPI'].forEach((q,i)=>pixels(c,q,0,-h*.42+s*(8+i*7),s,'#fffaf0',null))},
hop:(c,w,h,t)=>{const u=h/14;c.fillStyle='#7ed8a3';c.fillRect(-w/2,h/2-u*3,w,u*3);const x=(t*.4%1-.5)*-w;c.fillStyle='#e0435e';c.fillRect(x,h/2-u*5,u*2,u*2);sprite(c,CATCH,-w*.2,h/2-u*8.4-Math.max(0,Math.sin((t*.4%1-.62)*9))*u*4,u*.9)}};
function tv(c,x,y,w,h,show,t,col='#5a5478'){c.save();c.translate(x,y-h/2);rr(c,-w/2,-h/2,w,h,8,col,INK,4.5);const W=w-22,H=h-16,X=-5;c.save();c.beginPath();c.roundRect(X-W/2,-H/2,W,H,6);c.fillStyle='#27305e';c.fill();c.clip();c.translate(X,0);(SHOWS[show]||show)(c,W,H,t);c.restore();c.beginPath();c.roundRect(X-W/2,-H/2,W,H,6);c.strokeStyle=INK;c.lineWidth=3;c.stroke();for(const q of[-8,4])el(c,w/2-7,q,3,3,'#ffc933',INK,1.5);c.restore()}
const glowAt=(c,x,y,r,col)=>{const g=c.createRadialGradient(x,y,8,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
const cable=(c,d,col='#4a4068')=>{curve(c,d,null,INK,8);curve(c,d,null,col,3.6)};

// ---------- Things in a park ----------
const sign=(c,x,lines,col='#e6b87a',w=150)=>{const h=lines.length*23+18,y=FLOOR-112-h/2;rr(c,x-6,y,12,FLOOR-y-2,3,'#8a5f45',INK,4);rr(c,x-w/2,y-h/2,w,h,7,col,INK,4.5);c.font='800 18px Grandstander,sans-serif';c.textAlign='center';lines.forEach((s,i)=>{const q=y-h/2+27+i*23;c.fillStyle=INK;c.fillText(s,x,q);if(s==='DO NOT FEED')curve(c,`M${x-22} ${q-7}L${x+15} ${q-5}M${x-20} ${q-2}L${x+13} ${q-10}`,null,'#e0435e',4.5)})};
function lampPost(c,x,t){glowAt(c,x,104,170,'#ffe7a077');rr(c,x-5,112,10,FLOOR-114,3,'#4a4a72',INK,4);rr(c,x-14,FLOOR-20,28,18,4,'#4a4a72',INK,4);rr(c,x-17,76,34,42,8,'#ffeeb0',INK,4);curve(c,`M${x-24} 78Q${x} 46 ${x+24} 78Z`,'#4a4a72');for(let i=0;i<2;i++){const a=t*(2.1+i)+x+i*3;el(c,x+Math.cos(a)*34,96+Math.sin(a*1.7)*18,3.4,2.6,'#fff8ea',null)}}
const pool=(c,x)=>el(c,x,FLOOR+62,176,54,'#ffe7a02e',null);
function pigeon(c,x,y,t,awake){const b=wave(t+x,2,1);c.save();c.translate(x,y);curve(c,`M-20-4C-20-${22+b} 8-${30+b} 15-15Q17-2 6 0H-10Z`,'#8f97b8',INK,3);curve(c,'M-14-9Q-4-18 5-8',null,'#6d7499',3);el(c,9,-22-b,9,8.5,'#7d86ab',INK,3);awake?(el(c,12,-23-b,3.4,3.8,'#fff',INK,1.8),el(c,13,-23-b,1.6,1.9,INK,null)):curve(c,`M8 ${-22-b}q3 3 6 0`,null,INK,2.2);poly(c,[[17,-24-b],[24,-20-b],[16,-18-b]],'#ffb35c',INK,2.2);c.restore()}
function bench(c,x){for(const s of[-1,1])curve(c,`M${x+s*70} ${FLOOR-94}L${x+s*64} ${FLOOR-42}V${FLOOR-4}`,null,INK,9);for(const[y,h]of[[-92,13],[-72,13],[-46,14]])rr(c,x-88,FLOOR+y,176,h,4,'#c98d5c',INK,4)}
// A stone fish that spouts water. Whoever built this park liked cats
function fountain(c,x,t){const y=FLOOR-6;curve(c,`M${x-116} ${y-46}H${x+116}L${x+98} ${y}H${x-98}Z`,'#a9adca');el(c,x,y-46,116,16,'#7fd0e8');rr(c,x-20,y-82,40,38,5,'#a9adca',INK,4);at0(c,x,y-86,0,1,c=>{curve(c,'M-10 4C-36-20-34-66 2-82C28-84 40-66 34-50C32-24 22-8 10 4L28 14H-26Z','#c4c8e0',INK,4.5);curve(c,'M-12-24q12 8 24 0M-14-38q14 8 30 0',null,'#8f94b8',3.4);el(c,16,-62,5.5,6,'#fff',INK,2.6);el(c,17,-62,2.4,2.8,INK,null);el(c,36,-62,6,8,'#8f94b8',INK,3)});
  for(let i=0;i<14;i++){const k=still.matches?i/14:(t*.7+i/14)%1;el(c,x+42+k*50,y-148-Math.sin(k*2.2)*26+k*k*122,4.4,5.4,'#c8f0f6',null)}for(let i=0;i<3;i++){const k=(t*.6+i/3)%1;c.globalAlpha=1-k;el(c,x+92-6,y-46,6+k*20,2+k*5,null,'#fff',2.4);c.globalAlpha=1}}
function playground(c,x,t){// The swing goes by itself
  const s=wave(t,1.5,.5);for(const k of[-1,1])curve(c,`M${x-150+k*6} ${FLOOR-196}L${x-150+k*62} ${FLOOR-4}`,null,INK,12),curve(c,`M${x-150+k*6} ${FLOOR-196}L${x-150+k*62} ${FLOOR-4}`,null,'#e0637e',6);at0(c,x-150,FLOOR-190,s,1,c=>{curve(c,'M-15 0V132M15 0V132',null,INK,3.4);rr(c,-22,130,44,10,3,'#ffc933',INK,3.6)});
  // The slide
  rr(c,x+18,FLOOR-146,11,142,2,'#8f9ad0',INK,3.6);rr(c,x+58,FLOOR-146,11,142,2,'#8f9ad0',INK,3.6);for(let i=0;i<5;i++)rr(c,x+24,FLOOR-32-i*25,40,8,2,'#ffc933',INK,3);curve(c,`M${x+62} ${FLOOR-152}C${x+116} ${FLOOR-146} ${x+124} ${FLOOR-18} ${x+192} ${FLOOR-18}`,null,INK,26);curve(c,`M${x+62} ${FLOOR-152}C${x+116} ${FLOOR-146} ${x+124} ${FLOOR-18} ${x+192} ${FLOOR-18}`,null,'#7ed8c3',17)}
const springHen=(c,x,t)=>at0(c,x,FLOOR-4,wave(t,2,.1),1,c=>{curve(c,'M-12 0q24-5 0-10t0-10t0-10',null,INK,8);curve(c,'M-12 0q24-5 0-10t0-10t0-10',null,'#c3ccd6',4);curve(c,'M-46-66C-44-22 30-22 34-56L36-86C30-104 8-100 8-82Q-10-62-46-66Z','#ffd98a',INK,4);curve(c,'M12-96q2-15 9-7q8-12 11 6Z','#e0435e',INK,3);el(c,23,-84,3.4,3.8,INK,null);poly(c,[[36,-84],[48,-78],[35,-73]],'#ff8a3d',INK,3);rr(c,-20,-62,28,8,4,'#e0435e',INK,3)});
// One horse, and then they ran out of horses
const RIDES=[c=>{curve(c,'M-24-6V22M-12-2V22M14-2V22M24-6V22',null,INK,7);curve(c,'M-30-22Q-34-2-22 2H22Q30 0 28-20L42-34L34-52L18-34L10-22Z','#fff4dc');curve(c,'M18-36L30-52',null,'#ff9fb8',7);el(c,33,-40,2.4,2.8,INK,null);rr(c,-12,-30,20,10,4,'#e0435e',INK,3)},
c=>{curve(c,'M-36 20Q-10 14 28 20Q42 18 38-12Q30-20 24-8L18 6H-20Z','#ffd98a');el(c,-8,-8,24,22,'#c98dd0');curve(c,'M-8-8q10-2 6 7t-16 1t2-18t20 4',null,INK,3);curve(c,'M30-14l-3-14M36-14l6-12',null,INK,3)},
c=>{curve(c,'M-36-14Q-30 18 4 18Q36 16 28-10L30-26C28-44 6-44 8-24Q0-8-36-14Z','#ffe07a');poly(c,[[30,-30],[46,-26],[30,-20]],'#ff8a3d',INK,3);el(c,21,-29,2.6,3,INK,null)}];
function carousel(c,x,t){glowAt(c,x,190,260,'#ffcf7a55');const y=FLOOR-8;el(c,x,y,164,15,'#8f6fb5');const spots=[0,1,2,3,4,5].map(i=>{const a=t*.42+i*TAU/6;return{i,a,x:x+Math.sin(a)*128,z:Math.cos(a)}}).sort((a,b)=>a.z-b.z);
  const ride=q=>{const k=.72+q.z*.16,up=wave(t*1.6+q.i*2,1,11);rr(c,q.x-3,106,6,y-108+q.z*8,2,'#ffc933',INK,2.6);at0(c,q.x,y-34+q.z*8+up,0,k,RIDES[q.i%3]);if(q.i===2)at0(c,q.x-4,y-34+q.z*8+up-24*k,0,k*.62,c=>drawRodent(c,'mouse',{t}))};
  for(const q of spots)if(q.z<0)ride(q);rr(c,x-24,100,48,y-104,3,'#ffe3bd',INK,4);for(let i=0;i<3;i++)el(c,x,146+i*62,11,17,'#bfe3f0',INK,3);for(const q of spots)if(q.z>=0)ride(q);
  for(let i=0;i<8;i++)poly(c,[[x-168+i*42,112],[x-126+i*42,112],[x-10+i*2.6+2.6,30],[x-10+i*2.6,30]],i%2?'#fff4dc':'#e0637e',INK,3);curve(c,`M${x-172} 110${'q21 24 42 0'.repeat(8)}L${x+172} 104H${x-172}Z`,'#ffc933',INK,3.6);for(let i=0;i<9;i++)el(c,x-168+i*42,107,5,5,(i+Math.floor(t*3))%2?'#fff8d0':'#ff9fb8',INK,2);curve(c,`M${x} 30V14L${x+20} 20L${x} 25`,'#7ed8c3',INK,3)}
function arcade(c,x,t){glowAt(c,x,220,150,'#7fe0e855');curve(c,`M${x-48} ${FLOOR-4}V${FLOOR-190}H${x+34}L${x+44} ${FLOOR-168}L${x+34} ${FLOOR-96}L${x+54} ${FLOOR-74}V${FLOOR-4}Z`,'#6f5bd0',INK,5);rr(c,x-44,FLOOR-186,80,24,4,'#ffc933',INK,3);pixels(c,'BONK',x-4,FLOOR-181,3,INK,null);rr(c,x-38,FLOOR-156,68,58,5,'#27305e',INK,3.6);c.save();c.beginPath();c.rect(x-36,FLOOR-154,64,54);c.clip();c.translate(x-4,FLOOR-127);SHOWS.best(c,64,54);c.restore();rr(c,x-46,FLOOR-88,92,13,3,'#4a3f92',INK,3);for(const[a,k]of[[-22,'#e0435e'],[6,'#ffc933'],[22,'#7ed8a3']])el(c,x+a,FLOOR-88,5,4,k,INK,2);rr(c,x-20,FLOOR-52,34,32,3,'#4a3f92',INK,3)}
function snackBox(c,x,t){glowAt(c,x,230,170,'#ff9fb855');rr(c,x-60,FLOOR-196,120,192,8,'#e0637e',INK,5);rr(c,x-48,FLOOR-162,70,118,4,'#fff2c9',INK,4);pixels(c,'SNACKS',x,FLOOR-187,3.4,'#fffaf0');for(let j=0;j<3;j++){curve(c,`M${x-46} ${FLOOR-126+j*38}h66`,null,INK,3);for(let i=0;i<3;i++)i===1&&j===1?0:drawIcon(c,['cheese','treat','milk'][(i+j)%3],x-35+i*22,FLOOR-141+j*38,.55)}rr(c,x+30,FLOOR-140,20,26,3,'#4a3f58',INK,3);rr(c,x-44,FLOOR-34,64,18,3,'#4a2c3a',INK,3);
  // The cheese has been sold out for a while
  at0(c,x+38,FLOOR-88,-.12,1,c=>{rr(c,-24,-11,48,24,2,'#fff',INK,2.6);c.fillStyle=INK;c.font='800 9px Grandstander,sans-serif';c.textAlign='center';c.fillText('EPI WAS',0,-1);c.fillText('HERE',0,9)})}
function tree(c,x,y,h,i){rr(c,x-9,y-h*.4,18,h*.42,3,'#4b4468',null);for(const[a,b,r]of[[-.28,-.62,.3],[.28,-.6,.29],[0,-.9,.34],[0,-.55,.3]])el(c,x+a*h,y+b*h,r*h,r*h*.86,i%2?'#4a7f8c':'#437485',null);el(c,x-h*.1,y-h*.96,h*.17,h*.12,'#6fa3a8',null)}

// ---------- The park at night ----------
// far: only the parts of the background that stand still, for the scene afterwards
function parkWall(c,cam,t,o={}){const g=c.createLinearGradient(0,0,0,330);g.addColorStop(0,'#3c4688');g.addColorStop(.62,'#7a73b8');g.addColorStop(1,'#c492b8');c.fillStyle=g;c.fillRect(-20,-20,VIEW+40,FLOOR+20);
  for(let i=0;i<46;i++){const x=(hash(i)*2100-cam*.03)%2100,y=10+hash(i+50)*170;c.globalAlpha=.5+.5*Math.abs(wave(t+i,1.3,1));el(c,(x+2100)%2100-60,y,1.4+hash(i+9)*1.6,1.4+hash(i+9)*1.6,'#fff8e0',null)}c.globalAlpha=1;
  const m=VIEW*.7-cam*.02;el(c,m,92,66,66,'#fff3c422',null);el(c,m,92,46,46,'#fff3c4',null);for(const[a,b,r]of[[-14,-10,9],[12,8,12],[-8,20,6]])el(c,m+a,92+b,r,r*.9,'#eadcae',null);
  // The city, and who is still up
  for(let i=Math.floor(cam*.22/86)-1;i<=(cam*.22+VIEW)/86+1;i++){const x=i*86-cam*.22,h=62+hash(i)*84;c.fillStyle=i%2?'#54589c':'#5f60a6';c.fillRect(x,300-h,82,h+40);for(let r=0;r<h/24-1;r++)for(let k=0;k<3;k++)if(hash(i*31+r*7+k)>.58){c.fillStyle=hash(i+r*3+k)>.82?'#9fe6ee':'#ffe39a';c.fillRect(x+13+k*22,312-h+r*24,11,13)}}
  for(let i=Math.floor(cam*.55/168)-1;i<=(cam*.55+VIEW)/168+1;i++)tree(c,i*168-cam*.55+hash(i)*70,FLOOR-34,150+hash(i+5)*56,i);
  // Hedge and lawn
  c.fillStyle='#4f8f84';c.beginPath();c.moveTo(-20,FLOOR);for(let i=Math.floor(cam/54)-1;i<=(cam+VIEW)/54+2;i++)c.quadraticCurveTo(i*54-cam-27,FLOOR-92-hash(i)*16,i*54-cam,FLOOR-70);c.lineTo(VIEW+80,FLOOR);c.closePath();c.fill();c.strokeStyle='#34655f';c.lineWidth=4;c.stroke();c.fillStyle='#63ab86';c.fillRect(-20,FLOOR-34,VIEW+40,34);for(let i=Math.floor(cam/38)-1;i<=(cam+VIEW)/38+1;i++){const x=i*38-cam+hash(i)*18;curve(c,`M${x} ${FLOOR-10-hash(i+3)*16}q3-10 6 0q4-7 7 1`,null,'#48886a',3)}
  // The path
  c.fillStyle='#a49cc6';c.fillRect(-20,FLOOR-6,VIEW+40,EDGE-FLOOR+26);c.fillStyle='#2b1d3322';c.fillRect(-20,FLOOR-6,VIEW+40,10);c.strokeStyle='#8c84b0';c.lineWidth=2.5;for(let i=Math.floor(cam/130)-3;i<=(cam+VIEW)/130+3;i++)floorLine(c,i*130-cam);for(const y of[44,104,190])curve(c,`M-20 ${FLOOR+y}H${VIEW+20}`,null,'#8c84b0',2.5);
  for(let i=Math.floor(cam/90)-1;i<=(cam+VIEW)/90+1;i++){const z=hash(i+40)*(EDGE-385),x=scatter(cam,i*90+hash(i)*60,z),y=FLOOR+10+z;hash(i+3)>.5?curve(c,`M${x} ${y}q9-9 18 0q-9 7-18 0Zm18 0l6 2`,'#d9985f','#a86a4a',2):el(c,x,y,6,2.6,'#8c84b0',null)}
  if(o.far)return;
  const p=(list,room,f)=>placed(list,cam,room,f);
  p([300,1000,1760,2210,3000,3560,4260],180,x=>{pool(c,x);lampPost(c,x,t)});
  p([150],150,x=>sign(c,x,['CITY PARK','CLOSED AT NIGHT','(CATS WELCOME)'],'#e6b87a',182));
  p([620],150,x=>{bench(c,x);for(let i=0;i<3;i++)pigeon(c,x-48+i*46,FLOOR-92,t+i,i===1&&t%5<1.4);c.fillStyle='#fff8ea';c.font='800 18px Grandstander,sans-serif';for(let i=0;i<2;i++){const k=(t*.4+i*.5)%1;c.globalAlpha=1-k;c.fillText('z',x-30+k*12,FLOOR-132-k*30)}c.globalAlpha=1});
  p([1165],200,x=>fountain(c,x,t));p([1495],150,x=>sign(c,x,['PLEASE','DO NOT FEED','THE RACCOON'],'#fff4dc',160));
  p([1885],260,x=>playground(c,x,t));p([2265],100,x=>springHen(c,x,t));p([2600],280,x=>carousel(c,x,t));
  p([3205],130,x=>{sign(c,x,['SLOW!','STEEP HILL'],'#ffc933',136);at0(c,x,FLOOR-200,.28,.4,c=>dumpster2(c,{wheels:1}))});
  // From here on there are cables everywhere, and they all lead the same way
  for(let i=0;i<9;i++){const x0=2700+i*230,y=FLOOR-3-i%3*4,a=x0-cam;if(a>VIEW+40||5500-cam<-40)continue;let d=`M${a} ${y}`;for(let x=x0;x<5440;x+=170)d+=`q85 ${(i%2?14:-12)+i} 170 0`;cable(c,d,['#4a4068','#7a4a68','#3f6a72'][i%3])}
  p([3440],190,x=>{snackBox(c,x,t)});p([3700],150,x=>{bench(c,x);tv(c,x+10,FLOOR-46,96,72,'fish',t)});p([4005],120,x=>arcade(c,x,t));
  p([4255],120,x=>{tv(c,x+4,FLOOR-4,100,74,'bars',t);tv(c,x-6,FLOOR-78,76,58,'hiss',t,'#8a5f7a')});p([4470],110,x=>{tv(c,x,FLOOR-4,92,70,'hop',t,'#8a5f7a');tv(c,x+8,FLOOR-74,70,54,'heart',t)});
  if(cam+VIEW>4400)lair(c,cam,t,o)}
// The screens around the Garden
function lair(c,cam,t,o){const X=4900-cam;glowAt(c,X,170,330,'#7fe0e855');curve(c,`M${X-420} 60Q${X-210} 116 ${X} 44Q${X+210} 116 ${X+420} 60`,null,INK,3.5);for(let i=0;i<13;i++){const u=i/12*2,k=u%1,y=(u<1?(1-k)**2*60+2*k*(1-k)*116+k*k*44:(1-k)**2*44+2*k*(1-k)*116+k*k*60);el(c,X-420+i*70,y+8,6,8,['#ffc933','#ff9fb8','#7fe0e8'][(i+Math.floor(t*2))%3],INK,2.4)}
  for(const s of[-1,1])rr(c,X+s*92-6,236,12,FLOOR-238,2,'#5a5478',INK,4);
  tv(c,X,244,246,132,(c,w,h,t)=>{const s=5,on=t%1.1<.72||o.ready;pixels(c,'PLAYER 2',0,-h*.34,s,'#7fe0e8',null);if(on)pixels(c,o.ready?'READY!':'PRESS START',0,h*.02,o.ready?5:4,o.ready?'#7ed8a3':'#ffc933',null);pixels(c,'BEST 1 EPI',0,h*.32,2.6,'#ff9fb8',null)},t,'#6f5bd0');
  // Two stacks that he climbs on
  for(const[i,q]of PERCH.entries()){const x=q-cam;tv(c,x,FLOOR-4,94,52,i?'hop':'hiss',t);tv(c,x,FLOOR-56,84,TOPS-54,i?'heart':'fish',t,'#8a5f7a')}
  // Where he sits when nobody is there
  const x=5310-cam;rr(c,x-62,FLOOR-112,124,92,22,'#d9785a',INK,5);rr(c,x-46,FLOOR-52,92,30,10,'#e89a78',INK,4);for(const s of[-1,1])rr(c,x+s*62-15,FLOOR-74,30,66,12,'#d9785a',INK,4.5);sprite(c,SNACKS[1],x+4,FLOOR-84,4.4)}

// ---------- A moth ----------
const wing=(c,s,a,k)=>at0(c,s*5,-30,s*a,1,c=>{c.scale(s,1);curve(c,`M0 0C10-30 48-38 52-16C54 0 30 6 0 4Z`,k[0],INK,3);curve(c,'M0 4C18 4 34 12 28 24C20 32 6 18 0 6Z',k[1],INK,3);el(c,34,-15,7,7,'#fff3c4',INK,2.4);el(c,35,-15,3,3,INK,null)});
FOE_ART.moth=(c,f,t)=>{const down=f.st==='rest'||f.st==='fall'||f.st==='hurt',a=down?.55+wave(t,9,.08):f.st==='wind'?-.55+wave(t,40,.12):f.st==='lunge'?-.75:wave(t,19,.62);wing(c,-1,a,['#a98cc8','#8f74b5']);wing(c,1,a,['#cdb4e8','#a98cc8']);el(c,0,-24,9,17,'#efe2f4',INK,3);curve(c,'M-8-20q8 5 16 0M-7-13q7 5 14 0',null,'#a98cc8',3);el(c,0,-42,10,9,'#efe2f4',INK,3);for(const s of[-1,1]){curve(c,`M${s*4}-50Q${s*8}-64 ${s*18}-62m${-s*5} -3l${-s*2} 6`,null,INK,2.8);if(down)curve(c,`M${s*5-3}-46l6 6m0-6l-6 6`,null,INK,2.4);else{el(c,s*5,-43,5,5.4,'#fff',INK,2);el(c,s*5+1.4,-43+1,2.2,2.6,INK,null)}}};
const nobody=()=>{};for(const k in FOES)if(FOES[k].who&&k.startsWith('bin'))FOE_ART[k]=nobody;

// ---------- The level ----------
const RIM=BIN.d-BIN.h,boxOf=(x,z,f)=>{const[X,Y]=at(x,z);cx.save();cx.translate(X,Y);f(cx);cx.restore()};
// Somebody small who pops up out of the rubbish, with something in the air to throw
function popper(c,f,t){const who=FOES[f.k].who,rise=Math.min(1,f.f/9)*Math.min(1,(130-f.f)/8);c.save();c.translate(0,18+(1-rise)*56);c.scale(1.4*f.face,1.4);who==='spider'?BUGS.spider(c,t+f.off,false):drawRodent(c,who,{t:t+f.off});c.restore();if(f.f>12&&f.f<44){const q=Math.min(1,(f.f-12)/14);at0(c,0,-74-q*14+wave(t,12,3),t*3,1.15*q,c=>junkArt(c,Math.floor(f.off)%4))}}
const epi=(c,st,t,dir,k=1.28)=>{c.save();c.scale(k*dir,k);raccoon(c,st,t);c.restore()};
const epiIn=(b,st,t)=>c=>{c.save();c.translate(0,46+(1-b.up)*150);epi(c,st,t,b.face);c.restore()};
const hearts=(c,G,x,y)=>{for(let i=0;i<LOVE;i++){const lost=LOVE-1-i<G.love;sprite(c,HEART,x-30+i*30,y,3.6,lost?GHOST:null)}
  // How many more hits this heart takes
  const b=G.boss,of=b.need||1;if(of>1&&G.love<LOVE)for(let i=0;i<of;i++)el(c,x+(i-(of-1)/2)*18,y-24,6.5,6.5,i<b.hits?'#ffc933':'#fff8eacc',INK,3)};
function drawBins(G,t,add){const b=G.boss;G.park.bins.forEach((q,i)=>{if(q.x<G.cam-130||q.x>G.cam+VIEW+130)return;const f=q.who,mine=b&&b.bin===q,fake=b&&b.fake===q,word=STAGES.park.bins[i][1]?'TREASURE':SAYS[i%SAYS.length];
    add(-.5,()=>boxOf(q.x,0,c=>dumpster2(c,{lift:q.lift,sag:q.sag,shake:q.shake,col:PAINTS[i%4],say:word,fixed:word==='TRASH',t,glow:mine?'#7fe0e8cc':null,inside:f?c=>f.mode==='up'&&popper(c,f,t):mine?epiIn(b,b.st==='up'&&(b.f>24&&b.f<46||b.hits&&b.f>62&&b.f<82)?'wind':'idle',t):fake?c=>{c.save();c.translate(0,Math.max(0,60-b.f*8));cutout(c);c.restore()}:null})));
    // A blue light shines out of the one he is really in
    if(mine&&b.st==='rattle'&&q.lift<.2)add(-.45,()=>boxOf(q.x,0,c=>{const k=.5+.5*Math.sin(b.f*.5);c.globalAlpha=k;rr(c,-68,RIM-6,136,8,4,'#d4fcff',null);for(let i=0;i<5;i++)poly(c,[[-60+i*28,RIM-8],[-52+i*28,RIM-8],[-46+i*28+(i-2)*18,-118],[-66+i*28+(i-2)*18,-118]],'#9ff4fb77',null);c.globalAlpha=1;glowAt(c,0,RIM-20,150,'#7fe0e8aa')}));
    if(f&&f.mode==='up'&&f.f<44||mine&&b.st==='up'&&b.f<46)add(200,()=>{const[x,y]=at(q.x,0);alarm(x+66,y-96-(mine?40:0))});
    if(mine&&b.st==='bonk')add(-.4,()=>boxOf(q.x,0,c=>dizzyStars(c,0,-92,46,t)));
    // Shows which one to hit
    if(mine&&b.st==='up'&&!G.over)add(200,()=>{const[x,y]=at(q.x,0),m=y-196+wave(t,6,6);poly(cx,[[x-15,m],[x+15,m],[x,m+20]],'#b5e0a4',INK,4);hearts(cx,G,x,y-228)})})}
function drawFlying(G,t,add){const P=G.park;
  for(const m of P.balloons){const x=m.x-G.cam;if(m.gone||x<-80||x>VIEW+80)continue;add(-.7,()=>{const y=FLOOR-196+wave(t+m.x,1.7,7);curve(cx,`M${x} ${y}Q${x+6} ${y-30} ${x} ${y-54}`,null,INK,3);curve(cx,`M${x} ${y-54}C${x-34} ${y-80} ${x-22} ${y-120} ${x} ${y-120}S${x+34} ${y-80} ${x} ${y-54}Z`,'#ff7f95',INK,4);curve(cx,`M${x-12} ${y-100}q2-9 9-11`,null,'#ffd0da',4.5);drawIcon(cx,'milk',x,y+12,1.05)})}
  for(const q of P.junk){const k=Math.min(1,q.f/FLIGHT),[x,y]=at(q.x+(q.tx-q.x)*k,q.z0+(q.z-q.z0)*k),[X,Y]=at(q.tx,q.z);if(k<1)add(-.2,()=>{el(cx,X,Y,46,17,'#e0435e44','#e0435e',3);el(cx,X,Y,46*k,17*k,'#1d121844',null)});
    add(k<1?q.z+.3:q.z-.2,()=>{cx.globalAlpha=mid((FLIGHT+34-q.f)/12,0,1);at0(cx,x,y-10-q.y0*(1-k)-Math.sin(k*Math.PI)*120,k<1&&!still.matches?q.f*.2:.4,1.2,c=>junkArt(c,q.k));cx.globalAlpha=1})}
  for(const r of P.rolls){add(-.3,()=>lane(r.z,r.f<WARN&&r.f%16<8));if(r.f>=WARN)add(r.z,()=>boxOf(r.x,r.z,c=>{c.save();if(r.v>0)c.scale(-1,1);dumpster2(c,{sag:r.sag>0?r.sag--:0,col:'#d98a5a',say:'',wheels:9,t:-t,shake:r.f%7,front:(c,rim)=>{for(const[y,l]of[[8,36],[24,52],[40,30]])curve(c,`M${BIN.w+14} ${rim+y}h${l}`,null,'#fffaf0aa',5)}});c.restore()}))}
  // Where Dot will come down
  const k=G.cat;if(k.boing&&k.y>10)add(-.1,()=>{const lid=G.park.bins.some(b=>Math.abs(b.x-k.x)<BIN.w&&k.z<BIN.d),[x,y]=at(k.x,k.z,lid?BIN.h:0),r=lid?50:66+k.chain*8;el(cx,x,y,r,r*.36,'#ffe07a33','#ffe07a',4)})}
const lane=(z,on)=>{cx.fillStyle=on?'#e0435e66':'#e0435e30';cx.fillRect(0,FLOOR+z-4,VIEW,BIN.d+12)};
const COLS=['#ff7f95','#ffc933','#7ed8a3','#7fc8f0','#b79af0'];
function drawPiece(G,q,add){const x=q.x-G.cam,y=FLOOR+q.z,w=q.n*CELL,left=DROP-q.f,cells=(c,Y)=>{for(const[i,j]of q.s){const X=x+i*CELL,T=Y-(j+1)*CELL+10,col=q.f>DROP+GONE-14&&q.f%6<3?'#ffffff':COLS[q.col];rr(c,X+1,T+1,CELL-2,CELL-2,3,col,INK,4);c.fillStyle='#ffffff88';c.fillRect(X+6,T+6,CELL-12,6);c.fillRect(X+6,T+6,6,CELL-14)}};
  if(left>0)add(-.2,()=>{const k=1-left/DROP;rr(cx,x-10,y-25,w+20,50,6,'#e0435e44','#e0435e',3.5);rr(cx,x+w/2*(1-k),y-15*k,w*k,30*k,5,'#1d121855',null)});if(left<30)add(q.z+.2,()=>cells(cx,y-Math.max(0,left)*17))}
function drawEpi(G,t,add){const b=G.boss;if(!b)return;for(const q of b.blocks)drawPiece(G,q,add);const st=b.st,round=b.round,sh=b.shake>0&&!still.matches?Math.sin(b.f*2.4)*4:0;
  const stand=(x,y,pose,z,dir=b.face)=>add(z,()=>{cx.save();cx.translate(x-G.cam+sh,y);epi(cx,pose,t,dir);cx.restore()}),shade2=()=>add(b.z-.1,()=>shadow(b.x,b.z,50,b.y));
  if(b.car)add(b.car.z,()=>boxOf(b.car.x,b.car.z,c=>garden(c,{wheels:.001,lift:0})));
  if(st==='hurt'||st==='end'){shade2();stand(b.x,FLOOR+b.z-b.y,st==='end'?'end':'hurt',b.z);return}
  if(round===2){if(st==='climb'){const k=Math.min(1,b.f/44);stand(b.x0+(b.x-b.x0)*k,FLOOR+b.z*(1-k)-TOPS*k-Math.sin(k*Math.PI)*70,'walk',k<.6?b.z:-.6,b.x<b.x0?-1:1)}
    else if(st==='perch'){const wind=b.wait<16&&b.wait>-1;stand(b.x,FLOOR-TOPS+2,wind?'wind':'idle',-.65);add(-.6,()=>hearts(cx,G,b.x-G.cam+(b.x>4900?146:-146),FLOOR-TOPS-96))}
    else{shade2();stand(b.x,FLOOR+b.z,'idle',b.z)}return}
  if(round!==3)return;if(st==='ready'){shade2();stand(b.x,FLOOR+b.z,b.f>30?'walk':'idle',b.z,b.f>30?1:b.face);return}
  // The Garden on wheels
  const dir=-b.side;if(st==='line'||st==='drive')add(-.3,()=>lane(b.z,st==='line'&&b.f%16<8));
  let x=b.x,walk=0;if(st==='paused'){const k=1-G.stop/PAUSE,q=mid((k-.12)/.7,0,1);x=b.from+(b.x-b.from)*q*q*(3-2*q);walk=q>0&&q<1}
  const moving=st==='drive',dizzy=st==='dazed',dead=st==='stall',d=st==='paused'?Math.sign(b.x-b.from):dir,smokeUp=dead||dizzy;
  add(b.z,()=>boxOf(x,b.z,c=>{c.save();c.translate(dizzy?sh:0,moving&&!still.matches?-Math.abs(Math.sin(b.f*.5))*4:0);garden(c,{wheels:moving||walk?9*d:.001,t,lift:dizzy||walk?0:1,sag:dizzy?Math.max(0,12-b.f):0,inside:c=>{c.save();c.translate(0,40);epi(c,dead?'hurt':'idle',dead?0:t,d);c.restore()}});
    if(moving)zoom(c,-d*(BIN.w+16),-22,3,16,-d*-34);c.restore();if(dizzy)dizzyStars(c,0,-92,48,t);
    if(smokeUp)smoke(c,-d*50,-66,t);
    if(dead){const m=-218+wave(t,6,6);if(b.dead){sprite(c,['kkkkkkk ','kwwwwwkk',b.f%30<15?'krwwwwkk':'kwwwwwkk','kkkkkkk '],0,-250,7);poly(c,[[-15,-208],[15,-208],[0,-188]],'#b5e0a4',INK,4)}else poly(c,[[-15,m],[15,m],[0,m+20]],'#b5e0a4',INK,4)}
    else if(!walk&&!dizzy&&st!=='paused')hearts(c,G,0,-196)}));
  // He gets out and pushes, with a bag of chips
  if(walk)add(b.z+.1,()=>{const[X,Y]=at(x-d*118,b.z+BIN.d-4);el(cx,X,Y,48,9,'#2b1d3344',null);cx.save();cx.translate(X,Y);epi(cx,'push',t,d);cx.restore();at0(cx,X-d*30,Y-196,0,1,c=>sprite(c,SNACKS[1],0,0,4.6))})}
const NAMES=['','GUESS THE LID','LOOK UP','GARDEN RACE'];
SCENES.park={after:'epicurus',n:'The park',blurb:'Dumpsters full of treasure, and a light that is still on. Shut lids bounce!',alt:'Polkadot in the park at night',crate:'#d9a563',
wall:(c,cam)=>parkWall(c,cam,G.t/60,{ready:G.love>=LOVE&&G.boss?.st==='end'}),back(){},
items(G,t,add){drawBins(G,t,add);drawFlying(G,t,add);drawEpi(G,t,add)},
over(c,G,t){const b=G.boss;if(!b)return;
  if(b.st==='ready'&&!G.think){const k=Math.min(1,b.f/8)*Math.min(1,(96-b.f)/8);c.globalAlpha=k;c.fillStyle='#1d1230aa';c.fillRect(-20,FLOOR-190,VIEW+40,104);pixels(c,'ROUND '+b.round,VIEW/2,FLOOR-176,9,'#ffc933');pixels(c,NAMES[b.round],VIEW/2,FLOOR-116,4,'#7fe0e8');c.globalAlpha=1}
  if(b.st==='paused'){c.fillStyle='#1d123066';c.fillRect(-20,TOP-20,VIEW+40,EDGE-TOP+40);if(Math.floor(t*3)%3)pixels(c,'PAUSED',VIEW/2,FLOOR+72,14,'#fffaf0')}},
// Head over heels, once for every bounce
hero(c,k,t,p){if(k.boing&&k.st==='jump'&&k.boingF<26&&!still.matches){const q=k.boingF/26;c.translate(0,-60);c.rotate(TAU*q*q*(3-2*q));c.translate(0,60)}drawFighter(c,p)},
tips:t=>['Jump at a dumpster. Shut lids bounce!','','A moth! Too high to swipe. Jump first, or wait until it dives.','Two of them! Bounce on their lids.','Runaway dumpster! Get out of the red lane, or bounce on it.','Who needs this many screens?',''],
goal:G=>G.love>=LOVE?'Catch any that are left!':G.boss?['The blue light gives him away. Slam that lid!','He’s high up. Bounce off a lid to reach him!','Keep out of the red lane. When he stops, get him!'][G.boss.round-1]:'A bounce shakes everybody up when I land.',
won:G=>['Game over!',`Dot caught ${G.caught.length} rodents, and met somebody with a second controller.`],
talks:[
[{s:'Somebody is living in there. When the lid rattles, look out for flying trash.',art:(c,t)=>{at0(c,70,58,0,1.35,c=>dumpster2(c,{lift:1,col:PAINTS[1],say:'TREASURE',inside:c=>{c.save();c.translate(0,18);c.scale(-1.4,1.4);drawRodent(c,'mouse',{t});c.restore()}}));at0(c,-40,-50+wave(t,4,6),t*2,1.6,c=>junkArt(c,0));pageDot(c,t,-170,100,.74,{lean:-.12,aF:[-.6,34]})}},
 {s:'I can slam the lid. Or bounce on it, and land on everybody else.',art:(c,t)=>{const k=still.matches?.5:t*.7%1;at0(c,40,58,0,1.3,c=>dumpster2(c,{col:PAINTS[0],say:'TRASH',fixed:1,sag:k<.12?12-k*100:0}));pageDot(c,t,40,34-Math.sin(k*3.14)*76,.62,{aF:[-.72,42],aB:[-2.45,40],lF:.9,lB:-.4});star(c,-60,20,20,'#ffe07a');star(c,142,10,16,'#ffe07a')}}],
[{who:'Epicurus',v:'parkgarden',s:'Welcome to the Garden! Wipe your paws, and don’t touch the snacks.',art:(c,t)=>at0(c,0,72,0,1.35,c=>garden(c,{lift:1,inside:c=>{c.translate(0,38);epi(c,'idle',t,1,1.12)}}))},
 {s:'The first Epicurus had a garden, too. But his was full of friends.',art:(c,t)=>{for(const[x,y,k]of[[-210,96,'#ff9fb8'],[-60,108,'#ffc933'],[70,104,'#fff'],[214,94,'#ff9fb8']])flower(c,x,y,k,3.4);curve(c,'M-52 90V-20H52V90',null,INK,3);rr(c,-44,-84,88,174,6,'#dcd8e8',INK,5);for(const[x,y]of[[-24,-48],[24,-48],[-20,-62],[20,-62],[-8,-70],[9,-70]])el(c,x,y,10,10,'#a49dc0',INK,3);el(c,0,-42,23,26,'#efecf6',INK,3.6);curve(c,'M-25-40Q-30 6-13 20Q-8 32 0 26Q8 32 13 20Q30 6 25-40Q20-24 9-26Q0-20-9-26Q-20-24-25-40Z','#a49dc0',INK,3.6);curve(c,'M-14-8q5 8 0 16M0-6q5 8 0 18M14-8q-5 8 0 16',null,'#7f77a0',2.8);curve(c,'M-7-18Q0-11 7-18',null,INK,2.8);for(const s of[-1,1]){el(c,s*9,-43,2.8,3.4,INK,null);curve(c,`M${s*4}-52Q${s*10}-56 ${s*16}-51`,null,INK,3.4)}curve(c,'M-1-42q-5 10 3 11',null,INK,2.6);rr(c,-54,44,108,32,4,'#fff4dc',INK,4);c.fillStyle=INK;c.font='800 19px Grandstander,sans-serif';c.textAlign='center';c.fillText('EPICURUS',0,67);pageDot(c,t,-150,96,.66,{aF:[-.4,34]});for(const[x,s]of[[110,'mouse'],[186,'rat']])pageAt(c,x,94,1.05,c=>{c.scale(-1,1);drawRodent(c,s,{t:t+x})})}},
 {who:'Epicurus',v:'parkstart',s:'A monster with a net! Just like the letter said. Three hearts. Ready?',art:(c,t)=>{pageAt(c,-40,104,1.42,c=>raccoon(c,t%2<1?'idle':'wind',t));for(let i=0;i<3;i++)sprite(c,HEART,96+i*52,-70+wave(t+i*.6,4,4),6)}}],
[{who:'Epicurus',v:'parkover',s:'Game over! Nobody ever beat me before. Nobody ever played with me before.',art:(c,t)=>{pageAt(c,-20,104,1.4,c=>raccoon(c,'end',t));pixels(c,'GAME OVER',120,-70,5,'#ffc933')}},
 {s:'He lost all three hearts, and he’s smiling.',art:(c,t)=>{pageDot(c,t,-120,96,.9,{happy:1,aF:[-.4,34]});for(let i=0;i<3;i++)sprite(c,HEART,20+i*66,-36+wave(t+i*.6,3,4),8,GHOST)}}]],
hear:{rattle:()=>{for(let i=0;i<5;i++)beep(i%2?520:430,300,.05,'square',.03,i*.12)},lid:()=>beep(260,150,.12,'square',.05),
 bonk:e=>{pop(e,'BONK!','#ffc933',1);shakeT=9;burst(e,8,'#ffe07a',{star:1});beep(620,200,.18,'square',.08);beep(130,60,.2,'triangle',.16)},
 boing:e=>{pop(e,['','BOING!','BOIING!','BOIIING!'][e.n],'#7ed8c3');beep(150+e.n*50,620+e.n*140,.32,'sine',.13)},thump:e=>{shakeT=10+e.n*2;burst(e,12+e.n*3,'#d8d0ee');beep(130,34,.26,'triangle',.17)},
 knock:()=>beep(240,130,.12,'square',.05),clang:e=>{pop(e,'CLANG!','#c4ecf2');beep(700,320,.2,'square',.05)},treasure:e=>{pop(e,'TREASURE!','#b5e0a4',1);[660,880].forEach((f,i)=>beep(f,f,.1,'square',.04,i*.08))},
 pop:e=>{pop(e,'POP!','#ff7f95',1);burst(e,10,'#ff7f95');beep(900,200,.07,'square',.08)},toss:()=>beep(300,700,.2,'triangle',.05),splat:e=>{burst(e,5,['#ffd83d','#c3ccd6','#fff4dc','#fff8ea'][e.s]||'#ffc933');beep(220,90,.1,'triangle',.08)},
 flutter:()=>{for(let i=0;i<5;i++)beep(500+i*60,420,.04,'triangle',.04,i*.05)},runaway:()=>{tell('Runaway dumpster! Get out of the red lane, or bounce on it.',200);for(let i=0;i<8;i++)beep(180+i*22,120,.1,'sawtooth',.03,i*.16)},
 round:e=>{bossSay('parkr'+e.n);tell(['','Three lids. A blue light shines out of the right one.','He’s too high up. Bounce off a lid to reach him!','Keep out of the red lane, or land on his lid!'][e.n],460);[392,523,659,784].forEach((f,i)=>beep(f,f,.09,'square',.04,i*.09))},
 combo:e=>{pop(e,e.last?'K.O.!':e.n===1?'HIT!':`COMBO X${e.n}!`,e.last?'#ff7043':'#ffc933',1);shakeT=10;burst(e,10,'#ffe07a',{star:1});for(let i=0;i<=e.n;i++)beep(520+i*160,520+i*160,.08,'square',.05,i*.07)},
 heart:e=>{bossSay(e.n===1?'parkears':e.n===2?'parkfell':'');[600,500,400,280].forEach((f,i)=>beep(f,f*.9,.1,'square',.05,.2+i*.09))},wrong:e=>{pop(e,'JUST A BOX!','#e0b67c',1);beep(200,120,.25,'square',.06)},
 drop:()=>beep(1200,300,.7,'square',.018),block:e=>{shakeT=Math.max(shakeT,7);beep(110,50,.14,'square',.09)},rev:()=>{for(let i=0;i<4;i++)beep(90,150+i*20,.2,'sawtooth',.04,i*.2)},vroom:()=>beep(130,340,.7,'sawtooth',.05),
 pause:()=>{bossSay('parkpause');tell('Hey! That’s not fair!',150);[880,660].forEach((f,i)=>beep(f,f,.09,'square',.05,i*.1))},stall:()=>{tell('He’s out of breath, and out of gas. Get him!',200);beep(300,60,.6,'sawtooth',.06)},
 battery:e=>{bossSay('parkbattery');tell('Pausing used up his battery! Get him!',1e9);[500,400,300].forEach((f,i)=>beep(f,f,.12,'square',.05,i*.16))},
 // A little tune of his own, a bit faster in every round. It stops when he presses pause
 chip:e=>{const n=[0,7,12,7,3,10,15,10,-2,5,10,5,2,9,14,17][e.n%16],v=spoken&&!spoken.ended&&!spoken.paused?.006:.014;beep(220*2**((n+e.r*2)/12),220*2**((n+e.r*2)/12),.08,'square',v);if(e.n%4===0)beep(110*2**((n+e.r*2)/12),55,.12,'triangle',v*3)}},
barks:['A park at night. My kind of garden.','Who left all these lights on?'],foeBarks:{moth:['It only wants the lamp. I understand.']},
shouts:{parkr1:['epicurus','Round one! Guess where I am!'],parkr2:['epicurus','Round two! Nobody ever gets up here!'],parkr3:['epicurus','Round three! My Garden has wheels!'],parkears:['epicurus','Ow! Mind the headphones!'],parkfell:['epicurus','Hey! I was winning!'],parkpause:['epicurus','Pause! I need a snack.'],parkbattery:['epicurus','Low battery? No, no, not now!']}};
// For the scene afterwards
Object.assign(SCENES.park,{kit:{parkWall,garden,tv,pixels,sprite,SNACKS,glowAt,epi,cable,CATCH}});
})();
