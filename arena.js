// Draws the brawler, reads the controls and plays the sounds. The rules are in fight.js and levels.js, and the other levels' looks are in scenes.js.
// Which level it is comes from the address: coop.html?level=crawl
"use strict";
const $=i=>document.getElementById(i);
const cv=$('stage'),cx=cv.getContext('2d');let G=null,mode='title',ink=1,shakeT=0,pops=[],bits=[],msg='',msgT=0;

// ---------- The coop ----------
function wall(c,cam){
  c.fillStyle='#8a5638';c.fillRect(0,0,VIEW,FLOOR-8);
  // Planks, with daylight between some of them
  const a=cam*.92;for(let i=Math.floor(a/64);i<=(a+VIEW)/64;i++){const x=i*64-a;c.fillStyle=['#93603f','#875334','#8d5939'][Math.floor(hash(i)*3)];c.fillRect(x,0,64,FLOOR-8);c.fillStyle='#5f3a2a';c.fillRect(x,0,3,FLOOR-8);if(hash(i+9)>.62){c.fillStyle='#ffdf94';c.fillRect(x,18+hash(i+2)*70,3,80+hash(i+3)*110)}c.fillStyle='#6d4430';el(c,x+34,40+hash(i+5)*240,5,8,null,'#6d4430',2)}
  // Shafts of light fall through two high windows
  for(const wx of[330,1180,2050,2760,3500,4250,4820]){const x=wx-a;if(x<-260||x>VIEW+160)continue;rr(c,x-52,44,104,74,6,'#ffe9ae',INK,5);curve(c,`M${x} 44V118M${x-52} 81H${x+52}`,null,INK,4);beam(c,'#ffe9ae2e',x,118,50,160,80)}
  // Nesting boxes, sacks of seed and a perch
  for(const bx of[620,1480,2360,3060,3860,4480]){const x=bx-a;if(x<-260||x>VIEW+20)continue;for(let r=0;r<2;r++)for(let k=0;k<3;k++){const X=x+k*78,Y=166+r*72;rr(c,X,Y,78,72,4,'#b97a4a',INK,4);rr(c,X+9,Y+9,60,54,4,'#4a2c26',INK,3);curve(c,`M${X+9} ${Y+63}Q${X+20} ${Y+37} ${X+39} ${Y+43}Q${X+60} ${Y+37} ${X+69} ${Y+63}Z`,'#e9bf55',INK,3);if(hash(bx+r*7+k)>.5)el(c,X+39,Y+43,10,12,'#fff4dc')}}
  for(const sx of[60,1010,1330,1890,2700,3380,3720,4350]){const x=sx-a;if(x<-120||x>VIEW+20)continue;curve(c,`M${x} ${FLOOR}C${x-14} ${FLOOR-60} ${x+4} ${FLOOR-92} ${x+16} ${FLOOR-98}L${x+66} ${FLOOR-98}C${x+82} ${FLOOR-88} ${x+96} ${FLOOR-52} ${x+82} ${FLOOR}Z`,'#e0c48f');curve(c,`M${x+12} ${FLOOR-98}l-7-17l18 6l17-8l16 8l18-6l-6 17Z`,'#cfae74');c.fillStyle='#7d4a2d';c.font='800 17px Grandstander,sans-serif';c.textAlign='center';c.fillText('SEED',x+41,FLOOR-42)}
  // Floor boards run away from us and slide faster near the front
  c.fillStyle='#c99a5b';c.fillRect(0,FLOOR-8,VIEW,EDGE-FLOOR+8);c.fillStyle='#0000001f';c.fillRect(0,FLOOR-8,VIEW,12);
  c.strokeStyle='#a87941';c.lineWidth=2;for(let i=Math.floor(cam/90)-2;i<=(cam+VIEW)/90+2;i++){floorLine(c,i*90-cam)}
  for(let i=Math.floor(cam/70)-1;i<=(cam+VIEW)/70+1;i++){const z=hash(i+40)*(EDGE-375),x=scatter(cam,i*70+hash(i)*50,z),y=FLOOR+4+z;curve(c,`M${x} ${y}l16-6m-8 9l18 3m-9-13l5 11`,null,hash(i+3)>.5?'#f0cb6a':'#dcb04c',3)}}
const at=(x,z,y=0)=>[x-G.cam,FLOOR+z-y],near=z=>.92+z/130*.16;
function shadow(x,z,w,y=0){const[X,Y]=at(x,z);el(cx,X,Y,w*(1-Math.min(.5,y/200)),w*.26,'#2b1d3340',null)}
const alarm=(x,y)=>{cx.fillStyle='#ffc933';cx.strokeStyle=INK;cx.lineWidth=6;cx.font='800 40px Grandstander,sans-serif';cx.textAlign='center';cx.strokeText('!',x,y);cx.fillText('!',x,y)};
function drawFoe(f,t){const F=FOES[f.k],[x,y]=at(f.x,f.z,f.y),k=F.size*near(f.z)*(f.fit?1.12:1),sh=f.shake>0&&!still.matches?Math.sin(f.f*2.4)*3:0;cx.save();cx.translate(x+sh,y);
  // A tunneling mole rat is only a moving hill
  if(under(f)){mound(cx,sh,0,k,f.st==='wind'?Math.sin(f.f*1.9)*4:0);cx.restore();if(f.st==='wind')alarm(x,y-54);return}
  if(f.st==='caught'){const s=1-f.f/26;cx.translate(0,-f.f*1.5);cx.scale(Math.max(.05,s),Math.max(.05,s))}
  cx.scale(k*f.face,k);if(f.st==='wind'){const q=Math.min(1,f.f/F.windup);cx.scale(1+q*.14,1-q*.24);cx.translate(-q*7,0)}if(f.st==='lunge'){cx.scale(1.18,.92);cx.rotate(-.1)}if(f.st==='fall'&&f.y>0)cx.rotate(-.5);if(f.st==='dizzy')cx.rotate(wave(t,5,.09));
  if(F.roll&&!F.bug&&f.st==='lunge'&&!still.matches){cx.translate(0,-24);cx.rotate(f.f*.42);cx.translate(0,24)}
  if(FOE_ART[f.k]){if(f.st==='flee')cx.globalAlpha=Math.min(1,(46-f.f)/16);FOE_ART[f.k](cx,f,t+f.off,f.st==='come'&&Math.abs(f.vx)>.3||f.st==='lunge'||f.st==='flee')}
  else if(F.bug){if(f.st==='flee')cx.globalAlpha=Math.min(1,(46-f.f)/16);BUGS[f.k](cx,t+f.off,f.st==='come'&&Math.abs(f.vx)>.3||f.st==='lunge'||f.st==='flee',f.st==='wind',f.guard)}else drawRodent(cx,f.k,{t:t+f.off,hat:f.hat?'thimble':f.fit?'band':'',sleep:f.st==='nap',walk:f.st==='come'&&Math.abs(f.vx)>.3||f.st==='lunge'||f.st==='flee',dizzy:f.st==='dizzy'||f.st==='hurt'||f.st==='fall'||f.st==='caught'});cx.restore();
  // The cloud of a stinkbug
  if(f.cloud>0){f.cloud-=.5;cx.globalAlpha=Math.min(.75,f.cloud/24);const r=1.5-f.cloud/80;for(let i=0;i<8;i++)el(cx,x+Math.cos(i*.8)*72*r,y-26+Math.sin(i*.8)*30*r,30,22,i%2?'#c9d94a':'#a9c23c',null);cx.globalAlpha=1}
  if(f.st==='wind')alarm(x,y-F.h*k-16-(f.hat?22:0));
  if(f.st!=='dizzy'&&!out(f)&&f.hp<f.top){const w=46;rr(cx,x-w/2,y-F.h*k-14,w,9,4,'#fff8ea',INK,2.5);rr(cx,x-w/2+1.5,y-F.h*k-12.5,Math.max(1,(w-3)*f.hp/f.top),6,3,'#e0435e',null)}
  // How long it stays dizzy
  if(f.st==='dizzy'){const q=1-f.f/DIZZY;if(q>.3||f.f%16<10)drawIcon(cx,'basket',x,y-F.h*k-34,.72);cx.beginPath();cx.arc(x,y-F.h*k-36,20,-Math.PI/2,-Math.PI/2+TAU*q);cx.strokeStyle=q<.3?'#e0435e':'#ffc933';cx.lineWidth=4;cx.stroke()}}
