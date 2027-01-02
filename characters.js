// The main cast, sitting or standing on y=0 and facing us, about 200 units tall. Uses the helpers in art.js.
"use strict";
// An eye with a lid. lid 0 is wide open, look moves the pupil, tilt makes it cross or sad
function eye(c,x,y,w,h,o={}){c.save();c.translate(x,y);c.rotate(o.tilt||0);el(c,0,0,w,h,o.iris||'#fff');c.save();c.beginPath();c.ellipse(0,0,w-1.4,h-1.4,0,0,TAU);c.clip();const px=(o.look||0)*w*.4,py=(o.up||0)*-h*.3;el(c,px,py,w*(o.pupil||.55),h*(o.pupilH||.72),INK,null);el(c,px+w*.2,py-h*.32,w*.22,h*.2,'#fff',null);if(o.pupil!==undefined&&o.pupil<.3)0;else el(c,px-w*.18,py+h*.28,w*.11,h*.1,'#ffffffb0',null);
  if(o.lid){c.fillStyle=o.fur;c.fillRect(-w,-h,w*2,h*2*o.lid);curve(c,`M${-w} ${-h+h*2*o.lid}H${w}`,null,INK,3.4)}c.restore();el(c,0,0,w,h,null);c.restore()}
// A sitting cat. L sets its build, colours (skin: a body in another colour than the head), ears, eyes, markings and what it wears
function sitCat(c,L,t=0){const{fur,w=48,hw=46,hh=39,neck=0}=L,body=L.skin||fur,dark=shade(fur,-.14),hy=-134-neck+wave(t,2.2,1.4),belly=L.belly||shade(body,.35);
  c.save();c.translate(34,-12);c.rotate(wave(t,1.15,.045)+wave(t,.7,.02));c.translate(-34,12);L.tail?.(c,t);c.restore();
  // Haunches, body, front legs
  for(const k of[-1,1]){el(c,k*w*.78,-22,w*.5,24,body);if(L.paw)el(c,k*w*.86,-5,w*.3,7,L.paw)}
  curve(c,`M${-hw*.5} ${hy+22}C${-w*1.02} -86 ${-w*1.12} -34 ${-w*.92} -6Q0 6 ${w*.92} -6C${w*1.12} -34 ${w*1.02} -86 ${hw*.5} ${hy+22}Z`,body);
  c.save();c.beginPath();c.clip(new Path2D(`M${-hw*.5} ${hy+22}C${-w*1.02} -86 ${-w*1.12} -34 ${-w*.92} -6Q0 6 ${w*.92} -6C${w*1.12} -34 ${w*1.02} -86 ${hw*.5} ${hy+22}Z`));el(c,0,-46,w*.6,46,belly,null);L.body?.(c);c.restore();
  for(const k of[-1,1]){if(k===L.up)continue;curve(c,`M${k*17-9} -52L${k*17-10} -8Q${k*17} 5 ${k*17+10} -8L${k*17+9} -52`,L.sock||body);curve(c,`M${k*17-3} -5v5m7-5v5`,null,INK,2);if(L.paw){curve(c,`M${k*17-9.5} -21Q${k*17-5} -27 ${k*17} -22Q${k*17+5} -27 ${k*17+9.5} -21L${k*17+10} -8Q${k*17} 5 ${k*17-10} -8Z`,L.paw);curve(c,`M${k*17-3} -5v5m7-5v5`,null,INK,2)}}
  L.under?.(c,hy);
  // Ears
  for(const k of[-1,1]){const e=L.ear||{},ex=hw*.66*k,tip=hw*(e.out||.8)*k,top=hy-hh-(e.tall||24);poly(c,[[hw*.93*k,hy-8],[tip,top],[hw*.16*k,hy-hh+3]],k<0?(L.earL||fur):(L.earR||fur));poly(c,[[hw*.79*k,hy-hh*.55],[tip*.97,top+12],[hw*.36*k,hy-hh+3]],L.inner||'#f3a3a6',null)}
  L.ears?.(c,hy);
  curve(c,`M${-hw} ${hy}C${-hw} ${hy-hh*1.3} ${hw} ${hy-hh*1.3} ${hw} ${hy}C${hw+3} ${hy+hh*1.05} ${-hw-3} ${hy+hh*1.05} ${-hw} ${hy}Z`,fur);
  c.save();c.clip(new Path2D(`M${-hw} ${hy}C${-hw} ${hy-hh*1.3} ${hw} ${hy-hh*1.3} ${hw} ${hy}C${hw+3} ${hy+hh*1.05} ${-hw-3} ${hy+hh*1.05} ${-hw} ${hy}Z`));c.translate(0,hy);L.face?.(c);c.restore();curve(c,`M${-hw} ${hy}C${-hw} ${hy-hh*1.3} ${hw} ${hy-hh*1.3} ${hw} ${hy}C${hw+3} ${hy+hh*1.05} ${-hw-3} ${hy+hh*1.05} ${-hw} ${hy}Z`,null);
  // Muzzle, nose, mouth, whiskers
  if(L.muzzle)el(c,0,hy+15,20,12.5,L.muzzle,null);
  const E=L.eye||{},gap=E.gap||20;for(const k of[-1,1])eye(c,k*gap,hy-2,E.w||12,E.h||14.5,{...E,lid:blinks(t)?.97:E.lid,fur:E.lidc||fur,tilt:(E.tilt||0)*k,look:(E.look||0)-(E.cross||0)*k});
  const ny=hy+(L.ny||0);poly(c,[[-6,ny+10],[6,ny+10],[0,ny+16]],L.nose||'#e5677d',INK,2.4);(L.mouth||(c=>curve(c,'M0 0q-5 8-12 4m12-4q5 8 12 4',null,L.line||INK,2.8)))(c,c.translate(0,ny+16));c.translate(0,-ny-16);
  for(const k of[-1,1])for(const j of[-5,2,9])curve(c,`M${k*24} ${hy+13+j*.4}Q${k*42} ${hy+11+j} ${k*(hw+20)} ${hy+12+j*1.7}`,null,(L.whisk||INK)+'bb',1.8);
  L.top?.(c,hy,t)}
const ropeTail=(d,col,w=17)=>c=>{curve(c,d,null,INK,w+6.5);curve(c,d,null,col,w)};
const collar=(col,tag)=>(c,hy)=>{curve(c,`M-29 ${hy+30}Q0 ${hy+47} 29 ${hy+30}`,null,INK,14);curve(c,`M-29 ${hy+30}Q0 ${hy+47} 29 ${hy+30}`,null,col,8);c.save();c.translate(0,hy+47);tag(c);c.restore()};
const bell=c=>{el(c,0,2,9,9,'#ffc933');curve(c,'M-8 2H8M0 4V9',null,INK,2.2)};
const DOT='#fff8ea',COAT='#3a3145';
// Tufts of long fur along a line of points
const tufts=(c,p,col)=>{for(const[x,y,dx,dy]of p){curve(c,`M${x-dy*.5} ${y+dx*.5}Q${x+dx*.6} ${y+dy*.6} ${x+dx} ${y+dy}Q${x+dx*.3} ${y+dy*.9} ${x+dy*.5} ${y-dx*.5}Z`,col)}};
const BIB=hy=>`M-27 ${hy+30}Q-36 ${hy+50} -29 ${hy+61}L-20 ${hy+58}L-17 ${hy+74}L-7 ${hy+68}L0 ${hy+86}L8 ${hy+68}L18 ${hy+74}L20 ${hy+58}L29 ${hy+61}Q36 ${hy+50} 27 ${hy+30}Z`;
// A long-haired tuxedo cat: black, with a white bib, white paws, a dab of white on the chin and huge white whiskers
const polkadot=(o={})=>({fur:COAT,belly:COAT,w:56,hw:48,hh:39,paw:DOT,line:DOT,whisk:'#ffffff',nose:'#75647f',ear:{tall:27,out:.98},inner:'#6d5a70',
  tail:c=>{ropeTail('M40-14C98-4 108-52 84-78',COAT,27)(c)},
  ears:(c,hy)=>{tufts(c,[[-44,hy+8,-15,3],[44,hy+8,15,3],[-41,hy+20,-14,9],[41,hy+20,14,9]],COAT);for(const k of[-1,1])curve(c,`M${k*37} ${hy-30}l${k*9}-13M${k*31} ${hy-33}l${k*7}-15`,null,'#cfc3d6',2)},
  face:c=>el(c,0,33,11,7,DOT,null),
  eye:{iris:'#b5e0a4',w:13.5,h:15.5,pupil:.6,pupilH:.76,up:.35},
  under:(c,hy)=>{curve(c,BIB(hy),DOT);collar('#e0435e',bell)(c,hy)},
  top:(c,hy)=>{for(const k of[-1,1])curve(c,`M${k*15} ${hy-19}Q${k*20} ${hy-42} ${k*31} ${hy-54}M${k*22} ${hy-18}Q${k*32} ${hy-36} ${k*47} ${hy-42}`,null,'#ffffffdd',1.8)},...o});
