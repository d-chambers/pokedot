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
// aF, aB: front and back arm, 0 is down and 1.57 is straight ahead. held: angle of the thing in the hand
const STANCE={idle:{aF:.95,aB:-.35,held:-1.15,lean:0},walk:{aF:.95,aB:-.35,held:-1.05,lean:.06},wind:{aF:3.5,aB:.9,held:-2.5,lean:-.2},hit:{aF:1.5,aB:-1.1,held:.12,lean:.26},hurt:{aF:2.4,aB:-2.1,held:-.6,lean:-.3},end:{aF:.35,aB:-.5,held:0,lean:0},push:{aF:1.45,aB:1.25,held:0,lean:.2}};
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
  eyes(c,r*.12,-r*.16,r*.66,L.es||7.5,look||st,{lid:.18,fur:L.head||fur,...L.eye});
  L.hat?.(c,r,t,st);if(end)dizzyStars(c,0,-r*(L.high||1.8),r*1.25,t);}
function upright(c,L,st,t=0){
  const run=st==='walk'||st==='push',P=STANCE[st],{fur,w=27,r=24,sn=9,skin='#eab3a8'}=L,belly=L.belly||shade(fur,.45),end=st==='end',step=run?wave(t,11,13):st==='hit'?11:0,bob=run?-Math.abs(wave(t,11,4)):wave(t,3,1),sit=end?15:0;
  const dark=shade(fur,-.2),swing=st==='push'?0:st==='walk'?wave(t,11,.25):wave(t,2.6,.05),sh=-68,limbW=L.limb||9;
  c.save();c.translate(st==='hit'?8:0,bob+sit);
  L.tail?.(c,t,sit);
  // Legs. Sitting down, they stick out in front
  const leg=(x,s,col)=>{if(end){limb(c,`M${x} -24L${x+22} -20`,limbW+2,col);el(c,x+29,-23,7,10,skin)}else{limb(c,`M${x} -26L${x+s} ${-6-bob}`,limbW+2,col);el(c,x+s+5,-5-bob,12,6,skin)}};
  leg(-10,-step,dark);
  c.translate(0,-22);c.rotate(P.lean);c.translate(0,22);
  const arm=(x,a,col,item)=>{const len=L.arm||31,X=x+Math.sin(a)*len,Y=sh+7+Math.cos(a)*len,mx=x+Math.sin(a-.45)*len*.55,my=sh+7+Math.cos(a-.45)*len*.55;limb(c,`M${x} ${sh+7}Q${mx} ${my} ${X} ${Y}`,limbW,col);if(item&&!end)at0(c,X,Y,P.held+(st==='idle'?wave(t,3,.05):0),1,item);el(c,X,Y,7,7,skin)};
  L.cape?.(c,st,t);
  arm(-w*.5,P.aB-swing,L.sleeve?shade(L.sleeve,-.15):dark,L.off);
  const body=`M${-w*.55} ${sh-6}C${-w*1.12} ${sh+12} ${-w*1.25} -22 ${-w*.72} -14Q0 -6 ${w*.72} -14C${w*1.25} -22 ${w*1.12} ${sh+12} ${w*.55} ${sh-6}Z`;
  curve(c,body,fur);c.save();c.clip(new Path2D(body));el(c,w*.28,-34,w*.72,29,belly,null);L.wear?.(c,w,sh);c.restore();curve(c,body,null);
  if(!L.skirt)leg(10,step,fur);L.skirt?.(c,t);L.over?.(c,w,sh);
  // Head
  const hx=5,hy=sh-r*.98+wave(t,3,.7)+(end?3:0);
  c.save();c.translate(hx,hy);if(st==='hurt')c.rotate(-.16);if(end)c.rotate(wave(t,2.4,.07));
  headOf(c,L,st,t);c.restore();
  arm(w*.42,P.aF+swing,L.sleeve||fur,L.item);
  c.restore();
  if(end&&L.dropped)L.dropped(c)}
const thinTail=(col,w=5)=>(c,t,sit)=>{const s=wave(t,2.4,6);limb(c,`M-17 -20C-46 ${-4-sit} -58 -34 ${-52-s*.4} ${-46+s}S-76 ${-62+s} -80 ${-50+s}`,w,col)};

