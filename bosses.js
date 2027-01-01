// The bosses. Sprites stand on y=0 facing right. Uses the helpers in art.js and characters.js.
// draw(c,st,t): st is idle, walk, wind (about to attack), hit (attacking), hurt or end. t is time in seconds
"use strict";
const limb=(c,d,w,col)=>{curve(c,d,null,INK,w+6);curve(c,d,null,col,w)};
const at0=(c,x,y,rot,k,f)=>{c.save();c.translate(x,y);c.rotate(rot);c.scale(k,k);f(c);c.restore()};
const dizzyStars=(c,x,y,r,t)=>{for(let i=0;i<3;i++){const a=t*3+i*TAU/3;star(c,x+Math.cos(a)*r,y+Math.sin(a)*r*.28,7,'#ffc233')}};
const zoom=(c,x,y,n=3,gap=15,len=26)=>{for(let i=0;i<n;i++)curve(c,`M${x-(i%2)*9} ${y+i*gap}h${-len}`,null,'#fffaf0',4.5)};
const heart=(c,x,y,k)=>at0(c,x,y,0,k,c=>curve(c,'M0 9C-20-6-9-19 0-8C9-19 20-6 0 9Z','#e0435e'));
// Two eyes for a three-quarter view. The far one is a little smaller
function eyes(c,x,y,gap,s,st,o={}){
  if(st==='hurt'){curve(c,`M${x-s} ${y-s*.8}l${s*1.5} ${s*.8}l${-s*1.5} ${s*.8}M${x+gap+s*.8} ${y-s*.8}l${-s*1.4} ${s*.8}l${s*1.4} ${s*.8}`,null,o.line||INK,3.4);return}
  if(st==='end'){for(const q of[x,x+gap])curve(c,`M${q-s*.65} ${y-s*.65}l${s*1.3} ${s*1.3}m0 ${-s*1.3}l${-s*1.3} ${s*1.3}`,null,o.line||INK,3.6);return}
  if(st==='happy'||st==='sleep'){const u=st==='happy'?-s:s;for(const q of[x,x+gap])curve(c,`M${q-s*.8} ${y}q${s*.8} ${u} ${s*1.6} 0`,null,o.line||INK,3.4);return}
  const mad=st==='wind'||st==='hit';
  eye(c,x,y,s,s*1.15,{look:.35,pupil:mad?.42:.56,pupilH:mad?.5:.72,...o,lid:mad?0:o.lid});eye(c,x+gap,y,s*.86,s*1.08,{look:.35,pupil:mad?.42:.56,pupilH:mad?.5:.72,...o,lid:mad?0:o.lid});
  if(o.brow!==0){const d=mad?s*.75:s*.3;curve(c,`M${x-s} ${y-s*1.35-d*.6}L${x+s*.8} ${y-s*1.35+d}M${x+gap+s} ${y-s*1.35-d*.6}L${x+gap-s*.6} ${y-s*1.35+d}`,null,o.browC||INK,4.2)}}

// ---------- A rodent (or possum) on its hind legs ----------
// aF, aB: front and back arm, 0 is down, 1.57 is straight ahead and 3.14 is up. held: angle of the thing in the hand. len, lenB: how far the arms reach
// x, y: how far the hips move. F, B: front and back foot. sq: squashed (-) or stretched (+). sit: 1 = on the floor with the legs out. tail: how far it swings round. Whoever holds nothing punches: he pulls his fist back low
const STANCE={
idle:t=>({x:0,y:wave(t,3,1),lean:wave(t,1.5,.02),head:wave(t,1.3,.04),aF:.95+wave(t,3,.05),aB:-.35-wave(t,3,.05),held:-1.15+wave(t,3,.05),F:[10,0],B:[-10,0],tail:0,sq:wave(t,3,.008)}),
walk:(t,o,far=13)=>{const s=wave(t,11),q=still.matches?0:Math.cos(t*11);return{x:0,y:-Math.abs(q)*4,lean:.08,head:-.04+s*.02,aF:.85-s*.3,aB:-.3+s*.45,held:-1.05+s*.08,F:[10+s*far,-Math.max(0,q)*8],B:[-10-s*far,-Math.max(0,-q)*8],tail:s*.06,sq:Math.abs(q)*.03-.015}},
// Not a function: the same as walking, except for this
push:{aF:1.45,aB:1.25,held:0,lean:.22},
// Leans back on his heel with everything he has
wind:(t,item)=>({x:-6,y:3,lean:-.25,head:.17,aF:item?2+wave(t,17,.04):-1.15+wave(t,17,.05),aB:1.15,len:item?1.5:1.05,held:-1.3+wave(t,17,.05),F:[17,-5],B:[-13,0],tail:.28,sq:-.05}),
hit:(t,item)=>({x:12,y:3,lean:.3,head:-.17,aF:1.55,aB:-1.35,len:item?1.15:1.35,held:.1,F:[24,0],B:[-21,-1],tail:-.28,sq:.05}),
// Waves whatever he holds in the air
cheer:t=>{const s=wave(t,7);return{x:0,y:-Math.abs(s)*5,lean:-.05+s*.04,head:.03-s*.05,aF:1.75+s*.18,aB:-1.5-s*.25,len:1.35,held:-1.2+s*.15,F:[13,0],B:[-12,0],tail:s*.06,sq:Math.abs(s)*.03}},
hurt:t=>({x:-7,y:2,lean:-.32,head:-.12+wave(t,19,.03),aF:1.3+wave(t,19,.09),aB:-1.75+wave(t,19,.09),len:1.12,held:-.35,F:[20,-8],B:[-11,0],tail:.3,sq:.03}),
end:t=>({x:0,y:15,lean:wave(t,2.2,.045),head:wave(t,2.2,.08),aF:.35,aB:-.5,held:0,F:[12,0],B:[-8,0],sit:1,tail:0,sq:-.03+wave(t,2.2,.01)})};
// The head, around its own middle. look = other eyes than the ones that go with st
function headOf(c,L,st,t,look){const{fur,r=24,sn=9}=L,belly=L.belly||shade(fur,.45),end=st==='end';
  const ear=(x,y,k)=>L.ear?L.ear(c,x,y,k):(el(c,x,y,r*.62*k,r*.68*k,fur),el(c,x+1,y+1,r*.4*k,r*.46*k,'#f2a9a6',null));
  ear(r*.55,-r*.92,.84);
  const head=`M${-r} 0C${-r} ${-r*1.2} ${r*.6} ${-r*1.25} ${r*.95} ${-r*.15}L${r+sn} ${r*.22}C${r+sn+4} ${r*.68} ${r*.4} ${r} 0 ${r}C${-r*.6} ${r} ${-r} ${r*.6} ${-r} 0Z`;
  curve(c,head,L.head||fur);c.save();c.clip(new Path2D(head));el(c,r*.75,r*.8,r*.85,r*.48,L.muzzle||belly,null);L.face?.(c,r);c.restore();curve(c,head,null);
  ear(-r*.55,-r*.8,1);
  for(const k of[-5,1,7])curve(c,`M${r*.75} ${r*.38}l${sn+19} ${k}`,null,INK+'99',1.6);
  if(st==='hit'||st==='hurt'){curve(c,`M${r*.42} ${r*.5}Q${r*.85} ${r*.62} ${r*1.1} ${r*.46}Q${r*.98} ${r*1.1} ${r*.62} ${r*.98}Z`,'#7a2b3c',INK,2.6);if(!L.fangs)rr(c,r*.72,r*.52,7,6,1.5,'#fffdf2',INK,1.6)}
  else{curve(c,end?`M${r*.4} ${r*.72}q5-6 9 0t9-1`:`M${r*.3} ${r*.52}Q${r*.62} ${r*.84} ${r*1.02} ${r*.52}`,null,INK,2.8);if(!L.fangs)rr(c,r*.72,r*.62,7,8,1.5,'#fffdf2',INK,1.8)}
  if(L.fangs)for(const x of[.55,.86])poly(c,[[r*x-3,r*.62],[r*x+3,r*.6],[r*x+.5,r*.62+8]],'#fffdf2',INK,1.6);
  el(c,r+sn-1,r*.2,5,4.4,L.nose||'#d9717c');
  eyes(c,r*.12,-r*.16,r*.66,L.es||7.5,look||((st==='idle'||st==='walk')&&blinks(t)?'sleep':st),{lid:.18,fur:L.head||fur,...L.eye});
  L.hat?.(c,r,t,st);if(end)dizzyStars(c,0,-r*(L.high||1.8),r*1.25,t);}
// L.pose = {idle:{...}}: whatever somebody does differently. Gives back where everything is, see glide() in art.js
function upright(c,L,st,t=0){
  const P=glide(c,`up${L.fur}${L.w}${L.r}${L.item?1:0}`,st,t,{len:1,lenB:1,sB:0,heldB:0,give:0,sit:0,...(st==='push'?{...STANCE.walk(t),...STANCE.push}:(STANCE[st]||STANCE.idle)(t,L.item)),...L.pose?.[st]},st==='hit'?24:st==='hurt'?17:9.5),{fur,w=27,r=24,skin='#eab3a8'}=L,belly=L.belly||shade(fur,.45),end=st==='end',sit=P.sit*15,dark=shade(fur,-.2),sh=-68,limbW=L.limb||9;
  c.save();c.translate(P.x,0);
  c.save();c.translate(0,P.y);c.translate(-17,-20);c.rotate(P.tail);c.translate(17,20);L.tail?.(c,t,sit);c.restore();
  // The feet stay where they are, however he leans. Sitting down, the legs stick out in front
  const leg=(x,[fx,fy],col)=>{const k=P.sit,X=fx-P.x*(1-k)+(x+24-fx)*k,Y=(fy-5)*(1-k)-8*k,hy=-25+P.y,bend=(1.5+Math.max(0,-fy)*.9)*(1-k);limb(c,`M${x} ${hy}Q${(x+X)/2+bend} ${(hy+Y)/2-2*k} ${X-2+k*2} ${Y-1}`,limbW+2,col);at0(c,X+5*(1-k)+k*5,Y,fy*.03*(1-k),1,c=>el(c,0,0,12-5*k,6+4*k,skin))};
  leg(-10,P.B,dark);
  const lean=()=>{c.save();c.translate(0,P.y-22);c.rotate(P.lean);c.scale(1-P.sq*.6,1+P.sq);c.translate(0,22)};lean();
  const arm=(x,a,col,item,far,turn=P.held)=>{const len=(L.arm||31)*far,X=x+Math.sin(a)*len,Y=sh+7+Math.cos(a)*len,mx=x+Math.sin(a-.45)*len*.55,my=sh+7+Math.cos(a-.45)*len*.55;limb(c,`M${x} ${sh+7}Q${mx} ${my} ${X} ${Y}`,limbW,col);if(item&&!end)at0(c,X,Y,turn,1,c=>item(c,P));el(c,X,Y,7,7,skin)},front=()=>arm(w*.42,P.aF,L.sleeve||fur,L.item,P.len);
  L.cape?.(c,st,t);
  arm(-w*.5+P.sB,P.aB,L.sleeve?shade(L.sleeve,-.15):dark,L.off,P.lenB,P.heldB||P.held);
  const body=`M${-w*.55} ${sh-6}C${-w*1.12} ${sh+12} ${-w*1.25} -22 ${-w*.72} -14Q0 -6 ${w*.72} -14C${w*1.25} -22 ${w*1.12} ${sh+12} ${w*.55} ${sh-6}Z`;
  curve(c,body,fur);c.save();c.clip(new Path2D(body));el(c,w*.28,-34,w*.72,29,belly,null);L.wear?.(c,w,sh);c.restore();curve(c,body,null);
  if(!L.skirt){c.restore();leg(10,P.F,fur);lean()}L.skirt?.(c,t);L.over?.(c,w,sh);
  c.save();c.translate(5,sh-r*.98+wave(t,3,.7)+P.sit*3);c.rotate(P.head);headOf(c,L,st,t);c.restore();
  front();
  c.restore();
  if(end&&L.dropped){c.save();const k=Math.min(1,P.age/.24);c.translate(0,-46*(1-k*k));L.dropped(c);c.restore()}
  c.restore();return P}