const MASK='#4c3830';
const CAST={
polkadot:{n:'Polkadot',role:'The hero',feel:'Lazy, hungry and braver than anyone expects. Would like it known that this was not his idea.',look:'Long black fur with a white bib, white paws and a dab of white on the chin. Pale green eyes, usually aimed at the food dispenser, and the biggest whiskers in the neighborhood.',bg:'#eda24f',draw:(c,t)=>sitCat(c,polkadot(),t)},
ivy:{n:'Ivy',role:'The other cat',feel:'Bored by everything, especially you. Sees far more than she lets on.',look:'Sleek brown tabby with bold forehead stripes, tall ears and a brick-pink nose. Half-closed gold eyes that never quite look at you, and a leaf on her collar.',bg:'#b9d8c2',draw:(c,t)=>sitCat(c,{fur:'#a08a6c',belly:'#c9b594',w:40,hw:43,hh:35,neck:16,muzzle:'#efe2cb',nose:'#c9694f',inner:'#d3a08e',whisk:'#ffffff',ear:{tall:32,out:.9},
  tail:c=>{const d='M34-10C80 6 88-26 70-46C56-62 78-84 92-72';ropeTail(d,'#a08a6c',14)(c);for(const q of['M62-5L66-17','M80-17L70-26','M76-37L65-33'])curve(c,q,null,'#4a3b30',5);curve(c,'M68-65C73-76 84-78 92-72',null,'#4a3b30',14)},
  body:c=>{for(const y of[-92,-76,-60,-44,-28])for(const k of[-1,1])curve(c,`M${k*50} ${y}Q${k*36} ${y+7} ${k*24} ${y+1}`,null,'#4a3b30',5)},
  face:c=>{for(const k of[-1,1]){curve(c,`M${k*6}-36L${k*5}-17M${k*17}-34Q${k*15}-26 ${k*13}-19`,null,'#4a3b30',5);curve(c,`M${k*45}-1L${k*34} 1M${k*44} 12L${k*33} 10`,null,'#4a3b30',4);for(const[x,y]of[[10,15],[15,18],[14,12]])el(c,k*x,y,1.3,1.3,'#4a3b30',null)}el(c,0,29,14,7,'#fffaf0',null)},
  eye:{iris:'#e6cf4e',w:12.5,h:13,lid:.42,look:.75,pupil:.42,tilt:.12},
  mouth:c=>curve(c,'M0 0Q-2 6-9 5M0 0Q3 6 11 2',null,INK,2.8),
  under:(c,hy)=>{for(const k of[-1,1])for(const y of[-42,-33])curve(c,`M${k*17-8} ${y}h16`,null,'#4a3b30',4);collar('#2f7d4c',c=>{curve(c,'M0-4C-15-2-12 12 0 20C12 12 15-2 0-4Z','#6fcf7f');curve(c,'M0 0V15',null,'#2f7d4c',2)})(c,hy)},
  top:(c,hy)=>{for(const k of[-1,1])curve(c,`M${k*32} ${hy-9}l${k*8}-6`,null,INK,3)}},t)},
buck:{n:'Cousin Buck',role:'Lives in Ted’s trailer',feel:'Friendly, proud and a bit lonely. Always has one more thing to show you before you go.',look:'Big white cat with a dark brown mask and ears, a white blaze and a squished face. Blue eyes, a bit crossed, and a smudge on his lip. Trucker cap, one snaggletooth and a piece of straw to chew.',bg:'#c9d99a',draw:(c,t)=>sitCat(c,{fur:'#fffaf0',belly:'#ffffff',w:62,hw:57,hh:37,ear:{tall:15,out:.98},earL:MASK,earR:MASK,inner:'#8d7377',ny:-10,nose:'#2e2433',whisk:'#8d7f8d',
  tail:c=>ropeTail('M46-14C96 0 116-32 100-60C94-72 104-80 112-78',MASK,20)(c),
  // The mask covers the top of the head and both eyes, split by a white blaze
  face:c=>{for(const k of[-1,1]){curve(c,`M${k*5}-44Q${k*9}-20 ${k*12} 4Q${k*26} 17 ${k*44} 9Q${k*60} 4 ${k*62}-44Z`,'#7a563f',null);el(c,k*25,-3,17,16,MASK,null)}},
  eye:{iris:'#7fb4e8',w:14,h:13.5,lid:.1,lidc:MASK,tilt:.08,gap:25,cross:.85,pupil:.42,pupilH:.5,up:-.25},
  // Short flat nose, a wide smile, a smudge and one big tooth
  mouth:c=>{curve(c,'M0 0V6M0 6Q-9 0-19 7Q-25 12-30 7M0 6Q9 0 19 7Q25 12 30 7',null,INK,2.8);curve(c,'M-15 8Q0 26 15 8Q0 12-15 8Z','#8a3446',INK,2.6);poly(c,[[3,10],[12,9],[8,19]],'#fff',INK,1.8);el(c,-3,22,5,2.6,'#5a4648',null);curve(c,'M-21 10L-52 17',null,INK,6);curve(c,'M-21 10L-52 17',null,'#f1d264',3)},
  under:(c,hy)=>{curve(c,`M-39 ${hy+25}Q0 ${hy+49} 39 ${hy+25}L33 ${hy+42}Q12 ${hy+52} 0 ${hy+72}Q-12 ${hy+52} -33 ${hy+42}Z`,'#c8453b');for(const[x,y]of[[-19,42],[0,50],[19,42],[0,62]])el(c,x,hy+y,2.7,2.7,'#fff',null)},
  top:(c,hy)=>{curve(c,`M-44 ${hy-19}C-43 ${hy-70} 43 ${hy-70} 44 ${hy-19}Q0 ${hy-33} -44 ${hy-19}Z`,'#3f7f6c');curve(c,`M-25 ${hy-25}C-26 ${hy-63} 26 ${hy-63} 25 ${hy-25}Q0 ${hy-30} -25 ${hy-25}Z`,'#fff4dc');curve(c,`M-46 ${hy-19}Q0 ${hy-38} 46 ${hy-19}Q36 ${hy-8} 0 ${hy-16}Q-36 ${hy-8} -46 ${hy-19}Z`,'#2f6555');drawIcon(c,'wood',0,hy-41,.55)}},t)},
prince:{n:'Prince',role:'The villain across the street',feel:'Prince, the Feared. Smooth, patient and very sure of himself. He is raising a kingdom of creepy-crawlies, and thinks it’s better to be feared than loved.',look:'All sharp angles. Yellow slit eyes, a notched ear and a scar. In the dark you only see the eyes.',bg:'#8f7fb5',draw:(c,t,o)=>sitCat(c,{...o,fur:'#322a40',belly:'#3f3650',w:37,hw:42,hh:33,neck:26,inner:'#6a4a68',nose:'#7d5c80',whisk:'#1b1424',ear:{tall:40,out:.98},
  tail:c=>{ropeTail('M30-10C84 4 92-52 66-82C50-104 72-128 86-112','#322a40',11)(c)},
  body:c=>curve(c,'M-36-96Q-46-52-34-18',null,'#574a6e',5),
  face:c=>curve(c,'M-36-6Q-32-28-12-33',null,'#574a6e',5),
  eye:{iris:'#ffd83d',w:14,h:11.5,lid:.28,pupil:.17,pupilH:.9,tilt:-.3},
  mouth:c=>{curve(c,'M-17 1Q-4 9 0 0Q6 10 21-3',null,'#a792c4',2.8);poly(c,[[9,4],[15,2],[13,10]],'#fff',INK,1.5)},
  top:(c,hy)=>{curve(c,`M27 ${hy-23}L14 ${hy+15}M25 ${hy-12}l-10-3M20 ${hy+5}l-9-3`,null,'#b98aa0',2.8);poly(c,[[-46,hy-52],[-32,hy-47],[-45,hy-40]],'#8f7fb5',null);curve(c,`M-42 ${hy-54}L-32 ${hy-47}L-42 ${hy-39}`,null,INK,3)}},t)},
royal:{n:'Royal',role:'A boss first, then runs the gym',feel:'A cheerful meathead who only wants to work out. Nobody had ever beaten him, until a slightly flabby cat did.',look:'Chocolate-brown rabbit all over, with pale rings around dark eyes, enormous ears, a purple sweatband and a coach’s whistle.',bg:'#cdbcf0',draw:(c,t)=>{const hy=-116+wave(t,2.2,1.4),f='#7d6152',pale='#a58874';
  el(c,46,-18,15,14,'#a58874');for(const k of[-1,1])el(c,k*32,-10,27,12,f);curve(c,`M-22 ${hy+18}C-54-74-52-20-40-8Q0 4 40-8C52-20 54-74 22 ${hy+18}Z`,f);el(c,0,-42,25,33,pale,null);
  for(const k of[-1,1]){c.save();c.translate(k*17,hy-24);c.rotate(k*(.13+(k>0?wave(t,1.7,.05):0)));curve(c,'M-13 6C-22-42-15-88 0-90C15-88 22-42 13 6Z',f);curve(c,'M-6 2C-11-38-8-72 0-75C8-72 11-38 6 2Z','#b08d78',null);c.restore()}
  curve(c,'M-24-46Q-12-54 0-47Q12-54 24-46M0-68V-47',null,'#8a6d59',3);for(const k of[-1,1]){curve(c,`M${k*20}-84C${k*62}-96 ${k*88}-62 ${k*68}-38C${k*60}-28 ${k*40}-32 ${k*36}-42C${k*34}-50 ${k*44}-56 ${k*48}-52C${k*46}-62 ${k*36}-66 ${k*28}-62Z`,f);curve(c,`M${k*54}-76q${k*14} 8 ${k*11} 22`,null,'#a58874',3.5)}
  el(c,0,hy,38,33,f);for(const k of[-1,1])el(c,k*16,hy-1,11,13.5,'#d8bfa6',null);
  for(const k of[-1,1]){eye(c,k*16,hy-1,8.5,11,{iris:'#5b3524',pupil:.7,lid:blinks(t)?.96:0,fur:'#d8bfa6'});curve(c,`M${k*7} ${hy-13}L${k*25} ${hy-16}`,null,INK,4)}
  curve(c,`M-37 ${hy-15}Q0 ${hy-34} 37 ${hy-15}L35 ${hy-25}Q0 ${hy-44} -35 ${hy-25}Z`,'#7d55c7');curve(c,`M-31 ${hy-23}Q0 ${hy-37} 31 ${hy-23}`,null,'#c9b1f2',2.5);
  for(const k of[-1,1])el(c,k*8,hy+16,10,8,pale,null);rr(c,-6,hy+19,12,11,2,'#fff',INK,2.4);curve(c,`M0 ${hy+19}V${hy+29}M-10 ${hy+19}Q0 ${hy+23} 10 ${hy+19}`,null,INK,2.4);poly(c,[[-6,hy+9],[6,hy+9],[0,hy+15]],'#e98a96',INK,2.2);
  curve(c,`M-24 ${hy+29}Q0 ${hy+76} 24 ${hy+29}`,null,'#7d55c7',4);c.save();c.translate(0,hy+59);el(c,0,0,10,9,'#ffc933');rr(c,4,-9,16,8,2,'#ffc933');el(c,0,1,3.4,3.4,INK,null);c.restore()}},
bessie:{n:'Bessie',role:'The hen in the coop',feel:'Has never had a bad thought, or many thoughts at all. Sits wherever she likes. Wins every argument.',look:'A giant round hen with tiny legs and eyes that point in two directions. The mouse is there for size.',bg:'#f6b98d',draw:(c,t,alone,run)=>{const b=wave(t,2,1.5),f='#c5613a';
  // run = how fast her feet go. One is in the air while the other pushes back
  for(const k of[-1,1]){const a=run?t*run+(k>0?Math.PI:0):0,x=k*(run?12:24)+(run?-Math.cos(a)*24:0),y=run?-Math.max(0,Math.sin(a))*20-3:-3;for(const[col,w]of[[INK,9],['#f4b13c',4.5]])curve(c,`M${k*(run?14:24)}-28L${x} ${y}M${x} ${y}l-13 4m13-4l13 4m-13-4v6`,null,col,w)}
  curve(c,'M64-86C92-150 124-136 110-110C136-116 136-88 114-84C130-72 108-56 78-62Z','#8f3f2c');
  curve(c,`M-20 ${-184+b}C-52 ${-180+b} -50-140-66-116C-98-70-72-18 4-18C84-18 104-70 78-106C60-128 26-124 18-150C16 ${-176+b} 0 ${-186+b} -20 ${-184+b}Z`,f);
  curve(c,'M-52-70C-44-34 10-28 28-40',null,'#e58c5c',6);for(const[x,y]of[[-46,-92],[-28,-82],[-10,-92],[-36,-62],[-16,-60],[4,-74]])curve(c,`M${x-8} ${y}q8 10 16 0`,null,'#e58c5c',4);
  curve(c,'M20-98C62-112 92-86 80-58C66-40 32-46 20-66Z','#a94c30');curve(c,'M36-66Q48-56 60-62M42-80Q56-70 72-76',null,'#7d3322',4);
  c.save();c.translate(-22,-152+b);curve(c,'M-15-29C-26-52-8-56-6-44C-4-62 14-58 11-43C22-54 32-38 18-26Z','#e0435e');curve(c,'M-15 18C-24 40-8 44-4 28C0 42 14 38 8 18Z','#e0435e');eye(c,-14,-8,10,11.5,{pupil:.42,pupilH:.42,look:-.6,up:.5});eye(c,12,-9,11.5,13,{pupil:.4,pupilH:.4,look:.7,up:-.5});poly(c,[[-15,6],[13,5],[-2,22]],'#f4b13c');curve(c,'M-12 9Q0 14 9 9',null,INK,2);c.restore();
  if(alone)return;c.save();c.translate(-104,0);c.scale(.36,.36);drawRodent(c,'mouse',{t});c.restore()}},
millie:{n:'Millie',role:'Polkadot’s owner',feel:'Bossy in a loving way. Certain that everybody needs a job, cats included.',look:'Short, with blonde hair in a messy bun, one raised eyebrow, hands on hips and odd socks.',bg:'#a9d6ea',draw:(c,t,more)=>person(c,t,{skin:'#ffd9bd',hair:'#f7cf62',shirt:'#fff3d6',main:'#4b86b4',socks:['#e0435e','#7dc46a'],shoes:'#5b4660',h:1,brow:1,arms:'hips',bun:1,...more})},
grandpa:{n:'Grandpa',role:'Owns the shop and the basement',feel:'Can fix anything, slowly. Blames that darn chisel for his thumb, and has no idea that a rat has it.',look:'A long-sleeved blue jumpsuit, short white hair combed to one side, rosy cheeks and two bandages on one thumb. His orange Kubota tractor is never far away.',bg:'#cfe0a6',draw:(c,t,alone)=>{if(alone)return grandpa(c,t);tractor(c,t);c.save();c.translate(50,0);grandpa(c,t);c.restore()}},
grandma:{n:'Grandma',role:'Owns the pantry and the She Shed',feel:'Warm, busy and always sure that you have not eaten enough. Counts her cookies, and the count is off.',look:'Short, wavy honey-blonde hair, light blue glasses, a straw gardening hat with a daisy, a flower dress, a black and white patterned bag and a plate of cookies.',bg:'#bfe0c8',draw:(c,t)=>grandma(c,t)},
poppy:{n:'Poppy',role:'The girl across the street',feel:'Sweet, unstoppable and holding a bonnet. The only thing Prince is afraid of.',look:'Poppy-red dress, dark pigtails, freckles, a gap in her teeth, and a doll bonnet ready to go.',bg:'#f7b7bd',draw:(c,t)=>person(c,t,{skin:'#e3a77e',hair:'#5a3328',shirt:'#e23f3f',main:'#e23f3f',socks:['#fff','#fff'],shoes:'#2f2438',h:.84,arms:'grab',pig:1,dress:1})}};
function person(c,t,o){c.save();c.scale(o.h,o.h);const hy=-150+wave(t,2.2,1.2),limb=(d,w,col)=>{curve(c,d,null,INK,w+6);curve(c,d,null,col,w)};
  if(o.bun)el(c,10,hy-54,20,18,o.hair);if(o.pig)for(const k of[-1,1]){c.save();c.translate(k*46,hy-12);c.rotate(k*(-.35+wave(t,2.4,.07)));curve(c,'M-9-10C-20 16-14 40 0 52C14 40 20 16 9-10Z',o.hair);el(c,0,-9,8,7,'#ffc933');c.restore()}
  curve(c,`M-46 ${hy+2}C-58 ${hy-58} 58 ${hy-58} 46 ${hy+2}${o.bun?`Q50 ${hy+30} 38 ${hy+38}H-38Q-50 ${hy+30} -46 ${hy+2}`:`Q0 ${hy+30} -46 ${hy+2}`}Z`,o.hair);
  for(const[i,k]of[[0,-1],[1,1]]){c.save();if(o.step)c.translate(0,-Math.max(0,Math.sin(o.step+(i?Math.PI:0)))*9);limb(`M${k*13}-46V-16`,12,o.dress?o.skin:o.main);limb(`M${k*13}-19V-12`,12,o.socks[i]);curve(c,`M${k*13-10} 0Q${k*13-12+k*2}-15 ${k*13+k*4}-13Q${k*13+12+k*4}-12 ${k*13+11+k*4} 0Z`,o.shoes);c.restore()}
  if(o.arms==='grab')for(const k of[-1,1])limb(`M${k*20}-98Q${k*50}-94 ${k*58}-${k<0?116:108}`,10,o.skin);
  if(o.arms==='point'){limb('M-22-98L-50-78L-28-58',11,o.shirt);limb('M22-98L74-88',11,o.shirt)}
  if(o.arms==='hips')for(const k of[-1,1])limb(`M${k*22}-98L${k*50}-78L${k*28}-58`,11,o.shirt);
  // Thrown up, when she screams
  if(o.arms==='up')for(const k of[-1,1]){limb(`M${k*22}-98L${k*54}-88L${k*58}-126`,11,o.shirt);el(c,k*58,-134,8.5,9.5,o.skin,INK,2.8)}
  if(o.dress){curve(c,'M-20-106H20L46-38Q0-24-46-38Z',o.main);curve(c,'M-42-46Q0-32 42-46',null,'#fff',4);curve(c,'M-15-107Q0-84 15-107Z','#fff');for(const[x,y]of[[-16,-66],[12,-72],[0,-52],[27,-55],[-29,-51]]){el(c,x,y,4,4,'#ff9a8a',null)}}
  else{rr(c,-26,-108,52,38,12,o.shirt);curve(c,'M-26-72H26L24-40H3L0-46L-3-40H-24Z',o.main);rr(c,-17,-92,34,28,4,o.main);curve(c,'M-15-90L-19-107M15-90L19-107',null,INK,9);curve(c,'M-15-90L-19-107M15-90L19-107',null,o.main,4.5);for(const k of[-1,1])el(c,k*13,-87,3,3,'#ffc933',INK,1.5)}
  // A hand on the hip: fingers curl round the front, thumb tucked behind
  const onHip=k=>{c.save();c.translate(k*27,-59);c.scale(k,1);c.rotate(.35);curve(c,'M9-7C2-10-8-9-10-4C-11-1-9 1-8 2C-10 4-8 7-5 7C-4 10 1 10 3 8C7 9 10 5 10 1Z',o.skin,INK,2.8);curve(c,'M-8 2L-2 1M-5 7L0 5',null,INK,2);c.restore()};
  if(o.arms==='hips')for(const k of[-1,1])onHip(k);
  // A pointing hand: one long finger, the others folded under, thumb on top
  if(o.arms==='point'){onHip(-1);c.save();c.translate(76,-87);c.rotate(.05);curve(c,'M-7-8C-1-10 5-8 8-7L22-6C27-5 27 0 22 0L11 0C13 2 12 5 9 5C10 8 7 10 4 9C2 11-3 10-7 7Z',o.skin,INK,2.8);curve(c,'M11 0H4M9 5L3 4.5M-2-8C2-6 6-5 7-2C5 0 1-1-2-3',null,INK,2);c.restore()}
  // Head
  for(const k of[-1,1])el(c,k*41,hy+7,7,9,o.skin);el(c,0,hy+3,41,38,o.skin);for(const k of[-1,1])el(c,k*26,hy+17,8,5,'#f2807a66',null);
  for(const k of[-1,1])eye(c,k*15,hy+4,8,11,{pupil:.62,look:o.brow?.2:0,lid:blinks(t)?.96:0,fur:o.skin});
  if(o.brow){curve(c,`M-25 ${hy-9}Q-15 ${hy-11} -7 ${hy-6}`,null,'#a5742b',4.5);curve(c,`M7 ${hy-13}Q16 ${hy-23} 26 ${hy-14}`,null,'#a5742b',4.5);if(o.talk)el(c,1,hy+25,7,2+o.talk*6,'#7a2b3c',INK,2.6);else curve(c,`M-8 ${hy+25}Q3 ${hy+21} 11 ${hy+25}`,null,INK,3)}
  else{for(const k of[-1,1])curve(c,`M${k*8} ${hy-13}Q${k*16} ${hy-19} ${k*24} ${hy-12}`,null,o.hair,4);curve(c,`M-17 ${hy+18}Q0 ${hy+44} 17 ${hy+18}Z`,'#7a2b3c');rr(c,-11,hy+18.5,9,6,1,'#fff',null);rr(c,3,hy+18.5,9,6,1,'#fff',null);for(const[x,y]of[[-29,12],[-23,9],[23,9],[29,12],[-26,15],[26,15]])el(c,x,hy+y,1.5,1.5,'#a8633f',null)}
  curve(c,`M-3 ${hy+14}q3 3 6 0`,null,shade(o.skin,-.3),2.6);
  if(o.pig)curve(c,`M-42 ${hy+1}C-44 ${hy-46} 44 ${hy-46} 42 ${hy+1}Q34 ${hy-20} 0 ${hy-21}Q-34 ${hy-20} -42 ${hy+1}Z`,o.hair);else{curve(c,`M-42 ${hy+3}C-46 ${hy-46} 46 ${hy-46} 42 ${hy+3}Q38 ${hy-17} 17 ${hy-23}Q-6 ${hy-9} -31 ${hy-15}Q-39 ${hy-10} -42 ${hy+3}Z`,o.hair);curve(c,`M17 ${hy-23}Q20 ${hy-31} 14 ${hy-37}`,null,'#d19f35',3)}
  if(o.arms==='grab'){for(const[x,y]of[[-58,-117],[58,-109]])el(c,x,y,7.5,7.5,o.skin);c.save();c.translate(70,-122);c.rotate(.2);bonnet(c);c.restore()}
  c.restore()}
