// The last battle. You are Playdough, a tiny mouse in a huge apartment, and every friend who turns up makes everybody stronger. Only rules, like levels.js, so they also run in Node.
// The net button calls everybody: they all charge at once. Nobody is caught here. How it looks and what is said is in look-finale.js
"use strict";
(()=>{
// Who comes along after which fight (after). Those with small:1 come with the one before them and only add to the crowd
const FRIENDS=[
{k:'carpenter',after:0},{k:'mouse',small:1,after:0},
{k:'chef',after:1},{k:'gerbil',small:1,after:1},
{k:'chestnut',after:2},{k:'chipmunk',small:1,after:2},
{k:'royal',after:3},{k:'hamster',small:1,after:3},
{k:'epicurus',after:4},{k:'guinea',small:1,after:4},
{k:'luna',after:5}];
const FALL=70,PAW_IN=62,PAW_OUT=PAW_IN+46,VAC_WARN=84,CALL=46,CALL_WAIT=330,CLIP=100,HOLD=62,CALM=150;
const deep=()=>DEPTH/130,named=G=>G.pals.filter(p=>!p.small).length,has=(G,k)=>G.pals.some(p=>p.k===k&&p.st!=='come'),power=G=>1+named(G)*.14;
const newPal=(o,x,st)=>({k:o.k,small:o.small||0,x,z:DEPTH*.3,face:1,vx:0,st,f:0});
// Everything that Ivy throws at a mouse hurts bugs too
const near=(o,x,z,rx,rz)=>Math.abs(o.x-x)<rx&&Math.abs(o.z-z)<rz,hurtable=f=>!under(f)&&!['caught','dizzy','fall','flee'].includes(f.st);
const squash=(G,x,z,rx,rz,dmg,high,push=0)=>{if(near(G.cat,x,z,rx,rz)&&G.cat.y<high)wound(G,dmg,x);for(const f of G.foes)if(hurtable(f)&&near(f,x,z,rx,rz))harm(G,f,16,push||Math.sign(f.x-x||1)*5,1)};

// ---------- A dust bunny. It falls apart into two small ones ----------
FOES.fluff={hp:30,speed:1.5,dmg:9,windup:42,lunge:6.4,rest:62,size:1.3,h:62,bug:1,no:'Achoo!',
block(G,f,dmg,push){if(f.hp>dmg)return false;f.gone=1;f.hp=0;f.st='flee';G.stop=4;say(G,'fluff',{x:f.x,z:f.z,y:30});
  for(const s of[-1,1]){const m={id:G.next++,k:'mote',x:f.x+s*20,z:mid(f.z+s*8,4,DEPTH-4),y:10,vx:s*3+push*.4,vy:4,face:-s,hp:FOES.mote.hp,top:FOES.mote.hp,st:'fall',f:0,cool:50+G.rand()*50,off:G.rand()*7,shake:0};G.foes.push(m);G.cat.hit.push(m.id);G.call?.hit.push(m.id)}return true}};
FOES.mote={hp:8,speed:2.8,dmg:5,windup:26,lunge:5.4,rest:40,size:.72,h:34,bug:1,no:'Achoo!'};

// ---------- The crowd ----------
// After a fight the next friend walks in from the right. In a fight they line up along the wall and cheer, and otherwise they follow the smallest of them
function joinIn(G,after){let i=0;for(const o of FRIENDS)if(o.after===after)G.pals.push(newPal(o,G.cam+VIEW+70+60*i++,'come'));if(after===4)G.vac={...G.vac,st:'friend',f:0,x:G.cam+VIEW+200,z:DEPTH*.2}}
const lineUp=(G,i)=>{const n=G.pals.length,b=G.boss;return b?G.cam+34+(b.X-20-G.cam-34)*(i+.5)/n:G.cam+VIEW*(.05+.9*(i+.5)/n)};
function palStep(G){const c=G.cat,q=G.call,n=G.pals.length;G.pals.forEach((p,i)=>{p.f++;let x,z,s;
  if(p.st==='come'){x=c.x+120;z=mid(c.z,20,DEPTH-10);s=4.6;if(Math.abs(p.x-c.x)<190||p.f>260){p.st='with';p.f=0;if(!p.small)say(G,'friend',{x:p.x,z:p.z,y:100,s:p.k,n:named(G)})}}
  else if(q&&q.f<CALL){x=q.x+q.face*(q.f*11+40-i%4*24);z=mid(q.z+(i%3-1)*30*deep()+(i%2)*8,3,DEPTH-3);s=17}
  // On the rope in the last round
  else if(!G.over&&['pull','shaky','open','end'].includes(G.boss?.st)){x=G.boss.X+(G.boss.st==='pull'?96:-64)-i*34;z=ropeZ()-(i%2?4:9);s=5}
  else if(G.locked&&!G.over){x=lineUp(G,i);z=(3+i%3*8)*deep();s=6}
  else{x=c.x-G.side*(66+i*36);z=mid(c.z+(i%3-1)*17*deep(),4,DEPTH-4);s=c.run?6.4:4.4}
  const dx=x-p.x,dz=z-p.z;p.vx=Math.abs(dx)<6?0:mid(dx*.14,-s,s);p.x+=p.vx;p.z+=mid(dz*.12,-s*.5,s*.5);if(Math.abs(p.vx)>.6)p.face=Math.sign(p.vx);else if(p.st==='with')p.face=G.boss?1:Math.sign(c.x-p.x)||1})}
// Everybody, now! The one behind the net button. Each friend helps in his or her own way
function callAll(G){const c=G.cat;if(['shaky','open','end'].includes(G.boss?.st))return;if(!G.pals.some(p=>p.st==='with')){say(G,'nobody',{x:c.x,z:c.z,y:120});return}if(G.wait>0){say(G,'notyet',{x:c.x,z:c.z,y:120});return}
  G.call={f:0,x:c.x,z:c.z,face:c.face,hit:[]};G.wait=CALL_WAIT;G.calls++;say(G,'call',{x:c.x,z:c.z,y:120,n:G.calls});
  if(has(G,'epicurus')&&!G.boss)Object.assign(G.vac,{st:'help',x:c.face>0?G.cam-90:G.cam+VIEW+90,z:c.z,dir:c.face,f:0})}
function callStep(G){const q=G.call,c=G.cat;if(!q)return;q.f++;
  const far=q.f*11+34,hit=(f,dmg)=>{q.hit.push(f.id);harm(G,f,dmg,q.face*(has(G,'royal')?9:6),1)};
  if(q.f<CALL)for(const f of G.foes){const dx=(f.x-q.x)*q.face;if(hurtable(f)&&!q.hit.includes(f.id)&&dx>-40&&dx<far&&Math.abs(f.z-q.z)<62*deep())hit(f,12+named(G)*4+(has(G,'royal')?8:0))}
  if(q.f===10&&has(G,'chef')&&c.hp<HP&&c.hp>0){const n=Math.min(10,HP-c.hp);c.hp+=n;say(G,'cookie',{x:c.x,z:c.z,y:110,n})}
  const left=()=>G.foes.filter(f=>hurtable(f)&&!q.hit.includes(f.id));
  if(q.f===16&&has(G,'chestnut'))for(const f of left().slice(0,3)){hit(f,12);say(G,'acorn',{x:f.x,z:f.z,y:50})}
  if(q.f===34&&has(G,'luna')){const f=left().sort((a,b)=>b.hp-a.hp)[0];if(f){hit(f,40);say(G,'swoop',{x:f.x,z:f.z,y:60})}}
  if(q.f>CALL+16)G.call=null}

// ---------- Ivy's tricks ----------
// Cats push things off tables. Paws reach under sofas. And she has found the button of the robot vacuum
const THINGS=['mug','pencil','clock','pot','spoon','globe'];
const drop=(G,dx=0)=>{const c=G.cat;G.falls.push({x:mid(c.x+c.vx*22+dx,G.cam+60,G.cam+VIEW-60),z:c.z,f:0,k:THINGS[G.dropped++%THINGS.length]});say(G,'shove')};
function fallStep(G){for(const o of G.falls){o.f++;if(o.f===FALL){say(G,'crash',{x:o.x,z:o.z,y:0,s:o.k});squash(G,o.x,o.z,54,24*Math.sqrt(deep()),14,60)}}G.falls=G.falls.filter(o=>o.f<FALL+34)}
// How far the paw is out, from 0 to 1
const pawOut=p=>p.f<PAW_IN?0:p.f<PAW_IN+9?(p.f-PAW_IN)/9:p.f<PAW_IN+24?1:Math.max(0,1-(p.f-PAW_IN-24)/22),pawReach=()=>VIEW*.56;
function pawStep(G){const p=G.paw,c=G.cat;if(!p)return;p.f++;if(p.f===PAW_IN)say(G,'reach');const k=pawOut(p),edge=p.side>0?G.cam+VIEW:G.cam,tip=edge-p.side*pawReach()*k;
  if(k>.2&&p.f<PAW_IN+26){if((c.x-tip)*p.side>-20&&Math.abs(c.z-p.z)<25&&c.y<46)wound(G,14,c.x+p.side*9);for(const f of G.foes)if(hurtable(f)&&(f.x-tip)*p.side>-20&&Math.abs(f.z-p.z)<25)harm(G,f,16,-p.side*7,1)}
  if(p.f>=PAW_OUT)G.paw=null}
const reachIn=G=>{G.paw={side:G.cat.x>G.cam+VIEW/2?1:-1,z:G.cat.z,f:0};say(G,'eyes')};
function vacStep(G){const v=G.vac,c=G.cat;v.f++;
  if(v.st==='warn'&&v.f>=VAC_WARN){v.st='go';v.f=0;say(G,'vroom')}
  else if(v.st==='go'||v.st==='help'){v.x+=v.dir*(v.st==='help'?15:8.6);if(v.st==='go'&&near(c,v.x,v.z,66,27)&&c.y<34)wound(G,16,v.x);for(const f of G.foes)if(hurtable(f)&&near(f,v.x,v.z,72,30)&&!v.hit?.includes(f.id)){(v.hit||=[]).push(f.id);harm(G,f,v.st==='help'?30:16,v.dir*8,1)}
    if(v.x<G.cam-130||v.x>G.cam+VIEW+130){v.st=v.st==='help'?'friend':'off';v.hit=null;v.f=0}}
  else if(v.st==='friend'){const i=G.pals.findIndex(p=>p.k==='epicurus'),p=G.pals[i];if(p){v.x+=mid((p.x-p.face*74-v.x)*.1,-6,6);v.z+=(p.z-v.z)*.1;v.dir=p.face}}}
const sweep=G=>{const v=G.vac,dir=G.cat.x>G.cam+VIEW/2?-1:1;Object.assign(v,{st:'warn',f:0,dir,z:G.cat.z,x:dir>0?G.cam-100:G.cam+VIEW+100,hit:null});say(G,'button')};
// tricks in a wave: how many steps between two of them, starting with the first one a little later
function trickStep(G){const T=G.L.waves[G.wave]?.tricks;if(!G.locked||!T||G.over||!G.foes.some(hurtable)){if(!G.locked)G.clock=0;return}const t=++G.clock,due=(n,at=0)=>n&&t>60&&(t+at)%n===0;
  if(due(T.fall,60))drop(G);if(T.many&&due(T.many,60)){drop(G);G.later=[24,48]}if(G.later?.length&&!--G.later[0]){G.later.shift();if(G.later.length)G.later[0]=24;drop(G)}
  if(due(T.paw,120)&&!G.paw)reachIn(G);if(due(T.vac,170)&&['dock','off'].includes(G.vac.st))sweep(G)}

// ---------- Ivy ----------
// 1. She guards the latch, so she has to be lured away from it. 2. A battle of wits: three things she believes, and three answers to each. 3. Everybody pulls at the door, until somebody sees that she is scared
const latchOf=b=>({x:b.X+204,z:DEPTH*.2}),ropeZ=()=>DEPTH*.55,GUARD=128,FLEW=26;
const away=b=>['rest','back','leap'].includes(b.st)&&Math.abs(b.x-latchOf(b).x)>150;
const atLatch=(G,b,r=70)=>{const l=latchOf(b),c=G.cat;return near(c,l.x,l.z,r,30*deep())&&c.y<30};
// Where the thoughts hang, from left to right. The answer that hangs there is order[i], and answer 0 is the right one
const gapOf=()=>Math.min(256,(VIEW/2+68)/3),thoughtX=(b,i)=>b.X+66-gapOf()*(2.5-i);
// G.talking = somebody is still saying something (arena.js). The battle of wits waits for it, so nobody is cut off. A question that is asked again can be answered at once
const heard=(G,b)=>b.f>70&&(!G.talking||b.out.length>0);
const atThought=(G,b)=>{const c=G.cat;for(let i=0;i<3;i++)if(!b.out.includes(b.order[i])&&Math.abs(c.x-thoughtX(b,i))<gapOf()*.38)return i;return-1};
const beside=(G,b)=>near(G.cat,b.X+44,DEPTH*.34,86,DEPTH*.4);
const shuffled=G=>{const a=[0,1,2];for(let i=2;i>0;i--){const j=Math.floor(G.rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(G,b,i)=>{b.at=b.order[i];b.spot=i;b.st='told';b.f=0;b.hold=0;say(G,'answer',{q:b.q,i:b.at})};
const work=(G,b,n)=>{const was=Math.floor(b.work/CLIP);b.work=Math.min(CLIP*3,b.work+n);const now=Math.floor(b.work/CLIP);if(now===was)return;G.stop=5;say(G,'clip',{x:latchOf(b).x,z:latchOf(b).z,y:90,n:now});if(now===3){G.love=1;b.st='stroll';b.f=0}};
const IVY={
make:G=>{const X=G.L.waves[G.wave].x;return{k:'ivy',X,x:X+GUARD,z:DEPTH*.2,y:0,face:-1,st:'guard',f:0,wait:110,work:0,tx:X,tz:DEPTH/2,more:0,q:0,order:shuffled(G),out:[],on:-1,hold:0,at:0,spot:0,open:0,calm:0,ear:0}},
strike(G,c,m){const b=G.boss;if(c.hit.includes('boss')||['open','end'].includes(b.st))return;
  if(!G.love&&atLatch(G,b,92)){c.hit.push('boss');if(away(b)){work(G,b,7);say(G,'pry',{x:latchOf(b).x,z:latchOf(b).z,y:90})}return}
  if(b.st==='ask'&&heard(G,b)){const i=atThought(G,b);if(i>=0){c.hit.push('boss');pick(G,b,i)}return}
  if(b.st==='pull'&&c.x>b.X-300){c.hit.push('boss');b.open+=2.6;say(G,'pry',{x:c.x,z:c.z,y:110});return}
  // Hitting her does nothing at all, and when she is scared it is the wrong thing to do
  const dx=(b.x-c.x)*c.face;if(dx<-60||dx>m.reach+70||Math.abs(b.z-c.z)>m.z+16||b.y>20)return;c.hit.push('boss');b.ear=20;if(b.st==='shaky')b.calm=0;say(G,b.st==='shaky'?'dont':'nothing',{x:b.x,z:b.z,y:210})},
step(G){if(G.over)return;const b=G.boss,c=G.cat,set=st=>{b.st=st;b.f=0},friends=named(G);b.f++;if(b.ear>0)b.ear--;
  const walk=(x,z,s)=>{const ax=x-b.x,az=z-b.z,d=Math.hypot(ax,az);if(d<=s){b.x=x;b.z=z;return true}b.x+=ax/d*s;b.z+=az/d*s;if(Math.abs(ax)>4)b.face=Math.sign(ax)},home=()=>walk(b.X+GUARD,DEPTH*.2,3.1);
  if(b.st==='end')return;
  if(!G.love){if(away(b)&&atLatch(G,b)){work(G,b,.62+friends*.05);if(G.love)return;if(b.f%14===0)say(G,'pry',{x:latchOf(b).x,z:latchOf(b).z,y:90})}
    if(G.call?.f===20&&away(b)&&atLatch(G,b,230)){work(G,b,40);if(G.love)return}}
  if(b.st==='guard'){b.face=-1;if(b.f>=b.wait){b.more=Math.floor(b.work/CLIP);set('wind');say(G,'warn',{x:b.x,z:b.z,y:240})}else if(b.work>=CLIP&&b.f===20)drop(G)}
  else if(b.st==='wind'){const len=b.quick?34:52;if(b.f<len*.62){b.tx=mid(c.x+c.vx*8,G.cam+110,b.X+214);b.tz=c.z}b.face=Math.sign(b.tx-b.x)||-1;if(b.f>=len){b.sx=b.x;b.sz=b.z;set('leap');say(G,'spring')}}
  else if(b.st==='leap'){const k=b.f/FLEW;b.x=b.sx+(b.tx-b.sx)*k;b.z=b.sz+(b.tz-b.sz)*k;b.y=Math.sin(k*Math.PI)*120;if(b.f>=FLEW){b.y=0;say(G,'pounced',{x:b.x,z:b.z,y:0});b.got=near(c,b.tx,b.tz,96,27)&&c.y<48&&wound(G,18,b.x);if(b.more-->0){set('wind');b.quick=1}else{b.quick=0;set('rest');say(G,'missed',{got:b.got?1:0,near:!away(b)})}}}
  else if(b.st==='rest'){if(b.f>(b.got?80:125))set('back')}
  else if(b.st==='back'){if(home()){b.wait=44;set('guard')}}
  // The battle of wits
  else if(b.st==='stroll'){b.y=0;if(home()&&b.f>400&&!G.talking){set('ask');b.face=-1;say(G,'ask',{q:b.q})}}
  else if(b.st==='ask'){b.on=heard(G,b)&&c.y<=0?atThought(G,b):-1;/* After a right answer he may still stand there, so that spot has to wait until he moves (or swipes) */if(b.stay>=0){if(b.on===b.stay)b.on=-1;else if(heard(G,b))b.stay=-1}b.hold=b.on>=0&&Math.abs(c.vx)<.5&&!MOVES[c.st]?b.hold+1:Math.max(0,b.hold-3);if(b.hold>=HOLD)pick(G,b,b.on)}
  else if(b.st==='told'&&G.talking&&(b.f===130||b.f===250||b.f===370))b.f--;
  else if(b.st==='told'){if(b.f===130)say(G,'reply',{q:b.q,i:b.at});
    if(b.at){if(b.f===150||b.f===174||b.f===198)drop(G);if(b.f>=250){b.out.push(b.at);set('ask');b.f=60;say(G,'ask',{q:b.q})}}
    else{if(b.f===250)say(G,'cheer',{q:b.q});if(b.f>=370){b.out=[];b.order=shuffled(G);b.stay=b.spot;if(++b.q<3){set('ask');say(G,'ask',{q:b.q})}else{G.love=2;b.wait=60;set('pull');say(G,'pull')}}}}
  // The door. Everybody pulls, and she holds it shut with one paw
  else if(b.st==='pull'){b.x+=(b.X+118-b.x)*.1;b.face=1;if(c.x>b.X-320&&c.x<b.X+190)b.open+=.1+friends*.012;if(G.call?.f===20)b.open+=13;b.open=Math.max(0,b.open-.05);if(b.f%110===90)drop(G);if(b.open>=70){b.open=70;if(!G.talking){G.falls=[];set('shaky');say(G,'shaky')}}}
  else if(b.st==='shaky'){if(b.f>90&&beside(G,b)&&!MOVES[c.st])b.calm++;else b.calm=Math.max(0,b.calm-.5);if(b.calm>=CALM&&!G.talking){set('open');say(G,'opens')}}
  else if(b.st==='open'&&b.f>110&&!G.talking){G.love=LOVE;set('end');giveUp(G)}
  b.z=mid(b.z,2,DEPTH-8)}};

STAGES.finale={giant:1,bold:2,length:6600,rushes:[[],[]],pages:[3,4,4],outro:2,boss:IVY,friends:FRIENDS,FALL,PAW_IN,VAC_WARN,CALL,CALL_WAIT,CLIP,HOLD,CALM,FLEW,pawOut,pawReach,latchOf,ropeZ,gapOf,thoughtX,power,named,away,beside,
bowls:[[2420,90],[3300,40],[4150,96],[5080,50],[5260,84]],
crates:[[900,96,'milk'],[1700,30,''],[2560,30,''],[3400,100,'milk'],[4260,30,'milk'],[5100,96,''],[840,30,''],[3340,30,'']],
waves:[
{x:480,foes:[['ant',1],['ant',1]],more:[[['ant',-1]]],think:0},
{x:1250,foes:[['ant',1],['spider',1]],more:[[['ant',-1],['ant',1],['spider',1]]],tricks:{fall:190}},
{x:2060,foes:[['fluff',1],['ant',-1]],more:[[['fluff',-1],['fluff',1]]],tricks:{paw:250}},
{x:2900,foes:[['centi',1],['ant',-1],['ant',1]],more:[[['spider',-1],['ant',1],['ant',1]],[['spider',1],['centi',-1]]],tricks:{vac:300}},
{x:3760,foes:[['big',1],['spider',-1],['ant',1]],more:[[['fluff',1],['fluff',-1],['ant',1]],[['centi',1],['spider',-1],['ant',-1]]],tricks:{many:290}},
{x:4640,foes:[['snake',1],['ant',-1],['ant',1]],more:[[['big',-1],['spider',1],['ant',1]],[['centi',1],['centi',-1],['spider',1],['ant',-1]]],tricks:{paw:310,fall:230}},
{x:5600,foes:[],boss:'ivy',think:1,helpers:0}],
make(G){Object.assign(G,{pals:FRIENDS.filter(o=>o.after<G.wave).map((o,i)=>newPal(o,G.cat.x-60-i*20,'with')),vac:{st:G.wave>4?'friend':'dock',x:3230,z:16,f:0,dir:-1},falls:[],paw:null,call:null,wait:0,calls:0,clock:0,dropped:0,side:1,was:G.wave,later:null})},
// Friends make every hit count for more
strike(G,c,m){const more=m.dmg*(power(G)-1);for(const f of G.foes){if(out(f)||under(f)||c.hit.includes(f.id)||f.st==='dizzy'||guarded(f,c))continue;const dx=(f.x-c.x)*c.face,far=m.reach+(FOES[f.k].wide||0);if(dx<(m.both?-far:-18)||dx>far||Math.abs(f.z-c.z)>m.z||f.y>95||Math.abs(f.y-c.y)>90||f.guard||shelled(G,f,(m.both&&dx<0?-1:1)*c.face))continue;f.hp=Math.max(1,f.hp-more)}},
step(G){const c=G.cat;if(G.wave!==G.was){G.was=G.wave;joinIn(G,G.wave-1);G.paw=null;G.later=null;if(['warn','off'].includes(G.vac.st))G.vac.st='off'}
  if(c.st==='net'){if(c.f<10)for(const f of G.foes)if(!c.hit.includes(f.id))c.hit.push(f.id);if(c.f===8)callAll(G)}
  if(G.wait>0&&--G.wait===0&&G.pals.length)say(G,'ready');if(!c.vx||G.call);else G.side+=(Math.sign(c.vx)-G.side)*.05;
  trickStep(G);fallStep(G);pawStep(G);vacStep(G);callStep(G);palStep(G)},
resize(G,k){for(const o of[...G.pals,...G.falls,G.paw,G.vac,G.call])if(o)o.z*=k;const b=G.boss;if(b){b.tz*=k;if(b.sz)b.sz*=k}},
// For the test player: what to run from, where to be, and when to call everybody
hint(G){const c=G.cat,b=G.boss,v=G.vac,o=G.falls.find(o=>o.f<FALL+1&&near(c,o.x,o.z,86,42)),I={};
  if(G.wait<=0&&G.pals.length&&(b?!G.love&&away(b)&&atLatch(G,b,200)||b.st==='pull':G.foes.filter(f=>hurtable(f)&&near(f,c.x,c.z,380,60)).length>1))I.net=1;
  if(o)return{...I,avoid:{x:o.x,z:o.z,side:1}};if(G.paw&&G.paw.f<PAW_IN+26&&Math.abs(G.paw.z-c.z)<42)return{...I,avoid:{x:c.x,z:G.paw.z}};if(['warn','go'].includes(v.st)&&Math.abs(v.z-c.z)<44&&(v.st==='warn'||(c.x-v.x)*v.dir>0))return{...I,avoid:{x:c.x,z:v.z}};
  if(!b||b.st==='end')return I;
  if(['wind','leap'].includes(b.st)&&near(c,b.tx,b.tz,130,46))return{...I,avoid:{x:b.tx,z:b.tz,side:1}};
  if(!G.love){const l=latchOf(b);return away(b)?atLatch(G,b,60)?{...I,hit:{x:l.x,z:l.z}}:{...I,go:l}:{...I,go:{x:b.X-250,z:DEPTH*.8}}}
  if(b.st==='ask'){const i=b.order.indexOf(0),x=thoughtX(b,i);return b.stay===i&&b.f>80?{hit:{x:c.x+c.face*20,z:c.z}}:{go:{x,z:DEPTH*.6}}}if(b.st==='pull')return{...I,hit:{x:b.X+90,z:ropeZ()}};if(b.st==='shaky')return{go:{x:b.X+44,z:DEPTH*.34}};return I}};
})();