// ---------- 1. Bessie, turned to face right ----------
function bessieBoss(c,st,t){const hen=(rot=0,sx=1,sy=1,y=0)=>{c.save();c.translate(0,y);c.rotate(rot);c.scale(-sx,sy);CAST.bessie.draw(c,t,true);c.restore()};
  if(st==='walk'){const a=t*6;hen(wave(t,6,.07),1,1,-Math.abs(wave(t,6,13)));for(const k of[-1,1])curve(c,`M${k*78} -4q${k*12}-9 ${k*20} 0M${k*88} -16q${k*9}-6 ${k*16} 0`,null,'#fffaf0',4)}
  else if(st==='wind')hen(-.16,1.05,.92+wave(t,9,.015));
  else if(st==='hit'){c.save();c.translate(18,0);hen(.42,.97,1.03);c.restore();star(c,122,-106,24,'#ff7043');star(c,122,-106,12,'#ffe07a',null);zoom(c,-52,-150)}
  else if(st==='hurt'){hen();for(const[x,y]of[[-62,-128],[74,-176]])at0(c,x,y,.2,1,c=>curve(c,'M-9-9Q-9-19 0-19Q10-19 9-10Q8-3 0 0V5M0 13V14',null,INK,5))}
  else{hen(wave(t,3,.03));if(st!=='end')return;for(const[x,y]of[[62,-2],[74,-7],[86,-1],[98,-5],[80,2],[70,4],[92,5]])el(c,x,y,5,3.2,'#f1d264',INK,1.8,.4);for(let i=0;i<3;i++)heart(c,62+i*21,-168-i*13+wave(t+i,2.4,4),.75+i*.13)}}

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
function carpenter(c,st,t){if(st==='hit')zoom(c,-34,-96);upright(c,CARPENTER,st,t);if(st==='hit')shavings(c,[[104,-94,.4],[116,-60,1.4]])}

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
muscle:possum({w:40,r:27,sn:17,limb:14,arm:36,off:hubcap,item:c=>{},high:2.2,dress:'#f7a35c',over:frock('#f7a35c','#c9502f',1),hat:(c,r,t,st)=>{el(c,-r*.1,-r*1.2,16,13,'#8a828c');curve(c,`M${-r*.4} ${-r*1.25}q9-9 17 0t-6 9`,null,'#6d6570',2.4);hairBow(c,-r*.06,-r*.86,1.05);lashes(c,r,st)}})};
// Beaten possums play dead, flat on their backs
function possumBoss(who,k=1){return(c,st,t)=>{c.save();c.scale(k,k);if(st==='end'){const L=POSSUMS[who],w=L.w;
    limb(c,'M-38-10C-66 2-84-10-98-4',6,'#f0b3b4');for(const x of[-22,16]){limb(c,`M${x}-24L${x-3} ${-24-w*.5-19}`,L.limb||9,'#a8a2a8');el(c,x-3,-24-w*.5-23,7,9,'#f0b3b4')}
    el(c,-4,-w*.72,42,w*.74,L.dress);el(c,-4,-w*.98,29,w*.38,'#ffffff44',null);
    curve(c,'M28-14C26-38 54-42 66-32L88-46Q98-45 94-35L78-8C64 2 32 4 28-14Z','#f7f2ec');possumEar(c,35,-3,.8);el(c,94,-42,5,4.6,'#ee8a9a');curve(c,'M55-28l9 9m0-9l-9 9',null,INK,3.4);curve(c,'M80-10Q94 0 88 11Q79 12 74-4Z','#ee6f86',INK,2.6);curve(c,`M34-18Q30-6 40-1`,null,'#d9415d',8);
    if(who==='leader'){curler(c,33,-24,-1.1);curler(c,30,-8,-1.5);at0(c,-66,2,-.3,.8,c=>tinHat(c,23))}if(who==='muscle'){hairBow(c,40,-29,.9);at0(c,-62,-13,0,.85,hubcap)}}
  else{if(st==='hit')zoom(c,-46,-92);upright(c,POSSUMS[who],st,t)}c.restore()}}
const possumGang=(c,t)=>{c.save();c.translate(8,0);c.scale(.88,.88);for(const[who,x,y,k]of[['muscle',-46,-8,1.24],['leader',44,6,1.24]]){c.save();c.translate(x,y);possumBoss(who,k)(c,'idle',t+x);c.restore()}c.restore()};

// ---------- 7. Luna the owl, facing us ----------
function owl(c,st,t){const f='#8a5f3f',pale='#ecd2a4',dk='#5d3d2c',fly=st==='walk',b=fly?-46+wave(t,7,7):st==='hit'?-30:st==='wind'?-34:0,end=st==='end';
  // One wing. up: 0 is folded, 1 is spread
  const wing=(k,up)=>{c.save();c.translate(k*40,-104);c.scale(k,1);c.rotate(-up);if(up>.25||up<-.3){curve(c,'M-6-10C30-34 74-34 116-16Q112 0 98-1Q102 15 84 13Q84 30 66 25Q62 41 45 34Q34 48 18 37Q0 40-6 24Z',dk);curve(c,'M0 0C30-16 62-18 92-9Q82 8 66 5Q58 20 42 14Q26 27 2 18Z',f,null)}else{curve(c,'M-8-8C20-6 34 34 18 88Q4 80-4 62Z',dk);curve(c,'M4 18q10 9 12 0M3 36q10 9 14 0M4 54q8 9 13 0',null,f,4)}c.restore()};
  c.save();if(st==='hit'){c.translate(14,0);c.rotate(.16)}if(st==='hurt')c.rotate(-.2);if(end)c.rotate(wave(t,2.4,.05));c.translate(0,b+(end?8:0));
  const spread=fly?wave(t,7,.62):st==='wind'?.72+wave(t,16,.03):st==='hit'?.42:st==='hurt'?-.5:end?-.62:0;wing(-1,spread);wing(1,spread);
  curve(c,'M-16-24L-24 2L0-7L24 2L16-24Z',dk);
  curve(c,'M-48-112C-60-62-46-12 0-12C46-12 60-62 48-112Z',f);el(c,0,-58,33,42,pale,null);for(let j=0;j<4;j++)for(let i=0;i<4-(j%2);i++)curve(c,`M${-23+i*13+(j%2)*6.5} ${-78+j*15}q4.5 8 9 0`,null,'#b98a5c',3.6);
  // Feet. In a swoop the talons come forward
  for(const k of[-1,1]){const X=k*18,s=st==='hit'?1.75:1,y=st==='hit'?-22:-8;c.save();c.translate(X,y);c.scale(s,s);for(const j of[-8,0,8]){curve(c,`M0-3Q${j*1.1} 0 ${j*1.2} 7`,null,INK,8);curve(c,`M0-3Q${j*1.1} 0 ${j*1.2} 7`,null,'#f0b93a',4);poly(c,[[j*1.2-2.4,7],[j*1.2+2.4,7],[j*1.2,13]],INK,null)}c.restore()}
  // Head
  c.save();c.translate(0,-132+wave(t,3,1));if(st==='idle')c.rotate(wave(t,.9,.2));if(st==='hit')c.translate(4,5);
  for(const k of[-1,1])poly(c,[[k*47,-14],[k*55,-54],[k*14,-34]],dk);
  curve(c,'M-51 2C-54-46 54-46 51 2C50 40-50 40-51 2Z',f);for(const k of[-1,1])el(c,k*21,1,24,26,pale,'#b98a5c',3);
  if(st==='hurt'||end)eyes(c,-21,0,42,14,st);else for(const k of[-1,1]){eye(c,k*21,0,16.5,17.5,{iris:'#ffb52e',pupil:st==='idle'?.56:.34,pupilH:st==='idle'?.58:.36,lid:st==='idle'?.2:0,fur:f})}
  curve(c,`M-47-25Q-20-26-3 ${st==='idle'?-9:-3}Q0 0 3 ${st==='idle'?-9:-3}Q20-26 47-25Q20-37 0-20Q-20-37-47-25Z`,dk);
  if(st==='hit'||st==='hurt'){curve(c,'M-9 10Q0 3 9 10L0 21Z','#f0b93a');curve(c,'M-8 21Q0 15 8 21L0 30Z','#c98a1b')}else curve(c,'M-8 9Q0 3 8 9Q7 21 0 27Q-7 21-8 9Z','#f0b93a');
  if(end)dizzyStars(c,0,-52,42,t);c.restore();c.restore();
  if(st==='hurt'||end)for(const[x,y,r]of[[-74,-34,.6],[82,-92,-.7],[-88,-122,.3]])at0(c,x,end?-6:y+wave(t+x,2,5),r,1,c=>{curve(c,'M-15 0Q0-11 17 0Q0 9-15 0Z','#b98a5c');curve(c,'M-20 0H10',null,INK,2)})}