// Grandma and Grandpa: grown-ups, so longer in the leg and smaller in the head than person()
const thick=(c,d,w,col)=>{curve(c,d,null,INK,w+6);curve(c,d,null,col,w)};
function grandpa(c,t){const hy=-165+wave(t,2,1.1),blue='#3f78b8',dk=shade('#3f78b8',-.2),lt=shade('#3f78b8',.35),skin='#ffcdb0',hair='#f4efe6';
  for(const k of[-1,1]){thick(c,`M${k*17}-60V-14`,22,blue);curve(c,`M${k*17-11}-17h22`,null,dk,4);curve(c,`M${k*17-13} 0Q${k*17-14+k*2}-15 ${k*17+k*3}-14Q${k*17+14+k*4}-13 ${k*17+14+k*4} 0Z`,'#7a5238')}
  // A hand on the hip, in a long sleeve with a cuff
  thick(c,'M-31-117L-61-93L-41-71',15,blue);curve(c,'M-52-76L-41-86',null,dk,4);
  // One-piece jumpsuit over a comfortable tummy: grey T-shirt, collar, zip, belt seam and chest pockets
  curve(c,'M-36-114Q-32-131-15-132H15Q32-131 36-114C50-92 48-66 31-50H5L0-58L-5-50H-31C-48-66-50-92-36-114Z',blue);for(const k of[-1,1])rr(c,k*17-11,-56,22,12,0,blue,null);curve(c,'M-11-133H11L0-114Z','#9aa0a8',INK,2.4);for(const k of[-1,1])curve(c,`M${k*9}-135L${k*23}-131L${k*17}-114L0-114Z`,lt,INK,2.6);
  curve(c,'M0-113V-60',null,INK,5);curve(c,'M0-113V-60',null,'#dfe7ee',2);rr(c,-2.5,-112,5,8,1.5,'#dfe7ee',INK,1.6);curve(c,'M-43-72Q0-63 43-72',null,dk,3.4);for(const k of[-1,1]){rr(c,k*19-9,-103,18,15,3,blue,INK,2.4);curve(c,`M${k*19-8}-98h16`,null,dk,2.6)}curve(c,'M-14-101V-110',null,INK,5.5);curve(c,'M-14-101V-110',null,'#ffc933',2.6);
  el(c,-38,-69,8,7.5,skin);
  // Short white hair at the sides, a broad jaw, rosy cheeks
  for(const k of[-1,1]){el(c,k*34,hy-7,7,11,hair);el(c,k*37,hy+4,7.5,10,skin);curve(c,`M${k*39} ${hy}q${-k*5} 3 ${-k*2} 8`,null,shade(skin,-.25),2)}
  curve(c,`M-35 ${hy-10}C-36 ${hy+8} -36 ${hy+22} -25 ${hy+31}Q0 ${hy+43} 25 ${hy+31}C36 ${hy+22} 36 ${hy+8} 35 ${hy-10}C34 ${hy-52} -34 ${hy-52} -35 ${hy-10}Z`,skin);for(const k of[-1,1])el(c,k*22,hy+13,8.5,6,'#ee705f5c',null);
  for(const k of[-1,1]){eye(c,k*13.5,hy+1,6.6,7.6,{pupil:.7,lid:blinks(t)?.96:.12,fur:skin});curve(c,`M${k*6} ${hy-10}Q${k*14} ${hy-14} ${k*23} ${hy-8}`,null,'#c9b59c',4.5);curve(c,`M${k*25} ${hy+3}l${k*5}-2m${-k*5} 5l${k*5} 1`,null,shade(skin,-.22),1.8)}
  curve(c,`M-3 ${hy+2}Q-9 ${hy+13} -5 ${hy+15}Q0 ${hy+18} 5 ${hy+15}Q9 ${hy+13} 3 ${hy+2}`,shade(skin,-.05),shade(skin,-.35),2.6);curve(c,`M-14 ${hy+22}Q0 ${hy+31} 14 ${hy+22}M-16 ${hy+20}l-2 3M16 ${hy+20}l2 3`,null,INK,3);curve(c,`M-5 ${hy+33}q5 3 10 0`,null,shade(skin,-.22),2.2);
  // Short white hair, combed over to one side
  curve(c,`M-38 ${hy-3}C-45 ${hy-34} -26 ${hy-53} 2 ${hy-53}C30 ${hy-53} 44 ${hy-32} 38 ${hy-3}Q35 ${hy-8} 34 ${hy-17}Q28 ${hy-27} 18 ${hy-31}Q-4 ${hy-27} -22 ${hy-33}Q-32 ${hy-27} -34 ${hy-16}Q-35 ${hy-8} -38 ${hy-3}Z`,hair);
  curve(c,`M-20 ${hy-35}Q-2 ${hy-48} 22 ${hy-42}M-6 ${hy-32}Q10 ${hy-41} 29 ${hy-32}M-33 ${hy-22}Q-32 ${hy-34} -23 ${hy-41}`,null,'#d3cbbd',2.4);
  // The bandaged thumb
  thick(c,'M32-116Q56-98 61-126',15,blue);curve(c,'M52-121L69-119',null,dk,4);c.save();c.translate(62,-138);c.rotate(wave(t,2,.05));rr(c,-6,-27,12,26,6,skin);for(const y of[-22,-12]){rr(c,-7.5,y,15,7,2,'#fff4dc',INK,2);el(c,0,y+3.5,1.2,1.2,'#c99a78',null)}rr(c,-11,-7,22,20,7,skin);curve(c,'M11-1H1M11 4H1M10 9H2',null,INK,2);c.restore()}
