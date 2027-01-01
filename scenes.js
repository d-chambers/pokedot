// How the crawl space and Grandpa's Shop look and sound. Their rules are in levels.js, and the level page (arena.js) draws whoever is in them.
// wall: the background. back: behind everybody. items: things on the floor, added to the list that is sorted by depth. over: on top of everybody.
// hero(c,k,t,p,G): draws somebody else in Dot's place, or Dot dressed up. barks, foeBarks, shouts: what is said in this level, see barks.js and spoken.js
// talks: pages Dot thinks, or that somebody (who) says, with v = the recording in voice-bosses.js, so change both together. hear: extra sounds
"use strict";
HATS.thimble=c=>{c.save();c.translate(0,11);thimble(c,18);c.restore()};
const SCENES={},FLOOR=366;
// Animals that are neither in SPECIES nor in BUGS, or look different in a fight: FOE_ART[kind]=(c,f,t,walking), standing on 0,0 and facing right
const FOE_ART={};
// What Dot thinks about Bessie. arena.js has the pictures
const THOUGHTS=[['That’s Bessie. This is her coop, and she’s ENORMOUS.','Bessie never looks where she walks. When the floor turns red, get out of the way!','Never fight Bessie. Nobody has ever won.'],
['Bessie’s blocking the way. But there’s one thing she can’t resist...','SEEDS! Swipe a sack to spill some.','Stand by the seeds so she comes that way, then jump aside. Three snacks should do it.']];
// The part of the picture that shows goes from TOP down to EDGE. On a phone there is more ground at the bottom, where the thumbs are
let TOP=0,EDGE=540;
// The lines on the floor spread out towards the bottom, and light from a window falls all the way down
const floorLine=(c,x)=>{c.beginPath();c.moveTo(x,FLOOR-8);c.lineTo(VIEW/2+(x-VIEW/2)*(1+(EDGE-FLOOR+8)*.0012),EDGE);c.stroke()},scatter=(cam,x,z)=>VIEW/2+(x-cam-VIEW/2)*(1+z*.0012);
const beam=(c,col,x,y,w,go,out=20)=>{const k=(EDGE-y)/(540-y);c.fillStyle=col;c.beginPath();c.moveTo(x-w,y);c.lineTo(x+w,y);c.lineTo(x+w+go*k,EDGE);c.lineTo(x-w+(go-out)*k,EDGE);c.fill()};
const hash=n=>{const v=Math.sin(n*127.1)*43758.5;return v-Math.floor(v)};
// Calls f(x on screen, x in the level) for everything of a kind that can be seen
const placed=(list,a,room,f)=>{for(const p of list){const x=p-a;if(x>-room&&x<VIEW+room)f(x,p)}};
const pageDot=(c,t,x,y,s,o={},dir=1)=>{c.save();c.translate(x,y);c.scale(s*dir,s);drawFighter(c,{lean:0,bob:wave(t,3,1.5),lF:.35,lB:-.35,aF:[-.7,27],aB:[-.3,25],tail:wave(t,3,6),...o});c.restore()};
const pageAt=(c,x,y,s,f)=>{c.save();c.translate(x,y);c.scale(s,s);f(c);c.restore()};
const bigNo=(c,x,y)=>pageAt(c,x,y,1,c=>{for(const[w,k]of[[19,INK],[11,'#e0435e']])curve(c,'M-26-26L26 26M26-26L-26 26',null,k,w)});
const mound=(c,x,y,s,shake=0)=>{c.save();c.translate(x+shake,y);c.scale(s,s);curve(c,'M-40 4C-34-18-18-30 0-30S34-18 40 4Q0 14-40 4Z','#8a6a4c');for(const[a,b]of[[-18,-8],[4,-18],[18,-4],[-4,-2]])el(c,a,b,4,3,'#6b4f38',null);c.restore()};
const flashlight=(c,x,y,dir=-1,rot=0,on=true)=>{c.save();c.translate(x,y);c.scale(dir,1);c.rotate(rot);if(on){const g=c.createLinearGradient(30,0,190,0);g.addColorStop(0,'#fff0a8cc');g.addColorStop(1,'#fff0a800');c.fillStyle=g;c.beginPath();c.moveTo(30,-26);c.lineTo(190,-92);c.lineTo(190,26);c.lineTo(30,0);c.fill()}rr(c,-34,-22,46,18,6,'#e0435e',INK,4);poly(c,[[10,-24],[30,-31],[30,5],[10,-2]],'#c3ccd6',INK,4);el(c,30,-13,5,17,on?'#fff6c4':'#7d8a97',INK,3);rr(c,-14,-26,11,6,2,'#ffc933',INK,2);c.restore()};

