// Every picture in the game, drawn in code. Animals stand on y=0 facing right and are about 100 units long.
"use strict";
const INK='#2b1d33',TAU=Math.PI*2;
const still=matchMedia('(prefers-reduced-motion: reduce)');
const wave=(t,s=1,a=1)=>still.matches?0:Math.sin(t*s)*a;
function shade(hex,k){const n=parseInt(hex.slice(1),16),f=v=>Math.round(k<0?v*(1+k):v+(255-v)*k);return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}
function fs(c,fill,line=INK,w=3){if(fill){c.fillStyle=fill;c.fill()}if(line){c.strokeStyle=line;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke()}}
function el(c,x,y,rx,ry,fill,line,w,rot=0){c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,TAU);fs(c,fill,line,w)}
function poly(c,p,fill,line,w){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();fs(c,fill,line,w)}
function curve(c,d,fill,line,w){const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(line!==null){c.strokeStyle=line||INK;c.lineWidth=w||3;c.lineJoin=c.lineCap='round';c.stroke(p)}}
function rr(c,x,y,w,h,r,fill,line,lw){c.beginPath();c.roundRect(x,y,w,h,r);fs(c,fill,line,lw)}
const rope=(c,d,col,w)=>{curve(c,d,null,INK,w+5);curve(c,d,null,col,w)};

// ---------- Nothing jumps ----------
// Most animals have one drawing for each pose. When the pose changes, whatever is different fades away in a moment instead of jumping.
// P = numbers, and lists of numbers, that say where everything is. was = an object that remembers this animal from one picture to the next. age = how many seconds it has had this pose, or 9 if nobody knows
const blinks=t=>!still.matches&&(t%3.7<.12||t%8.3<.12);
function settle(was,name,t,P,rate=11,spring=.7){P.age=9;if(still.matches||!was)return P;const flat={};for(const k in P)if(k!=='age'){if(typeof P[k]==='number')flat[k]=P[k];else if(Array.isArray(P[k])&&typeof P[k][0]==='number')P[k].forEach((v,i)=>flat[k+' '+i]=v)}
  if(!was.now||!(t>=was.at)||t-was.at>.4){was.off=null;was.from=-1}else if(was.name!==name){was.off={};for(const k in flat)was.off[k]=(was.now[k]??flat[k])-flat[k];was.from=was.at}
  if(was.from>=0){const k=t-was.from;P.age=k;if(was.off){const m=Math.exp(-rate*k)*(Math.cos(rate*spring*k)+spring*Math.sin(rate*spring*k));for(const q in flat)flat[q]+=(was.off[q]||0)*m;if(k>1.2)was.off=null}}
  for(const q in flat){const[k,i]=q.split(' ');if(i===undefined)P[k]=flat[q];else P[k][i]=flat[q]}
  was.now=flat;was.at=t;was.name=name;return P}
// The same for somebody who is drawn without such an object: finds out who it is by where it was a moment ago, on this canvas. So there can be two of a kind
const SEEN=new WeakMap();
function glide(c,who,name,t,P,rate,spring){const m=still.matches?null:c.getTransform?.();if(!m)return settle(null,name,t,P);let all=SEEN.get(c);if(!all)SEEN.set(c,all=[]);
  const size=Math.hypot(m.a,m.b)||1;let was=null,low=150;for(const q of all){const dt=t-q.at;if(q.who!==who||!(dt>0)||dt>.4)continue;const d=Math.hypot(m.e-q.x,m.f-q.y)/size+Math.abs(dt-q.dt)*400;if(d<low){low=d;was=q}}
  if(was)was.dt=t-was.at;else{if(all.length>30)all.splice(0,all.length,...all.filter(q=>Math.abs(t-q.at)<1).slice(-30));all.push(was={who,dt:1/60})}
  was.x=m.e;was.y=m.f;return settle(was,name,t,P,rate,spring)}
// How strong something is that only shows right after a pose begins: 1, and gone after d seconds
const flash=(age,d=.3)=>age>=9?1:Math.max(0,1-age/d);

// ---------- Hats, worn at the top of the head ----------
const HATS={
straw:c=>{el(c,0,0,21,6,'#e9c25c');curve(c,'M-11-1C-10-16 10-16 11-1Z','#f5d67c');curve(c,'M-11-3C-4 0 4 0 11-3',null,'#d9415d',4)},
cap:c=>{curve(c,'M-13 1C-14-14 12-16 13 1Z','#3f7fb0');curve(c,'M11 1C18-2 25 0 25 4L10 3Z','#2f6590')},
lamp:c=>{curve(c,'M-15 2C-15-15 15-15 15 2Z','#f0b93a');el(c,10,-5,5,5,'#fffbd6')},
chef:c=>{rr(c,-11,-8,22,10,2,'#fff');curve(c,'M-11-7C-24-11-15-27-6-21C-3-31 9-29 9-21C20-25 22-9 11-7Z','#fff')},
grad:c=>{curve(c,'M-10 1V-8H10V1Z','#4b3a78');poly(c,[[-20,-9],[0,-17],[20,-9],[0,-2]],'#5f4b96');curve(c,'M0-9L15-7V4',null,'#ffc233',3)},
bow:c=>{curve(c,'M0-2C-16-15-17 7 0-2C16-15 17 7 0-2Z','#d9415d');el(c,0,-2,4,4,'#f58aa0')},
band:c=>{curve(c,'M-14 4C-8-4 8-4 14 4',null,INK,9);curve(c,'M-14 4C-8-4 8-4 14 4',null,'#d9415d',5)},
crown:c=>{poly(c,[[-14,2],[-17,-15],[-7,-7],[0,-19],[7,-7],[17,-15],[14,2]],'#ffc233');el(c,0,-3,3,3,'#d9415d',null)}};