// Grandpa's tractor, nose to the left
function tractor(c,t){const or='#f0692b',dk='#3a3540',b=wave(t,9,.5),wheel=(x,r,rim)=>{for(let i=0;i<18;i++){const a=i*TAU/18;curve(c,`M${x+Math.cos(a)*(r-3)} ${-r+Math.sin(a)*(r-3)}L${x+Math.cos(a+.12)*(r+2)} ${-r+Math.sin(a+.12)*(r+2)}`,null,INK,r*.17)}el(c,x,-r,r,r,dk);el(c,x,-r,r*.58,r*.58,rim);el(c,x,-r,r*.2,r*.2,'#fff1d6');for(let i=0;i<5;i++){const a=i*TAU/5;el(c,x+Math.cos(a)*r*.38,-r+Math.sin(a)*r*.38,1.8,1.8,INK,null)}};
  c.save();c.translate(-6,-10);c.save();c.translate(0,b);
  // Roll bar, seat, steering wheel, exhaust
  thick(c,'M20-84V-196',6,'#5a5560');curve(c,'M4-96Q0-122 10-126Q18-124 18-92Z',dk);rr(c,-14,-94,34,9,4,dk);thick(c,'M-34-88L-22-114',4,'#5a5560');curve(c,'M-34-120L-10-110',null,INK,8);curve(c,'M-34-120L-10-110',null,'#6b6572',3.4);thick(c,'M-78-100V-138L-84-146',5,'#6b6572');for(let i=0;i<3;i++){const k=still.matches?i/3:(t*.5+i/3)%1;c.save();c.globalAlpha=.7*(1-k);el(c,-88-k*12,-150-k*36,4+k*8,4+k*7,'#fff',null);c.restore()}
  // Chassis, hood, grille and headlight
  rr(c,-112,-56,130,18,4,'#5a5560');curve(c,'M-122-54V-84Q-121-101-104-103L-34-107Q-26-106-26-98V-52H-122Z',or);curve(c,'M-112-95Q-80-99-38-101',null,'#ffa36e',4);rr(c,-125,-88,12,33,3,dk);for(const y of[-81,-74,-67,-60])curve(c,`M-122 ${y}h6`,null,'#8b8592',2);el(c,-107,-86,6,5,'#fff3b8',INK,2.4);
  rr(c,-98,-81,66,17,3,'#fff4dc',INK,2.4);c.fillStyle=INK;c.font='800 15px Grandstander,sans-serif';c.textAlign='center';c.fillText('Kubota',-65,-67.5);
  c.restore();wheel(-90,24,or);wheel(34,45,or);c.save();c.translate(0,b);curve(c,'M-20-66C-16-112 78-114 88-68L76-66C66-96 2-98-6-64Z',or);c.restore();c.restore()}