// ---------- The crawl space ----------
function crawlWall(c,cam){const a=cam*.92;c.fillStyle='#4c4460';c.fillRect(0,0,VIEW,FLOOR);
  // Foundation blocks
  for(let r=0;r<5;r++){const y=74+r*58,o=r%2*52;for(let i=Math.floor((a-o)/104);i<=(a+VIEW)/104;i++){const x=i*104+o-a;c.fillStyle=['#585070','#524a69','#5e5677'][Math.floor(hash(i*3+r)*3)];c.fillRect(x+2,y+2,100,54);if(hash(i*7+r)>.86)curve(c,`M${x+24} ${y+4}l12 18l-8 12l14 18`,null,'#3f3852',3)}}
  // Vents let in a little daylight
  placed([300,1420,2300,3180,4000],a,200,x=>{rr(c,x-56,92,112,56,4,'#d8e9c8',INK,5);for(let i=0;i<4;i++)curve(c,`M${x-52} ${104+i*12}H${x+52}`,null,INK,4);beam(c,'#e6f2c422',x,148,50,140,80)});
  // Pink insulation hangs down between the beams
  placed([640,1700,2900,3650,4560],a,160,x=>curve(c,`M${x-70} 50H${x+70}Q${x+78} 108 ${x+44} 98Q${x+26} 130 ${x} 104Q${x-26} 134 ${x-46} 98Q${x-80} 108 ${x-70} 50Z`,'#e79ab0',INK,4));
  // Forgotten things
  placed([820,2560,4260],a,120,x=>{curve(c,`M${x} ${FLOOR-60}V${FLOOR-26}Q${x} ${FLOOR-6} ${x+34} ${FLOOR-6}Q${x+50} ${FLOOR-10} ${x+42} ${FLOOR-24}L${x+22} ${FLOOR-34}V${FLOOR-60}Z`,'#fff8ea',INK,4);curve(c,`M${x+1} ${FLOOR-50}H${x+21}M${x+1} ${FLOOR-40}H${x+21}`,null,'#e0435e',4)});
  placed([1240,3480],a,120,x=>{for(let i=0;i<2;i++){rr(c,x+i*46,FLOOR-54,38,48,8,['#b5e0a4cc','#ffd98acc'][i],INK,4);rr(c,x+i*46+3,FLOOR-64,32,12,3,'#c3ccd6',INK,3)}});
  placed([2060,4700],a,120,x=>pageAt(c,x,FLOOR-6,.8,doughCan));
  // Beams and cobwebs
  c.fillStyle='#6b4a38';c.fillRect(0,0,VIEW,48);curve(c,`M0 48H${VIEW}`,null,INK,5);for(let i=Math.floor(a/190);i<=(a+VIEW)/190+1;i++){const x=i*190-a;rr(c,x-20,-6,40,70,3,'#83604a',INK,4);if(hash(i+4)>.55)curve(c,`M${x+20} 50Q${x+44} 56 ${x+66} 50M${x+20} 64Q${x+50} 78 ${x+84} 50M${x+20} 50L${x+58} 74`,null,'#d8d2e688',2)}
  // The pipe that the steam comes from
  for(const[k,w]of[[INK,28],['#b9764a',19]])curve(c,`M-20 176H${VIEW+20}`,null,k,w);curve(c,`M-20 171H${VIEW+20}`,null,'#d99a6c',4);for(let i=Math.floor(a/240);i<=(a+VIEW)/240+1;i++)rr(c,i*240-a-11,160,22,32,4,'#8f5836',INK,4);
  // Dirt
  c.fillStyle='#6f5542';c.fillRect(0,FLOOR-6,VIEW,EDGE-FLOOR+6);c.fillStyle='#00000030';c.fillRect(0,FLOOR-6,VIEW,14);
  for(let i=Math.floor(cam/54)-1;i<=(cam+VIEW)/54+1;i++){const z=hash(i+70)*(EDGE-380),x=scatter(cam,i*54+hash(i)*40,z),y=FLOOR+8+z;hash(i+5)>.4?el(c,x,y,5+hash(i)*7,3+hash(i)*3,hash(i+8)>.5?'#8c705a':'#574132',null):curve(c,`M${x} ${y}q12-7 24 0`,null,'#5d4636',3)}}