// ---------- Rodents ----------
// o: t = time, walk = legs moving, sleep, dizzy, guard, hat, hurt
function drawRodent(c,s,o={}){
  const L=SPECIES[s].look,{w,h}=L,t=o.t||0,line=INK,go=still.matches?0:t*17,step=o.walk?wave(t,17,8):0,hop=o.walk?Math.abs(wave(t,17,3)):0,breathe=wave(t,o.sleep?1.6:3,o.sleep?1.1:.7),leg=o.sleep||o.guard?2:6,by=-h-leg+2-breathe*.5-hop,dark=shade(L.c,-.22),sw=o.walk?wave(t,8.5,7):wave(t,2.4,5);
  c.save();if(o.walk){c.translate(0,by);c.rotate(wave(t,17,.05));c.translate(0,-by)}
  // Tail
  if(L.tail==='thin')rope(c,`M${-w*.8} ${by+h*.4}C${-w-22} ${by+h},${-w-20} ${by-14+sw},${-w-38} ${by-8+sw}`,L.b,4);
  if(L.tail==='tuft'){rope(c,`M${-w*.8} ${by+h*.4}C${-w-18} ${by+h},${-w-22} ${by-10+sw},${-w-36} ${by-20+sw}`,L.b,4);el(c,-w-38,by-23+sw,8,5,dark,line,3,.7)}
  if(L.tail==='stub')el(c,-w+1,by+3,7,6,L.b);
  if(L.tail==='bushy'){const x=-w+3,y=by+h*.6;curve(c,`M${x} ${y}C${x-34} ${y+8},${x-48} ${y-32+sw},${x-30} ${y-60+sw}C${x-22} ${y-78+sw},${x+8} ${y-76+sw},${x+4} ${y-58+sw}C${x-12} ${y-62+sw},${x-16} ${y-42},${x+4} ${y-22}Z`,L.c);curve(c,`M${x-8} ${y-8}C${x-30} ${y-20},${x-28} ${y-44+sw},${x-16} ${y-58+sw}`,null,shade(L.c,.35),6)}
  if(L.tail==='paddle'){c.save();c.translate(-w+4,by+h*.7);c.rotate(-.12+wave(t,2.4,.1));el(c,-20,0,24,9,'#5b4038');for(let i=-34;i<-6;i+=8)curve(c,`M${i}-6L${i+5} 6`,null,'#3f2b2a',2);c.restore()}
  if(L.tail==='chip'){curve(c,`M-26 ${by+12}C-52 ${by+16} -58 ${by-22+sw} -44 ${by-42+sw}C-34 ${by-46+sw} -32 ${by-28+sw} -36 ${by-16+sw}C-38 ${by-4} -28 ${by} -20 ${by-2}Z`,L.c);curve(c,`M-32 ${by+8}C-46 ${by+4} -49 ${by-18+sw} -43 ${by-34+sw}`,null,'#4a2f28',4)}
  if(L.tail==='long')rope(c,`M-34 ${by+16}C-54 ${by+28} -62 ${by+16+sw} -84 ${by+20+sw}`,'#2f2628',6);
  // Legs. A foot on the floor goes back, and the other one is lifted and swings ahead
  if(!o.sleep){const foot=L.tail==='thin'||L.teeth?L.b:dark;for(const[x,k]of[[-w*.55,1],[w*.42,-1]]){const X=x+step*k,Y=-3-(o.walk?Math.max(0,Math.cos(go)*k)*7:0);if(o.walk)rope(c,`M${x} ${by+h*.55}L${X-2} ${Y-3}`,foot,5);el(c,X,Y,8,5,foot)}}
  // Quills stand behind the body
  if(L.quills)for(let i=0;i<13;i++){const a=Math.PI*(1.02+i*.062),q=(o.guard?1.25:1)*(i%2?1.42:1.6);const x=-6+Math.cos(a)*w*.8,y=by+Math.sin(a)*h*.7,X=-10+Math.cos(a-.1)*w*q,Y=by+2+Math.sin(a-.1)*h*q;poly(c,[[x-4,y+3],[X,Y],[x+5,y-1]],i%2?'#efe3cf':'#3b2d38',line,2)}
  el(c,0,by,w,h+breathe,L.c);
  c.save();c.beginPath();c.ellipse(0,by,w-1.5,h+breathe-1.5,0,0,TAU);c.clip();el(c,5,by+h*.72,w*.78,h*.5,L.b,null);if(L.patch)el(c,-w*.25,by-h*.3,w*.42,h*1.4,L.patch,null);if(L.wrinkle)for(let i=-2;i<2;i++)curve(c,`M${i*11} ${by-h+3}q5 6 1 13`,null,shade(L.c,-.18),2);if(L.stripes)for(const[y,q]of[[-9,'#4a2f28'],[-3.5,L.b],[2,'#4a2f28']])curve(c,`M${-w} ${by+y}Q-10 ${by+y-9} ${w*.5} ${by+y-3}`,null,q,5);c.restore();
  if(L.quills)for(let i=0;i<9;i++){const x=-w*.7+i%5*11,y=by-h*.35+(i>4?10:0);curve(c,`M${x} ${y}l-9-8`,null,i%2?'#efe3cf':'#3b2d38',3)}
  // Head
  const r=h*.76,hx=w*.66,hy=o.sleep?by+h*.2:by-h*.42+wave(t,3,.8),sn=L.snout||4;
  const ear=(x,y,k)=>{if(L.ear==='big'){el(c,x,y-3,r*.55*k,r*.62*k,L.c);el(c,x+1,y-2,r*.33*k,r*.4*k,'#f2a9a6',null)}else if(L.ear==='round'){el(c,x,y,r*.36*k,r*.38*k,L.c);el(c,x+1,y+1,r*.19*k,r*.2*k,'#f2a9a6',null)}else if(L.ear==='small')el(c,x,y+1,r*.23,r*.25,dark);else if(L.ear==='tufted')poly(c,[[x-6,y+7],[x-3,y-15],[x+8,y+5]],L.c);else if(L.ear==='flop')el(c,x-4,y+5,r*.4,r*.28,dark,line,3,.7)};
  ear(hx+r*.18,hy-r*.86,.85);
  curve(c,`M${hx-r} ${hy}C${hx-r} ${hy-r*1.2},${hx+r*.6} ${hy-r*1.25},${hx+r*.95} ${hy-r*.15}L${hx+r+sn} ${hy+r*.2}C${hx+r+sn+3} ${hy+r*.65},${hx+r*.4} ${hy+r},${hx} ${hy+r}C${hx-r*.6} ${hy+r},${hx-r} ${hy+r*.6},${hx-r} ${hy}Z`,L.c);
  if(L.patch)el(c,hx+r*.62,hy+r*.28,r*.42,r*.44,L.patch,null);else el(c,hx+r*.5,hy+r*.55,r*.55,r*.3,L.b,null);
  if(L.cheek)el(c,hx+r*.28,hy+r*.5,r*.42,r*.36,'#f7c48d',null);
  if(L.stripes)for(const[y,q,W]of[[-.52,'#4a2f28',3.4],[-.2,'#fff8ea',4.6],[.14,'#4a2f28',3.4]])curve(c,`M${hx-r*.82} ${hy+r*(y+.1)}Q${hx} ${hy+r*(y-.02)} ${hx+r*.72} ${hy+r*(y*.45+.02)}`,null,q,W);
  if(L.muzzle)el(c,hx+r*.72,hy+r*.36,r*.5,r*.36,L.muzzle,null);
  ear(hx-r*.45,hy-r*.78,1);
  if(L.teeth||o.boss)rr(c,hx+r*.72,hy+r*.52,7,8,2,'#fffdf2',line,2);
  el(c,hx+r+sn-1,hy+r*.22,3.6,3.2,s==='molerat'?'#d9717c':INK,null);
  for(const k of[-3,3])curve(c,`M${hx+r*.7} ${hy+r*.38}l${sn+13} ${k*1.4}`,null,'#2b1d3388',1.3);
  const ex=hx+r*.36,ey=hy-r*.14,e=4.6*(L.eye||1);
  if(o.sleep||!o.dizzy&&!o.walk&&blinks(t))curve(c,`M${ex-5} ${ey}q5 5 10 0`,null,INK,2.6);else if(o.dizzy)curve(c,`M${ex-5} ${ey-5}l10 10m0-10l-10 10`,null,INK,3);else{el(c,ex,ey,e,e*1.15,INK,null);el(c,ex+e*.3,ey-e*.4,e*.36,e*.36,'#fff',null)}
  if(o.boss&&!o.sleep&&!o.dizzy)curve(c,`M${ex-8} ${ey-10}L${ex+7} ${ey-5}`,null,INK,4);
  const hat=o.hat||(o.boss?'crown':'');if(hat){c.save();c.translate(hx-r*.05,hy-r*.85);c.scale(r/18,r/18);HATS[hat](c);c.restore()}
  if(o.dizzy)for(let i=0;i<3;i++){const a=t*3+i*TAU/3;star(c,hx+Math.cos(a)*r*1.3,hy-r*1.35+Math.sin(a)*5,5,'#ffc233')}
  c.restore()}
