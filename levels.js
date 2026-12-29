// The crawl space and Grandpa's Shop: their fights, hazards and bosses. Only rules, like fight.js, so they also run in Node.
// A foe is [kind, side it comes from, 1 if it wears a thimble helmet]. crates: [x, z, what is inside]. G.love counts how far Dot has got with a boss.
"use strict";
const rush=(G,group)=>{group.forEach(([k,s,hat],i)=>spawn(G,k,s,0,i,hat));say(G,'rush')};
// Once their boss gives up, so do the others
const giveUp=G=>{for(const f of G.foes)if(!out(f)){f.hp=0;f.hat=0;f.y=0;f.vy=0;beaten(G,f)}ponder(G,G.L.outro)};
const inReach=(o,c,m)=>{const dx=(o.x-c.x)*c.face;return dx>=(m.both?-m.reach:-30)&&dx<=m.reach+12&&Math.abs(o.z-c.z)<=m.z+8&&c.y<80};

// ---------- Playdough ----------
// His shadow cannot be hurt, and its paw comes down where Dot stands. Swipe the flashlight three times and he runs out of places to hide
const PAW=58,pawAt=G=>PAW-G.love*6,LAMPS=[190,480,770];
const PLAYDOUGH={
make:G=>{const x=G.L.waves[G.wave].x-VIEW/2;return{k:'playdough',st:'lurk',f:0,x0:x,lamp:{x:x+770,z:70,st:'on',f:0},paw:null,next:150}},
strike(G,c,m){const b=G.boss,l=b.lamp;if(b.st!=='lurk'||l.st!=='on'||!inReach(l,c,m))return;l.st='spin';l.f=0;b.st='shown';b.f=0;b.paw=null;G.love++;G.stop=6;say(G,'lamp',{x:l.x,z:l.z,y:40,n:G.love})},
step(G){if(G.over)return;const b=G.boss,l=b.lamp,c=G.cat;b.f++;l.f++;
  if(b.st==='shown'){if(b.f<100)return;
    if(G.love>=LOVE){b.st='end';giveUp(G);return}
    // The flashlight turns up again, as far from Dot as it can
    l.x=b.x0+LAMPS.reduce((a,p)=>Math.abs(b.x0+p-c.x)>Math.abs(b.x0+a-c.x)?p:a);l.z=28+G.rand()*74;l.st='on';b.st='lurk';b.f=0;b.next=90;rush(G,G.L.rushes[G.love-1]);return}
  if(b.st!=='lurk')return;
  const p=b.paw;if(!p){if(--b.next<=0){b.paw={x:c.x,z:c.z,f:0};say(G,'paw')}return}
  if(++p.f===pawAt(G)){p.down=1;say(G,'slam',{x:p.x,z:p.z,y:0});if(Math.abs(c.x-p.x)<74&&Math.abs(c.z-p.z)<30&&c.y<50)wound(G,14,p.x);
    for(const f of G.foes)if(!under(f)&&!['caught','dizzy','fall','flee'].includes(f.st)&&Math.abs(f.x-p.x)<74&&Math.abs(f.z-p.z)<30)harm(G,f,10,Math.sign(f.x-p.x||1)*5,1)}
  if(p.f>pawAt(G)+26){b.paw=null;b.next=125-G.love*22+G.rand()*50}}};

STAGES.crawl={length:5400,pages:[2,4,4],outro:2,boss:PLAYDOUGH,
bowls:[[2330,40],[3700,90],[4480,50]],
crates:[[900,30,'milk'],[1560,96,''],[2960,34,'milk'],[4430,100,'milk'],[4540,24,'']],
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
crates:[[860,96,'milk'],[1500,30,'hammer'],[2350,30,'milk'],[3000,96,'saw'],[3700,100,'milk'],[4440,34,'wrench'],[4560,40,'milk']],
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
