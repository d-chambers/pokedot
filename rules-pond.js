// Only rules, like levels.js, so they also run in Node. The duck pond: its water, its ducks, muskrats and beavers, and the goose.
"use strict";
(()=>{
// Water is where Dot is slow and gets soaked. As soon as he is back on something dry he shakes himself, and whoever is near gets all of it
MOVES.shake={dur:28,on:6,off:18,reach:124,z:52,dmg:10,push:6,down:1,both:1};
const SOAKED=40,SLOW=.52;
FOES.duck={hp:28,speed:1.9,dmg:10,windup:36,lunge:7.8,rest:54,size:1.15,h:66,bug:1,no:'That’s a duck!',swims:1.55,step:duckStep,
  // Like water off a duck's back
  block(G,f){if(G.cat.st!=='shake')return;say(G,'pondback',{x:f.x,z:f.z,y:60});return true}};
FOES.muskrat={hp:38,speed:1.8,dmg:12,windup:38,lunge:7.8,rest:66,size:1.25,h:58,swims:2,
  // It only comes up to bite, or when it has to walk
  step(G,f){f.dive=f.st==='come'&&f.y<=0&&wet(G,f.x,f.z)},
  block(G,f){if(!f.dive)return;say(G,'pondmiss',{x:f.x,z:f.z,y:10});return true}};
FOES.beaver={hp:40,speed:1.7,dmg:9,windup:54,lunge:0,rest:0,size:1.4,h:66,swims:1.7,step:beaverStep,
  block(G,f){if(f.open>0||!['come','wind'].includes(f.st))return;f.shake=8;say(G,'pondtail',{x:f.x,z:f.z,y:50});return true}};

// ---------- What is wet ----------
// All of these are measured on a floor 130 deep: ponds [x, z, half as wide, half as deep], lily pads [x, z, half as wide], bridges [from x, to x, from z, to z]
const PONDS=[[690,122,165,30],[1200,72,265,46],[1870,65,320,95],[2640,122,250,40],[3400,74,300,50],[4110,65,365,95],[4900,64,185,38]],
PADS=[[1040,70,52],[1200,88,52],[1360,62,52],[3270,84,56],[3510,60,56],[3840,34,56],[3950,92,58],[4090,48,60],[4225,96,58],[4350,42,56]],
BRIDGES=[[1530,2210,42,90]],
// The dry places in the last round
RAFTS=[[-345,38,66],[-120,92,66],[115,40,66],[345,90,66]],PADDEEP=.4;
const deep=()=>DEPTH/130,inPond=([X,Z,w,d],x,z)=>((x-X)/w)**4+((z/deep()-Z)/d)**4<1,onPad=([X,Z,r],x,z,more=1)=>((x-X)/r)**2+((z/deep()-Z)/(r*PADDEEP))**2<more;
const rafts=G=>{const W=G.L.waves.at(-1).x;return RAFTS.map(([x,z,r])=>[W+x,z,r])};
const padAt=(G,x,z)=>(G.flood>.5?rafts(G):PADS).find(p=>onPad(p,x,z,1.25));
function wet(G,x,z){if(G.flood>.5)return !padAt(G,x,z);return PONDS.some(p=>inPond(p,x,z))&&!BRIDGES.some(([a,b,q,r])=>x>a&&x<b&&z/deep()>q&&z/deep()<r)&&!padAt(G,x,z)}

// ---------- Animals ----------
// A beaten duck flaps away over everybody's heads
function duckStep(G,f){if(f.st!=='flee')return;if(f.f===1&&G.rand()<.4)say(G,'pondshoo');f.face=f.x<G.cat.x?-1:1;f.vx=f.face*5.5;f.vy=4.4;if(f.f>45)f.gone=1;return true}
const leave=(G,f)=>{f.st='flee';f.f=0;f.vx=0;f.hp=f.top;say(G,'ponddove',{x:f.x,z:f.z,y:50})};
// Its tail stops everything. After a slap that tail is stuck in the mud for a moment (open), and that is the only chance. It never holds up the level: it leaves by itself
function beaverStep(G,f,walk){const F=FOES.beaver,c=G.cat,dx=c.x-f.x,dz=c.z-f.z,set=st=>{f.st=st;f.f=0};f.age=(f.age||0)+1;if(f.open>0)f.open--;
  if(f.st==='come'){f.face=Math.sign(dx)||1;let s=dx>0?-1:1;if(c.x+s*190<G.cam+34||c.x+s*190>G.cam+VIEW-34)s=-s;walk(c.x+s*190,mid(c.z,6,DEPTH-6),F.speed);
    if(f.age>1500){leave(G,f);return true}if(f.cool<=0&&!G.over&&Math.abs(dx)>90&&Math.abs(dx)<290&&Math.abs(dz)<16){set('wind');f.vx=0;say(G,'warn',{x:f.x,z:f.z,y:F.h})}}
  else if(f.st==='wind'){f.vx=0;if(f.f>=F.windup){set('rest');f.open=125;G.surf.push({x:f.x+f.face*50,z:f.z,v:f.face*5.4,f:0,dmg:F.dmg});say(G,'pondslap',{x:f.x+f.face*40,z:f.z,y:0})}}
  else if(f.st==='rest'){f.vx*=.8;if(!(f.open>0)){set('come');f.cool=40+G.rand()*50}}
  else if(f.st==='hurt'){f.vx*=.85;if(f.f>16)set('rest')}
  else if(f.st==='fall'){f.vx*=.9;if(f.y<=0&&f.f>4){if(f.hp<=0){if(f.f>14){beaten(G,f);f.f=DIZZY-230}}else if(f.f>34)set('rest')}}
  else if(f.st==='dizzy'){f.vx*=.85;if(f.f>DIZZY)leave(G,f)}
  else if(f.st==='caught'){f.vx=0;if(f.f===1)say(G,'pondtriumph',{x:f.x,z:f.z,y:80});if(f.f>24)f.gone=1}
  else if(f.st==='flee'){f.vx=0;if(f.f>42)f.gone=1}
  return true}
// A mother and her ducklings cross the fight. Everybody is polite until they are gone. The last duckling decides that Dot is its mother
const KIDS=5,familyIn=G=>G.family&&G.family.x>G.cam-60&&G.family.x<G.cam+VIEW+60;
function familyStep(G){const W=G.L.waves[3];if(!G.family&&!G.chick&&G.locked&&G.wave===3&&++G.famT>200){G.family={x:G.cam+VIEW+70,z:DEPTH*.36,kids:KIDS,v:(VIEW+300)/470};say(G,'pondfamily')}
  const m=G.family;if(m){m.x-=m.v;if(familyIn(G))for(const f of G.foes)if(f.st==='come')f.cool=Math.max(f.cool,26);
    const last=m.x+60+(KIDS-1)*40;if(m.kids===KIDS&&last<G.cat.x+40&&last<G.cam+VIEW-30){m.kids--;G.chick={x:last,z:m.z,f:0,go:0};say(G,'pondchick',{x:last,z:m.z,y:40})}
    if(m.x<G.cam-420&&m.kids<KIDS)G.family=null}
  // It keeps up on land and in the water, and nothing ever touches it
  const k=G.chick,c=G.cat;if(k){k.f++;const dx=c.x-c.face*54-k.x,dz=c.z-3-k.z,d=Math.hypot(dx,dz),s=k.f<70?0:d>30||k.go&&d>8?Math.min(6.4,1+d*.045):0;k.go=s>0;if(s){k.x+=dx/d*s;k.z+=dz/d*s*.8;if(Math.abs(dx)>4)k.face=Math.sign(dx)}else if(k.f>=70)k.face=c.face}}

// ---------- The goose ----------
// Three rounds. Honking: the noise rolls over the floor in a ring, and Dot jumps over it. Charging: on dry land it cannot stop, and ends up with its beak in the mud, but in the water it just glides on.
// Then it honks so loudly that the pond comes over the edge. It dives at Dot from the air, and if he stood on a lily pad, it gets the pad for a collar
const HITS=4,RING=6.2,FLAT=.36,LOCK=46;
// Gives everybody but the goose a moment to notice the ring first
const ringAt=(o,q)=>Math.hypot(o.x-q.x,(o.z-q.z)/FLAT)-q.r;
const GOOSE_RULES={
make:G=>{say(G,'pondhonk',{big:1});return{k:'goose',st:'walk',f:0,x:G.L.waves[G.wave].x+320,z:DEPTH*.5,y:0,face:-1,vx:0,wait:70,left:2,reps:0,hit:0,shake:0,wetGo:0}},
strike(G,c,m){const b=G.boss;if(m===MOVES.shake||b.y>60||!inReach(b,c,m)||['hurt','end','fly','dive','flood'].includes(b.st)||c.hit.includes('boss'))return;c.hit.push('boss');b.shake=8;
  if(b.st!=='stuck'){say(G,'pondhiss',{x:b.x,z:b.z,y:130});return}
  b.reps++;G.stop=4;say(G,'hit',{x:b.x,z:b.z,y:60,big:b.reps===HITS});say(G,'pondrep',{x:b.x,z:b.z,y:150,n:b.reps});
  if(b.reps>=HITS){b.reps=0;b.st='hurt';b.f=0;b.vx=c.face*5;b.pad=null;G.love++;say(G,'pondround',{n:G.love})}},
step(G){if(G.over)return;const b=G.boss,c=G.cat;b.f++;if(b.shake>0)b.shake--;const dx=c.x-b.x,dz=c.z-b.z,L=G.cam+90,R=G.cam+VIEW-90,set=st=>{b.st=st;b.f=0},to=(x,z,s)=>{const ax=x-b.x,az=z-b.z,d=Math.hypot(ax,az);if(d>s){b.x+=ax/d*s;b.z+=az/d*s;return}return true},W=G.L.waves[G.wave],
  stuck=how=>{set('stuck');b.how=how;say(G,'pondstuck',{x:b.x,z:b.z,y:150,how})},knock=()=>{for(const f of G.foes)if(!under(f)&&!f.dive&&!['caught','dizzy','fall','flee'].includes(f.st)&&Math.abs(f.x-b.x)<60&&Math.abs(f.z-b.z)<26)harm(G,f,10,b.face*6,1)};
  if(b.st==='end'){G.flood=Math.max(0,G.flood-.012);return}
  if(b.st==='hurt'){b.vx*=.9;b.x+=b.vx;if(b.f>56){b.hit=0;b.wait=40;
    if(G.love>=LOVE){set('end');say(G,'pondhonk',{soft:1});giveUp(G)}
    else if(G.love===1){set('walk');rush(G,G.L.rushes[0])}
    else{set('flood');say(G,'pondflood')}}}
  else if(b.st==='stuck'){const r2=b.how==='pad'?200:b.how==='mud'?175:165;if(b.f>(b.hit?r2-50:r2)){b.hit=0;b.pad=null;b.wait=30;b.left=2;set(G.love===2?'fly':'walk');say(G,'pondfree')}}
  // Round 1
  else if(!G.love){b.face=Math.sign(dx)||1;
    if(b.st==='walk'){let s=dx>0?-1:1;if(c.x+s*250<L||c.x+s*250>R)s=-s;to(mid(c.x+s*250,L,R),mid(c.z,DEPTH*.2,DEPTH*.8),2.7);if(b.f>b.wait&&Math.abs(dx)>150){set('wind');say(G,'warn',{x:b.x,z:b.z,y:170})}}
    else if(b.st==='wind'&&b.f>=(b.left<2?34:52)){set('hit');b.left--;G.rings.push({x:b.x+b.face*60,z:b.z,r:0,f:0,id:G.next++});say(G,'pondhonk',{x:b.x+b.face*90,z:b.z,y:150,big:1})}
    else if(b.st==='hit'&&b.f>24){if(b.left>0)set('wind');else stuck('puff')}}
  // Round 2
  else if(G.love===1){
    if(b.st==='walk'){const x=dx>0?L:R,there=to(x,mid(c.z,10,DEPTH-10),5);b.face=there?Math.sign(dx)||1:Math.sign(x-b.x)||1;if(there&&b.f>b.wait){set('wind');say(G,'warn',{x:b.x,z:b.z,y:170})}}
    else if(b.st==='wind'){b.face=Math.sign(dx)||1;b.z+=mid(c.z-b.z,-1.2,1.2)*(b.f<34);if(b.f>=50){set('charge');b.hit=0;b.end=mid(c.x+b.face*150,L-20,R+20);say(G,'pondhonk',{x:b.x,z:b.z,y:120})}}
    else if(b.st==='charge'){b.x+=b.face*11;knock();if(Math.abs(c.x-(b.x+b.face*40))<72&&Math.abs(dz)<24&&c.y<60&&wound(G,12,b.x))b.hit=1;
      if((b.x-b.end)*b.face>=0){if(wet(G,b.x,b.z)){b.wetGo++;set('smug');say(G,'pondsmug',{x:b.x,z:b.z,y:150})}else stuck('mud')}}
    else if(b.st==='smug'&&b.f>44){set('walk');b.wait=20}}
  // Round 3
  else if(b.st==='flood'){b.y=Math.min(150,b.y+2.4);if(b.f%36===8&&b.f<110)say(G,'pondhonk',{x:b.x,z:b.z,y:b.y+120,big:1});G.flood=Math.min(1,G.flood+.009);if(G.flood>=1){set('fly');rush(G,G.L.rushes[1]);G.bowls.push({x:W.x-120,z:92*deep()})}}
  // It hangs in the air over Dot. When the ring under him turns red, it has made up its mind (LOCK steps before it drops)
  else if(b.st==='fly'){b.y+=mid(150-b.y,-5,5);const lock=b.wait+80;if(b.f<lock){b.face=Math.sign(dx)||b.face;to(c.x,c.z,4.6);b.tx=b.x;b.tz=b.z}else{if(b.f===lock)say(G,'warn',{x:b.x,z:b.z,y:200});if(b.f>=lock+LOCK){set('dive');b.hit=0}}}
  else if(b.st==='dive'){b.y=Math.max(0,b.y-11);if(!b.y){knock();say(G,'pondsplash',{x:b.x,z:b.z,y:0});if(Math.abs(dx)<72&&Math.abs(dz)<28&&c.y<50&&wound(G,13,b.x))b.hit=1;const p=padAt(G,b.x,b.z);if(p){b.pad=p;stuck('pad')}else{set('smug');say(G,'pondsmug',{x:b.x,z:b.z,y:150})}}}
  else if(b.st==='smug'&&b.f>40){set('fly');b.wait=20}
  if(b.st==='stuck'||b.st==='hurt'&&G.love<LOVE)b.y=0;
  b.x=mid(b.x,G.cam+60,G.cam+VIEW-60);b.z=mid(b.z,8,DEPTH-8)}};

// ---------- Every step ----------
// Everybody moved as if the floor were dry, so in the water some of that is taken back, or added
function swim(G,o,k,lo,hi){if(o.px!==undefined&&k!==1&&!(o.y>0)){o.x=mid(o.px+(o.x-o.px)*k,lo,hi);o.z=mid(o.pz+(o.z-o.pz)*k,2,DEPTH-2)}o.px=o.x;o.pz=o.z}
function pondStep(G){const c=G.cat,swamp=!(c.y>0)&&wet(G,c.x,c.z);
  if(swamp){c.run=0;c.wet=Math.min(120,c.wet+1);if(!c.paddling)say(G,'pondsoak',{x:c.x,z:c.z,y:0})}
  else if(!(c.y>0)&&['idle','walk'].includes(c.st)&&!G.over){if(c.wet>=SOAKED){start(c,'shake');c.vx=0;c.fluffy=130;c.wet=0;say(G,'pondshake',{x:c.x,z:c.z,y:50})}else if(c.wet>0)c.wet--}
  if(!(c.y>0))c.paddling=swamp;if(c.fluffy>0)c.fluffy--;
  swim(G,c,swamp?SLOW:1,G.cam+44,Math.min(G.cam+VIEW,G.L.length)-44);
  for(const f of G.foes){const w=!(f.y>0)&&wet(G,f.x,f.z),k=FOES[f.k].swims;f.wet=w;swim(G,f,w&&(f.st==='come'||f.st==='lunge')?k?f.st==='lunge'?1.15:k:.6:1,-1e5,1e5)}
  // Waves from a beaver's tail, and rings from the goose
  for(const s of G.surf){s.x+=s.v;s.f++;if(!s.done&&Math.abs(c.x-s.x)<30&&Math.abs(c.z-s.z)<26*deep()&&c.y<32){if(wound(G,s.dmg,s.x-s.v*9))c.wet=SOAKED;s.done=1}if(s.x<G.cam-90||s.x>G.cam+VIEW+90||s.f>190)s.gone=1}G.surf=G.surf.filter(s=>!s.gone);
  for(const q of G.rings){q.f++;q.r+=RING;const d=ringAt(c,q);if(!q.done&&d<8){q.done=1;if(d>-22&&c.y<26&&wound(G,10,q.x)&&G.boss)G.boss.hit=1}if(q.r>VIEW+300)q.gone=1}G.rings=G.rings.filter(q=>!q.gone);
  if(!G.boss)G.flood=0;familyStep(G)}
// Swiping at a family is out of the question
function manners(G,c,m){const q=G.family;if(!q||c.hit.includes('family')||Math.abs(q.z-c.z)>m.z+4||c.y>60)return;for(let i=0;i<=q.kids;i++){const dx=((i?q.x+60+(i-1)*40:q.x)-c.x)*c.face;if(dx>(m.both?-m.reach:-20)&&dx<m.reach){c.hit.push('family');c.vx=-c.face*7;say(G,'pondmadam',{x:q.x,z:q.z,y:80});return}}}
function hint(G){const c=G.cat,b=G.boss;if(c.y<=0){if(G.surf.some(s=>!s.done&&Math.abs(s.z-c.z)<30*deep()&&(c.x-s.x)/s.v>0&&(c.x-s.x)/s.v<14))return{jump:1};if(G.rings.some(q=>!q.done&&ringAt(c,q)<RING*9))return{jump:1}}
  if(!b||b.st==='end'||!G.locked)return;if(b.st==='stuck')return{hit:{x:b.x+(b.how==='pad'?0:0),z:b.z}};
  if(G.love===1){if(b.st==='charge'||b.st==='wind'&&b.f>34)return{avoid:{x:b.x,z:b.z}};
    // Somewhere with dry land behind it
    if(['walk','wind','smug'].includes(b.st)&&!G.foes.some(f=>!out(f)))return{go:{x:b.x>c.x?Math.max(G.cam+120,4640):Math.min(G.cam+VIEW-120,5160),z:DEPTH/2}}}
  if(G.love===2){const near=rafts(G).map(p=>({x:p[0],z:p[1]*deep()})).sort((p,q)=>Math.abs(p.x-c.x)-Math.abs(q.x-c.x));if(b.st==='flood')return{go:near[0]};if(b.st==='fly'||b.st==='dive'){if(b.st==='dive'||b.f>=b.wait+80){const p=near.find(p=>Math.abs(p.x-b.tx)>130);return{go:p}}if(!G.foes.some(f=>!out(f)&&!f.dive))return{go:near[0]}}}}

STAGES.pond={giant:1,bold:1,length:5400,pages:[2,3,3],outro:2,boss:GOOSE_RULES,ponds:PONDS,pads:PADS,bridges:BRIDGES,rafts,wet,padAt,PADDEEP,FLAT,LOCK,familyIn,
make(G){G.surf=[];G.rings=[];G.flood=0;G.family=null;G.famT=0;Object.assign(G.cat,{wet:0,fluffy:0,paddling:false});G.chick=G.wave>3?{x:G.cat.x-60,z:G.cat.z,f:99,go:0,face:1}:null},
step:pondStep,strike:manners,hint,
resize(G,k){for(const o of[...G.surf,...G.rings,G.family,G.chick])if(o)o.z*=k;for(const o of[G.cat,...G.foes])if(o.pz!==undefined)o.pz*=k;if(G.boss?.tz)G.boss.tz*=k},
bowls:[[2300,40],[3010,60],[3740,60],[4480,100]],
crates:[[880,40,'milk'],[2380,96,'milk'],[3080,100,''],[3790,100,'milk'],[4550,30,'milk'],[820,100,''],[1500,28,'mouse'],[1560,100,''],[2300,26,''],[3720,26,'muskrat'],[4480,26,'']],
waves:[
{x:480,foes:[['duck',1],['mouse',1]],more:[[['duck',-1],['mouse',1]]]},
{x:1150,foes:[['muskrat',1],['ant',-1]],more:[[['mouse',-1],['ant',1],['ant',1]]],think:0},
{x:1850,foes:[['duck',1],['duck',-1]],more:[[['muskrat',1],['duck',-1]],[['snake',1],['muskrat',-1]]]},
{x:2600,foes:[['rat',1],['spider',-1]],more:[[['gerbil',1],['ant',-1],['ant',1]]]},
{x:3350,foes:[['beaver',1],['ant',-1]],more:[[['muskrat',-1],['ant',1]],[['rat',1],['duck',-1]]]},
{x:4100,foes:[['duck',1],['muskrat',-1]],more:[[['snake',1],['duck',-1],['mouse',1]],[['beaver',1],['muskrat',-1]]]},
{x:4900,foes:[['duck',1]],boss:'goose',think:1,helpers:0}],
rushes:[[['muskrat',1],['duck',-1]],[['muskrat',-1]]]};
})();