// ---------- 7. The squirrel stuck in the bird feeder, facing us ----------
function feeder(c,st,t){const f='#cf6237',cream='#ffe6cc',wood='#b97a4a',sway=st==='walk'?wave(t,8,.13):st==='hurt'?-.17:wave(t,1.6,.025),puff=st==='wind'?1.32+wave(t,14,.03):st==='hit'?.86:st==='end'?.8:1+wave(t,7,.03);
  c.save();c.translate(0,-226);c.rotate(sway);c.translate(0,226);
  for(let y=-226;y<-194;y+=11)el(c,0,y+5,3.4,6,null,INK,3);
  // Tail out of the back, then the back wall and the seeds
  const s=wave(t,2.4,5);curve(c,`M44-52C104-34 124-92 100-124C90-146 ${116+s}-158 ${126+s}-140C152-96 128-10 52-18Z`,f);curve(c,`M66-38C112-42 122-88 112-120`,null,'#eb9468',7);
  rr(c,-57,-158,114,126,4,'#7d4d31');curve(c,'M-55-34V-66Q-30-82 0-72Q30-84 55-64V-34Z','#f1d264',INK,2);
  // Feet dangle under the tray
  for(const k of[-1,1]){limb(c,`M${k*20}-28Q${k*23}-14 ${k*25+wave(t+k,5,st==='walk'?8:2)}-7`,10,f);el(c,k*27+wave(t+k,5,st==='walk'?8:2),-4,11,6.5,cream)}
  el(c,0,-62,60,43,f);el(c,0,-57,43,35,cream,null);curve(c,'M-3-37q3 4 6 0',null,'#c99a78',3);
  rr(c,-76,-36,152,13,4,wood);curve(c,'M-66-30H40',null,'#dca270',3);
  for(const k of[-1,1])rr(c,k*62-6,-160,12,126,3,wood);
  // Arms push on the posts
  for(const k of[-1,1]){const up=st==='hurt'||st==='hit'?-28:0;limb(c,`M${k*41}-86Q${k*78}${-68+up} ${k*70}${-98+up}`,11,f);el(c,k*68,-100+up,8.5,7.5,cream)}
  // Head
  const hy=-112+(st==='hit'?3:0);c.save();c.translate(0,hy);for(const k of[-1,1])poly(c,[[k*31,-13],[k*37,-44],[k*11,-26]],f);el(c,0,0,38,31,f);el(c,0,10,24,18,cream,null);
  for(const k of[-1,1])el(c,k*27*Math.max(.92,puff*.93),13,18*puff,16*puff,'#e58a5a');
  if(['hurt','end'].includes(st))eyes(c,-14,-8,28,9,st);else for(const k of[-1,1]){eye(c,k*14,-8,9.5,11,{pupil:st==='idle'?.68:.42,pupilH:st==='idle'?.74:.45,lid:0});if(st!=='idle')curve(c,`M${k*25}-24L${k*5}-18`,null,INK,4.2)}
  poly(c,[[-5,3],[5,3],[0,8]],INK,null);if(st==='hit')el(c,2,18,9,9,'#7a2b3c');else if(st==='hurt')el(c,0,17,7,5,'#7a2b3c');else{curve(c,'M-6 12Q0 16 6 12',null,INK,2.6);rr(c,-4.5,13,9,9,2,'#fffdf2',INK,2);curve(c,'M0 14V21',null,INK,1.6)}
  if(st==='end')dizzyStars(c,0,-24,40,t);c.restore();
  // Roof over the top of it all
  poly(c,[[-92,-146],[0,-202],[92,-146]],'#d9415d');curve(c,'M-60-152L0-189L60-152',null,'#ef8093',4);curve(c,'M-92-146H92',null,INK,9);curve(c,'M-90-146H90',null,'#a92c46',4);
  c.restore();
  if(st==='hit')for(let i=0;i<8;i++){const k=still.matches?i/8:(t*1.5+i/8)%1;el(c,16+k*112,-94+Math.sin(i*2.4)*26*k+k*k*34,6.5,4.2,i%2?'#f1d264':'#5b4a4f',INK,2,i)}}