// Where the eyes of a bug are, for when only they can be seen
const EYES={ant:[17,19],spider:[14,22],centi:[76,20],big:[25,44],snake:[65,60]};
SCENES.crawl={after:'playdough',n:'The crawl space',blurb:'It is dark under the apartment. Find out who is squeaking.',alt:'Polkadot in the dark crawl space under the apartment',wall:crawlWall,crate:'#c9a274',
tips:t=>['Watch out for hissing pipes. The steam hurts everybody!','','','A centipede! When it curls up, it is about to charge.',`A big spider! Both sides? Swipe, Swipe, Pounce spins and hits everyone.`,'A snake! Keep moving. And something enormous is up ahead...',''],
goal:G=>G.love>=LOVE?'Catch any that are left!':G.boss?'Swipe the flashlight!':'',
won:G=>['The crawl space is clear!',`Dot caught ${G.caught.length} rodents. Millie: “Ick! I don’t want those. Take them somewhere far, far away.” The coop isn’t very far away...`],
back(c,G,t){const b=G.boss;if(!b)return;const y=FLOOR-4,shown=b.st!=='lurk',k=shown?Math.max(.25,1-b.f/40):1.24-G.love*.12,x=b.x0+480-G.cam+(still.matches?0:Math.sin(t*.7)*40);if(b.st==='end'||shown&&b.f>40)return;
  c.save();c.beginPath();c.rect(0,48,VIEW,FLOOR-54);c.clip();el(c,x,y-130,330,240,'#ffe9a355',null);el(c,x,y-130,250,190,'#ffe9a344',null);c.translate(x,y);c.scale(k,k);bigShadow(c,t);c.restore()},
items(G,t,add){for(const s of G.steam){const k=steamAt(G,s),[x,y]=at(s.x,s.z);if(x<-80||x>VIEW+80)continue;
    add(s.z-.2,()=>{el(cx,x,y,40,12,k?'#e0435e55':'#2b1d3333',null);if(k===1&&!still.matches)for(let i=0;i<3;i++)el(cx,x+wave(t+i,9,7),y-150+((t*90+i*30)%60),7,7,'#ffffff77',null);if(k===2)for(let i=0;i<9;i++)el(cx,x+wave(t*1.3+i*2,11,9),y-6-i*21,22+i%3*7,18,'#fffffff0',i%2?null:'#cfd8e6',3)})}
  const b=G.boss;if(!b)return;const l=b.lamp,p=b.paw;
  if(b.st==='lurk'||b.f<100||b.st==='end'){const spin=l.st==='spin'&&b.st!=='end',[x,y]=at(l.x,l.z);if(l.st!=='off'&&(b.st!=='shown'||b.f<96))add(l.z,()=>{el(cx,x,y,40,9,'#2b1d3340',null);flashlight(cx,x,y,x>VIEW/2?-1:1,spin&&!still.matches?l.f*.5*Math.max(0,1-l.f/60):0);if(b.st==='lurk'&&!G.over){const m=y-66+wave(t,4,5);poly(cx,[[x-13,m],[x+13,m],[x,m+17]],'#ffc933',INK,3.5)}});
    // Who has been hiding behind it all along
    if(b.st!=='lurk'){const run=b.st==='shown'&&G.love<LOVE,far=run?Math.max(0,b.f-34)*7:0,side=x>VIEW/2?1:-1;if(x+side*(60+far)<VIEW+60&&x+side*(60+far)>-60)add(l.z+.1,()=>{const X=x+side*(60+far);el(cx,X,y,20,5,'#2b1d3340',null);cx.save();cx.translate(X,y);cx.scale((run&&b.f>34?side:-side)*1.15,1.15);tinyMouse(cx,run&&b.f>34?'walk':run?'hurt':'idle',t);cx.restore()})}}
  if(p){const[x,y]=at(p.x,p.z),q=Math.min(1,p.f/pawAt(G));add(p.down?p.z+.3:-1,()=>{el(cx,x,y,74,26,p.down?'#1d1218aa':'#e0435e55',p.down?null:'#e0435e',3);if(!p.down)el(cx,x,y,74*q,26*q,'#1d121888',null)});
    add(p.z+.4,()=>{const h=p.down?0:(1-q)*210+60;cx.save();cx.globalAlpha=p.down?Math.max(0,1-(p.f-pawAt(G))/26):.72;cx.translate(x,y-h);curve(cx,'M-34-800V-330C-40-200-46-120-56-66C-76-20-52 6-30 2Q-16 14 0 6Q16 14 30 2C52 6 76-20 56-66C46-120 40-200 34-330V-800Z','#1d1218',null);for(const k of[-34,0,34])poly(cx,[[k-9,0],[k+9,0],[k,22]],'#1d1218',null);cx.restore()})}},
// It is dark, except around Dot
over(c,G,t){const k=G.cat,[x,y]=at(k.x,k.z,k.y),lit=!!G.boss,g=c.createRadialGradient(x,y-50,120,x,y-50,lit?620:480);g.addColorStop(0,'#150f2400');g.addColorStop(1,lit?'#150f2478':'#150f2496');c.fillStyle=g;c.fillRect(-20,TOP-20,VIEW+40,EDGE-TOP+40);
  for(const f of G.foes){if(under(f)||out(f)||f.st==='dizzy')continue;const[a,b]=at(f.x,f.z,f.y);if(Math.abs(a-x)<250)continue;const s=FOES[f.k].size,[ex,ey]=f.k==='centi'&&f.st==='wind'?[35,40]:EYES[f.k]||[28,32];for(const d of[-5,5])el(c,a+f.face*(ex+d)*s,b-ey*s,3.4,(t+f.off)%3<.12?.6:4,'#ffe79a',null)}},
talks:[
[{s:'The ground is moving... That’s a mole rat, tunneling!',art:(c,t)=>{pageDot(c,t,-130,92,.72,{lean:-.12});mound(c,80,92,1.5,wave(t,30,2))}},
 {s:'I can’t touch it down there. When the hill shakes, step away. Then bop it when it pops up!',art:(c,t)=>{mound(c,40,94,1.6);pageAt(c,40,70,1.5,c=>drawRodent(c,'molerat',{t}));pageDot(c,t,-150,92,.72,{lean:.2,aF:[-.1,44]});star(c,-52,34,18,'#ffe07a')}}],
[{who:'???',v:'enormous',s:'WHO DARES ENTER MY CAVE? I AM ENORMOUS!',art:(c,t)=>{el(c,0,-6,220,108,'#ffe9a3',null);pageAt(c,0,104,.94,c=>bigShadow(c,t))}},
 {s:'Plato wrote about a cave like this. Everyone in it was scared of shadows on the wall.',art:(c,t)=>{el(c,60,0,120,84,'#ffe9a3',null);pageAt(c,60,78,.6,c=>bigShadow(c,t));pageAt(c,-140,84,1,c=>{rr(c,-42,-108,84,108,5,'#6fa0c8',INK,5);rr(c,-34,-100,68,92,3,null,'#fff8ea',3);c.fillStyle='#fff8ea';c.font='800 21px Grandstander,sans-serif';c.textAlign='center';c.fillText('PLATO',0,-48)})}},
 {s:'But a shadow can’t be there without a light. So where’s it coming from?',art:(c,t)=>{flashlight(c,150,84,-1);pageAt(c,30,86,.5,c=>{c.globalAlpha=.9;c.font='800 150px Grandstander,sans-serif';c.textAlign='center';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=20;c.strokeText('?',-270,0);c.fillStyle='#ffc933';c.fillText('?',-270,0)})}},
 {s:'Swipe the flashlight! And if a big shadow lands on me, move!',art:(c,t)=>{pageDot(c,t,-110,92,.76,{lean:.22,aF:[-.1,44]});flashlight(c,70,88,1);star(c,-8,44,20,'#ffe07a')}}],
[{who:'???',v:'tiny',s:'...Oh. Hello. Please don’t eat me.',art:(c,t)=>pageAt(c,0,96,2.6,c=>tinyMouse(c,'idle',t))},
 {s:'Eat you? Yuck!',art:(c,t)=>pageDot(c,t,0,96,1,{hurt:1,lean:-.12})},
 {who:'Playdough',v:'playdough',s:'I’m Playdough. I hide in the shadows, so nobody sees how small I am.',art:(c,t)=>{pageAt(c,-90,94,.9,c=>bigShadow(c,t,false,'#8d83a8'));pageAt(c,110,96,2,c=>tinyMouse(c,'idle',t))}},
 {s:'He read his name off a can! He’d love school. Come out of the shadows, Playdough!',art:(c,t)=>{pageAt(c,-140,92,1.1,doughCan);pageAt(c,-20,94,2,c=>tinyMouse(c,'walk',t));pageDot(c,t,140,94,.8,{happy:1,aF:[-.4,36]},-1)}}]],
hear:{lamp:e=>{burst(e,16,'#ffe07a',{star:1});shakeT=10;pop(e,['','EEK!','NOT AGAIN!','OH NO!'][e.n],'#ffe07a',1);e.n===1?squeal():bossSay(e.n===2?'eek2':'eek3');[900,700,500].forEach((f,i)=>beep(f,f*.6,.12,'square',.05,i*.08));tell(['','A mouse?! It ran off with the light. Find it again!','He’s running out of places to hide. Once more!',''][e.n],320)},
 glow:e=>{burst(e,10,'#ffe07a',{star:1});beep(700,1400,.18,'sine',.05);if(msgT<120)tell('There is the flashlight! Swipe it!',200)},
 paw:()=>{tell('The shadow is reaching for you. Move!',110);beep(95,60,.5,'sawtooth',.06)}}};