// Somebody is asleep in this crate, and does not quite fit
function drawPeek(c,b,x,y,t){const k=b.item,s=FOES[k].size*.82,nap=wave(t+b.x,1.6,1.6);c.save();c.beginPath();c.rect(x-90,y-190,180,146);c.clip();c.translate(x-6,y-37+nap);c.rotate(-.1);c.scale(s,s);if(FOE_ART[k])FOE_ART[k](c,{k,st:'dizzy',f:60,x:b.x,z:b.z,y:0,vx:0,vy:0,face:1,hp:1,top:1,off:0,shake:0},t,false);else drawRodent(c,k,{t,sleep:true});c.restore();
  c.font='800 20px Grandstander,sans-serif';c.textAlign='center';c.fillStyle='#fff8ea';c.strokeStyle=INK;c.lineWidth=5;c.lineJoin='round';for(let i=0;i<2;i++){const u=still.matches?i*.5:(t*.5+i*.5)%1;c.globalAlpha=1-u;c.strokeText('z',x+34+u*16,y-74-u*34);c.fillText('z',x+34+u*16,y-74-u*34)}c.globalAlpha=1}
// A ball of fur, rolling
function drawBall(b,t){const[x,y]=at(b.x,b.z);if(b.st==='wave'){cx.save();cx.globalAlpha=1-b.f/28;cx.translate(x,y);cx.scale(b.face,1);curve(cx,'M-10-96Q34-52-6-4',null,INK,13);curve(cx,'M-10-96Q34-52-6-4',null,'#ffc933',7);cx.restore();return}const r=G.style==='strong'?27:21,c=cx;shadow(b.x,b.z,r);c.save();c.translate(x,y-r);c.rotate((still.matches?0:b.f*.34)*b.face);tufts(c,[[-r+4,-4,-9,-7],[r-4,2,9,7],[-3,-r+4,7,-9],[3,r-4,-7,9]],'#3a3145');el(c,0,0,r,r,'#3a3145',INK,4);for(let i=0;i<3;i++)curve(c,`M${-r*.6} ${(i-1)*r*.45}q${r*.6} ${i%2?-9:9} ${r*1.2} 0`,null,'#7d7090',2.5);c.restore()}
// ---------- Seeds for Bessie, and what Dot knows about Bessie ----------
function loveHeart(c,x,y,s,full){c.save();c.translate(x,y);c.scale(s,s);curve(c,'M0 14C-26-4-16-22 0-10C16-22 26-4 0 14Z',full?'#e0435e':'#fff8ea55',INK,4);if(full)el(c,-7,-8,3,3,'#ffb3c0',null);c.restore()}
const seeds=(c,x,y,s=1)=>{for(let i=0;i<22;i++)el(c,x+Math.cos(i*2.4)*Math.sqrt(i)*11*s,y+Math.sin(i*2.4)*Math.sqrt(i)*3.6*s,5*s,3.4*s,i%3?'#f1d264':'#d9a93c',INK,1.6)};
function seedSack(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);curve(c,'M-40 0C-54-30-40-66-26-74H26C40-66 54-30 40 0Z','#f0d8a4');curve(c,'M-28-74l-7-15l18 5l17-7l16 7l18-5l-6 15Z','#cfae74');c.fillStyle='#7d4a2d';c.font='800 18px Grandstander,sans-serif';c.textAlign='center';c.fillText('SEED',0,-28);c.restore()}
function drawSack(s,t){const[x,y]=at(s.x,s.z,s.y);shadow(s.x,s.z,46,s.y);if(s.st==='spilt'){seeds(cx,x,y-3);return}seedSack(cx,x,y);if(!s.y&&!G.over&&G.love<LOVE){const b=y-122+wave(t,4,5);poly(cx,[[x-13,b],[x+13,b],[x,b+17]],'#ffc933',INK,3.5)}}
function thoughtArt(c,n,page,t){const hen=(x,y,s,dir=1)=>{c.save();c.translate(x,y);c.scale(s*dir,s);CAST.bessie.draw(c,t,true);c.restore()},dot=(x,y,s,o={},dir=1)=>{c.save();c.translate(x,y);c.scale(s*dir,s);drawFighter(c,{lean:0,bob:wave(t,3,1.5),lF:.35,lB:-.35,aF:[-.7,27],aB:[-.3,25],tail:wave(t,3,6),...o});c.restore()},lane=(x,y,w)=>rr(c,x,y,w,34,6,'#e0435e88',null);
  const step=Math.abs(wave(t,6,9));
  if(!n&&!page){hen(50,96,1.12);dot(-150,96,.42,{},1)}
  else if(!n&&page===1){lane(-230,66,460);hen(110-(t*46%90),90-step,.86);dot(-150,48-Math.abs(wave(t,5,26)),.62,{aF:[-.72,42],aB:[-2.45,40],lF:.9,lB:-.4})}
  else if(!n){hen(70,92,.95);dot(-130,92,.66,{aF:[-.1,42]});c.save();c.translate(-34,16);curve(c,'M-26-26L26 26M26-26L-26 26',null,INK,19);curve(c,'M-26-26L26 26M26-26L-26 26',null,'#e0435e',11);c.restore()}
  else if(!page){hen(60,96,1.12);c.font='800 74px Grandstander,sans-serif';c.textAlign='center';c.fillStyle='#ffc933';c.strokeStyle=INK;c.lineWidth=12;c.lineJoin='round';c.strokeText('?',-140,44+wave(t,3,5));c.fillText('?',-140,44+wave(t,3,5))}
  else if(page===1){dot(-150,92,.72,{lean:.2,aF:[-.1,44]});seedSack(c,-18,90,.9);seeds(c,110,84,1.15);star(c,-66,44,20,'#ffe07a')}
  else{lane(-230,66,460);seeds(c,-60,84,1);hen(100-(t*30%60),90-step,.84);dot(-168,40-Math.abs(wave(t,5,22)),.56,{aF:[-.72,42],aB:[-2.45,40],lF:.9});for(let i=0;i<3;i++)loveHeart(c,-50+i*44,-80,.9,1)}}