function star(c,x,y,r,col,line=INK,w=2){const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}poly(c,p,col,line,w)}

// ---------- Polkadot's head and scarf, for every side view ----------
// o: happy, hurt, crouch, and what he wears: mask, gold (whiskers), collar (1 or 2), bell. fly: how hard the wind pulls at the mask's ribbons. He is a good-tempered cat, so he never scowls
function catHead(c,hx,hy,o={},sw=0){const fur='#3a3145',dot='#fff8ea';
  // The ends of the mask's ribbon flutter behind his head
  if(o.mask){const k=Math.min(1,o.fly||0);for(const[a,y,w]of[[20,12,.5],[27,2,-.35]]){const X=hx-24-a-6*k,Y=hy+y-10*k+sw*w;curve(c,`M${hx-20} ${hy-6}Q${hx-32} ${hy-10+sw*w} ${X} ${Y}L${X+1} ${Y+8}Q${hx-32} ${hy+2+sw*w} ${hx-20} ${hy+1}Z`,'#e0435e',INK,2.4)}}
  // Head, turned a little towards us
  for(const[a,b,d]of[[-20,-13,-4],[20,13,5]]){poly(c,[[hx+a,hy-8],[hx+b,hy-34],[hx+d,hy-17]],fur);poly(c,[[hx+a*.86,hy-14],[hx+b,hy-27],[hx+d*1.5,hy-18]],'#6d5a70',null)}
  for(const[x,y]of[[-25,4],[-22,12],[25,5]])poly(c,[[hx+x,hy+y-5],[hx+x*1.36,hy+y+3],[hx+x*.9,hy+y+6]],fur);
  el(c,hx,hy,25,21.5,fur);
  c.save();c.beginPath();c.ellipse(hx,hy,23.5,20,0,0,TAU);c.clip();el(c,hx+4,hy+19,7,4,dot,null);if(o.mask)curve(c,`M${hx-30} ${hy-9}Q${hx+2} ${hy-17} ${hx+30} ${hy-8}V${hy+6}Q${hx+14} ${hy+11} ${hx+4} ${hy+3}Q${hx-8} ${hy+11} ${hx-30} ${hy+5}Z`,'#e0435e',INK,2.4);c.restore();if(o.mask)el(c,hx,hy,25,21.5,null);
  const eye=x=>{if(o.happy||o.hurt||o.shut){curve(c,o.shut&&!o.hurt&&!o.happy?`M${x-5} ${hy}q5 4 10 0`:o.happy?`M${x-5} ${hy}q5-8 10 0`:`M${x-4} ${hy-5}l8 5l-8 5`,null,INK,3);return}el(c,x,hy-1,6,o.crouch?4.5:7,'#b5e0a4',INK,2.4);el(c,x+.8,hy-1,3.9,o.crouch?3.6:5.4,INK,null);el(c,x+2.3,hy-3.3,1.7,1.7,'#fff',null)};eye(hx-7);eye(hx+12);
  poly(c,[[hx+1,hy+7],[hx+7,hy+7],[hx+4,hy+10.5]],'#75647f',INK,1.5);curve(c,`M${hx+4} ${hy+11}q-4 5-8 2m8-2q4 5 8 2`,null,dot,2);
  for(const[a,m,b]of[[-11,-26,-39],[18,31,45]])for(const k of[-4,0,4])curve(c,`M${hx+a} ${hy+8+k*.5}Q${hx+m} ${hy+5+k} ${hx+b} ${hy+7+k*2.2-Math.abs(sw)*.1}`,null,o.gold?INK:'#fff',o.gold?4.4:1.7);if(o.gold)for(const[a,m,b]of[[-11,-26,-39],[18,31,45]])for(const k of[-4,0,4])curve(c,`M${hx+a} ${hy+8+k*.5}Q${hx+m} ${hy+5+k} ${hx+b} ${hy+7+k*2.2-Math.abs(sw)*.1}`,null,'#ffc933',2.4);for(const k of[-1,1])curve(c,`M${hx+3+k*9} ${hy-9}Q${hx+3+k*12} ${hy-22} ${hx+3+k*19} ${hy-27}`,null,'#ffffffcc',1.4);
  // The collar goes around his neck, just below the scarf
  if(o.collar){const d=`M${hx-18} ${hy+24}Q${hx-1} ${hy+41} ${hx+15} ${hy+23}`;curve(c,d,null,INK,11);curve(c,d,null,o.collar>1?'#ffc933':'#7fb2e5',6.5);for(const[x,y]of[[-9,30.2],[-1,32.2],[7,29.6]])el(c,hx+x,hy+y,2,2,o.collar>1?'#e0435e':'#ffc933',null)}
  if(o.bell){const x=hx-1+sw*.3,y=hy+(o.collar?41:36);el(c,x,y,7.5,7.5,'#ffc933',INK,2.6);curve(c,`M${x-6} ${y}h12M${x} ${y+1}v5`,null,INK,2)}
  curve(c,`M${hx-20} ${hy+15}Q${hx} ${hy+30} ${hx+17} ${hy+15}L${hx+15} ${hy+22}Q${hx-2} ${hy+34} ${hx-19} ${hy+23}Z`,'#d9415d');curve(c,`M${hx-17} ${hy+21}l-13 ${11+sw*.4}l13 1l5-9Z`,'#d9415d');}

