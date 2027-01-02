// The crawl space, Grandpa's Shop and Royal's tunnels: their fights, hazards and bosses. Only rules, like fight.js, so they also run in Node.
// A foe is [kind, side it comes from, 1 if it wears a thimble helmet, or 2 if it goes to Royal's gym]. crates: [x, z, what is inside]. G.love counts how far Dot has got with a boss.
"use strict";
const rush=(G,group)=>{group.forEach(([k,s,hat],i)=>spawn(G,k,s,0,i,hat));say(G,'rush')};
// Once their boss gives up, so do the others
const giveUp=G=>{for(const f of G.foes)if(!out(f)){f.hp=0;f.hat=0;f.y=0;f.vy=0;beaten(G,f)}ponder(G,G.L.outro)};
const inReach=(o,c,m)=>{const dx=(o.x-c.x)*c.face;return dx>=(m.both?-m.reach:-30)&&dx<=m.reach+12&&Math.abs(o.z-c.z)<=m.z+8&&c.y<80};

// ---------- Playdough ----------
// His shadow cannot be hurt, and its paw comes down where Dot stands. That shakes the flashlight out of its hiding place. Swipe the flashlight three times and he runs out of places to hide
// In an easy game the paw takes a third longer to come down
const PAW=58,pawAt=G=>Math.round((PAW-G.love*6)*(G.mode==='easy'?1.35:1)),LAMPS=[190,480,770];
const PLAYDOUGH={
make:G=>{const x=G.L.waves[G.wave].x-480;return{k:'playdough',st:'lurk',f:0,x0:x,lamp:{x:x+770,z:70,st:'off',f:0},paw:null,next:60}},
strike(G,c,m){const b=G.boss,l=b.lamp;if(b.st!=='lurk'||l.st!=='on'||!inReach(l,c,m))return;l.st='spin';l.f=0;b.st='shown';b.f=0;b.paw=null;G.love++;G.stop=6;say(G,'lamp',{x:l.x,z:l.z,y:40,n:G.love})},
step(G){if(G.over)return;const b=G.boss,l=b.lamp,c=G.cat;b.f++;l.f++;
  if(b.st==='shown'){if(b.f<100)return;
    if(G.love>=LOVE){b.st='end';giveUp(G);return}
l.st='off';b.st='lurk';b.f=0;b.next=60;rush(G,G.L.rushes[G.love-1]);return}
  if(b.st!=='lurk')return;
  const p=b.paw;if(!p){if(--b.next<=0){b.paw={x:c.x,z:c.z,f:0};say(G,'paw')}return}
  if(++p.f===pawAt(G)){p.down=1;say(G,'slam',{x:p.x,z:p.z,y:0});
    // The flashlight turns up, as far from Dot as it can
    if(l.st==='off'){l.x=b.x0+LAMPS.reduce((a,q)=>Math.abs(b.x0+q-c.x)>Math.abs(b.x0+a-c.x)?q:a);l.z=28+G.rand()*74;l.st='on';l.f=0;say(G,'glow',{x:l.x,z:l.z,y:40})}
    if(Math.abs(c.x-p.x)<74&&Math.abs(c.z-p.z)<30&&c.y<50)wound(G,14,p.x);
    for(const f of G.foes)if(!under(f)&&!['caught','dizzy','fall','flee'].includes(f.st)&&Math.abs(f.x-p.x)<74&&Math.abs(f.z-p.z)<30)harm(G,f,10,Math.sign(f.x-p.x||1)*5,1)}
  if(p.f>pawAt(G)+26){b.paw=null;b.next=125-G.love*22+G.rand()*50}}};

STAGES.crawl={length:5400,pages:[2,4,4],outro:2,boss:PLAYDOUGH,
bowls:[[2330,40],[3700,90],[4480,50]],
crates:[[900,30,'milk'],[1560,96,''],[2960,34,'milk'],[4430,100,'milk'],[4540,24,''],[820,100,''],[2250,26,'mouse'],[2290,104,''],[3680,26,'rat'],[3760,104,'']],
steam:[[1130,40,0],[1960,90,120],[2700,46,60],[3300,84,0],[3480,30,150],[4140,60,90]],
waves:[
{x:480,foes:[['mouse',1],['ant',1]]},
{x:1150,foes:[['ant',1],['spider',1]],more:[[['mouse',-1],['ant',1]]]},
{x:1850,foes:[['molerat',1]],more:[[['ant',1],['ant',-1]]],think:0},
{x:2600,foes:[['rat',1],['centi',-1]],more:[[['molerat',1],['ant',1]]]},
{x:3350,foes:[['big',1],['molerat',-1]],more:[[['mouse',1],['ant',-1]]]},
{x:4100,foes:[['snake',1],['rat',-1]],more:[[['molerat',1],['ant',-1],['ant',1]]]},
{x:4900,foes:[['mouse',1]],boss:'playdough',think:1}],
rushes:[[['mouse',1],['ant',-1]],[['spider',1],['molerat',-1]]]};