// ---------- 8. The meanest goose in the park ----------
function goose(c,st,t){const brown='#8f7a66',pale='#d9c9b2',blk='#2f2a35',end=st==='end',step=st==='walk'?wave(t,10,15):st==='hit'?10:0,low=end?26:0,b=st==='walk'?-Math.abs(wave(t,10,4)):wave(t,2.6,1),up=st==='wind'||st==='hit'||st==='hurt';
  const H={idle:[62,-166,0],walk:[70+wave(t,10,5),-160,.05],wind:[26,-162,-.12],hit:[128,-96,.1],hurt:[26,-150,-.5],end:[74,-94+wave(t,2.4,3),.3]}[st];
  const wing=(col,k)=>{c.save();c.translate(-6,-86);c.rotate(k+(up?wave(t,13,.08):0));curve(c,'M20 8C10-40-20-82-66-96Q-92-88-82-72Q-102-62-86-48Q-100-36-79-24Q-86-8-60-2Q-24 22 20 8Z',col);curve(c,'M4 0C-8-30-26-52-50-66M-8 4C-22-14-36-26-56-34',null,shade(col,.25),4);c.restore()};
  c.save();c.translate(0,b+low);if(up)wing('#6d5b4b',.5);
  if(!end)for(const[x,s]of[[-16,-step],[12,step]]){limb(c,`M${x}-40L${x+s}-7`,6,'#4b4350');curve(c,`M${x+s-5} ${-b}L${x+s+3} -11L${x+s+25} ${-b}Z`,'#4b4350')}
  curve(c,'M-62-74L-104-92L-92-64Z',blk);curve(c,'M-88-78C-70-108 0-116 36-94C64-78 56-36 14-32C-38-26-74-42-88-78Z',brown);curve(c,'M34-93C62-76 54-38 14-34C22-58 24-78 34-93Z',pale,null);curve(c,'M-72-56Q-40-30 4-34Q-24-46-72-56Z','#fffaf0',null);curve(c,'M-88-78C-70-108 0-116 36-94C64-78 56-36 14-32C-38-26-74-42-88-78Z',null);
  const[hx,hy,ha]=H,neck=st==='hit'?`M34-78Q70-104 ${hx-8} ${hy+2}`:st==='wind'?`M34-74C78-88 74-124 44-126C20-128 14-142 ${hx-4} ${hy+4}`:`M34-74C62-92 ${hx-30} ${hy+44} ${hx-6} ${hy+4}`;limb(c,neck,20,blk);
  if(up)wing(brown,.12);else{curve(c,'M14-92C-16-104-62-94-96-70C-66-46-10-44 18-62Q28-78 14-92Z','#7a6654');curve(c,'M-4-84Q-36-88-64-74M2-70Q-30-70-54-62',null,'#a8937c',4.5)}
  // Head and bill
  c.save();c.translate(hx,hy);c.rotate(ha);const open=up;if(open){curve(c,'M12 2L44 13Q30 21 10 14Z','#4b4350');curve(c,'M12 1L36 8L12 11Z','#ee6f86',INK,2);curve(c,'M12-9Q32-12 48-6Q34 1 12 3Z','#4b4350');for(let i=0;i<4;i++)poly(c,[[17+i*6,1.5],[22+i*6,.5],[19.5+i*6,6]],'#fff',INK,1.2)}else{curve(c,'M12-8Q32-9 43 1Q30 9 12 8Z','#4b4350');curve(c,'M15 2L38 2',null,INK,2.4)}
  el(c,0,-2,21,18,blk);c.save();c.beginPath();c.ellipse(0,-2,19.5,16.5,0,0,TAU);c.clip();el(c,-3,13,11,14,'#fffaf0',null);c.restore();
  if(st==='hurt'||end)curve(c,st==='hurt'?'M1-12l9 5l-9 5':'M1-12l9 9m0-9l-9 9',null,'#fffaf0',3.4);else{eye(c,6,-7,7.5,8,{pupil:.45,pupilH:.5,look:.4,lid:0});curve(c,'M-5-20L15-11',null,'#fffaf0',7);curve(c,'M-5-20L15-11',null,INK,4)}
  if(end)dizzyStars(c,0,-32,28,t);c.restore();c.restore();
  if(st==='hit')for(const[a,b,d,e]of[[186,-118,24,-10],[190,-97,28,0],[186,-76,24,10]])curve(c,`M${a} ${b}l${d} ${e}`,null,'#fffaf0',6)}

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
function mouseChef(c,st,t){const on=st==='idle'||st==='wind'||st==='hit';if(on)jar(c);c.save();c.translate(0,on?-88:0);if(on)c.scale(.92,.92);upright(c,CHEF,st==='hit'?'hit':st,t);c.restore();
  if(st==='hit')for(const[i,x]of[[0,-96],[1,78],[2,124]]){c.save();c.translate(x,-Math.abs(wave(t*1.1+i,9,9)));c.scale(.62,.62);drawRodent(c,'mouse',{t:t+i,walk:true});c.restore()}}