// ---------- Grandpa's Shop ----------
function shopWall(c,cam){const a=cam*.92;c.fillStyle='#c9955f';c.fillRect(0,0,VIEW,FLOOR);for(let i=0;i<7;i++){c.fillStyle=i%2?'#c28d57':'#cf9c66';c.fillRect(0,i*54,VIEW,54);curve(c,`M0 ${i*54}H${VIEW}`,null,'#a9743f',2.5)}
  placed([240,1340,2440,3540,4640],a,240,x=>{rr(c,x-84,58,168,112,5,'#bfe3f0',INK,6);curve(c,`M${x} 58V170M${x-84} 114H${x+84}`,null,INK,5);beam(c,'#fff3c42b',x,170,80,150,50)});
  // Boards full of tools, each with its painted outline. The chisel is missing
  placed([560,1780,2900,4120],a,260,x=>{rr(c,x,46,250,150,6,'#e6c79a',INK,5);for(let i=0;i<11;i++)for(let j=0;j<6;j++)el(c,x+20+i*21,62+j*24,1.8,1.8,'#a9824f',null);
    rr(c,x+34,74,12,96,4,'#c47a3c',INK,4);rr(c,x+16,62,48,24,4,'#8b98a6',INK,4);
    poly(c,[[x+86,92],[x+170,74],[x+170,92],[x+86,112]],'#dfe7ee',INK,4);rr(c,x+166,68,26,34,7,'#e0435e',INK,4);
    curve(c,`M${x+100} 130v46M${x+100} 130q-16-2-13-16M${x+100} 130q16-2 13-16`,null,INK,14);curve(c,`M${x+100} 130v46M${x+100} 130q-16-2-13-16M${x+100} 130q16-2 13-16`,null,'#8fb0c8',7);
    c.setLineDash([6,6]);rr(c,x+146,128,72,18,5,null,'#8c5a34',3);c.setLineDash([]);c.fillStyle='#8c5a34';c.font='800 15px Grandstander,sans-serif';c.textAlign='center';c.fillText('CHISEL?',x+182,170)});
  // Workbenches, planks and paint
  placed([330,1560,2660,3860,4860],a,320,x=>{rr(c,x-130,FLOOR-112,260,20,4,'#a8683c',INK,5);for(const k of[-112,94])rr(c,x+k,FLOOR-92,20,88,3,'#8a5230',INK,4);rr(c,x-112,FLOOR-40,224,12,3,'#8a5230',INK,4);rr(c,x+56,FLOOR-142,44,30,4,'#5f8a6b',INK,4);curve(c,`M${x+78} ${FLOOR-142}V${FLOOR-156}M${x+62} ${FLOOR-156}H${x+94}`,null,INK,6);rr(c,x-96,FLOOR-126,90,14,3,'#e3b277',INK,4);shavings(c,[[x-20,FLOOR-112,0],[x+14,FLOOR-114,1]])});
  placed([960,2140,3240,4400],a,200,x=>{for(let i=0;i<5;i++){c.save();c.translate(x+i*17,FLOOR-4);c.rotate(.06*(i-2));rr(c,-8,-210+i*14,16,210-i*14,2,['#e3b277','#d09a5c','#ecc48d'][i%3],INK,4);c.restore()}});
  placed([760,2030,3120,4300],a,160,x=>{for(const[i,j,k]of[[0,0,'#e0435e'],[1,0,'#4b86b4'],[.5,1,'#ffc933']]){const X=x+i*50,Y=FLOOR-46-j*44;rr(c,X,Y,44,42,4,'#dfe7ee',INK,4);rr(c,X+2,Y+12,40,16,0,k,null)}});
  // Floor, dusted with shavings
  c.fillStyle='#a9826a';c.fillRect(0,FLOOR-8,VIEW,EDGE-FLOOR+8);c.fillStyle='#0000001f';c.fillRect(0,FLOOR-8,VIEW,12);c.strokeStyle='#8f6a54';c.lineWidth=2;for(let i=Math.floor(cam/150)-2;i<=(cam+VIEW)/150+2;i++){floorLine(c,i*150-cam)}curve(c,`M0 ${FLOOR+62}H${VIEW}`,null,'#8f6a54',2);
  for(let i=Math.floor(cam/76)-1;i<=(cam+VIEW)/76+1;i++){const z=hash(i+40)*(EDGE-380),x=scatter(cam,i*76+hash(i)*50,z),y=FLOOR+6+z;hash(i+3)>.6?curve(c,`M${x-8} ${y}c-2-13 16-14 16-3c0 8-11 7-10 1`,null,'#f3cf94',3):el(c,x,y,13,3.5,'#d9b48a',null)}}