// ---------- Carpenter ----------
// Everything bounces off him, until his last swing, when his chisel sticks in the floor. It sticks for less long if it hit Dot first. Each time he is hit he swings once more in a row
const CHISEL=100;
const CARPENTER_RULES={
make:G=>({k:'carpenter',st:'walk',f:0,x:G.L.waves[G.wave].x+300,z:64,face:-1,vx:0,wait:80,swings:0,shake:0}),
strike(G,c,m){const b=G.boss;if(!inReach(b,c,m)||b.st==='hurt'||b.st==='end'||c.hit.includes('boss'))return;c.hit.push('boss');b.shake=8;
  if(b.st!=='stuck'){say(G,'tink',{x:b.x,z:b.z,y:110});return}
  b.st='hurt';b.f=0;b.vx=c.face*6;G.love++;G.stop=8;say(G,'hit',{x:b.x,z:b.z,y:60,big:1});say(G,'ow',{x:b.x,z:b.z,y:130,n:G.love})},
step(G){if(G.over)return;const b=G.boss,c=G.cat;b.f++;if(b.shake>0)b.shake--;const dx=c.x-b.x,dz=c.z-b.z,set=st=>{b.st=st;b.f=0};
  if(b.st==='end')return;
  if(b.st==='hurt'){b.vx*=.9;b.x+=b.vx;if(b.f>56){if(G.love>=LOVE){set('end');giveUp(G)}else{set('walk');b.wait=70;rush(G,G.L.rushes[G.love-1])}}}
  else if(b.st==='walk'){b.face=Math.sign(dx)||1;const tx=c.x-b.face*CHISEL,ax=tx-b.x,az=dz,d=Math.hypot(ax,az),s=1.9+G.love*.45;if(d>5){b.x+=ax/d*s;b.z+=az/d*s*.75}
    if(b.f>b.wait&&Math.abs(dx)<CHISEL+34&&Math.abs(dz)<14){set('wind');b.swings=G.love+1;b.hit=0;b.quick=0;say(G,'warn',{x:b.x,z:b.z,y:120})}}
  else if(b.st==='wind'){const len=b.quick?30:54-G.love*6;
    // Between two swings he turns and shuffles after Dot, then stands still for a moment
    if(b.quick&&b.f<12){b.face=Math.sign(dx)||1;b.x+=Math.sign(Math.abs(dx)-CHISEL)*b.face*3;b.z+=mid(dz,-3,3)}
    if(b.f>=len){set('hit');const hx=b.x+b.face*CHISEL;say(G,'chop',{x:hx,z:b.z,y:0});if(Math.abs(c.x-hx)<66&&Math.abs(dz)<26&&c.y<40&&wound(G,14,b.x))b.hit=1}}
  else if(b.st==='hit'){if(b.f>14){if(--b.swings>0){set('wind');b.quick=1}else{set('stuck');say(G,'stuck',{x:b.x,z:b.z,y:130})}}}
  else if(b.st==='stuck'&&b.f>(b.hit?90:180)){set('walk');b.wait=40;say(G,'free')}
  b.x=mid(b.x,G.cam+60,G.cam+VIEW-60);b.z=mid(b.z,8,DEPTH-8)}};

STAGES.shop={length:5400,pages:[2,3,4],outro:2,boss:CARPENTER_RULES,
bowls:[[2280,84],[3760,40],[4500,90]],
crates:[[860,96,'milk'],[1500,30,'hammer'],[2350,30,'milk'],[3000,96,'saw'],[3700,100,'milk'],[4440,34,'wrench'],[4560,40,'milk'],[900,24,''],[1560,100,''],[2290,104,'hamster'],[2960,26,''],[3060,30,'mouse'],[3780,26,'']],
glue:[[1260,70,74],[2080,40,80],[2720,92,84],[3440,60,92],[4020,36,70],[4250,96,70]],
waves:[
{x:480,foes:[['ant',1],['mouse',1]]},
{x:1150,foes:[['rat',1,1]],more:[[['ant',-1],['mouse',1]]],think:0},
{x:1850,foes:[['hamster',1],['ant',-1]],more:[[['spider',1]]]},
{x:2600,foes:[['rat',1,1],['spider',-1],['ant',1]],more:[[['ant',1],['ant',-1],['spider',1]]]},
{x:3350,foes:[['hamster',1],['centi',-1],['ant',1]],more:[[['rat',1,1],['ant',1],['spider',-1]]]},
{x:4100,foes:[['rat',1,1],['rat',-1,1]],more:[[['hamster',1],['ant',-1],['spider',1]],[['big',1],['ant',-1]]]},
{x:4900,foes:[['mouse',1]],boss:'carpenter',think:1}],
rushes:[[['mouse',1],['ant',-1]],[['spider',1],['rat',-1,1]]]};