SCENES.coop={after:'bessie',n:'The chicken coop',blurb:'Clear it out for Millie. Knock the rodents dizzy and net them, and chase off the bugs.',alt:'Polkadot in the chicken coop',crate:'#d9a563',wall,back(){},items(){},over(){},
talks:THOUGHTS.map((a,n)=>a.map((s,page)=>({s,art:(c,t)=>thoughtArt(c,n,page,t)}))),goal:G=>G.L.waves[G.wave].boss?G.love>=LOVE?'':G.sacks.some(s=>s.st==='full')?'Swipe a seed sack!':'Get Bessie to walk over the seeds!':'',
tips:touch=>[TIPS(touch)[0],'Ants! They can’t be caught, but you can bop them. When anybody flashes a !, step aside.',`Rats are tougher. Push forward twice to run, then ${touch?'tap Pounce':'press K'} for a big leap.`,'','Surrounded? Swipe, Swipe, Pounce spins and hits both sides.','Bessie is back! Watch the floor. And something is after the eggs...',''],
won:G=>['Coop cleared!',`Dot caught ${G.caught.length===1?'one rodent':G.caught.length+' rodents'} and made one very large friend.`]};
const LV=(q=>SCENES[q]?q:'coop')(new URLSearchParams(location.search).get('level')),scene=SCENES[LV];Object.assign(BARKS,scene.barks&&{[LV]:scene.barks},scene.foeBarks);document.title=scene.n+': Polkadot’s Rodent Utopia';$('stage').setAttribute('aria-label',scene.alt);
// On a narrow picture the top is full, so Bessie's hearts go at the bottom. scale: how many pixels one step in the picture is
const small=()=>cv.clientWidth<620,scale=()=>cv.clientWidth/VIEW;
function drawThink(c,t){const k=G.think,q=still.matches?1:Math.min(1,k.f/9+(k.page?.6:0));c.fillStyle='#2b1d3388';c.fillRect(0,TOP,VIEW,EDGE-TOP);const[x,y]=at(G.cat.x,G.cat.z),cxx=Math.max(270,Math.min(x+190,VIEW-255-150/scale()));
  // Dot stays bright under the bubble
  const s=near(G.cat.z);c.save();c.translate(x,y);c.scale(s*G.cat.face,s);{const k={...G.cat,st:'idle'},p=poseOf(k,t);if(scene.hero)scene.hero(c,k,t,p,G);else drawFighter(c,p)}c.restore();
  c.save();c.translate(cxx,TOP+146);c.scale(q*.88,q*.88);const talk=scene.talks[k.n],page=talk[k.page];if(page.who){for(const[g,col]of[[5,INK],[0,'#fffdf6']]){c.fillStyle=col;c.beginPath();c.roundRect(-270-g,-136-g,540+g*2,272+g*2,34);c.fill()}c.save();c.beginPath();c.roundRect(-268,-134,536,268,32);c.clip()}else{thoughtCloud(c);c.save()}page.art(c,t);c.restore();
  for(let i=0;i<talk.length;i++)el(c,-18+i*18,124,5,5,i===k.page?'#ffc933':'#d8cdbd',INK,2);c.restore();
  if(page.who)return;const hx=x+46*Math.sign(cxx-x),hy=y-112;for(const[u,r]of[[0,6],[.45,10],[.95,14]])el(c,hx+(cxx-hx)*u*.35,hy+(TOP+262-hy)*u,r,r*.85,'#fffdf6',INK,4)}