// ---------- 10. Epicurus, the raccoon in the park, who likes video games ----------
const gamepad=c=>{curve(c,'M-4 0C-22 4-30-6-46 2',null,'#4a4450',3);curve(c,'M2-9C10-15 34-15 42-9C52-6 54 14 45 15C38 15 36 7 30 7H14C8 7 6 15-1 15C-10 14-8-6 2-9Z','#6f5bd0');curve(c,'M8-6v10M3-1h10',null,'#fff8ea',3.4);el(c,33,-4,3,3,'#ff7043',null);el(c,40,1,3,3,'#ffd83d',null)};
const RACCOON={fur:'#8b8794',belly:'#d9d5dc',head:'#a9a5b0',muzzle:'#fffaf4',skin:'#4a4450',nose:INK,w:36,r:28,sn:13,limb:12,arm:33,es:8.5,high:2.3,eye:{browC:'#fffaf4',line:'#fffaf4'},
  ear:(c,x,y,k)=>{el(c,x*1.1,y,14*k,16*k,'#6f6b78');el(c,x*1.1+1,y+2,8*k,10*k,'#d9d5dc',null)},face:(c,r)=>{el(c,r*.45,-r*.12,r*1.05,r*.42,'#3a3442',null);el(c,r*.3,-r*.7,r*.8,r*.16,'#fffaf4',null)},
  tail:(c,t,sit)=>{const s=wave(t,2.4,6),d=`M-24 -24C-52 ${-8-sit} -72 -30 ${-70-s*.4} ${-60+s}`;limb(c,d,20,'#8b8794');c.save();c.setLineDash([9,13]);c.lineCap='butt';c.strokeStyle='#3a3442';c.lineWidth=20;c.stroke(new Path2D(d));c.restore()},
  // A headset
  hat:(c,r)=>{curve(c,`M${-r*.5} ${-r*.1}C${-r*.9} ${-r*1.75} ${r*.75} ${-r*1.7} ${r*.55} ${-r*.75}`,null,INK,10);curve(c,`M${-r*.5} ${-r*.1}C${-r*.9} ${-r*1.75} ${r*.75} ${-r*1.7} ${r*.55} ${-r*.75}`,null,'#ff7043',5);curve(c,`M${-r*.45} ${r*.2}Q${-r*.1} ${r*1.15} ${r*.55} ${r*1.05}`,null,INK,3.4);el(c,-r*.5,r*.05,9,12,'#ff7043')},
  item:gamepad,dropped:c=>at0(c,58,-14,.2,.9,gamepad)};
function raccoon(c,st,t){if(st==='hit')zoom(c,-52,-96);upright(c,RACCOON,st,t)}
const dumpster=c=>{rr(c,-104,-104,208,96,8,'#4f8f6d');for(const x of[-66,-22,22,66])curve(c,`M${x}-90V-24`,null,'#3c7256',7);curve(c,'M-108-108L-92-186H92L108-108Z','#5fa680');rr(c,-112,-116,224,16,6,'#3c7256');for(const x of[-78,78])el(c,x,-6,11,11,'#4a4450')};

