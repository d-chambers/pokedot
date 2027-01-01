// Grandpa's basement: how it looks and sounds. Its rules are in rules-basement.js, and scenes.js says what every part is for.
// tale-basement.js uses the wall, the tub and the duck again, through SCENES.basement.art
"use strict";
(()=>{
const R=STAGES.basement.rail,sign=(c,x,y,w,h,lines,o={})=>at0(c,x,y,o.rot||0,1,c=>{rr(c,-w/2,-h/2,w,h,5,o.col||'#fff4dc',INK,4);c.fillStyle=o.ink||INK;c.font=`800 ${o.size||20}px Grandstander,sans-serif`;c.textAlign='center';c.textBaseline='middle';lines.forEach((s,i)=>c.fillText(s,0,(i-(lines.length-1)/2)*(o.size||20)*1.12+2));c.textBaseline='alphabetic'});
// ---------- The wall, from left to right ----------
const BULBS=[330,1090,1860,2620,3390,4160,4930],WASHERS=[640,3010],LINES=[980,3480];
const jar=(c,x,y,k)=>{rr(c,x,y-34,26,34,6,k?'#a9cf6a':'#cfe0d8',INK,3.5);if(k)for(const[a,b]of[[8,-20],[17,-12],[15,-25]])el(c,x+a,y+b,4,7,'#5f8f3a',INK,2,.4);rr(c,x+2,y-41,22,9,3,'#e0435e',INK,3)};
const can=(c,x,y,col)=>{rr(c,x,y-34,34,34,4,'#dfe7ee',INK,3.5);rr(c,x+1.5,y-24,31,14,0,col,null);curve(c,`M${x+2} ${y-32}q15-20 30 0`,null,INK,2.5)};
function shelves(c,x){for(const k of[-116,108])rr(c,x+k,FLOOR-214,10,208,2,'#7b6a5c',INK,4);for(const y of[FLOOR-150,FLOOR-86,FLOOR-22])rr(c,x-124,y,250,10,3,'#a08871',INK,4);
  for(let i=0;i<7;i++)jar(c,x-104+i*30,FLOOR-150,i!==4);['#e9dcc3','#e6d8bd','#eadec7','#e4d5b8'].forEach((k,i)=>can(c,x-100+i*46,FLOOR-86,k));sign(c,x,FLOOR-73,206,25,['BEIGE  BEIGE  BEIGER'],{size:15,col:'#ffe9a3'});
  rr(c,x-98,FLOOR-58,84,36,3,'#c99a62',INK,4);rr(c,x+4,FLOOR-50,90,28,3,'#b98850',INK,4);c.fillStyle=INK;c.font='800 14px Grandstander,sans-serif';c.textAlign='center';c.fillText('SCREWS?',x-56,FLOOR-34);c.fillText('SCREWS',x+49,FLOOR-31)}
function stairs(c,x){// They go up to the kitchen, where the light is on
  rr(c,x+150,54,112,132,4,'#ffe9ae',INK,6);const g=c.createLinearGradient(x+200,180,x-60,FLOOR);g.addColorStop(0,'#ffe9ae66');g.addColorStop(1,'#ffe9ae00');poly(c,[[x+150,60],[x+262,186],[x+110,FLOOR],[x-150,FLOOR]],g,null);
  for(let i=0;i<8;i++){const X=x-88+i*34,Y=FLOOR-24-i*22;rr(c,X,Y,X>x+140?80:262-(i*34-88)+0,24,2,i%2?'#a77b54':'#b3875e',INK,4)}
  curve(c,`M${x-96} ${FLOOR-10}V${FLOOR-96}L${x+150} 118`,null,INK,13);curve(c,`M${x-96} ${FLOOR-10}V${FLOOR-96}L${x+150} 118`,null,'#c98d4c',7)}
// ---------- Things that really stand in Grandpa's basement ----------
// A plotter from an engineering office, as long as a couch. Somebody has been using it at night
function plotter(c,x,t){const y=FLOOR-4,go=still.matches?.5:.5+.5*Math.sin(t*1.9);for(const k of[-96,96]){curve(c,`M${x+k} ${y-76}V${y-6}M${x+k-20} ${y-4}H${x+k+20}`,null,INK,13);curve(c,`M${x+k} ${y-76}V${y-6}M${x+k-20} ${y-4}H${x+k+20}`,null,'#8b98a6',6)}
  curve(c,`M${x-74} ${y-78}H${x+66}V${y-22}Q${x} ${y-6} ${x-74} ${y-22}Z`,'#eaf3ff',INK,3.5);curve(c,`M${x-50} ${y-64}Q${x-48} ${y-36} ${x-22} ${y-36}H${x+16}Q${x+38} ${y-36} ${x+40} ${y-64}ZM${x-62} ${y-70}V${y-30}M${x-66} ${y-70}h8M${x-66} ${y-30}h8`,null,'#3f6ea8',2.5);c.fillStyle='#3f6ea8';c.font='800 12px Grandstander,sans-serif';c.textAlign='center';c.fillText('BIGGER BATH',x-4,y-20);
  rr(c,x-128,y-122,256,48,12,'#dfe5ea',INK,5);rr(c,x-98,y-111,176,20,5,'#3a4152',INK,3);rr(c,x-94+go*150,y-115,20,27,4,'#ffc933',INK,3);rr(c,x+88,y-114,30,24,4,'#2b1d33',null);el(c,x+96,y-102,3.5,3.5,Math.sin(t*5)>0||still.matches?'#8ef0b0':'#3f7a5a',null);el(c,x+108,y-102,3.5,3.5,'#e0435e',null);curve(c,`M${x-108} ${y-84}H${x+108}`,null,'#a9b5bf',4);
  curve(c,`M${x-104} ${y-132}H${x+104}`,null,INK,22);curve(c,`M${x-104} ${y-132}H${x+104}`,null,'#fff8ea',14);el(c,x+108,y-132,7,10,'#c99a62',INK,3)}
// Very big, very heavy, and very locked
function safe(c,x){const y=FLOOR-6;for(const k of[-40,40])rr(c,x+k-11,y-9,22,10,3,'#2b1d33',null);rr(c,x-60,y-178,120,172,8,'#35594a',INK,5.5);rr(c,x-48,y-166,96,148,5,'#3f6b58',INK,3.5);rr(c,x-42,y-160,84,136,3,null,'#c9a24a',2);for(const k of[-140,-52])rr(c,x-64,y+k,10,24,3,'#c3ccd6',INK,3);
  el(c,x,y-122,17,17,'#dfe7ee',INK,4);for(let i=0;i<8;i++){const q=i*TAU/8;curve(c,`M${x+Math.cos(q)*10} ${y-122+Math.sin(q)*10}L${x+Math.cos(q)*14} ${y-122+Math.sin(q)*14}`,null,INK,2)}el(c,x,y-122,5,5,'#8b98a6',INK,2.5);
  for(const q of[.5,2.6,4.7])curve(c,`M${x} ${y-74}l${Math.cos(q)*25} ${Math.sin(q)*25}`,null,INK,10);for(const q of[.5,2.6,4.7]){curve(c,`M${x} ${y-74}l${Math.cos(q)*25} ${Math.sin(q)*25}`,null,'#e3c15f',5);el(c,x+Math.cos(q)*25,y-74+Math.sin(q)*25,5,5,'#e3c15f',INK,2.5)}el(c,x,y-74,8,8,'#e3c15f',INK,3)}
// Leaning on the wall since the last time there was snow
function skis(c,x){const y=FLOOR-4;for(const[u,lean,col]of[[-18,.05,'#e0435e'],[10,.1,'#e0435e']])at0(c,x+u,y,lean,1,c=>{curve(c,'M-7 0V-214Q-7-236 4-242Q9-232 7-214V0Z',col,INK,4);curve(c,'M0-200V-130M0-70V-16',null,'#fff8ea',4);rr(c,-9,-112,18,34,4,'#3a4152',INK,3)});for(const[u,lean]of[[-40,-.03],[40,.17]])at0(c,x+u,y,lean,1,c=>{curve(c,'M0 0V-176',null,INK,7);curve(c,'M0 0V-176',null,'#c3ccd6',3);rr(c,-5,-186,10,26,4,'#ffc933',INK,3);el(c,0,-13,11,4,null,INK,3)})}
function rods(c,x,t){const y=FLOOR-4;[[-26,-.07,'#3f8a8c'],[0,.03,'#8a5a3c'],[26,.1,'#b3274a']].forEach(([u,lean,col],i)=>at0(c,x+u,y,lean,1,c=>{curve(c,'M0 0Q-2-130 5-238',null,INK,6);curve(c,'M0 0Q-2-130 5-238',null,col,2.8);rr(c,-5,-50,10,48,4,'#d9a86a',INK,3);el(c,9,-60,9,9,'#c3ccd6',INK,3);curve(c,'M9-60l9 6',null,INK,3);const w=wave(t+i,1.4,3);curve(c,`M5-238Q22-190 ${18+w}-150`,null,'#fff8eaaa',1.6);if(i===1){el(c,18+w,-144,6,6,'#fff8ea',INK,2.5);curve(c,`M${12+w}-144a6 6 0 0 0 12 0Z`,'#e0435e',INK,2)}else curve(c,`M${18+w}-150v8a5 5 0 1 1-8 2`,null,INK,2.2)}));
  rr(c,x-34,y-26,68,26,4,'#4f9a58',INK,4);rr(c,x-38,y-33,76,11,4,'#67b371',INK,4);rr(c,x-7,y-28,14,9,2,'#ffc933',INK,2.5)}
// Fashion dolls from long ago. hair: 0 = a long ponytail, 1 = somebody had scissors
function doll(c,x,y,s,{hair='#ffd76a',dress='#f26fa5',cut=0,rot=0,arm=-2.4,head=0}={}){at0(c,x,y,rot,s,c=>{if(!cut)curve(c,'M4-86Q26-88 22-58Q20-42 12-34Q14-58 2-70Z',hair,INK,3);curve(c,`M-8-52L${-8+Math.cos(arm)*26} ${-52+Math.sin(arm)*26}`,null,INK,8);curve(c,`M-8-52L${-8+Math.cos(arm)*26} ${-52+Math.sin(arm)*26}`,null,'#f6c7a0',4);curve(c,'M-10-58H10L6-38L22 0H-22L-6-38Z',dress,INK,3.5);curve(c,'M8-52L20-32',null,INK,8);curve(c,'M8-52L20-32',null,'#f6c7a0',4);at0(c,0,-58,head,1,c=>{rr(c,-3,-8,6,10,1,'#f6c7a0',INK,2);el(c,0,-18,12,13,'#f6c7a0',INK,3);curve(c,cut?'M-13-18L-16-28L-9-27L-10-36L-2-30L4-38L6-29L14-33L12-18Q4-27-13-18Z':'M-13-14Q-16-34 0-34T13-14Q8-26-2-26Q-10-24-13-14Z',hair,INK,3);el(c,-5,-16,1.8,2.6,INK,null);el(c,5,-16,1.8,2.6,INK,null);curve(c,'M-4-10Q0-6 4-10',null,'#d8336d',2.4)})})}
function dollCar(c,x){const y=FLOOR-6;doll(c,x-20,y-28,.92,{arm:-2.1});doll(c,x+22,y-28,.92,{hair:'#8a4b2b',dress:'#8d6bd1',cut:1,arm:-.9,head:.12});curve(c,`M${x+40} ${y-46}L${x+52} ${y-74}`,null,INK,5);curve(c,`M${x-82} ${y-16}V${y-36}Q${x-78} ${y-50} ${x-50} ${y-50}H${x+38}Q${x+78} ${y-46} ${x+86} ${y-28}V${y-16}Z`,'#ff6fb0',INK,5);curve(c,`M${x-74} ${y-36}H${x+76}`,null,'#ffc1dc',4);curve(c,`M${x-36} ${y-46}V${y-18}M${x+24} ${y-46}V${y-18}`,null,'#c93f83',2.5);rr(c,x+72,y-34,12,9,4,'#fff3b0',INK,2.5);for(const k of[-50,52]){el(c,x+k,y-12,15,15,'#3a3145',INK,4);el(c,x+k,y-12,7,7,'#fff8ea',INK,2.5)}}
function dollBox(c,x){const y=FLOOR-6;doll(c,x-26,y-40,.9,{rot:-.2,arm:-1.9});doll(c,x+10,y-38,.96,{hair:'#3a2a26',dress:'#3fa7a0',rot:.06,arm:-1.3});at0(c,x+42,y-44,.25,1,c=>{for(const k of[-6,6]){curve(c,`M${k} 0L${k*1.7}-40l${k>0?8:-8}-5`,null,INK,9);curve(c,`M${k} 0L${k*1.7}-40`,null,'#f6c7a0',4.5);curve(c,`M${k*1.7}-40l${k>0?8:-8}-5`,null,'#f26fa5',5)}});rr(c,x-62,y-56,124,56,3,'#dcae74',INK,4.5);curve(c,`M${x-62} ${y-56}l-14 16M${x+62} ${y-56}l14 16`,null,INK,5);c.fillStyle=INK;c.font='800 17px Grandstander,sans-serif';c.textAlign='center';c.fillText('DO NOT',x,y-32);c.fillText('THROW OUT',x,y-14)}
function wall(c,cam){const a=cam*.92;c.fillStyle='#6d8790';c.fillRect(0,0,VIEW,FLOOR);
  for(let r=0;r<6;r++){const y=48+r*54,o=r%2*62;for(let i=Math.floor((a-o)/124);i<=(a+VIEW)/124;i++){const x=i*124+o-a;c.fillStyle=['#7a959d','#728c95','#7f9aa1'][Math.floor(hash(i*3+r)*3)];c.fillRect(x+2,y+2,120,50)}}
  // The damp comes up the wall
  curve(c,`M0 ${FLOOR}V${FLOOR-44}`+[...Array(Math.ceil(VIEW/60)+2)].map((_,i)=>{const n=Math.floor(a/60)+i,x=n*60-a;return`Q${x+15} ${FLOOR-56-hash(n)*44} ${x+30} ${FLOOR-46-hash(n+3)*22}T${x+60} ${FLOOR-44}`}).join('')+`V${FLOOR}Z`,'#54707a99',null);
  placed([1420,2280,3180,3870,4540],a,120,(x,p)=>{rr(c,x-64,70,128,56,5,'#cfeaf2',INK,5);curve(c,`M${x-61} 124v-16l8 10l7-18l9 16l8-10l8 14l9-20l8 18l9-12l9 14l8-18l8 14l9-8v16Z`,'#7fb35c',INK,2.5);curve(c,`M${x} 70V126`,null,INK,4);beam(c,'#dff3f01f',x,128,56,120,50);
    // Somebody walks past outside. Only the feet can be seen
    if(p===2280){for(const k of[-38,-16])curve(c,`M${x+k} 72V108M${x+k-9} 114L${x+k} 106L${x+k+12} 114`,null,'#e8a02e',6)}});
  placed([300],a,320,x=>stairs(c,x));
  placed([1650,2470,3990],a,180,x=>shelves(c,x));
  placed([1960,2830],a,150,(x,p)=>{const two=p===2830;rr(c,x-66,FLOOR-70,132,64,3,'#cf9f66',INK,4.5);curve(c,`M${x-66} ${FLOOR-52}H${x+66}`,null,'#a87c48',4);rr(c,x-52,FLOOR-128,108,58,3,'#dcae74',INK,4.5);c.fillStyle=INK;c.font='800 19px Grandstander,sans-serif';c.textAlign='center';c.fillText(two?'MORE':'CABLES',x+2,FLOOR-96+(two?-6:3));if(two)c.fillText('CABLES',x+2,FLOOR-80);c.fillText(two?'YET MORE CABLES':'XMAS',x,FLOOR-26,120);curve(c,`M${x+38} ${FLOOR-128}q10-24 24-12t-6 26q-10 14 12 20`,null,INK,4)});
  // Where the towels were
  placed([1290,3700],a,130,(x,p)=>{rr(c,x-60,150,120,9,4,'#b9c4ce',INK,4);for(const k of[-54,54])el(c,x+k,154,8,8,'#dfe7ee',INK,3);sign(c,x,206,132,66,p===1290?['WHO TOOK','MY TOWELS?']:['AND MY','BATHROBE!'],{size:19,rot:-.05})});
  // A hose with bites out of it
  placed([2100],a,120,x=>{el(c,x,196,10,10,'#8b98a6',INK,4);for(const[r,k]of[[46,0],[34,3]])el(c,x+k,232,r,r*.92,null,INK,14);for(const[r,k]of[[46,0],[34,3]])el(c,x+k,232,r,r*.92,null,'#4f9a58',8);for(const[u,v]of[[44,214],[-40,250],[14,275]])for(const q of[-6,5])el(c,x+u+q,v,7,7,'#728c95',null);curve(c,`M${x-44} 236q-8 60 6 ${FLOOR-262}`,null,INK,14);curve(c,`M${x-44} 236q-8 60 6 ${FLOOR-262}`,null,'#4f9a58',8);curve(c,`M${x-46} 300l12 8l-14 6`,'#728c95',INK,3)});
  // Somebody's bed, made of everything that is missing
  placed([4395],a,150,x=>{for(const[u,v,w,k]of[[0,-12,190,'#e0435e'],[-14,-32,160,'#fff8ea'],[12,-52,150,'#7fb2e5'],[-4,-72,118,'#ffc933']])rr(c,x+u-w/2,FLOOR+v-10,w,24,11,k,INK,4);sign(c,x,214,168,64,['NOBODY','LIVES HERE'],{size:22,rot:.03})});
  placed([780,3240],a,130,x=>sign(c,x,196,150,74,['HOME SWEET','DAMP'],{size:21,ink:'#a03a55'}));
  placed([1437],a,120,x=>dollCar(c,x));placed([2243],a,80,x=>safe(c,x));placed([2668],a,90,x=>skis(c,x));placed([3206],a,100,x=>dollBox(c,x));
  // Beams and pipes under the ceiling
  c.fillStyle='#5d4636';c.fillRect(0,0,VIEW,46);curve(c,`M0 46H${VIEW}`,null,INK,5);for(let i=Math.floor(a/210);i<=(a+VIEW)/210+1;i++)rr(c,i*210-a-16,-6,32,60,3,'#765a45',INK,4);
  curve(c,`M-20 60H${VIEW+20}`,null,INK,17);curve(c,`M-20 60H${VIEW+20}`,null,'#c3805a',10);curve(c,`M-20 57H${VIEW+20}`,null,'#e0a57c',2.5);for(let i=Math.floor(a/330);i<=(a+VIEW)/330+1;i++)rr(c,i*330-a+60,48,16,24,4,'#9a5f3e',INK,3.5);
  floor(c,cam)}
// Wet concrete, with a drain, puddles, and the tracks of somebody very big
const foot=(c,x,y,k)=>{el(c,x,y,13*k,6.5*k,'#4f6670aa',null);for(const d of[-6,0,6])el(c,x+15*k,y+d*k*.9,7*k,2.8*k,'#4f6670aa',null)};
function floor(c,cam){c.fillStyle='#8d9c9f';c.fillRect(0,FLOOR-6,VIEW,EDGE-FLOOR+6);c.fillStyle='#00000026';c.fillRect(0,FLOOR-6,VIEW,12);c.strokeStyle='#76868b';c.lineWidth=2.5;for(let i=Math.floor(cam/260)-1;i<=(cam+VIEW)/260+1;i++)floorLine(c,i*260-cam);curve(c,`M0 ${FLOOR+DEPTH*.78}H${VIEW}`,null,'#76868b',2.5);
  for(let i=Math.floor(cam/310)-1;i<=(cam+VIEW)/310+1;i++){const z=DEPTH*(.68+hash(i+7)*.3),x=scatter(cam,i*310+hash(i)*120,z),y=FLOOR+z;el(c,x,y,46+hash(i+2)*34,9+hash(i+2)*5,'#a9c6cf',null);el(c,x-12,y-2,18,3,'#dcedf0',null)}
  // From the stairs to the bed: two and two, all the way along
  for(let i=Math.floor(cam/150)-1;i<=(cam+VIEW)/150+1;i++){const x=i*150-cam,y=FLOOR+DEPTH*(.19+(i%2?.07:-.07));if(i*150<4880)foot(c,x,y,2.1)}
  const y=FLOOR+R.laneZ();for(let i=Math.floor(cam/30)-1;i<=(cam+VIEW)/30+1;i++)rr(c,i*30-cam,y-11,11,23,2,'#8a6242',INK,2.5);for(const d of[-6,7]){curve(c,`M0 ${y+d}H${VIEW}`,null,INK,6);curve(c,`M0 ${y+d-.5}H${VIEW}`,null,'#d5dee6',2.8)}}

// ---------- What moves by itself ----------
function washer(c,x,t){const sh=wave(t,31,1.6);at0(c,x+sh,FLOOR-4,wave(t,23,.012),1,c=>{rr(c,-62,-136,124,134,9,'#eef3f5',INK,5);rr(c,-62,-136,124,28,9,'#cfd8df',INK,4);el(c,-42,-122,7,7,'#e0435e',INK,3);rr(c,-18,-129,66,14,4,'#2b1d33',null);c.fillStyle='#8ef0b0';c.font='800 13px Grandstander,sans-serif';c.textAlign='center';c.fillText('HELP',15,-117);
  el(c,0,-56,43,43,'#b9c4ce',INK,5);el(c,0,-56,32,32,'#6fb4d6',INK,4);c.save();c.beginPath();c.arc(0,-56,30,0,TAU);c.clip();at0(c,0,-56,still.matches?0:t*3.4,1,c=>{rr(c,-24,-6,30,20,6,'#e0435e',INK,3);rr(c,2,-20,22,18,6,'#ffc933',INK,3)});c.restore();curve(c,'M-20-72q8-10 18-10',null,'#fff',4);
  for(let i=0;i<4;i++){const q=still.matches?i/4:(t*.4+i/4)%1;c.globalAlpha=1-q;el(c,48+wave(t+i*2,2,9),-128-q*76,5+i%3*3,5+i%3*3,'#eafcff99','#fff',2);c.globalAlpha=1}})}
const oddSock=(c,col)=>{curve(c,'M-8 0H8V26Q10 34 20 36Q28 44 18 48H0Q-8 46-8 34Z',col,INK,3.5);curve(c,'M-7 8H7',null,'#fff8ea',4)};
function laundry(c,x,t){curve(c,`M${x-190} 84Q${x} 118 ${x+190} 84`,null,INK,4);const hang=(u,y,f)=>at0(c,x+u,y,wave(t+u*.02,1.5,.05),1,c=>{f(c);for(const k of[-12,12])rr(c,k-3,-8,6,14,2,'#e6b87a',INK,2)});
  hang(-150,88,c=>oddSock(c,'#e0435e'));hang(-104,94,c=>oddSock(c,'#ffc933'));
  // Grandpa's blue jumpsuit
  hang(-16,100,c=>{curve(c,'M-26 0H26L58 64L42 72L25 40V86H27L24 152H4L0 104L-4 152H-24L-27 86H-25V40L-42 72L-58 64Z','#3f6ea8',INK,4.5);curve(c,'M0 0V84M-24 86H24',null,'#2c4f7c',3.5);rr(c,6,26,15,14,2,'#5b8cc8',INK,2.5)});
  hang(78,95,c=>oddSock(c,'#7fb35c'));hang(132,89,c=>{for(const s of[0,1])at0(c,s*4,0,s*.1,1,c=>oddSock(c,'#8d6bd1'))})}
const lampAt=(x,t)=>[x+wave(t+x,1.1,9),148];
function life(c,cam,t){const a=cam*.92;placed([1096],a,150,x=>plotter(c,x,t));placed([3812],a,80,x=>rods(c,x,t));placed(WASHERS,a,120,x=>washer(c,x,t));placed(LINES,a,240,x=>laundry(c,x,t));
  placed(BULBS,a,420,x=>{const[X,Y]=lampAt(x,t);curve(c,`M${x} 46L${X} ${Y-18}`,null,INK,4);const g=c.createRadialGradient(X,Y,6,X,Y,190);g.addColorStop(0,'#fff2b8cc');g.addColorStop(.25,'#ffe28a55');g.addColorStop(1,'#ffe28a00');el(c,X,Y,190,190,g,null);rr(c,X-8,Y-24,16,14,3,'#6d6577',INK,3);el(c,X,Y,13,15,'#fff6c9',INK,3.5);curve(c,`M${X-5} ${Y+4}l3-9l4 5l4-7`,null,'#f0a63a',2.5)})}
// Dark in the corners, and warm where the bulbs are
function gloom(c,cam,t){c.fillStyle='#1c224022';c.fillRect(-20,TOP-20,VIEW+40,EDGE-TOP+40);const g=c.createLinearGradient(0,FLOOR+40,0,EDGE);g.addColorStop(0,'#1c224000');g.addColorStop(1,'#1c224055');c.fillStyle=g;c.fillRect(-20,FLOOR+40,VIEW+40,EDGE-FLOOR);
  placed(BULBS,cam*.92,300,x=>{const[X]=lampAt(x,t);c.save();c.translate(X,FLOOR+DEPTH*.5);c.scale(1,.26);const g=c.createRadialGradient(0,0,20,0,0,290);g.addColorStop(0,'#ffe9a33d');g.addColorStop(1,'#ffe9a300');el(c,0,0,290,290,g,null);c.restore()})}

// ---------- The furnace, the bellows, the tub and the duck ----------
// lit: from 0 to 1, how hot it is. puff: just been blown on
function furnace(c,t,lit,puff=0){for(const[x,y]of[[-34,-300],[30,-300]]){curve(c,`M${x} -150V${y}`,null,INK,26);curve(c,`M${x} -150V${y}`,null,'#8b98a6',17)}
  rr(c,-74,-186,148,184,16,'#5f5a70',INK,5.5);rr(c,-74,-186,148,30,14,'#777289',INK,5);for(const x of[-46,46])rr(c,x-13,-8,26,12,3,'#4a4560',INK,4);
  // It is only a furnace. It just looks like that
  for(const x of[-30,30]){el(c,x,-128,16,16,'#fff8ea',INK,4);const k=-2.2+lit*2.6+wave(t,puff?26:3,.12);curve(c,`M${x} -128l${Math.cos(k)*11} ${Math.sin(k)*11}`,null,'#e0435e',4)}curve(c,'M-52-154L-14-146M52-154L14-146',null,INK,6);
  rr(c,-46,-92,92,62,12,'#2b1d33',INK,5);c.save();c.beginPath();c.roundRect(-43,-89,86,56,10);c.clip();const h=.35+lit*.45+puff*.5;el(c,0,-30,60,40*h+10,'#ff7a2e',null);for(let i=0;i<5;i++){const x=-34+i*17,y=-30-(26+i*7%13)*h*1.5-wave(t+i*1.7,8,6);curve(c,`M${x-12} -28Q${x-9} ${y+14} ${x} ${y}Q${x+10} ${y+14} ${x+12} -28Z`,i%2?'#ffc933':'#ff9a3c',null)}c.restore();for(const x of[-23,0,23])curve(c,`M${x} -90V-32`,null,INK,5);rr(c,-46,-92,92,62,12,null,INK,5)}
function drawBellows(c,t,down,mark){at0(c,-34,-12,.14,1,c=>{curve(c,'M4-3H-46',null,INK,13);curve(c,'M4-3H-46',null,'#c3ccd6',7)});const h=40*(1-down)+8;
  curve(c,`M-34 -6L66 ${-h-6}L72 ${-h+4}Q82 ${-h*.5} 70 0Q20 8-34 -2Z`,'#a04a3a');for(let i=1;i<4;i++)curve(c,`M${-30+i*8} ${-6-h*.1*i}L${70+wave(i,1,3)} ${-h*(i/4)}`,null,'#6f2f28',3);
  curve(c,'M-40 2Q20 10 84 2',null,INK,12);curve(c,'M-40 2Q20 10 84 2',null,'#c98d4c',6);curve(c,`M-38 -8L86 ${-h-12}`,null,INK,13);curve(c,`M-38 -8L86 ${-h-12}`,null,'#c98d4c',7);if(mark){c.save();c.translate(26,-h*.55-13);c.rotate(-.32*(1-down));el(c,0,0,20,9,'#ffc933',INK,3);c.restore()}}
function duck(c,x,y,s=1,t=0){at0(c,x,y,wave(t,2.6,.06),s,c=>{curve(c,'M-30-22Q-36-2-14 0H14Q32-2 28-20Q12-14 8-22Q-14-30-30-22Z','#ffc933',INK,3.6);el(c,16,-34,15,14,'#ffc933',INK,3.6);curve(c,'M28-38Q44-36 42-31Q34-26 27-29Z','#ff8a3d',INK,3);el(c,20,-38,2.8,3.6,INK,null);curve(c,'M-16-16Q-4-4 8-13',null,'#d99a1c',3.4)})}
// The tub, standing on its feet with 0,0 in the middle of the floor. fill = how full, warm = steam, arlow = how he looks in it, or nothing. low = how far he has slid under
function tub(c,t,{fill=0,warm=0,arlow='',low=0,duck:ducky=0,bump=0}={}){const rim=-92;
  for(const x of[-104,104])curve(c,`M${x-15} -26Q${x} 6 ${x+(x<0?-14:14)} 2Q${x+(x<0?-20:20)} -8 ${x+16} -26Z`,'#ffc933',INK,4);
  el(c,0,rim,154,21,'#c9d9e0',INK,5);
  if(fill>0){c.save();c.beginPath();c.ellipse(0,rim,150,18,0,0,TAU);c.rect(-150,rim,300,60);c.clip();el(c,0,rim+30-fill*24,146,18,'#7cc4dd','#bfe6f2',3);c.restore()}
  if(arlow){c.save();c.beginPath();c.rect(-300,-420,600,420+rim+10);c.clip();c.translate(-16,-8+low*88+wave(t,1.5,2)-bump*10);c.scale(1.14,1.14);capybara(c,arlow,t);c.restore();
    c.save();c.beginPath();c.ellipse(0,rim,150,18,0,0,TAU);c.clip();c.beginPath();c.rect(-160,rim+3,320,30);c.fillStyle='#7cc4ddcc';c.fill();curve(c,`M-150 ${rim+4}Q-60 ${rim+9+wave(t,2,2)} 0 ${rim+4}T150 ${rim+4}`,null,'#dff5fb',3);c.restore()}
  if(ducky)duck(c,-116+wave(t,.7,6),rim+8,.8,t);
  curve(c,`M-154 ${rim}C-152 -40-130-14-96-14H96C130-14 152-40 154 ${rim}Q0 ${rim+42}-154 ${rim}Z`,'#f4f8f7',INK,5.5);curve(c,`M-132 ${rim+30}C-126-44-110-30-88-28`,null,'#cfdde0',7);curve(c,`M-154 ${rim}Q0 ${rim+42} 154 ${rim}`,null,INK,11);curve(c,`M-154 ${rim}Q0 ${rim+42} 154 ${rim}`,null,'#fff',5);
  if(warm>0)for(let i=0;i<6;i++){const q=still.matches?i/6:(t*.28+i/6)%1,x=-110+i*44;c.globalAlpha=warm*.7*Math.sin(q*Math.PI);curve(c,`M${x} ${rim-2-q*80}q14-14 0-28t0-28`,null,'#fff',8);c.globalAlpha=1}}
// The tap stands on a pipe that comes out of the floor
function tapArt(c,t,turn,on,shake,much=1){at0(c,0,0,shake?Math.sin(shake*2)*.05:0,1,c=>{curve(c,'M0 2V-108Q0-126 22-126H50Q62-126 62-112',null,INK,21);curve(c,'M0 2V-108Q0-126 22-126H50Q62-126 62-112',null,'#c3805a',13);rr(c,-13,-14,26,14,3,'#9a5f3e',INK,4);if(on){const w=(3+much*4)+wave(t,20,1.2);curve(c,'M62-108V-84',null,'#bfe6f2',w*2.4);curve(c,'M62-108V-84',null,'#7cc4dd',w)}
  at0(c,0,-72,turn,1,c=>{for(let i=0;i<3;i++)at0(c,0,0,i*Math.PI/3,1,c=>curve(c,'M-24 0H24',null,INK,9));el(c,0,0,26,26,null,INK,12);for(let i=0;i<3;i++)at0(c,0,0,i*Math.PI/3,1,c=>curve(c,'M-24 0H24',null,'#e0435e',4));el(c,0,0,26,26,null,'#e0435e',6);el(c,0,0,7,7,'#ffc933',INK,3)})})}
// ---------- The train ----------
const wheel=(c,x,r,a)=>{el(c,x,-r,r,r,'#4a4560',INK,4);at0(c,x,-r,a,1,c=>curve(c,`M${-r*.6} 0H${r*.6}M0 ${-r*.6}V${r*.6}`,null,'#c3ccd6',3))};
function engine(c,t,a,held){curve(c,'M40-20L56 -2H30Z','#ffc933',INK,4);rr(c,-46,-26,90,14,3,'#4a4560',INK,4);rr(c,-14,-60,56,38,12,'#e0435e',INK,4.5);rr(c,-44,-84,36,62,5,'#e0435e',INK,4.5);rr(c,-37,-76,21,20,3,'#fff3c4',INK,3.5);rr(c,-50,-92,48,11,4,'#3f7fb0',INK,4);poly(c,[[16,-58],[12,-84],[34,-84],[29,-58]],'#4a4560',INK,4);el(c,2,-62,8,8,'#ffc933',INK,3.5);el(c,43,-42,7,10,'#fff6c9',INK,3.5);for(const y of[-32])curve(c,`M-8 ${y}H40`,null,'#ffc933',4);
  for(const[x,r]of[[-28,15],[6,12],[31,12]])wheel(c,x,r,a);const k=still.matches?0:Math.sin(a)*4;curve(c,`M-28 ${-15+k}H31`,null,INK,7);curve(c,`M-28 ${-15+k}H31`,null,'#c3ccd6',3)
  for(let i=0;i<4;i++){const q=still.matches?i/4:(t*(held?2:1.2)+i/4)%1;c.globalAlpha=(1-q)*.85;el(c,23-q*(held?6:70),-94-q*52,8+q*15,7+q*13,'#fff','#cfd8e2',2.5);c.globalAlpha=1}}
function wagon(c,a,col){curve(c,'M42-12H54',null,INK,7);rr(c,-42,-26,84,15,4,col,INK,4.5);curve(c,'M-34-19H34',null,'#ffffff77',3);for(const x of[-25,25])wheel(c,x,10,a)}
function drawTrain(c,G,t){const T=G.train,y=FLOOR+R.laneZ();
  if(T.f<R.WARN){// It lights up the rails before it comes
    const x=T.dir>0?0:VIEW,k=T.f/R.WARN,g=c.createLinearGradient(x,0,x+T.dir*VIEW,0);g.addColorStop(0,'#fff0a8ee');g.addColorStop(.25+k*.75,'#fff0a800');c.fillStyle=g;c.fillRect(0,y-20,VIEW,40);if(T.f%22<13){alarm(x+T.dir*46,y-30)}}
  const a=still.matches?0:T.x*.06;for(let i=2;i>=0;i--){const x=R.carX(T,i)-G.cam;if(x<-90||x>VIEW+90)continue;c.save();c.translate(x,y+5+(T.held?wave(t,40,1.5):Math.abs(wave(t+i,14,1.4))));el(c,0,0,50,9,'#2b1d3340',null);c.scale(T.dir,1);if(i)wagon(c,a,i===1?'#7fb35c':'#7fb2e5');else engine(c,t,a,T.held);if(i===2&&!G.noDuck)duck(c,-14,-25,.92,t);c.restore()}}
function signal(c,G,s,t){const x=s.x-G.cam,y=FLOOR+R.signalZ();if(x<-60||x>VIEW+60)return;const go=!!G.train,k=s.f>0?Math.sin(s.f*.8)*.12*s.f/60:0;el(c,x,y,24,6,'#2b1d3340',null);at0(c,x,y,k,1,c=>{rr(c,-5,-86,10,86,3,'#dfe7ee',INK,4);for(const v of[-20,-48])rr(c,-4,v,8,13,0,'#e0435e',null);rr(c,-17,-8,34,9,3,'#4a4560',INK,4);rr(c,-17,-138,34,56,9,'#4a4560',INK,4.5);el(c,0,-122,10,10,go?'#ff5a4a':'#5a3240',INK,3);el(c,0,-98,10,10,go?'#2f4a3a':'#7be08a',INK,3);at0(c,0,-142,go?wave(t,24,.4):0,1,c=>{curve(c,'M-15 0Q-14-20 0-20Q14-20 15 0Z','#ffc933',INK,4);el(c,0,2,4,4,INK,null)})})}

// ---------- A sock with an ant in it ----------
FOE_ART.sock=(c,f,t,go)=>{if(f.bare){pageAt(c,0,0,1.25,c=>BUGS.ant(c,t,go));return}const k=go?Math.sin(t*9):wave(t,2.4,.35),h=10+k*7;for(const x of[-22,-8,16,30]){const q=wave(t+x,go?20:3,go?6:1);curve(c,`M${x} -14L${x+q} 0`,null,INK,3.6)}
  const d=`M-38 ${-60-k*3}L-14 ${-66-k*3}Q-10 ${-40-h*.4} 2 ${-38-h*.5}L30 ${-38}Q50-34 48-20Q46-8 30-8H-16Q-32-8-34-26Z`;curve(c,d,'#fff4dc',INK,3.6);c.save();c.clip(new Path2D(d));for(let i=0;i<3;i++)curve(c,`M-42 ${-54+i*13}L-6 ${-60+i*13}`,null,'#e0435e',5.5);el(c,46,-22,17,22,'#e0435e',null);el(c,-30,-10,13,12,'#e0435e',null);c.restore();curve(c,d,null,INK,3.6);
  // Two holes to look out of
  for(const x of[18,32]){el(c,x,-28,7.5,8,'#2b1d33',null);el(c,x+1,-28,4.6,5.4,'#fff',null);el(c,x+2.6,-27,2.3,3,INK,null)}};

// ---------- Arlow ----------
const SIZE=1.24;
function arlowAt(c,b,t,k){const st=b.st==='hop'?'wind':b.st==='sit'?(b.itch?'hurt':'hit'):b.st==='walk'?b.moving?'walk':'idle':b.itch?'hurt':'idle',crouch=b.st==='wind'?Math.min(1,b.f/18):0,q=b.squash/12;c.scale(k*b.face,k);if(st==='wind'){c.translate(0,46)}
  if(crouch)c.scale(1+crouch*.1,1-crouch*.2);if(q>0)c.scale(1+q*.12,1-q*.16);if(b.itch)c.rotate(Math.sin(b.itch*.7)*.03);capybara(c,b.st==='sit'&&b.itch?'hit':st,t)}
const arrow=(c,x,y,t)=>{const m=y+wave(t,5,6);poly(c,[[x-16,m],[x+16,m],[x,m+21]],'#ffc933',INK,4)};
// How many are done, as drops or flames over the thing itself
const dots=(c,x,y,n,of,col)=>{for(let i=0;i<of;i++)el(c,x+(i-(of-1)/2)*19,y,7.5,7.5,i<n?col:'#fff8eacc',INK,3)};
function bathItems(c,G,t,add){const b=G.boss;if(!b)return;const cam=G.cam,love=G.love,talk=G.over==='lost';
  add(-3,()=>pageAt(c,b.furnace-cam,FLOOR-2,1,c=>furnace(c,t,love>1?1:b.puffs/2,b.fire/80)));
  add(1,()=>pageAt(c,b.tap-cam,FLOOR+3,1,c=>tapArt(c,t,b.turns*1.1+(b.shake?-b.shake*.1:0),!love&&b.turns>0,b.shake,b.turns/R.TURNS)));
  add(R.tubZ,()=>{pageAt(c,b.tub-cam,FLOOR+R.tubZ+4,1,c=>tub(c,t,{fill:b.water,warm:love>1?1:0,arlow:b.in?'idle':'',duck:love>2||b.duck&&b.duck.f>=R.TOSS,bump:b.in&&b.st==='bath'?Math.max(0,1-(b.f-90)/20):0}));
    if(b.in)for(let i=0;i<3;i++)loveHeart(c,b.tub-cam-50+i*60,FLOOR-262-Math.abs(wave(t+i,2.2,12)),.9,1)});
  if(!talk&&!love){add(DEPTH+5,()=>{arrow(c,b.tap-cam,FLOOR-190,t);dots(c,b.tap-cam,FLOOR-206,b.turns,R.TURNS,'#7cc4dd')})}
  const sz=R.spotZ();add(sz-1,()=>{const x=b.bellows-cam,y=FLOOR+sz;el(c,x+20,y+3,74,13,'#2b1d3333',null);if(love===1)el(c,x,y,100,30,'#ffc93333','#ffc933',4);c.save();c.translate(x-20,y);drawBellows(c,t,Math.max(0,Math.min(1,b.fire/80*1.6)),0);c.restore()});
  if(!talk&&love===1)add(DEPTH+5,()=>{arrow(c,b.bellows-cam,FLOOR+sz-166,t);dots(c,b.bellows-cam,FLOOR+sz-182,b.puffs,R.PUFFS,'#ff7a2e')});
  if(!talk&&love===2&&!b.duck){const T=G.train;if(T&&T.f>=R.WARN){const x=R.carX(T,2)-cam;add(DEPTH+5,()=>arrow(c,x,FLOOR+R.laneZ()-98,t))}else if(!T)add(DEPTH+5,()=>arrow(c,G.signals.at(-1).x-cam,FLOOR+R.signalZ()-196,t))}
  if(b.duck&&b.duck.f<R.TOSS){const k=b.duck.f/R.TOSS;add(DEPTH+4,()=>at0(c,b.duck.x+(b.tub-110-b.duck.x)*k-cam,FLOOR+b.duck.z*(1-k)-60-Math.sin(k*Math.PI)*150-k*30,k*TAU,1,c=>duck(c,0,0,1,t)))}
  if(b.in&&b.st!=='walk')return;
  // Where he is going to land
  if(['wind','hop'].includes(b.st)){const q=Math.min(1,((b.st==='hop'?R.CROUCH:0)+b.f)/(R.CROUCH+R.JUMP));add(-1,()=>{const x=b.tx-cam,y=FLOOR+b.tz;el(c,x,y,R.SEAT[0]+8,R.SEAT[1],'#e0435e44','#e0435e',4);el(c,x,y,(R.SEAT[0]+8)*q,R.SEAT[1]*q,'#1d121855',null)})}
  add(b.z,()=>{shadow(b.x,b.z,112,b.y);const x=b.x-cam,y=FLOOR+b.z-b.y,k=SIZE*near(b.z);c.save();c.translate(x,y);if(G.cat.z<b.z&&Math.abs(G.cat.x-b.x)<120*k)c.globalAlpha=.55;arlowAt(c,b,t,k);c.restore();
    if(b.st==='wind')alarm(x+b.face*90*k,y-206*k);if(b.st==='sit'&&b.f>30&&!b.itch){c.fillStyle='#fff8ea';c.strokeStyle=INK;c.lineWidth=5;c.font='800 24px Grandstander,sans-serif';c.textAlign='center';const s='♪';c.strokeText(s,x+b.face*150*k,y-150*k-b.f*.5);c.fillText(s,x+b.face*150*k,y-150*k-b.f*.5)}})}

// ---------- The pages where Dot thinks, and where Arlow talks ----------
const railBit=(c,y=100)=>{for(let x=-260;x<270;x+=30)rr(c,x,y-6,11,16,2,'#8a6242',INK,2.5);for(const d of[-3,5])curve(c,`M-268 ${y+d}H268`,null,INK,4)};
const talks=[
[{s:'Grandpa still has his train set! And it still runs.',art:(c,t)=>{railBit(c,92);const x=(t*60%150)-60;pageAt(c,x+60,94,1.2,c=>engine(c,t,t*4));pageAt(c,x-52,94,1.2,c=>{wagon(c,t*4,'#7fb35c')});pageDot(c,t,-196,84,.62,{lean:-.1,aF:[-.4,34]})}},
 {s:'The front is dangerous. But from the side, I could step on and ride!',art:(c,t)=>{railBit(c,92);pageAt(c,110,94,1.2,c=>engine(c,t,t*4));pageAt(c,-6,94,1.2,c=>wagon(c,t*4,'#7fb35c'));pageDot(c,t,-10,64,.7,{happy:1,aF:[-1.1,34]});at0(c,214,40+wave(t,6,4),.5,1.1,c=>BUGS.ant(c,t,true))}}],
[{who:'Arlow',v:'arlowhello',s:'Oh, hello. Were you standing there? I was just about to sit there.',art:(c,t)=>pageAt(c,-24,104,1.16,c=>capybara(c,'idle',t))},
 {s:'He isn’t angry. He’s cold! And nobody ever ran him a bath.',art:(c,t)=>{pageAt(c,96,96,.8,c=>{c.rotate(wave(t,38,.012));capybara(c,'idle',t)});pageDot(c,t,-170,94,.76,{aF:[-.5,36]})}},
 {s:'First the tap. Then the fire. And when he hops, I move!',art:(c,t)=>{pageAt(c,-196,92,.95,c=>tapArt(c,t,t,0,0));pageAt(c,-20,94,.8,c=>furnace(c,t,1));pageAt(c,168,60-Math.abs(wave(t,4,16)),.56,c=>capybara(c,'wind',t));el(c,168,92,66,14,'#e0435e55','#e0435e',4)}}],
[{who:'Arlow',v:'arlowahh',s:'Ahhh. Nobody ever asked me what I wanted.',art:(c,t)=>pageAt(c,-10,108,.92,c=>tub(c,t,{fill:1,warm:1,arlow:'idle',duck:1}))},
 {s:'The largest rodent of all, and nobody even knew he was here?',art:(c,t)=>{pageAt(c,96,104,.72,c=>tub(c,t,{fill:1,warm:1,arlow:'idle',duck:1}));pageDot(c,t,-170,94,.78,{aF:[-.8,30]})}},
 {who:'Arlow',v:'arlowquiet',s:'I was very quiet.',art:(c,t)=>pageAt(c,-10,108,.92,c=>tub(c,t,{fill:1,warm:1,arlow:'idle',low:.55,duck:1}))}]];

SCENES.basement={after:'arlow',n:'Grandpa’s basement',blurb:'It is dark and damp, and all the towels are missing. Find out who is down there.',alt:'Polkadot in Grandpa’s basement, with a model train on the floor',wall,crate:'#c99a62',art:{tub,duck,foot,life,stairs,furnace},
tips:t=>['Big wet footprints. Somebody lives down here!','','That sock is walking! And here is a signal. Swipe it to call the train.','','Here comes the train. Who is that on it?',`Another signal! Call the train when they line up.`,''],
goal:G=>G.love>=LOVE?'Catch any that are left!':G.boss?['Swipe the red tap, and keep it open!','Get Arlow to sit on the bellows!','Swipe the signal, and ride the train to the tub!'][G.love]:'',
won:G=>['The basement is clear!',`Dot caught ${G.caught.length} rodents and ran one very big bath.`],
back(c,G,t){life(c,G.cam,t)},
over(c,G,t){gloom(c,G.cam,t);const b=G.boss,f=b?.st==='bath'&&b.f>=90?b.f-90:-1;
  // The wave when he gets in
  if(f>=0&&f<46){const k=f/46;c.globalAlpha=1-k;const x=b.tub-G.cam;curve(c,`M${x-150-k*900} ${EDGE}Q${x-190-k*900} ${FLOOR-40+k*60} ${x-110-k*820} ${FLOOR+6}Q${x} ${FLOOR+60} ${x+110+k*820} ${FLOOR+6}Q${x+190+k*900} ${FLOOR-40+k*60} ${x+150+k*900} ${EDGE}Z`,'#8fd2e6aa','#eafaff',7);c.globalAlpha=1}},
items(G,t,add){const c=cx;for(const s of G.signals)add(R.signalZ(),()=>signal(c,G,s,t));if(G.train)add(R.laneZ()-(G.riding?23:.5),()=>drawTrain(c,G,t));bathItems(c,G,t,add)},
// On the train he stands higher
hero(c,k,t,p,G){if(G.lift)c.translate(0,-G.lift);drawFighter(c,p)},
talks,
barks:['Somebody very big has been very wet down here.','Three boxes of cables. Nobody knows what they’re for.'],
foeBarks:{sock:['So THAT’S where the other sock went.']},
shouts:{arlowscratch:['the-capybara','That is a nice scratch. A little to the left.'],arlowsorry:['the-capybara','Oh. Was that you? Sorry.'],arlowbend:['the-capybara','Your net bent. They all do that.'],arlowwater:['the-capybara','Is somebody running a bath?'],arlowwarm:['the-capybara','Mmm. My feet are warm.'],arlowducky:['the-capybara','Ducky! I thought I had lost you.']},
hear:{
toot:()=>{[0,.17].forEach((w,i)=>{for(const f of[620,784])beep(f,f*.98,i?.34:.12,'triangle',.05,w)});tell(G.boss&&G.love===2?'Here it comes! Step on from the side, and ride to the tub.':'The train! Step off the rails.',160)},
chuff:()=>beep(170,70,.06,'sawtooth',.018),
trainhit:()=>{shakeT=9},
aboard:e=>{pop(e,'ALL ABOARD!','#b5e0a4',1);[523,659,784].forEach((f,i)=>beep(f,f,.08,'square',.035,i*.07));if(!G.rode&&!G.boss){G.rode=1;tell('Dot is riding the train! Step off, or jump.',300)}},
bowled:e=>{pop(e,'CHOO!','#ffc933',1);shakeT=8},
nudge:e=>{pop(e,'Bonk.','#dfe7ee');beep(240,150,.12,'square',.05);tell('Arlow is sitting on the rails. He has not noticed.',220)},
alight:e=>{pop(e,'Hop!','#c4ecf2');beep(300,620,.12,'square',.03)},
ding:e=>{[1320,1320].forEach((f,i)=>beep(f,f*.99,.22,'triangle',.07,i*.16));burst(e,6,'#ffe07a',{star:1})},
sockoff:e=>{pop(e,'POP!','#fff4dc',1);burst(e,8,'#e0435e');beep(500,1100,.12,'triangle',.07)},
crouch:()=>beep(130,210,.3,'sine',.07),
sit:e=>{shakeT=15;burst(e,14,'#a9c6cf');pop({...e,y:60},'FLUMP!','#c4ecf2',1);beep(110,32,.3,'triangle',.2)},
satOn:e=>{if(e.first)bossSay('arlowsorry');tell('Dot got sat on! When he hops, leave the red circle.',240)},
scratch:e=>{if(e.first)bossSay('arlowscratch');pop(e,e.first?'Ahh...':['Mmm.','Nice.','Lovely.'][Math.floor(Math.random()*3)],'#ffd98a');beep(300,240,.14,'sine',.06)},
bend:e=>{pop(e,'BOING!','#c4ecf2',1);if(e.first)bossSay('arlowbend');beep(180,520,.3,'triangle',.07);tell('He does not fit. The net bent.',220)},
turned:e=>{beep(500+e.n*90,240,.16,'sawtooth',.04);tell(e.n<R.TURNS?'':'The tub is filling! Keep the tap open.',240);pop(e,e.n>=R.TURNS?'WHOOSH!':'Squeak!','#c4ecf2',e.n>=R.TURNS)},
slipped:e=>{pop(e,'Clunk!','#ffb3a0');beep(420,120,.18,'square',.05);tell('That shook the pipes. The tap turned back! Swipe it again.',260)},
pfft:e=>{pop(e,'pfft','#fff8ea');beep(700,300,.1,'sawtooth',.02);tell('Dot is too light. It needs somebody HEAVY.',260)},
whoomp:e=>{pop(e,'WHOOMP!','#ff7a2e',1);hissOut(.6);burst(e,14,'#ff9a3c',{star:1});tell(e.n<R.PUFFS?'It worked! Get him to sit there again.':'',260)},
comfier:e=>{if(e.n<3){bossSay(e.n===1?'arlowwater':'arlowwarm');[523,659,784].forEach((f,i)=>beep(f,f,.14,'square',.045,i*.1));tell(e.n===1?'Now warm it up. Get Arlow to sit on the bellows!':'One more thing. The duck is on the train! Swipe the signal, and ride.',420)}else bossSay('arlowducky')},
toss:()=>{beep(300,1200,.3,'triangle',.06)},plop:e=>{burst(e,10,'#bfe6f2');pop(e,'QUACK!','#ffc933',1);[880,700].forEach((f,i)=>beep(f,f*.7,.12,'square',.05,i*.12))},
splash:e=>{shakeT=18;pop({...e,y:120},'SPLASH!','#bfe6f2',1);burst(e,34,'#bfe6f2');hissOut(.8);beep(160,40,.4,'triangle',.18)}}};
})();