// Lines of wind behind somebody who has just struck
const gust=(c,P,...a)=>{const k=flash(P.age,.32);if(k>0){c.save();c.globalAlpha*=k;zoom(c,...a);c.restore()}};
const thinTail=(col,w=5)=>(c,t,sit)=>{const s=wave(t,2.4,6);limb(c,`M-17 -20C-46 ${-4-sit} -58 -34 ${-52-s*.4} ${-46+s}S-76 ${-62+s} -80 ${-50+s}`,w,col)};

// ---------- 1. Bessie, turned to face right ----------
function bessieBoss(c,st,t){const w=wave(t,6),P=glide(c,'bessie',st,t,{idle:{x:0,y:0,rot:wave(t,3,.03),sx:1,sy:1},walk:{x:0,y:-Math.abs(w)*13,rot:w*.07,sx:1+.05*(1-Math.abs(w))**3,sy:1-.07*(1-Math.abs(w))**3},wind:{x:-6,y:0,rot:-.2,sx:1.06,sy:.9+wave(t,9,.015)},hit:{x:20,y:-3,rot:.4,sx:.95,sy:1.05},hurt:{x:0,y:0,rot:wave(t,1.6,.05),sx:1,sy:1},end:{x:0,y:-Math.abs(wave(t,3.2,5)),rot:wave(t,3.2,.045),sx:1,sy:1}}[st]||{x:0,y:0,rot:0,sx:1,sy:1},st==='hit'?20:10);
  c.save();c.translate(P.x,P.y);c.rotate(P.rot);c.scale(-P.sx,P.sy);CAST.bessie.draw(c,t,true);c.restore();
  if(st==='walk')for(const k of[-1,1])curve(c,`M${k*78} -4q${k*12}-9 ${k*20} 0M${k*88} -16q${k*9}-6 ${k*16} 0`,null,'#fffaf0',4);
  else if(st==='hit'){const k=flash(P.age,.4);if(k>0){c.save();c.globalAlpha*=k;star(c,122,-106,24,'#ff7043');star(c,122,-106,12,'#ffe07a',null);zoom(c,-52,-150);c.restore()}}
  else if(st==='hurt')for(const[x,y]of[[-62,-128],[74,-176]])at0(c,x,y+wave(t+x,3,3),.2+wave(t+x,2,.12),1,c=>curve(c,'M-9-9Q-9-19 0-19Q10-19 9-10Q8-3 0 0V5M0 13V14',null,INK,5));
  else if(st==='end'){for(const[x,y]of[[62,-2],[74,-7],[86,-1],[98,-5],[80,2],[70,4],[92,5]])el(c,x,y,5,3.2,'#f1d264',INK,1.8,.4);for(let i=0;i<3;i++)heart(c,62+i*21,-168-i*13+wave(t+i,2.4,4),.75+i*.13)}}

// ---------- 2. The crawl space mouse ----------
const TINY={fur:'#b9a8a0',belly:'#efe2d6',w:21,r:29,sn:5,arm:22,limb:7,es:10,tail:thinTail('#eab3a8',4),eye:{lid:0,pupil:.68,brow:0},
  ear:(c,x,y,k)=>{el(c,x*1.25,y-7,23*k,25*k,'#b9a8a0');el(c,x*1.25+1,y-5,15*k,17*k,'#f2a9a6',null)},face:(c,r)=>el(c,r*.1,r*.55,7,4,'#f2807a88',null)};
// The huge thing the player sees first. Only a shadow, with eyes
function bigShadow(c,t,eyesOn=true,col='#2b1d33'){const s=wave(t,1.8,3);
  curve(c,`M-62 0C-96-40-88-96-58-122C-104-128-104-196-62-198C-38-198-26-182-24-164Q2-176 28-164C30-184 44-200 66-196C106-190 100-128 60-122C92-94 96-40 64 0Z`,col,null);
  for(const k of[-1,1]){curve(c,`M${k*66}-76Q${k*112}-84 ${k*116} ${-126+s}`,null,col,20);for(const j of[-13,0,13])poly(c,[[k*116+j-6,-124+s],[k*116+j+6,-124+s],[k*116+j*1.6,-154+s-(j?0:7)]],col,null)}
  curve(c,`M58-14C112 2 130-30 118-52`,null,col,9);
  if(eyesOn){for(const k of[-1,1])poly(c,[[k*36,-140],[k*9,-126],[k*14,-114],[k*32,-119]],'#ffd83d',null);curve(c,'M-36-96L-26-84L-16-96L-6-84L4-96L14-84L24-96L34-86',null,'#ffd83d',4)}}
function tinyMouse(c,st,t){c.save();c.scale(.5,.5);upright(c,TINY,st,t);c.restore()}

// Playdough as mayor, on the can he stole and is named after. Its lid makes a fine hat
const doughCan=c=>{curve(c,'M-39-52L-35-3Q0 5 35-3L39-52Z','#ffd23f');curve(c,'M-31-44L-28-12',null,'#fff0a8',5);curve(c,'M-37-52Q-30-66-14-61Q0-72 16-62Q32-66 37-52Q0-44-37-52Z','#4fb7e0');curve(c,'M-20-57q8-5 15-1',null,'#b5e6f7',3);rr(c,-31,-37,62,21,5,'#fff',INK,2.4);c.save();c.fillStyle='#e0435e';c.font='800 9.5px Grandstander,sans-serif';c.textAlign='center';c.fillText('PLAYDOUGH',0,-23);c.restore()};
const MAYOR={...TINY,over:(c,w,sh)=>{curve(c,`M-13 ${sh-3}Q8 -44 19 -22`,null,INK,14);curve(c,`M-13 ${sh-3}Q8 -44 19 -22`,null,'#7d55c7',8);star(c,12,-33,8,'#ffc933',INK,2.2)},hat:(c,r)=>at0(c,-2,-r*.92,-.1,1,c=>{curve(c,'M-19 3V-13Q0-20 19-13V3Q0 8-19 3Z','#e0435e');for(const x of[-11,-3,5,13])curve(c,`M${x}-13V2`,null,'#f58aa0',2.4);rr(c,-22,0,44,7,3.5,'#e0435e')})};
function mayor(c,st,t){doughCan(c);c.save();c.translate(0,-59);c.scale(.62,.62);upright(c,MAYOR,st,t);c.restore()}
const mayorPic=(c,t)=>{c.save();c.translate(-2,0);c.scale(1.36,1.36);mayor(c,'idle',t);c.restore()};

// ---------- 3. Carpenter ----------
const chisel=c=>{rr(c,-13,-6.5,29,13,5,'#c47a3c');curve(c,'M-7-1H10',null,'#eab070',3);rr(c,14,-6,7,12,2,'#e9b949');curve(c,'M21-5H57L68 5H21Z','#dfe7ee');curve(c,'M57-5L55 5',null,'#8b98a6',2.4);curve(c,'M26-1.5H50',null,'#fff',2.4)};
const thimble=(c,r)=>{const y=-r*.62;curve(c,`M${-r*.86} ${y+3}L${-r*.62} ${y-29}Q0 ${y-43} ${r*.6} ${y-29}L${r*.82} ${y+3}Z`,'#c3ccd6');curve(c,`M${-r*.56} ${y-5}L${-r*.42} ${y-26}`,null,'#fff',4.5);
  for(let j=0;j<3;j++)for(let i=0;i<4-(j===2);i++)el(c,-7+i*7-(j%2)*2+(j===2?2:0),y-7-j*8,1.9,1.9,'#7d8a97',null);rr(c,-r*1.02,y,r*2.02,8,4,'#dfe7ee')};
const CARPENTER={fur:'#7d7288',belly:'#c9bccb',w:29,r:25,sn:11,tail:thinTail('#d9a9a4'),item:chisel,hat:thimble,high:2.8,eye:{lid:.12},
  over:(c,w,sh)=>{curve(c,`M-10 ${sh+7}H20L29-20Q8-10-17-18Z`,'#a8683c');curve(c,`M-10 ${sh+7}L-13 ${sh-3}M20 ${sh+7}L16 ${sh-3}`,null,INK,4);rr(c,-3,-41,22,14,3,'#c98a52',INK,2.4);curve(c,'M4-41V-52',null,INK,7);curve(c,'M4-41V-52',null,'#ffc933',3.5);curve(c,'M12-41L15-49',null,INK,6);curve(c,'M12-41L15-49',null,'#dfe7ee',2.6)},
  dropped:c=>at0(c,-58,-7,.06,.85,chisel)};
const shavings=(c,p)=>{for(const[x,y,k]of p)at0(c,x,y,k,1,c=>{curve(c,'M-8 0C-10-13 8-14 8-3C8 5-3 4-2-3',null,INK,7);curve(c,'M-8 0C-10-13 8-14 8-3C8 5-3 4-2-3',null,'#f3cf94',3.4)})};
function carpenter(c,st,t){const P=upright(c,CARPENTER,st,t);if(st!=='hit')return;gust(c,P,-34,-96);const a=P.age>=9?.12:P.age,k=flash(P.age,.7);if(k>0){c.save();c.globalAlpha*=Math.min(1,k*3);shavings(c,[[86+a*150,-70-a*190+a*a*420,.4+a*7],[98+a*160,-46-a*110+a*a*420,1.4-a*8]]);c.restore()}}

// ---------- 4. Royal, before he opens the gym ----------
// His body is in rabbit.js
const ROYAL={fur:'#7d6152',belly:'#a58874',w:37,r:24,sn:3,es:8.5,skin:'#a58874',nose:'#e98a96',high:1.9,muzzle:'#a58874',eye:{iris:'#5b3524',lid:.1},buff:'#a58874',
  // Chest and stomach muscles
  over:(c,w,sh)=>{curve(c,`M${-w*.28} ${sh+15}Q${-w*.02} ${sh+31} ${w*.27} ${sh+19}Q${w*.62} ${sh+30} ${w*.86} ${sh+13}M${w*.27} ${sh+3}V${sh+19}`,null,'#5d4638',3.4);curve(c,`M${w*.27} ${sh+27}V-20M${w*.02} ${sh+36}q${w*.25} 5 ${w*.5} 0M${w*.04} ${sh+46}q${w*.23} 5 ${w*.46} 0`,null,'#8a6d59',2.6)},
  ear:(c,x,y,k)=>at0(c,x*.75,y+5,x>0?.22:-.24,k,c=>{curve(c,'M-10 4C-17-32-12-66 0-68C12-66 17-32 10 4Z','#7d6152');curve(c,'M-4 0C-8-29-6-54 0-57C6-54 8-29 4 0Z','#b08d78',null)}),
  face:(c,r)=>{for(const x of[r*.12,r*.78])el(c,x,-r*.16,12,14,'#d8bfa6',null)},
  hat:(c,r)=>{curve(c,`M${-r*.98} ${-r*.42}Q0 ${-r*1.02} ${r*.86} ${-r*.42}L${r*.66} ${-r*.84}Q0 ${-r*1.36} ${-r*.8} ${-r*.84}Z`,'#7d55c7');curve(c,`M${-r*.8} ${-r*.64}Q0 ${-r*1.18} ${r*.72} ${-r*.64}`,null,'#c9b1f2',2.5)}};
