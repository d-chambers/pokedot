// Level 9, Grandpa's basement. Only rules, like levels.js, so they also run in Node.
// The new idea: a model train runs across the floor. It bowls over whoever is in front of it, but from the side Dot can step on and ride. Swiping a signal calls it.
// Arlow cannot be beaten. He wants a warm bath: keep the tap open, get him to sit on the bellows of the furnace, and bring the duck, which rides on the train
"use strict";
(()=>{
// LANE = where the rails are, as a part of the depth of the floor. CARS: how far each car starts behind the front, and how long it is. The first is the engine
const LANE=.45,CARS=[[0,92],[100,84],[192,84]],LONG=276,SPEED=6,WARN=84,DECK=[42,24,24],SIGNAL=.14;
const laneZ=()=>DEPTH*LANE,signalZ=()=>DEPTH*SIGNAL,carX=(T,i)=>T.x-T.dir*(CARS[i][0]+CARS[i][1]/2);
// How far the front of the train is past x. Below 0 it still has to come
const past=(T,x)=>(T.x-x)*T.dir;
const callTrain=(G,dir)=>{if(G.train)return;G.train={dir,f:0,x:dir>0?G.cam-30:G.cam+VIEW+30,hit:[],held:0};say(G,'toot')};
// Rodents who come by train: they sit on the wagons, and hop off in the middle of the room
function riders(G,T){let i=0;for(const f of G.foes)if(f.st==='ride'){const car=1+i%2,side=i++%2?1:-1;f.x=carX(T,car)+side*14;f.z=laneZ();f.y=DECK[1];f.vx=f.vy=0;f.face=T.dir;
  if((f.x-G.cam-VIEW*(i%2?.62:.45))*T.dir>0){Object.assign(f,{st:'come',f:0,cool:50,vy:5,y:DECK[1]+1,z:mid(laneZ()+side*34,6,DEPTH-6)});T.hit.push(f.id);say(G,'alight',{x:f.x,z:f.z,y:40})}}}
function trainStep(G){const T=G.train,c=G.cat,z=laneZ();if(!T){G.riding=0;return}T.f++;
  if(T.f<WARN){T.x=T.dir>0?G.cam-30:G.cam+VIEW+30;G.riding=0;return}
  // Arlow sits on the rails and does not notice a thing. The train waits until he gets up
  const b=G.boss,stuck=b?.st==='sit'&&Math.abs(b.z-z)<36&&past(T,b.x)<-60&&past(T,b.x)>-130;if(stuck&&!T.held)say(G,'nudge',{x:b.x,z:b.z,y:60});T.held=stuck;const go=stuck?0:T.dir*SPEED;T.x+=go;if(T.f%26===0&&!stuck)say(G,'chuff');
  if(past(T,T.dir>0?G.cam+VIEW:G.cam)>LONG+40){G.train=null;G.riding=0;return}
  riders(G,T);
  for(const f of G.foes){if(f.st==='ride'||['caught','flee'].includes(f.st)||f.y>40)continue;const u=past(T,f.x),dz=f.z-z;if(Math.abs(dz)>26)continue;
    if(u>-26&&u<44&&!T.hit.includes(f.id)&&!['dizzy','fall'].includes(f.st)&&Math.abs(dz)<22){T.hit.push(f.id);say(G,'bowled',{x:f.x,z:f.z,y:70});harm(G,f,14,T.dir*7,1)}
    // Nobody stands inside the train, and the dizzy ones roll out of its way
    else if(u>(f.st==='dizzy'?-90:44)&&u<LONG)f.z=mid(f.z+(dz<0?-2:2),2,DEPTH-2)}
  ride(G,T,go)}
// The front hurts. Anywhere behind it, Dot gets on by walking or jumping onto it, and gets off the same way
function ride(G,T,go){const c=G.cat,z=laneZ(),u=past(T,c.x),dz=Math.abs(c.z-z),ok=!['hurt','down','leap'].includes(c.st);
  if(!G.riding&&ok&&u>-24&&u<16&&dz<19&&c.y<20&&wound(G,10,c.x+T.dir*20)){say(G,'trainhit');return}
  const on=ok&&u>=16&&u<LONG-4&&dz<(G.riding?22:17);
  if(on&&c.y>0){
    // In the air he keeps the speed of the train
    if(G.riding){c.x+=go}else if(c.vy>0||c.y>DECK[1]+20)return;
    if(c.vy<=0&&c.y<16){c.y=c.vy=0;if(['jump','air'].includes(c.st))start(c,'idle')}}
  else if(on){if(!G.riding){say(G,'aboard',{x:c.x,z:c.z,y:120});G.lift=Math.max(G.lift,8)}c.x+=go;if(!c.vz)c.z+=(z-c.z)*.2}
  else if(!on&&G.riding&&c.y<=0&&c.st==='idle')say(G,'land');
  G.riding=on;c.x=mid(c.x,G.cam+44,G.cam+VIEW-44)}
// When the train comes by itself: train={first,every,dirs}
function railStep(G){const W=G.L.waves[G.wave],R=W?.train;if(G.railAt!==G.wave){G.railAt=G.wave;G.railT=0;G.runs=0;G.groups=G.more}
  if(G.locked&&R&&!G.train&&!G.over&&++G.railT>=(G.runs?R.every:R.first)&&G.foes.length){G.railT=0;callTrain(G,R.dirs[G.runs++%R.dirs.length])}
  // A group that comes by train
  if(G.more>G.groups){G.groups=G.more;if(W?.riders===G.more){if(G.train)G.train=null;for(const f of G.foes.slice(-W.more[G.more-1].length))f.st='ride';callTrain(G,1);G.runs++;G.railT=0}}
  trainStep(G);const c=G.cat;let car=1;if(G.riding&&G.train)car=past(G.train,c.x)<96?0:1;const want=G.riding&&c.y<=0?DECK[car]:0;G.lift+=(want-G.lift)*(want?.4:.14);if(G.lift<.3)G.lift=0;
  for(const s of G.signals)if(s.f>0)s.f--}

// ---------- A sock that walks ----------
// An ant lives in it. The first hit only knocks the sock off
FOES.sock={hp:16,speed:2,dmg:10,windup:34,lunge:7.4,rest:52,size:1.3,h:62,bug:1,block(G,f,dmg,push){if(f.bare)return false;f.bare=1;f.shake=8;f.st='hurt';f.f=0;f.vx=push*.8;G.stop=3;say(G,'sockoff',{x:f.x,z:f.z,y:60});return true}};

// ---------- Arlow ----------
const TURNS=4,PUFFS=3,FILL=230,CROUCH=26,JUMP=36,TOSS=40,tubZ=6,spotZ=()=>DEPTH*.3;
// Where he will land. Everybody under him gets hurt
const SEAT=[104,34];
const nextStep=G=>{const b=G.boss;G.love++;b.f=0;b.again=0;if(G.love<LOVE){b.st='glad';b.y=0;rush(G,G.L.rushes[G.love-1]);G.railT=0;if(G.love===1)G.bowls.push({x:b.x0+20,z:DEPTH*.78})}else{b.st='bath';b.z0=b.z;b.fx=b.x}
  // Said last, so that its words win over "Here come more!"
  say(G,'comfier',{n:G.love})};
const ARLOW={
make:G=>{const x=G.L.waves[G.wave].x;return{k:'arlow',st:'walk',f:0,x0:x,x:x+130,z:DEPTH*.72,y:0,face:-1,wait:60,turns:0,puffs:0,fire:0,water:0,tap:x+92,tub:x+270,bellows:x-255,furnace:x-345,squash:0,shake:0,said:{}}},
strike(G,c,m){const b=G.boss;if(b.st==='end'||b.st==='bath')return;const once=k=>!c.hit.includes(k)&&!!c.hit.push(k);
  if(G.love===0&&b.turns<TURNS&&inReach({x:b.tap,z:12},c,m)&&once('tap')){b.turns++;b.shake=10;G.stop=3;say(G,'turned',{x:b.tap,z:12,y:80,n:b.turns})}
  if(G.love===1&&inReach({x:b.bellows,z:spotZ()},c,m)&&once('bellows'))say(G,'pfft',{x:b.bellows,z:spotZ(),y:50});
  const dx=(b.x-c.x)*c.face;if(b.st!=='hop'&&dx>-60&&dx<m.reach+55&&Math.abs(b.z-c.z)<=m.z+10&&once('boss')){b.itch=26;say(G,'scratch',{x:b.x,z:b.z,y:150,first:!b.said.scratch});b.said.scratch=1}},
step(G){if(G.over)return;const b=G.boss,c=G.cat,set=st=>{b.st=st;b.f=0};b.f++;for(const k of['shake','itch','fire','squash'])if(b[k]>0)b[k]--;
  // The more the tap is open, the faster the tub fills
  if(!G.love){b.water+=b.turns/TURNS/FILL;if(b.water>=1){b.water=1;nextStep(G)}}const dx=c.x-b.x,left=G.cam+100,right=G.cam+VIEW-100;
  // The net is no use at all
  if(c.st==='net'&&c.f===12&&b.st!=='end'&&Math.abs(dx)<150&&Math.abs(c.z-b.z)<44){say(G,'bend',{x:b.x,z:b.z,y:150,first:!b.said.bend});b.said.bend=1}
  if(b.duck){if(++b.duck.f===TOSS){say(G,'plop',{x:b.tub,z:tubZ,y:70});nextStep(G)}}
  else if(G.love===2&&G.riding&&G.train&&Math.abs(c.x-b.tub)<80){b.duck={f:0,x:c.x,z:c.z};G.noDuck=1;say(G,'toss')}
  if(b.st==='glad'){if(b.f>80){set('walk');b.wait=30}}
  else if(b.st==='walk'){b.face=Math.sign(dx)||1;const s=1.5+G.love*.3,rail=G.train&&Math.abs(b.z-laneZ())<40;
    if(Math.abs(dx)>140)b.x+=b.face*s;
    // He steps off the rails for a train
    b.z+=rail?(b.z<laneZ()?-2:2):mid((c.z-b.z)*.04,-.9,.9);b.moving=Math.abs(dx)>140||rail;
    if(b.f>b.wait&&!b.duck){if(Math.abs(dx)>460){b.x+=b.face*s;return}set('wind');b.x1=b.x;b.z1=b.z;b.tx=mid(c.x,left,right);b.tz=mid(c.z,16,DEPTH-10);if(G.train&&Math.abs(b.tz-laneZ())<34)b.tz=laneZ()+(b.tz<laneZ()&&laneZ()>50?-40:40);b.face=Math.sign(b.tx-b.x)||b.face;say(G,'crouch',{x:b.x,z:b.z,y:170})}}
  else if(b.st==='wind'){if(b.f>=CROUCH-G.love*2)set('hop')}
  else if(b.st==='hop'){const k=b.f/JUMP;b.x=b.x1+(b.tx-b.x1)*k;b.z=b.z1+(b.tz-b.z1)*k;b.y=Math.sin(k*Math.PI)*78;if(b.f>=JUMP){b.y=0;b.x=b.tx;b.z=b.tz;sitDown(G,set)}}
  else if(b.st==='sit'){if(b.f>(b.again?44:[104,64,84][G.love])){if(b.again===1){b.again=2;b.f=0;b.st='walk';b.wait=6}else{b.again=0;set('walk');b.wait=[84,34,120][G.love]}}}
  // One big hop, and he is in the tub
  else if(b.st==='bath'){b.face=1;const k=mid((b.f-30)/60,0,1);b.x=b.fx+(b.tub-b.fx)*k;b.z=b.z0+(tubZ-b.z0)*k;b.y=k>0&&k<1?Math.sin(k*Math.PI)*88:0;if(b.f===90)say(G,'splash',{x:b.tub,z:20,y:40});if(b.f>=90)b.in=1;if(b.f>150){set('end');giveUp(G)}}
  if(!['bath','end'].includes(b.st)){b.x=mid(b.x,left,right);b.z=mid(b.z,10,DEPTH-6)}}};
function sitDown(G,set){const b=G.boss,c=G.cat;set('sit');b.squash=12;say(G,'sit',{x:b.x,z:b.z,y:0});
  if(G.love===2&&!b.again)b.again=1;
  // The pipes jump, and the tap turns itself back a little
  if(!G.love&&b.turns){b.turns=Math.max(0,b.turns-2);b.shake=14;say(G,'slipped',{x:b.tap,z:12,y:100})}
  if(((c.x-b.x)/(SEAT[0]+8))**2+((c.z-b.z)/SEAT[1])**2<1&&c.y<50&&!G.riding&&wound(G,14,b.x)){say(G,'satOn',{first:!b.said.sorry});b.said.sorry=1}
  for(const f of G.foes)if(!under(f)&&!['caught','dizzy','fall','flee','ride'].includes(f.st)&&Math.abs(f.x-b.x)<SEAT[0]&&Math.abs(f.z-b.z)<SEAT[1])harm(G,f,10,Math.sign(f.x-b.x||1)*6,1);
  if(G.love===1&&Math.abs(b.x-b.bellows)<100&&Math.abs(b.z-spotZ())<40){b.puffs++;b.fire=80;say(G,'whoomp',{x:b.bellows,z:spotZ(),y:40,n:b.puffs});if(b.puffs>=PUFFS)nextStep(G)}}

// For the test player. Away from z: the test player runs to the other half of the floor from the z it gets
const away=(G,x,z,side)=>({avoid:{x,z:(Math.abs(G.cat.z-z)<8?z<DEPTH/2:G.cat.z>z&&z<DEPTH-40||z<40)?0:DEPTH,side}});
function hint(G){const c=G.cat,T=G.train,b=G.boss,z=laneZ(),round=b&&!['end','bath'].includes(b.st)?G.love:-1;
  if(b&&['wind','hop'].includes(b.st)&&!G.riding&&Math.abs(b.tx-c.x)<118&&Math.abs(b.tz-c.z)<46)return away(G,b.tx,b.tz,1);
  if(T&&!G.riding){const u=past(T,c.x);if(u<10&&u>-460&&Math.abs(c.z-z)<27)return away(G,c.x,z)}
  if(round===0&&b.turns<TURNS)return{hit:{x:b.tap,z:12}};
  if(round===1)return{go:{x:b.bellows,z:spotZ()}};
  if(round===2&&!b.duck){if(G.riding)return{go:{x:c.x,z}};if(!T)return{hit:{x:G.signals.at(-1).x,z:signalZ()}};const u=past(T,c.x);if(u<LONG-40)return{go:{x:Math.min(c.x,b.tub-150),z:u>24?z:z+(c.z<z?-32:32)}}}
  return{}}

// On a deeper floor the milk and the boxes move along, so that they never stand on the rails
const spread=(G,k)=>{for(const o of[...G.bowls,...G.crates])o.z*=k};
STAGES.basement={giant:1,bold:1,length:5400,pages:[2,3,3],outro:2,boss:ARLOW,rail:{laneZ,signalZ,carX,past,CARS,DECK,LONG,WARN,TURNS,PUFFS,FILL,SEAT,CROUCH,JUMP,TOSS,tubZ,spotZ},
make(G){Object.assign(G,{train:null,riding:0,lift:0,railAt:-1,railT:0,runs:0,groups:0,noDuck:0,signals:[1700,2700,4000,4875].map(x=>({x,f:0}))});spread(G,DEPTH/130)},
step(G){railStep(G)},
strike(G,c,m){for(const s of G.signals)if(!G.train&&s.f<=0&&!c.hit.includes('signal')&&inReach({x:s.x,z:signalZ()},c,m)){c.hit.push('signal');s.f=60;say(G,'ding',{x:s.x,z:signalZ(),y:120});callTrain(G,G.boss?1:c.x<G.cam+VIEW/2?1:-1)}},
resize(G,k){spread(G,k);const b=G.boss;if(b)for(const n of['tz','z0','z1'])if(b[n]!==undefined)b[n]*=k;if(b?.duck)b.duck.z*=k},
hint,
bowls:[[2330,92],[3780,24],[4470,92]],
crates:[[900,92,'milk'],[1480,24,''],[2210,92,'milk'],[3040,22,'milk'],[3560,94,''],[4300,94,'milk'],[5200,96,'milk'],[840,26,''],[1540,92,'gerbil'],[2270,26,''],[3000,94,'rat'],[3700,26,'']],
waves:[
{x:480,foes:[['mouse',1],['ant',1]]},
{x:1150,foes:[['ant',1],['mouse',-1]],more:[[['ant',1],['ant',1],['hamster',1]]],think:0,train:{first:70,every:330,dirs:[1,-1]}},
{x:1850,foes:[['sock',1],['rat',1]],more:[[['sock',-1],['ant',1]]]},
{x:2600,foes:[['gerbil',1],['centi',-1]],more:[[['guinea',1],['sock',-1],['ant',1]]],train:{first:420,every:420,dirs:[-1,1]}},
{x:3350,foes:[['spider',1],['ant',-1]],more:[[['mouse',1],['mouse',1],['gerbil',1]],[['big',1]]],riders:1,train:{first:9999,every:380,dirs:[1,-1]}},
{x:4100,foes:[['rat',1],['sock',-1],['snake',1]],more:[[['hamster',-1],['centi',1]],[['guinea',1],['spider',-1],['ant',1]]]},
{x:4900,foes:[['mouse',1]],boss:'arlow',think:1,helpers:3}],
rushes:[[['sock',1],['ant',-1]],[['rat',-1],['sock',1]]]};
})();
