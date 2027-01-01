// The bird feeders. Two gangs who can't stand each other: squirrels throw acorns, and chipmunks carry off seeds. An acorn hits whoever is in its way, and Dot can swipe it back.
// Only rules, like levels.js, so they also run in Node.
"use strict";
(()=>{
// SEAT: how high the roof of a feeder on a pole is
const SEAT=172,EAT=95,AWAY=60,PERCH=3;
const up=f=>!['caught','flee','dizzy','fall'].includes(f.st)&&f.job!=='away';
const by=(a,b,x,z)=>Math.abs(a.x-b.x)<x&&Math.abs(a.z-b.z)<z,far=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const closest=(o,list)=>list.reduce((a,b)=>!a||far(o,b)<far(o,a)?b:a,null);
const spill=(G,x,z)=>G.seeds.push({x:mid(x,G.cam+60,G.cam+VIEW-60),z:mid(z,12,DEPTH-8),by:0,f:0});
// A bird brings Dot some milk
const gift=(G,x,quiet)=>{G.bowls.push({x,z:DEPTH*.55,bird:1});say(G,'thanks',{x,z:DEPTH*.55,y:90,quiet})};
// Anything that flies: x, y, z, how fast, and from = who threw it (an id, 'dot' or 'boss'). seed = a small one that cannot be sent back
const toss=(G,o,x,y,z,tx,tz,speed,more)=>{const t=Math.max(14,Math.hypot(tx-x,tz-z)/speed);G.nuts.push({x,y,z,vx:(tx-x)/t,vy:(34-y)/t,vz:(tz-z)/t,from:o,f:0,s:G.rand(),...more})};

// ---------- Chipmunks ----------
// job: eat = stuffing its cheeks, run = off with them, away = out of the picture. Without seeds they fight squirrels, or Dot
FOES.chipmunk={hp:26,speed:2.9,dmg:9,windup:28,lunge:7,rest:46,size:1.2,h:50,
block(G,f){if(f.full){f.full=0;spill(G,f.x,f.z);say(G,'drop',{x:f.x,z:f.z,y:40})}f.job='';return false},
step(G,f,walk){
  if(f.st==='lunge'&&!f.hitOnce){const o=G.foes.find(o=>o.k==='squirrel'&&up(o)&&o.y<30&&by(f,o,46,22));if(o){f.hitOnce=1;harm(G,o,9,f.face*5,1)}}
  if(f.st!=='come')return false;
  if(f.job==='away'){f.vx=0;f.x=f.side>0?G.cam+VIEW+130:G.cam-130;if(--f.wait<=0)f.job='';return true}
  if(f.job==='run'){f.face=f.side;f.vx=f.side*3.1;if(f.x<G.cam-80||f.x>G.cam+VIEW+80){f.full=0;f.job='away';f.wait=AWAY;G.lost++;say(G,'stolen')}return true}
  if(f.job==='eat'){f.vx=0;if(++f.n%18===1)say(G,'munch');if(f.n>=EAT){f.pile.gone=1;f.full=1;f.job='run';f.side=G.cat.x<f.x?1:-1}return true}
  const pile=closest(f,G.seeds.filter(s=>!s.gone&&s.x>G.cam+20&&s.x<G.cam+VIEW-20&&!G.foes.some(o=>o!==f&&o.job==='eat'&&o.pile===s)));
  if(pile&&!G.over){walk(pile.x,pile.z,3.2);f.face=Math.sign(pile.x-f.x)||1;if(far(f,pile)<8){f.job='eat';f.n=0;f.pile=pile}return true}
  const foe=closest(f,G.foes.filter(o=>o.k==='squirrel'&&up(o)&&o.y<30&&o.x>G.cam&&o.x<G.cam+VIEW));
  if(!foe||far(f,foe)>far(f,G.cat))return false;
  f.face=Math.sign(foe.x-f.x)||1;walk(foe.x-f.face*82,foe.z,f.speed||2.9);
  if(f.cool<=0&&Math.abs(Math.abs(foe.x-f.x)-82)<22&&Math.abs(foe.z-f.z)<12&&f.x>G.cam+30&&f.x<G.cam+VIEW-30){f.st='wind';f.f=0;f.vx=0;say(G,'warn',{x:f.x,z:f.z,y:50})}
  return true}};

// ---------- Squirrels ----------
// They keep their distance and throw at Dot, or at a chipmunk. Some sit on a feeder, where Dot cannot reach them until he swipes the pole
FOES.squirrel={hp:36,speed:2.6,dmg:9,windup:46,lunge:0,rest:54,size:1.3,h:60,
block(G,f){f.perch=null;return false},
step(G,f,walk){
  if(f.hat===PERCH){f.hat=0;f.perch=closest({x:f.x,z:f.z},G.poles.filter(p=>p.x>G.cam+20&&p.x<G.cam+VIEW-20&&!G.foes.some(o=>o.perch===p)))}
  // Turning the phone can leave its pole outside the picture. Then it jumps down
  if(f.perch&&(f.perch.x<G.cam+20||f.perch.x>G.cam+VIEW-20))f.perch=null;
  const p=f.perch,seat=p&&f.x===p.x;
  // Gravity pulls after this, so this much holds it where it is
  const hold=y=>{f.y=y-.45;f.vy=.45};
  if(seat){f.z=p.z+.5;if(f.st==='rest'||f.st==='wind')hold(SEAT)}
  if(f.st!=='come'&&f.st!=='wind')return false;
  const mark=G.foes.find(o=>o.id===f.mark&&up(o))||G.cat,dx=mark.x-f.x;
  if(f.st==='wind'){f.vx=0;if(f.f<30){f.face=Math.sign(dx)||1;f.aim={x:mark.x,z:mark.z}}
    if(f.f>=46){toss(G,f.id,f.x+f.face*24,f.y+54,f.z,f.aim.x,f.aim.z,8);f.st='rest';f.f=0;f.mark=0;say(G,'toss')}return true}
  if(p&&!seat){if(Math.abs(p.x-f.x)<4&&Math.abs(p.z-f.z)<5){f.x=p.x;f.vx=0}else{walk(p.x,p.z,3.4);f.face=Math.sign(p.x-f.x)||1}return true}
  if(seat&&f.y<SEAT-4){f.vx=0;hold(f.y+4.5);return true}
  if(seat)hold(SEAT);
  // Now and then a chipmunk is more annoying than a cat
  if(f.f%50===1&&!f.mark&&G.rand()<.5)f.mark=closest(f,G.foes.filter(o=>o.k==='chipmunk'&&up(o)&&o.x>G.cam+30&&o.x<G.cam+VIEW-30))?.id||0;
  f.face=Math.sign(dx)||1;if(seat)f.vx=0;else{let side=f.x<mark.x?-1:1;if(mark.x+side*250<G.cam+40||mark.x+side*250>G.cam+VIEW-40)side=-side;walk(mark.x+side*250,mid(mark.z,8,DEPTH-8),f.speed||2.6)}
  if(f.cool<=0&&!G.over&&(seat||Math.abs(mark.z-f.z)<18&&Math.abs(dx)>110)&&f.x>G.cam+30&&f.x<G.cam+VIEW-30&&G.foes.filter(o=>o.k==='squirrel'&&o.st==='wind').length<2){f.st='wind';f.f=0;f.aim={x:mark.x,z:mark.z};say(G,'warn',{x:f.x,z:f.z,y:f.y+60})}
  return true}};

// ---------- What flies ----------
function nutStep(G,n){if(n.gone)return;n.f++;if(n.done){if(++n.done>22)n.gone=1;return}n.x+=n.vx;n.y+=n.vy;n.z+=n.vz;const c=G.cat,b=G.boss,hit=()=>{n.gone=1;say(G,n.seed?'tick':'clonk',{x:n.x,z:n.z,y:n.y,mine:n.from==='dot'})};
  if(n.x<G.cam-60||n.x>G.cam+VIEW+60||n.f>240){n.gone=1;return}
  if(n.from!=='dot'&&by(n,c,28,18)&&n.y>c.y-8&&n.y<c.y+96&&wound(G,n.seed?7:n.big?14:11,n.x-n.vx*4)){hit();return}
  if(n.from==='dot'&&b&&b.st!=='end'&&Math.abs(n.x-b.x)<62&&Math.abs(n.z-b.z)<40&&n.y>b.y-10){hit();G.L.boss.bonk(G,Math.sign(n.vx)||1);return}
  const f=G.foes.find(f=>f.id!==n.from&&up(f)&&by(n,f,32+(FOES[f.k].wide||0),20)&&Math.abs(n.y-f.y-32)<46);
  if(f){hit();harm(G,f,n.seed?4:n.from==='dot'?24:12,Math.sign(n.vx||1)*(n.seed?1:5),!n.seed);return}
  if(n.y<=5){n.y=5;n.done=1}}
// Back to whoever threw it
function bat(G,n,face){const o=n.from==='boss'?G.boss&&{x:G.boss.x,z:G.boss.z,y:G.boss.y+80}:G.foes.find(f=>f.id===n.from&&!out(f)),to=o||{x:n.x+face*400,z:n.z,y:0},t=Math.max(8,Math.hypot(to.x-n.x,to.z-n.z)/12.5);
  Object.assign(n,{from:'dot',f:0,vx:(to.x-n.x)/t,vz:(to.z-n.z)/t,vy:(to.y+32-n.y)/t});G.stop=3;say(G,'bat',{x:n.x,z:n.z,y:n.y})}

// ---------- Chestnut ----------
// Every new movement starts from the angle he hangs at (from), so that nothing jumps.
// Round 1: he sprays seeds until his cheeks are empty. Then every push makes his feeder swing, and Dot has to push it again when it comes back.
// Round 2: the rope is wound up and he hangs too high, but the big nuts he throws can go back to him.
// Round 3: the branch breaks, his feet reach the ground, and he runs. He never looks where he is going, so Dot gets a pole in his way.
const HANG=22,HIGH=78,ROPE=330,BEAT=Math.PI*2/104,PUSHES=3,NUTS=3,CRASHES=2;
const CHESTNUT={
make:G=>({k:'chestnut',st:'walk',f:0,home:G.L.waves[G.wave].x,x:G.L.waves[G.wave].x,z:DEPTH*.5,y:HANG,lift:HANG,face:-1,a:0,va:0,wait:60,hits:0,n:0,left:3,sore:0,shake:0,aim:DEPTH/2}),
strike(G,c,m){const b=G.boss;if(b.st==='end'||b.st==='hurt'||c.hit.includes('boss')||b.sore>0)return;
  // Out of reach in round 2, except for a good jump
  const high=G.love===1;if(high){const dx=(b.x-c.x)*c.face;if(c.y<34||dx<(m.both?-m.reach:-24)||dx>m.reach||Math.abs(b.z-c.z)>m.z+8)return}else if(!inReach(b,c,G.love?m:{...m,reach:m.reach+40,z:(m.z+8)*DEPTH/130}))return;
  c.hit.push('boss');b.shake=8;if(high){this.bonk(G,c.face);return}
  if(b.st!=='stuck'){say(G,'mine',{x:b.x,z:b.z,y:150});return}
  b.hits++;b.f=0;G.stop=5;say(G,'hit',{x:b.x,z:b.z,y:80,big:1});
  if(G.love===2){b.st='hurt';b.dx=c.face*5;if(b.hits>=CRASHES)G.love++;say(G,'shell',{n:b.hits,x:b.x,z:b.z,y:150});return}
  b.sore=16;b.dir=c.face;if(b.hits>=PUSHES){b.hits=0;b.st='hurt';b.from=b.a;G.love++;say(G,'loop')}else{b.va=c.face*(.42+b.hits*.14)*BEAT;say(G,'push',{n:b.hits,x:b.x,z:b.z,y:150})}},
// One of his own nuts comes back
bonk(G,dir){const b=G.boss;if(G.love!==1||b.st==='hurt'||b.sore>0)return;b.sore=40;b.shake=12;b.hits++;b.dir=dir;b.kick=26;G.stop=6;if(b.hits>=NUTS){b.hits=0;b.st='hurt';b.f=0;b.from=b.a;G.love++;say(G,'creak')}else say(G,'nutted',{n:b.hits,x:b.x,z:b.z,y:170})},
step(G){if(G.over)return;const b=G.boss,c=G.cat,k=DEPTH/130;b.f++;if(b.shake>0)b.shake--;if(b.sore>0)b.sore--;if(b.kick>0)b.kick--;
  const dx=c.x-b.x,dz=c.z-b.z,set=(st,wait)=>{b.st=st;b.f=0;if(wait)b.wait=wait},L=G.cam+76,R=G.cam+VIEW-76;
  const hang=()=>{const r=ROPE+HANG-b.lift;b.x=b.home+Math.sin(b.a)*r;b.y=b.lift+(1-Math.cos(b.a))*r;b.z=DEPTH/2},swing=(slow=.995)=>{b.va=(b.va-BEAT*BEAT*Math.sin(b.a))*slow;b.a+=b.va;hang()};
  const spit=()=>toss(G,'boss',b.x+b.face*36,b.y+112,b.z,Math.sign(dx)===b.face&&Math.abs(dx)>90?c.x:b.x+b.face*130,b.aim,8.5,{seed:1});
  const follow=()=>{b.aim+=mid(c.z-b.aim,-1.15*k,1.15*k)};
  if(b.st==='end'){return}
  if(G.love===0){
    if(b.st==='walk'){swing(.96);b.face=Math.sign(dx)||1;if(b.f>b.wait&&Math.abs(b.a)<.08){set('wind');say(G,'cheeks',{x:b.x,z:b.z,y:170})}}
    else if(b.st==='wind'){swing(.95);if(b.f<34){b.face=Math.sign(dx)||1;b.aim=c.z}if(b.f>=50)set('hit')}
    else if(b.st==='hit'){swing(.95);follow();if(b.f%5===0){spit();say(G,'spray')}if(b.f>66){set('stuck');say(G,'empty',{x:b.x,z:b.z,y:170})}}
    // Empty cheeks. It bumps into Dot if he stands there and only watches
    else{const was=b.x;swing();if(b.sore<=0&&Math.abs(b.va)>.014&&Math.sign(b.x-was)===Math.sign(dx)&&Math.abs(dx)<46&&Math.abs(dz)<26&&c.y<120&&wound(G,5,b.x))b.va*=-.3;if(b.f>220)set('walk',40)}
    return}
  if(G.love===1){
    if(b.st==='hurt'){const q=Math.min(1,b.f/88);b.lift=HANG+(HIGH-HANG)*mid((b.f-84)/40,0,1);b.a=q<1?b.from+(b.dir*Math.PI*2-b.from)*q*q*(3-2*q):0;hang();if(b.f>130){b.a=0;set('walk',50);rush(G,G.L.rushes[0]);say(G,'high');gift(G,b.home-b.dir*170,1)}return}
    b.sway=Math.min(1,(b.sway||0)+.015);b.a=Math.sin(G.t*.03)*.14*b.sway+(b.kick>0?Math.sin(b.kick/26*Math.PI)*.4*(b.dir||1):0);hang();
    if(b.st==='walk'){b.face=Math.sign(dx)||1;if(b.f>b.wait){b.big=++b.n%3!==0;set('wind');say(G,'warn',{x:b.x,z:b.z,y:b.y+150})}}
    else if(b.st==='wind'){if(b.f<32){b.face=Math.sign(dx)||1;b.aim=c.z;b.aimX=c.x}if(b.f>=48){set('hit');if(b.big){toss(G,'boss',b.x+b.face*30,b.y+112,b.z,b.aimX,b.aim,b.hits?5.6:4.5,{big:1});say(G,b.n===1?'firstnut':'toss')}}}
    else if(b.st==='hit'){if(!b.big){follow();if(b.f%5===0){spit();say(G,'spray')}}if(b.f>(b.big?24:50))set('walk',34)}
    return}
  // The branch gives in
  if(!b.loose){if(b.f<64){b.a=b.from*Math.max(0,1-b.f/30)+Math.sin(b.f*.5)*.05*b.f/64;hang();return}if(b.f===64)say(G,'snap');b.a=0;b.y=Math.max(0,b.y-(b.f-60)*1.1);if(!b.y){b.loose=1;b.lift=0;set('hurt');say(G,'slam',{x:b.x,z:b.z,y:0});if(Math.abs(dx)<84&&Math.abs(dz)<34&&c.y<30)wound(G,9,b.x)}return}
  if(b.st==='hurt'){b.x+=b.dx||0;b.dx=(b.dx||0)*.9;if(b.f>72){if(G.love>=LOVE){set('end');G.nuts=[];giveUp(G)}else{if(!b.ran){b.ran=1;rush(G,G.L.rushes[1]);say(G,'legs')}set('walk',46);b.left=3}}}
  else if(b.st==='walk'){let s=dx>0?-1:1;if(c.x+s*340<L||c.x+s*340>R)s=c.x-L>R-c.x?-1:1;const tx=mid(c.x+s*340,L,R),ax=tx-b.x,az=DEPTH/2-b.z,d=Math.hypot(ax,az);b.moving=d>5;if(b.moving){b.x+=ax/d*4;b.z+=az/d*4;b.face=Math.sign(ax)||1}else b.face=Math.sign(dx)||1;if(b.f>b.wait&&Math.abs(dx)>150){set('wind');say(G,'warn',{x:b.x,z:b.z,y:150})}}
  else if(b.st==='wind'){if(b.f<34){const d=Math.hypot(dx,dz)||1;b.vx=dx/d;b.vz=dz/d;b.face=Math.sign(dx)||1}if(b.f>=50){set('hit');say(G,'dash')}}
  else if(b.st==='hit'){b.x+=b.vx*10;b.z=mid(b.z+b.vz*10,6,DEPTH-6);if(by(b,c,50,24)&&c.y<90)wound(G,15,b.x);for(const f of G.foes)if(up(f)&&!under(f)&&f.y<60&&by(b,f,50,24))harm(G,f,10,b.vx*7,1);
    const p=b.f>6&&G.poles.find(p=>by(b,p,40,22));if(p){shakePole(G,p,Math.sign(b.vx)||1);set('stuck');b.pole=1;say(G,'crash',{x:p.x,z:p.z,y:90})}
    // After three misses he trips over his own feet, so nobody has to know about the poles
    else if(b.x<=L||b.x>=R||b.f>150){if(--b.left<=0){set('stuck');say(G,'trip',{x:b.x,z:b.z,y:120})}else set('walk',26)}}
  else if(b.st==='stuck'&&b.f>180){set('walk',30);b.left=3}
  b.x=mid(b.x,G.cam+60,G.cam+VIEW-60);b.z=mid(b.z,6,DEPTH-6)}};

// ---------- Feeders on poles ----------
// The first swipe spills the seeds, which chipmunks come running for. Whoever sits on it falls off
function shakePole(G,p,dir){p.shake=46;p.dir=dir;say(G,'pole',{x:p.x,z:p.z,y:120});if(!p.spilt){p.spilt=1;spill(G,p.x+dir*46,p.z+14)}const f=G.foes.find(f=>f.perch===p&&f.x===p.x&&f.y>20);if(f)harm(G,f,14,dir*3,1)}

const W=[
{x:480,foes:[['squirrel',1]],more:[[['ant',1],['ant',-1]]]},
{x:1150,foes:[['chipmunk',1],['ant',-1]],more:[[['chipmunk',-1],['spider',1]]],seeds:[[-60,40],[130,95]]},
{x:1850,foes:[['squirrel',1],['chipmunk',-1]],more:[[['ant',1],['spider',-1],['ant',-1]]],seeds:[[20,70]],think:0},
{x:2600,foes:[['squirrel',1,PERCH],['ant',-1]],more:[[['centi',-1],['ant',1]]]},
{x:3350,foes:[['chipmunk',1],['snake',1],['chipmunk',-1]],more:[[['ant',1],['ant',-1],['spider',1]]],seeds:[[-190,90],[0,36],[190,84]]},
{x:4100,foes:[['squirrel',1,PERCH],['squirrel',-1,PERCH],['chipmunk',1]],more:[[['ant',1],['spider',-1]],[['chipmunk',-1],['big',1],['ant',-1]]],seeds:[[0,80]]},
{x:4900,foes:[['ant',-1]],boss:'chestnut',think:1,helpers:0,seeds:[[-260,100]]}];
STAGES.feeders={length:5400,pages:[2,3,3],outro:2,boss:CHESTNUT,waves:W,
bowls:[[2310,70],[3760,50],[4480,90]],
crates:[[860,30,'milk'],[1560,100,''],[3060,96,'milk'],[4560,36,'milk'],[820,100,''],[1600,24,'chipmunk'],[2240,24,''],[3000,26,'mouse'],[3700,100,''],[4480,24,'']],
poles:[[2560,40],[3910,34],[4290,92],[4700,34],[5100,94]],
rushes:[[['chipmunk',1],['ant',-1]],[['squirrel',1]]],
make(G){const k=DEPTH/130;G.nuts=[];G.lost=0;G.lostAt=0;G.was=G.wave;G.poles=this.poles.map(([x,z])=>({x,z:z*k,shake:0}));G.seeds=W.flatMap((w,i)=>i<G.wave?[]:(w.seeds||[]).map(([x,z])=>({x:w.x+x,z:z*k,by:0,f:0})))},
step(G){for(const p of G.poles)if(p.shake>0)p.shake--;for(const s of G.seeds)s.f++;for(const n of G.nuts)nutStep(G,n);G.nuts=G.nuts.filter(n=>!n.gone);G.seeds=G.seeds.filter(s=>!s.gone);
  // When nothing was stolen in a fight about seeds, a bird brings Dot some milk
  if(G.wave!==G.was){if(W[G.was]?.seeds&&G.lost===G.lostAt&&W[G.wave]){gift(G,G.cat.x+190)}G.was=G.wave;G.lostAt=G.lost}},
strike(G,c,m){for(const n of G.nuts){if(n.from==='dot'||n.done||n.gone)continue;const dx=(n.x-c.x)*c.face;if(dx<(m.both?-m.reach:-24)||dx>m.reach+24||Math.abs(n.z-c.z)>m.z+4||n.y>c.y+130)continue;if(n.seed)n.gone=1;else bat(G,n,c.face)}
  for(const p of G.poles)if(p.shake<24&&inReach(p,c,m)&&!c.hit.includes(p)){c.hit.push(p);shakePole(G,p,c.face)}},
resize(G,k){for(const o of[...G.nuts,...G.seeds,...G.poles])o.z*=k;for(const n of G.nuts)n.vz*=k;for(const f of G.foes)if(f.aim)f.aim.z*=k;if(G.boss)G.boss.aim*=k},
// For the test player. It sends back about half of what it could, and has to dodge the rest, like most people
hint(G){const c=G.cat,b=G.boss,n=G.nuts.find(n=>!n.done&&n.from!=='dot'&&Math.abs(n.x-c.x)<200&&(n.x-c.x)*n.vx<0&&Math.abs(n.z+n.vz*Math.abs((n.x-c.x)/(n.vx||1))-c.z)<30);
  if(n)return n.seed||n.s>.55?{avoid:{x:n.x,z:n.z}}:{hit:{x:Math.abs(n.x-c.x)<128?c.x+Math.sign(n.x-c.x)*60:n.x,z:c.z}};
  if(!b||b.st==='end'||b.st==='hurt')return{};
  if(b.st==='stuck')return{hit:{x:b.x,z:b.z}};
  if(!G.love&&(b.st==='wind'||b.st==='hit')&&Math.abs(b.aim-c.z)<34)return{avoid:{x:b.x,z:b.aim}};
  if(G.love===1&&b.st==='wind'&&b.big&&Math.abs(b.x-c.x)<150)return{go:{x:c.x+b.face*90,z:c.z}};
  if(G.love===2&&b.loose){if(b.st==='hit')return Math.abs(b.z-c.z)<30&&!G.poles.some(p=>(p.x-b.x)*(c.x-p.x)>0&&by(p,c,170,26))?{avoid:{x:b.x,z:b.z}}:{};
    // Behind the pole that is nearest to Dot, seen from Chestnut
    if(b.st==='wind'){const p=closest(c,G.poles.filter(p=>p.x>G.cam&&p.x<G.cam+VIEW&&(p.x-b.x)*b.face>70));if(p){const d=Math.hypot(p.x-b.x,p.z-b.z)||1;return{go:{x:p.x+(p.x-b.x)/d*90,z:mid(p.z+(p.z-b.z)/d*90,4,DEPTH-4)}}}}}
  return{}}};
})();
