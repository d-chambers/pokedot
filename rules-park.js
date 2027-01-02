// The park, level 10. Only rules, like levels.js, so they also run in Node.
// The new idea: dumpsters. A shut lid is a trampoline, and whoever hides under an open one gets it slammed on the head.
"use strict";
(()=>{
// w: half as wide as it is. d: how far it comes out from the back wall. h: how high the lid is
const BIN={w:76,d:36,h:60},RATTLE=46,FLIGHT=50,WARN=84,DROP=62,GONE=26,CELL=40,PAUSE=130;
// Coming down after a bounce shakes everybody off their feet
const bomb=n=>({reach:112+n*14,z:46+n*6,dmg:14+n*2,push:7,down:1,both:1});
const now=G=>G.park,floorAt=v=>v/130*DEPTH,inView=(G,x,room=0)=>x>G.cam-room&&x<G.cam+VIEW+room;
// Is Dot, or anybody else, over something that starts at z and is as deep as a dumpster?
const over=(o,x,z,room=0)=>Math.abs(o.x-x)<BIN.w+room&&o.z>z-room&&o.z<z+BIN.d+room;
const upFor=(G,f)=>!under(f)&&!f.bin&&!['caught','dizzy','fall','flee','nap'].includes(f.st);

// ---------- Lids ----------
const shut=(G,b,n=7)=>{b.open=0;b.shake=n;b.sag=12};
// The first knock on a dumpster shakes out what is in it
function shakeOut(G,b){const k=b.item,z=BIN.d+floorAt(26);if(!k)return;b.item='';if(k==='milk')G.bowls.push({x:b.x,z});else if(k==='scrap')loot(G,{x:b.x,z});else tumble(G,k,b.x,z);say(G,'treasure',{x:b.x,z:BIN.d,y:80})}
// Whoever was hiding flies out, and lands dizzy in front of it
function slam(G,f){const b=f.bin,away=b.x<G.cat.x?-1:1;shut(G,b,12);b.who=null;f.bin=null;f.k=FOES[f.k].who;Object.assign(f,{hp:0,top:FOES[f.k].hp,st:'fall',f:0,x:b.x,z:BIN.d+10,y:BIN.h+8,vy:6.5,vx:away*2.4,face:-away});G.stop=5;say(G,'bonk',{x:b.x,z:BIN.d,y:100})}
function bounce(G,x,z,lid){const c=G.cat;c.chain=c.boing?Math.min(3,c.chain+1):1;start(c,'jump');c.run=0;c.y=BIN.h;c.vy=10.8+c.chain*.7;c.boing=1;c.boingF=0;if(lid)shut(G,lid,5);say(G,'boing',{x,z:z+BIN.d,y:BIN.h,n:c.chain})}
// A foe steps around a dumpster, and so does Dot when he is not high enough to land on it
function stepAround(G,o,x,z){if(o.y>=BIN.h-8||!over(o,x,z))return;const side=o.x<x?-1:1,out=BIN.w-Math.abs(o.x-x),front=z+BIN.d-o.z;if(front<=out){o.z=z+BIN.d;return}o.x=x+side*BIN.w;o.z=Math.min(z+BIN.d,o.z+2.4)}
function lidStep(G,I){const c=G.cat,P=now(G);
  for(const b of P.bins){b.lift+=(b.open-b.lift)*.24;if(b.shake>0)b.shake--;if(b.sag>0)b.sag--}
  if(c.st==='down'||c.st==='hurt')c.boing=0;
  if(c.boing){c.boingF++;const mx=pushX(I),mz=(I.down?1:0)-(I.up?1:0);
    if(c.y<=0){const n=c.chain;c.boing=0;c.hit=[];strike(G,c,bomb(n));say(G,'thump',{x:c.x,z:c.z,y:0,n})}else{c.x+=mx*1.7;c.z=mid(c.z+mz*floorAt(1.5),0,DEPTH)}}
  const from=c.y-c.vy-.56,falls=c.vy<0&&c.y>0&&from>=BIN.h-3&&c.y<=BIN.h&&c.st!=='down';
  for(const b of P.bins){if(!inView(G,b.x,200))continue;
    // A jump close in front of a dumpster lands on it, so nobody has to aim
    if(c.st==='jump'&&!c.boing&&c.y>16&&Math.abs(c.x-b.x)<BIN.w+6&&c.z<BIN.d+34)c.z=Math.max(BIN.d*.5,c.z-1.9);
    if(falls&&over(c,b.x,0,8)){const f=b.who;bounce(G,b.x,0,b);if(f)slam(G,f);else if(G.boss)G.L.boss.lid(G,b);shakeOut(G,b)}
    else stepAround(G,c,b.x,0);
    for(const f of G.foes)if(!f.bin&&!out(f))stepAround(G,f,b.x,0)}
  // Milk on a balloon, too high for an ordinary jump
  for(const m of P.balloons)if(!m.gone&&c.y>88&&Math.abs(c.x-m.x)<56){m.gone=1;G.bowls.push({x:m.x,z:BIN.d+floorAt(30)});say(G,'pop',{x:m.x,z:0,y:190})}}

// ---------- Things that fly ----------
const throwAt=(G,x,z,y,k,lead=14)=>{const c=G.cat;now(G).junk.push({x,z0:z,y0:y,tx:mid(c.x+c.vx*lead,G.cam+40,G.cam+VIEW-40),z:Math.max(BIN.d+4,c.z),f:0,k});say(G,'toss')};
function junkStep(G){const P=now(G);for(const q of P.junk)if(++q.f===FLIGHT){const c=G.cat;say(G,'splat',{x:q.tx,z:q.z,y:0,s:q.k});if(Math.abs(c.x-q.tx)<50&&Math.abs(c.z-q.z)<24&&c.y<46)wound(G,7,q.tx);
    for(const f of G.foes)if(upFor(G,f)&&f.y<40&&Math.abs(f.x-q.tx)<46&&Math.abs(f.z-q.z)<22)harm(G,f,8,Math.sign(f.x-q.tx||1)*4,1)}
  P.junk=P.junk.filter(q=>q.f<FLIGHT+34)}

// ---------- Somebody in a dumpster ----------
// He stays a foe the whole time, so the fight goes on until he is out. The dumpster's drawing shows him
function lurk(G,f){const F=FOES[f.k],c=G.cat;
  if(!f.bin){const free=now(G).bins.filter(b=>!b.who&&!b.roll&&Math.abs(b.x-G.L.waves[G.wave].x)<420).sort((a,b)=>(b.x-a.x)*f.face*-1);f.bin=free[0];f.bin.who=f;f.mode='hide';f.f=0;f.wait=40+G.rand()*70}
  const b=f.bin,set=m=>{f.mode=m;f.f=0};f.x=mid(c.x,b.x-54,b.x+54);f.z=BIN.d-2;f.y=f.vy=f.vx=0;f.st='come';f.face=c.x<b.x?-1:1;
  if(f.mode==='hide'){if(f.f>f.wait&&!G.over){set('rattle');say(G,'rattle')}}
  else if(f.mode==='rattle'){b.shake=6;if(f.f>=RATTLE){set('up');b.open=1;say(G,'lid')}}
  else{if(f.f===44)throwAt(G,b.x,8,BIN.h+30,Math.floor(G.rand()*4));if(f.f>128){set('hide');shut(G,b,3);f.wait=70+G.rand()*60;say(G,'lid')}}
  return true}
// While the lid is down, nothing gets through
function lidBlocks(G,f){if(f.mode==='up'){slam(G,f);return true}if(f.bin)f.bin.shake=8;say(G,'tink',{x:f.x,z:f.z,y:50});return true}
for(const who of['mouse','rat','gerbil','spider'])FOES['bin'+who]={...FOES[who],who,size:.01,wide:20,bug:0,no:'Occupied!',step:lurk,block:lidBlocks};

// ---------- Moths ----------
// They circle just too high for a swipe from the ground. Jump, or wait until one has dived
const HOVER=93;
FOES.moth={hp:16,speed:2.4,dmg:8,windup:42,lunge:0,rest:74,size:1.15,h:46,bug:1,
step(G,f,walk){const c=G.cat;
  if(f.st==='flee'){f.vx=(f.x<c.x?-1:1)*5;f.y+=4;f.vy=0;if(f.f>45)f.gone=1;return true}
  if(!['come','wind','lunge'].includes(f.st))return false;
  f.vy=0;if(f.st!=='lunge')f.y+=(HOVER-f.y)*.07;
  if(f.st==='come'){f.face=Math.sign(c.x-f.x)||1;walk(c.x+Math.cos(G.t*.021+f.off)*150,mid(c.z+Math.sin(G.t*.03+f.off)*50,6,DEPTH-6),FOES.moth.speed);
    if(f.cool<=0&&!G.over&&f.y>80&&f.x>G.cam+40&&f.x<G.cam+VIEW-40&&Math.abs(c.x-f.x)<230&&!G.foes.some(o=>o!==f&&o.k==='moth'&&['wind','lunge'].includes(o.st))){f.st='wind';f.f=0;f.vx=0;say(G,'warn',{x:f.x,z:f.z,y:140})}}
  else if(f.st==='wind'){f.vx=0;if(f.f>=42){f.st='lunge';f.f=0;f.hitOnce=0;f.dx=mid((c.x-f.x)/26,-9,9);f.dz=(c.z-f.z)/26;say(G,'flutter')}}
  else{f.vx=f.dx;f.z+=f.dz;f.y=HOVER*(1-f.f/26);if(!f.hitOnce&&Math.abs(c.x-f.x)<40&&Math.abs(c.z-f.z)<20&&Math.abs(c.y-f.y)<44&&wound(G,8,f.x))f.hitOnce=1;if(f.f>=26){f.y=0;f.st='rest';f.f=0}}
  return true}};

// ---------- Dumpsters that got away ----------
// Like Bessie, they flatten everybody in their lane, but Dot can land on them
function rollers(G){const P=now(G),c=G.cat;
  if(G.locked&&!G.over&&G.L.waves[G.wave]?.hill&&G.foes.length&&--P.next<=0){P.next=270;P.rolls.push({x:G.cam+VIEW+110,z:mid(c.z-BIN.d/2,BIN.d,DEPTH-BIN.d),v:-8.4,f:0,hit:[]});say(G,'runaway')}
  for(const r of P.rolls){if(++r.f<WARN){r.x=r.v<0?G.cam+VIEW+110:G.cam-110;continue}r.x+=r.v;runOver(G,r,14)}
  P.rolls=P.rolls.filter(r=>r.v<0?r.x>G.cam-160:r.x<G.cam+VIEW+160)}
// True if Dot has just landed on it
function runOver(G,r,dmg){const c=G.cat,from=c.y-c.vy-.56;
  for(const f of G.foes)if(upFor(G,f)&&f.y<50&&!r.hit.includes(f.id)&&over(f,r.x,r.z,4)){r.hit.push(f.id);harm(G,f,16,Math.sign(r.v||1)*7,1)}
  if(c.vy<0&&c.y>0&&c.y<=BIN.h&&from>=BIN.h-6&&c.st!=='down'&&over(c,r.x,r.z,16)){bounce(G,r.x,r.z);r.sag=12;return true}
  if(over(c,r.x,r.z,2)&&c.y<BIN.h-14)wound(G,dmg,r.x-Math.sign(r.v));return false}

// ---------- Epicurus ----------
// Three rounds, one for each of his hearts. 1: he pops out of three dumpsters. 2: he drops blocks from high up on his screens, where only a bounce gets Dot. 3: he drives the Garden itself
const PERCH=[4770,5030],TOPS=98,NEED=[3,2,2];
// Each piece is a list of squares: how far along, how high
const PIECES=[[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[2,1]],[[0,0],[1,0],[1,1],[2,1]]];
const goInto=(b,st)=>{b.st=st;b.f=0};
const EPICURUS={
make(G){const b={k:'epicurus',st:'ready',f:0,x:4900,z:BIN.d+14,y:0,face:-1,vx:0,shake:0,round:1,hits:0,passes:0,side:1,blocks:[],bin:null,fake:null,up:0};b.home=now(G).bins.filter(q=>Math.abs(q.x-4900)<300);b.bin=b.home[1];say(G,'round',{n:1});return b},
// He got hit. Enough of those, and he loses a heart
struck(G,b,x,z){b.hits++;b.shake=10;G.stop=7;const n=b.hits,last=n>=NEED[b.round-1];say(G,'combo',{x,z,y:150,n,last});if(last){G.love++;say(G,'heart',{x,z,y:190,n:G.love})}return last},
// Dot landed on dumpster q
lid(G,q){const b=G.boss;if(b.round!==1)return;if(q===b.bin&&(b.st==='rattle'||b.st==='up'))EPICURUS.whack(G,b);else if(q===b.fake&&b.st==='up'){b.fake=null;say(G,'wrong',{x:q.x,z:BIN.d,y:120})}},
whack(G,b){const last=EPICURUS.struck(G,b,b.bin.x,BIN.d);shut(G,b.bin,12);if(b.fake){shut(G,b.fake,3);b.fake=null}if(last){Object.assign(b,{x:b.bin.x,z:BIN.d+14,y:BIN.h,vy:6,bin:null});goInto(b,'hurt')}else goInto(b,'bonk')},
strike(G,c,m){const b=G.boss;if(c.hit.includes('boss'))return;const near=(x,z,room=54)=>inReach({x:mid(c.x,x-room,x+room),z},c,m),hit=()=>c.hit.push('boss');
  if(b.round===1&&b.st==='up'){if(near(b.bin.x,BIN.d)){hit();EPICURUS.whack(G,b)}else if(b.fake&&near(b.fake.x,BIN.d)){hit();shut(G,b.fake,8);say(G,'wrong',{x:b.fake.x,z:BIN.d,y:120});b.fake=null}}
  else if(b.st==='perch'&&c.y>44&&Math.abs(b.x-c.x)<m.reach-8&&c.z<floorAt(70)){hit();EPICURUS.knockOff(G,b)}
  else if(b.st==='stall'&&near(b.x,b.z+BIN.d)){hit();EPICURUS.crash(G,b)}},
knockOff(G,b){EPICURUS.struck(G,b,b.x,0);b.blocks=b.blocks.filter(q=>q.f>=DROP);Object.assign(b,{y:TOPS,vy:4,z:12});goInto(b,'hurt')},
// Hit in his car. The second time he presses pause, moves away, and finds out what pausing does to a battery
crash(G,b){if(b.hits===1&&!b.dead){b.from=b.x;b.x=G.cat.x<G.cam+VIEW/2?G.cam+VIEW*.8:G.cam+VIEW*.2;b.dead=1;G.stop=PAUSE;goInto(b,'paused');now(G).rolls=[];say(G,'pause');return}
  if(EPICURUS.struck(G,b,b.x,b.z)){b.car={x:b.x,z:b.z};Object.assign(b,{z:mid(b.z+BIN.d+10,0,DEPTH-8),y:BIN.h,vy:6});goInto(b,'hurt')}else goInto(b,'dazed')},
next(G,b){b.round++;b.hits=0;b.passes=0;goInto(b,'ready');rush(G,G.L.rushes[b.round-2]);say(G,'round',{n:b.round})},
step(G){if(G.over)return;const b=G.boss,c=G.cat;b.f++;b.need=NEED[b.round-1];if(b.shake>0)b.shake--;
  for(const q of b.blocks)if(++q.f===DROP){say(G,'block',{x:q.x+q.n*CELL/2,z:q.z,y:0});if(Math.abs(c.x-q.x-q.n*CELL/2)<q.n*CELL/2+12&&Math.abs(c.z-q.z)<26&&c.y<54)wound(G,9,c.x-c.face)}
  b.blocks=b.blocks.filter(q=>q.f<DROP+GONE);if(b.st==='end')return;
  if(G.t%10===0)say(G,'chip',{n:G.t/10,r:b.round});
  const target=b.st==='up'||b.st==='ready'&&b.round===1?1:0;b.up+=(target-b.up)*.2;ACTS[b.st]?.(G,b,c);
  if(b.y>0||b.vy>0){b.vy=(b.vy||0)-.45;b.y=Math.max(0,b.y+b.vy);if(!b.y)b.vy=0}}};
// What he does in each state
const ACTS={
ready(G,b,c){if(b.round===1)b.bin.open=1;b.face=b.x>c.x?-1:1;if(b.round===3&&b.f>30&&b.f<96){b.face=1;b.x+=(G.cam+VIEW+90-b.x)/(97-b.f)}if(b.f<96)return;if(b.round===1){b.bin.open=0;b.bin=null;goInto(b,'hide')}else if(b.round===2){b.x0=b.x;b.x=PERCH[b.x>4900?1:0];goInto(b,'climb')}else{b.side=1;b.y=0;goInto(b,'line');say(G,'rev')}},
hide(G,b,c){b.bin=null;if(b.f<40)return;const far=b.home.filter(q=>Math.abs(q.x-c.x)>90&&q!==b.last&&!q.who),spots=far.length?far:b.home;b.bin=spots[Math.floor(G.rand()*spots.length)];b.last=b.bin;
  const others=b.home.filter(q=>q!==b.bin);b.fake=b.hits?others[Math.floor(G.rand()*others.length)]:null;goInto(b,'rattle');say(G,'rattle')},
rattle(G,b){b.bin.shake=6;if(b.fake)b.fake.shake=6;if(b.f>=RATTLE){b.bin.open=1;if(b.fake)b.fake.open=1;goInto(b,'up');say(G,'lid')}},
up(G,b,c){b.face=b.bin.x>c.x?-1:1;if(b.f===46||b.f===82&&b.hits)throwAt(G,b.bin.x,8,BIN.h+60,4+b.f%3);if(b.f>168-b.hits*14){shut(G,b.bin,3);if(b.fake)shut(G,b.fake,3);b.fake=null;goInto(b,'hide');say(G,'lid')}},
bonk(G,b){if(b.f>50)goInto(b,'hide')},
hurt(G,b){if(b.f<74)return;if(G.love>=LOVE){goInto(b,'end');giveUp(G)}else if(b.hits>=NEED[b.round-1])EPICURUS.next(G,b);else{b.x0=b.x;b.x=PERCH[b.x===PERCH[0]?1:0];goInto(b,'climb')}},
climb(G,b){if(b.f>=44){b.y=0;b.wait=30;goInto(b,'perch')}},
perch(G,b,c){b.face=b.x>c.x?-1:1;if(c.boing&&c.y>64&&Math.abs(c.x-b.x)<62&&c.z<floorAt(60)){EPICURUS.knockOff(G,b);return}
  if(--b.wait>0)return;b.wait=b.hits?86:112;const drop=(x,z)=>{const s=PIECES[Math.floor(G.rand()*PIECES.length)],n=Math.max(...s.map(q=>q[0]))+1;b.blocks.push({x:mid(Math.round((x-n*CELL/2)/CELL)*CELL,G.cam+20,G.cam+VIEW-20-n*CELL),z:mid(z,BIN.d+22,DEPTH-10),n,s,col:Math.floor(G.rand()*5),f:0})};
  drop(c.x,c.z);if(b.hits)drop(c.x+(c.x>4900?-1:1)*170,c.z+(c.z>DEPTH/2?-1:1)*floorAt(44));say(G,'drop')},
line(G,b,c){b.x=b.side>0?G.cam+VIEW+26:G.cam-26;if(b.f<30)b.z=mid(c.z-BIN.d/2,BIN.d,DEPTH-BIN.d);if(b.f>=66){goInto(b,'drive');b.hit=[];say(G,'vroom');
    // An empty one comes the other way, if there is room to stand between them
    const lane=b.z>=BIN.d*2.6?BIN.d:b.z+BIN.d*1.6<=DEPTH-BIN.d?DEPTH-BIN.d:0;if(b.hits&&lane)now(G).rolls.push({x:b.side>0?G.cam-110:G.cam+VIEW+110,z:lane,v:b.side*7,f:0,hit:[]})}},
drive(G,b){const v=-b.side*9.4,me={x:b.x+=v,z:b.z,v,hit:b.hit};if(runOver(G,me,12)){EPICURUS.crash(G,b);return}
  // Every third time his engine gives out in the middle
  if(b.passes%3===2&&Math.abs(b.x-G.cam-VIEW/2)<8){goInto(b,'stall');b.passes++;say(G,'stall',{x:b.x,z:b.z,y:130});return}
  if(b.x<G.cam-120||b.x>G.cam+VIEW+120){b.side=-b.side;b.passes++;goInto(b,'line');say(G,'rev')}},
stall(G,b,c){const from=c.y-c.vy-.56;if(c.vy<0&&c.y>0&&c.y<=BIN.h&&from>=BIN.h-6&&over(c,b.x,b.z,12)){bounce(G,b.x,b.z);EPICURUS.crash(G,b);return}
  stepAround(G,c,b.x,b.z);if(!b.dead&&b.f>200){goInto(b,'drive');b.hit=[];b.passes++;say(G,'vroom')}},
// Dot's blow comes in the middle of a step, so this one waits for the freeze to begin
paused(G,b){if(b.f<2)return;goInto(b,'stall');say(G,'battery',{x:b.x,z:b.z,y:140})},
dazed(G,b){if(b.f>56){goInto(b,'drive');b.hit=[];b.passes=0;say(G,'vroom')}}};

// ---------- For the test player ----------
function hint(G){const P=now(G),c=G.cat,b=G.boss,near=(x,z,rx,rz)=>Math.abs(c.x-x)<rx&&Math.abs(c.z-z)<rz;
  const q=P.junk.find(q=>q.f<FLIGHT&&near(q.tx,q.z,64,34));if(q&&!c.boing)return{avoid:{x:q.tx,z:q.z,side:1}};
  const r=P.rolls.find(r=>c.z>r.z-16&&c.z<r.z+BIN.d+16&&(r.f<WARN||(r.x-c.x)*r.v<60));if(r)return{avoid:{x:r.x,z:r.z+BIN.d/2}};
  if(!b||G.love>=LOVE||b.st==='end'){const m=G.foes.find(f=>f.k==='moth'&&f.st==='come'&&near(f.x,f.z,90,20));return m&&G.t%50<3&&c.y<=0?{jump:1,hit:m}:c.y>0&&m?{hit:m}:null}
  const k=b.blocks.find(q=>q.f<DROP&&near(q.x+q.n*CELL/2,q.z,q.n*CELL/2+24,36));if(k&&!c.boing&&c.y<=0)return{avoid:{x:k.x+k.n*CELL/2,z:k.z,side:1}};
  if(['line','drive'].includes(b.st)&&c.z>b.z-18&&c.z<b.z+BIN.d+18&&c.y<=0)return{avoid:{x:b.x,z:b.z+BIN.d/2}};
  if(b.st==='rattle')return{go:{x:b.bin.x,z:BIN.d+20}};if(b.st==='up')return{hit:{x:b.bin.x,z:BIN.d+8}};
  if(b.st==='stall')return{hit:{x:b.x+(c.x<b.x?-60:60),z:mid(b.z+BIN.d+4,0,DEPTH)}};
  if(b.st==='perch'){if(c.boing)return{go:{x:b.x,z:10}};const lid=b.home.reduce((a,q)=>Math.abs(q.x-c.x)+Math.abs(q.x-b.x)<Math.abs(a.x-c.x)+Math.abs(a.x-b.x)?q:a,b.home[1]);if(c.y>0)return{go:{x:lid.x,z:10}};return near(lid.x,BIN.d+10,40,20)?{jump:1,go:{x:lid.x,z:10}}:{go:{x:lid.x,z:BIN.d+12}}}
  return G.foes.length?null:{go:{x:4900,z:DEPTH/2}}}

STAGES.park={giant:1,length:5400,pages:[2,3,2],outro:2,boss:EPICURUS,BIN,FLIGHT,WARN,DROP,GONE,CELL,PAUSE,PERCH,TOPS,NEED,hint,
bowls:[[3290,96],[4500,96]],
// Where every dumpster stands, and what falls out of it
bins:[[440],[800,'milk'],[960,'scrap'],[1350],[1640,'mouse'],[2130,'milk'],[2370,'scrap'],[2830,'scrap'],[3080,'milk'],[3880,'gerbil'],[4130,'scrap'],[4380,'milk'],[4640],[4900],[5160]],
balloons:[[630],[1255],[3690]],
waves:[
{x:480,foes:[['mouse',1],['ant',1]],more:[[['mouse',-1]]]},
{x:1150,foes:[['binmouse',1],['ant',-1]],more:[[['rat',1],['ant',1]]],think:0},
{x:1850,foes:[['moth',1],['gerbil',1]],more:[[['moth',-1],['rat',1]]]},
{x:2600,foes:[['binrat',1],['ant',-1]],more:[[['binspider',-1],['gerbil',1],['ant',1]]]},
{x:3350,foes:[['hamster',1],['ant',-1],['ant',1]],more:[[['mouse',1],['centi',-1]]],hill:1},
{x:4100,foes:[['bingerbil',1],['moth',-1],['spider',1]],more:[[['binrat',-1],['big',1]],[['guinea',1],['moth',-1]]]},
{x:4900,foes:[['mouse',1]],boss:'epicurus',think:1,helpers:3}],
rushes:[[['moth',1],['rat',-1]],[['mouse',-1],['ant',1]]],
make(G){const L=STAGES.park;G.park={bins:L.bins.map(([x,item])=>({x,item:G.got.includes(x)||G.from.includes(x)||FOES[item]&&x<=G.cat.x?'':item,open:0,lift:0,shake:0,sag:0,who:null})),balloons:L.balloons.map(([x])=>({x})),junk:[],rolls:[],next:150}},
step(G,I){lidStep(G,I);junkStep(G);rollers(G)},
// Knocking on a dumpster nobody is in
strike(G,c,m){now(G).bins.forEach((b,i)=>{if(b.who||c.hit.includes('lid'+i)||c.y>50||!inReach({x:mid(c.x,b.x-60,b.x+60),z:BIN.d},c,m)||G.boss&&(b===G.boss.bin||b===G.boss.fake))return;c.hit.push('lid'+i);b.shake=8;say(G,b.item?'clang':'knock',{x:b.x,z:BIN.d,y:60});shakeOut(G,b)})},
resize(G,k){const P=now(G),b=G.boss;for(const q of[...P.junk,...P.rolls,...b?.blocks||[],...b?.car?[b.car]:[]]){q.z*=k;if(q.z0)q.z0*=k}},hint};
})();