// ---------- The Venus flytraps at Poppy's House. Plain foes, not bosses ----------
// Poppy has been here first: it is wearing a bonnet
function flytrap(c,st,t){const g='#6fae45',dk='#4b8434',lt='#a5d468',red='#c93550',end=st==='end',hop=st==='walk'?Math.abs(wave(t,6,20)):0,s=wave(t,2,5);
  // Where the jaw hinges, how far the head turns, and how far the mouth opens
  const[hx,hy,ha,op]={idle:[-34+s,-150,-.08,.2+wave(t,2,.05)],walk:[-30+s,-146,-.05,.14],wind:[-62,-160,-.34,.62+wave(t,14,.03)],hit:[24,-104,.12,.42+wave(t,13,.2)],hurt:[-58,-134,-.42,.3],end:[28,-94,.34,.1]}[st];
  c.save();c.translate(0,-hop);if(st==='walk')c.rotate(wave(t,6,.07));
  // Two small traps on stalks behind
  for(const[x,y,k]of[[-78,end?-54:-104,-1],[74,end?-48:-88,1]]){const X=x+wave(t+x,2.3,4);limb(c,`M${k*8}-48Q${k*34}-74 ${X} ${y}`,6,dk);at0(c,X,y,k*(end?1.9:.35),1,c=>{for(const q of[-1,1])for(let i=-1;i<2;i++)curve(c,`M${q*9+i*3}-${22-i*i*3}l${q*5+i*4}-9`,null,INK,3);curve(c,'M0 3C-26-2-24-26-9-27Q-7-12 0-6Q7-12 9-27C24-26 26-2 0 3Z',g);curve(c,'M-9-26Q-7-12 0-6Q7-12 9-26Q0-19-9-26Z',red,INK,2.4)})}
  const stem=end?`M0-48C-24-104 8-124 ${hx} ${hy}`:st==='hit'?`M0-48C-58-78-44-124 ${hx} ${hy}`:`M0-48C34-84-34-104 ${hx} ${hy}`;limb(c,stem,19,g);curve(c,stem,null,lt,4);
  // Leaves, held like arms
  for(const k of[-1,1])at0(c,k*8,-52,k*({wind:-.75,hit:-.2,hurt:-.55,end:.42}[st]??-.12+wave(t+k,2.2,.06)),1,c=>{c.scale(k,1);curve(c,'M0 0C16-34 58-40 88-14C62 8 24 14 0 0Z',g);curve(c,'M8-3Q42-22 74-14',null,dk,3.4)});
  // The head: mouth, two jaws with teeth that lock together, eyes on top
  c.save();c.translate(hx,hy);c.rotate(ha);const tip=a=>[Math.cos(a)*104,Math.sin(a)*104],U=tip(-op),D=tip(op);
  curve(c,`M4 0L${U}Q${108*Math.cos(op)+4} 0 ${D}Z`,'#7a1f38');if(st==='wind'||st==='hit'||end)curve(c,`M18 4Q62-6 ${end?112:88} ${end?26:8}Q60 26 18 4Z`,'#f08a9c',INK,2.4);
  const jaw=k=>{c.save();c.rotate(k*op);c.scale(1,-k);for(let i=0;i<6;i++){const x=30+i*15+(k>0?7:0);poly(c,[[x-5,-3],[x+5,-3],[x+1,17]],'#fff8dc',INK,2.4)}curve(c,'M-8 2C-12-46 34-62 76-50C106-42 118-20 114-2Q56 7-8 2Z',g);curve(c,'M6-3Q58 2 108-5Q106-14 100-20Q52-10 6-3Z',red,null);c.restore()};
  jaw(1);jaw(-1);c.save();c.rotate(-op);curve(c,'M4-26Q22-46 50-47',null,lt,5);for(const[x,y]of[[18,-22],[30,-33],[92,-28]])el(c,x,y,3,2.4,dk,null);
  for(const x of[50,76])el(c,x,-52,14.5,15.5,g);eyes(c,50,-53,26,10,st,{fur:g,lid:.24});at0(c,14,-52,-.5,1.05,c=>bonnet(c));c.restore();if(end)dizzyStars(c,40,-74,34,t);c.restore();
  // A cracked pot
  curve(c,'M-46-46L-36 0H36L46-46Z','#d0764a');curve(c,'M-34-34L-28-8',null,'#eba27a',6);curve(c,'M20-44L12-28L22-20L15-6',null,INK,2.8);rr(c,-54,-60,108,17,5,'#d98458');c.restore();
  if(st==='walk')for(const k of[-1,1])curve(c,`M${k*60}-3q${k*10}-10 ${k*20} 0`,null,'#fffaf0',4.5);if(st==='hit')zoom(c,-52,-128)}

// ---------- Poppy, chasing. Never fought, only avoided ----------
// who = the cat she has caught
function poppyRun(c,st,t,who=MOODS.doll[1]){const run=st==='walk',s=run?wave(t,11,1):0,skin='#e3a77e',red='#e23f3f',hair='#5a3328',lean={idle:0,walk:.12,wind:-.14,hit:.32,hurt:-.08,end:0}[st],b=run?-Math.abs(wave(t,11,7)):wave(t,2.4,1);
  c.save();c.translate(0,b);
  const leg=(x,k,col)=>{const X=x+k*24,Y=-7-b-Math.max(0,-k)*15;limb(c,`M${x}-46Q${x+k*9+4}-28 ${X} ${Y-7}`,11,col);limb(c,`M${X-k} ${Y-12}L${X} ${Y-5}`,11,'#fff');curve(c,`M${X-9} ${Y+7}Q${X-11} ${Y-8} ${X+4} ${Y-6}Q${X+19} ${Y-5} ${X+18} ${Y+7}Z`,'#2f2438')};
  const stride=st==='hit'?.9:s;leg(-9,-stride,shade(skin,-.14));leg(10,stride,skin);
  c.translate(0,-46);c.rotate(lean);c.translate(0,46);
  const A={idle:[.9,-.5],walk:[1.35+s*.3,1.1-s*.3],wind:[2.6,2.3],hit:[1.55,1.35],hurt:[.35,-.25],end:[1.15,1]}[st],arm=(x,a,col)=>{const X=x+Math.sin(a)*42,Y=-99+Math.cos(a)*42;limb(c,`M${x}-99Q${x+Math.sin(a-.35)*22} ${-99+Math.cos(a-.35)*22} ${X} ${Y}`,10,col);el(c,X,Y,8,8,col);return[X,Y]};
  arm(-13,A[1],shade(skin,-.1));
  curve(c,'M-18-108H19L45-40Q2-26-44-40Z',red);curve(c,'M-41-47Q2-33 42-47',null,'#fff',4);for(const[x,y]of[[-15,-68],[14,-74],[1,-53],[27,-56],[-28,-52]])el(c,x,y,4,4,'#ff9a8a',null);curve(c,'M-12-109Q4-88 18-109Z','#fff');
  const p=st==='end'?null:arm(13,A[0],skin);
  // Head: pigtails stream out behind her when she runs
  c.save();c.translate(5,-146);const fly=run||st==='hit'?1.05:.28;for(const[x,k]of[[-40,fly],[34,run||st==='hit'?.75:-.28]])at0(c,x,-13,k+wave(t,run?11:2.4,.1),1,c=>{curve(c,'M-9-10C-20 16-14 40 0 52C14 40 20 16 9-10Z',hair);el(c,0,-9,8,7,'#ffc933')});
  curve(c,'M-46 2C-58-58 56-58 44 2Q0 32-46 2Z',hair);el(c,-37,8,7,9,skin);el(c,2,4,40,37,skin);for(const x of[-15,31])el(c,x,18,8,5,'#f2807a88',null);
  if(st==='hurt'){for(const x of[-5,22])eye(c,x,4,8,11,{pupil:.62,look:-.1,up:-.3});curve(c,'M-13-13Q-5-20 3-17M16-17Q24-20 31-13',null,hair,4);curve(c,'M2 27Q9 20 17 27',null,INK,3)}
  else{const mad=st==='hit'||st==='end';if(mad)eyes(c,-5,5,27,8.5,'happy');else for(const x of[-5,22])eye(c,x,4,8,11.5,{pupil:.68,look:.3});curve(c,'M-13-13Q-5-20 3-14M16-14Q24-20 31-13',null,hair,4);curve(c,'M-8 17Q9 46 26 17Z','#7a2b3c');rr(c,-2,17.5,9,6,1,'#fff',null);rr(c,12,17.5,9,6,1,'#fff',null)}
  for(const[x,y]of[[-19,13],[-14,10],[29,12],[33,10]])el(c,x,y,1.5,1.5,'#a8633f',null);curve(c,'M8 14q4 3 7-1',null,shade(skin,-.3),2.6);
  curve(c,'M-40 2C-44-45 46-45 42 2Q35-19 6-21Q-28-19-40 2Z',hair);c.restore();
  if(p&&st!=='hurt')at0(c,p[0]+(st==='wind'?4:14),p[1]-(st==='wind'?12:2),st==='wind'?-.2:.5,.95,c=>bonnet(c));
  if(st==='end'){at0(c,34,-46,wave(t,3,.05),.48,c=>who(c,t));arm(13,A[0],skin)}
  c.restore();if(st==='hit')zoom(c,-50,-118);if(st==='end')for(let i=0;i<2;i++)heart(c,-52-i*12,-176-i*20+wave(t+i,2.4,4),.8)}