function draw(t){const c=cx;c.setTransform(ink,0,0,ink,0,-TOP*ink);c.save();if(shakeT>0&&!still.matches)c.translate(Math.sin(shakeT*2.1)*shakeT*.5,Math.cos(shakeT*1.7)*shakeT*.35);
  scene.wall(c,G.cam);if(EDGE>540){const g=c.createLinearGradient(0,FLOOR+DEPTH,0,EDGE);g.addColorStop(0,'#2b1d3300');g.addColorStop(1,'#2b1d3366');c.fillStyle=g;c.fillRect(0,FLOOR+DEPTH,VIEW,EDGE-FLOOR-DEPTH)}scene.back(c,G,t);const h=G.hen;
  if(h&&!h.eat&&!h.happy){const y=FLOOR+h.z;c.fillStyle=h.f<100&&h.f%24<13?'#e0435e55':'#e0435e26';c.fillRect(0,y-24,VIEW,48)}
  const all=[];for(const b of G.bowls)if(!b.gone)all.push([b.z,()=>{const[x,y]=at(b.x,b.z);shadow(b.x,b.z,28);curve(c,`M${x-27} ${y-20}H${x+27}L${x+18} ${y+2}H${x-18}Z`,'#7fb2e5');el(c,x,y-20,27,8,'#fff');const g=wave(t,3,3);drawIcon(c,'milk',x,y-54+g,.8)}]);
  scene.items(G,t,(z,f)=>all.push([z,f]));for(const b of G.crates)if(!b.gone&&b.x>G.cam-80&&b.x<G.cam+VIEW+80)all.push([b.z,()=>{const[x,y]=at(b.x,b.z);shadow(b.x,b.z,38);if(scene.box?.(c,b,x,y))return;if(FOES[b.item])drawPeek(c,b,x,y,t);rr(c,x-32,y-50,64,52,4,scene.crate,INK,4.5);LV==='shop'?curve(c,`M${x-30} ${y-48}L${x+30} ${y}M${x-32} ${y-34}H${x+32}M${x-32} ${y-14}H${x+32}`,null,INK,3.5):curve(c,`M${x-32} ${y-36}H${x+32}M${x-9} ${y-50}V${y-34}M${x+9} ${y-50}V${y-34}`,null,'#8a6238',4)}]);
  for(const b of G.hairballs)all.push([b.z,()=>drawBall(b,t)]);
  for(const s of G.sacks)if(s.st!=='gone')all.push([s.z-.1,()=>drawSack(s,t)]);
  for(const f of G.foes)all.push([f.z+(f.shake>0&&Math.abs(f.z-G.cat.z)<16?16.2:0),()=>{shadow(f.x,f.z,32*FOES[f.k].size,f.y);drawFoe(f,t)}]);
  const k=G.cat;worn={...G.gear,tiger:G.tiger,lunch:G.snack};all.push([k.z+.1,()=>{shadow(k.x,k.z,34,k.y);if(k.safe>0&&k.st!=='hurt'&&k.st!=='down'&&k.safe%10<5)c.globalAlpha=.45;if(k.st==='dodge'&&k.f<18)c.globalAlpha=.6;if(k.st==='shadow'&&k.f<17)c.globalAlpha=k.f<12?1-k.f/12:(k.f-11)/6;const[x,y]=at(k.x,k.z,k.y),s=near(k.z);c.save();c.translate(x,y);const p=poseOf(G.over==='won'&&k.y<=0?{...k,st:'win'}:k,t);c.scale(s*k.face*(p.flip?-1:1),s);if(scene.hero)scene.hero(c,k,t,p,G);else drawFighter(c,p);c.restore();c.globalAlpha=1}]);
  if(h&&h.f>=100)all.push([h.z,()=>{shadow(h.x,h.z,130);const[x,y]=at(h.x,h.z);c.save();const still=h.eat||h.happy;c.translate(x,y-(still?0:Math.abs(Math.sin(h.f*.143))*16));c.rotate(still?0:Math.sin(h.f*.143)*.05);c.scale(1.9,1.9);if(h.dir===1)c.scale(-1,1);if(h.eat){c.translate(0,0);c.rotate(-.3-Math.abs(Math.sin(h.eat*.25))*.14)}CAST.bessie.draw(c,still?t:h.f/60,true,still?0:11);c.restore();if(h.happy)for(let i=0;i<3;i++)loveHeart(c,x-60+i*60,y-400-Math.abs(wave(t+i,2.4,14)),1.1,1)}]);
  all.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]());
  scene.over(c,G,t);
  for(const b of bits){c.globalAlpha=mid(b.life/18,0,1);b.star?star(c,b.x-G.cam,b.y,b.r,b.col,INK,1.5):el(c,b.x-G.cam,b.y,b.r,b.r*.7,b.col,null);c.globalAlpha=1}
  c.restore();
  // Through a hole
  if(G.door){c.fillStyle=`rgba(21,15,36,${Math.min(1,1.25-Math.abs(G.door.f-DARK)/DARK)})`;c.fillRect(0,TOP,VIEW,EDGE-TOP)}
  if(G.L.waves[G.wave]?.boss&&G.locked||G.love>=LOVE)for(let i=0;i<LOVE;i++){const f=LV==='coop'?loveHeart:(c,x,y,s,full)=>star(c,x,y,17*s,full?'#ffc933':'#fff8ea55',INK,4);small()?f(c,VIEW/2-62+i*62,496,1.7,i<G.love):f(c,Math.max(572,VIEW*.6)+i*42,TOP+38,1.15,i<G.love)}
  if(G.think){drawThink(c,t);return}
  if(remark&&mode==='play')drawRemark(c);
  for(const p of pops){const s=Math.min(1,p.age/5)*(p.big?1.25:1);c.save();c.translate(p.x-G.cam,p.y-p.age*.7);c.rotate(p.a);c.scale(s,s);c.globalAlpha=mid((44-p.age)/12,0,1);c.font='800 32px Grandstander,sans-serif';c.textAlign='center';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=8;c.strokeText(p.m,0,0);c.fillStyle=p.col;c.fillText(p.m,0,0);c.restore()}
  if(!G.locked&&!G.over&&(G.wave>0||G.t>150)&&!doorsOpen(G)&&mode==='play'&&Math.floor(t*2.4)%2){c.save();c.translate(VIEW-92,250);poly(c,[[-46,-17],[8,-17],[8,-38],[56,0],[8,38],[8,17],[-46,17]],'#ffc933',INK,5);c.fillStyle=INK;c.font='800 26px Grandstander,sans-serif';c.textAlign='center';c.fillText('GO',-10,9);c.restore()}}