function royalFight(c,st,t){if(st==='join'){c.save();c.scale(.78,.78);CAST.royal.draw(c,t);c.restore();heart(c,62,-128+wave(t,2.4,4),1);return}if(st==='hit')zoom(c,-52,-92);buffRabbit(c,st==='push'?'charge':st,t,{bare:st==='end'})}

// ---------- 5. The possum gang ----------
const possumEar=(c,x,y,k)=>{el(c,x,y-3,12*k,14*k,'#3a2f3c');el(c,x-1,y-12*k,6*k,4.5*k,'#f2a9b0',null)};
const possum=o=>({fur:'#a8a2a8',belly:'#e6e0e0',head:'#f7f2ec',muzzle:'#fff',skin:'#f0b3b4',nose:'#ee8a9a',sn:21,fangs:1,ear:possumEar,tail:thinTail('#f0b3b4',6),
  face:(c,r)=>{el(c,-r*.75,-r*.1,r*.5,r*1.1,'#a8a2a8',null);el(c,r*.14,-r*.14,r*.46,r*.5,'#8a828c',null);el(c,r*.8,-r*.12,r*.34,r*.42,'#8a828c',null)},...o});
const bandana=(c,w,sh)=>{curve(c,`M${-w*.62} ${sh-5}Q0 ${sh+9} ${w*.7} ${sh-5}L${w*.5} ${sh+7}L4 ${sh+22}L${-w*.45} ${sh+7}Z`,'#d9415d');for(const[x,y]of[[-7,5],[5,8],[13,3],[3,15]])el(c,x,sh+y,1.9,1.9,'#fff',null)};
const wrench=c=>{rr(c,-10,-4.5,48,9,4,'#9aa7b4');curve(c,'M36-6L46-14L60-11L51-4V4L60 11L46 14L36 6Z','#9aa7b4');curve(c,'M-4-1H32',null,'#dfe7ee',2.4)};
const hubcap=c=>{el(c,0,0,26,26,'#b9c4ce');el(c,0,0,17,17,'#dfe7ee',INK,2.4);el(c,0,0,6,6,'#8b98a6',INK,2.4);for(let i=0;i<8;i++){const a=i*TAU/8;el(c,Math.cos(a)*21.5,Math.sin(a)*21.5,1.8,1.8,INK,null)}};
const tinHat=(c,r)=>{const y=-r*.68;curve(c,`M${-r*.62} ${y+4}V${y-23}H${r*.56}V${y+4}Z`,'#c3ccd6');rr(c,-r*.6,y-17,r*1.14,13,0,'#4f9e8f',null);curve(c,`M${-r*.62} ${y+4}V${y-23}H${r*.56}V${y+4}Z`,null);curve(c,`M${r*.56} ${y-23}l13-11`,null,INK,9);curve(c,`M${r*.56} ${y-23}l13-11`,null,'#dfe7ee',4.5)};
// They are two women from the hills: a cotton dress, eyelashes, and curlers or a bow in the hair
const frock=(col,trim,plaid)=>(c,w,sh)=>{const d=`M${-w*.58} ${sh-2}Q${w*.05} ${sh+13} ${w*.62} ${sh-2}C${w*1.05} ${sh+18} ${w*.98} -34 ${w*1.32} -13Q${w*.7} -3 ${w*.1} -8Q${-w*.6} -2 ${-w*1.3} -12C${-w*1.02} -34 ${-w*1.05} ${sh+18} ${-w*.58} ${sh-2}Z`;curve(c,d,col,INK,2.8);c.save();c.clip(new Path2D(d));
  if(plaid)for(let k=-70;k<70;k+=13)curve(c,`M${k} ${sh-10}V0M-70 ${sh+k}H70`,null,trim+'99',4);else for(let k=0;k<22;k++){const x=-w*1.2+k%6*w*.48+(k/6|0)%2*w*.22,y=sh+12+(k/6|0)*15;for(let a=0;a<4;a++)el(c,x+Math.cos(a*1.57)*2.8,y+Math.sin(a*1.57)*2.8,2,2,trim,null);el(c,x,y,1.6,1.6,'#ffd84d',null)}
  curve(c,`M${-w*1.4} -15Q0 -4 ${w*1.4} -16`,null,trim,5);c.restore();curve(c,d,null,INK,2.8);bandana(c,w*.8,sh)};
const lashes=(c,r,st)=>{if(st==='hurt'||st==='end')return;for(const[x,k]of[[r*.12,1],[r*.78,.86]])curve(c,`M${x-7*k} ${-r*.16-6}l-5-5M${x+1} ${-r*.16-9}l0-6M${x+7*k} ${-r*.16-6}l5-4`,null,INK,2.6);el(c,r*.62,r*.36,4.6,3.2,'#f58aa0aa',null)};
const curler=(c,x,y,a)=>at0(c,x,y,a,1,c=>{rr(c,-9,-5.5,18,11,4,'#ff9fb8',INK,2.4);curve(c,'M-4-5V5M0-5V5M4-5V5',null,'#d9637f',1.6)});
const hairBow=(c,x,y,k=1)=>at0(c,x,y,-.15,k,c=>{poly(c,[[0,0],[-17,-10],[-15,10]],'#ffc933');poly(c,[[0,0],[17,-10],[15,10]],'#ffc933');el(c,0,0,5,5,'#eda823',INK,2.4)});
const POSSUMS={
leader:possum({w:27,r:23,item:wrench,high:2.6,dress:'#b48cf0',over:frock('#b48cf0','#fff'),hat:(c,r,t,st)=>{curler(c,-r*.98,-r*.42,-1);curler(c,-r*.86,-r*.02,-1.3);tinHat(c,r);curler(c,r*.62,-r*.86,.5);lashes(c,r,st)},dropped:c=>at0(c,-50,-6,0,.8,wrench)}),
muscle:possum({w:40,r:27,sn:17,limb:14,arm:36,off:hubcap,high:2.2,dress:'#f7a35c',over:frock('#f7a35c','#c9502f',1),hat:(c,r,t,st)=>{el(c,-r*.1,-r*1.2,16,13,'#8a828c');curve(c,`M${-r*.4} ${-r*1.25}q9-9 17 0t-6 9`,null,'#6d6570',2.4);hairBow(c,-r*.06,-r*.86,1.05);lashes(c,r,st)}})};
// Beaten possums play dead, flat on their backs
function possumBoss(who,k=1){return(c,st,t)=>{c.save();c.scale(k,k);if(st==='end'){const L=POSSUMS[who],w=L.w,{age}=glide(c,`up${L.fur}${L.w}${L.r}${L.item?1:0}`,st,t,{}),z=Math.min(1,age/.26),b=age<.6?Math.max(0,Math.sin((age-.26)*9.2))*7:0,s=t%5.2,peek=!still.matches&&s>3&&s<4.1,toe=x=>peek?0:t%2.6<.3&&x>0?wave(t,22,2.5):0;
    // Falls over backwards. Now and then she opens one eye to see if he is still looking
    c.translate(-30*(1-z),-54*(1-z*z)-b);c.rotate(-.8*(1-z));
    limb(c,'M-38-10C-66 2-84-10-98-4',6,'#f0b3b4');for(const x of[-22,16]){limb(c,`M${x}-24L${x-3} ${-24-w*.5-19}`,L.limb||9,'#a8a2a8');el(c,x-3+toe(x),-24-w*.5-23,7,9,'#f0b3b4')}
    el(c,-4,-w*.72,42,w*.74,L.dress);c.save();c.beginPath();c.ellipse(-4,-w*.72,40.5,w*.74-1.5,0,0,TAU);c.clip();if(who==='muscle')for(let k=-70;k<70;k+=13)curve(c,`M${k-4} ${-w*2}V0M-60 ${k-30}H60`,null,'#c9502f99',4);else for(let k=0;k<15;k++){const x=-40+k%5*17+(k/5|0)%2*8,y=-34+(k/5|0)*13;for(let a=0;a<4;a++)el(c,x+Math.cos(a*1.57)*2.8,y+Math.sin(a*1.57)*2.8,2,2,'#fff',null);el(c,x,y,1.6,1.6,'#ffd84d',null)}el(c,-4,-w*1.05,29,w*.3,'#ffffff33',null);c.restore();el(c,-4,-w*.72,42,w*.74,null);
    curve(c,'M28-14C26-38 54-42 66-32L88-46Q98-45 94-35L78-8C64 2 32 4 28-14Z','#f7f2ec');possumEar(c,35,-3,.8);el(c,94,-42,5,4.6,'#ee8a9a');if(peek)eye(c,60,-24,7,6.5,{pupil:.5,look:s<3.5?-.7:.7,lid:.25,fur:'#8a828c'});else curve(c,'M55-28l9 9m0-9l-9 9',null,INK,3.4);curve(c,'M80-10Q94 0 88 11Q79 12 74-4Z','#ee6f86',INK,2.6);curve(c,`M34-18Q30-6 40-1`,null,'#d9415d',8);
    if(who==='leader'){curler(c,33,-24,-1.1);curler(c,30,-8,-1.5);at0(c,-66,2,-.3,.8,c=>tinHat(c,23))}if(who==='muscle'){hairBow(c,40,-29,.9);at0(c,-62,-13,0,.85,hubcap)}}
  else{const P=upright(c,POSSUMS[who],st,t);if(st==='hit')gust(c,P,-46,-92)}c.restore()}}
const possumGang=(c,t)=>{c.save();c.translate(8,0);c.scale(.88,.88);for(const[who,x,y,k]of[['muscle',-46,-8,1.24],['leader',44,6,1.24]]){c.save();c.translate(x,y);possumBoss(who,k)(c,'idle',t+x);c.restore()}c.restore()};

