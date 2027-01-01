// Poppy's House: the flytraps, Poppy, and Prince the Feared. Only rules, like levels.js, so they also run in Node.
"use strict";
(()=>{
const far=(a,b,x,z)=>Math.abs(a.x-b.x)<x&&Math.abs(a.z-b.z)<z,add=(G,k,x,z,o={})=>{const F=FOES[k],f={id:G.next++,k,x,z,y:0,vx:0,vy:0,face:-1,hp:F.hp,top:F.hp,st:'come',f:0,cool:50+G.rand()*70,off:G.rand()*7,shake:0,...o};G.foes.push(f);return f};

// ---------- Venus flytraps ----------
// They live in a list of their own, G.traps, so that a fight can be over while they are still standing: it is clever to leave them alone and let them eat.
// wait, then wind (the mouth opens), then hit, then rest, or chew if it caught a bug. end = wilted. pot = grows back, for the last fight
const TRAP={hp:44,windup:46,near:92,reach:106,z:24,dmg:12,chew:120,rest:58};
FOES.flytrap={hp:TRAP.hp,h:150,size:1.2,no:'It’s a plant!'};
const newTraps=G=>G.L.traps.map(([x,z,pot])=>({x,z:z*DEPTH/130,pot,hp:TRAP.hp,st:'wait',f:0,face:-1,shake:0,mouth:null}));
const tasty=f=>FOES[f.k].bug&&!out(f)&&f.y<60&&!['leave','court'].includes(f.order);
// Too big to swallow, so it is only bitten
const huge=f=>FOES[f.k].hp>=40;
function trapStep(G,p){const c=G.cat;p.f++;if(p.shake>0)p.shake--;const set=st=>{p.st=st;p.f=0};
  if(p.st==='end'){if(p.pot&&p.f>600){p.hp=TRAP.hp;set('wait')}return}
  if(p.x<G.cam-200||p.x>G.cam+VIEW+200)return;
  const b=G.boss,dot=!G.held&&c.safe<=0&&c.y<60&&c.st!=='down'?[c]:[],prince=b&&['leap','rest'].includes(b.st)?[b]:[],all=[...dot,...prince,...G.foes.filter(tasty)];
  if(p.st==='wait'){const near=all.filter(o=>far(o,p,TRAP.near,TRAP.z)).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];if(near){p.face=Math.sign(near.x-p.x)||p.face;set('wind');say(G,'warn',{x:p.x,z:p.z,y:150})}}
  else if(p.st==='wind'){if(p.f<TRAP.windup)return;set('hit');say(G,'snap',{x:p.x+p.face*80,z:p.z,y:40});
    for(const o of all){const dx=(o.x-p.x)*p.face;if(dx<-16||dx>TRAP.reach||Math.abs(o.z-p.z)>TRAP.z+4)continue;
      if(o===c)wound(G,TRAP.dmg,p.x);
      else if(o===b)bitten(G,b);
      else if(huge(o))harm(G,o,28,p.face*6,1);
      else if(!p.mouth){p.mouth=o.k;o.st='flee';o.gone=1;G.eaten++;say(G,'gulp',{x:o.x,z:o.z,y:60,n:G.eaten})}}}
  else if(p.st==='hit'){if(p.f>16)set(p.mouth?'chew':'rest')}
  // It does not like the taste after all. The bug lands on its feet and runs home
  else if(p.st==='chew'){if(p.f>TRAP.chew){add(G,p.mouth,p.x+p.face*70,p.z,{y:70,vy:4,st:'flee',hp:0});p.mouth=null;say(G,'spit',{x:p.x+p.face*70,z:p.z,y:70});set('rest')}}
  else if(p.f>TRAP.rest)set('wait')}
function hitTraps(G,c,m){for(const p of G.traps){const key='trap'+p.x;if(p.st==='end'||c.hit.includes(key)||!inReach(p,c,m))continue;c.hit.push(key);p.hp-=m.dmg;p.shake=9;G.stop=m.down?5:2;say(G,'hit',{x:p.x,z:p.z,y:70,big:!!m.down});
  if(p.hp<=0){if(p.mouth)add(G,p.mouth,p.x,p.z,{y:50,vy:4,st:'flee',hp:0});p.mouth=null;p.st='end';p.f=0;say(G,'wilt',{x:p.x,z:p.z,y:90})}}}

// ---------- Poppy ----------
// call: somebody is calling, and her lane is pink. run. look: she has spotted Dot, and changes lanes. got: she has him. aww: she has missed him
const CALL=115,GRAB=98,DOLL=600;
const newPoppy=(G,z)=>{const dir=G.rand()<.5?1:-1;return{st:'call',f:0,dir,z:mid(z,24,DEPTH-20),x:dir>0?G.cam-150:G.cam+VIEW+150,looks:G.L.waves[G.wave]?.looks||0,hit:[]}};
function poppyStep(G){const c=G.cat,W=G.L.waves[G.wave];let p=G.poppy;
  if(!p){if(G.locked&&W?.poppy&&--G.poppyIn<=0){G.poppy=newPoppy(G,c.z);say(G,'poppy')}return}
  p.f++;const set=st=>{p.st=st;p.f=0},edge=p.dir>0?G.cam+VIEW+170:G.cam-170,gone=()=>{G.poppy=null;G.poppyIn=560+G.rand()*160};
  if(p.st==='call'){p.x=p.dir>0?G.cam-150:G.cam+VIEW+150;if(p.f>CALL)set('run');return}
  if(p.st==='got'){if(p.f>GRAB){G.held=0;c.safe=80;G.doll=DOLL;p.looks=0;p.done=1;set('run');say(G,'dressed',{x:c.x,z:c.z,y:120})}return}
  if(p.st==='look'){if(p.f===20){p.z=mid(c.z,24,DEPTH-20);p.dir=Math.sign(c.x-p.x)||p.dir}if(p.f>58)set('run');return}
  if(p.st==='aww'){if(p.f>50){p.done=1;set('run')}return}
  p.x+=p.dir*6;if(p.f%16===0)say(G,'patter');
  if(p.prince){if(Math.abs(p.x-G.boss.x)<70){const b=G.boss;b.st='taken';b.f=0;b.face=p.dir;b.x=p.x;G.poppy=null;say(G,'crowned',{x:b.x,z:b.z,y:170})}return}
  // Bugs do not want to be dressed up either
  for(const f of G.foes)if(FOES[f.k].bug&&!p.hit.includes(f.id)&&!out(f)&&f.st!=='fall'&&far(f,p,62,26)){p.hit.push(f.id);harm(G,f,16,p.dir*6,1)}
  if(!p.done&&!G.doll&&c.safe<=0&&!G.over&&c.st!=='down'&&c.y<70&&far(c,p,60,26)){G.held=1;set('got');p.x=mid(p.x,G.cam+90,G.cam+VIEW-90);c.x=p.x;say(G,'grabbed',{x:c.x,z:c.z,y:150});return}
  if(p.looks&&Math.abs(p.x-c.x)<300&&p.x>G.cam+120&&p.x<G.cam+VIEW-120){p.looks--;set('look');say(G,'spotted',{x:p.x,z:p.z,y:200});return}
  if(!p.done&&(p.x-c.x)*p.dir>170&&p.x>G.cam+90&&p.x<G.cam+VIEW-90&&!G.doll){set('aww');say(G,'aww');return}
  if((p.x-edge)*p.dir>0)gone()}
// In doll clothes Dot is slower. Every jump, swipe or pounce loosens them
function dollStep(G){const c=G.cat;
  if(G.held){Object.assign(c,{x:G.poppy.x,z:G.poppy.z,y:0,vx:0,vy:0,vz:0,st:'idle',queue:[],run:0,safe:30});return}
  if(!G.doll)return;if(c.st==='walk'){c.x-=c.vx*.38;c.z=mid(c.z-(c.vz||0)*.38,0,DEPTH)}else if(c.st==='jump')c.x-=c.vx*.25;
  if(c.f===0&&(MOVES[c.st]||c.st==='jump')){G.doll-=82;say(G,'loosen',{x:c.x,z:c.z,y:90})}
  if(--G.doll<=0){G.doll=0;say(G,'undressed',{x:c.x,z:c.z,y:90})}}

// ---------- Prince's bugs ----------
// They do what he says, because they are afraid of him. order: charge = run along a lane, guard = stand between him and Dot, court = stand around him, leave = go home, and none = fight like any other bug
const soldier=(G,f,walk)=>{const b=G.boss,c=G.cat;if(f.st!=='come'||!f.order||!b)return false;
  if(f.order==='charge'){if(--f.wait>0){f.vx=0;f.face=f.dir;return true}f.face=f.dir;f.vx=f.dir*6.4;if(!f.hitOnce&&far(c,f,38,20)&&c.y<30&&wound(G,7,f.x))f.hitOnce=1;if(f.dir>0?f.x>G.cam+VIEW-40:f.x<G.cam+40){if(f.post)f.order='leave';else{f.order='';f.cool=70}}return true}
  if(f.order==='leave'){f.face=f.dir;f.vx=f.dir*6;if(f.x<G.cam-60||f.x>G.cam+VIEW+60)f.gone=1;return true}
  const side=Math.sign(c.x-b.x)||1,[ox,oz]=f.order==='guard'?[side*(74+(f.post>1?34:0)),f.post%2?13:-13]:[[-156,-20],[156,-14],[-134,32],[142,36]][f.post%4];
  walk(b.x+ox,mid(b.z+oz*DEPTH/130,6,DEPTH-6),f.order==='guard'?3.4:3);f.face=f.order==='guard'?side:Math.sign(b.x-f.x)||1;
  if(f.order==='guard'&&f.cool<=0&&far(c,f,92,14)&&b.st!=='wind'){f.st='wind';f.f=0;f.vx=0;say(G,'warn',{x:f.x,z:f.z,y:40})}
  return true};
// In round 3 nobody has to fight them any more
const spared=(G,f)=>{if(!['court','leave'].includes(f.order))return false;f.shake=8;return true};
for(const[k,of]of[['pant','ant'],['pspider','spider'],['pcenti','centi']])FOES[k]={...FOES[of],step:soldier,block:spared,soldier:of,hp:k==='pcenti'?30:FOES[of].hp,dmg:Math.min(9,FOES[of].dmg)};
const soldiers=(G,o)=>G.foes.filter(f=>FOES[f.k].soldier&&!out(f)&&(!o||f.order===o));
// A row runs down one lane, from one side to the other. The first one stays to fight, and the others run on
function sendRow(G,k,n,dir,z){z=mid(z,10,DEPTH-10);for(let i=0;i<n;i++)add(G,k,dir>0?G.cam-20-i*52:G.cam+VIEW+20+i*52,z,{order:'charge',dir,wait:84,face:dir,post:i});G.boss.lanes.push({z,dir,f:0});say(G,'row')}
const callUp=(G,order,list)=>list.forEach(([k],i)=>add(G,k,(i%2?G.cam-50:G.cam+VIEW+50),20+G.rand()*(DEPTH-40),{order,post:i}));

// ---------- Prince ----------
// Round 1: he sits on a tower of toy blocks and sends them. Round 2: he fights behind them. Round 3: he shouts at them, and they leave him one by one. Then Poppy comes
const LAYER=4,STEP=40,HITS=[0,5,4];
// One hit takes him out of what he was doing
function ouch(G,b,push){b.hits++;b.vx=push;b.shake=10;G.stop=7;say(G,'hit',{x:b.x,z:b.z,y:60,big:1});say(G,'prow',{x:b.x,z:b.z,y:120,n:b.hits});
  if(G.love===2){const f=soldiers(G,'court')[0];if(f)goHome(G,f)}
  if(b.hits>=HITS[G.love]){b.hits=0;G.love++;b.st='hurt';say(G,'round',{n:G.love})}else b.st='ouch';b.f=0}
const bitten=(G,b)=>{if(b.st==='ouch'||b.st==='hurt')return;say(G,'yeow',{x:b.x,z:b.z,y:130});ouch(G,b,-b.face*3)};
// Past Dot, and not away from him: he was never the one they feared
const goHome=(G,f)=>{f.order='leave';f.st='come';f.dir=Math.sign(G.cat.x-f.x)||1;say(G,'leave',{x:f.x,z:f.z,y:50})};
const PRINCE_RULES={
make:G=>({k:'prince',st:'throne',f:0,x:G.L.waves[G.wave].x+245,z:.36*DEPTH,y:3*STEP,face:-1,vx:0,blocks:3*LAYER,near:0,swat:0,next:130,sent:0,point:0,lanes:[],hits:0,wait:0,shake:0}),
strike(G,c,m){const b=G.boss;if(c.hit.includes('boss'))return;
  if(b.st==='throne'){if(Math.abs(b.x-c.x)>m.reach+46||(b.x-c.x)*c.face<-40&&!m.both||Math.abs(b.z-c.z)>m.z+12)return;c.hit.push('boss');b.blocks--;b.shake=9;G.stop=3;say(G,'blocks',{x:b.x-c.face*40,z:b.z,y:50});
    if(b.blocks<=0){G.love=1;b.st='hurt';b.f=0;b.vx=0;b.lanes=[];say(G,'tumble',{x:b.x,z:b.z,y:60});say(G,'round',{n:1})}
    else if(b.blocks%LAYER===0){b.y-=STEP;b.near=60;b.next=Math.min(b.next,40);say(G,'layer',{x:b.x,z:b.z,y:20})}return}
  if(!inReach(b,c,m))return;const soft=['rest','scold'].includes(b.st),guard=G.love===1&&soldiers(G,'guard').find(f=>far(f,b,150,60));
  if(!soft&&(guard||!['prowl'].includes(b.st)||G.love===2)){if(['hurt','ouch','taken','end','alone'].includes(b.st))return;c.hit.push('boss');say(G,'shield',{x:b.x,z:b.z,y:120,by:guard?1:0});if(guard&&!c.hit.includes(guard.id)){c.hit.push(guard.id);harm(G,guard,m.dmg,c.face*m.push,m.down)}return}
  c.hit.push('boss');ouch(G,b,c.face*7)},
step(G){if(G.over)return;const b=G.boss,c=G.cat;b.f++;if(b.shake>0)b.shake--;if(b.point>0)b.point--;const dx=c.x-b.x,dz=c.z-b.z,set=st=>{b.st=st;b.f=0},look=()=>b.face=Math.sign(dx)||1;
  for(const l of b.lanes)l.f++;b.lanes=b.lanes.filter(l=>l.f<140);
  // Not 'end' until his last words begin, or the level would be won without them
  if(b.st==='taken'){if(b.f===70){b.st='end';giveUp(G)}return}if(b.st==='end')return;
  if(b.st==='throne')throne(G,b,c,dx,dz);
  else if(b.st==='hurt'){b.y=Math.max(0,b.y-7);b.vx*=.9;b.x+=b.vx;if(b.f>70){if(G.love>=LOVE){set('alone');say(G,'alone')}else{set('prowl');b.wait=90;b.next=420;if(G.love===1){G.bowls.push({x:G.L.waves[G.wave].x-150,z:DEPTH*.6});callUp(G,'guard',G.L.rushes[0]);b.sent=2;say(G,'guards')}else{for(const f of soldiers(G))f.gone=1;callUp(G,'court',G.L.rushes[1]);say(G,'court')}}}}
  // Nobody is left to do what he says. And somebody is calling
  else if(b.st==='alone'){c.safe=59;b.face=Math.floor(b.f/34)%2?1:-1;if(Math.abs(dx)<170)b.x-=(Math.sign(dx)||1)*2;if(b.f===70){const p=G.poppy=newPoppy(G,b.z);p.prince=1;p.z=b.z;say(G,'newkitty')}}
  else if(b.st==='ouch'){b.vx*=.86;b.x+=b.vx;if(b.f>26){set('prowl');b.wait=G.love===2?46:70}}
  else if(b.st==='prowl'){look();const side=dx>0?-1:1;let tx=c.x+side*235;if(tx<G.cam+70||tx>G.cam+VIEW-70)tx=c.x-side*235;const ax=tx-b.x,az=dz,d=Math.hypot(ax,az)||1,s=2.7+G.love*.3;b.moving=d>8;if(b.moving){b.x+=ax/d*Math.min(s,d);b.z+=az/d*Math.min(s,d)*.75}
    if(G.love===1&&--b.next<=0&&b.sent<8&&soldiers(G,'guard').length<2){const have=soldiers(G,'guard')[0];add(G,b.sent%3===2?'pspider':'pant',dx>0?G.cam-50:G.cam+VIEW+50,b.z,{order:'guard',post:have?.post===0?1:0});b.sent++;b.next=330;say(G,'nextup')}
    if(b.f>b.wait&&Math.abs(dz)<14&&Math.abs(dx)<330&&c.st!=='down'){set('wind');say(G,'warn',{x:b.x,z:b.z,y:130})}}
  else if(b.st==='wind'){if(b.f<30)look();if(b.f>=(G.love===2?42:50)){set('leap');b.hit=0;say(G,'pounced')}}
  else if(b.st==='leap'){b.x+=b.face*11;if(!b.hit&&far(c,b,56,24)&&c.y<46&&wound(G,14,b.x))b.hit=1;if(b.f>26)set('rest')}
  else if(b.st==='rest'){if(b.f>(b.hit?54:96))G.love===2&&soldiers(G,'court').length?(set('scold'),say(G,'scold',{x:b.x,z:b.z,y:130})):(set('prowl'),b.wait=60)}
  // He turns his back on Dot to shout at one of his own
  else if(b.st==='scold'){const f=soldiers(G,'court')[0];if(f)b.face=Math.sign(f.x-b.x)||1;if(!f||b.f>150){set('prowl');b.wait=50}}
  b.x=mid(b.x,G.cam+60,G.cam+VIEW-60);b.z=mid(b.z,8,DEPTH-8)}};
function throne(G,b,c,dx,dz){b.face=Math.sign(dx)||-1;
  // Stand at the foot of the tower for too long, and a paw comes down
  const near=(dx/140)**2+(dz/46)**2<1;if(b.swat){b.swat++;if(b.swat===50){say(G,'slam',{x:b.x+b.face*70,z:b.z,y:0});if(near&&c.y<50)wound(G,8,b.x)}if(b.swat>80){b.swat=0;b.near=0}}
  else{b.near=near?b.near+1:Math.max(0,b.near-2);if(b.near>74){b.swat=1;say(G,'warn',{x:b.x,z:b.z,y:b.y+130})}}
  if(--b.next>0||soldiers(G).length>2)return;b.next=330;b.point=60;const n=b.sent++,dir=n%2?1:-1,floor=3-Math.ceil(b.blocks/LAYER);
  if(!floor)sendRow(G,'pant',3,dir,c.z);else if(floor===1){sendRow(G,'pspider',2,dir,c.z)}else{sendRow(G,'pant',2,dir,c.z);sendRow(G,'pant',2,-dir,c.z>DEPTH/2?c.z-DEPTH*.45:c.z+DEPTH*.45)}
  say(G,'send',{n})}

// ---------- The level ----------
// rooms: the front garden, the greenhouse, the playroom, and the throne room behind it. traps: [x, z, 1 if it grows back]. poppy: she runs through this fight. looks: how often she stops to look for Dot
STAGES.garden={giant:1,bold:1,length:10700,pages:[2,3,3],outro:2,boss:PRINCE_RULES,
rooms:[[0,2500],[3000,5300],[5800,8200],[8700,10700]],
doors:[{x:2180,to:3130,on:1,n:'GREENHOUSE'},{x:5040,to:5930,on:1,n:'CAT FLAP'},{x:7960,to:8830,on:1,n:'KEEP OUT'}],
traps:[[770,60],[1240,62],[3540,30],[3890,62],[4330,60],[4690,28],[7470,34],[9390,40,1],[9640,20,1]],
bowls:[[2010,92],[4880,100],[6050,98],[7760,70],[9060,96],[9110,44]],
crates:[[940,104,'milk'],[1690,28,''],[3330,104,'milk'],[4120,30,'milk'],[6110,34,''],[6900,100,'milk'],[9230,30,'milk'],[1000,26,'mouse'],[1750,104,''],[4060,104,''],[4200,104,'gerbil'],[6960,28,''],[7000,70,'mouse']],
waves:[
{x:560,foes:[['ant',1],['ant',1],['ant',1],['mouse',1]]},
{x:1400,foes:[['mouse',1],['spider',1]],more:[[['gerbil',1],['ant',-1]]],poppy:90},
{x:3700,foes:[['ant',1],['ant',1],['guinea',1]],more:[[['spider',-1],['spider',-1]],[['mouse',-1],['centi',1]]]},
{x:4510,foes:[['hamster',1],['snake',-1]],more:[[['ant',1],['ant',1],['ant',1]],[['big',-1],['gerbil',1]]]},
{x:6500,foes:[['mouse',1],['mouse',1],['hamster',-1]],more:[[['spider',1],['centi',-1]]],poppy:150,looks:1},
{x:7300,foes:[['rat',1],['ant',-1],['ant',-1]],more:[[['ant',1],['ant',1],['ant',1],['ant',1]],[['big',-1],['rat',1]]],poppy:260,looks:1},
{x:9700,foes:[],boss:'prince',think:1,helpers:0}],
// Who comes to stand by Prince in round 2 and in round 3
rushes:[[['pspider',1],['pant',-1]],[['pant',1],['pspider',-1],['pcenti',1],['pant',-1]]],
make(G){Object.assign(G,{traps:newTraps(G),eaten:0,poppy:null,poppyIn:1e9,held:0,doll:0,rows:0,shooed:1})},
strike:hitTraps,
resize(G,k){for(const o of[...G.traps,...G.boss?.lanes||[]])o.z*=k;if(G.poppy)G.poppy.z*=k},
step(G){const c=G.cat,W=G.L.waves[G.wave];
  if(G.locked&&G.rows!==G.wave+1){G.rows=G.wave+1;G.poppyIn=W.poppy||1e9}
  // Prince's bugs arrive in a row. The first row walks past the first flytrap
  const fresh=G.foes.filter(f=>!f.seen);if(fresh.length){const z=G.wave?20+G.rand()*(DEPTH-40):G.traps[0].z;for(const f of fresh){f.seen=1;if(FOES[f.k].bug&&!f.order&&f.st==='come'&&!huge(f))f.z=z}}
  for(const p of G.traps)trapStep(G,p);poppyStep(G);dollStep(G);
  if(c.st==='net'&&c.f===12&&G.traps.some(p=>p.st!=='end'&&inReach(p,c,MOVES.net))&&!G.foes.some(f=>f.st==='caught'))say(G,'nobug',{x:c.x+c.face*70,z:c.z,y:90,s:'flytrap'});
  // Seen it eat for the first time
  if(G.eaten&&!G.wave&&!G.thought.includes(0)&&!G.over&&G.traps[0].st==='chew'&&G.traps[0].f>20){G.thought.push(0);ponder(G,0)}},
hint(G){const c=G.cat,b=G.boss,p=G.poppy;
  if(p&&!p.prince&&!p.done&&['call','run','look'].includes(p.st)&&Math.abs(p.z-c.z)<36&&(p.st!=='run'||(c.x-p.x)*p.dir>-60))return{avoid:{x:p.x,z:p.z}};
  const t=G.traps.find(t=>t.st==='wind'&&far(t,c,TRAP.reach+20,TRAP.z+8)&&(c.x-t.x)*t.face>-30);if(t)return{avoid:{x:t.x,z:t.z,side:1}};
  if(!b)return{};
  const row=G.foes.find(f=>f.order==='charge'&&Math.abs(f.z-c.z)<28&&(c.x-f.x)*f.dir>0);if(row)return{avoid:row};
  // Do not walk back into a lane while they are still coming
  const lane=G.foes.find(f=>f.order==='charge'&&(c.x-f.x)*f.dir>-40&&Math.abs(f.z-c.z)<60);if(lane)return{go:{x:c.x,z:lane.z>DEPTH/2?0:DEPTH}};
  if(b.st==='throne'){if(b.swat&&b.swat<52&&Math.abs(b.x-c.x)<170)return{go:{x:b.x+(c.x>b.x+60?200:-200),z:c.z}};return G.foes.some(f=>!out(f)&&far(f,c,150,60))?{}:{hit:{x:b.x,z:b.z}}}
  if((b.st==='wind'||b.st==='leap')&&Math.abs(b.z-c.z)<34)return{avoid:b};
  if(['rest','scold'].includes(b.st)||G.love===1&&b.st==='prowl'&&!soldiers(G,'guard').length)return{hit:{x:b.x,z:b.z}};
  // Nobody to fight at the moment: wait in the middle
  if(!G.foes.some(f=>!out(f)&&f.order!=='court'))return{go:{x:G.cam+VIEW/2,z:DEPTH/2}};return{}}};
})();