// ---------- Sound ----------
// All sound goes through the speaker, so turning it off silences what has already started. Pausing freezes the whole sound clock
let ac=null,speaker=null;const beep=(f,to,d,type='square',v=.05,wait=0)=>{if(mute||!ac)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+wait;o.type=type;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(speaker);o.start(n);o.stop(n+d)};
// A burst of steam
const hissOut=d=>{for(let i=0;i<7;i++)beep(1800+Math.random()*2600,900,.12,'sawtooth',.012,i*d/7)};
const wake=()=>{try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();speaker=ac.createGain();speaker.connect(ac.destination);spooky.end=master(ac,speaker)}speaker.gain.value=mute?0:1;if(ac.state==='suspended')ac.resume()}catch{}};
// What the bosses say out loud, and what Dot thinks. A new line cuts off the old one
let clangs=0,spoken=null;const hush=()=>{spoken?.pause();spoken=null},aloud=clip=>{hush();if(mute||!clip)return;spoken=utter(clip)},bossSay=k=>{remark=null;aloud(BOSS_SAYS[k])};
// Dot's small remarks: said out loud, and shown over his head. He never talks over anybody else
let barks=newBarks(),remark=null;
function chat(){const b=remark,busy=spoken&&!spoken.ended&&!spoken.paused;if(b&&(--b.left<=0||G.think||G.over))remark=null;const r=barkStep(barks,G,LV,G.ev,busy||!!remark,Math.random);if(r){remarkNow(r.s,DOT_BARKS[r.id]);if(FOES[r.k]&&LV!=='finale')nowKnown(r.k)}}
// Which animals Dot has introduced in this game. In the last battle it is Playdough who talks. Not part of the save: at worst he does it twice. From the Dev page he starts fresh each time
const KNOWN=SAVE+'-known';let known1=null;
const knownNow=()=>{const g=String(kept().g);if(known1?.[0]!==g){let a=[];if(!DEV)try{a=JSON.parse(localStorage.getItem(KNOWN))||[]}catch{}known1=Array.isArray(a)&&a[0]===g?a:[g]}return known1.slice(1)};
const nowKnown=k=>{if(knownNow().includes(k))return;known1.push(k);if(!DEV)try{localStorage.setItem(KNOWN,JSON.stringify(known1))}catch{}};
// over = where to show it, if it is not Dot who says it
function remarkNow(s,clip,over){barks.at=barks.t;remark={s,over,left:Math.max(100,(clip?.d||s.length*.06)*60+35)};aloud(clip)}
function drawRemark(c){const[x,y]=remark.over?.()||at(G.cat.x,G.cat.z,G.cat.y),big=Math.max(18,Math.round(14/scale()));c.save();c.font=`700 ${big}px Figtree,sans-serif`;const w=c.measureText(remark.s).width+26,h=big+18,X=mid(x-w/2+20,8,VIEW-w-8),Y=Math.max(TOP+56/scale(),y-128-h),T=mid(x+8,X+18,X+w-18);c.globalAlpha=mid(remark.left/12,0,1);rr(c,X,Y,w,h,12,'#fff8ea',INK,3.5);poly(c,[[T-8,Y+h-2],[T+8,Y+h-2],[T-2,Y+h+13]],'#fff8ea',INK,3.5);c.fillStyle='#fff8ea';c.fillRect(T-7,Y+h-6,14,5);c.fillStyle=INK;c.textAlign='left';c.textBaseline='middle';c.fillText(remark.s,X+13,Y+h/2+1);c.restore()}
const hen=which=>{if(ac&&!mute)cluck(ac,spooky.end,ac.currentTime+.02,which)},squeal=()=>{beep(1900,3100,.09,'sine',.09);beep(3000,2100,.16,'sine',.09,.1)};
let stuckT=0,loveWas=0;const bossNow=()=>G.locked&&!!G.L.waves[G.wave]?.boss;
const HITS=['POW!','BOP!','THWAP!','BIFF!','WHAM!'],tell=(m,n=260)=>{if(msg!==m){msg=m;$('tip').textContent=m}msgT=n};
// Two words in the same place cannot be read, so a new one makes the old one fade
const pop=(e,m,col,big)=>{const y=FLOOR+e.z-e.y-84;for(const p of pops)if(Math.abs(p.x-e.x)<90&&Math.abs(p.y-p.age*.7-y)<30)p.age=Math.max(p.age,34);pops.push({x:e.x,y,m,col,age:0,a:(Math.random()-.5)*.24,big})};
const burst=(e,n,col,o)=>{for(let i=0;i<n;i++)bits.push({x:e.x,y:FLOOR+e.z-e.y,vx:(Math.random()-.5)*9,vy:-Math.random()*6-1,life:26,r:4+Math.random()*5,col,...o})};
const TIPS=touch=>touch?['Walk up to the mouse and tap the paw three times.']:['Walk up to the mouse and press J three times.'];
const HEAR={
swing:()=>beep(520,180,.07,'triangle',.05),jump:()=>beep(240,520,.13,'square',.03),leap:()=>beep(180,640,.18,'sawtooth',.03),land:()=>beep(110,60,.05,'triangle',.05),
hit:e=>{burst(e,e.big?8:4,'#ffe07a',{star:1});if(e.big||Math.random()<.35)pop(e,HITS[Math.floor(Math.random()*5)],e.big?'#ff7043':'#ffe07a',e.big);if(e.big)shakeT=8;beep(e.big?190:280,60,e.big?.16:.09,'square',.07)},
spin:()=>beep(300,900,.22,'triangle',.06),slam:e=>{shakeT=12;burst(e,12,'#f0cb6a');beep(120,35,.22,'triangle',.16)},
bump:()=>beep(700,900,.05,'sine',.05),warn:()=>beep(900,1300,.09,'square',.025),
ouch:e=>{pop(e,'MROW!','#ff9fb8');shakeT=10;beep(620,170,.24,'sawtooth',.06)},
dizzy:e=>{beep(900,500,.3,'sine',.05);if(!G.caught.length&&!G.boss)tell(`It is dizzy! ${touchy?'Tap the net':'Press L'} to scoop it up.`,600)},
flee:e=>{pop(e,'SHOO!','#d9e36b');beep(500,1300,.16,'triangle',.05);if(!G.shooed&&!G.boss&&!FOES[e.s]?.no&&['coop','crawl'].includes(LV)){G.shooed=1;tell('Bugs just run away. Dot only catches rodents.',360)}},nobug:e=>{pop(e,FOES[e.s]?.no||'No bugs!','#c4ecf2');beep(200,150,.12,'square',.04)},
early:e=>{pop(e,'Not dizzy yet!','#c4ecf2');beep(200,150,.12,'square',.04)},
caught:e=>{pop(e,'GOTCHA!','#b5e0a4',1);burst(e,10,'#b5e0a4',{star:1});[520,660,880].forEach((f,i)=>beep(f,f,.1,'square',.05,i*.08));if(G.caught.length===1)tell(G.boss||G.foes.some(f=>f.st!=='caught')?'Got one!':'Got one! Now head right.',300)},
woke:e=>{pop(e,'It woke up!','#ffc933');if(!G.caught.length&&!G.boss)tell('Too slow! Bop it again, then use the net.',400);beep(300,700,.15,'square',.04)},
// Combos, and what is in the crates
trick:e=>{pop(e,{spin:'TAIL SPIN!',slide:'SLIDE!',leap:'BIG LEAP!'}[e.s]+(e.n?' +1':''),'#ffc933',1);[620,930].forEach((f,i)=>beep(f,f*1.2,.08,'square',.04,i*.07))},
scrap:e=>{pop(e,`+${e.n} scrap`,'#ffc933');[740,990].forEach((f,i)=>beep(f,f,.07,'square',.04,i*.06));if(!G.toldScrap){G.toldScrap=1;if(msgT<1)tell('Scrap for your town! Look in every crate.',260)}},
found:e=>{pop(e,'FOUND YOU!','#b5e0a4',1);beep(500,1200,.16,'sine',.06);if(msgT<200)tell('Somebody was asleep in there! Net it, quick!',260)},
ranoff:e=>{pop(e,'It ran away!','#ffc933');beep(300,800,.15,'square',.04)},
snack:e=>{pop(e,'LUNCH! +'+e.n,'#b5e0a4',1);beep(440,880,.25,'sine',.07)},
// Not in easy games
parry:e=>{pop(e,'NOPE!','#a6e08c',1);beep(1300,500,.12,'square',.05)},
again:e=>{pop(e,'NINE LIVES!','#ffc933',1);shakeT=12;[330,440,550,660,880].forEach((f,i)=>beep(f,f,.12,'square',.05,i*.08));tell('Dot has nine lives! That was one of them.',240)},
soft:e=>{pop(e,'NOW!','#ffe07a');beep(880,1320,.12,'triangle',.05)},
stinks:e=>{pop(e,'PFFFT!','#c9d94a',1);shakeT=5;beep(160,60,.4,'sawtooth',.07)},
summon:e=>{pop(e,'MORE ANTS!','#ff9fb8');[500,620,760].forEach((f,i)=>beep(f,f,.07,'square',.04,i*.07))},
perfect:e=>{pop(e,'JUST IN TIME!','#ffc933',1);[1200,1600,2000].forEach((f,i)=>beep(f,f,.12,'sine',.06,i*.05))},
// Energy
full:()=>{[700,1050].forEach((f,i)=>beep(f,f,.09,'triangle',.05,i*.07));if(!G.toldFull&&msgT<200){G.toldFull=1;tell(`Full energy! ${touchy?'Tap the purple button':'Press I'} for ${POWERS[G.special]}.`,260)}},
tired:e=>{pop(e,'Not yet!','#c4ecf2');beep(200,150,.12,'square',.04)},
dodge:e=>{burst(e,7,'#fff8ea');beep(300,900,.1,'triangle',.06)},
hairball:e=>{pop(e,'Hck... hck...','#cdbcff');[150,130,110].forEach((f,i)=>beep(f,f*.7,.05,'sawtooth',.06,i*.065))},
coughed:e=>{pop(e,'HAIRBALL!','#cdbcff',1);shakeT=6;beep(420,90,.25,'sawtooth',.07)},
shadow:e=>{burst(e,14,'#4b3b66');beep(700,90,.22,'triangle',.08)},
stepped:e=>{burst(e,12,'#4b3b66');pop(e,'SHADOW STEP!','#cdbcff',1);beep(120,900,.1,'triangle',.07)},
milk:e=>{pop(e,'+'+e.n,'#b5e0a4');beep(440,880,.25,'sine',.07)},
wave:e=>tell(scene.tips(touchy)[e.n],520),
go:()=>[660,880].forEach((f,i)=>beep(f,f,.12,'square',.04,i*.12)),think:e=>{letGo();document.body.dataset.think=1;const p=scene.talks[e.n][e.page];aloud(p.v?BOSS_SAYS[p.v]:DOT_THINKS[LV+e.n+e.page]);tell((p.who?`${p.who}: “${p.s}”`:p.s)+(touchy?' (Tap)':' (Press Space)'),1e9);},
thought:()=>{hush();delete document.body.dataset.think;tell(scene.goal(G),360)},
// It never wipes out a tip that has only just come up
rush:()=>{if(msgT<200)tell(bossNow()&&scene.goal(G)||'Here come more!',bossNow()?240:120);[500,620].forEach((f,i)=>beep(f,f*1.3,.09,'square',.035,i*.1))},
thud:()=>{shakeT=6;beep(120,50,.12,'triangle',.14)},
spill:e=>{burst(e,14,'#f1d264');tell('Seeds everywhere! Now get Bessie to walk over them.',300);beep(700,200,.2,'triangle',.06)},
peck:()=>{tell('Peck, peck, peck...',150);hen('peck')},
love:e=>{pop(e,'BUK-BAWK!','#ff9fb8',1);hen('love');tell(['','Bessie likes that! Two more.','Nearly friends! One more.','Bessie likes you now! Clear out anybody who is left.'][e.n],360)},
cluck:()=>{tell('Bessie is coming! Get out of the red lane.',200);hen('coming')},
stomp:()=>{shakeT=Math.max(shakeT,7);beep(75,35,.14,'triangle',.16)},
tink:e=>{if(e.armor&&++clangs%2===0)tell('Armor! Pounce on it, or get behind it.',200);pop(e,'TINK!','#dfe7ee');beep(1500,1100,.09,'triangle',.06)},steam:()=>hissOut(.5),popup:e=>{burst(e,10,'#8a6a4c');beep(120,300,.14,'triangle',.1)},
crate:e=>{burst(e,12,scene.crate);shakeT=6;beep(240,70,.13,'square',.07)},tool:e=>{keepTool(e.item);pop(e,`${e.item[0].toUpperCase()+e.item.slice(1)}!`,'#ffc933',1);[660,880,1320].forEach((f,i)=>beep(f,f,.1,'square',.045,i*.08));tell(`Dot found a ${e.item}! ${G.tools.length} of 3.`,300)},...scene.hear,
won:()=>{[523,659,784,1047].forEach((f,i)=>beep(f,f,.18,'square',.05,i*.14))},lost:()=>{[400,330,260,190].forEach((f,i)=>beep(f,f*.9,.22,'triangle',.08,i*.18))}};