// ---------- Royal ----------
// It is a workout to him. Set 1: he throws dumbbells. Set 2: he charges. After each set he has to rest, and hits count as reps. Then he lifts a barbell that is too heavy, and Dot has to help him with it
const REPS=4,FLY=46,SPOT=120;
const bump=(G,x,z,rx,rz,dmg,high)=>{const c=G.cat;if(Math.abs(c.x-x)<rx&&Math.abs(c.z-z)<rz&&c.y<high)return wound(G,dmg,x)};
const ROYAL_RULES={
make:G=>({k:'royal',st:'walk',f:0,x:G.L.waves[G.wave].x+300,z:64,face:-1,vx:0,wait:70,reps:0,left:3,bells:[],hit:0,shake:0,lift:0}),
strike(G,c,m){const b=G.boss;if(!inReach(b,c,m)||['hurt','end','water'].includes(b.st)||c.hit.includes('boss'))return;c.hit.push('boss');
  if(b.pin){b.lift+=9;say(G,'tug',{x:b.x,z:b.z,y:70});return}
  b.shake=8;if(b.st!=='stuck'){say(G,'block',{x:b.x,z:b.z,y:120});return}
  b.reps++;G.stop=4;b.x+=c.face*5;say(G,'hit',{x:b.x,z:b.z,y:60,big:b.reps===REPS});say(G,'rep',{x:b.x,z:b.z,y:140,n:b.reps});
  if(b.reps===REPS){b.reps=0;b.hit=0;b.st='hurt';b.f=0;b.vx=c.face*6;G.love++;say(G,'set',{n:G.love})}},
step(G){if(G.over)return;const b=G.boss,c=G.cat;b.f++;if(b.shake>0)b.shake--;const dx=c.x-b.x,dz=c.z-b.z,L=G.cam+80,R=G.cam+VIEW-80,set=st=>{b.st=st;b.f=0},to=(x,z,s)=>{const ax=x-b.x,az=z-b.z,d=Math.hypot(ax,az);if(d>s){b.x+=ax/d*s;b.z+=az/d*s;return}return true},W=G.L.waves[G.wave];
  for(const q of b.bells){q.f++;if(q.roll){q.x+=q.roll;if(bump(G,q.x,q.z,38,20,7,34))q.gone=1;if(q.x<G.cam-80||q.x>G.cam+VIEW+80)q.gone=1}else if(q.f===FLY){say(G,'clang',{x:q.tx,z:q.z,y:0});if(bump(G,q.tx,q.z,56,24,8,50))b.hit=1}else if(q.f>FLY+40)q.gone=1}
  b.bells=b.bells.filter(q=>!q.gone);if(b.st==='end')return;
  if(b.st==='hurt'){b.vx*=.9;b.x+=b.vx;if(b.f>56){if(G.love===1){set('walk');b.wait=50;b.left=2;rush(G,G.L.rushes[0])}else{set('water');G.bowls.push({x:W.x-150,z:78});say(G,'water')}}}
  else if(b.st==='water'){b.face=Math.sign(dx)||1;if(b.f>250){set('lift');rush(G,G.L.rushes[1]);say(G,'heavy')}}
  // The barbell. A plate rolls off every time he pushes it up, and then he is stuck under it
  else if(b.st==='lift'){if(b.up===undefined){if(to(W.x,DEPTH*.45,3)){b.up=0;b.f=0}}else{b.face=1;if(b.f%80===40){b.up++;const s=Math.sign(dx)||1;b.bells.push({roll:s*5.4,x:b.x+s*60,z:c.z,f:0});say(G,'plate')}if(b.up>=4&&b.f%80===79){b.pin=1;set('stuck');say(G,'pinned',{x:b.x,z:b.z,y:120})}}}
  else if(b.pin){b.lift=Math.max(0,b.lift+(Math.abs(dx)<96&&Math.abs(dz)<Math.max(36,DEPTH*.3)&&c.y<=0?.8:-.15));if(b.lift>=SPOT){G.love=LOVE;b.pin=0;set('end');b.bells=[];giveUp(G)}}
  else if(b.st==='stuck'){if(b.f>175){set('walk');b.hit=0;b.wait=40;b.left=G.love?2:3;say(G,'free')}}
  // Set 1: keeps his distance and throws
  else if(b.st==='walk'&&!G.love){b.face=Math.sign(dx)||1;let s=dx>0?-1:1;if(c.x+s*300<L||c.x+s*300>R)s=-s;to(mid(c.x+s*320,L,R),64/130*DEPTH,2.6);if(b.f>b.wait&&Math.abs(dx)>170)set('wind')}
  // Set 2: goes to the far side, lines up, and charges
  else if(b.st==='walk'){const x=dx>0?L:R,there=to(x,mid(c.z,8,DEPTH-8),4.6);b.face=there?Math.sign(dx)||1:Math.sign(x-b.x)||1;if(there&&b.f>b.wait){set('wind');say(G,'warn',{x:b.x,z:b.z,y:120})}}
  else if(b.st==='wind'){b.face=Math.sign(dx)||1;if(b.f>=(G.love?48:b.quick?24:42)){if(G.love)set('charge');else{set('hit');b.left--;b.bells.push({x:b.x+b.face*62,z0:b.z,tx:mid(c.x+c.vx*18,G.cam+40,G.cam+VIEW-40),z:c.z,f:0});say(G,'throw')}}}
  else if(b.st==='hit'){if(b.f>16){b.quick=b.left>0;set(b.quick?'wind':'stuck');if(!b.quick)say(G,'puff',{x:b.x,z:b.z,y:130})}}
  else if(b.st==='charge'){b.x+=b.face*11.5;if(bump(G,b.x,b.z,54,24,11,56))b.hit=1;for(const f of G.foes)if(!under(f)&&!['caught','dizzy','fall','flee'].includes(f.st)&&Math.abs(f.x-b.x)<54&&Math.abs(f.z-b.z)<24)harm(G,f,10,b.face*6,1);
    if(b.face<0?b.x<=L:b.x>=R){say(G,'wham',{x:b.x,z:b.z,y:40});if(--b.left>0){set('walk');b.wait=30}else{set('stuck');say(G,'puff',{x:b.x,z:b.z,y:130})}}}
  b.x=mid(b.x,G.cam+60,G.cam+VIEW-60);b.z=mid(b.z,8,DEPTH-8)}};