function grandma(c,t){const hy=-163+wave(t,2,1.1),skin='#ffd2b4',hair='#dcb66f',shirt='#8a78cf',rim='#8dbbe0';
  for(const k of[-1,1]){thick(c,`M${k*15}-62V-14`,11,'#efc3a2');curve(c,`M${k*15-12} 0Q${k*15-13+k*2}-15 ${k*15+k*3}-14Q${k*15+13+k*4}-13 ${k*15+13+k*4} 0Z`,'#d9708c')}
  thick(c,'M-25-118L-52-94L-30-74',12,shirt);
  // A dress covered in flowers, with a white collar and a red belt
  const D='M-24-120Q-22-131-12-131H12Q22-131 24-120L21-90L45-40Q0-25-45-40L-21-90Z';curve(c,D,shirt);c.save();c.clip(new Path2D(D));for(const[x,y,k]of[[-13,-113,'#fff'],[10,-107,'#ffd34d'],[-6,-98,'#ff9fb8'],[-19,-74,'#ffd34d'],[1,-79,'#fff'],[19,-73,'#ff9fb8'],[-31,-53,'#fff'],[-11,-59,'#ff9fb8'],[10,-56,'#ffd34d'],[31,-54,'#fff'],[-20,-39,'#ffd34d'],[1,-38,'#fff'],[21,-38,'#ff9fb8']]){for(let i=0;i<5;i++)el(c,x+Math.cos(i*TAU/5)*3.7,y+Math.sin(i*TAU/5)*3.7,2.9,2.9,k,null);el(c,x,y,2.2,2.2,k==='#ffd34d'?'#fff':'#f2a92c',null)}c.restore();curve(c,D,null);
  curve(c,'M-21-90Q0-84 21-90',null,INK,9);curve(c,'M-21-90Q0-84 21-90',null,'#e0435e',4.5);
  // Black and white patterned bag, worn across
  curve(c,'M16-126Q-4-98-25-72',null,INK,6.5);curve(c,'M16-126Q-4-98-25-72',null,'#e9e4da',2.6);const B='M-46-74Q-30-81-12-73L-9-49Q-29-39-48-50Z';curve(c,B,'#34303d');c.save();c.clip(new Path2D(B));for(const[x,y]of[[-39,-66],[-26,-59],[-15,-67],[-40,-50],[-14,-50]]){el(c,x,y,4.4,4.4,null,'#f4efe6',2);el(c,x,y,1.4,1.4,'#f4efe6',null)}c.restore();curve(c,'M-44-71Q-29-77-14-70',null,'#c9ced6',2.6);curve(c,B,null);
  el(c,-30,-77,7,7,skin);for(const k of[-1,1])curve(c,`M0-128L${k*17}-131Q${k*20}-119 ${k*9}-115Z`,'#fff',INK,2.4);
  // Short wavy hair behind a slim face
  curve(c,`M0 ${hy-38}C-34 ${hy-40} -44 ${hy-20} -39 ${hy-6}Q-49 ${hy+3} -41 ${hy+12}Q-48 ${hy+22} -36 ${hy+27}Q-30 ${hy+35} -20 ${hy+28}H20Q30 ${hy+35} 36 ${hy+27}Q48 ${hy+22} 41 ${hy+12}Q49 ${hy+3} 39 ${hy-6}C44 ${hy-20} 34 ${hy-40} 0 ${hy-38}Z`,hair);
  curve(c,`M-30 ${hy-8}C-31 ${hy+14} -20 ${hy+35} 0 ${hy+35}C20 ${hy+35} 31 ${hy+14} 30 ${hy-8}Q0 ${hy-46} -30 ${hy-8}Z`,skin);for(const k of[-1,1]){el(c,k*18,hy+14,6.5,4.2,'#f2807a59',null);curve(c,`M${k*15} ${hy+18}q${k*4} 4 ${k*2} 8`,null,shade(skin,-.2),1.8)}
  for(const k of[-1,1]){eye(c,k*12.5,hy-1,6,7.2,{pupil:.68,lid:blinks(t)?.96:0,fur:skin});curve(c,`M${k*3} ${hy-6}Q${k*13} ${hy-13} ${k*25} ${hy-9}Q${k*25} ${hy+9} ${k*13} ${hy+9}Q${k*3} ${hy+8} ${k*3} ${hy-6}Z`,'#ffffff30',INK,5);curve(c,`M${k*3} ${hy-6}Q${k*13} ${hy-13} ${k*25} ${hy-9}Q${k*25} ${hy+9} ${k*13} ${hy+9}Q${k*3} ${hy+8} ${k*3} ${hy-6}Z`,null,rim,2.6);curve(c,`M${k*7} ${hy-15}Q${k*14} ${hy-19} ${k*22} ${hy-15}`,null,shade(hair,-.3),3)}curve(c,`M-3 ${hy-3}Q0 ${hy-6} 3 ${hy-3}`,null,rim,3);
  curve(c,`M-1 ${hy+5}q5 6-1 8q-3 1-4-1`,null,shade(skin,-.3),2.4);curve(c,`M-11 ${hy+20}Q0 ${hy+31} 11 ${hy+20}Z`,'#8a3446',INK,2.6);
  // Loose waves over the forehead and temples
  curve(c,`M-34 ${hy-2}C-38 ${hy-38} 38 ${hy-38} 34 ${hy-2}Q28 ${hy-10} 25 ${hy-19}Q12 ${hy-14} 2 ${hy-23}Q-12 ${hy-13} -24 ${hy-18}Q-26 ${hy-8} -34 ${hy-2}Z`,hair);for(const k of[-1,1])curve(c,`M${k*36} ${hy+3}q${-k*4} 7 ${k} 12q${-k*5} 5-0 9`,null,shade(hair,-.22),2.4);
    // Gardening hat: a wide straw brim, a ribbon and a daisy
    curve(c,`M-66 ${hy-16}Q-46 ${hy-37} 0 ${hy-37}Q46 ${hy-37} 66 ${hy-16}Q34 ${hy-25} 0 ${hy-25}Q-34 ${hy-25} -66 ${hy-16}Z`,'#e9c25c');curve(c,`M-33 ${hy-32}C-33 ${hy-64} 33 ${hy-64} 33 ${hy-32}Q0 ${hy-39} -33 ${hy-32}Z`,'#f5d67c');curve(c,`M-33 ${hy-33}Q-33 ${hy-41} -31 ${hy-44}Q0 ${hy-51} 31 ${hy-44}Q33 ${hy-41} 33 ${hy-33}Q0 ${hy-39} -33 ${hy-33}Z`,'#e0435e');curve(c,`M-16 ${hy-52}q5-4 11-4`,null,'#fff1b8',3);for(let i=0;i<7;i++)el(c,22+Math.cos(i*TAU/7)*7,hy-43+Math.sin(i*TAU/7)*7,4.4,4.4,'#fff',INK,1.8);el(c,22,hy-43,4.6,4.6,'#ffc933',INK,1.8)
  // A plate of cookies
  thick(c,'M25-117Q42-88 60-98',12,shirt);el(c,63,-100,7.5,7.5,skin);el(c,72,-108,27,7,'#fff');for(const[x,y]of[[60,-114],[83,-114],[72,-121]]){el(c,x,y,11,7,'#d98a49');for(const[a,b]of[[-4,-1],[3,-3],[2,2]])el(c,x+a,y+b,1.7,1.5,'#5a3328',null)}for(const x of[64,80])curve(c,`M${x}-134q-5-6 0-12t0-12`,null,'#ffffffcc',3)}