// ---------- Controls ----------
const KEYS={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',KeyJ:'swipe',KeyZ:'swipe',KeyK:'pounce',KeyX:'pounce',KeyL:'net',KeyC:'net',KeyI:'power',KeyV:'power',Space:'jump'},held={};let presses=[];
let touchy=matchMedia('(pointer: coarse)').matches;const press=k=>{held[k]=true;if(['swipe','pounce','jump','net','power'].includes(k))presses.push(k)},drop=k=>{held[k]=false};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.code==='Escape'||e.code==='KeyP'){if(!e.repeat)pause();return}if(e.code==='KeyM'&&!e.repeat){setMute();return}if(mode!=='play')return;const k=KEYS[e.code];if(!k||k==='jump'&&e.target.closest?.('button'))return;e.preventDefault();if(!e.repeat){keysDown.add(e.code);press(k)}});
// After a tap or a click, the space bar is for jumping again
addEventListener('click',e=>{if(e.detail)e.target.closest?.('button')?.blur()});
addEventListener('keyup',e=>{const k=KEYS[e.code];keysDown.delete(e.code);if(k&&![...keysDown].some(d=>KEYS[d]===k))drop(k)});
// Two keys can mean the same thing, so a move ends only when both are up
let liftThumb=()=>{};const keysDown=new Set(),letGo=()=>{keysDown.clear();liftThumb();for(const k in held)held[k]=false;presses=[]};
addEventListener('blur',()=>{letGo();if(mode==='play'&&!G.over)pause()});
for(const b of document.querySelectorAll('[data-k]')){b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(b.dataset.k)});for(const n of['pointerup','pointercancel'])b.addEventListener(n,()=>drop(b.dataset.k))}
// Moving: put a thumb anywhere on the left half, and a stick appears under it. It follows a thumb that slides far away
{const pad=$('pad'),s=$('stick'),nub=s.firstElementChild,R=40;let id=null,x0=0,y0=0;
const place=()=>{const r=pad.getBoundingClientRect();s.style.left=x0-r.left+'px';s.style.top=y0-r.top+'px'};
const move=e=>{let x=e.clientX-x0,y=e.clientY-y0;const d=Math.hypot(x,y);if(d>R*1.3){const k=1-R*1.3/d;x0+=x*k;y0+=y*k;x-=x*k;y-=y*k;place()}held.left=x<-R*.3;held.right=x>R*.3;held.up=y<-R*.38;held.down=y>R*.38;const k=Math.min(1,R*.75/(d||1));nub.style.transform=`translate(${x*k}px,${y*k}px)`};
const end=e=>{if(e.pointerId===id)liftThumb()};liftThumb=()=>{id=null;held.left=held.right=held.up=held.down=false;nub.style.transform='';s.classList.remove('on')};
pad.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;e.preventDefault();const r=pad.getBoundingClientRect();if(id!==null||e.clientX>r.left+r.width/2)return;id=e.pointerId;pad.setPointerCapture(id);x0=e.clientX;y0=e.clientY;
  // A thumb that lands on the stick itself pushes it that way at once, even if it then lies still. Only the first time: after that the stick can't be seen until it is touched
  const q=s.getBoundingClientRect(),seen=!s.classList.contains('used'),X=q.left+q.width/2,Y=q.top+q.height/2;if(seen&&Math.hypot(x0-X,y0-Y)<R*1.5){x0=X;y0=Y}place();s.classList.add('on','used');move(e)});
