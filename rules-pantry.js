// Grandma's Pantry: food that rolls, a crowd that moves as one, and the mouse chef. Only rules, like levels.js, so they also run in Node.
// Dot can jump over the food, or swipe it back so that it bowls over the cooks. G.food = what is rolling, G.mob = what the crowd is up to, G.soup = the wave
"use strict";
(()=>{
// as = what it counts as once it is caught. dmg and hp are low, because there are so many of them
Object.assign(FOES,{
cook_pin:{hp:14,speed:2.8,dmg:11,windup:36,lunge:5.8,rest:62,size:.7,h:128,as:'mouse'},
cook_pan:{hp:30,speed:1.8,dmg:14,windup:36,lunge:6,rest:120,size:.76,h:128,as:'mouse'},
cook_knife:{hp:46,speed:2,dmg:13,windup:42,lunge:5.2,rest:130,size:.9,h:128,as:'rat'},
cook_pot:{hp:42,speed:1.6,dmg:17,windup:46,lunge:6.4,rest:86,size:.92,h:138,as:'molerat'},
cook_roll:{hp:34,speed:2,dmg:0,windup:44,lunge:0,rest:96,size:.86,h:128,as:'hamster'},
sugar_ant:{...FOES.ant}});
// r = how big, v = how fast it comes, dmg = to Dot, bowl = to the cooks, turns = how often it bounces off the side of the picture
const FOOD={tomato:{r:26,v:6.2,dmg:10,bowl:16,turns:0},cabbage:{r:28,v:5.2,dmg:13,bowl:20,turns:1},cheese:{r:38,v:4.8,dmg:17,bowl:30,turns:2}};
const EDGE_X=4980,TOP_Y=96,JAR=[150,18],ROUNDS=[2,5,8],BACK=12,TIP=64,WAVE=5.6;
const roll=(G,k,x,z,dir,o={})=>G.food.push({k,x,z,y:0,vy:0,vx:dir*FOOD[k].v,back:0,hit:[],f:0,turns:0,...o});
const standing=f=>['come','wind','lunge','rest'].includes(f.st),down=f=>['caught','dizzy','fall','flee'].includes(f.st);
const rightEnd=G=>G.boss?Math.min(EDGE_X,G.cam+VIEW):G.cam+VIEW;

// ---------- The crowd ----------
// Where everybody in it stands: how far behind the first one, and how far to the side
const SPOTS=[[0,-13],[12,13],[44,0],[56,-22],[62,21],[90,-9],[96,12]];
const mobOf=G=>G.foes.filter(f=>f.k==='cook_pin'&&standing(f));
// They come close together, lift their pins together, and bonk together. One mouse alone loses its nerve
function mobStep(G){const c=G.cat,M=G.mob,all=mobOf(G);if(!all.length){M.x=null;M.had=0;return}
  if(M.x===null){M.x=all.reduce((a,f)=>a+f.x,0)/all.length;M.z=c.z;M.cool=30}
  M.had=Math.max(M.had,all.length);M.alone=all.length===1&&M.had>1;all.forEach((f,i)=>f.spot=i);if(M.cool>0)M.cool--;
  if(all.some(f=>f.st!=='come'))return;
  let side=M.x<c.x?-1:1;const gap=M.cool>0?190:106,room=x=>x>G.cam+40&&x<rightEnd(G)-40;if(!room(c.x+side*gap)&&room(c.x-side*gap))side=-side;M.side=side;
  const ax=mid(c.x+side*gap,G.cam+40,rightEnd(G)-40)-M.x,az=mid(c.z,16,DEPTH-16)-M.z,d=Math.hypot(ax,az)||1,s=Math.min(d,2.5);M.x+=ax/d*s;M.z+=az/d*s*.8;
  const there=all.filter(f=>Math.abs(f.x-M.x-side*SPOTS[f.spot%7][0])<34).length,busy=G.foes.filter(f=>f.k!=='cook_pin'&&(f.st==='wind'||f.st==='lunge')).length;
  if(M.alone||M.cool>0||G.over||busy>1||there<all.length*.7||Math.abs(M.x-c.x)>140||Math.abs(M.z-c.z)>16||M.x<G.cam+30||M.x>G.cam+VIEW-70)return;
  for(const f of all){f.st='wind';f.f=-(f.spot%7)*3;f.vx=0;f.face=Math.sign(c.x-f.x)||1}M.cool=190+G.rand()*50;say(G,'warn',{x:M.x,z:M.z,y:80})}
FOES.cook_pin.step=(G,f,walk)=>{huddle(G,f);if(f.st!=='come')return false;const M=G.mob,[x,z]=SPOTS[(f.spot||0)%7];f.face=Math.sign(G.cat.x-f.x)||1;
  const inside=mid(f.x,G.cam+40,rightEnd(G)-40);
  // A turned phone can leave the last one outside the picture, so it walks back in before it freezes
  if(M.alone&&Math.abs(inside-f.x)>4&&f.y<=0){walk(inside,f.z,FOES.cook_pin.speed);return true}
  if(M.alone||M.x===null){f.vx*=.8;f.scared=M.alone;return true}f.scared=false;walk(M.x+(M.side||1)*x,mid(M.z+z,4,DEPTH-4),FOES.cook_pin.speed);return true};
// Dizzy cooks scoot together until they lean on each other, so that one net can scoop up all of them. In the net they slide towards its middle
function huddle(G,f){const c=G.cat;if(f.st==='caught'){f.x+=(c.x+c.face*74-f.x)*.16;f.z+=(c.z-f.z)*.16;return}
  if(f.st!=='dizzy'||f.f<8)return;const near=G.foes.filter(o=>o.st==='dizzy'&&FOES[o.k].as&&Math.abs(o.x-f.x)<250&&Math.abs(o.z-f.z)<150);if(near.length<2)return;
  const n=near.indexOf(f),X=near.reduce((a,o)=>a+o.x,0)/near.length+[0,-27,27,-13,14,-38,38][n%7],Z=near.reduce((a,o)=>a+o.z,0)/near.length+[0,3,4,15,-12,-8,14][n%7],dx=X-f.x,dz=Z-f.z,d=Math.hypot(dx,dz);
  if(d<5)return;const s=Math.min(d*.1,2.2);f.x+=dx/d*s;f.z+=dz/d*s;if(f.y<=0&&d>14)f.vy=1.9}

// ---------- The other cooks ----------
// The pan stops everything from the front, but it turns around slowly, and food is too heavy for it
FOES.cook_pan.step=(G,f,walk)=>{huddle(G,f);if(f.st!=='come')return false;const c=G.cat,dx=c.x-f.x,look=Math.sign(dx)||1,busy=G.foes.filter(o=>o!==f&&(o.st==='wind'||o.st==='lunge')).length;
  if(look!==f.face){f.turn=(f.turn||0)+1;f.vx*=.8;if(f.turn>42){f.turn=0;f.face=look}return true}f.turn=0;
  const ready=f.cool<=0&&busy<3&&!G.over&&f.x>G.cam+30&&f.x<rightEnd(G)-30,gap=ready?94:150;walk(mid(c.x-look*gap,G.cam+40,rightEnd(G)-40),c.z,FOES.cook_pan.speed*(ready?1:.75));
  if(ready&&Math.abs(dx)<gap+24&&Math.abs(c.z-f.z)<12){f.st='wind';f.f=0;f.vx=0;say(G,'warn',{x:f.x,z:f.z,y:80})}return true};
FOES.cook_pan.block=(G,f,dmg,push)=>{if(G.bowling||!['come','wind'].includes(f.st)||Math.sign(push)!==-f.face)return false;f.shake=10;f.vx=push*.5;G.stop=3;G.cat.vx=-G.cat.face*2;say(G,'pan',{x:f.x,z:f.z,y:60});
  // Two clangs are enough to annoy it, and then it swings
  if(f.st==='come'&&(f.rung=(f.rung||0)+1)>=2){f.rung=0;f.st='wind';f.f=0;say(G,'warn',{x:f.x,z:f.z,y:80})}return true};
// Three chops, a step forward with each, and then it has to catch its breath. chop = frames for one of them
const CHOP=30;
FOES.cook_knife.step=(G,f)=>{huddle(G,f);if(f.st!=='lunge')return false;const c=G.cat,q=(f.f-1)%CHOP,n=Math.floor((f.f-1)/CHOP),dx=c.x-f.x,dz=c.z-f.z;
  if(n>=3){f.st='rest';f.f=0;f.vx=0;say(G,'pant',{x:f.x,z:f.z,y:110});return true}
  if(q===0){f.hitOnce=0;say(G,'chop',{x:f.x+f.face*50,z:f.z,y:20})}
  if(q<11){f.vx=f.face*FOES.cook_knife.lunge;if(!f.hitOnce&&Math.abs(dx)<56&&dx*f.face>-20&&Math.abs(dz)<22&&c.y<34&&wound(G,FOES.cook_knife.dmg,f.x))f.hitOnce=1}
  else{f.vx*=.7;if(q<20){f.face=Math.sign(dx)||1;f.z+=mid(dz,-.9,.9)}}return true};
FOES.cook_pot.step=(G,f)=>{huddle(G,f);return false};
// The hamster keeps far away and rolls whatever is on the menu
FOES.cook_roll.step=(G,f,walk)=>{huddle(G,f);const c=G.cat;if(!['come','wind'].includes(f.st)){if(f.st!=='rest')f.food=null;return false}
  if(!f.food){const menu=G.L.waves[G.wave]?.menu||['cabbage'];f.food=menu[(f.n=(f.n||0)+1)%menu.length]}
  const dx=c.x-f.x;f.face=Math.sign(dx)||1;
  if(f.st==='wind'){f.vx=-f.face*.5;if(f.f>=FOES.cook_roll.windup){roll(G,f.food,f.x+f.face*52,f.z,f.face);f.food=null;f.st='rest';f.f=0;f.vx=0;say(G,'roll')}return true}
  let side=f.x<c.x?-1:1;const far=Math.min(400,VIEW*.36);if(c.x+side*far<G.cam+50||c.x+side*far>rightEnd(G)-50)side=-side;walk(mid(c.x+side*far,G.cam+50,rightEnd(G)-50),c.z,FOES.cook_roll.speed);
  if(f.cool<=0&&!G.over&&Math.abs(dx)>170&&Math.abs(c.z-f.z)<12&&f.x>G.cam+36&&f.x<rightEnd(G)-36){f.st='wind';f.f=0;f.vx=0;say(G,'warn',{x:f.x,z:f.z,y:90})}return true};

// ---------- Food that rolls ----------
// Dot swipes it back, a little towards the cooks on that side
function sendBack(G,c,m){for(const q of G.food)if(!q.back&&!q.fly&&q.y<=70&&inReach(q,c,m))turnBack(G,c,m,q)}
function turnBack(G,c,m,q){const s=q.x<c.x-20&&m.both?-1:c.face,them=G.foes.filter(f=>FOES[f.k].as&&standing(f)&&(f.x-q.x)*s>30).sort((a,b)=>Math.abs(a.x-q.x)-Math.abs(b.x-q.x))[0];
  q.back=1;q.f=0;q.hit=[];q.n=0;q.vx=s*(m.down?BACK+2:BACK);q.vz=them&&!G.boss?mid((them.z-q.z)/Math.max(10,Math.abs(them.x-q.x)/BACK),-1.6,1.6):0;G.stop=5;say(G,'back',{x:q.x,z:q.z,y:30,s:q.k})}
const squash=(G,q)=>{q.gone=1;say(G,'splat',{x:q.x,z:q.z,y:q.y+10,s:q.k})};
function foodStep(G){const c=G.cat;for(const q of G.food){const F=FOOD[q.k];q.f++;
    if(q.fly){const b=G.boss,k=++q.fly/16;q.x=q.x0+(b.x-q.x0)*k;q.z=q.z0+(b.z-q.z0)*k;q.y=TOP_Y*k+40*k+Math.sin(k*Math.PI)*50;if(q.fly>=16){squash(G,q);chefHit(G)}continue}
    q.x+=q.vx;q.z=mid(q.z+(q.vz||0),4,DEPTH-4);if(q.y>0||q.vy>0){q.y+=q.vy;q.vy-=.5;if(q.y<=0){q.y=0;q.vy=q.vy<-4?-q.vy*.35:0;say(G,'thump1',{x:q.x,z:q.z,y:0})}}
    if(!q.back){
      // The cooks hop over it. Dot had better do the same
      for(const f of G.foes)if(FOES[f.k].as&&standing(f)&&f.y<=0&&Math.abs(f.z-q.z)<34&&(f.x-q.x)*Math.sign(q.vx)>0&&Math.abs(f.x-q.x)<54)f.vy=6;
      if(Math.abs(c.x-q.x)<F.r+10&&Math.abs(c.z-q.z)<23&&Math.abs(c.y-q.y)<34){
        // Swiping a little too early or too late still counts
        if(MOVES[c.st]&&c.st!=='net'&&(MOVES[c.st].both||(q.x-c.x)*c.face>-20))turnBack(G,c,MOVES[c.st],q);else if(wound(G,F.dmg,q.x-q.vx*9))squash(G,q)}}
    else{for(const f of G.foes)if(!q.gone&&!q.hit.includes(f.id)&&!down(f)&&Math.abs(f.x-q.x)<F.r+26&&Math.abs(f.z-q.z)<38){q.hit.push(f.id);if(FOES[f.k].as)q.n++;G.bowling=1;harm(G,f,F.bowl,Math.sign(q.vx)*5,1);G.bowling=0;if(q.k==='tomato')squash(G,q)}
      if(q.n>=3&&!q.told){q.told=1;say(G,'strike',{x:q.x,z:q.z,y:90})}
      if(G.boss&&q.vx>0&&q.x>EDGE_X-46&&!q.gone){if(['idle','wind','hit','tip'].includes(G.boss.st)){q.fly=1;q.x0=q.x;q.z0=q.z}else squash(G,q);continue}
      if(q.turns<F.turns&&(q.vx<0?q.x<G.cam+F.r:q.x>rightEnd(G)-F.r)){q.turns++;q.vx*=-.8;q.vz=0;q.hit=[];say(G,'thump1',{x:q.x,z:q.z,y:0})}}
    if(q.x<G.cam-90||q.x>G.cam+VIEW+90)q.gone=1}
  G.food=G.food.filter(q=>!q.gone)}
// How many went into one swing of the net
function scoopStep(G){const c=G.cat;if(c.st==='net'){G.net=(G.net||0)+G.ev.filter(e=>e.k==='caught').length;return}if(G.net>1)say(G,'scoop',{x:c.x+c.face*60,z:c.z,y:120,n:G.net});G.net=0}

// ---------- The mouse chef ----------
// She stands on her cookie jar, high up on the counter, where Dot cannot reach her. But he can send her food back. ROUNDS = after how many hits each round ends.
// Every time she is hit she stamps with rage, and the jar slides a bit closer to the edge. z = where on the counter, slide = how far the jar still has to go
const jarAt=G=>EDGE_X+JAR[0]-(JAR[0]-JAR[1])*G.boss.hits/ROUNDS[2];
const GRUMBLE=520,DISH=['tomato','cabbage','cheese'];
function chefHit(G){const b=G.boss;if(['hurt','teeter','fall','end'].includes(b.st))return;b.st='hurt';b.f=0;b.hits++;b.held='';G.stop=8;say(G,'hit',{x:b.x,z:b.z,y:TOP_Y+120,big:1});say(G,'chefhit',{x:b.x,z:b.z,y:TOP_Y+190,n:b.hits});if(ROUNDS.includes(b.hits)){G.love++;G.soup=null;for(const q of G.food)if(!q.back)squash(G,q)}}
// Mice pour over the edge of the counter
function order(G,group){group.forEach(([k,z,hat],i)=>{spawn(G,k,1,0,i,hat);Object.assign(G.foes.at(-1),{x:EDGE_X-34-i*6,z:z*DEPTH,y:TOP_Y+i*46,vy:0,cool:90+i*20})})}
const CHEF_RULES={
make:G=>({k:'chef',st:'idle',f:0,x:EDGE_X+JAR[0],z:DEPTH*.38,face:-1,wait:70,hits:0,n:0,shake:0,held:'',quiet:GRUMBLE-260,said:0}),
strike(){},
step(G){if(G.over)return;const b=G.boss,c=G.cat,set=st=>{b.st=st;b.f=0};b.f++;c.x=Math.min(c.x,EDGE_X-42);for(const f of G.foes)f.x=Math.min(f.x,EDGE_X-28);soupStep(G);
  // All this fighting keeps her from her work, and she says so every now and then
  b.quiet++;if(b.st==='idle'&&b.f===12&&b.quiet>GRUMBLE&&b.said<4){b.quiet=0;say(G,'grumble',{n:b.said++})}
  if(b.st==='idle'){if(b.f<b.wait)return;b.n++;
    // Round 3: the soup first, and then what was in it
    if(G.love===2&&b.n%2){set('tip');say(G,'tip',{n:b.n});return}b.held=DISH[G.love];set('wind');say(G,'warn',{x:b.x,z:b.z,y:TOP_Y+190})}
  else if(b.st==='wind'){if(b.f>=[44,40,30][G.love]){roll(G,b.held,EDGE_X-6,mid(c.z,10,DEPTH-10),-1,{y:TOP_Y,vy:2});b.held='';set('hit');say(G,'serve')}}
  else if(b.st==='tip'){if(b.f===TIP){G.soup={x:EDGE_X-10,f:0,hit:0};say(G,'soup')}if(b.f>TIP+16){set('idle');b.wait=55}}
  else if(b.st==='hit'){if(b.f>18){set('idle');b.wait=[62,78,84][G.love]}}
  else if(b.st==='call'){if(b.f===20)order(G,G.L.rushes[G.love-1].map(([k,,hat],i)=>[k,[.3,.6,.45,.75][i%4],hat]));if(b.f>60){set('idle');b.wait=70}}
  else if(b.st==='hurt'){const to=jarAt(G);if(b.f>26)b.x+=(to-b.x)*.09;if(b.f>26&&b.f%12===0)say(G,'stamp');if(b.f<74)return;b.x=to;
    if(G.love>=LOVE){set('teeter');say(G,'teeter');return}
    if(ROUNDS.includes(b.hits)){b.n=0;set('call');b.quiet=Math.min(b.quiet,GRUMBLE-180);say(G,'call',{n:G.love});if(G.love===2)G.bowls.push({x:G.cam+130,z:DEPTH*.6})}else{set('idle');b.wait=30}}
  else if(b.st==='teeter'){if(b.f>84){set('fall');G.food=[]}}
  // Down she comes, into the flour. Dot gets out of the way
  else if(b.st==='fall'){if(c.x>EDGE_X-225)c.x-=7;b.x+=(EDGE_X-120-b.x)*.12;b.z+=(DEPTH*.5-b.z)*.1;if(b.f>=26){set('end');b.x=EDGE_X-120;b.z=DEPTH*.5;say(G,'crash',{x:b.x,z:b.z,y:0});giveUp(G)}}}};
function soupStep(G){const s=G.soup,c=G.cat;if(!s)return;s.f++;s.x-=WAVE;if(!s.hit&&Math.abs(c.x-s.x)<26&&c.y<24&&wound(G,14,s.x+9))s.hit=1;for(const f of G.foes)if(standing(f)&&f.y<=0&&f.x<s.x&&s.x-f.x<50)f.vy=6;if(s.x<G.cam-90)G.soup=null}

const PIN=(n,side)=>Array.from({length:n},()=>['cook_pin',side]);
STAGES.pantry={length:5400,pages:[2,3,2],outro:2,boss:CHEF_RULES,EDGE_X,TOP_Y,FOOD,ROUNDS,TIP,CHOP,
bowls:[[2330,84],[3800,92],[4480,46],[4560,100]],
crates:[[900,30,'milk'],[1580,100,'oreos'],[2950,100,'cookies'],[3640,34,'milk'],[4440,104,'dove'],[840,100,'mouse'],[2240,26,'mms'],[3000,26,'gerbil'],[3700,104,'']],
waves:[
{x:480,foes:PIN(3,1)},
{x:1150,foes:[['cook_roll',1]],more:[PIN(3,1),[['sugar_ant',-1],['sugar_ant',1]]],think:0},
{x:1850,foes:[['cook_pan',1],['sugar_ant',-1]],more:[[['sugar_ant',1],['sugar_ant',-1]],[['sugar_ant',1],['sugar_ant',1]]]},
{x:2600,foes:[...PIN(5,1),['cook_roll',1]],more:[[['sugar_ant',-1],['sugar_ant',1],['sugar_ant',1]]]},
{x:3350,foes:[['cook_knife',1],['sugar_ant',-1]],more:[[['cook_pot',1,1],['sugar_ant',-1]],[['sugar_ant',1],['sugar_ant',-1]]]},
{x:4100,foes:[...PIN(3,1),['cook_pot',-1,1]],more:[[['cook_roll',1],['sugar_ant',-1],['sugar_ant',-1]]],menu:['tomato','cheese','cabbage']},
{x:4900,foes:[['sugar_ant',-1],['sugar_ant',-1]],boss:'chef',think:1,helpers:0}],
// What Grandma has hidden, in the order Dot walks past it. His words about it are in look-pantry.js, in the same order
stash:['oreos','mms','cookies','dove'],
rushes:[PIN(4,1),[['cook_pan',1],['sugar_ant',1]]],
make(G){G.treats=[];G.food=[];G.mob={x:null,z:0,had:0,cool:0,side:1};G.soup=null},
strike:sendBack,
step(G){for(const q of G.treats)q.f++;G.treats=G.treats.filter(q=>q.f<170);mobStep(G);foodStep(G);scoopStep(G);G.caught.forEach((k,i)=>{G.caught[i]=FOES[k].as||k})},
resize(G,k){for(const q of G.food){q.z*=k;if(q.z0)q.z0*=k}G.mob.z*=k},
hint(G){const c=G.cat,s=G.soup;if(s&&s.x>c.x-10&&s.x-c.x<62)return{jump:1};
  const q=G.food.find(q=>!q.back&&(q.x-c.x)*Math.sign(q.vx)<20);if(q&&(G.boss||Math.abs(q.x-c.x)<300))return{hit:{x:q.x,z:q.z}};
  if(G.boss&&G.love<LOVE&&!G.foes.length)return{go:{x:EDGE_X-Math.min(420,VIEW*.4),z:DEPTH/2}};return{}}};
})();