const bonnet=(c,worn)=>{if(!worn)curve(c,'M-15 14Q-24 32-13 38M15 14Q24 32 13 38',null,'#e0435e',4);for(let i=0;i<9;i++){const a=Math.PI*(1-i/8);el(c,Math.cos(a)*25,8-Math.sin(a)*27,7.5,7.5,'#fff',INK,2.4)}curve(c,'M-23 12C-26-25 26-25 23 12Q0 2-23 12Z','#ff9fb8');for(const[x,y]of[[-9,-5],[8,-7],[0,-14]])el(c,x,y,2.6,2.6,'#fff',null)};
// Polkadot in other moods, to test that the face can act
const MOODS={
hungry:['Hungry',(c,t)=>sitCat(c,polkadot({eye:{iris:'#b5e0a4',w:15,h:18,pupil:.8,pupilH:.86,up:.7},mouth:c=>{curve(c,'M-7 3Q0-3 7 3Q6 14 0 14Q-6 14-7 3Z','#7a2b3c');curve(c,'M9 7q5 9 0 13q-6-4 0-13','#a8dcf5',INK,2)}}),t)],
battle:['Ready for action',(c,t)=>sitCat(c,polkadot({eye:{iris:'#b5e0a4',w:14,h:16,pupil:.72,pupilH:.8,up:.2},mouth:c=>{curve(c,'M-13 1Q0 6 13 1Q10 14 0 14Q-10 14-13 1Z','#7a2b3c');el(c,0,11,5,2.6,'#f08a9c',null)}}),t)],
doll:['Caught by Poppy',(c,t)=>sitCat(c,polkadot({eye:{iris:'#b5e0a4',w:13,h:14,lid:.34,pupil:.6},mouth:c=>curve(c,'M-9 2Q0 9 9 2',null,DOT,3),
  under:(c,hy)=>{curve(c,`M-30 ${hy+28}L-66-30Q0-6 66-30L30 ${hy+28}Q0 ${hy+44} -30 ${hy+28}Z`,'#ffb3c7');for(let i=0;i<9;i++)el(c,-60+i*15,-25+Math.sin(i/8*3.14)*8,9,8,'#fff',INK,2.4);for(const[x,y]of[[-28,-62],[0,-50],[28,-62],[-12,-78],[14,-80]])el(c,x,y,4.5,4.5,'#fff',null)},
  top:(c,hy)=>{for(const k of[-1,1])curve(c,`M${k*46} ${hy-6}Q${k*47} ${hy+34} ${k*8} ${hy+43}`,null,INK,8),curve(c,`M${k*46} ${hy-6}Q${k*47} ${hy+34} ${k*8} ${hy+43}`,null,'#e0435e',4);c.save();c.translate(0,hy-24);c.scale(1.75,1.35);bonnet(c,true);c.restore();c.save();c.translate(0,hy+45);c.scale(1.2,1.2);HATS.bow(c);c.restore()}}),t)],
crawl:['In the dungeon',(c,t)=>{c.save();c.scale(1.7,1.7);drawCat(c,{t,walk:true});c.restore()}]};

// ---------- Polkadot on his hind legs, for fights and heroic moments. His poses are below ----------
// Besides the angles below, a pose can have: uF, uB = how far a foot is lifted, tw = how far the tail swings round, head = how far the head tilts, turn = 1 to 0 while he spins, shut = eyes closed, fade = how strong the arc is
// Where his arms are, before he leans. The near arm starts on his left and the far one on his right. Thrown wide open, they change sides, and a long reach pulls the shoulder along.
// up = the near arm goes behind his head, so that no paw covers his face
function armsOf(p){const k=v=>Math.max(0,Math.min(1,v)),[a,l]=p.aF,[b,m]=p.aB,wide=k((-Math.cos(b)-Math.max(0,Math.sin(b)))/.6),open=wide*k(Math.cos(a)*2),sF=(-7+Math.max(0,l-30)*.4*k(Math.cos(a)))*(1-open)+13*open,sB=11-19*wide;
  return{sF,sB,up:p.net===undefined&&Math.sin(a)<-.55,front:[sF+Math.cos(a)*l,-72+Math.sin(a)*l],back:[sB+Math.cos(b)*m,-72+Math.sin(b)*m]}}