pad.addEventListener('pointermove',e=>{if(e.pointerId===id)move(e)});for(const n of['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(n,end)}
for(const e of[cv,$('tip')])e.addEventListener('pointerdown',()=>{if(mode==='play'&&G.think)presses.push('swipe')});
addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!touchy){touchy=true;show()}});
// Phones that can: the whole screen, without the browser's bars, and turned sideways. iPhones cannot, except from the home screen
const goFull=()=>{const d=document.documentElement;if(touchy&&d.requestFullscreen&&!document.fullscreenElement)d.requestFullscreen({navigationUI:'hide'}).then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{})};
// A phone held upright shows how to turn it, and the fight waits
const onEnd=matchMedia('(orientation:portrait) and (max-width:620px)');onEnd.addEventListener('change',()=>{if(onEnd.matches&&touchy&&mode==='play'&&!G.over)pause()});
$('turn').addEventListener('click',goFull);
speakers();function setMute(){flipSound();if(mute)hush();if(speaker)speaker.gain.value=mute?0:1}
// What a loss costs, see afterLoss
const napSays=()=>{const n=G.caught.length,gone=n-afterLoss(G).caught.length,where=G.mode==='hard'?'The whole level starts again.':'He starts again at the same fight.';return(!n?'':!gone?`He keeps ${n===1?'the rodent':`all ${n} rodents`} he caught. `:gone<n?`${gone} of the ${n} rodents he caught got away! `:`${n===1?'The rodent he caught':`All ${n} rodents he caught`} got away! `)+where};
function show(){document.body.dataset.mode=mode;document.body.classList.toggle('touchy',touchy);size();const v=$('veil');v.hidden=mode==='play';if(mode==='play')return;const T={title:[scene.n,scene.blurb,'Play'],pause:['Pawzed','','Keep going'],won:[...scene.won(G),'Play again'],lost:scene.lost?[...scene.lost(G),'Try again']:['Polkadot needs a nap',napSays(),'Try again']}[mode];$('vh').textContent=T[0];$('vp').textContent=T[1];$('vp').hidden=!T[1];$('loot').textContent=mode==='won'?lootLine():'';$('loot').hidden=!$('loot').textContent;$('go').textContent=T[2];
  picking();
  // After a win the way home comes first, through the scene that follows this level if there is one. At the start there is only Play
  const won=mode==='won',home=$('home');home.hidden=mode==='title';home.textContent=won&&scene.after?'Go on':'Home';home.setAttribute('href',won&&scene.after?'scene.html?'+scene.after:'index.html?home');home.classList.toggle('main',won);$('go').classList.toggle('main',!won);if(won)$('go').before(home);else $('go').after(home);(won?home:$('go')).focus({preventScroll:true})}
// ---------- Which special Dot takes along ----------
// Royal teaches both of them. In the last battle Playdough has enough to do without them. The pictures show who is waiting: in the whole level, or after a loss in this fight
const POWERS={hairball:'Hairball',shadow:'Shadow Step'},knows=LV!=='finale'&&(DEV||kept().done.includes('royal'));let special=knows?kept().special||'hairball':'';
function waiting(){const n={},L=mode==='lost'?G.L:reinforce(STAGES[LV],LV,levelNow()),w=mode==='lost'&&G.mode!=='hard'?[L.waves[G.mark.wave]]:L.waves;for(const W of w)for(const[k]of[...W?.foes||[],...(W?.more||[]).flat()])if(FOES[k]){const q=FOES[k].who||k;n[q]=(n[q]||0)+1}// The toughest four, and the three that come in the biggest numbers
  const all=Object.entries(n),tough=all.sort((a,b)=>FOES[b[0]].hp-FOES[a[0]].hp).slice(0,4),many=all.filter(e=>!tough.includes(e)).sort((a,b)=>b[1]-a[1]).slice(0,3);return[...tough,...many]}
function mug(c,k){const F=FOES[k],s=Math.min(F.size*.4,44/F.h);c.setTransform(2,0,0,2,64,92);c.scale(s,s);if(FOE_ART[k])FOE_ART[k](c,{k,st:'come',f:60,x:0,z:0,y:0,vx:0,vy:0,face:1,hp:1,top:1,off:0,shake:0},0,false);else if(F.bug)BUGS[k](c,0,false,false);else drawRodent(c,k,{t:0})}
function picking(){const on=knows&&(mode==='title'||mode==='lost');$('pick').hidden=!on;for(const e of document.querySelectorAll('.energy'))e.hidden=!knows;if(!on)return;const e=$('foes');e.replaceChildren(...waiting().map(([k,n])=>{const s=document.createElement('span'),q=document.createElement('canvas');q.width=128;q.height=100;s.append(q,'×'+n);try{mug(q.getContext('2d'),k)}catch{q.remove()}return s}));e.hidden=!e.children.length;choose(special)}
function choose(k){special=k;for(const b of document.querySelectorAll('[data-p]'))b.setAttribute('aria-pressed',b.dataset.p===k)}
for(const b of document.querySelectorAll('[data-p]'))b.onclick=()=>{wake();choose(b.dataset.p);beep(520,780,.09,'triangle',.05);store({...kept(),special})};
// From the Dev page a level can start at its last fight, and uses only the tools found this time
const BOSS_FIRST=DEV&&new URLSearchParams(location.search).has('boss');
let skipped=false;
// After a nap, Dot does not think the same thoughts again
function begin(){// Another game was started in another tab: this page belongs to the old one
  if(!DEV&&kept().g!==game){location.reload();return}wake();letGo();if(mode==='pause'){if(spoken&&!spoken.ended)spoken.play().catch(()=>{})}else{hush();remark=null;barks=newBarks(LV==='finale'?[]:knownNow());barks.again=mode==='lost';const known=mode==='lost'?G.thought:[],old=DEV?[]:kept().loot[LV]||[];skipped=known.length>0;const back=mode==='lost'?afterLoss(G):{wave:BOSS_FIRST?STAGES[LV].waves.length-1:0};G=newFight(Math.random,{...back,at:mode==='lost'?G.mark.wave:back.wave,tools:LV!=='shop'?[]:!DEV?kept().tools:mode==='lost'?G.tools:[],got:[...new Set([...old,...mode==='lost'?G.got:[]])],losses:mode==='lost'?again():(lostAt=-1,losses=0),gear:gearNow(),special,style:DEV?ask('style'):kept().town?.style,tiger:LV==='finale'?'':DEV?ask('tiger'):kept().town?.wears,mode:levelNow()},LV);G.before=scrapOf({got:old});G.thought=[...known];delete document.body.dataset.think;pops=[];bits=[];tell('',0);shakeT=0;lastHud=''}mode='play';show();cv.focus({preventScroll:true})}