// ---------- 9. The capybara ----------
function capybara(c,st,t){const f='#a8713f',dk='#7d5230',lt='#cf9c66',step=st==='walk'?wave(t,6,11):0,end=st==='end',wind=st==='wind',hit=st==='hit',b=st==='walk'?-Math.abs(wave(t,6,3)):wave(t,1.8,1.2);
  c.save();c.translate(0,wind?-52+wave(t,8,3):hit?24:end?26:b);if(wind)c.rotate(-.09);if(hit)c.scale(1.12,.86);if(st==='hurt')c.rotate(-.025);
  if(!end&&!hit)for(const[x,s]of[[-56,step],[42,-step]]){rr(c,x-12+s,-42,25,wind?34:42-b,8,dk);el(c,x+4+s,wind?-8:-3-b,17,6.5,'#5d3d2c')}
  const bd='M-98-62C-104-124-58-148 0-144C48-142 84-128 88-84C92-40 62-22 0-22C-62-20-94-28-98-62Z';curve(c,bd,f);c.save();c.clip(new Path2D(bd));el(c,6,-22,88,28,lt,null);for(const[x,y]of[[-66,-104],[-42,-122],[-72,-78],[-14,-116],[-40,-92],[-10,-88],[-58,-54]])curve(c,`M${x} ${y}q-7 6-7 14`,null,dk,3.4);c.restore();curve(c,bd,null);
  if(!end&&!hit)for(const[x,s]of[[-72,-step],[58,step]]){rr(c,x-13+s,-48,27,wind?40:48-b,8,f);el(c,x+4+s,wind?-8:-3-b,18,7,'#5d3d2c')}else for(const x of[-66,46])el(c,x,-22,24,9,f);
  // A big, blunt, calm head
  c.save();c.translate(82,end?-86:-132+wave(t,1.8,1));if(end)c.rotate(.1);if(st==='hurt')c.rotate(-.1);
  el(c,-2,-39,9,11,dk);curve(c,'M-46-4C-48-46-18-46 14-40C44-36 68-26 70-4C72 26 56 34 30 34C-8 38-44 34-46-4Z',f);curve(c,'M44-29C64-24 68-10 68 0C68 22 56 31 38 31C32 10 34-14 44-29Z',lt,null);el(c,-28,-36,11,13,dk);el(c,-27,-33,5.5,7,'#c98d74',null);
  el(c,54,-14,3.6,5,INK,null);el(c,65,-13,2.6,4.4,INK,null);curve(c,hit||st==='hurt'?'M58-4V8M36 14Q50 6 66 13':'M58-4V8Q46 18 32 12M58 8Q63 13 69 9',null,INK,3.4);for(const[x,y]of[[40,0],[45,6],[38,8]])el(c,x,y,1.6,1.6,dk,null);
  if(end)eyes(c,2,-12,28,8.5,'sleep');else{const L=st==='hurt'?.12:wind||hit?.3:.46;eye(c,6,-14,9,9.5,{lid:L,fur:f,look:.3,pupil:.66});eye(c,33,-18,7.5,8.5,{lid:L,fur:f,look:.3,pupil:.66});if(st==='hurt')curve(c,'M-4-30Q6-38 15-31',null,dk,4.5)}
  // The orange never falls off
  c.save();c.translate(-6,-58+(wind?-7:0));el(c,0,0,17,15,'#f59a2e');el(c,-6,-5,5,3.5,'#ffd08a',null);curve(c,'M0-14V-19',null,INK,4);el(c,8,-19,9,4.5,'#6cb24a',INK,2.4,-.35);c.restore();c.restore();c.restore();
  if(hit){for(const k of[-1,1])curve(c,`M${k*122} -6q${k*13}-16 ${k*28}-2M${k*116}-28l${k*22}-15M${k*98}-48l${k*13}-22`,null,'#fffaf0',5.5)}
  if(end)for(let i=0;i<3;i++){const k=still.matches?i/3:(t*.35+i/3)%1;c.save();c.globalAlpha=1-k;c.fillStyle=INK;c.font=`800 ${18+k*14}px Grandstander,sans-serif`;c.fillText('z',112+k*24,-136-k*50);c.restore()}}