// ---------- Polkadot: a black long-haired cat with a white bib, white paws and a red scarf ----------
// o: t, walk, crouch, hurt, pounce, happy
function drawCat(c,o={}){const t=o.t||0,st=o.walk?wave(t,13,8):0,low=o.crouch?9:0,fur='#3a3145',dot='#fff8ea',sw=wave(t,2,9),by=-38+low+wave(t,2.6,.6),hx=31,hy=by-24+low*.5+wave(t,2.6,.9);
  c.save();if(o.walk)c.translate(0,-Math.abs(wave(t,13,2.5)));
  rope(c,`M-34 ${by-2}C-62 ${by+6},-64 ${by-34+sw},-48 ${by-50+sw}`,fur,16);
  for(const[x,k]of[[-22,-1],[22,1]]){rr(c,x-6-st*k,by+8,12,-by-9,6,shade(fur,-.18));el(c,x-st*k,-4,7.5,5,shade(dot,-.12))}
  el(c,-1,by,39,21,fur);
  // White bib, with shaggy ends
  poly(c,[[18,by-14],[37,by-6],[39,by+6],[33,by+5],[31,by+16],[24,by+11],[17,by+19],[14,by+4]],dot);
  for(const[x,k]of[[-29,1],[15,-1]]){rr(c,x-6+st*k,by+8,13,-by-8,6,fur);el(c,x+1+st*k,-5,8.5,6,dot)}
  catHead(c,hx,hy,o,sw);
  c.restore()}