// What Dot has bought in the Gear Shop. In the last battle he is shut in the carrier, and Playdough wears nothing. From the Dev page: &gear=2
const ask=k=>new URLSearchParams(location.search).get(k)||'',levelNow=()=>DEV?ask('mode')||'easy':kept().level;
const gearNow=()=>{const n=DEV?+new URLSearchParams(location.search).get('gear')||0:0;return LV==='finale'?{}:n?{net:n,collar:n,boots:n,lunch:n,wraps:n}:DEV?{}:kept().town?.gear||{}};
let losses=0,lostAt=-1;const again=()=>{const w=G.mark.wave;losses=w===lostAt?losses+1:1;lostAt=w;return losses};
function pause(){if(mode==='play'&&!G.over){mode='pause';spoken?.pause();ac?.suspend();letGo();show()}else if(mode==='pause')begin()}
$('go').onclick=()=>{goFull();begin()};$('mute').onclick=()=>{if(mode!=='pause')wake();setMute()};$('pause').onclick=pause;
// Under the result: what Dot brings home for the town, and who he walked past
// Not counting what was found the last time he was here
const newScrap=()=>scrapOf(G)-(G.before||0);
function lootLine(){const s=newScrap(),m=G.hiding-G.found;return[s?`${s} scrap for your town!`:'',G.hiding?m?`${m===1?'One more rodent was':m+' more rodents were'} hiding somewhere.`:'And he found everybody who was hiding!':''].filter(Boolean).join(' ')}
// When somebody stands behind the buttons, the buttons let him shine through
let faint=false;function seeThrough(){const s=VIEW/(cv.clientWidth||VIEW),x=G.cam+VIEW-205*s,y=EDGE-TOP-118*s,low=z=>FLOOR-TOP+z>y,q=o=>o&&o.x>x&&o.x<G.cam+VIEW+40&&low(o.z??DEPTH/2),on=touchy&&mode==='play'&&!!(q(G.cat)||q(G.boss)||G.foes.some(f=>q(f)&&f.st!=='flee'));if(on!==faint){faint=on;$('acts').classList.toggle('faint',on)}}
let lastHud='',lastPower='';function hud(){seeThrough();{const e=Math.floor(G.energy),k=G.special+e;if(k!==lastPower){lastPower=k;const b=$('power'),s=e>=POWER.full?'full':e>=POWER.dodge?'half':'low';$('enbar').hidden=b.hidden=!G.special;b.className=s+' '+G.special;b.style.setProperty('--e',e);b.setAttribute('aria-label',s==='full'?POWERS[G.special]:'Dodge');$('en').style.width=e+'%';$('enbar').classList.toggle('full',s==='full');$('enbar').setAttribute('aria-valuenow',e)}}const n=G.caught.length,s=newScrap(),q=Math.round(G.cat.hp/G.cat.max*100),k=q+'|'+n+'|'+s;if(k===lastHud)return;lastHud=k;$('hp').style.width=q+'%';$('hpbar').setAttribute('aria-valuenow',q);$('scrap').hidden=!s;$('scrap').lastChild.textContent=s;$('hpbar').classList.toggle('low',G.cat.hp<=30);$('caught').textContent=n}
// The picture fills the screen: a wider screen shows more of the level. On a phone it also moves up a little and the floor goes further down, so there is room for two thumbs. Dot can walk on nearly all of it
const sideways=matchMedia('(orientation:landscape)');function size(){const r=cv.getBoundingClientRect();if(!r.width||!r.height)return;const thumbs=touchy&&sideways.matches,rows=thumbs?Math.max(600,960*r.height/r.width):540;TOP=thumbs?40:0;EDGE=TOP+rows;resizeFight(G,Math.max(960,Math.round(rows*r.width/r.height)),thumbs?Math.min(260,Math.round(EDGE-FLOOR-76)):130);
  const w=Math.min(1920,Math.round(r.width*Math.min(devicePixelRatio||1,2))),h=Math.round(w*rows/VIEW);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}ink=w/VIEW}
new ResizeObserver(size).observe(cv);
// Many still tap when a fight is just over. The last pages let whoever is talking finish first
const lastWords=()=>G.think&&G.think.n===G.L.outro&&spoken&&!spoken.ended&&!spoken.paused;
function advance(){G.cat.thumb=touchy;G.talking=!!scene.talking?.(G);if(lastWords())presses=[];stepFight(G,lastWords()?{}:{...held,presses});presses=[];for(const e of G.ev)HEAR[e.k]?.(e);chat();G.ev.length=0;
  if(skipped&&G.boss){skipped=false;if(!G.think)tell(scene.goal(G),360)}// Nothing has worked for a while, so the way to win is said again
  if(!bossNow()||G.love!==loveWas||G.over||G.think){stuckT=0;loveWas=G.love}else if(++stuckT>540&&msgT<1){stuckT=0;const a=scene.goal(G);if(a)tell(a,300)}
  if(shakeT>0)shakeT--;if(msgT>0&&--msgT===0)tell('',0);for(const p of pops)p.age++;pops=pops.filter(p=>p.age<44);for(const b of bits){b.x+=b.vx;b.y+=b.vy;b.vy+=.35;b.life--}bits=bits.filter(b=>b.life>0);
  if(G.over==='won'&&!G.saved){G.saved=true;won(LV,G.caught,G.tools,G.got)}if(G.over&&G.ended>(G.over==='won'?130:95)){mode=G.over;show()}}
// Playdough's music stops dead whenever he is caught
const tune=()=>{const b=G?.boss;if(b?.k!=='playdough'||mode==='title')return'';if(b.st==='end')return'mouse';return b.st==='lurk'&&!G.over?'shadow':''};
const music=()=>mode!=='pause'&&spooky.tick(ac,tune(),G?.love||0,mute?0:spoken&&!spoken.ended&&!spoken.paused?.4:1);
let last=0,owed=0;function frame(ms){const dt=Math.min(100,ms-last);last=ms;if(mode==='play'){owed+=dt*.06;while(owed>=1&&mode==='play'){owed--;advance()}}draw(ms/1000);hud();music();requestAnimationFrame(frame)}
G=newFight(Math.random,null,LV);size();show();requestAnimationFrame(ms=>{last=ms;frame(ms)});