// Where a paw is, counted from his feet, for whatever he holds in it
const dotPaw=(p,which='front')=>{const[x,y]=armsOf(p)[which],q=Math.abs(p.lean)>.6?0:p.lean,Y=y+36;return[x*Math.cos(q)-Y*Math.sin(q),-36+x*Math.sin(q)+Y*Math.cos(q)-(p.bob||0)]};
// What Dot wears in a fight: see KIT in fight.js
let worn={};
function drawFighter(c,p){const fur='#3a3145',dot='#fff8ea',big=Math.abs(p.lean)>.6,limb=(x0,y0,x1,y1,w,bend)=>{const mx=(x0+x1)/2+(y1-y0)*bend,my=(y0+y1)/2-(x1-x0)*bend;rope(c,`M${x0} ${y0}Q${mx} ${my} ${x1} ${y1}`,fur,w)};
  const leg=(x,a,up=0)=>{const fx=x+Math.sin(a)*32,fy=-31+Math.cos(a)*27-up;limb(x,-33,fx,fy,12,(a>0?-.18:.12)-Math.min(.5,up*.03));if(worn.boots){const red=worn.boots>1?'#ffc933':'#e0435e',lie=Math.max(0,Math.min(1,(Math.abs(p.lean)-.3)/.4));c.save();c.translate(fx,fy);c.rotate(-Math.sign(a)*Math.max(0,Math.abs(a)-.5*(1-lie)));
      // Springs under the sole, and the shaft goes up around his leg
      for(let i=0;i<2;i++)curve(c,`M${-6} ${7-i*3}h17`,null,INK,2.4);curve(c,'M-9-15H8V-6Q18-6 17 3Q17 4 15 4H-9Z',red,INK,3);curve(c,'M-9-11.500H8',null,'#fff8ea',3);c.restore()}else el(c,fx+4,fy,10,6,dot)};
  c.save();
  // The wind of a pounce or a slide lies flat, whichever way he leans
  if(p.arc===4){c.save();c.globalAlpha*=p.fade??1;for(const[x,y]of p.lean<0?[[-52,-62],[-66,-42],[-56,-22]]:[[-62,-84],[-74,-60],[-60,-36]])curve(c,`M${x} ${y}h-32`,null,'#fffffff0',5);c.restore()}
  c.translate(0,-(p.bob||0));if(p.turn!==undefined)c.scale(Math.max(.5,p.turn),1);if(big){c.translate(0,-44);c.rotate(p.lean*.92);c.translate(0,44)}
  leg(-8,p.lB,p.uB);
  const small=big?0:p.lean;c.save();c.translate(0,-36);c.rotate(small);c.translate(0,36);
  // A long-haired tail: thick, with a shaggy end
  c.save();c.translate(-14,-34);c.rotate(p.tw||0);const ty=-44+p.tail;tufts(c,[[-31,ty+13,-11,-9],[-34,ty+27,-13,-3],[-24,ty+3,-3,-14],[-20,-8,-9,8]],fur);rope(c,`M0 0C-32 14 -42 -18 -32 ${ty}`,fur,17);curve(c,`M-41 ${ty+2}Q-41 ${ty-9} -28 ${ty-19}Q-22 ${ty-8} -23 ${ty+2}`,fur);el(c,-32,ty+3,7.5,8,fur,null);c.restore();
  const A=armsOf(p),hold=(x,[px,py])=>{limb(x,-72,px,py,10,-.22*Math.max(-1,Math.min(1,(px-x+6)/16)));el(c,px,py,8,7.5,dot);if(!worn.wraps&&worn.tiger!=='claws')return;
    // Both point the way his arm does
    const b=-.22*Math.max(-1,Math.min(1,(px-x+6)/16));c.save();c.translate(px,py);c.rotate(Math.atan2(py-((py-72)/2-(px-x)*b),px-((x+px)/2+(py+72)*b)));
    // The claws come out when he strikes
    if(worn.tiger==='claws'){const n=p.arc?16:7;for(const q of[-5,0,5])curve(c,`M4 ${q-2.4}Q${4+n*.7} ${q-2} ${5+n} ${q+2}Q${4+n*.5} ${q+2.600} 4 ${q+2.4}Z`,'#ffc933',INK,1.8);el(c,0,0,7.2,6.8,dot,null)}
    if(worn.wraps){curve(c,'M2-8.500Q6 0 2 8.500L-15 7.500Q-17 0-15-7.500Z',worn.wraps>1?'#e0435e':'#7fb2e5',INK,2.6);curve(c,'M-12-5L-9 6M-6-6L-2 6.500',null,'#fff8ea',2.4)}c.restore()};
  hold(A.sB,A.back);
  // The lunch box hangs on his back, and slips behind him when he lies on it. Its strap goes over the chest
  if(worn.lunch){const k=Math.max(0,Math.min(1,(-p.lean-.45)/.5));c.save();c.translate(-27+20*k,-58-(p.bob||0)*.22);c.rotate(-.12+(p.tw||0)*.15);curve(c,'M-6-10q6-9 12 0',null,INK,3.4);rr(c,-14,-10,27,21,5,worn.lunch>1?'#ffc933':'#8fd14f',INK,3);curve(c,'M-14-2H13',null,INK,2.4);rr(c,-4,-5,7,6,1.5,'#c9d3dc',INK,1.8);c.restore()}
  // Shaggy fur down his back
  tufts(c,[[-20,-58,-9,8],[-22,-42,-9,8]],fur);
  curve(c,'M-13-88C-28-66-30-34-14-26Q0-19 16-26C30-36 26-68 14-88Z',fur);poly(c,[[1,-86],[20,-82],[23,-66],[17,-69],[14,-54],[8,-62],[2,-58]],dot,INK,2.4);if(worn.lunch)for(const[l,w]of[[INK,8],['#a06d40',4]])curve(c,'M-13-82Q8-72 18-44',null,l,w);
  c.restore();leg(9,p.lF,p.uF);c.save();c.translate(0,-36);c.rotate(small);c.translate(0,36);
  if(A.up)hold(A.sF,A.front);c.save();c.translate(8,-92);c.rotate((big?-p.lean*.75:0)+(p.head||0));c.translate(-8,92);catHead(c,9,-106,{hurt:p.hurt,happy:p.happy,shut:p.shut,mask:worn.tiger==='mask',gold:worn.tiger==='lives',bell:worn.tiger==='bell',collar:worn.collar,fly:Math.abs(p.lean)*1.6},p.tail);if(worn.tiger==='lives')star(c,9,-135-Math.abs(p.tail)*.25,7,'#ffc933',INK,2.4);c.restore();
  if(p.net!==undefined){const[px,py]=A.front;c.save();c.translate(px,py);c.rotate(p.net);if(worn.net)c.scale(1+worn.net*.16,1+worn.net*.16);
    // Like a real butterfly net: the hoop lies in line with the pole and opens towards the swing, so it comes down over a mouse. The bag trails behind
    curve(c,'M55-3C50-34 66-54 84-52C102-50 112-26 107-3Q81-14 55-3Z','#ffffff66',INK,2);for(const q of['M60-8L93-49','M76-10L105-36','M59-32L78-10','M68-48L97-9','M88-51L107-20'])curve(c,q,null,'#ffffffcc',1.6);
    curve(c,'M-22 0H56',null,INK,9);curve(c,'M-22 0H56',null,'#c98d4c',5);el(c,81,0,26,8,null,INK,8);el(c,81,0,26,8,null,worn.net>1?'#e0435e':'#ffc933',4);c.restore()}
  if(!A.up)hold(A.sF,A.front);c.restore();
  if(p.arc){c.globalAlpha*=p.fade??1;const s=(d)=>{curve(c,d,null,'#ffffffe6',7);curve(c,d,null,'#ffe07a',3)};
    if(p.arc===1){s('M52-104Q92-78 66-46');s('M42-98Q76-76 55-52')}if(p.arc===2){s('M34-20Q110-50 62-132');s('M30-34Q88-60 50-120')}if(p.arc===3){s('M30-86Q92-62 62-14');s('M26-74Q74-56 52-20')}if(p.arc===5){c.scale(1/Math.max(.5,p.turn??1),1);el(c,0,-48,84,24,null,'#ffffffe6',7);el(c,0,-48,84,24,null,'#ffe07a',3)}}
  c.restore()}