// rooms: from where to where. doors: holes in the back wall at x, or in the floor. to = where Dot comes out, on = it leads on, n = what the sign says. naps: rodents who are fast asleep
STAGES.royal={length:18000,pages:[3,4,2],outro:2,boss:ROYAL_RULES,
rooms:[[0,2000],[2400,4500],[4900,7100],[7500,9500],[9900,11900],[13000,14000],[15000,16000],[17000,18000]],
doors:[{x:1700,z:70,floor:1,to:2560,on:1},
{x:3960,to:13500,n:'SNACKS'},{x:4260,to:5020,on:1,n:'LEG DAY'},{x:13500,to:3960},
{x:6240,to:15500,n:'NAP ROOM'},{x:6530,to:3720,n:'SHORTCUT'},{x:6820,to:7620,on:1,n:'STAIRS'},{x:15500,to:6240},
{x:8860,to:17500,n:'WINNERS'},{x:9180,to:10020,on:1,n:'NOT THE GYM'},{x:17500,to:8860}],
naps:[[15240,56,'hamster'],[15760,84,'guinea']],
bowls:[[3420,90],[5960,36],[8560,90],[13250,70],[10220,100],[11500,30]],
crates:[[1180,100,'milk'],[3000,30,''],[5300,100,'milk'],[7900,34,'milk'],[13760,40,'milk'],[17240,60,'milk'],[17780,90,''],[1240,26,''],[3350,26,'mouse'],[5900,100,''],[8000,100,''],[8700,24,'gerbil'],[13300,30,''],[15250,96,'']],
waves:[
{x:760,foes:[['mouse',1],['ant',1]],more:[[['gerbil',1]]]},
{x:3000,foes:[['gerbil',1],['mouse',-1]],more:[[['ant',1],['ant',-1]]],think:0},
{x:3700,foes:[['guinea',1]],more:[[['spider',-1],['gerbil',1]]]},
{x:5500,foes:[['molerat',1],['ant',-1]],more:[[['mouse',1,2],['spider',1]]]},
{x:6300,foes:[['hamster',1,2]],more:[[['centi',-1],['ant',1]]]},
{x:8300,foes:[['rat',1,2],['gerbil',-1,2]],more:[[['guinea',1,2],['ant',-1]],[['spider',1],['molerat',-1]]]},
{x:10900,foes:[['mouse',1,2]],boss:'royal',think:1,helpers:3}],
rushes:[[['gerbil',1,2]],[['ant',1],['ant',-1]]]};