// ---------- Small icons, centred, about 40 units across ----------
const ICON={
coins:c=>{el(c,2,2,16,16,'#c98a1b');el(c,0,0,16,16,'#ffc933');el(c,0,0,10,10,null,'#c98a1b',2.5);for(const x of[-4,1,6])el(c,x-1,-4,2.4,3,'#c98a1b',null);el(c,0,3,5,4,'#c98a1b',null)},
cheese:c=>{poly(c,[[-18,2],[13,-14],[18,0],[18,14],[-18,14]],'#f2a92c');poly(c,[[-18,2],[13,-14],[18,0]],'#ffe07a');for(const[x,y,r]of[[-8,8,3.5],[4,7,2.6],[12,10,3]])el(c,x,y,r,r,'#c97f16',null)},
wood:c=>{for(const[x,y]of[[-9,7],[9,7],[0,-7]]){el(c,x,y,9.5,9.5,'#9a6238');el(c,x,y,6,6,'#e4b27a',null);el(c,x,y,2.4,2.4,null,'#9a6238',1.8)}},
stone:c=>{poly(c,[[-18,12],[-14,-5],[-2,-14],[12,-9],[18,12]],'#a9b4bf');poly(c,[[-14,-5],[-2,-14],[12,-9],[1,-1]],'#d5dde3',null);curve(c,'M1-1L4 12',null,'#7d8a97',2.5)},
basket:c=>{curve(c,'M-14 0C-14-24 14-24 14 0',null,INK,8);curve(c,'M-14 0C-14-24 14-24 14 0',null,'#c98d4c',4);curve(c,'M-18-1H18L13 16H-13Z','#dba25e');curve(c,'M-15 5H15M-14 10H14M-7 0L-5 15M0 0V15M7 0L5 15',null,'#a56b30',2)},
gold:c=>{ICON.basket(c);curve(c,'M-18-1H18L13 16H-13Z','#ffc933');curve(c,'M-15 5H15M-14 10H14M-7 0L-5 15M0 0V15M7 0L5 15',null,'#c98a1b',2);star(c,12,-11,7,'#fff7c9')},
milk:c=>{curve(c,'M-6-17H6V-9L11-1V16H-11V-1L-6-9Z','#f7fbff');curve(c,'M-10 3H10V15H-10Z','#8cc7ea',null);rr(c,-7,-19,14,5,2,'#d9415d')},
treat:c=>{curve(c,'M-2-3C-17-19-20 8-3 4L5 4C20 9 18-18 4-3Z','#d98a49');for(const[x,y]of[[-9,-1],[-1,1],[9,-1],[5,2]])el(c,x,y,1.8,1.8,'#fff1d0',null)},
yarn:c=>{el(c,0,0,15,15,'#8d6bd1');curve(c,'M-12-6Q0 2 9-11M-15 2Q2 8 14-3M-9 11Q4 10 12 7',null,'#c3aef0',2.6);curve(c,'M9 11Q17 18 20 12',null,INK,5);curve(c,'M9 11Q17 18 20 12',null,'#8d6bd1',2.5)},
catnip:c=>{curve(c,'M0 17V-6',null,INK,5);curve(c,'M0 16V-6',null,'#4f8f3a',2.5);for(const[x,y,r]of[[-8,5,.5],[8,1,-.5],[-7,-7,.6],[7,-11,-.6]])el(c,x,y,9,5,'#83c553',INK,2.5,r);el(c,0,-15,4,4,'#c79bf0')},
map:c=>{poly(c,[[-17,-11],[-6,-15],[6,-11],[17,-15],[17,11],[6,15],[-6,11],[-17,15]],'#f6e2b4');curve(c,'M-6-15V11M6-11V15',null,'#c9a766',2);curve(c,'M-12 6Q-4-6 3 3T12-6',null,'#d9415d',2.6)},
collar:c=>{el(c,0,-3,15,11,null,INK,8);el(c,0,-3,15,11,null,'#d9415d',4);el(c,0,11,6,6,'#ffc933')},
claws:c=>{for(const x of[-11,0,11])curve(c,`M${x-4} 12Q${x-7}-8 ${x+5}-15Q${x+7} 0 ${x+4} 12Z`,'#dfe7ee')},
boots:c=>{curve(c,'M-10-14H4V2Q18 2 17 13H-10Z','#7fa7d8');rr(c,-13,-16,20,7,3,'#fff')},
lantern:c=>{curve(c,'M-7-10C-7-20 7-20 7-10',null,INK,4);rr(c,-10,-10,20,24,5,'#7a5a3c');rr(c,-6,-6,12,16,3,'#ffe07a',null);el(c,0,3,3,5,'#ff9a3c',null)},
charm:c=>{curve(c,'M-13-13Q0 2 13-13',null,INK,3);star(c,0,5,12,'#7ed8c3')},
cloak:c=>{curve(c,'M-6-14H6L16 14Q0 19-16 14Z','#c25b3f');poly(c,[[-8,0],[0,0],[0,8],[-9,8]],'#f0b93a',INK,2);poly(c,[[3,6],[10,5],[11,12],[4,13]],'#6fb0a0',INK,2)},
joy:c=>{el(c,0,0,16,16,'#ffc933');el(c,-5,-3,2,3,INK,null);el(c,5,-3,2,3,INK,null);curve(c,'M-8 4Q0 12 8 4',null,INK,3)},
bite:c=>{curve(c,'M-15-6H15L10 6L6-3L1 8L-4-3L-9 6Z','#fff')},big:c=>{star(c,0,0,18,'#ff7043',INK,3);star(c,0,0,9,'#ffe07a',null)},guard:c=>{curve(c,'M0-16L14-10Q14 8 0 16Q-14 8-14-10Z','#7fb2e5')},eat:c=>ICON.cheese(c),run:c=>{for(const y of[-8,0,8])curve(c,`M-16 ${y}H${y?2:8}`,null,INK,4);poly(c,[[4,-12],[17,0],[4,12]],'#ffc933')},dizzy:c=>{star(c,-7,3,9,'#ffc933');star(c,8,-5,8,'#ffe9a3')}};
const drawIcon=(c,k,x,y,s=1)=>{c.save();c.translate(x,y);c.scale(s,s);ICON[k](c);c.restore()};
// The same drawings as <img> tags for the panels, each made only once
const shots={};
function shot(key,w,h,f){if(!shots[key]){const v=document.createElement('canvas');v.width=w*2;v.height=h*2;const c=v.getContext('2d');c.scale(2,2);f(c);shots[key]=v.toDataURL()}return shots[key]}
const iconImg=(k,s=26)=>`<img class="ic" width="${s}" height="${s}" alt="" src="${shot('i-'+k,44,44,c=>drawIcon(c,k,22,22))}">`;
const ratImg=(s,o={})=>`<img class="rat" alt="" src="${shot(`r-${s}-${o.hat||''}-${o.boss||''}`,120,96,c=>{c.translate(63,88);const k=s==='capybara'?.86:1;c.scale(k,k);drawRodent(c,s,o)})}">`;
const buildImg=k=>`<img class="bld" alt="" src="${shot('b-'+k,120,104,c=>{const z=BUILD[k].size>1?.62:1.1;c.translate(60,BUILD[k].size>1?72:74);c.scale(z,z);BUILD[k].size>1?drawPlot(c):tile(c,0,0,'#a3cf5f','#7fae48');BART[k](c,{t:0,lv:1})})}">`;

