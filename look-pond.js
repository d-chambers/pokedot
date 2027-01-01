// How it looks and sounds. scenes.js says what every part is for.
"use strict";
(()=>{
const L=STAGES.pond,WATER='#3f9fc6',LIGHT='#8fd3e8',MUD='#7b6a48',GRASS='#9dbb67',FOAM='#eafaff';
const text=(c,s,x,y,size,col=INK)=>{c.fillStyle=col;c.font=`800 ${size}px Grandstander,sans-serif`;c.textAlign='center';c.fillText(s,x,y)};
const deep=()=>DEPTH/130;

// ---------- Birds ----------
// o: go = walking, wind = about to attack, fly, swim, mum = the mother
function duck(c,t,o={}){const drake=!o.mum,body=drake?'#b8aa98':'#a8794e',wingC=drake?'#8d7c6c':'#875d3a',head=drake?'#2f7d5b':'#a8794e',step=o.go?wave(t,15,9):0,b=o.go?-Math.abs(wave(t,15,3)):wave(t,3,1),hy=o.wind?-50:-62,hx=o.wind?14:25;
  c.save();if(o.swim)c.translate(0,9+wave(t,3,1.5));else for(const[x,s]of[[-6,-step],[8,step]]){if(o.fly){limb(c,`M${x}-12L${x-14}-4`,4,'#f08a2c');continue}limb(c,`M${x}-14L${x+s}-3`,4,'#f08a2c');curve(c,`M${x+s-5} 0L${x+s+1}-6L${x+s+13} 0Z`,'#f08a2c',INK,2.6)}
  c.translate(0,b);const flap=c1=>{c.save();c.translate(-4,-34);c.rotate(o.fly?wave(t,26,.75)-.5:wave(t,20,.12)-.5);curve(c,'M12 6C4-24-20-46-46-48Q-56-40-46-34Q-60-26-46-18Q-54-8-38-4Q-14 12 12 6Z',c1);c.restore()},up=o.fly||o.wind;
  if(up)flap(shade(wingC,-.2));
  curve(c,'M-34-24L-54-38Q-50-24-42-16Z',drake?'#fff8ea':body);if(drake)curve(c,'M-46-32q-10-12 2-14',null,INK,4);
  curve(c,'M-42-26C-34-44-8-44 12-38C34-34 34-10 10-7C-16-4-40-8-42-26Z',body);
  limb(c,`M20-28Q${hx-2}-40 ${hx} ${hy+6}`,12,head);curve(c,`M13-39Q23-31 31-37`,null,drake?'#fff8ea':'#e6cfa8',5);
  if(up)flap(wingC);else{curve(c,'M8-32C-10-42-32-36-44-22C-26-8-4-10 8-20Z',wingC);if(drake)curve(c,'M-18-17Q-6-15 2-21',null,'#4b7fc4',5)}
  c.save();c.translate(hx,hy);const open=o.wind||o.fly;
  if(open){curve(c,'M8 3L29 11Q18 15 7 9Z','#f2b632',INK,2.6);curve(c,'M8 2L26 7L8 7Z','#e0637a',INK,1.6);curve(c,'M8-6Q22-8 32-4Q22 3 8 4Z','#f2b632',INK,2.8)}else{curve(c,'M8-5Q24-5 33 3Q22 9 8 8Z','#f2b632',INK,2.8);curve(c,'M10 3L28 4',null,INK,1.8)}
  el(c,0,-1,14,13,head);if(drake)el(c,-4,-6,5,3.4,'#5fb58a',null);el(c,5,-4,4.6,5,'#fff',INK,2);el(c,6.4,-3.4,2.1,2.7,INK,null);
  if(o.mum){curve(c,'M0-10Q5-13 10-9',null,INK,2.6);at0(c,-3,-13,-.2,.7,HATS.bow)}else curve(c,'M-1-14L11-7',null,INK,3.6);c.restore();c.restore()}
function duckling(c,t,o={}){const step=o.go?wave(t,20,4):0,b=o.go?-Math.abs(wave(t,20,4)):wave(t,4,.8);c.save();if(o.swim)c.translate(0,6);else for(const[x,s]of[[-4,-step],[4,step]]){curve(c,`M${x}-8L${x+s}-1h5`,null,INK,5);curve(c,`M${x}-8L${x+s}-1h5`,null,'#f08a2c',2.4)}c.translate(0,b);
  curve(c,'M-20-16C-18-28 0-24 8-20C16-12 8-4-2-4C-12-4-20-8-20-16Z','#ffd94f',INK,2.8);curve(c,`M-10-15Q-4-7 3-13`,null,'#d9a52c',2.6);el(c,9,-26,11,10.5,'#ffd94f',INK,2.8);curve(c,'M6-36q-1-6 4-8M9-36q2-5 6-5',null,INK,2);
  if(o.peep){curve(c,'M18-27l9-3l-8 5ZM18-24l8 4l-8 0Z','#f08a2c',INK,2)}else curve(c,'M18-28Q26-27 27-24Q23-21 17-22Z','#f08a2c',INK,2.2);el(c,12,-28,2.4,3,INK,null);el(c,12.8,-29,.9,1,'#fff',null);el(c,7,-22,2.4,1.6,'#ff9f7a',null);c.restore()}

// ---------- The far side of the pond, in the morning mist ----------
const reed=(c,x,y,h,lean=0)=>{curve(c,`M${x} ${y}Q${x+lean*.3} ${y-h*.6} ${x+lean} ${y-h}`,null,INK,6);curve(c,`M${x} ${y}Q${x+lean*.3} ${y-h*.6} ${x+lean} ${y-h}`,null,'#7c9a45',3);rr(c,x+lean-5,y-h-4,10,27,5,'#8a5634',INK,2.8)},
blade=(c,x,y,h,lean,col='#7f9f49')=>curve(c,`M${x-4} ${y}Q${x+lean*.2} ${y-h*.6} ${x+lean} ${y-h}Q${x+lean*.5+6} ${y-h*.5} ${x+5} ${y}Z`,col,INK,2.6),
bush=(c,x,y,s,col)=>pageAt(c,x,y,s,c=>{curve(c,'M-62 4C-78-18-60-40-44-38C-40-62-10-66 0-50C14-66 44-58 42-38C64-40 74-14 60 4Z',col,INK,4);curve(c,'M-34-20q8-10 16 0M6-32q8-10 16 0M20-10q8-9 16 0',null,shade(col,.25),4)});
const frog=(c)=>{// It is meditating
  el(c,0,2,46,10,'#5f9d4f',INK,3.4);curve(c,'M-26-2C-34-18-10-20 0-12C10-20 34-18 26-2Q0 6-26-2Z','#8cc152');curve(c,'M-17-8C-18-34 18-34 17-8Q0-2-17-8Z','#8cc152');el(c,0,-14,9,9,'#e9f3c4',null);el(c,-9,-36,7,7,'#8cc152');el(c,9,-36,7,7,'#8cc152');curve(c,'M-19-30C-18-42 18-42 19-30C18-20-18-20-19-30Z','#8cc152');el(c,-9,-37,5,5,'#8cc152',null);el(c,9,-37,5,5,'#8cc152',null);curve(c,'M-13-37q4 4 8 0M5-37q4 4 8 0M-10-28Q0-22 10-28',null,INK,2.4);for(const s of[-1,1]){curve(c,`M${s*16}-18Q${s*30}-12 ${s*25}-6`,null,INK,8);curve(c,`M${s*16}-18Q${s*30}-12 ${s*25}-6`,null,'#8cc152',4)}};
function sign(c){// Somebody has pecked out one word
  for(const x of[-46,46])rr(c,x-6,-96,12,96,2,'#9a6b42',INK,4);poly(c,[[-78,-166],[-40,-170],[-34,-160],[-24,-171],[60,-168],[66,-156],[80,-160],[80,-126],[68,-120],[82,-108],[80,-78],[30,-74],[22,-84],[12,-75],[-60,-76],[-66,-90],[-80,-86],[-78,-122],[-68,-130],[-80,-140]],'#fff4d8',INK,4.5);text(c,'DO',-46,-136,26);text(c,'FEED',28,-108,25);text(c,'THE DUCKS',2,-86,17);text(c,'PLEASE',-40,-110,14,'#a58a68');
  poly(c,[[-16,-160],[0,-150],[14,-163],[28,-150],[44,-162],[62,-150],[54,-138],[60,-130],[40,-134],[26,-126],[12,-135],[-4,-128],[-12,-140],[-22,-148]],'#a9c7bd',INK,3.4);curve(c,'M-8 0l6-9l9 6l-3 8ZM24 2l4-8l8 5l-2 6Z','#fff4d8',INK,2.6)}
function score(c){rr(c,-6,-70,12,70,2,'#9a6b42',INK,4);rr(c,-66,-158,132,92,6,'#3c6a55',INK,5);rr(c,-60,-152,120,80,4,null,'#fff8ea',2);text(c,'DAYS SINCE',0,-134,14,'#fff8ea');text(c,'LAST GOOSE',0,-119,14,'#fff8ea');rr(c,-22,-112,44,36,4,'#fff8ea',INK,3.4);c.save();c.translate(0,-83);c.rotate(-.06);text(c,'0',0,0,32,'#e0435e');c.restore()}
function boat(c,t){curve(c,'M-104-34C-80 12 84 12 108-38Q0-20-104-34Z','#c4573f',INK,4.5);curve(c,'M-92-20Q0-4 96-23',null,'#f2e3c4',5);curve(c,'M-100-36Q0-20 106-40',null,INK,5);curve(c,'M-26-14L-74 16',null,INK,9);curve(c,'M-26-14L-74 16',null,'#d9a563',4);text(c,'CRUMB II',20,-1,13,'#fff8ea');c.save();c.translate(-2,-26);c.scale(.8,.8);duck(c,t,{swim:1});c.save();c.translate(24,-68);c.rotate(-.1);curve(c,'M-17 2Q0 8 17 2L14-7H-14Z','#28324f',INK,2.8);el(c,0,-9,19,6,'#fff8ea',INK,2.8);el(c,8,-2,3,3,'#ffc933',INK,1.4);c.restore();c.restore();curve(c,'M-100-24Q0-9 104-28L98-16Q0 2-90-12Z','#c4573f',null)}
function dam(c){// With a front door, a lamp and a letter box
  curve(c,'M-178 16C-150-40-104-86-20-94C70-100 130-52 172 16Z','#6f4f36',INK,5);for(let i=0;i<34;i++){const u=hash(i+3)*2-1,v=hash(i+61),y=8-v*(1-u*u)*88,x=u*152,q=(hash(i+17)-.5)*1.3,w=26+hash(i+9)*26;at0(c,x,y,q,1,c=>{rr(c,-w,-5,w*2,10,5,['#a5754a','#8e6340','#b98a58'][i%3],INK,2.8);el(c,w-2,0,4,5,'#ecd0a0',INK,2)})}
  curve(c,'M-24 16V-26A24 24 0 0 1 24-26V16Z','#4b7f8c',INK,4.5);el(c,14,-8,3.4,3.4,'#ffc933',INK,2);el(c,0,-28,9,9,'#ffe07a',INK,3);curve(c,'M0-37v18M-9-28h18',null,INK,2);rr(c,-32,12,64,9,3,'#c98d4c',INK,3);el(c,42,-36,8,10,'#ffe07a',INK,3);el(c,42,-36,20,22,'#ffe07a33',null);rr(c,-84,-38,34,22,8,'#e0435e',INK,3.4);rr(c,-71,-18,6,30,1,'#a5754a',INK,2.6);poly(c,[[-51,-34],[-51,-52],[-40,-46],[-51,-41]],'#ffc933',INK,2.4)}
function bench(c){// Somebody left in a hurry
  for(const x of[-64,56])rr(c,x,-42,9,42,2,'#4b4350',INK,3.4);for(const y of[-88,-70])rr(c,-76,y,152,13,3,'#b9793f',INK,3.6);for(const x of[-58,50])rr(c,x,-92,7,52,2,'#4b4350',INK,3);rr(c,-80,-48,160,13,3,'#c98d4c',INK,3.6);poly(c,[[-30,-50],[8,-56],[30,-49],[-8,-44]],'#fff8ea',INK,3);curve(c,'M-18-50l20-3M-6-48l20-3',null,'#8b98a6',2.4);c.save();c.translate(50,-54);c.rotate(.25);HATS.straw(c);c.restore();curve(c,'M96 0V-14h12Q112-6 124-6V0Z','#e0435e',INK,3.4);curve(c,'M96-2H124',null,'#fff8ea',3)}
// Green bronze: the goose is painted once on a canvas of its own, and then coloured in
let bronze=null;function statue(c){rr(c,-54,-44,108,44,3,'#a9b3ad',INK,4.5);rr(c,-62,-52,124,13,3,'#c2cbc4',INK,4);text(c,'THE FOUNDER',0,-17,14,'#4a5751');
  if(!bronze){bronze=document.createElement('canvas');bronze.width=bronze.height=440;const q=bronze.getContext('2d');q.scale(1.6,1.6);q.translate(125,220);goose(q,'idle',0);q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='#6fa58ecc';q.fillRect(0,0,440,440)}
  c.drawImage(bronze,-86,-192,176,176)}
function pondWall(c,cam){const a=cam*.92,far=cam*.3,g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#8fa9cf');g.addColorStop(.5,'#f3c9b4');g.addColorStop(1,'#ffe9c4');c.fillStyle=g;c.fillRect(0,0,VIEW,300);
  const sun=VIEW*.62-cam*.03;el(c,sun,168,110,110,'#fff3cf44',null);el(c,sun,168,76,76,'#fff3cf66',null);el(c,sun,168,46,46,'#fffaf0',null);
  // Two rows of trees, paler the further away they are
  for(const[k,y,col,s]of[[.55,226,'#b3bfc0',1],[1,238,'#93aba0',1.25]]){c.fillStyle=col;for(let i=Math.floor(far*k/70)-1;i<=(far*k+VIEW)/70+1;i++){const x=i*70-far*k,h=(38+hash(i+k*31)*66)*s;c.beginPath();if(hash(i*3+k)>.55){c.moveTo(x-30*s,y);c.lineTo(x,y-h*1.35);c.lineTo(x+30*s,y);c.fill()}else{c.ellipse(x,y-h*.6,34*s,h*.62,0,0,TAU);c.fill();c.fillRect(x-4,y-20,8,20)}}c.fillRect(0,y-34,VIEW,48)}
  // The far water, much paler than the water one can step in
  const w=c.createLinearGradient(0,240,0,360);w.addColorStop(0,'#d9dfd2');w.addColorStop(1,'#8fbdc4');c.fillStyle=w;c.fillRect(0,240,VIEW,130);c.fillStyle='#fff6d977';for(let i=0;i<8;i++){const q=120-i*9;c.fillRect(sun-q/2+(i%2?10:-10),248+i*12,q,4)}
  for(let i=Math.floor(a*.8/120)-1;i<=(a*.8+VIEW)/120+1;i++){const x=i*120-a*.8+hash(i)*60,y=262+hash(i+7)*70;curve(c,`M${x} ${y}q14-5 28 0t28 0`,null,'#f4faf1aa',3)}
  // Far away: a wooden bridge
  placed([1720,4080],a*.8,330,x=>pageAt(c,x,300,1,c=>{curve(c,'M-230 6Q0-86 230 6',null,INK,17);curve(c,'M-230 6Q0-86 230 6',null,'#b98a58',10);for(let i=-4;i<5;i++){const y=6-46*(1-(i/5)**2);rr(c,i*46-4,y-38,8,38,2,'#a5754a',INK,2.8);if(i%2===0)rr(c,i*46-5,y+4,10,30-y*.2,2,'#8e6340',INK,2.8)}curve(c,'M-190-22Q0-122 190-22',null,INK,9);curve(c,'M-190-22Q0-122 190-22',null,'#c99a68',4)}));
  placed([3130,3760],a,240,(x,p)=>pageAt(c,x,FLOOR-26,p===3130?1.12:.8,dam));
  placed([1210,2130,4360],a,120,x=>pageAt(c,x,FLOOR-34,1,frog));
  // The near bank, with what people left there
  c.fillStyle='#7d9c50';c.beginPath();c.moveTo(0,FLOOR+4);for(let x=0;x<=VIEW+40;x+=40)c.lineTo(x,FLOOR-15+Math.sin((x+a)*.021)*4);c.lineTo(VIEW+40,FLOOR+4);c.fill();c.strokeStyle=INK;c.lineWidth=4;c.beginPath();for(let x=-20;x<=VIEW+40;x+=20)c.lineTo(x,FLOOR-15+Math.sin((x+a)*.021)*4);c.stroke();
  placed([60,1000,1960,2960,3960,4860],a,140,(x,p)=>bush(c,x,FLOOR-6,.8+hash(p)*.35,hash(p+1)>.5?'#6f9a55':'#7fa84e'));
  for(let i=Math.floor(a/92)-1;i<=(a+VIEW)/92+1;i++){const x=i*92-a+hash(i)*50,n=hash(i+13);if(n>.45){blade(c,x-9,FLOOR-6,40+n*26,-12);blade(c,x+9,FLOOR-6,46+n*18,14,'#93b356');if(n>.6)reed(c,x,FLOOR-6,74+n*34,n*14-10)}}
  placed([250,1640,2820,4790],a,140,x=>pageAt(c,x,FLOOR-4,1,sign));placed([1420,3480],a,140,x=>pageAt(c,x,FLOOR-4,1,score));placed([470,2420],a,180,x=>pageAt(c,x,FLOOR-3,1,bench));placed([4480],a,120,x=>pageAt(c,x,FLOOR-3,1.05,statue));
  // Grass
  c.fillStyle=GRASS;c.fillRect(0,FLOOR-8,VIEW,EDGE-FLOOR+8);c.fillStyle='#4f6e3440';c.fillRect(0,FLOOR-8,VIEW,12);
  for(let i=Math.floor(cam/58)-1;i<=(cam+VIEW)/58+1;i++){const z=hash(i+40)*(EDGE-380),x=i*58+hash(i)*40-cam,y=FLOOR+8+z,n=hash(i+5);if(n<.55)curve(c,`M${x-7} ${y}q2-8 4-9q1 5 2 9q2-10 6-12q0 7-1 12`,null,'#7f9d4c',3);else if(n<.72){el(c,x,y,3,3,'#fff8ea','#7f9d4c',1.5);el(c,x+9,y+4,3,3,'#ffe07a','#7f9d4c',1.5)}else if(n>.9)curve(c,`M${x} ${y}l9-2l-7 5l2-8l6 4`,null,'#c9a56a',2.4)}}
// What moves behind everybody
function pondMoves(c,cam,t){const a=cam*.92;placed([830,3560],a,160,x=>pageAt(c,x+wave(t,.4,14),FLOOR-48+wave(t,1.4,2),.86,c=>{c.rotate(wave(t,1.1,.03));boat(c,t)}));
  for(let i=0;i<5;i++){const w=460+i*60,span=VIEW+w*2,x=((i*431+t*(still.matches?0:7+i*2)-a*.5)%span+span)%span-w,y=226+i*25,g=c.createRadialGradient(0,0,10,0,0,w*.5);g.addColorStop(0,'#fffdf488');g.addColorStop(1,'#fffdf400');c.save();c.translate(x,y);c.scale(1,.12);c.fillStyle=g;c.beginPath();c.arc(0,0,w*.5,0,TAU);c.fill();c.restore()}}

// ---------- Water on the floor ----------
// Exactly the shape that the rules use, so what looks wet is wet
const shape=(c,[X,Z,w,d],cam,more=0,k=1,add=0)=>{if(!add)c.beginPath();for(let i=0;i<=52;i++){const q=i/52*TAU,s=Math.sin(q),o=Math.cos(q),x=X-cam+Math.sign(o)*Math.sqrt(Math.abs(o))*(w*k+more),y=FLOOR+(Z+Math.sign(s)*Math.sqrt(Math.abs(s))*d*k)*deep()+Math.sign(s)*Math.sqrt(Math.abs(s))*more*.5;i?c.lineTo(x,y):c.moveTo(x,y)}c.closePath()};
function ripples(c,x0,x1,y0,y1,cam,t){for(let i=Math.floor((x0+cam)/74);i<=(x1+cam)/74;i++)for(let j=0;j<3;j++){const n=hash(i*5+j*17),x=i*74-cam+n*50+wave(t*.8+i,1.2,7),y=y0+(j+.2+hash(i+j*9)*.7)/3*(y1-y0),w=9+n*9;curve(c,`M${x-w} ${y}q${w*.5}-4 ${w} 0t${w} 0`,null,i%3?LIGHT:FOAM,2.8)}}
function pool(c,p,cam,t,k=1){const top=FLOOR-6;c.save();c.beginPath();c.rect(-20,top,VIEW+40,EDGE);c.clip();shape(c,p,cam,13,k);fs(c,MUD,'#5d4f36',3);shape(c,p,cam,0,k);fs(c,WATER,'#1f5f86',4);c.clip();shape(c,p,cam,-9,k);c.strokeStyle=LIGHT;c.lineWidth=3;c.stroke();
  const x=p[0]-cam;ripples(c,Math.max(-40,x-p[2]*k),Math.min(VIEW+40,x+p[2]*k),Math.max(top,FLOOR+(p[1]-p[3]*k)*deep()),Math.min(EDGE,FLOOR+(p[1]+p[3]*k)*deep()),cam,t);c.restore()}
function lily(c,x,y,w,h,t,n=0){c.save();c.translate(x,y+wave(t+n,1.7,1.3));el(c,0,5,w+4,h+4,'#1f5f8677',null);c.beginPath();c.ellipse(0,0,w,h,0,-.42,TAU-.86);c.lineTo(w*.12,0);c.closePath();fs(c,'#6cb04a',INK,4);for(let i=0;i<6;i++){const q=.5+i*.92;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(q)*w*.8,Math.sin(q)*h*.8);c.strokeStyle='#a4d86e';c.lineWidth=3;c.stroke()}c.restore()}
const flower=(c,x,y)=>{for(const q of[-1,-.5,.5,1,0])at0(c,x,y,q*.9,1,c=>curve(c,'M0 0C-8-8-5-18 0-22C5-18 8-8 0 0Z','#ffb3c8',INK,2.4));el(c,x,y-5,4,4,'#ffc933',INK,2)};
function bridge(c,[x0,x1,z0,z1],cam){const y0=FLOOR+z0*deep(),y1=FLOOR+z1*deep(),a=Math.max(-60,x0-cam),b=Math.min(VIEW+60,x1-cam);if(b<a)return;c.fillStyle='#1f5f8688';c.fillRect(a,y1,b-a,15);
  for(let x=x0;x<x1;x+=34){const X=x-cam;if(X<-60||X>VIEW+60)continue;rr(c,X,y0+hash(x)*3,34,y1-y0+hash(x+1)*4,3,['#c99a68','#bd8c58','#d3a676'][Math.floor(hash(x+3)*3)],INK,3.4);for(const y of[y0+9,y1-7])el(c,X+17,y,2,2,'#6b4a30',null)}}
const rail=(c,[x0,x1,z0],cam)=>{const y=FLOOR+z0*deep();for(let x=x0+20;x<=x1-10;x+=112){const X=x-cam;if(X<-130||X>VIEW+20)continue;if(x+112<=x1)curve(c,`M${X} ${y-30}Q${X+56} ${y-18} ${X+112} ${y-30}`,null,'#e6cfa0',4);rr(c,X-6,y-42,12,46,3,'#a5754a',INK,3.4)}};
function ground(c,G,cam,t){const seen=(x,w)=>x+w>cam-30&&x-w<cam+VIEW+30;for(const p of L.ponds)if(seen(p[0],p[2]))pool(c,p,cam,t);
  if(G.flood>0){const k=G.flood;pool(c,L.ponds.at(-1),cam,t,1+k*k*6)}else for(const[X,Z,r]of L.pads)if(seen(X,r)){lily(c,X-cam,FLOOR+Z*deep(),r,r*L.PADDEEP*deep(),t,X);if(hash(X)>.5)flower(c,X-cam-r*.62,FLOOR+Z*deep()-2)}
  for(const b of L.bridges){bridge(c,b,cam);rail(c,b,cam)}
  if(G.flood>0){const up=Math.min(1,G.flood*1.6),b=G.boss;L.rafts(G).forEach(([X,Z,r],i)=>{if(b?.pad&&Math.abs(b.pad[0]-X)<1&&b.st==='stuck')return;lily(c,X-cam,FLOOR+Z*deep(),r*up,r*L.PADDEEP*deep()*up,t,i)})}}
// Whoever stands in the water is in it up to the knees
const dip=(c,x,y,w,t)=>{el(c,x,y+2,w,w*.25,WATER,null);curve(c,`M${x-w} ${y-1}Q${x-w*.5} ${y+w*.3} ${x} ${y+w*.24}T${x+w} ${y-1}`,null,FOAM,3.4);const q=still.matches?.5:t*1.3%1;c.globalAlpha=1-q;el(c,x,y+2,w*(1.05+q*.6),w*(.27+q*.16),null,FOAM,2.6);c.globalAlpha=1};
// The same in a fight, where the water stops at the edge of the pond
const dipIn=(c,G,x,y,w,t)=>{c.save();if(!(G.flood>.5)){c.beginPath();for(const p of L.ponds)shape(c,p,G.cam,0,1,1);c.clip()}dip(c,x,y,w,t);c.restore()};
const paddle=(c,t)=>{el(c,-26,-2,30,13,'#5b4038',INK,3.4);for(let i=-48;i<-4;i+=9)curve(c,`M${i}-9L${i+7} 7M${i+7}-10L${i} 6`,null,'#3f2b2a',2)};

FOE_ART.duck=(c,f,t,go)=>duck(c,t,{go,wind:f.st==='wind'||f.st==='lunge',fly:f.st==='flee'||f.y>20&&f.st!=='fall',swim:f.wet});
FOE_ART.muskrat=(c,f,t,go)=>{if(f.dive){const q=still.matches?.5:t*1.6%1;for(let i=0;i<3;i++){const u=(q+i/3)%1;c.globalAlpha=1-u;el(c,4+i*9-u*5,-3-i%2*5-u*16,4+i%2*3,4+i%2*3,'#ffffff88',FOAM,2.4)}c.globalAlpha=1;for(const k of[1,2])curve(c,`M${16-k*20}-${k*7}L20 0L${16-k*20} ${k*7}`,null,FOAM,3.4);
    // Only its nose and eyes are out
    curve(c,'M8 4C8-13 34-14 38-1Q24 7 8 4Z','#5a4a48',INK,3);el(c,37,-2,4,3.4,INK,null);el(c,23,-7,2.8,3.2,'#fff',INK,1.6);el(c,24,-7,1.4,1.8,INK,null);return}
  const wetIn=f.wet&&!['caught','fall'].includes(f.st);if(wetIn)c.translate(0,8);drawRodent(c,'muskrat',{t,walk:go,dizzy:['dizzy','hurt','fall','caught'].includes(f.st)})};
FOE_ART.beaver=(c,f,t,go)=>{if(f.st==='flee'){const q=Math.min(1,f.f/30);c.save();c.beginPath();c.rect(-120,-260,240,262);c.clip();c.translate(q*44,-Math.sin(q*3.14)*62+q*q*66);c.rotate(q*1.5);drawRodent(c,'beaver',{t});c.restore();c.globalAlpha=1;for(let i=0;i<3;i++)el(c,40,0,(18+i*16)*q*1.4,(6+i*5)*q*1.4,null,FOAM,3);return}
  const lazy=['dizzy','hurt','fall','caught'].includes(f.st),stuck=f.st==='rest';if(f.wet&&!lazy)c.translate(0,7);
  // The great flat tail: held up like a shield, lifted high to slap, and then stuck
  const shield=!lazy&&!stuck&&f.st!=='wind';if(f.st==='wind')at0(c,-30,-22,1.1+Math.min(1,f.f/30)*.7+wave(t,30,.05),1.25,paddle);
  const look=SPECIES.beaver.look,own=look.tail;if(!lazy)look.tail='none';drawRodent(c,'beaver',{t,walk:go,dizzy:lazy});look.tail=own;
  c.save();c.translate(-3,-60);c.rotate(-.12);curve(c,'M-6 4C-6-14 26-14 27 3Z','#ffc933',INK,3);curve(c,'M-9 4H33',null,INK,6);curve(c,'M-9 4H32',null,'#e0a21e',2.6);curve(c,'M10-10V2',null,'#e0a21e',3);c.restore();
  if(shield){c.save();c.translate(44,-6+wave(t,4,1.5));c.rotate(1.42+(f.shake>0?wave(t,40,.12):0));c.scale(1.35,1.35);paddle(c,t);c.restore()}
  if(stuck){c.save();c.translate(30,-4);c.rotate(3.05+wave(t,24,.05));c.scale(1.3,1.2);paddle(c,t);c.restore();curve(c,'M36 4q10-13 22-3q14-10 24 3Z','#7b6a48',INK,3)}};

// ---------- The goose ----------
function drawGoose(c,b,t,G){const[x,y]=at(b.x,b.z,b.y),k=1.12*near(b.z/deep()),sh=b.shake>0&&!still.matches?Math.sin(b.f*2.4)*3:0,mud=b.st==='stuck'&&b.how!=='puff',puff=b.st==='stuck'&&b.how==='puff',air=['fly','dive','flood'].includes(b.st),swims=!b.y&&L.wet(G,b.x,b.z);
  if(!air||b.y<60)shadow(b.x,b.z,70,b.y);c.save();c.translate(x+sh,y+(swims&&b.st!=='stuck'?16:0));c.scale(k*b.face,k);
  if(mud){c.rotate(.5);c.translate(wave(t,22,2),0);goose(c,'hit',t)}
  else if(puff){const q=wave(t,9,.03);c.rotate(.1);c.scale(1+q,1-q);goose(c,'idle',t);for(let i=0;i<3;i++){const u=(still.matches?.4:t*1.1+i/3)%1;c.globalAlpha=1-u;el(c,40-u*46,-196-u*22-i*4,4,6,'#bfe9f7',INK,2,.6)}c.globalAlpha=1}
  else if(b.st==='wind'){const q=G.love?0:Math.min(1,b.f/30)*.08;c.scale(1+q,1+q);if(G.love===1)c.translate(-Math.min(1,b.f/30)*14,0);goose(c,'wind',t)}
  else if(b.st==='charge'){c.save();c.beginPath();goose(c,'hit',t);c.restore();for(let i=0;i<3;i++)curve(c,`M${-120-i%2*16} ${-96+i*34}h-44`,null,FOAM,6)}
  else if(b.st==='dive'){c.rotate(1.05);goose(c,'hit',t)}
  else if(air){c.rotate(-.06+wave(t,3,.05));c.save();c.translate(wave(t,8,3),wave(t,8,7));goose(c,'hit',t);c.restore()}
  else if(b.st==='smug'){c.rotate(-.05);goose(c,'idle',t)}
  // It never loses. It nods, once in a while, a very little
  else if(b.st==='end'){goose(c,'idle',t)}
  else goose(c,b.st==='hit'?'wind':b.st,t);
  c.restore();
  // What its head is stuck in
  const hx=x+b.face*158*k;if(mud&&b.how==='mud'){curve(c,`M${hx-44} ${y+8}Q${hx-34} ${y-20} ${hx-10} ${y-18}Q${hx+8} ${y-32} ${hx+24} ${y-14}Q${hx+42} ${y-12} ${hx+46} ${y+8}Z`,MUD,INK,4)}
  if(mud&&b.how==='pad'){c.save();c.translate(x+b.face*132*k,y-32*k);c.rotate(-b.face*.9);lily(c,0,0,46,17,0);c.restore();el(c,hx,y+4,40,10,WATER,FOAM,3)}
  if(swims&&b.st!=='stuck')dipIn(c,G,x,y,80*k,t);
  const head=y-196*k;if(b.st==='wind')alarm(x+b.face*30,head-14);if(b.st==='stuck'){const m=y-(mud?178:214)*k+wave(t,6,6);poly(c,[[x-15,m],[x+15,m],[x,m+20]],'#b5e0a4',INK,4);const T=b.how==='pad'?200:b.how==='mud'?175:165,left=Math.max(0,1-b.f/(b.hit?T-50:T));for(let i=0;i<4;i++)el(c,x-27+i*18,m-18,6,6,i<4-b.reps?'#ffc933':'#fff8ea66',INK,2.6);if(left<.3&&b.f%14<7)star(c,x,m-40,10,'#e0435e')}}
const ring=(c,G,q,cam)=>{const x=q.x-cam,y=FLOOR+q.z,fade=Math.min(1,Math.max(.25,1-(q.r-420)/500));c.save();c.beginPath();c.rect(-20,FLOOR-10,VIEW+40,EDGE);c.clip();for(const[d,w,col]of[[0,17,INK],[0,10,'#fff3b0'],[-20,5,'#fff3b0aa'],[-36,3,'#fff3b066']]){if(q.r+d<4)continue;c.globalAlpha=fade;c.beginPath();c.ellipse(x,y,q.r+d,(q.r+d)*L.FLAT,0,0,TAU);c.strokeStyle=col;c.lineWidth=w;c.stroke()}c.restore()};
const swell=(c,s,t)=>{const[x,y]=at(s.x,s.z),d=Math.sign(s.v),h=26*deep();c.save();c.translate(x,y);c.scale(d*1.25,1.25);c.globalAlpha=Math.min(1,s.f/6);el(c,-6,4,46,h*.7,'#1f5f8644',null);curve(c,`M-44 ${h*.5}C-30-8-14-50 14-46C30-44 32-28 20-26C10-26 8-14 20 ${h*.5}Q-10 ${h*.8}-44 ${h*.5}Z`,'#a5def0',INK,4);curve(c,`M-22 ${h*.2}C-12-10-2-36 14-38`,null,'#fff',5);for(const[a,b]of[[24,-34],[32,-18],[10,-54]])el(c,a+wave(t+a,16,3),b,4,4,FOAM,INK,1.8);c.restore()};

// ---------- Dot in the water, and Dot after it ----------
// In the water he sinks in and holds his paws up. Wet, he is very thin. Dry again, he is very round
function hero(c,k,t,p,G){const low=k.y<=0&&k.paddling,wetness=Math.min(1,(k.wet||0)/40);
  if(k.st==='shake'){const s=still.matches?0:Math.sin(k.f*1.5);for(let i=0;i<12;i++){const a=i/12*TAU+k.f*.2,r=34+k.f*4.4;c.globalAlpha=Math.max(0,1-k.f/28);el(c,Math.cos(a)*r,-62+Math.sin(a)*r*.7,6,6,WATER,FOAM,2)}c.globalAlpha=1;c.rotate(s*.13);c.scale(1+Math.abs(s)*.16,1);drawFighter(c,{...p,shut:1,aF:[.5+s*.6,30],aB:[2.6-s*.6,30],tail:s*22,lF:.5,lB:-.5});return}
  if(low){c.save();c.beginPath();c.rect(-220,-420,440,421);c.clip();c.translate(0,25);const swims=['idle','walk'].includes(k.st);drawFighter(c,swims?{...p,hurt:1,lean:p.lean*.5,aF:[-.6+wave(t,9,.12),36],aB:[-2.45+wave(t,9,.12),34],tail:-22}:p);c.restore();return}
  const puffy=k.fluffy>0?Math.min(1,k.fluffy/30):0;if(puffy&&k.st!=='down'){c.save();c.scale(1+puffy*.24,1+puffy*.03);if(puffy>.3){const spikes=[];for(let i=0;i<18;i++){const a=i/18*TAU,r=i%2?37:28;spikes.push([-3+Math.cos(a)*r*.86,-60+Math.sin(a)*r])}poly(c,spikes,'#3a3145',INK,3)}drawFighter(c,p);c.restore();return}
  c.save();c.scale(1-wetness*.2,1);drawFighter(c,p);c.restore();if(wetness>.4)for(let i=0;i<4;i++){const u=(still.matches?.4:t*1.7+i*.27)%1;el(c,-20+i*13,-50+u*48,2.8,4.6,LIGHT,INK,1.6)}}

function items(G,t,add){const cam=G.cam;for(const f of G.foes)if(f.wet&&f.y<=2&&!f.dive&&f.st!=='flee'&&f.st!=='caught'){const[x,y]=at(f.x,f.z);add(f.z+.05,()=>dipIn(cx,G,x,y,34*FOES[f.k].size,t+f.off))}
  const k=G.cat;if(k.paddling&&k.y<=0){const[x,y]=at(k.x,k.z);add(k.z+.15,()=>dipIn(cx,G,x,y,38,t))}
  for(const s of G.surf)add(s.z+.2,()=>swell(cx,s,t));
  const m=G.family;if(m)for(let i=0;i<=m.kids;i++){const x=i?m.x+60+(i-1)*40:m.x,[X,y]=at(x,m.z);if(X<-90||X>VIEW+90)continue;const w=L.wet(G,x,m.z);add(m.z+i*.01,()=>{if(!w)el(cx,X,y,i?14:32,i?4:8,'#2b1d3333',null);cx.save();cx.translate(X,y);cx.scale(i?-1.05:-1.25,i?1.05:1.25);i?duckling(cx,t+i*.13,{go:1,swim:w}):duck(cx,t,{go:1,mum:1,swim:w});cx.restore();if(w)dipIn(cx,G,X,y,i?14:36,t+i)})}
  const d=G.chick;if(d){const w=L.wet(G,d.x,d.z),[x,y]=at(d.x,d.z);add(d.z,()=>{if(!w)el(cx,x,y,14,4,'#2b1d3333',null);cx.save();cx.translate(x,y);cx.scale(1.05*(d.face||-1),1.05);duckling(cx,t,{go:d.go,swim:w,peep:d.f>10&&d.f<50});cx.restore();if(w)dipIn(cx,G,x,y,14,t);if(d.f<70)loveHeart(cx,x,y-52-d.f*.2,.5,1)})}
  const b=G.boss;if(!b)return;for(const q of G.rings)add(-1,()=>ring(cx,G,q,cam));
  if(b.st==='wind'&&G.love===1){const[,y]=at(0,b.z);add(-2,()=>{const X=b.x-cam;cx.fillStyle=b.f%16<9?'#e0435e55':'#e0435e2e';b.face>0?cx.fillRect(X,y-20,VIEW-X+20,40):cx.fillRect(-20,y-20,X+20,40)})}
  if(b.st==='fly'||b.st==='dive'){const[x,y]=at(b.tx??b.x,b.tz??b.z),hot=b.st==='dive'||b.f>=b.wait+80,q=still.matches?1:1+.1*Math.sin(t*(hot?26:7));add(-1,()=>{el(cx,x,y,70*q,25*q,hot?'#e0435e66':'#2b1d3333',hot?'#e0435e':'#fff8ea',4)})}
  add(b.z+(b.y>60?60:0),()=>drawGoose(cx,b,t,G))}

const honks=(n,v=.06)=>{for(let i=0;i<n;i++){const w=i*.2;beep(300,430,.07,'sawtooth',v,w);beep(430,330,.15,'sawtooth',v,w+.06);beep(870,650,.17,'square',v*.35,w+.05)}},splash=(v=.05)=>{for(let i=0;i<5;i++)beep(900+Math.random()*900,240,.1,'triangle',v,i*.035)},quack=(v=.04)=>{for(const w of[0,.14])beep(620,400,.1,'sawtooth',v,w)},peep=()=>{for(const w of[0,.13,.26])beep(2100,2900,.07,'sine',.05,w)};
const drops=(e,n)=>burst(e,n,LIGHT);
const big=(c,t,y=104,s=1.05)=>pageAt(c,10,y,s,c=>goose(c,'wind',t)),waves=(c,t,x,y,dir=1)=>{for(let i=0;i<3;i++){const u=(still.matches?i/3:t*.9+i/3)%1;c.globalAlpha=1-u;curve(c,`M${x+dir*u*120} ${y-22-u*34}q${dir*(16+u*20)} ${22+u*34} 0 ${44+u*68}`,null,'#e8a02c',8)}c.globalAlpha=1};
const pagePool=(c,x,y,w,h,t)=>{el(c,x,y,w,h,WATER,'#1f5f86',4);for(let i=0;i<3;i++)curve(c,`M${x-w*.6+i*w*.4} ${y-h*.2+i%2*h*.5}q10-5 20 0t20 0`,null,LIGHT,3)};
SCENES.pond={after:'goose',n:'The duck pond',blurb:'Dot hates water. The ducks know that.',alt:'Polkadot at a misty duck pond in the early morning',wall:pondWall,crate:'#c08a55',hero,items,
back(c,G,t){pondMoves(c,G.cam,t);ground(c,G,G.cam,t)},
// Reeds at the very front, below everybody's feet
over(c,G,t){const y=Math.min(EDGE+30,FLOOR+DEPTH+96);for(let i=Math.floor(G.cam*1.15/210)-1;i<=(G.cam*1.15+VIEW)/210+1;i++){const x=i*210-G.cam*1.15+hash(i)*90;if(hash(i+3)<.4)continue;c.globalAlpha=.92;for(const[d,h,l]of[[-16,50,-16],[0,64,wave(t+i,1.2,4)],[14,46,16]])blade(c,x+d,y,h,l+wave(t+i,1.1,3),'#5f8040');c.globalAlpha=1}},
tips:t=>['Ducks! Shoo them away. They are not rodents, whatever they say.','','A river. Stay on the bridge, and let them come to you.','','A beaver! Jump over the wave. Then hit it, while its tail is stuck.',`Hop from pad to pad. ${t?'Pounce':'K'} goes over water, too.`,''],
goal:G=>G.love>=LOVE?'Catch any that are left!':G.boss?['Jump over the honk!','When it charges, get it to run into the mud!','Lure it onto a lily pad!'][G.love]:'Stay dry. Let them come to you!',
won:G=>['The pond is quiet!',`Dot caught ${G.caught.length} rodents${G.caught.includes('beaver')?', and one of them is a BEAVER':''}. ${G.chick?'And a duckling caught him.':''}`],
talks:[
[{s:'Water. I don’t swim. I sink, slowly, with a lot of dignity.',art:(c,t)=>{pagePool(c,20,74,210,34,t);c.save();c.beginPath();c.rect(-300,-200,600,268);c.clip();pageDot(c,t,-10,104,.92,{hurt:1,aF:[-1.15,30],aB:[-2,30],tail:-20});c.restore();dip(c,-10,68,38,t)}},
 {s:'Lily pads are dry. And if I get soaked, I shake. Stand back!',art:(c,t)=>{lily(c,-90,80,92,26,t);const s=wave(t,20,1);c.save();c.translate(-90,78);c.rotate(s*.1);drawFighter(c,{lean:0,bob:0,shut:1,lF:.5,lB:-.5,aF:[.5+s*.5,30],aB:[2.6-s*.5,30],tail:s*20});c.restore();for(let i=0;i<11;i++){const a=i/11*TAU,u=(still.matches?.5:t*1.5+i*.37)%1;c.globalAlpha=1-u;el(c,-90+Math.cos(a)*(50+u*70),8+Math.sin(a)*(40+u*40),7,7,WATER,INK,2.4)}c.globalAlpha=1;pageAt(c,130,86,1.3,c=>{c.rotate(.5);drawRodent(c,'muskrat',{t,dizzy:1})})}}],
[{who:'The goose',s:'HONK! Honk honk. HONK.',art:(c,t)=>{big(c,t);waves(c,t,96,-78)}},
 {s:'It says this is its pond. And its park. And its sky.',art:(c,t)=>{pageAt(c,90,98,.98,c=>{c.scale(-1,1);goose(c,'idle',t)});pageDot(c,t,-140,94,.74,{lean:-.1})}},
 {s:'Its honks roll over the ground. I’ll jump, until it runs out of breath.',art:(c,t)=>{for(const q of[.4,.62,.84])el(c,64,74,190*q,34*q,null,'#e8a02c',7);pageAt(c,84,84,.8,c=>{c.scale(-1,1);goose(c,'wind',t)});pageDot(c,t,-140,42-Math.abs(wave(t,4,22)),.72,{aF:[-.72,42],aB:[-2.45,40],lF:.9,lB:-.3})}}],
[{who:'The goose',s:'...Honk.',art:(c,t)=>pageAt(c,-6,104,1.05,c=>goose(c,'idle',t))},
 {s:'It says I may stay.',art:(c,t)=>{pageDot(c,t,-70,94,.96,{head:-.1});pageAt(c,70,94,1.4,c=>{c.scale(-1,1);duckling(c,t)})}},
 {s:'That is the nicest thing it has ever said to anybody.',art:(c,t)=>{pageAt(c,86,98,.98,c=>{c.scale(-1,1);goose(c,'idle',t)});pageDot(c,t,-130,94,.78,{happy:1,aF:[-.4,36]});for(let i=0;i<2;i++)loveHeart(c,-20+i*34,-74-i*18+wave(t+i,3,4),.8,1)}}]],
barks:['Mist. Very mysterious. Also, very wet.','Somebody ate one word of that sign.'],
foeBarks:{duck:['Good morning. I didn’t bring any bread.'],muskrat:['Is somebody humming under there?'],beaver:['A beaver! And it has brought its own shield.'],
pondshoo:['And take your bread with you!','Go and be a duck somewhere else.'],pondsoak:['My paws! My beautiful paws!','This is why I drink milk.'],pondshake:['Sorry! Actually, no. Not sorry.','Now I need another bath. A dry one.'],pondback:['Of course. Water off a duck’s back.'],
pondtriumph:['A beaver! Did anybody see that? Anybody?'],ponddove:['There it goes. Busy, busy, busy.'],pondfamily:['Everybody wait. There are children crossing.'],pondmadam:['So sorry, madam. Lovely children.'],pondchick:['No, no. I’m not your mother. Oh... all right.']},
hear:{pondhonk:e=>{honks(e.soft?1:e.big?2:1,e.soft?.03:.07);if(!e.soft&&e.x!==undefined){pop(e,'HONK!','#ffc933',1);shakeT=e.big?10:5}},pondhiss:e=>{pop(e,'HISS!','#dfe7ee');hissOut(.3)},pondsmug:e=>{pop(e,'Honk.','#c4ecf2');honks(1,.04);tell(G.love===1?'It can glide on water. Stand where there is dry land behind you!':'It needs a lily pad to get stuck in. Lure it onto one!',260)},
 pondstuck:e=>{pop(e,e.how==='puff'?'Puff... puff...':'STUCK!','#b5e0a4',1);tell(e.how==='puff'?'It is out of breath. Now!':e.how==='mud'?'Beak first, into the mud. Now!':'It is wearing the lily pad. Now!',200);if(e.how!=='puff'){burst(e,10,MUD);shakeT=9}beep(300,170,.22,'triangle',.08)},pondfree:()=>beep(200,520,.14,'square',.04),
 pondrep:e=>{honks(1,.03)},pondround:e=>{honks(3,.05);tell(['','Now it is really cross. When it charges, step out of the red lane!','Oh dear. It is going to honk at the pond.',''][e.n],320)},pondflood:()=>{tell('The pond is coming over the edge! Get onto a lily pad!',330);splash()},
 pondsplash:e=>{drops(e,18);splash(.08);shakeT=9},pondsoak:e=>{drops(e,9);splash()},pondshake:e=>{drops(e,22);pop(e,'SHAKE!','#c4ecf2',1);splash(.06)},pondback:e=>pop(e,'Drip.','#c4ecf2'),pondmiss:e=>{drops(e,5);pop(e,'Bloop!','#c4ecf2');beep(260,520,.12,'sine',.07)},
 pondtail:e=>{pop(e,'THWACK!','#e6cfa0');beep(220,120,.09,'square',.06)},pondslap:e=>{drops(e,16);splash(.07);shakeT=8;beep(150,50,.16,'triangle',.14);pop(e,'SPLAT!','#c4ecf2')},ponddove:e=>{drops(e,14);splash();pop(e,'Bye!','#c4ecf2');tell('The beaver had other plans. Never mind!',260)},
 pondtriumph:e=>{pop({...e,y:e.y+46},'A BEAVER!','#ffc933',1);burst(e,26,'#ffe07a',{star:1});[523,659,784,1047,784,1047].forEach((f,i)=>beep(f,f,.16,'square',.05,.3+i*.11));tell('You caught a BEAVER! Hardly anybody ever does.',420)},
 pondfamily:()=>{quack(.03);tell('Nobody fights in front of the children.',300)},pondmadam:e=>{pop(e,'QUACK?!','#ffc933',1);quack(.07)},pondchick:e=>{pop(e,'Peep!','#ffe07a');peep();tell('The last one has made up its mind. It is coming with Dot.',330)},roll:()=>beep(160,420,.5,'sawtooth',.035)},
// For the scene that follows
art:{pondWall,pondMoves,pool,dip,duck,duckling,lily,text}};
})();