// ---------- Polkadot on his hind legs ----------
// Arm angles: 0 points ahead, negative is up. Leg angles: 0 is straight down, positive is ahead
// A foot on the floor goes back exactly as fast as he goes forward, so it doesn't slide. The other one is lifted and swings ahead
const stepFoot=(s,q,far,high,bob)=>{const a=Math.asin(s*far/32);return[a,-31+Math.cos(a)*27-(bob-4)+Math.max(0,q)*high]};
function stanceOf(c,t){const q=(a,b)=>Math.max(0,Math.min(1,(c.f-a)/(b-a))),mix=(a,b,k)=>a+(b-a)*k,b={lean:0,bob:wave(t,5,1.4),aF:[.3+wave(t,2.5,.06),27],aB:[.1+wave(t,2.5,.06),22],lF:.32,lB:-.32,uF:0,uB:0,tail:wave(t,3,6),tw:wave(t,1.7,.07),head:wave(t,1.25,.035)};
  // How fast he goes up or down, from 1 to -1. The Dev page counts in halves
  const v=Math.max(-1,Math.min(1,c.y===undefined?(c.vy||0)*2:c.vy/9.6));
  switch(c.st){
  case'walk':{const run=c.run,a=c.f*(run?.55:.34),s=Math.sin(a),o=Math.cos(a),bob=run?Math.abs(s)*8:Math.abs(o)*3.4,fly=run?Math.abs(s)**3*7:0,[lF,uF]=stepFoot(s,o,run?27:17,run?15:9,bob),[lB,uB]=stepFoot(-s,-o,run?27:17,run?15:9,bob);
    const foot={lF,lB,uF:uF+fly,uB:uB+fly};if(run)return{...b,...foot,lean:.42,bob,aF:[1.1+s*1.2,28],aB:[1.1-s*1.2,28],tail:16-Math.abs(s)*7,tw:-.5+o*.1,head:-.2};
    return{...b,...foot,lean:.1,bob,aF:[1.05+s*.8,26],aB:[1.05-s*.8,26],tail:o*3,tw:s*.09,head:-.04}}
  // He pulls the paw back, it is all the way out when it hits, and then it falls
  case'swipe1':{const w=q(0,2.5)*(1-q(2.5,4)),k=q(2.5,4),e=q(8,15);return{...b,lean:mix(-.14*w+.3*k,.1,e),bob:-3*w,aF:c.f<4?[mix(2.2,-.1,k),mix(22,48,k)]:[mix(-.1,.95,e),mix(48,29,e)],aB:[mix(.4,1.9,k*(1-e)),24],lF:mix(.35,.7,k),lB:-.5,arc:c.f>=3.5&&c.f<11?1:0,fade:1-q(7,11),tw:.3*w-.35*k*(1-e),head:-.1*k}}
  case'swipe2':{const w=q(0,2.5)*(1-q(2.5,4)),k=q(2.5,4),e=q(8,15);return{...b,lean:mix(.05+.37*k,.12,e),bob:-3*w,aB:c.f<4?[mix(1.9,-.08,k),mix(22,46,k)]:[mix(-.08,.8,e),mix(46,29,e)],aF:[mix(.6,2.1,k*(1-e)),25],lF:mix(.5,.75,k),lB:mix(-.4,-.7,k),arc:c.f>=3.5&&c.f<11?1:0,fade:1-q(7,11),tw:.2*w-.4*k*(1-e),head:-.14*k}}
  // From down by his feet to high over his head, with a hop
  case'swipe3':{const w=q(0,4)*(1-q(4,6)),k=q(4.5,9),e=q(15,24),hop=Math.sin(q(5,18)*Math.PI);return{...b,lean:mix(.38*w-.2*k,0,e),bob:hop*13-6*w,aF:[mix(1.75-2.55*k,-.2,e),mix(38+14*k,29,e)],aB:[mix(1.7-2.2*k,.2,e),mix(30+18*k,27,e)],lF:mix(.55,.15,hop),lB:mix(-.45,-.5,hop),uF:hop*7,arc:c.f>=6&&c.f<16?2:0,fade:1-q(10,16),tw:.35*w-.5*k*(1-e),tail:-10*k*(1-e),head:-.1*k*(1-e)}}
  // On his back, feet first
  case'slide':{const e=q(21,30);return{...b,lean:mix(-1.05,-.1,e),lF:mix(1.72,.6,e),lB:mix(1.12,-.2,e),uB:6*(1-e),aF:[mix(2.7,0,e),29],aB:[mix(-2.5,.2,e),32],arc:c.f<20?4:0,fade:1-q(12,20),tail:8,tw:mix(.75,0,e),bob:mix(-17,0,e),head:.12}}
  // Stretched out on the way up, curled up at the top, and both paws come down with him
  case'leap':{const u=Math.max(0,v),d=q(0,3)*Math.max(0,-v-.45)/.55;return{...b,lean:mix(.2,.56,u)+.2*d,lF:mix(1.05,-.35,u)-.4*d,lB:mix(.55,-.85,u)-.2*d,aF:[mix(-.6,-.3,u)+.8*d,44],aB:[mix(-2.45,-.55,u)+2.2*d,40],tail:mix(-18,14,u),tw:mix(.25,-.5,u),head:-.12}}
  case'spin':{const a=c.f*.42,e=q(21,28);return{...b,lean:.08,bob:9*Math.sin(q(0,24)*Math.PI),lF:.5,lB:-.45,aF:[mix(0,-.18,e),mix(44,29,e)],aB:[mix(Math.PI,.2,e),mix(44,27,e)],arc:c.f<22?5:0,fade:1-q(14,22),turn:c.f<22?Math.abs(Math.cos(a)):1,flip:c.f<22&&Math.cos(a)<0,tail:-10,tw:-.35*(1-e)}}
  case'jump':{const u=Math.abs(v);return{...b,lean:.04+.1*v,lF:mix(1.15,v>0?.1:.55,u),lB:mix(.45,v>0?-.35:-.1,u),uF:(1-u)*8,uB:(1-u)*8,aF:[mix(-.55,.15,Math.max(0,v)),35],aB:[mix(-2.6,-2.9,Math.max(0,v)),34],tail:mix(-6,v>0?18:-24,u),tw:-.3*v,head:-.1*v}}
  case'air':{const k=q(1,5),e=q(12,22);return{...b,lean:mix(.02,.4,k)-.2*e,lF:1.1,lB:.5,uB:6,aF:[mix(-.6,.72,k),mix(40,44,k)-14*e],aB:[mix(-2.3,2.5,k*.2),30],arc:c.f>=2&&c.f<13?3:0,fade:1-q(8,13),tail:-16,tw:.25*k,head:-.1}}
  case'pounce':{const e=q(24,30),d=q(13,24);return{...b,lean:mix(1.15*q(-1,5),.1,e),lF:mix(-.55,.75,d),lB:mix(-.95,.15,d),aF:[mix(-.72+.45*d,.1,e),mix(50,29,e)],aB:[mix(-.95+.35*d,.3,e),mix(50,27,e)],arc:c.f>4&&c.f<24?4:0,fade:1-q(16,24),tail:mix(14,-8,d),tw:mix(-.55,.2,d),bob:-5*Math.sin(e*Math.PI)}}
  // The net goes up and back, comes down over the mouse, and bounces once
  case'net':{const w=q(0,5),k=q(6,12),z=k*k*(3-2*k),e=c.f>12?Math.sin((c.f-12)*.7)*Math.exp(-(c.f-12)*.3):0;return{...b,lean:-.2*w+.5*z,bob:-4*w*(1-k),lF:mix(.4,.75,z),lB:-.5,net:mix(-1.7-.65*w,.2-e*.14,z),aF:[mix(-2.45,.12,z),mix(38,40,z)],aB:[mix(-2.2,.3,z),mix(36,46,z)],tail:-10*w+14*z,tw:.2*w-.5*z,head:-.12*z}}
  // Energy: a quick dash, a cough that gets out of hand, and a blow out of nowhere
  case'dodge':{const e=q(13,22),d=Math.sign((c.vx||0)*(c.face||1))||1;return{...b,lean:mix(.42*d,0,e),bob:mix(-7,0,e),lF:mix(1,.32,e),lB:mix(-1,-.32,e),aF:[mix(2.4,.3,e),27],aB:[mix(2.7,.1,e),26],tail:10,tw:-.4*d*(1-e),head:-.1}}
  case'hairball':{const g=1-q(9,12),k=q(10,13),e=q(20,33),s=wave(c.f,1.3,1)*g;return{...b,lean:mix(mix(.36+s*.07,.62,k),0,e),bob:mix(-6+s*3,-2,k)*(1-e),aF:[mix(.9,.3,e),25],aB:[mix(.8,.1,e),24],lF:.5,lB:-.45,tail:mix(-14,0,e),tw:.3*(1-e),head:mix(mix(.22,-.25,k),0,e),shut:g>.5,hurt:0}}
  case'shadow':{const k=q(13,18),e=q(26,38);return c.f<12?{...b,lean:.3,bob:-9*q(0,8),lF:.9,lB:-.7,aF:[1.5,24],aB:[1.7,24],tail:12}:{...b,lean:mix(mix(-.3,.5,k),0,e),bob:mix(12,0,k),aF:[mix(mix(-1.9,.5,k),.3,e),mix(46,29,e)],aB:[mix(mix(-1.7,.6,k),.1,e),mix(44,27,e)],lF:.6,lB:-.5,arc:c.f>=15&&c.f<24?2:0,fade:1-q(18,24),tail:-10*(1-e),tw:-.4*(1-e)}}
  case'hurt':{const k=1-q(6,18),z=wave(c.f,1.1,.05)*k;return{...b,lean:-.4*k+z,hurt:1,bob:5*Math.sin(q(0,9)*Math.PI),aF:[mix(.1,-.3,k),mix(29,40,k)],aB:[mix(.3,-2.75,k),mix(27,36,k)],lF:mix(.32,.85,k),lB:mix(-.32,.15,k),uF:8*k,tail:-16*k,tw:.35*k,head:-.12*k}}
  // Flat on his back, paws in the air, after one small bounce
  case'down':{const k=q(0,14),z=k*k,h=Math.sin(q(14,22)*Math.PI)*5;return{...b,lean:-1.62*z,hurt:1,aF:[mix(-.3,.5,z)+wave(t,3,.05)*z,mix(38,28,z)],aB:[mix(-2.6,.05,z),27],lF:mix(.3,.45,z),lB:mix(-.1,-.05,z),uF:4*z,bob:-13*z+h,tail:mix(-10,6,z),tw:mix(.3,.75,z),head:-.05*z}}
  case'win':{const s=wave(t,6),k=Math.abs(s);return{...b,happy:1,lean:s*.07,bob:k*10-3*(1-k)**3,aF:[-.72-k*.12,42+k*6],aB:[-2.45+k*.12,40+k*6],lF:.3+k*.25,lB:-.3-k*.2,uF:k*4,uB:k*4,tail:-8*k,tw:s*.22,head:s*.09}}}
  return{...b,shut:blinks(t)}}
// The game asks for the same cat again and again, so one pose can flow into the next. A copy of him shares his list of hits
const dotWas=new WeakMap();
function poseOf(c,t){const P=stanceOf(c,t),was=dotWas.get(c)||c.hit&&dotWas.get(c.hit)||{};dotWas.set(c,was);if(c.hit)dotWas.set(c.hit,was);const net=P.net,turn=P.turn;settle(was,c.st+(c.run?'r':''),t,P,MOVES_FAST.has(c.st)?34:19,0);if(net!==undefined)P.net=net;if(turn!==undefined)P.turn=turn;return P}
const MOVES_FAST=new Set(['swipe1','swipe2','swipe3','air','hurt','spin','net','dodge','shadow']);