// ---------- Buildings. x runs down-right, y down-left, z up; one square is 88 by 44 ----------
const P3=(x,y,z=0)=>[(x-y)*44,(x+y)*22-z];
function box(c,x0,y0,x1,y1,z0,z1,col,top){poly(c,[P3(x0,y1,z0),P3(x1,y1,z0),P3(x1,y1,z1),P3(x0,y1,z1)],col);poly(c,[P3(x1,y0,z0),P3(x1,y1,z0),P3(x1,y1,z1),P3(x1,y0,z1)],shade(col,-.2));if(top!==null)poly(c,[P3(x0,y0,z1),P3(x1,y0,z1),P3(x1,y1,z1),P3(x0,y1,z1)],top||shade(col,.25))}
// A pitched roof with its ridge running along x
function gable(c,x0,y0,x1,y1,z,up,col,wall){const m=(y0+y1)/2,o=.09;poly(c,[P3(x1,y0,z),P3(x1,y1,z),P3(x1,m,z+up)],wall);poly(c,[P3(x0-o,m,z+up),P3(x1+o,m,z+up),P3(x1+o,y0-o,z-4),P3(x0-o,y0-o,z-4)],shade(col,-.25));poly(c,[P3(x0-o,m,z+up),P3(x1+o,m,z+up),P3(x1+o,y1+o,z-4),P3(x0-o,y1+o,z-4)],col);for(let i=1;i<4;i++){const k=i/4,a=P3(x0-o,m+(y1+o-m)*k,z+up-(up+4)*k),b=P3(x1+o,m+(y1+o-m)*k,z+up-(up+4)*k);curve(c,`M${a}L${b}`,null,shade(col,-.18),2)}}
// On the wall facing down-left (l) or down-right (r)
const onL=(c,x,y,z,f)=>{c.save();const p=P3(x,y,z);c.transform(1,.5,0,1,p[0],p[1]);f(c);c.restore()},onR=(c,x,y,z,f)=>{c.save();const p=P3(x,y,z);c.transform(1,-.5,0,1,p[0],p[1]);f(c);c.restore()};
const door=(c,col='#6b3f3a',w=14,h=26)=>curve(c,`M${-w/2} 0V${-h+7}Q0 ${-h-5} ${w/2} ${-h+7}V0Z`,col),win=(c,s=11)=>{rr(c,-s/2,-s/2,s,s,2,'#ffe79a');curve(c,`M0 ${-s/2}V${s/2}M${-s/2} 0H${s/2}`,null,INK,1.8)};
function tile(c,x,y,col,line){poly(c,[P3(x-.5,y-.5),P3(x+.5,y-.5),P3(x+.5,y+.5),P3(x-.5,y+.5)],col,line,1)}
const drawPlot=(c,col='#93c353')=>poly(c,[P3(-.94,-.94),P3(.94,-.94),P3(.94,.94),P3(-.94,.94)],col,'#6d9a40',2);
const smoke=(c,x,y,t)=>{for(let i=0;i<3;i++){const k=still.matches?i/3:(t*.35+i/3)%1;c.globalAlpha=.75*(1-k);el(c,x+Math.sin(k*5+i)*6,y-k*38,4+k*8,4+k*7,'#fff',null);c.globalAlpha=1}};
const striped=(c,a,b,d,e,cols)=>{const n=6,m=(p,q,k)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k];for(let i=0;i<n;i++)poly(c,[m(a,b,i/n),m(a,b,(i+1)/n),m(d,e,(i+1)/n),m(d,e,i/n)],cols[i%2],INK,1.6)};
// o: t = time, on = somebody is working, lv = building level
const BART={
burrow(c,o){const s=1+(o.lv-1)*.1;c.save();c.scale(s,s);curve(c,'M-62 8C-58-54-22-66 4-64C40-62 62-30 62 8C40 34-40 34-62 8Z','#7fb547');curve(c,'M-46-10C-38-42-14-52 6-51',null,'#a9d770',6);box(c,-.42,-.55,-.22,-.35,44,76,'#b96b4b');smoke(c,...P3(-.32,-.45,80),o.t);c.translate(-24,18);curve(c,'M-15 2V-17Q0-38 15-17V9Z','#8a5a33');curve(c,'M-10 0V-15Q0-29 10-15V5Z','#d9415d');el(c,5,-7,2,2,'#ffc933',null);c.translate(52,-8);el(c,0,-14,9,10,'#ffe79a');curve(c,'M0-24V-4M-9-14H9',null,INK,2);c.restore();for(const[x,y]of[[-60,12],[54,16],[6,31]])flower(c,x,y,'#fff')},
meadow(c,o){box(c,-.55,-.6,.5,.35,0,32,'#efc98a');gable(c,-.55,-.6,.5,.35,32,34,'#e9b53d','#efc98a');onL(c,-.2,.35,0,c=>door(c,'#8c5a34'));onL(c,.25,.35,18,c=>win(c));if(o.lv>1){onR(c,.5,-.12,18,c=>win(c))}for(let i=0;i<7;i++){const a=P3(-.85+i*.28,.82);rr(c,a[0]-2.5,a[1]-16,5,17,2,'#fff6e6',INK,2)}const a=P3(-.9,.82,10),b=P3(.88,.82,10);curve(c,`M${a}L${b}`,null,INK,6);curve(c,`M${a}L${b}`,null,'#fff6e6',3);if(o.lv>2){const q=P3(.72,-.5);el(c,q[0],q[1]-12,15,13,'#e9b53d');el(c,q[0],q[1]-12,7,6,null,'#b98524',2)}},
treetop(c,o){curve(c,'M-13 14C-8-10-10-30-14-44H16C10-26 10-8 17 14Q0 24-13 14Z','#8b5a37');for(const[x,y,r]of[[-34,-62,28],[34,-64,29],[0,-88,35],[0,-56,28]])el(c,x,y,r,r*.86,'#5f9e45');for(const[x,y,r]of[[-36,-70,15],[26,-78,16],[-6,-98,20]])el(c,x,y,r,r*.7,'#85c25a',null);const hut=(x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);rr(c,-17,-22,34,28,3,'#e3a765');poly(c,[[-24,-20],[0,-42],[24,-20]],'#d9415d');el(c,0,-7,7.5,8.5,'#4a2f33');c.restore()};hut(0,-52,1);if(o.lv>1)hut(-34,-66,.62);if(o.lv>2)hut(34,-70,.62);curve(c,'M-6 17V-36M6 18V-36M-6 8H6M-6-2H6M-6-12H6M-6-22H6',null,'#f0cf98',2.6)},
pond(c,o){el(c,0,2,80,38,'#cbb26e');el(c,0,2,72,33,'#5cb8cf');for(let i=0;i<3;i++)curve(c,`M${-50+i*38} ${18-i*7+wave(o.t,1.5,1.5)}q8-5 16 0`,null,'#c4ecf2',2.5);curve(c,`M-34 2C-30 ${-34-o.lv*5} 30 ${-36-o.lv*5} 40 0C20 14-20 14-34 2Z`,'#a06d40');for(let i=0;i<9;i++)curve(c,`M${-26+i*7} ${-5-Math.sin(i/8*3.1)*22}l12 ${i%2?9:-5}`,null,i%2?'#6d4527':'#d09a60',3.5);el(c,2,1,9,9,'#3a2530');for(const[x,y]of[[-56,2],[52,14]]){el(c,x,y,11,5,'#6cb24a');el(c,x+2,y-4,4,3.5,'#f7a8c4')}curve(c,'M62-10V-30M68-7V-24',null,'#6d9a40',3);el(c,62,-33,3,7,'#8a5a33',INK,2)},
farm(c,o){drawPlot(c,'#9a6a45');for(const y of[-.62,-.1,.42]){const a=P3(-.8,y+.12),b=P3(.8,y+.12);curve(c,`M${a}L${b}`,null,'#6f4830',5);for(let i=0;i<4;i++){const p=P3(-.66+i*.44,y);curve(c,`M${p[0]} ${p[1]+4}q-3-12 0-22`,null,'#4f8f3a',3);el(c,p[0]-7,p[1]-8,7,4,'#76b84a',INK,1.8,.5);el(c,p[0]+7,p[1]-13,7,4,'#76b84a',INK,1.8,-.5);const g=Math.min(1,.45+(o.full||0)*.7);drawIcon(c,'cheese',p[0],p[1]-22,.38*g+.12)}}if(o.lv>1){const p=P3(-.8,-.8);poly(c,[[p[0]-4,p[1]],[p[0]-3,p[1]-40],[p[0]+3,p[1]-40],[p[0]+4,p[1]]],'#8b5a37');curve(c,`M${p[0]-17} ${p[1]-28}H${p[0]+17}`,null,INK,7);curve(c,`M${p[0]-17} ${p[1]-28}H${p[0]+17}`,null,'#d9415d',3);el(c,p[0],p[1]-45,8,8,'#f6e2b4');c.save();c.translate(p[0],p[1]-51);c.scale(.6,.6);HATS.straw(c);c.restore()}},
sawmill(c,o){box(c,-.7,-.7,.2,.35,0,30,'#c98d4c');gable(c,-.7,-.7,.2,.35,30,28,'#4c86a8','#c98d4c');onL(c,-.25,.35,0,c=>{rr(c,-19,-24,38,25,2,'#4a2f33')});const p=P3(-.02,.5,10);c.save();c.translate(p[0]-8,p[1]);c.rotate(o.on&&!still.matches?o.t*7:0);const q=[];for(let i=0;i<24;i++){const a=i*TAU/24;q.push([Math.cos(a)*(i%2?13:17),Math.sin(a)*(i%2?13:17)])}poly(c,q,'#dfe7ee',INK,2);el(c,0,0,4,4,'#7d8a97',INK,2);c.restore();box(c,-.6,.6,.45,.85,0,9,'#a87444');for(const[x,y,z]of[[.62,-.5,0],[.62,-.15,0],[.62,-.32,13]].slice(0,2+Math.min(1,o.lv))){const a=P3(x,y,z+9);c.save();c.translate(...a);rr(c,-24,-15,30,14,7,'#9a6238');el(c,4,-7,6.5,7.5,'#e4b27a');el(c,4,-7,2.5,3,null,'#9a6238',1.6);c.restore()}},
workshop(c,o){box(c,-.65,-.65,.45,.4,0,36,'#e6b98c');gable(c,-.65,-.65,.45,.4,36,32,'#8d6bd1','#e6b98c');onL(c,-.3,.4,0,c=>door(c));onL(c,.15,.4,19,c=>win(c,13));onR(c,.45,-.15,20,c=>win(c,12));const p=P3(.55,.62);drawIcon(c,'basket',p[0],p[1]-12,.85);if(o.lv>1)drawIcon(c,'basket',p[0]+22,p[1]-20,.65);if(o.lv>2)drawIcon(c,'basket',p[0]-20,p[1]-2,.65);if(o.on)smoke(c,...P3(-.4,-.3,70),o.t)},
quarry(c,o){drawPlot(c,'#b9a78f');poly(c,[P3(-.75,-.75),P3(.55,-.8),P3(.7,-.1),[10,-14],P3(-.2,.5),P3(-.8,.45)],'#8d9aa6');poly(c,[[-62,-6],[-48,-44],[-18,-62],[14,-52],[44,-30],[56,-8],[10,2],[-20,8]],'#a9b4bf');poly(c,[[-48,-44],[-18,-62],[14,-52],[-14,-36]],'#d5dde3',null);curve(c,'M-14-36L-20 6M14-52L18-14M-48-44L-40-6',null,'#7d8a97',2.5);curve(c,'M-10 2V-14Q2-28 14-16V-2Z','#3a2530');box(c,.05,.45,.5,.85,6,22,'#a87444');const p=P3(.27,.65,24);for(const[x,y]of[[-9,0],[6,-3],[-1,-8]])el(c,p[0]+x,p[1]+y,8,6.5,'#c3ccd4',INK,2);for(const[x,y]of[[.12,.92],[.5,.9]]){const q=P3(x,y,4);el(c,q[0],q[1],5.5,5.5,'#5a4a55',INK,2)}},
school(c,o){box(c,-.7,-.6,.6,.45,0,38,'#d0644f');gable(c,-.7,-.6,.6,.45,38,26,'#5b6b8c','#d0644f');box(c,-.2,-.2,.12,.12,50,80,'#fff1d6');const p=P3(-.04,-.04,80);poly(c,[[p[0]-21,p[1]+3],[p[0],p[1]-23],[p[0]+21,p[1]+3],[p[0],p[1]+12]],'#5b6b8c');el(c,p[0],p[1]+20,5,5,'#ffc933',INK,2);onL(c,-.05,.45,0,c=>door(c,'#3f7fb0',17,26));for(const x of[-.5,.38])onL(c,x,.45,20,c=>win(c,12));onR(c,.6,-.1,20,c=>win(c,12));curve(c,`M${p[0]} ${p[1]-23}V${p[1]-42}`,null,INK,3);poly(c,[[p[0],p[1]-42],[p[0]+19,p[1]-36+wave(o.t,4,2)],[p[0],p[1]-29]],'#ffc933',INK,2)},
kitchen(c,o){box(c,-.62,-.62,.45,.4,0,38,'#ffe3bd');gable(c,-.62,-.62,.45,.4,38,24,'#d9415d','#ffe3bd');box(c,-.45,-.5,-.22,-.28,50,82,'#a9b4bf');if(o.on)smoke(c,...P3(-.33,-.39,86),o.t);onL(c,-.32,.4,0,c=>door(c,'#8c5a34'));onL(c,.15,.4,17,c=>{rr(c,-15,-9,30,17,2,'#ffcf6b');curve(c,'M-15-9H15L19 2H-19Z','#fff');for(const x of[-13,-3,7])rr(c,x,-9,5,11,0,'#d9415d',null)});drawIcon(c,'treat',...P3(.55,.6,14),.9);const p=P3(.55,.6);curve(c,`M${p[0]-20} ${p[1]}H${p[0]+20}`,null,INK,4)},
market(c,o){box(c,-.6,-.45,.55,.35,0,20,'#b97a4a','#e6b98c');for(const[x,k]of[[-.4,'cheese'],[-.05,'treat'],[.32,'milk']])drawIcon(c,k,...P3(x,0,30),.55);for(const[x,y]of[[-.6,.35],[.55,.35],[.55,-.45]]){const a=P3(x,y),b=P3(x,y,58);curve(c,`M${a}L${b}`,null,INK,6);curve(c,`M${a}L${b}`,null,'#fff1d6',3)}striped(c,P3(-.7,-.1,76),P3(.65,-.1,76),P3(-.75,.55,50),P3(.7,.55,50),['#2f9e8f','#fff6e6']);poly(c,[P3(.65,-.1,76),P3(.7,.55,50),P3(.7,-.6,50)],'#22786c');box(c,-.7,.62,-.4,.85,0,12,'#a87444');drawIcon(c,'coins',...P3(-.55,.73,18),.5)},
dairy(c,o){box(c,-.62,-.6,.3,.4,0,36,'#f4fbff');gable(c,-.62,-.6,.3,.4,36,28,'#6fb0d6','#f4fbff');onL(c,-.2,.4,0,c=>door(c,'#3f7fb0'));onR(c,.3,-.1,18,c=>win(c));const p=P3(.55,.35);c.save();c.translate(p[0],p[1]-26);c.scale(1.45,1.45);ICON.milk(c);c.restore();if(o.lv>1)drawIcon(c,'milk',p[0]-30,p[1]+4,.8)},
wheel(c,o){box(c,-.7,-.2,.7,.2,0,12,'#7a5a3c');const turn=still.matches?0:o.t*(o.on?2.4:.0);const y=-62;poly(c,[[-30,4],[-4,y],[4,y],[-18,10]],'#a87444');el(c,0,y,54,56,null,INK,13);el(c,0,y,54,56,null,'#ffc933',7);for(let i=0;i<8;i++){const a=turn+i*TAU/8;curve(c,`M0 ${y}L${Math.cos(a)*51} ${y+Math.sin(a)*53}`,null,i%2?'#d9415d':'#fff1d6',3.5)}for(let i=0;i<24;i++){const a=turn+i*TAU/24;el(c,Math.cos(a)*54,y+Math.sin(a)*56,2,2,INK,null)}poly(c,[[30,4],[4,y],[-4,y],[18,14]],'#c98d4c');el(c,0,y,8,8,'#d9415d')},
monument(c,o){box(c,-.8,-.8,.8,.8,0,12,'#e9dcc6');box(c,-.6,-.6,.6,.6,12,24,'#f4ead8');const g=wave(o.t,1.4,2);c.save();c.translate(0,-62+g);c.scale(3.5,3.5);poly(c,[[-17,1],[12,-13],[18,0],[18,12],[-17,12]],'#f2a92c',INK,1);poly(c,[[-17,1],[12,-13],[18,0]],'#ffe58c',INK,1);for(const[x,y,r]of[[-9,7,2.8],[3,5,2],[11,8,2.5],[-1,9.5,1.4]])el(c,x,y,r,r,'#c97f16',null);c.restore();for(let i=0;i<5;i++){const a=o.t*.8+i*TAU/5;star(c,Math.cos(a)*76,-62+Math.sin(a)*34,6+wave(o.t+i,3,2),'#fff7c9')}},
path(c){poly(c,[P3(-.5,-.5),P3(.5,-.5),P3(.5,.5),P3(-.5,.5)],'#e3cc9d','#c4a873',1.5);for(const[x,y,r]of[[-16,1,8],[4,-9,7],[8,8,9],[24,0,6],[-7,-1,0]])el(c,x,y,r,r*.5,'#f3e4c2','#c4a873',1.5)},
flowers(c,o){for(const[x,y,k]of[[-20,1,'#ff7aa2'],[-3,-8,'#fff'],[17,0,'#ffc933'],[0,9,'#b48cf0'],[-10,-2,'#fff']])flower(c,x+wave(o.t+x,1.6,.8),y,k,1.4)},
lamp(c,o){curve(c,'M0 4V-44',null,INK,8);curve(c,'M0 4V-44',null,'#6b4a3a',4);el(c,0,5,9,4,'#6b4a3a');el(c,0,-54,24,24,'#ffe07a33',null);el(c,0,-52,10,12,'#ffd35c');curve(c,'M-12-56Q0-74 12-56Z','#8a5a33')},
mushroom(c){for(const[x,y,k,r]of[[-24,3,.5,'#ffc933'],[25,2,.5,'#7fb2e5'],[0,2,1,'#d9415d']]){c.save();c.translate(x,y);c.scale(k,k);curve(c,'M-8 4L-6-18H6L8 4Q0 8-8 4Z','#fff1d6');curve(c,'M-28-15Q0-46 28-15Q0-5-28-15Z',r);for(const[a,b]of[[-11,-20],[5,-25],[14,-17]])el(c,a,b,3.5,2.6,'#fff',null);c.restore()}},
fountain(c,o){el(c,0,2,36,17,'#c3ccd4');el(c,0,-1,30,13,'#5cb8cf');rr(c,-4,-26,8,26,2,'#dfe7ee');el(c,0,-26,15,6,'#c3ccd4');for(let i=0;i<8;i++){const k=still.matches?i/8:(o.t*.9+i/8)%1,s=i%2?1:-1;el(c,s*k*24,-34-Math.sin(k*3.1)*15+k*34,2.6,3.4,'#c4ecf2',null)}},
statue(c){box(c,-.32,-.32,.32,.32,0,18,'#dfe7ee');c.save();c.translate(0,-15);c.scale(.55,.55);c.filter='grayscale(1) brightness(.95)';drawCat(c,{t:0});c.restore()}};
function flower(c,x,y,col,s=1){curve(c,`M${x} ${y+5*s}V${y-4*s}`,null,'#4f8f3a',2);for(let i=0;i<5;i++){const a=i*TAU/5-1.57;el(c,x+Math.cos(a)*3.4*s,y-6*s+Math.sin(a)*3.4*s,2.5*s,2.5*s,col,INK,1)}el(c,x,y-6*s,2*s,2*s,'#f2a92c',null)}
// An empty thought bubble, about 520 by 270, centred on 0,0
function thoughtCloud(c){const puffs=[[-215,-20,86],[-150,-78,84],[-40,-96,92],[80,-92,92],[185,-60,86],[222,20,82],[150,72,80],[30,84,78],[-90,82,80],[-190,54,78]];for(const g of[5,0]){for(const[a,b,r]of puffs)el(c,a,b,r+g,r*.72+g,g?INK:'#fffdf6',null);el(c,0,0,240+g,110+g,g?INK:'#fffdf6',null)}}
// The sound button is always this speaker, with an x through it when the sound is off
const SPEAKER='<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" fill="currentColor"/><path d="M15.5 9.2q2 2.8 0 5.6M18.4 6.8q3.8 5.2 0 10.4"/><path class="off" d="M3.5 3.5l17 17M20.5 3.5l-17 17" stroke="#ee3f4d" stroke-width="2.8"/></svg>';
const speakers=(off=mute)=>{for(const b of document.querySelectorAll('.sound')){if(!b.firstChild)b.innerHTML=SPEAKER;b.setAttribute('aria-label','Sound off');b.title=off?'Turn the sound on':'Turn the sound off';b.setAttribute('aria-pressed',off)}};