// ---------- Cats who fight on all fours: Prince and Ivy ----------
// L: fur, dark (stripes), pale, and what makes this cat different
function prowlCat(c,L,st,t){const{fur:f,dark:dk,pale:lt}=L,step=st==='walk'?wave(t,10,15):0,low=st==='wind'?16:0,b=st==='walk'?-Math.abs(wave(t,10,3)):wave(t,2.6,1),s=wave(t,st==='wind'?9:2.4,7);
  c.save();if(st==='hit'){c.translate(12,-12);c.rotate(-.2)}if(st==='hurt'){c.translate(-6,-10);c.rotate(-.16)}c.translate(0,b+low);
  const tail=`M-48-64C-86-56 ${-94+s*.4}-96 ${-78+s}-122`;limb(c,tail,12,f);if(L.stripes){c.save();c.setLineDash([5,13]);c.lineCap='butt';c.strokeStyle=dk;c.lineWidth=12;c.stroke(new Path2D(tail));c.restore()}
  const leg=(x,k,col)=>{limb(c,`M${x}-46Q${x+k*.3-3}-26 ${x+k} ${-8-b-low}`,12,col);el(c,x+k+5,-6-b-low,11,6.5,lt);if(L.stripes&&col===f)curve(c,`M${x+k*.35-7}-32h13`,null,dk,4)};
  leg(-34,step,shade(f,-.2));leg(24,-step,shade(f,-.2));
  const bd='M-56-62C-58-88-22-84 0-82C28-82 48-88 50-62C50-40 30-38 0-40C-32-36-54-38-56-62Z';curve(c,bd,f);c.save();c.clip(new Path2D(bd));el(c,4,-38,46,10,lt,null);if(L.stripes)for(const x of[-42,-28,-14,0,14,28])curve(c,`M${x}-90Q${x-7}-70 ${x+1}-54`,null,dk,5);c.restore();curve(c,bd,null);
  leg(-44,-step,f);if(st!=='hit')leg(34,step,f);
  c.save();c.translate(54,-94+low*.3);if(st==='hurt')c.rotate(-.12);
  for(const[a,b2,d]of[[-23,-15,-3],[23,19,5]]){poly(c,[[a,-9],[b2,-46],[d,-20]],f);poly(c,[[a*.85,-16],[b2,-37],[d*1.6,-20]],L.inner,null)}L.ears?.(c);
  el(c,0,0,28,24,f);c.save();c.beginPath();c.ellipse(0,0,26.5,22.5,0,0,TAU);c.clip();L.face(c);el(c,8,14,15,10,L.muzzle,null);c.restore();
  if(st==='hurt')eyes(c,-6,-2,21,8,'hurt',{line:L.line});else{const mad=st!=='idle'&&st!=='walk';for(const x of[-6,16]){eye(c,x,-2,8,8.8,{iris:L.iris,pupil:mad?.24:L.pupil,pupilH:.8,look:.35,lid:mad?.14:.4,fur:f})}if(mad)curve(c,'M-15-15L0-9M26-15L12-9',null,dk,4.4)}
  poly(c,[[4,8],[11,8],[7.5,12]],L.nose,INK,2);if(st==='hit'||st==='hurt'){curve(c,'M0 14Q8 12 16 14Q14 25 8 25Q2 25 0 14Z','#7a2b3c',INK,2.4);poly(c,[[3,14.5],[7,14],[5,19]],'#fff',null);poly(c,[[10,14],[14,14.5],[12,19]],'#fff',null)}else curve(c,'M7.5 12Q6 18-1 16M7.5 12Q10 18 17 14',null,INK,2.4);
  for(const k of[-3,2,7])curve(c,`M20 ${9+k*.4}L43 ${8+k*1.6}M-10 ${9+k*.4}L-34 ${8+k*1.6}`,null,L.whisk,1.6);
  L.wears(c);c.restore();
  if(st==='hit'){limb(c,'M36-60Q62-46 88-62',13,f);if(L.stripes)curve(c,'M58-58l3 12M68-59l4 11',null,dk,4);el(c,95,-65,12,10,lt);for(const y of[-73,-66,-59])curve(c,`M103 ${y}q9-1 12 5`,null,INK,3)}
  c.restore();
  if(st==='hit')for(const x of[118,132,146])curve(c,`M${x}-124Q${x+24}-84 ${x-2}-44`,null,'#fffaf0',5.5)}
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