const TOOL={hammer:c=>{rr(c,-5,-14,10,34,3,'#c47a3c');rr(c,-18,-24,36,15,4,'#8b98a6')},saw:c=>{poly(c,[[-24,-2],[14,-14],[14,4],[-24,8]],'#dfe7ee');rr(c,10,-18,16,26,6,'#e0435e')},wrench:c=>{curve(c,'M0-6V20M0-6q-14-2-11-16M0-6q14-2 11-16',null,INK,12);curve(c,'M0-6V20M0-6q-14-2-11-16M0-6q14-2 11-16',null,'#8fb0c8',6)}};
SCENES.shop={after:'carpenter',n:'Grandpa’s Shop',blurb:'Tougher rodents live here. Break open the crates to look for tools!',alt:'Polkadot in Grandpa’s woodworking shop',wall:shopWall,crate:'#d9a563',
tips:t=>[`Swipe the crates. There are three tools to find.`,'','A hamster! When it curls up, it is about to roll right at you.','Yellow puddles are glue. Jump over them!','','Two helmets at once. Pounce!',''],
goal:G=>G.love>=LOVE?'Catch any that are left!':G.boss?'Dodge the chisel. Hit him when it’s stuck!':'Third swipe or a pounce!',
won:G=>['The shop is clear!',`Dot caught ${G.caught.length} rodents and found ${['no tools','1 tool','2 tools','all 3 tools'][G.tools.length]}. Carpenter is moving in. The stool can stay here.`],
back(){},over(){},
items(G,t,add){for(const[x,z,r]of G.L.glue){const[X,Y]=at(x,z);if(X>-120&&X<VIEW+120)add(-2,()=>{curve(cx,`M${X-r} ${Y}C${X-r} ${Y-r*.4} ${X-r*.3} ${Y-r*.3} ${X} ${Y-r*.32}S${X+r*1.05} ${Y-r*.4} ${X+r} ${Y}S${X+r*.3} ${Y+r*.32} ${X} ${Y+r*.32}S${X-r} ${Y+r*.4} ${X-r} ${Y}Z`,'#f4e3a0','#c9a94e',4);el(cx,X-r*.35,Y-r*.1,r*.2,r*.05,'#fffbe6',null)})}
  const b=G.boss;if(!b)return;const st=b.st;
  if(st==='wind'){const[x,y]=at(b.x+b.face*CHISEL,b.z);add(-1,()=>el(cx,x,y,66,23,'#e0435e44','#e0435e',3))}
  add(b.z,()=>{const[x,y]=at(b.x,b.z),k=1.5*near(b.z),sh=b.shake>0&&!still.matches?Math.sin(b.f*2.4)*3:0;shadow(b.x,b.z,52);cx.save();cx.translate(x+sh+(st==='stuck'?wave(t,22,2.5):0),y);cx.scale(k*b.face,k);if(st==='stuck')cx.rotate(.12);carpenter(cx,st==='stuck'?'hit':st,t);cx.restore();
    const head=y-150*k;if(st==='wind'){cx.fillStyle='#ffc933';cx.strokeStyle=INK;cx.lineWidth=7;cx.font='800 46px Grandstander,sans-serif';cx.textAlign='center';cx.strokeText('!',x,head);cx.fillText('!',x,head)}
    if(st==='stuck'){const m=head-12+wave(t,6,6);poly(cx,[[x-15,m],[x+15,m],[x,m+20]],'#b5e0a4',INK,4)}})},
talks:[
[{s:'That rat’s wearing a thimble! Little swipes just go TINK.',art:(c,t)=>{pageAt(c,90,92,1.9,c=>{c.scale(-1,1);drawRodent(c,'rat',{t,hat:'thimble'})});pageDot(c,t,-120,92,.74,{aF:[-.1,44],lean:.2})}},
 {s:'I need a big hit. The third swipe in a row, or a pounce!',art:(c,t)=>{pageAt(c,96,92,1.7,c=>{c.scale(-1,1);drawRodent(c,'rat',{t,dizzy:1})});pageAt(c,110,-60+wave(t,4,5),1.7,c=>{c.rotate(.5);HATS.thimble(c)});pageDot(c,t,-104,70,.78,{lean:1.05,aF:[-.35,42],aB:[-.55,40],lF:-.5,lB:-.9});star(c,14,30,20,'#ff7043')}}],
[{who:'Carpenter',v:'thumb',s:'I got Grampa’s thumb twice with this, so watch out!',art:(c,t)=>pageAt(c,-14,100,1.5,c=>carpenter(c,'idle',t))},
 {s:'So THAT’S who has Grandpa’s chisel! And that helmet’s too hard to hurt him.',art:(c,t)=>{pageAt(c,80,98,1.25,c=>{c.scale(-1,1);carpenter(c,'idle',t)});pageDot(c,t,-140,94,.76,{lean:-.1})}},
 {s:'If he misses me, the chisel gets stuck in the floor. That’s when I swipe him!',art:(c,t)=>{pageAt(c,-40,98,1.2,c=>{c.rotate(.12);carpenter(c,'hit',t)});pageDot(c,t,170,94,.7,{lean:.1,aF:[-.1,42]},-1)}}],
[{who:'Carpenter',v:'okay',s:'Okay, okay! You win. Name’s Carpenter.',art:(c,t)=>pageAt(c,-10,104,1.4,c=>carpenter(c,'end',t))},
 {s:'Did you make that stool?',art:(c,t)=>pageAt(c,0,92,1.5,c=>{c.rotate(wave(t,3,.05));for(const[a,b]of[[-34,-44],[-6,2],[30,40]])curve(c,`M${a}-62L${b} 0`,null,INK,14),curve(c,`M${a}-62L${b} 0`,null,'#c98a52',7);c.save();c.rotate(-.1);rr(c,-52,-78,104,18,6,'#e3b277');c.restore();for(const x of[-46,44])el(c,x,x<0?-68:-80,8,7,'#fffdf6',INK,3)})},
 {who:'Carpenter',v:'learning',s:'...I’m still learning.',art:(c,t)=>pageAt(c,-10,104,1.5,c=>carpenter(c,'end',t))},
 {s:'We’re building a city, and nobody else owns a chisel. Want a job?',art:(c,t)=>{pageAt(c,-110,100,1.1,c=>carpenter(c,'idle',t));pageDot(c,t,130,94,.8,{happy:1,aF:[-.4,36]},-1)}}]],
hear:{chop:e=>{shakeT=9;burst(e,8,'#f3cf94');beep(170,50,.14,'square',.09)},stuck:e=>{bossSay('stuck');pop(e,'STUCK!','#b5e0a4',1);tell('His chisel is stuck. Get him!',200);beep(300,180,.2,'triangle',.08)},free:()=>beep(200,500,.12,'square',.04),
 ow:e=>{bossSay(e.n===2?'ow1':'ow2');burst(e,12,'#ffe07a',{star:1});tell(['','Good one! He’ll swing twice now.','One more! Watch out for three swings.',''][e.n],320)},
 hatoff:e=>{pop(e,'POP!','#c3ccd6',1);beep(700,1200,.12,'triangle',.07)},glue:e=>{pop(e,'Sticky!','#f4e3a0');beep(180,120,.2,'triangle',.07)},
 roll:()=>beep(160,420,.5,'sawtooth',.035)}};