// ---------- 7. Luna the owl, facing us ----------
// up: how far the wings are raised. open: 0 folded, 1 spread. The body sinks while the wings go up, and rises when they push down
function owl(c,st,t){const f='#8a5f3f',pale='#ecd2a4',dk='#5d3d2c',end=st==='end',flap=wave(t,7)+wave(t,14,.18),P=glide(c,'owl',st,t,{x:0,y:0,rot:0,up:0,open:0,head:0,talon:1,ty:0,...{idle:{head:wave(t,.9,.2),y:wave(t,2.4,.8)},walk:{y:-46+flap*8,up:.05+flap*.66,open:1,head:-flap*.05,rot:wave(t,3.5,.03)},wind:{x:-8,y:-40+wave(t,8,4),up:.82+wave(t,16,.06),open:1,rot:-.13,head:.12},hit:{x:18,y:-26,rot:.27,up:.5+wave(t,19,.05),open:1,head:-.2,talon:1.75,ty:-14},hurt:{x:-6,y:-3,rot:-.22+wave(t,18,.025),up:-.42+wave(t,18,.12),open:1,head:-.08},end:{y:8,rot:wave(t,2.4,.05),up:-.62+wave(t,2.4,.03),open:1,head:wave(t,2.4,.07)}}[st]},st==='hit'||st==='hurt'?17:9);
  // One wing. up: 0 is folded, 1 is spread
  const wing=(k,up)=>{c.save();c.translate(k*40,-104);c.scale(k,1);if(P.open>.35){c.rotate(-up+(1-P.open)*1.1);c.scale(.45+.55*P.open,1);curve(c,'M-6-10C30-34 74-34 116-16Q112 0 98-1Q102 15 84 13Q84 30 66 25Q62 41 45 34Q34 48 18 37Q0 40-6 24Z',dk);curve(c,'M0 0C30-16 62-18 92-9Q82 8 66 5Q58 20 42 14Q26 27 2 18Z',f,null)}else{c.rotate(-P.open*.9);curve(c,'M-8-8C20-6 34 34 18 88Q4 80-4 62Z',dk);curve(c,'M4 18q10 9 12 0M3 36q10 9 14 0M4 54q8 9 13 0',null,f,4)}c.restore()};
  c.save();c.translate(P.x,P.y);c.rotate(P.rot);wing(-1,P.up);wing(1,P.up);
  curve(c,'M-16-24L-24 2L0-7L24 2L16-24Z',dk);
  curve(c,'M-48-112C-60-62-46-12 0-12C46-12 60-62 48-112Z',f);el(c,0,-58,33,42,pale,null);for(let j=0;j<4;j++)for(let i=0;i<4-(j%2);i++)curve(c,`M${-23+i*13+(j%2)*6.5} ${-78+j*15}q4.5 8 9 0`,null,'#b98a5c',3.6);
  // Feet. In a swoop the talons come forward
  for(const k of[-1,1]){const X=k*(16+P.talon*2),s=P.talon,y=-8+P.ty;c.save();c.translate(X,y);if(P.open>.9&&!end&&st!=='hit')c.rotate(k*.2);c.scale(s,s);for(const j of[-8,0,8]){curve(c,`M0-3Q${j*1.1} 0 ${j*1.2} 7`,null,INK,8);curve(c,`M0-3Q${j*1.1} 0 ${j*1.2} 7`,null,'#f0b93a',4);poly(c,[[j*1.2-2.4,7],[j*1.2+2.4,7],[j*1.2,13]],INK,null)}c.restore()}
  // Head
  c.save();c.translate((P.talon-1)*5,-132+wave(t,3,1)+(P.talon-1)*6);c.rotate(P.head);
  for(const k of[-1,1])poly(c,[[k*47,-14],[k*55,-54],[k*14,-34]],dk);
  curve(c,'M-51 2C-54-46 54-46 51 2C50 40-50 40-51 2Z',f);for(const k of[-1,1])el(c,k*21,1,24,26,pale,'#b98a5c',3);
  if(st==='hurt'||end)eyes(c,-21,0,42,14,st);else if(st==='idle'&&blinks(t))eyes(c,-21,0,42,14,'sleep');else for(const k of[-1,1]){eye(c,k*21,0,16.5,17.5,{iris:'#ffb52e',pupil:st==='idle'?.56:.34,pupilH:st==='idle'?.58:.36,lid:st==='idle'?.2:0,fur:f})}
  curve(c,`M-47-25Q-20-26-3 ${st==='idle'?-9:-3}Q0 0 3 ${st==='idle'?-9:-3}Q20-26 47-25Q20-37 0-20Q-20-37-47-25Z`,dk);
  if(st==='hit'||st==='hurt'){curve(c,'M-9 10Q0 3 9 10L0 21Z','#f0b93a');curve(c,'M-8 21Q0 15 8 21L0 30Z','#c98a1b')}else curve(c,'M-8 9Q0 3 8 9Q7 21 0 27Q-7 21-8 9Z','#f0b93a');
  if(end)dizzyStars(c,0,-52,42,t);c.restore();c.restore();
  if(st==='hurt'||end)for(const[x,y,r]of[[-74,-34,.6],[82,-92,-.7],[-88,-122,.3]])at0(c,x*(end?1:Math.min(1,.35+P.age*2.2)),end?-6:y+wave(t+x,2,5)+(P.age<9?Math.min(P.age*46,70):0),r+wave(t+x,3,.4)*(end?0:1),1,c=>{curve(c,'M-15 0Q0-11 17 0Q0 9-15 0Z','#b98a5c');curve(c,'M-20 0H10',null,INK,2)})}

// ---------- 7. The squirrel stuck in the bird feeder, facing us ----------
// give goes from 0 to 1 while he holds a seed out
function feeder(c,st,t,give=0,seed){const f='#cf6237',cream='#ffe6cc',wood='#b97a4a',P=glide(c,'feeder',st,t,{sway:wave(t,1.6,.025),puff:1+wave(t,7,.03),arm:0,head:0,...{walk:{sway:wave(t,8,.13)},wind:{sway:.07+wave(t,17,.008),puff:1.34+wave(t,14,.03),arm:6,head:-3},hit:{sway:-.05+wave(t,20,.012),puff:.84,arm:-28,head:4},hurt:{sway:-.17+wave(t,11,.035),arm:-28,head:2},end:{sway:wave(t,1.6,.045),puff:.8}}[st]},st==='hit'?14:st==='hurt'?11:9,1),{sway,puff}=P;
  c.save();c.translate(0,-226);c.rotate(sway);c.translate(0,226);
  for(let y=-226;y<-194;y+=11)el(c,0,y+5,3.4,6,null,INK,3);
  // Tail out of the back, then the back wall and the seeds
  const s=wave(t,st==='walk'?8:2.4,5)-P.sway*40;curve(c,`M44-52C104-34 124-92 100-124C90-146 ${116+s}-158 ${126+s}-140C152-96 128-10 52-18Z`,f);curve(c,`M66-38C112-42 122-88 112-120`,null,'#eb9468',7);
  rr(c,-57,-158,114,126,4,'#7d4d31');curve(c,'M-55-34V-66Q-30-82 0-72Q30-84 55-64V-34Z','#f1d264',INK,2);
  // Feet dangle under the tray
  for(const k of[-1,1]){limb(c,`M${k*20}-28Q${k*23}-14 ${k*25+wave(t+k,5,st==='walk'?8:2)}-7`,10,f);el(c,k*27+wave(t+k,5,st==='walk'?8:2),-4,11,6.5,cream)}
  el(c,0,-62,60,43,f);el(c,0,-57,43,35,cream,null);curve(c,'M-3-37q3 4 6 0',null,'#c99a78',3);
  rr(c,-76,-36,152,13,4,wood);curve(c,'M-66-30H40',null,'#dca270',3);
  for(const k of[-1,1])rr(c,k*62-6,-160,12,126,3,wood);
  // Arms push on the posts
  for(const k of[-1,1]){const up=P.arm,q=k===1?give:0,hx=70+q*28,hy=-98+up+q*38;if(q&&seed)el(c,hx+10,hy-5,8,5,'#f1d264',INK,2.2,-.4);limb(c,`M${k*41}-86Q${k*(78-q*10)} ${-68+up+q*6} ${k*hx} ${hy}`,11,f);el(c,k*(hx-2),hy-2,8.5,7.5,cream)}
  // Head
  const hy=-112+P.head;c.save();c.translate(0,hy);for(const k of[-1,1])poly(c,[[k*31,-13],[k*37,-44],[k*11,-26]],f);el(c,0,0,38,31,f);el(c,0,10,24,18,cream,null);
  for(const k of[-1,1])el(c,k*27*Math.max(.92,puff*.93),13,18*puff,16*puff,'#e58a5a');
  if(['hurt','end'].includes(st))eyes(c,-14,-8,28,9,st);else if(st==='idle'&&blinks(t))eyes(c,-14,-8,28,9,'sleep');else for(const k of[-1,1]){eye(c,k*14,-8,9.5,11,{pupil:st==='idle'?.68:.42,pupilH:st==='idle'?.74:.45,lid:0});if(st!=='idle')curve(c,`M${k*25}-24L${k*5}-18`,null,INK,4.2)}
  poly(c,[[-5,3],[5,3],[0,8]],INK,null);if(st==='hit')el(c,2,18,9,9,'#7a2b3c');else if(st==='hurt')el(c,0,17,7,5,'#7a2b3c');else{curve(c,'M-6 12Q0 16 6 12',null,INK,2.6);rr(c,-4.5,13,9,9,2,'#fffdf2',INK,2);curve(c,'M0 14V21',null,INK,1.6)}
  c.restore();
  // Roof over the top of it all
  poly(c,[[-92,-146],[0,-202],[92,-146]],'#d9415d');curve(c,'M-60-152L0-189L60-152',null,'#ef8093',4);curve(c,'M-92-146H92',null,INK,9);curve(c,'M-90-146H90',null,'#a92c46',4);if(st==='end')dizzyStars(c,0,-150,46,t);
  c.restore();
  if(st==='hit')for(let i=0;i<8;i++){const k=still.matches?i/8:(t*1.5+i/8)%1;el(c,16+k*112,-94+Math.sin(i*2.4)*26*k+k*k*34,6.5,4.2,i%2?'#f1d264':'#5b4a4f',INK,2,i)}}

