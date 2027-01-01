// The She Shed: yarn to bowl with upstairs, a slide, and an owl who hunts in the dark downstairs. Only rules, like levels.js, so they also run in Node.
// Luna never comes where a lamp is on. In the dark her shadow grows on the floor before she swoops, and a dizzy rodent is hers if Dot is slow. L.yarns and L.lamps say where things are, for a floor of 130
"use strict";
(()=>{
// How long the shadow grows, when it stops following, how long a swoop takes and when it lands. GLOW = how far a lamp shines
const GROW=125,LOCK=92,SWOOP=46,LAND=14,GLOW=[190,84],BURN=840,RIDE=250,deep=()=>DEPTH/130;
const lit=(G,x,z)=>G.lamps.some(l=>l.on>0&&((x-l.x)/GLOW[0])**2+((z-l.z)/(GLOW[1]*deep()))**2<1);
const near=(o,x,z,rx,rz)=>Math.abs(o.x-x)<rx&&Math.abs(o.z-z)<rz*deep();
// Lamps are on an egg timer, because Grandma likes to save electricity
function lampOn(G,l){if(l.dead||l.cool>0||l.on>l.burn-40)return;l.on=l.burn;l.fresh=1;say(G,'lampon',{x:l.x,z:l.z,y:110})}
// ---------- Yarn ----------
// It rolls over everybody in its way, bounces off the edges of the picture, switches on lamps, and gets smaller while it unwinds
const newYarn=(x,z,y=0,i=0)=>({x,z,y,vx:0,r:27,i,from:x,hit:[],f:0});
function rollYarn(G,y,push){y.vx=push;y.from=y.x;y.hit=[];say(G,'yarn',{x:y.x,z:y.z,y:26})}
function yarnStep(G){for(const y of G.yarns){y.f++;if(y.y>0){y.y=Math.max(0,y.y-9);if(!y.y)say(G,'plump',{x:y.x,z:y.z,y:0});continue}if(!y.vx)continue;
    y.x+=y.vx;y.vx*=.9935;y.r-=.028;
    if(y.x<G.cam+24&&y.vx<0||y.x>G.cam+VIEW-24&&y.vx>0){y.vx*=-.9;y.from=y.x;y.hit=[];say(G,'boing')}
    for(const l of G.lamps)if(near(l,y.x,y.z,26,26))lampOn(G,l);
    for(const f of G.foes)if(!y.hit.includes(f.id)&&!under(f)&&!['caught','dizzy','fall','flee'].includes(f.st)&&f.y<50&&near(f,y.x,y.z,40+(FOES[f.k].wide||0),26)){y.hit.push(f.id);harm(G,f,14,Math.sign(y.vx)*6,1)}
    if(Math.abs(y.vx)<2.4)y.vx=0;if(y.r<11)y.gone=1}
  G.yarns=G.yarns.filter(y=>!y.gone)}
// ---------- Luna, hunting ----------
const away=(G,next)=>{G.owl={st:'away',f:0,next}};
// Dizzy rodents first, then Dot. From the sixth fight on she blows out lamps, too
function pickPrey(G){const o=G.owl,c=G.cat,f=G.foes.find(f=>f.st==='dizzy'&&f.f>40&&!lit(G,f.x,f.z)),l=G.wave>4&&G.lamps.find(l=>l.on>200&&near(l,c.x,c.z,GLOW[0],GLOW[1]));
  if(f)Object.assign(o,{st:'hunt',f:0,x:f.x,z:f.z,foe:f});else if(o.next>0)return;else if(l)Object.assign(o,{st:'hunt',f:20,x:l.x,z:l.z,lamp:l});else if(!lit(G,c.x,c.z)&&c.st!=='down')Object.assign(o,{st:'hunt',f:0,x:c.x,z:c.z});else{o.next=40;return}
  say(G,'hunt',{x:o.x,z:o.z,y:20,who:o.foe?'foe':o.lamp?'lamp':'cat'})}
function follow(o,c,s){const dx=c.x-o.x,dz=c.z-o.z,d=Math.hypot(dx,dz);if(d>s){o.x+=dx/d*s;o.z+=dz/d*s}}
function owlStep(G){const o=G.owl,c=G.cat;o.f++;if(o.next>0)o.next--;
  if(o.st==='away'){if(G.locked&&!G.over&&G.room===1&&!G.L.waves[G.wave].boss)pickPrey(G);return}
  if(o.st==='hunt'){if(o.foe){if(o.foe.st!=='dizzy'){away(G,120);return}o.x=o.foe.x;o.z=o.foe.z}else if(!o.lamp&&o.f<LOCK)follow(o,c,3.1);
    if(!o.lamp&&lit(G,o.x,o.z)){say(G,'shy',{x:o.x,z:o.z,y:80});away(G,170);return}
    if(o.lamp&&o.lamp.on<=0||!G.locked||G.over){away(G,120);return}
    if(o.f>=GROW+(o.foe?25:0)){o.st='swoop';o.f=0;o.side=o.x>c.x?1:-1;say(G,'swoop')}return}
  if(o.f===LAND&&!o.miss){if(o.foe&&o.foe.st==='dizzy')snatch(G,o);else if(o.lamp){o.lamp.on=0;say(G,'snuff',{x:o.x,z:o.z,y:100})}else if(!o.foe){say(G,'slam',{x:o.x,z:o.z,y:0});if(near(c,o.x,o.z,62,27)&&c.y<50)wound(G,20,o.x);for(const f of G.foes)if(!under(f)&&!['caught','dizzy','fall','flee'].includes(f.st)&&near(f,o.x,o.z,62,27))harm(G,f,10,Math.sign(f.x-o.x||1)*5,1)}}
  if(o.f>SWOOP)away(G,G.wave>4?130:G.wave>3?190:250)}
// She carries it off, it slips out of her talons, and lands in a basket of yarn. Then it runs away
function snatch(G,o){const b=G.L.baskets.reduce((a,x)=>Math.abs(x-o.x)<Math.abs(a-o.x)?x:a);o.foe.gone=1;o.held=1;G.lost++;G.prey={k:o.foe.k,x0:o.x,z0:o.z,x:mid(b,G.cam+60,G.cam+VIEW-60)===b?b:mid(o.x,G.cam+160,G.cam+VIEW-160),f:0};say(G,'snatch',{x:o.x,z:o.z,y:60,n:G.lost})}
function preyStep(G){const p=G.prey;if(!p)return;if(++p.f===76)say(G,'plop',{x:p.x,z:4,y:46});if(p.f>220)G.prey=null}
// ---------- The slide ----------
// The hole in the floor starts a ride first. Then the engine takes Dot to the other room
function rideStep(G){const c=G.cat;if(G.door&&!G.door.rode){G.ride={d:G.door.d,f:0};G.door=null;say(G,'ride')}
  const r=G.ride;if(!r)return;Object.assign(c,{x:r.d.x,z:r.d.z*deep(),y:40,vy:0,vx:0,st:'hurt',f:0,safe:20,queue:[]});if(++r.f>=RIDE){G.ride=null;G.door={d:r.d,f:DARK-6,rode:1}}}

// ---------- Luna herself ----------
// Round 1: switch on a lamp while her shadow is over it. Round 2: she sits among cushions with button eyes, and only she blinks. Round 3: bowl yarn at her while she glides along the floor
// She takes two hits each time, and four in a round
const HITS=4,DAZED=210,GLIDE=80,PERCH=84,WRAPS=3;
const bossLamps=G=>{const x=G.L.waves[G.wave].x;return G.lamps.filter(l=>Math.abs(l.x-x)<400)};
const spot=(G,i)=>G.boss.lamps[i].x;
function dazzle(G,b){if(b.st==='hide'){b.x=spot(G,b.at);b.z=G.boss.lamps[b.at].z+22*deep()}else{b.x=b.sh.x;b.z=b.sh.z}
  b.from=b.st==='hide'?PERCH:260;b.st='dazed';b.f=0;b.sh=null;b.quills=[];say(G,'dazzle',{x:b.x,z:b.z,y:150,n:G.love,first:!b.seen});b.seen=1}
const again=(G,b)=>{b.f=0;if(!G.love){b.st='stalk';b.sh=null;b.next=50}else if(G.love===1){b.st='hide';b.at=(b.at+1+Math.floor(G.rand()*2))%3}else{b.st='line';b.dir=b.dir>0?-1:1}};
const quill=(G,b,x,z)=>b.quills.push({x:mid(x,G.cam+40,G.cam+VIEW-40),z:mid(z,6,DEPTH-6),f:0});
function wrap(G,b,y){b.wraps++;y.gone=1;b.st='snag';b.f=0;b.vx=Math.sign(y.vx)*4;G.stop=8;say(G,'wrap',{x:b.x,z:b.z,y:80,n:b.wraps})}
const ROUND=[
// Her shadow comes after Dot. In the light she does not come, and with somebody that patient, that is a long wait
(G,b)=>{const c=G.cat,s=b.sh;
  // Too early is only a flicker, so that swiping at a mouse next to a lamp does not hold up the fight
  if(!s||s.f<36)for(const l of b.lamps)if(l.fresh){l.on=50;l.cool=120;say(G,'early',{x:l.x,z:l.z,y:150})}
  if(!s){if(--b.next<=0){if(lit(G,c.x,c.z)){b.next=20;if(!b.waited){b.waited=1;say(G,'wait')}}else{b.sh={x:c.x,z:c.z,f:0};say(G,'hunt',{x:c.x,z:c.z,y:20,who:'luna'})}}return}
  if(++s.f<LOCK)follow(s,c,2.9);
  if(lit(G,s.x,s.z)){if(s.f>=36){dazzle(G,b);return}b.sh=null;b.next=60;say(G,'shy',{x:s.x,z:s.z,y:80});return}
  if(s.f===GROW)say(G,'swoop');
  if(s.f===GROW+LAND){say(G,'slam',{x:s.x,z:s.z,y:0});if(near(c,s.x,s.z,62,27)&&c.y<50)wound(G,17,s.x)}
  if(s.f>GROW+SWOOP){b.sh=null;b.next=40}},
// She waits on one of the three perches, and lets feathers fall
(G,b)=>{const c=G.cat,on=b.lamps.findIndex(l=>l.fresh);
  if(on>=0&&b.f>30){if(on===b.at){dazzle(G,b);return}b.lamps[on].on=60;say(G,'pillow',{x:b.lamps[on].x,z:b.lamps[on].z,y:200});b.fell=[on,0];for(const k of[-80,0,80])quill(G,b,c.x+k,c.z);b.at=[0,1,2].filter(i=>i!==on&&i!==b.at)[0]??b.at;b.f=0;return}
  if(b.f%105===80)quill(G,b,c.x+c.vx*10,c.z)},
// Low along the floor, from one side to the other
(G,b)=>{const c=G.cat;while(G.yarns.length<2){const w=G.L.waves[G.wave].x,left=G.yarns.some(y=>y.x>w)||!G.yarns.length;G.yarns.push(newYarn(w+(left?-1:1)*(90+G.rand()*70),DEPTH*(.35+G.rand()*.35),400,G.yarns.length+b.wraps))}
  // Turning the phone can leave a ball outside the picture
  for(const y of G.yarns)if(!y.vx)y.x=mid(y.x,G.cam+50,G.cam+VIEW-50);
  if(b.st==='line'){b.x=b.dir>0?G.cam-90:G.cam+VIEW+90;if(b.f<GLIDE-32)b.z=mid(b.f<2?c.z:b.z+mid(c.z-b.z,-3*deep(),3*deep()),8,DEPTH-8);if(b.f===1)say(G,'line');if(b.f>=GLIDE){b.st='glide';b.f=0;say(G,'swoop')}return}
  b.x+=b.dir*(10+b.wraps*1.2);if(near(c,b.x,b.z,56,24)&&c.y<50)wound(G,12,b.x-b.dir*40);
  const y=G.yarns.find(y=>y.vx&&near(y,b.x,b.z,64,34));if(y){wrap(G,b,y);return}
  if(b.dir>0?b.x>G.cam+VIEW+110:b.x<G.cam-110)again(G,b)}];
const LUNA={
make:G=>{const lamps=bossLamps(G),x=G.L.waves[G.wave].x;for(const l of lamps){l.on=0;l.burn=200}away(G,1e9);G.yarns=[];return{k:'luna',st:'stalk',f:0,x,z:60*deep(),face:1,lamps,at:1,sh:null,next:70,hits:0,wraps:0,quills:[],dir:-1,shake:0,vx:0}},
// Only while the light has dazzled her
strike(G,c,m){const b=G.boss;if(b.st!=='dazed'||b.f<16||c.hit.includes('boss')||!inReach(b,c,m))return;c.hit.push('boss');b.shake=8;b.hits++;G.stop=4;say(G,'hit',{x:b.x,z:b.z,y:60,big:b.hits===HITS});say(G,'feathers',{x:b.x,z:b.z,y:80});
  if(b.hits>=HITS){b.hits=0;b.st='hurt';b.f=0;b.vx=c.face*5;G.love++;say(G,'round',{x:b.x,z:b.z,y:150,n:G.love})}else if(b.hits%2===0){say(G,'half');b.f=Math.max(b.f,DAZED-14)}},
step(G){if(G.over)return;const b=G.boss,c=G.cat;b.f++;if(b.shake>0)b.shake--;if(b.fell&&++b.fell[1]>70)b.fell=null;
  for(const q of b.quills)if(++q.f===54){say(G,'quill',{x:q.x,z:q.z,y:0});if(near(c,q.x,q.z,34,17)&&c.y<50)wound(G,8,q.x)}b.quills=b.quills.filter(q=>q.f<100);
  if(b.st==='dazed'){if(b.f>DAZED){say(G,'fly');again(G,b)}}
  else if(b.st==='hurt'){b.vx*=.9;b.x+=b.vx;if(b.f>62){again(G,b);rush(G,G.L.rushes[G.love-1]);if(G.love===2){for(const l of b.lamps){l.on=0;l.dead=1}G.bowls.push({x:G.L.waves[G.wave].x,z:70})}say(G,'next',{n:G.love})}}
  else if(b.st==='snag'){b.vx*=.92;b.x+=b.vx;if(b.wraps>=WRAPS){if(b.f>50){G.love=LOVE;b.st='end';b.f=0;b.quills=[];G.yarns=[];giveUp(G)}}else if(b.f>56)again(G,b)}
  else if(b.st!=='end')ROUND[G.love](G,b);
  for(const l of b.lamps)l.fresh=0;b.x=['line','glide'].includes(b.st)?b.x:mid(b.x,G.cam+110,G.cam+VIEW-110);b.z=mid(b.z,8,DEPTH-8)}};
// What to do about her, for the test player
function bossHint(G){const b=G.boss,c=G.cat,s=b.sh;const q=b.quills.find(q=>q.f<54&&near(c,q.x,q.z,44,24));if(q)return{avoid:{x:q.x,z:q.z,side:1}};if(b.st==='dazed')return b.f>16?{hit:b}:{};
  if(!G.love){const l=b.lamps.reduce((a,l)=>Math.abs(l.x-c.x)<Math.abs(a.x-c.x)?l:a);if(!s)return Math.abs(l.x-c.x)>70?{go:l}:{};if(s.f>GROW-8)return{avoid:{x:s.x,z:s.z,side:1}};return s.f<40?{go:{x:l.x-60,z:l.z}}:{hit:l}}
  if(G.love===1&&b.st==='hide')return b.f>45?{hit:b.lamps[b.at]}:{};
  if(G.love===2){const y=G.yarns.filter(y=>!y.y).sort((a,d)=>Math.abs(a.x-c.x)-Math.abs(d.x-c.x))[0],to=-b.dir;if(b.st==='glide'&&(b.x-c.x)*to<170&&(b.x-c.x)*to>-40&&Math.abs(b.z-c.z)<40*deep()&&!(y&&y.vx))return{avoid:{x:b.x,z:b.z}};if(y&&!y.vx&&(b.st==='line'||b.st==='glide')){if(b.st==='glide')return{hit:y};return{go:{x:y.x-to*62,z:y.z}}}}
  return{}}

STAGES.sheshed={bold:1,length:7700,pages:[3,4,3],outro:2,boss:LUNA,
rooms:[[0,2900],[3200,7700]],doors:[{x:2570,z:70,floor:1,to:3360,on:1}],
bowls:[[1680,40],[4300,96],[5230,40],[6480,100]],
crates:[[980,30,''],[1640,100,'milk'],[2330,34,'milk'],[4260,34,''],[5180,100,'milk'],[6150,36,'milk'],[1700,24,''],[2280,100,'mouse'],[4420,100,'gerbil'],[5240,100,''],[6200,100,'']],
yarns:[[640,74],[1180,60],[1420,92],[1930,50],[2170,88],[4930,84],[5800,76]],
lamps:[[3690,44],[4060,86],[4560,52],[4960,40],[5420,80],[5790,40],[6520,44],[6800,44],[7080,44]],
baskets:[3560,4180,4700,5560,6060],
waves:[
{x:560,foes:[['mouse',1],['ant',1]],more:[[['mouse',1],['ant',-1]]]},
{x:1300,foes:[['rat',1,1],['ant',1]],more:[[['ant',1],['ant',-1],['gerbil',1]]]},
{x:2050,foes:[['hamster',1],['centi',-1]],more:[[['spider',1],['gerbil',-1],['ant',1],['ant',-1]]]},
{x:3850,foes:[['mouse',1],['ant',-1]],more:[[['mouse',1],['spider',1]]],think:0},
{x:4750,foes:[['molerat',1],['ant',-1]],more:[[['gerbil',1],['gerbil',-1]],[['spider',1],['ant',-1]]]},
{x:5650,foes:[['rat',1,1],['snake',-1]],more:[[['guinea',1],['ant',-1],['ant',1]],[['hamster',1],['spider',-1],['ant',1]]]},
{x:6800,foes:[['mouse',1]],boss:'luna',think:1,helpers:3}],
rushes:[[['mouse',1],['ant',-1]],[['ant',1],['ant',-1]]],
make(G){const k=deep(),x0=G.cat.x-80;G.yarns=this.yarns.filter(y=>y[0]>x0).map(([x,z],i)=>newYarn(x,z*k,0,i));G.lamps=this.lamps.map(([x,z])=>({x,z:z*k,on:0,burn:BURN}));G.lost=0;G.prey=null;G.ride=null;away(G,230)},
step(G){rideStep(G);if(G.ride)return;for(const l of G.lamps)if(l.cool>0)l.cool--;for(const l of G.lamps)if(l.on>0&&--l.on===0)say(G,'lampoff',{x:l.x,z:l.z,y:110});yarnStep(G);owlStep(G);preyStep(G)},
strike(G,c,m){for(const l of G.lamps)if(inReach(l,c,m))lampOn(G,l);
  for(const y of G.yarns)if(!y.y&&!c.hit.includes(y)&&inReach(y,c,m)){c.hit.push(y);rollYarn(G,y,(m.both&&(y.x-c.x)*c.face<0?-1:1)*c.face*(m.down?13:10.5))}
  // A good swat, just as she comes down, and she thinks better of it
  const o=G.owl;if(o.st==='swoop'&&!o.miss&&!o.held&&o.f<=LAND&&inReach(o,c,m)){o.miss=1;G.stop=5;say(G,'swat',{x:o.x,z:o.z,y:90})}},
resize(G,k){for(const o of[...G.yarns,...G.lamps,G.owl,...G.boss?.quills||[],G.boss?.sh])if(o?.z!==undefined)o.z*=k;if(G.prey)G.prey.z0*=k},
hint(G){const o=G.owl;if(G.ride)return{};if(G.boss)return bossHint(G);if(o.foe||o.lamp||o.st==='away')return{};if(o.st==='hunt'&&o.f>LOCK-20||o.st==='swoop'&&o.f<LAND+2)return near(G.cat,o.x,o.z,90,40)?{avoid:{x:o.x,z:o.z,side:1}}:{};return{}},
lit,near,times:{GROW,LOCK,SWOOP,LAND,RIDE,GLOW,GLIDE,DAZED,PERCH,HITS}};
})();