// ---------- 8. The meanest goose in the park ----------
// Where the neck goes: from the breast through three points n to the head
const throughPoints=p=>{let d=`M${p[0]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],e=p[i+1],g=p[i+2]||e;d+=`C${b[0]+(e[0]-a[0])/6} ${b[1]+(e[1]-a[1])/6} ${e[0]-(g[0]-b[0])/6} ${e[1]-(g[1]-b[1])/6} ${e}`}return d};
function goose(c,st,t){const brown='#8f7a66',pale='#d9c9b2',blk='#2f2a35',end=st==='end',up=st==='wind'||st==='hit'||st==='hurt',go=wave(t,9),q=still.matches?0:Math.cos(t*9),nod=wave(t,18,6);
  // The head goes ahead with every step, like a real one's. h: the head and its tilt. open: the wings
  const P=glide(c,'goose',st,t,{x:0,y:0,rot:0,open:0,wing:.12,n1:[52,-88],n2:[58,-112],n3:[57,-138],h:[62,-166,0],F:[12,0],B:[-16,0],...{idle:{y:wave(t,2.6,1),h:[62+wave(t,1.1,3),-166,wave(t,1.1,.09)]},walk:{y:-Math.abs(q)*4,rot:go*.035,h:[72+nod,-160,.05],n2:[62+nod*.4,-112],n3:[64+nod*.8,-136],F:[12+go*17,Math.max(0,q)*12],B:[-16-go*17,Math.max(0,-q)*12]},wind:{x:-8,rot:-.1,open:1,wing:.2+wave(t,13,.16),n1:[68,-92],n2:[64,-122],n3:[34,-136],h:[22,-166+wave(t,20,1.5),-.12],F:[18,0],B:[-20,0]},hit:{x:14,y:3,rot:.09,open:1,wing:-.28+wave(t,13,.08),n1:[58,-91],n2:[84,-101],n3:[104,-99],h:[128,-96+wave(t,24,2),.06],F:[26,0],B:[-30,0]},hurt:{x:-9,rot:-.13,open:1,wing:.25+wave(t,22,.2),n1:[56,-90],n2:[46,-116],n3:[28,-130],h:[24,-152,-.45+wave(t,18,.08)],F:[22,9],B:[-14,0]},end:{y:26,n1:[50,-70],n2:[62,-78],n3:[68,-86],h:[74,-94+wave(t,2.4,3),.3+wave(t,2.4,.06)]}}[st]},st==='hit'?22:st==='hurt'?17:9);
  const wing=(col,k)=>{c.save();c.translate(-6,-86);c.rotate(k-(1-P.open)*1.2);c.scale(1,.55+.45*P.open);curve(c,'M20 8C10-40-20-82-66-96Q-92-88-82-72Q-102-62-86-48Q-100-36-79-24Q-86-8-60-2Q-24 22 20 8Z',col);curve(c,'M4 0C-8-30-26-52-50-66M-8 4C-22-14-36-26-56-34',null,shade(col,.25),4);c.restore()},[hx,hy,ha]=P.h;
  c.save();c.translate(P.x,P.y);const tip=()=>{c.save();c.translate(0,-45);c.rotate(P.rot);c.translate(0,45)};tip();if(P.open>.4)wing('#6d5b4b',P.wing+.38);c.restore();
  if(!end)for(const[x,[X,lift]]of[[-16,P.B],[12,P.F]]){const fx=X-P.x,fy=-P.y-lift;limb(c,`M${x}-42Q${(x+fx)/2-3-lift*.5} ${-24+fy*.5} ${fx} ${-7+fy}`,6,'#4b4350');curve(c,`M${fx-5} ${fy}L${fx+3} ${fy-11}L${fx+25} ${fy+lift*.4}Z`,'#4b4350')}
  tip();limb(c,throughPoints([[26,-66],P.n1,P.n2,P.n3,[hx-4,hy+4]]),20,blk);
  curve(c,'M-62-74L-104-92L-92-64Z',blk);curve(c,'M-88-78C-70-108 0-116 36-94C64-78 56-36 14-32C-38-26-74-42-88-78Z',brown);curve(c,'M34-93C62-76 54-38 14-34C22-58 24-78 34-93Z',pale,null);curve(c,'M-72-56Q-40-30 4-34Q-24-46-72-56Z','#fffaf0',null);curve(c,'M-88-78C-70-108 0-116 36-94C64-78 56-36 14-32C-38-26-74-42-88-78Z',null);
  if(P.open>.4)wing(brown,P.wing);else{curve(c,'M14-92C-16-104-62-94-96-70C-66-46-10-44 18-62Q28-78 14-92Z','#7a6654');curve(c,'M-4-84Q-36-88-64-74M2-70Q-30-70-54-62',null,'#a8937c',4.5)}
  // Head and bill
  c.save();c.translate(hx,hy);c.rotate(ha);const open=up;if(open){curve(c,'M12 2L44 13Q30 21 10 14Z','#4b4350');curve(c,'M12 1L36 8L12 11Z','#ee6f86',INK,2);curve(c,'M12-9Q32-12 48-6Q34 1 12 3Z','#4b4350');for(let i=0;i<4;i++)poly(c,[[17+i*6,1.5],[22+i*6,.5],[19.5+i*6,6]],'#fff',INK,1.2)}else{curve(c,'M12-8Q32-9 43 1Q30 9 12 8Z','#4b4350');curve(c,'M15 2L38 2',null,INK,2.4)}
  el(c,0,-2,21,18,blk);c.save();c.beginPath();c.ellipse(0,-2,19.5,16.5,0,0,TAU);c.clip();el(c,-3,13,11,14,'#fffaf0',null);c.restore();
  if(st==='hurt'||end)curve(c,st==='hurt'?'M1-12l9 5l-9 5':'M1-12l9 9m0-9l-9 9',null,'#fffaf0',3.4);else{eye(c,6,-7,7.5,8,{pupil:.45,pupilH:.5,look:.4,lid:st==='idle'&&blinks(t)?.9:0,fur:'#6b6572'});curve(c,'M-5-20L15-11',null,'#fffaf0',7);curve(c,'M-5-20L15-11',null,INK,4)}
  if(end)dizzyStars(c,0,-32,28,t);c.restore();c.restore();c.restore();
  if(st==='hit'){const k=still.matches?.5:t*3%1;c.save();c.globalAlpha*=1-k*.8;for(const[a,b,d,e]of[[190,-114,24,-10],[194,-93,28,0],[190,-72,24,10]])curve(c,`M${a+k*12} ${b+e*k}l${d} ${e}`,null,'#fffaf0',6);c.restore()}}

// ---------- 9. The mouse chef ----------
const ladle=c=>{rr(c,-24,-3,58,6,3,'#c98d4c');el(c,45,0,14,10,'#c98d4c');el(c,46,-1,8.5,5.5,'#e6b67a',null)};
const toque=(c,r)=>at0(c,-1,-r*.8,-.08,1.45,c=>{curve(c,'M-14-9C-30-12-29-33-14-31C-10-44 10-44 14-31C29-33 30-12 14-9Z','#fff',INK,2.2);for(const x of[-6,5])curve(c,`M${x}-13V-23`,null,'#cfc8d8',2);curve(c,'M-15-11V2Q0 6 15 2V-11Q0-7-15-11Z','#fff',INK,2.2)});
const CHEF={fur:'#c9a386',belly:'#fff',w:25,r:24,sn:6,item:ladle,hat:toque,high:2.7,sleeve:'#ffffff',tail:thinTail('#eab3a8'),eye:{lid:.34,fur:'#cda3dd'},muzzle:'#f3e0cf',
  ear:(c,x,y,k)=>{el(c,x*1.35,y-4,19*k,21*k,'#c9a386');el(c,x*1.35+1,y-3,12*k,14*k,'#f2a9a6',null)},
  // A white jacket with two rows of buttons, and an apron
  wear:(c,w,sh)=>{c.fillStyle='#fff';c.fillRect(-60,sh-20,120,90);curve(c,`M4 ${sh}V-10`,null,'#cfc8d8',2);for(const x of[-3,12])for(let y=sh+14;y<sh+32;y+=9)el(c,x,y,2.3,2.3,'#4a3b57',null)},
  skirt:(c,t)=>{const q=wave(t,2.6,1.5);curve(c,`M-19-38C-25-26-29-14-28-3Q${q} 5 28-3C28-14 24-26 19-38Q0-32-19-38Z`,'#8fc4e0');curve(c,'M-26-10Q0-2 26-10',null,'#fff',3.5);rr(c,-9,-27,20,12,3,'#7ab2d1',INK,2.2)},
  over:(c,w,sh)=>{poly(c,[[-13,sh-2],[15,sh-2],[3,sh+12]],'#e0435e',INK,2.6);el(c,2,sh+4,4.5,4,'#e0435e',INK,2.2)},
  dropped:c=>at0(c,-64,-6,0,.8,ladle)};
const jar=c=>{curve(c,'M-48-78C-74-60-70-2-44 0H44C70-2 74-60 48-78Z','#7fc4d8');curve(c,'M-50-60C-58-42-54-20-46-12',null,'#c4ecf2',7);rr(c,-56,-90,112,15,7,'#4f9bb5');rr(c,-41,-52,82,25,6,'#fff4dc',INK,2.4);c.save();c.fillStyle=INK;c.font='800 17px Grandstander,sans-serif';c.textAlign='center';c.fillText('COOKIES',0,-34);c.restore()};
// On and off the jar she hops, and the mice she calls come running out from behind it
function mouseChef(c,st,t){const on=st==='idle'||st==='wind'||st==='hit',J=glide(c,'jar',on?'on':'off',t,{y:on?-88:0,k:on?.92:1},9,.3),hop=J.age<.4?Math.sin(J.age/.4*Math.PI)*30:0;if(st==='hit')for(let i=0;i<4;i++){const k=still.matches?.2+i*.2:(t*.75+i/4)%1,s=i%2?1:-1;c.save();c.globalAlpha*=Math.min(1,(1-k)*5);c.translate(s*(20+k*116),0);c.scale(s*.62,.62);drawRodent(c,'mouse',{t:t+i,walk:true});c.restore()}if(on)jar(c);c.save();c.translate(0,J.y-hop);c.scale(J.k,J.k);upright(c,CHEF,st,t);c.restore()}

// ---------- 10. Epicurus, the raccoon in the park, who likes video games ----------
const gamepad=c=>{curve(c,'M-4 0C-22 4-30-6-46 2',null,'#4a4450',3);curve(c,'M2-9C10-15 34-15 42-9C52-6 54 14 45 15C38 15 36 7 30 7H14C8 7 6 15-1 15C-10 14-8-6 2-9Z','#6f5bd0');curve(c,'M8-6v10M3-1h10',null,'#fff8ea',3.4);el(c,33,-4,3,3,'#ff7043',null);el(c,40,1,3,3,'#ffd83d',null)};
const RACCOON={fur:'#8b8794',belly:'#d9d5dc',head:'#a9a5b0',muzzle:'#fffaf4',skin:'#4a4450',nose:INK,w:36,r:28,sn:13,limb:12,arm:33,es:8.5,high:2.3,eye:{browC:'#fffaf4',line:'#fffaf4'},
  ear:(c,x,y,k)=>{el(c,x*1.1,y,14*k,16*k,'#6f6b78');el(c,x*1.1+1,y+2,8*k,10*k,'#d9d5dc',null)},face:(c,r)=>{el(c,r*.45,-r*.12,r*1.05,r*.42,'#3a3442',null);el(c,r*.3,-r*.7,r*.8,r*.16,'#fffaf4',null)},
  tail:(c,t,sit)=>{const s=wave(t,2.4,6),d=`M-24 -24C-52 ${-8-sit} -72 -30 ${-70-s*.4} ${-60+s}`;limb(c,d,20,'#8b8794');c.save();c.setLineDash([9,13]);c.lineCap='butt';c.strokeStyle='#3a3442';c.lineWidth=20;c.stroke(new Path2D(d));c.restore()},
  // A headset
  hat:(c,r)=>{curve(c,`M${-r*.5} ${-r*.1}C${-r*.9} ${-r*1.75} ${r*.75} ${-r*1.7} ${r*.55} ${-r*.75}`,null,INK,10);curve(c,`M${-r*.5} ${-r*.1}C${-r*.9} ${-r*1.75} ${r*.75} ${-r*1.7} ${r*.55} ${-r*.75}`,null,'#ff7043',5);curve(c,`M${-r*.45} ${r*.2}Q${-r*.1} ${r*1.15} ${r*.55} ${r*1.05}`,null,INK,3.4);el(c,-r*.5,r*.05,9,12,'#ff7043')},
  item:gamepad,pose:{idle:{aF:1.02,aB:1.12,lenB:1.95,held:-.3},pad:{aF:.5,held:.45,aB:1.5,lenB:1.5,sB:26,heldB:-.12,give:1,lean:.08},letter:{aF:.5,held:.45,aB:1.72,lenB:1.3,sB:26,heldB:.08,give:1,lean:.02}},dropped:c=>at0(c,58,-14,.2,.9,gamepad)};
// While he plays, he tilts the controller and his whole body with it
function raccoon(c,st,t,off){if(st==='idle'){const s=wave(t,2.1);RACCOON.pose.idle={aF:.86+s*.06,aB:.98+wave(t,13,.04),lenB:1.3,sB:22,held:-.3+s*.16+wave(t,13,.03),lean:s*.05}}const P=upright(c,off?{...RACCOON,off}:RACCOON,st,t);if(st==='hit')gust(c,P,-52,-96)}
const dumpster=c=>{rr(c,-104,-104,208,96,8,'#4f8f6d');for(const x of[-66,-22,22,66])curve(c,`M${x}-90V-24`,null,'#3c7256',7);curve(c,'M-108-108L-92-186H92L108-108Z','#5fa680');rr(c,-112,-116,224,16,6,'#3c7256');for(const x of[-78,78])el(c,x,-6,11,11,'#4a4450')};

// ---------- The Venus flytraps at Poppy's House. Plain foes, not bosses ----------
// Poppy has been here first: it is wearing a bonnet
function flytrap(c,st,t){const g='#6fae45',dk='#4b8434',lt='#a5d468',red='#c93550',end=st==='end',beat=st==='walk'?Math.abs(wave(t,6)):0,hop=beat*20,s=wave(t,2,5);
  // Where the jaw hinges, how far the head turns, and how far the mouth opens
  // stem: the two points that bend the stem. side: how high the small traps are. leaf: how far the leaves are raised. When it bites the jaws are wide open first, and then they shut
  const lag=wave(t+.25,2,5),P=glide(c,'flytrap',st,t,{h:[-34+s,-150,-.08,.2+wave(t,2,.05)],stem:[34,-84,-34+lag*.5,-104],side:[-104,-88,.35],leaf:-.12,sq:1,...{walk:{h:[-30+wave(t,6,4),-146+beat*5,-.05-wave(t,6,.05),.12+(1-beat)*.12],sq:1-.09*(1-beat)**3},wind:{h:[-64,-160+wave(t,17,1.5),-.34,.64+wave(t,14,.03)],leaf:-.75},hit:{h:[26,-104,.12,.27+wave(t,13,.24)],stem:[-58,-78,-44,-124],leaf:-.2},hurt:{h:[-58+wave(t,17,2),-134,-.42,.3+wave(t,17,.05)],leaf:-.55},end:{h:[28,-94+wave(t,1.8,1.5),.34,.1],stem:[-24,-104,8,-124],side:[-54,-48,1.9],leaf:.42}}[st]},st==='hit'?18:st==='hurt'?15:8.5,1),[hx,hy,ha,op0]=P.h,op=Math.max(.03,op0);
  c.save();c.translate(0,-hop);if(st==='walk')c.rotate(wave(t,6,.07));c.scale(2-P.sq,P.sq);
  // Two small traps on stalks behind
  for(const[x,y,k]of[[-78,P.side[0],-1],[74,P.side[1],1]]){const X=x+wave(t+x,2.3,4);limb(c,`M${k*8}-48Q${k*34}-74 ${X} ${y}`,6,dk);at0(c,X,y,k*P.side[2]+wave(t+x,3.1,.07),1,c=>{for(const q of[-1,1])for(let i=-1;i<2;i++)curve(c,`M${q*9+i*3}-${22-i*i*3}l${q*5+i*4}-9`,null,INK,3);curve(c,'M0 3C-26-2-24-26-9-27Q-7-12 0-6Q7-12 9-27C24-26 26-2 0 3Z',g);curve(c,'M-9-26Q-7-12 0-6Q7-12 9-26Q0-19-9-26Z',red,INK,2.4)})}
  const stem=`M0-48C${P.stem} ${hx} ${hy}`;limb(c,stem,19,g);curve(c,stem,null,lt,4);
  // Leaves, held like arms
  for(const k of[-1,1])at0(c,k*8,-52,k*(P.leaf+wave(t+k,2.2,.06)),1,c=>{c.scale(k,1);curve(c,'M0 0C16-34 58-40 88-14C62 8 24 14 0 0Z',g);curve(c,'M8-3Q42-22 74-14',null,dk,3.4)});
  // The head: mouth, two jaws with teeth that lock together, eyes on top
  c.save();c.translate(hx,hy);c.rotate(ha);const tip=a=>[Math.cos(a)*104,Math.sin(a)*104],U=tip(-op),D=tip(op);
  curve(c,`M4 0L${U}Q${108*Math.cos(op)+4} 0 ${D}Z`,'#7a1f38');if(st==='wind'||st==='hit'||end)curve(c,`M18 4Q62-6 ${end?112:88} ${end?26:8}Q60 26 18 4Z`,'#f08a9c',INK,2.4);
  const jaw=k=>{c.save();c.rotate(k*op);c.scale(1,-k);for(let i=0;i<6;i++){const x=30+i*15+(k>0?7:0);poly(c,[[x-5,-3],[x+5,-3],[x+1,17]],'#fff8dc',INK,2.4)}curve(c,'M-8 2C-12-46 34-62 76-50C106-42 118-20 114-2Q56 7-8 2Z',g);curve(c,'M6-3Q58 2 108-5Q106-14 100-20Q52-10 6-3Z',red,null);c.restore()};
  jaw(1);jaw(-1);c.save();c.rotate(-op);curve(c,'M4-26Q22-46 50-47',null,lt,5);for(const[x,y]of[[18,-22],[30,-33],[92,-28]])el(c,x,y,3,2.4,dk,null);
  for(const x of[50,76])el(c,x,-52,14.5,15.5,g);eyes(c,50,-53,26,10,st==='idle'&&blinks(t)?'sleep':st,{fur:g,lid:.24});at0(c,14,-52,-.5,1.05,c=>bonnet(c));c.restore();if(end)dizzyStars(c,40,-74,34,t);c.restore();
  // A cracked pot
  curve(c,'M-46-46L-36 0H36L46-46Z','#d0764a');curve(c,'M-34-34L-28-8',null,'#eba27a',6);curve(c,'M20-44L12-28L22-20L15-6',null,INK,2.8);rr(c,-54,-60,108,17,5,'#d98458');c.restore();
  if(st==='walk')for(const k of[-1,1])curve(c,`M${k*60}-3q${k*10}-10 ${k*20} 0`,null,'#fffaf0',4.5);if(st==='hit')gust(c,P,-52,-128)}

// ---------- Poppy, chasing. Never fought, only avoided ----------
// who = the cat she has caught
function poppyRun(c,st,t,who=MOODS.doll[1]){const run=st==='walk',s=run?wave(t,11,1):0,q=run&&!still.matches?Math.cos(t*11):0,skin='#e3a77e',red='#e23f3f',hair='#5a3328';
  // A: front and back arm, and how far each reaches. bon: the bonnet, held up over her head before she grabs. pig: the pigtails
  const P=glide(c,'poppy',st,t,{x:0,y:wave(t,2.4,1),lean:0,head:wave(t,1.3,.04),A:[.9,42],Z:[-.5,42],stride:0,bon:[60,-75,.5],pig:[.28,-.28],...{walk:{y:-Math.abs(s)*8,lean:.14,head:-.05+s*.03,A:[1.35+s*.12,42],Z:[1.1-s*.12,42],stride:s,pig:[1.05+q*.16,.75+q*.16],bon:[68,-90-s*5,.5+s*.06]},wind:{x:-4,y:-Math.abs(wave(t,9,5)),lean:-.08,A:[2.62,78],Z:[3.62,78],bon:[5,-188,wave(t,9,.06)],pig:[.5+wave(t,9,.15),-.5-wave(t,9,.15)]},hit:{x:10,y:3,lean:.34,head:-.1,A:[1.6,48],Z:[1.4,48],stride:.95,bon:[75,-100,.7],pig:[1.25,.95]},hurt:{y:2,lean:-.05,head:.1+wave(t,1.6,.03),A:[.75,40],Z:[-.75,40]},end:{lean:wave(t,3,.05),head:.05+wave(t,3,.05),A:[1.2,42],Z:[1,42]}}[st]},st==='hit'?20:9.5),b=P.y;
  c.save();c.translate(P.x,b);
  const leg=(x,k,col,up)=>{const X=x+k*24-P.x*.6,Y=-7-b-(run?Math.max(0,up)*17+Math.max(0,-k)*5:Math.max(0,-k)*13);limb(c,`M${x}-46Q${x+k*9+4}-28 ${X} ${Y-7}`,11,col);limb(c,`M${X-k} ${Y-12}L${X} ${Y-5}`,11,'#fff');curve(c,`M${X-9} ${Y+7}Q${X-11} ${Y-8} ${X+4} ${Y-6}Q${X+19} ${Y-5} ${X+18} ${Y+7}Z`,'#2f2438')};
  leg(-9,-P.stride,shade(skin,-.14),-q);leg(10,P.stride,skin,q);
  c.translate(0,-46);c.rotate(P.lean);c.translate(0,46);
  const arm=(x,[a,n],col)=>{const X=x+Math.sin(a)*n,Y=-99+Math.cos(a)*n;limb(c,`M${x}-99Q${x+Math.sin(a-.35)*n*.52} ${-99+Math.cos(a-.35)*n*.52} ${X} ${Y}`,10,col);el(c,X,Y,8,8,col)};
  arm(-13,P.Z,shade(skin,-.1));if(st==='wind')arm(13,P.A,skin);
  curve(c,'M-18-108H19L45-40Q2-26-44-40Z',red);curve(c,'M-41-47Q2-33 42-47',null,'#fff',4);for(const[x,y]of[[-15,-68],[14,-74],[1,-53],[27,-56],[-28,-52]])el(c,x,y,4,4,'#ff9a8a',null);curve(c,'M-12-109Q4-88 18-109Z','#fff');
  if(st!=='end'&&st!=='wind')arm(13,P.A,skin);
  // Head: pigtails stream out behind her when she runs
  c.save();c.translate(5,-146);c.translate(0,34);c.rotate(P.head);c.translate(0,-34);for(const[x,k]of[[-40,P.pig[0]],[34,P.pig[1]]])at0(c,x,-13,k+wave(t,run?11:2.4,.1),1,c=>{curve(c,'M-9-10C-20 16-14 40 0 52C14 40 20 16 9-10Z',hair);el(c,0,-9,8,7,'#ffc933')});
  curve(c,'M-46 2C-58-58 56-58 44 2Q0 32-46 2Z',hair);el(c,-37,8,7,9,skin);el(c,2,4,40,37,skin);for(const x of[-15,31])el(c,x,18,8,5,'#f2807a88',null);
  if(st==='hurt'){for(const x of[-5,22])eye(c,x,4,8,11,{pupil:.62,look:-.1,up:-.3});curve(c,'M-13-13Q-5-20 3-17M16-17Q24-20 31-13',null,hair,4);curve(c,'M2 27Q9 20 17 27',null,INK,3)}
  else{const mad=st==='hit'||st==='end';if(mad)eyes(c,-5,5,27,8.5,'happy');else for(const x of[-5,22])eye(c,x,4,8,11.5,{pupil:.68,look:.3,lid:st==='idle'&&blinks(t)?.95:0,fur:skin});curve(c,'M-13-13Q-5-20 3-14M16-14Q24-20 31-13',null,hair,4);curve(c,'M-8 17Q9 46 26 17Z','#7a2b3c');rr(c,-2,17.5,9,6,1,'#fff',null);rr(c,12,17.5,9,6,1,'#fff',null)}
  for(const[x,y]of[[-19,13],[-14,10],[29,12],[33,10]])el(c,x,y,1.5,1.5,'#a8633f',null);curve(c,'M8 14q4 3 7-1',null,shade(skin,-.3),2.6);
  curve(c,'M-40 2C-44-45 46-45 42 2Q35-19 6-21Q-28-19-40 2Z',hair);c.restore();
  if(st!=='end'&&st!=='hurt')at0(c,...P.bon,.95,c=>bonnet(c));
  if(st==='end'){at0(c,38,-34,wave(t,3,.05),.48,c=>who(c,t));arm(13,P.A,skin)}
  c.restore();if(st==='hit')gust(c,P,-50,-118);if(st==='end')for(let i=0;i<2;i++)heart(c,-52-i*12,-176-i*20+wave(t+i,2.4,4),.8)}

// ---------- 9. The capybara ----------
function capybara(c,st,t){const f='#a8713f',dk='#7d5230',lt='#cf9c66',end=st==='end',wind=st==='wind',hit=st==='hit',go=wave(t,6),q=still.matches?0:Math.cos(t*6);
  // Everything about him is heavy, except the orange: when he lands it goes on for a moment, and comes down again on his head
  const P=glide(c,'capybara',st,t,{y:0,rot:0,sx:1,sy:1,hy:0,head:0,F:[0,0],B:[0,0],leg:0,...{idle:{y:wave(t,1.8,1.2),sy:1+wave(t,1.8,.008),head:wave(t,.9,.025)},walk:{y:-Math.abs(q)*3,rot:go*.018,F:[go*12,Math.max(0,q)*9],B:[-go*12,Math.max(0,-q)*9],head:-go*.04,hy:Math.abs(q)*2},wind:{y:-52+wave(t,8,3),rot:-.1,sx:.96,sy:1.05,leg:1,head:-.06},hit:{y:24,sx:1.14,sy:.84,hy:7,head:.05,leg:1},hurt:{y:1,rot:-.035,head:-.12+wave(t,12,.02),sy:.98},end:{y:26,sy:1+wave(t,1.5,.012),head:.1,hy:46+wave(t,1.5,1)}}[st]},hit?17:st==='hurt'?13:8.5,1),fly=hit&&P.age<.5?Math.sin(P.age/.5*Math.PI)*34:0,step=0,b=P.y;
  c.save();c.translate(0,P.y);c.rotate(P.rot);c.scale(P.sx,P.sy);
  if(!end&&!hit)for(const[x,[s,up]]of[[-56,P.F],[42,P.B]]){const dn=wind?-5-Math.max(0,-20-b)*.1:-b-up;rr(c,x-12+s*.8,-42,25,Math.max(24,39+dn),8,dk);el(c,x+4+s,-3+dn,17,6.5,'#5d3d2c')}
  const bd='M-98-62C-104-124-58-148 0-144C48-142 84-128 88-84C92-40 62-22 0-22C-62-20-94-28-98-62Z';curve(c,bd,f);c.save();c.clip(new Path2D(bd));el(c,6,-22,88,28,lt,null);for(const[x,y]of[[-66,-104],[-42,-122],[-72,-78],[-14,-116],[-40,-92],[-10,-88],[-58,-54]])curve(c,`M${x} ${y}q-7 6-7 14`,null,dk,3.4);c.restore();curve(c,bd,null);
  if(!end&&!hit)for(const[x,[s,up]]of[[-72,P.B],[58,P.F]]){const dn=wind?-5-Math.max(0,-20-b)*.1:-b-up;rr(c,x-13+s*.8,-48,27,Math.max(28,45+dn),8,f);el(c,x+4+s,-3+dn,18,7,'#5d3d2c')}else for(const x of[-66,46])el(c,x,-22,24,9,f);
  // A big, blunt, calm head
  c.save();c.translate(82,-132+P.hy);c.rotate(P.head);
  el(c,-2,-39,9,11,dk);curve(c,'M-46-4C-48-46-18-46 14-40C44-36 68-26 70-4C72 26 56 34 30 34C-8 38-44 34-46-4Z',f);curve(c,'M44-29C64-24 68-10 68 0C68 22 56 31 38 31C32 10 34-14 44-29Z',lt,null);el(c,-28,-36,11,13,dk);el(c,-27,-33,5.5,7,'#c98d74',null);
  el(c,54,-14,3.6,5,INK,null);el(c,65,-13,2.6,4.4,INK,null);curve(c,hit||st==='hurt'?'M58-4V8M36 14Q50 6 66 13':'M58-4V8Q46 18 32 12M58 8Q63 13 69 9',null,INK,3.4);for(const[x,y]of[[40,0],[45,6],[38,8]])el(c,x,y,1.6,1.6,dk,null);
  if(end)eyes(c,2,-12,28,8.5,'sleep');else{const L=st==='hurt'?.12:wind||hit?.3:blinks(t)?.95:.46;eye(c,6,-14,9,9.5,{lid:L,fur:f,look:.3,pupil:.66});eye(c,33,-18,7.5,8.5,{lid:L,fur:f,look:.3,pupil:.66});if(st==='hurt')curve(c,'M-4-30Q6-38 15-31',null,dk,4.5)}
  // The orange never falls off
  c.save();c.translate(-6,-58-fly-(wind?7*Math.min(1,P.age*4):0));c.rotate(fly*.012+wave(t,1.8,.03));el(c,0,0,17,15,'#f59a2e');el(c,-6,-5,5,3.5,'#ffd08a',null);curve(c,'M0-14V-19',null,INK,4);el(c,8,-19,9,4.5,'#6cb24a',INK,2.4,-.35);c.restore();c.restore();c.restore();
  if(hit&&flash(P.age,.45)>0){c.save();c.globalAlpha*=flash(P.age,.45);for(const k of[-1,1])curve(c,`M${k*132} -6q${k*13}-16 ${k*28}-2M${k*(k>0?158:128)}-30l${k*22}-15M${k*(k>0?172:116)}-56l${k*15}-20`,null,'#fffaf0',5.5);c.restore()}
  if(end)for(let i=0;i<3;i++){const k=still.matches?i/3:(t*.35+i/3)%1;c.save();c.globalAlpha=1-k;c.fillStyle=INK;c.font=`800 ${18+k*14}px Grandstander,sans-serif`;c.fillText('z',112+k*24,-136-k*50);c.restore()}}

// ---------- Cats who fight on all fours: Prince and Ivy ----------
// L: fur, dark (stripes), pale, and what makes this cat different
// F, B: near front and back paw. G, H: the far ones. Each is [how far along, how high]. pitch: + is head down
function prowlCat(c,L,st,t){const{fur:f,dark:dk,pale:lt}=L,go=wave(t,10),q=still.matches?0:Math.cos(t*10),s=wave(t,st==='wind'?9:2.4,7),lift=k=>Math.max(0,k)*10;
  const P=glide(c,'cat'+L.fur,st,t,{x:0,y:0,pitch:0,hx:0,hy:0,head:0,F:[34,0],B:[-44,0],G:[24,0],H:[-34,0],tail:s,tw:0,fat:0,...{idle:{y:wave(t,2.6,1),head:wave(t,1.1,.04)},walk:{y:-Math.abs(q)*3,pitch:go*.02,hx:3+go,hy:3+Math.abs(q)*2,F:[36+go*17,lift(q)],B:[-44-go*17,lift(-q)],G:[24-go*17,lift(-q)],H:[-32+go*17,lift(q)],tw:go*.05},
    // Chest on the floor, bottom up, and a wiggle before the jump
    wind:{x:-10+wave(t,13,2.6),y:13,pitch:.17,hx:3,hy:6,head:-.1,F:[48,0],B:[-40,0],G:[38,0],H:[-28,0],tw:.25+wave(t,9,.14)},hit:{x:20,y:-6,pitch:-.3,hx:6,hy:5,head:.12,F:[104,62+wave(t,12,2)],B:[-58,0],G:[58,30],H:[-46,0],tw:-.75},hurt:{x:-12,y:-2,pitch:-.17,hx:-5,head:-.22+wave(t,18,.03),F:[36,16],B:[-32,0],G:[24,5],H:[-20,0],tw:.45,fat:7}}[st]},st==='hit'?23:st==='hurt'?17:9.5);
  c.save();c.translate(P.x,0);const X0=-40,Y0=-58,a=Math.sin(P.pitch),b=Math.cos(P.pitch),on=(x,y)=>[X0+(x-X0)*b-(y-Y0)*a,Y0+P.y+(x-X0)*a+(y-Y0)*b],flat=k=>{c.save();c.translate(X0,Y0+P.y);c.rotate(P.pitch);c.translate(-X0,-Y0)};
  flat();c.translate(-48,-64);c.rotate(P.tw);const tail=`M0 0C-38 8 ${-46+P.tail*.4}-32 ${-30+P.tail}-58`;limb(c,tail,12+P.fat,f);if(L.stripes){c.save();c.setLineDash([5,13]);c.lineCap='butt';c.strokeStyle=dk;c.lineWidth=12+P.fat;c.stroke(new Path2D(tail));c.restore()}c.restore();
  // The paws stay where they are, whatever the body does. Knees bend back behind and forward in front
  const leg=(x,[fx,up],col,front)=>{const[hx,hy]=on(x,-52),X=fx-P.x,Y=-8-up,k=Math.max(0,40-Math.hypot(X-hx,Y-hy))*.55+up*.12,mx=(hx+X)/2+(front?k:-k),my=(hy+Y)/2;limb(c,`M${hx} ${hy}Q${mx} ${my} ${X} ${Y}`,12,col);const claws=front&&up>45;el(c,X+(claws?7:5),Y+2,claws?12:11,claws?10:6.5,lt);if(claws)for(const y of[-6,1,8])curve(c,`M${X+15} ${Y+y}q9-1 12 5`,null,INK,3);if(L.stripes&&col===f)curve(c,`M${hx*.45+X*.55-7} ${hy*.45+Y*.55}h13`,null,dk,4)};
  leg(-34,P.H,shade(f,-.2));leg(24,P.G,shade(f,-.2),1);
  const bd='M-56-62C-58-88-22-84 0-82C28-82 48-88 50-62C50-40 30-38 0-40C-32-36-54-38-56-62Z';flat();curve(c,bd,f);c.save();c.clip(new Path2D(bd));el(c,4,-38,46,10,lt,null);if(L.stripes)for(const x of[-42,-28,-14,0,14,28])curve(c,`M${x}-90Q${x-7}-70 ${x+1}-54`,null,dk,5);c.restore();curve(c,bd,null);c.restore();
  leg(-44,P.B,f);if(st!=='hit')leg(34,P.F,f,1);
  const[nx,ny]=on(54,-94);c.save();c.translate(nx+P.hx,ny+P.hy);c.rotate(P.head);
  for(const[a,b2,d]of[[-23,-15,-3],[23,19,5]]){const m=st==='hurt'?.55:1,b3=st==='hurt'?b2*1.7:b2;poly(c,[[a,-9],[b3,-46*m],[d,-20]],f);poly(c,[[a*.85,-16*m],[b3,-37*m],[d*1.6,-20*m]],L.inner,null)}if(st!=='hurt')L.ears?.(c);
  el(c,0,0,28,24,f);c.save();c.beginPath();c.ellipse(0,0,26.5,22.5,0,0,TAU);c.clip();L.face(c);el(c,8,14,15,10,L.muzzle,null);c.restore();
  if(st==='hurt')eyes(c,-6,-2,21,8,'hurt',{line:L.line});else if((st==='idle'||st==='walk')&&blinks(t))eyes(c,-6,-1,22,7,'sleep',{line:L.line});else{const mad=st!=='idle'&&st!=='walk';for(const x of[-6,16]){eye(c,x,-2,8,8.8,{iris:L.iris,pupil:mad?.24:L.pupil,pupilH:.8,look:.35,lid:mad?.14:.4,fur:f})}if(mad)curve(c,'M-15-15L0-9M26-15L12-9',null,dk,4.4)}
  poly(c,[[4,8],[11,8],[7.5,12]],L.nose,INK,2);if(st==='hit'||st==='hurt'){curve(c,'M0 14Q8 12 16 14Q14 25 8 25Q2 25 0 14Z','#7a2b3c',INK,2.4);poly(c,[[3,14.5],[7,14],[5,19]],'#fff',null);poly(c,[[10,14],[14,14.5],[12,19]],'#fff',null)}else curve(c,'M7.5 12Q6 18-1 16M7.5 12Q10 18 17 14',null,INK,2.4);
  for(const k of[-3,2,7])curve(c,`M20 ${9+k*.4}L43 ${8+k*1.6}M-10 ${9+k*.4}L-34 ${8+k*1.6}`,null,L.whisk,1.6);
  L.wears(c);c.restore();
  if(st==='hit')leg(34,P.F,f,1);c.restore();
  const k=st==='hit'?flash(P.age,.38):0;if(k>0){c.save();c.globalAlpha*=k;for(const x of[122,136,150])curve(c,`M${x}-124Q${x+24}-84 ${x-2}-44`,null,'#fffaf0',5.5);c.restore()}}
const IVY={fur:'#a08a6c',dark:'#4a3b30',pale:'#c9b594',stripes:1,inner:'#d3a08e',muzzle:'#efe2cb',iris:'#e6cf4e',pupil:.42,nose:'#c9694f',whisk:'#fff',face:c=>curve(c,'M-6-26L-4-13M4-26V-13M14-26L12-14M-30 2L-19 3M-30 10L-20 9',null,'#4a3b30',4),
  wears:c=>{curve(c,'M-19 18Q0 31 18 18',null,INK,11);curve(c,'M-19 18Q0 31 18 18',null,'#2f7d4c',5.5);at0(c,2,27,.1,.72,c=>{curve(c,'M0-4C-15-2-12 12 0 20C12 12 15-2 0-4Z','#6fcf7f');curve(c,'M0 0V15',null,'#2f7d4c',2)});}};
function ivyFight(c,st,t){if(st==='end'){c.save();c.translate(-34,0);c.scale(.76,.76);CAST.ivy.draw(c,t);c.restore();c.save();c.translate(52,0);c.scale(.66,.66);sitCat(c,polkadot(),t);c.restore();heart(c,12,-160+wave(t,2.4,4),1.1)}else prowlCat(c,IVY,st,t)}
// Prince has a scar, a notched ear and a crown
const PRINCE={fur:'#322a40',line:'#ffd83d',dark:'#574a6e',pale:'#3f3650',inner:'#6a4a68',muzzle:'#3f3650',iris:'#ffd83d',pupil:.26,nose:'#7d5c80',whisk:'#cfc3d6',face:c=>curve(c,'M-24-4Q-20-18-7-22',null,'#574a6e',4),ears:c=>poly(c,[[-21,-31],[-12,-28],[-19,-22]],'#8f7fb5',null),
  wears:c=>{curve(c,'M-19 18Q0 31 18 18',null,INK,11);curve(c,'M-19 18Q0 31 18 18',null,'#7a2b8c',5.5);at0(c,2,-21,.06,.95,HATS.crown)}};
// Beaten, he is loved after all: Poppy has got him
function princeFight(c,st,t){if(st==='end')poppyRun(c,'end',t,(c,t)=>{CAST.prince.draw(c,t);at0(c,0,-190,0,1.7,c=>bonnet(c,true))});else prowlCat(c,PRINCE,st,t)}

// ---------- The list the character page shows ----------
// p: the big picture. rows: [name, draw, scale, poses, how far left to move the attack so that it fits]. avoid: cannot be fought. foe: not a boss
const POSES=(o={})=>['idle','walk','wind','hit','hurt','end'].map(k=>[k,o[k]||{idle:'Idle',walk:'Walk',wind:'Wind-up',hit:'Attack',hurt:'Hurt',end:'Beaten'}[k]]);
const big=(f,k,x=0,y=0)=>(c,t)=>{c.save();c.translate(x,y);c.scale(k,k);f(c,'idle',t);c.restore()};
// A boss's name as the end of a link
const slug=n=>n.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
// Where a boss is on the character page. Those in the main cast too have boss- in front
const bossId=n=>(CAST[slug(n)]?'boss-':'')+slug(n);
const BOSSES=[
{n:'Bessie',at:'1. The chicken coop',d:'A giant hen who cannot be beaten, only won over with seeds.',bg:'#f6b98d',p:(c,t)=>CAST.bessie.draw(c,t),rows:[['',bessieBoss,.62,POSES({walk:'Stomp',hit:'Peck',hurt:'Did not notice',end:'Won over'}),14]]},
{n:'Playdough, the “huge” mouse',at:'2. The crawl space',d:'Enormous in the shadows. Then he steps into the light. Named after a can of playdough he stole, and later the mayor.',bg:'#8d83a8',p:(c,t)=>{curve(c,'M20 4L84-242H150V-120L112 4Z','#ffe9a355',null);c.save();c.translate(-24,-6);c.scale(.94,1.04);bigShadow(c,t,false,'#51476b');c.restore();el(c,66,2,46,11,'#ffe9a3',null);c.save();c.translate(64,3);tinyMouse(c,'idle',t);c.restore()},
  rows:[['',(c,st,t)=>{if(st==='mayor'){c.save();c.scale(.72,.72);mayor(c,'idle',t);c.restore();return}if(st!=='shadow')return tinyMouse(c,st,t);c.save();c.scale(.56,.56);bigShadow(c,t);c.restore()},1.25,[['shadow','In the shadows'],...POSES({idle:'In the light'}),['mayor','As mayor']]]]},
{n:'Carpenter',at:'3. Grandpa’s Shop',d:'“I got Grampa’s thumb twice with this, so watch out!”',bg:'#e8c08a',p:(c,t)=>{c.save();c.translate(-14,0);c.scale(1.5,1.5);carpenter(c,'idle',t);c.restore();shavings(c,[[-86,4,0],[74,8,1],[92,0,2.4],[-66,12,3]])},rows:[['',carpenter,.88,POSES(),36]]},
{n:'Royal',at:'4. Royal’s Rabbit House',d:'“Come at me, bro. This will be a good workout.” Dot is the first one who ever beat him, so he joins you, and starts the gym.',bg:'#cdbcf0',p:(c,t)=>{c.save();c.translate(-6,0);c.scale(1.36,1.36);royalFight(c,'idle',t);c.restore()},rows:[['',royalFight,.84,[...POSES(),['join','Joins you']],22]]},
{n:'The possum gang',at:'5. Ted’s Place',d:'Two women from the hills, dressed up with whatever the junkyard had. They play dead when beaten.',bg:'#b9c98a',p:possumGang,rows:[['The leader',possumBoss('leader'),.86,POSES({end:'Plays dead'}),34],['The muscle',possumBoss('muscle',1.12),.8,POSES({end:'Plays dead'}),14]]},
{n:'The stuck squirrel',at:'6. The bird feeders',d:'Ate so many seeds that he is wedged in the feeder. Still will not share.',bg:'#a9d6ea',p:big(feeder,.96),rows:[['',feeder,.62,POSES({walk:'Wiggle',wind:'Cheeks full',hit:'Seed spray'})]]},
{n:'Luna',at:'7. The She Shed',d:'An owl. Silent, patient and wide awake. Cannot be captured. Later she carries the city’s mail.',bg:'#9fb0cf',p:big(owl,1.16),rows:[['',owl,.6,POSES({walk:'Fly',hit:'Swoop'}),20]]},
{n:'The mouse chef',at:'8. Grandma’s Pantry',d:'Runs the pantry from the top of her cookie jar, and calls in more mice.',bg:'#cdbcf0',p:big(mouseChef,.93),rows:[['',mouseChef,.65,POSES({idle:'On her cookie jar',walk:'Hop down',hit:'Calls more mice'})]]},
{n:'The capybara',at:'9. Grandpa’s basement',d:'The largest rodent of all, and the calmest. Maybe it attacks by sitting down.',bg:'#c9b2a0',p:big(capybara,.98,-16),rows:[['',capybara,.56,POSES({wind:'Hop',hit:'Sits on you',hurt:'Barely hurt',end:'Worn out'}),6]]},
{n:'Epicurus',at:'10. The park',d:'A raccoon who lives in the dumpster. Snacks, friends, a video game: what else is there?',bg:'#b7c7e8',p:(c,t)=>{dumpster(c);c.save();c.translate(-4,6);c.scale(1.2,1.2);raccoon(c,'idle',t);c.restore()},rows:[['',raccoon,.86,POSES({idle:'Playing',hit:'Swings the controller',end:'Game over'}),36]]},
{n:'The goose',at:'11. The duck pond',d:'The meanest goose in the park, and proud of it.',bg:'#a5d3b4',p:big(goose,1.12,-4),rows:[['',goose,.57,POSES({hit:'Honk and bite'}),48]]},
{n:'Prince',at:'12. Poppy’s House',d:'Prince, the Feared. He is raising a kingdom of creepy-crawlies, and thinks it’s better to be feared than loved.',bg:'#8f7fb5',p:(c,t)=>{CAST.prince.draw(c,t)},rows:[['',princeFight,.76,POSES({walk:'Prowl',end:'Caught by Poppy'}),42]]},
{n:'Venus flytrap',foe:1,at:'12. Poppy’s House',d:'A hungry plant in a cracked pot. Somebody has put a bonnet on it.',bg:'#f3c6a5',p:big(flytrap,.9,-4),rows:[['',flytrap,.56,POSES({walk:'Pot hop',wind:'Opens wide',hit:'Chomp',end:'Wilted'}),42]]},
{n:'Poppy',avoid:1,at:'12. Poppy’s House',d:'Like Bessie, there is no beating her. Just stay out of her way.',bg:'#f7b7bd',p:(c,t)=>CAST.poppy.draw(c,t),rows:[['',poppyRun,.78,POSES({walk:'Chase',wind:'Spots you',hit:'Grab',hurt:'You got away',end:'Caught you'})]]},
{n:'Ivy',at:'The last battle',d:'Says that nothing matters, but wants the mice to be lunch, not citizens. Afterwards, a friend.',bg:'#b9d8c2',p:(c,t)=>CAST.ivy.draw(c,t),rows:[['',ivyFight,.76,POSES({end:'Friends'}),42]]}];
