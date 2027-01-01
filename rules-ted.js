// Ted's Place: a hubcap that is swiped spins across the yard and bowls everybody over. Only rules, like levels.js, so they also run in Node.
"use strict";
(()=>{
const deep=()=>DEPTH/130,NEED=2;
// ---------- Hubcaps, tires and mud ----------
// st: drop (Buck tossed it over the fence), still, fly, slow (rolls to a stop). mine = Dot sent it, so it cannot hurt him. tire = a loose tire, which rolls off and is gone
const newCap=(G,x,z,o)=>{const q={id:G.next++,x,z,y:0,vx:0,vz:0,st:'still',f:0,hit:[],n:0,left:0,bounce:0,...o};G.caps.push(q);return q};
const seen=(G,q)=>q.x>G.cam+20&&q.x<G.cam+VIEW-20;
const target=f=>!out(f)&&!under(f)&&f.st!=='dizzy';
// Whom a hubcap could hit: everybody on their feet, and the possums
const targets=G=>[...G.foes.filter(target),...G.boss?.train?[G.boss.train]:G.boss?.pals||[]];
// A hubcap goes straight, or slants if up or down is held. It bends a little towards somebody who is nearly in its way
function launch(G,q,dir){const v=q.st==='fly'?Math.min(15,Math.abs(q.vx)+2.5):11,aim=G.aim||0;Object.assign(q,{st:'fly',f:0,mine:1,hit:[],n:0,bounce:0,left:VIEW*1.15,vx:dir*v,vz:aim*3*deep()});
  if(!aim){const o=targets(G).filter(o=>(o.x-q.x)*dir>20&&Math.abs(o.z-q.z)<42*deep()).sort((a,b)=>Math.abs(a.x-q.x)-Math.abs(b.x-q.x))[0];if(o)q.vz=mid((o.z-q.z)*v/Math.abs(o.x-q.x),-2*deep(),2*deep())}}
// At the edge of the picture it rolls back in, so that Dot can always get behind it
function flyStep(G,q){const c=G.cat,L=G.cam+34,R=G.cam+VIEW-34;q.x+=q.vx;q.z+=q.vz;q.left-=Math.abs(q.vx);if(q.z<4||q.z>DEPTH-4){q.z=mid(q.z,4,DEPTH-4);q.vz*=-1}
  for(const s of G.stacks)if(!q.tire&&Math.abs(s.z-q.z)<26&&Math.abs(s.x-q.x)<44&&(s.x-q.x)*q.vx>0){q.vx*=-1;q.hit=[];s.shake=16;say(G,'boing',{x:q.x,z:q.z,y:40});if(++q.bounce>3)q.st='slow';else q.left=Math.max(q.left,VIEW*.7)}
  if(q.mine){const d=Math.sign(q.vx);for(const f of G.foes)if(target(f)&&!q.hit.includes(f.id)&&f.y<60&&Math.abs(f.x-q.x)<40+(FOES[f.k].wide||0)&&Math.abs(f.z-q.z)<26){q.hit.push(f.id);harm(G,f,20,d*7,1);if(++q.n>1)say(G,'bowl',{x:f.x,z:f.z,y:90,n:q.n})}
    if(G.boss&&!q.tire)bonk(G,q)}
  else if(bump(G,q.x,q.z,34,20,9,34)){q.vx*=-.3;q.st='slow'}
  if(q.vx<0?q.x<L:q.x>R){if(q.tire){q.gone=1;return}q.x=mid(q.x,L,R);q.vx=-Math.sign(q.vx)*(12+G.rand()*8);q.st='slow'}else if(q.left<=0&&!q.tire)q.st='slow'}
function capStep(G){for(const q of G.caps){q.f++;
    if(q.st==='drop'){q.y=Math.max(0,q.y-8);if(!q.y){q.st='still';say(G,'clank',{x:q.x,z:q.z,y:0})}}
    else if(q.st==='fly')flyStep(G,q);
    else if(q.st==='slow'){q.x+=q.vx;q.z=mid(q.z+q.vz,8,DEPTH-8);q.vx*=.93;q.vz*=.9;const side=G.locked?q.x<G.cam+140?1:q.x>G.cam+VIEW-140?-1:0:0;if(Math.abs(q.vx)<.4&&side)q.vx=side*(11+G.rand()*6);else if(Math.abs(q.vx)<.4){q.st='still';q.vx=q.vz=0;q.f=0}}}
  G.caps=G.caps.filter(q=>!q.gone);
  // Buck never lets Dot run out of hubcaps
  const W=G.L.waves[G.wave],want=!G.locked||G.over?0:!G.boss?W.boss?0:1:G.boss.st==='train'?2:0,have=G.caps.filter(q=>seen(G,q)&&!q.tire).length;G.toss=have<want?G.toss+1:0;
  if(G.toss>80){G.toss=0;const c=G.cat,half=G.cam+VIEW/2,x=G.boss?half+(G.caps.some(q=>seen(G,q)&&q.x>half)?-1:1)*Math.min(260,VIEW*.2):c.x+(c.x<half?1:-1)*170;newCap(G,x,mid(c.z,20,DEPTH-16),{y:400,st:'drop'});G.buck={x:x-50,f:0};say(G,'toss',{x,z:0,y:120})}}
const inMud=(G,o)=>!(o.y>4)&&G.mud.some(([x,z,r])=>((o.x-x)/r)**2+((o.z-z)/(r*.36*Math.sqrt(deep())))**2<1);
// Dot slides on in mud, and anybody who charges through it falls on their face
function mudStep(G){const c=G.cat,wet=inMud(G,c);if(wet&&!c.muddy)say(G,'mud',{x:c.x,z:c.z,y:40});c.muddy=wet;G.slip=wet?G.slip*.94+c.vx*.045:G.slip*(c.y>0?.98:.8);const[a,b]=roomEnds(G.L,G.room);c.x=mid(c.x+G.slip,Math.max(G.cam,a)+44,Math.min(G.cam+VIEW,b)-44);
  for(const f of G.foes)if(f.st==='lunge'&&inMud(G,f)){say(G,'slipped',{x:f.x,z:f.z,y:50});harm(G,f,6,Math.sign(f.vx)*4,1)}}
// Nobody walks through a stack of tires. Dot slides round it, and can pounce over
function stackStep(G){const c=G.cat;for(const s of G.stacks){if(s.shake>0)s.shake--;const dz=c.z-s.z;if(c.y<40&&Math.abs(c.x-s.x)<40&&Math.abs(dz)<17){const up=dz<0&&s.z>30;c.z+=up?-3:3}}}

// A rat in a tire rolls at Dot, and light swipes bounce off. A big hit, a hubcap or mud gets it out
FOES.tire={hp:46,speed:1.8,dmg:14,windup:50,lunge:8.6,rest:90,size:1.35,h:80,roll:64,gap:250,
block(G,f,dmg,push,down){if(!down){f.shake=8;f.vx=push*.4;say(G,'boing',{x:f.x,z:f.z,y:60});return true}f.k='rat';f.hp=f.top=34;newCap(G,f.x,f.z,{tire:1,st:'fly',mine:1,hit:[f.id],vx:(Math.sign(push)||1)*9});say(G,'tireoff',{x:f.x,z:f.z,y:70})}};
// Roaches do what the possums do later: the first time, they only play dead. Hit them again while they lie there
FOES.roach={hp:22,speed:3,dmg:9,windup:28,lunge:7.4,rest:44,size:1.25,h:38,bug:1,
block(G,f){if(f.st==='play')f.done=1},
step(G,f){if(f.st==='fall'&&f.hp<=0&&!f.done&&f.y<=0&&f.f>10){f.st='play';f.f=0;f.vx=0;say(G,'playdead',{x:f.x,z:f.z,y:40})}
  if(f.st!=='play')return;f.vx*=.8;if(f.f>150){f.done=1;f.hp=14;f.st='come';f.f=0;f.cool=30;say(G,'getup',{x:f.x,z:f.z,y:50})}return true}};

// ---------- The two possums ----------
// Round 1 (toss): they roll hubcaps at Dot, and he swipes them back. Then they play dead (fake).
// Round 2 (quiet): they lie on both sides of him and only move behind his back. He has to spin round when one is close, and swipe.
// Round 3 (train): one sits in a tire, and the other pushes. A hubcap in their way makes them crash.
const sees=(c,p)=>(Math.sign(p.x-c.x)||1)===c.face,pose=(p,st)=>{p.st=st;p.f=0};
const glide=(p,x,z,s)=>{const ax=x-p.x,az=z-p.z,d=Math.hypot(ax,az);if(d<=s){p.x=x;p.z=z;return true}p.x+=ax/d*s;p.z+=az/d*s};
const enter=(b,st)=>{b.st=st;b.f=0;b.hits=0;b.still=0};
const other=(b,p)=>b.pals.find(o=>o!==p);
function hurtPossum(G,p,dir){const b=G.boss;pose(p,'hurt');p.vx=dir*5;b.hits++;G.stop=8;say(G,'hit',{x:p.x,z:p.z,y:60,big:1});say(G,'possum',{x:p.x,z:p.z,y:130,n:b.hits,who:p.who,round:b.st})}
// Whoever pretends to be dead does say ow
const poke=(G,p)=>{p.shake=10;say(G,'shh',{x:p.x,z:p.z,y:70,who:p.who})};
const awakeP=p=>['up','sneak','caught','wind','hit'].includes(p.st);
// One of Dot's hubcaps reaches them
function bonk(G,q){const b=G.boss,t=b.train,back=()=>{q.vx*=-.45;q.vz=0;q.st='slow'},hits=(o,w)=>Math.abs(o.x-q.x)<w&&Math.abs(o.z-q.z)<30;
  if(t){if(hits(t,64)&&t.st!=='crash'){back();if(t.st==='roll')crash(G,Math.sign(-q.vx)||1);else say(G,'tink',{x:t.x,z:t.z,y:90})}return}
  for(const p of b.pals)if(hits(p,46)&&!q.hit.includes(p.who)&&p.st!=='hurt'){q.hit.push(p.who);if(b.st==='toss'||b.st==='quiet'&&awakeP(p))hurtPossum(G,p,Math.sign(q.vx)||1);else{poke(G,p);if(p.st!=='dead')continue}back();return}}
const whack=(G,p)=>bump(G,p.x+p.face*66,p.z,64,24,12,46);
function tossStep(G,b){const c=G.cat,R=G.cam+VIEW,both=b.hits>0,thrower=both&&b.turn%2?b.pals[1]:b.pals[0];if(b.wait>0)b.wait--;
  for(const p of b.pals){const lead=p.who==='leader',x=lead?both?G.cam+76:R-62:R-158,dx=c.x-p.x;
    if(p.st==='walk'){p.face=Math.sign(dx)||1;const there=glide(p,x,lead&&!both?DEPTH*.3:mid(c.z,10,DEPTH-10),Math.abs(p.x-x)>60?5:2.1*deep());p.going=Math.abs(p.x-x)>4;
      if(p.f>40&&Math.abs(dx)<125&&Math.abs(c.z-p.z)<30&&(!lead||both)){pose(p,'wind');p.swat=1;say(G,'warn',{x:p.x,z:p.z,y:120})}
      else if(p===thrower&&!p.going&&b.wait<=0&&(there||p.f>90)&&other(b,p).st!=='hurt'){pose(p,'wind');p.swat=0;say(G,'warn',{x:p.x,z:p.z,y:120})}}
    else if(p.st==='wind'){if(p.f>=(p.swat?38:54)){pose(p,'hit');if(p.swat)whack(G,p);else{const old=G.caps.filter(q=>q.st==='still'&&!q.tire);if(old.length>2)old[0].gone=1;newCap(G,p.x+p.face*50,p.z,{st:'fly',vx:p.face*8.5,left:VIEW*1.1});say(G,'throw')}}}
    else if(p.st==='hit'){if(p.f>20){pose(p,'walk');if(!p.swat){b.turn++;b.wait=both?46:66}}}
    else if(p.st==='hurt'){p.vx*=.9;p.x+=p.vx;if(p.f>50){pose(p,'walk');b.wait=60;if(b.hits>=NEED){for(const o of b.pals)pose(o,'dead');G.love=1;enter(b,'fake');say(G,'fake')}}}}}
// "We are dead. Go on home." It lasts until Dot turns his back, or gets bored
function fakeStep(G,b){const c=G.cat;if(b.f>=0&&b.pals[0].st==='dead'){if(b.f>110&&!b.pals.some(p=>sees(c,p))||b.f>220){for(const p of b.pals)pose(p,'up');rush(G,G.L.rushes[0]);say(G,'fooled',{x:b.pals[0].x,z:b.pals[0].z,y:130})}}
  else if(b.pals[0].f>46){enter(b,'quiet');for(const p of b.pals)pose(p,'run')}}
function quietStep(G,b){const c=G.cat,half=G.cam+VIEW/2,busy=b.pals.some(p=>['up','sneak','wind','hit','caught','hurt','run','scoot'].includes(p.st));b.still=busy?0:b.still+1;
  for(const p of b.pals){const dx=c.x-p.x,d=Math.abs(dx),look=sees(c,p),side=p.who==='leader'?-1:1,free=!['up','sneak','wind','hit','caught','hurt'].includes(other(b,p).st);
    if(p.st==='run'){const x=half+side*Math.min(370,VIEW*.37);p.face=Math.sign(x-p.x)||p.face;if(glide(p,x,DEPTH*(side<0?.35:.65),6.5)){pose(p,'dead');say(G,'flop',{x:p.x,z:p.z,y:60})}}
    else if(p.st==='dead'){p.unseen=look?0:(p.unseen||0)+1;
      if(free&&p.f>50&&p.unseen>34){pose(p,'up');p.bold=0;say(G,'behind',{x:p.x,z:p.z,y:70})}
      // Both in front of him: the one further away slides round behind him, still "dead"
      else if(look&&b.still>90&&b.still<200&&d>=Math.abs(c.x-other(b,p).x)&&(p.x<c.x?G.cam+VIEW-c.x:c.x-G.cam)>260){pose(p,'scoot');p.to=mid(c.x+Math.sign(dx)*230,G.cam+70,G.cam+VIEW-70);say(G,'scoot',{x:p.x,z:p.z,y:60})}
      else if(b.still>230&&d<=Math.abs(c.x-other(b,p).x)){pose(p,'up');p.bold=1;say(G,'behind',{x:p.x,z:p.z,y:70})}}
    else if(p.st==='scoot'){if(glide(p,p.to,mid(p.z>DEPTH/2?DEPTH-12:14,0,DEPTH),5.2)||p.f>150)pose(p,'dead')}
    else if(p.st==='up'){p.face=Math.sign(dx)||1;if(p.f>26)pose(p,'sneak')}
    else if(p.st==='sneak'){p.face=Math.sign(dx)||1;if(look&&d<215){pose(p,'caught');say(G,'gotyou',{x:p.x,z:p.z,y:140,who:p.who})}else if(look&&!p.bold){pose(p,'dead');say(G,'flop',{x:p.x,z:p.z,y:60})}
      else{glide(p,c.x-p.face*84,mid(c.z,6,DEPTH-6),3);if(d<96&&Math.abs(c.z-p.z)<16){pose(p,'wind');say(G,'warn',{x:p.x,z:p.z,y:120})}}}
    else if(p.st==='wind'){if(look){pose(p,'caught');say(G,'gotyou',{x:p.x,z:p.z,y:140,who:p.who})}else if(p.f>=46){pose(p,'hit');whack(G,p)}}
    else if(p.st==='hit'){if(p.f>24)pose(p,'dead')}
    else if(p.st==='caught'){if(p.f>84){pose(p,'dead');say(G,'flop',{x:p.x,z:p.z,y:60})}}
    else if(p.st==='hurt'){p.vx*=.9;p.x+=p.vx;if(p.f>50){if(b.hits>=NEED){G.love=2;startTrain(G,b);return}pose(p,'dead')}}}}
const EDGE_GAP=120,lineX=(G,dir)=>dir<0?G.cam+VIEW-EDGE_GAP:G.cam+EDGE_GAP;
function startTrain(G,b){enter(b,'train');const dir=G.cat.x<G.cam+VIEW/2?-1:1;b.train={x:lineX(G,dir),z:DEPTH/2,dir,st:'get',f:0};for(const p of b.pals)pose(p,'run');G.bowls.push({x:G.cam+VIEW/2,z:DEPTH*.55});rush(G,G.L.rushes[1]);say(G,'train')}
function crash(G,dir){const b=G.boss,t=b.train;t.st='crash';t.f=0;b.hits++;G.stop=10;const x=mid(t.x+dir*70,G.cam+110,G.cam+VIEW-290);
  for(const p of b.pals){pose(p,'hurt');p.from=p.x;p.to=p.who==='leader'?x:x+180;p.face=-1}say(G,'hit',{x:t.x,z:t.z,y:60,big:1});say(G,'crash',{x:t.x,z:t.z,y:120,n:b.hits})}
function trainStep(G,b){const c=G.cat,t=b.train,L=b.pals[1],M=b.pals[0],speed=(9+b.hits*1.6)*Math.max(1,VIEW/1200);t.f++;
  const seat=()=>{L.x=t.x;L.z=t.z;L.face=M.face=t.dir;M.z=t.z;M.x+=mid(t.x-t.dir*82-M.x,-speed-3,speed+3)};
  if(t.st==='get'){const x=lineX(G,t.dir);t.x=x;for(const p of b.pals)p.face=Math.sign(x-p.x)||1;const a=glide(L,x,t.z,7.5),d=glide(M,x-t.dir*82,t.z,7.5);if(a&&d){t.st='line';t.f=0;pose(L,'ride');pose(M,'push')}}
  else if(t.st==='line'){glide(t,lineX(G,t.dir),mid(c.z,14,DEPTH-10),2.4*deep());seat();if(t.f>80){t.st='wind';t.f=0;say(G,'warn',{x:t.x,z:t.z,y:130})}}
  else if(t.st==='wind'){seat();if(t.f>58){t.st='roll';t.f=0;say(G,'roll')}}
  else if(t.st==='roll'){t.x+=t.dir*speed;seat();bump(G,t.x,t.z,58,24,13,44);for(const f of G.foes)if(target(f)&&f.st!=='fall'&&Math.abs(f.x-t.x)<56&&Math.abs(f.z-t.z)<26)harm(G,f,12,t.dir*7,1);
    if((lineX(G,-t.dir)-t.x)*t.dir<=0){t.x=lineX(G,-t.dir);t.dir*=-1;t.st='line';t.f=0;say(G,'wham',{x:t.x,z:t.z,y:40})}}
  else{const k=Math.min(1,t.f/44);if(t.f<=44)for(const p of b.pals){p.x=p.from+(p.to-p.from)*k;p.y=Math.sin(k*Math.PI)*110;if(t.f===44){p.y=0;pose(p,'dead');say(G,'flop',{x:p.x,z:p.z,y:60})}}
    if(t.f===60&&b.hits>=NEED){G.caps=G.caps.filter(q=>Math.abs(q.x-(b.pals[0].x+L.x)/2)>210);G.love=LOVE;b.st='end';b.f=0;b.train=null;giveUp(G);return}
    if(t.f>130){t.dir=c.x<G.cam+VIEW/2?-1:1;t.st='get';t.f=0;for(const p of b.pals)pose(p,'run')}}}
const STEPS={toss:tossStep,fake:fakeStep,quiet:quietStep,train:trainStep};
const POSSUM_RULES={
make(G){const p=(who,far)=>({who,x:G.cam+VIEW+far,z:DEPTH/2,y:0,face:-1,st:'walk',f:0,vx:0,shake:0});
  // They took every hubcap in the yard. The ones Dot gets are the ones they send him
  for(const q of G.caps)q.gone=1;return{k:'possums',st:'toss',f:0,x:G.cat.x,z:DEPTH/2,hits:0,turn:0,wait:90,still:0,pals:[p('muscle',60),p('leader',170)],train:null}},
strike(G,c,m){const b=G.boss,t=b.train;if(t){if(t.st!=='crash'&&inReach(t,c,m)&&!c.hit.includes('train')){c.hit.push('train');say(G,'boing',{x:t.x,z:t.z,y:80})}return}
  for(const p of b.pals)if(p.st!=='hurt'&&!c.hit.includes(p.who)&&inReach(p,c,m)){c.hit.push(p.who);if(b.st==='quiet'&&awakeP(p))hurtPossum(G,p,Math.sign(p.x-c.x)||c.face);else if(p.st==='dead')poke(G,p);else if(p.st!=='run'){p.shake=8;say(G,'tink',{x:p.x,z:p.z,y:110})}}},
step(G){if(G.over)return;const b=G.boss,c=G.cat;b.f++;for(const p of b.pals){p.f++;if(p.shake>0)p.shake--;if(c.st==='net'&&c.f===12&&p.st==='dead'&&inReach(p,c,MOVES.net))say(G,'toobig',{x:p.x,z:p.z,y:70})}
  STEPS[b.st]?.(G,b);if(b.st!=='train')for(const p of b.pals){if(!(b.st==='toss'&&p.going))p.x=mid(p.x,G.cam+60,G.cam+VIEW-60);p.z=mid(p.z,6,DEPTH-6)}}};

// What a sensible player does next. See test/bot.mjs
function bossHint(G,b){const c=G.cat,t=b.train,caps=G.caps.filter(q=>q.st==='still'&&seen(G,q)),nearest=caps.sort((a,b)=>Math.abs(a.x-c.x)-Math.abs(b.x-c.x))[0],foe=G.foes.some(f=>target(f)&&Math.abs(f.x-c.x)<170),
  behind=(q,o)=>{const d=Math.sign(o.x-q.x)||1,x=q.x-d*48;return Math.abs(x-c.x)>26||Math.abs(q.z-c.z)>12?{go:{x,z:q.z}}:null};
  if(b.st==='toss'){const p=b.pals.find(p=>p.st==='wind'&&p.swat&&Math.abs(p.x-c.x)<160);if(p)return{avoid:{x:p.x,z:p.z,side:1}};
    const q=G.caps.find(q=>q.st==='fly'&&!q.mine&&(c.x-q.x)*q.vx>0&&Math.abs(q.z-c.z)<34);if(q)return Math.abs(q.x-c.x)<200?{hit:q}:null;
    const at=b.pals[0];if(!foe&&nearest&&at.st==='walk')return behind(nearest,at)||{hit:nearest}}
  if(b.st==='quiet'){const p=b.pals.find(awakeP);if(p&&(p.st==='caught'||Math.abs(p.x-c.x)<150||sees(c,p)))return{hit:p};if(p&&!foe)return{go:{x:c.x,z:c.z}}}
  if(b.st==='train'){if(t.st==='roll'||t.st==='wind'||t.st==='line'){const q=nearest,ready=q&&!behind(q,t);if(ready&&t.st==='roll'&&(t.x-c.x)*t.dir<0)return{hit:q};const lane=Math.abs(t.z-c.z)<40&&(t.x-c.x)*t.dir<0;if(lane&&t.st==='roll'||lane&&t.st==='wind'&&!ready)return{avoid:{x:t.x,z:t.z}};if(q&&!foe)return behind(q,t)||{go:{x:c.x,z:c.z}}}}
  return null}
function yardHint(G){const c=G.cat;if(!G.locked)return null;const foes=G.foes.filter(target);if(!foes.length||foes.some(f=>Math.abs(f.x-c.x)<130))return null;
  for(const q of G.caps)if(q.st==='still'&&Math.abs(q.x-c.x)<240)for(const d of[1,-1])if(foes.some(f=>(f.x-q.x)*d>40&&Math.abs(f.z-q.z)<42*deep())){const x=q.x-d*48;return Math.abs(x-c.x)>26||Math.abs(q.z-c.z)>12?{go:{x,z:q.z}}:{hit:q}}
  return null}

// caps: hubcaps, stacks: tires that they bounce off, mud: [x, z, how wide]. All for a floor 130 deep
STAGES.ted={length:6230,pages:[2,3,4],outro:2,boss:POSSUM_RULES,
caps:[[580,70],[1200,64],[1720,40],[2010,92],[2560,52],[3260,40],[3440,84],[4100,70]],
stacks:[[1510,64],[2210,40],[2975,52],[3730,84],[4440,70]],
mud:[[2700,92,92],[3340,62,104],[3560,104,70],[4700,60,100]],
bowls:[[2300,84],[3820,40],[4620,96]],
crates:[[840,100,'milk'],[1640,100,''],[3040,100,'milk'],[4540,34,'milk'],[4810,100,''],[900,24,''],[1600,26,'mouse'],[2280,24,''],[3800,100,'gerbil'],[4600,104,'']],
waves:[
{x:480,foes:[['ant',1],['ant',1],['mouse',1]]},
{x:1150,foes:[['ant',1],['mouse',1],['ant',1]],more:[[['rat',1,1],['ant',-1]]],think:0},
{x:1850,foes:[['roach',1],['roach',1]],more:[[['gerbil',-1],['mouse',1]]]},
{x:2600,foes:[['tire',1],['ant',-1]],more:[[['roach',1],['mouse',-1],['spider',1]]]},
{x:3350,foes:[['hamster',1],['centi',-1]],more:[[['guinea',1],['roach',-1],['ant',1]]]},
{x:4100,foes:[['ant',1],['ant',1],['roach',1],['rat',1,1]],more:[[['tire',-1],['ant',1],['spider',1]],[['snake',1],['mouse',-1],['ant',-1]]]},
{x:5350,foes:[['mouse',1]],boss:'possums',think:1,helpers:2}],
rushes:[[['gerbil',-1]],[['rat',1,1],['ant',-1]]],
make(G){const k=deep();G.caps=[];for(const[x,z]of this.caps)newCap(G,x,z*k);G.stacks=this.stacks.map(([x,z])=>({x,z:z*k,shake:0}));G.mud=this.mud.map(([x,z,r])=>[x,z*k,r]);G.slip=0;G.toss=0;G.aim=0;G.buck=null},
step(G,I){G.aim=(I.down?1:0)-(I.up?1:0);if(G.buck)G.buck.f++;capStep(G);mudStep(G);stackStep(G);if(!G.wave&&G.locked&&!G.hi){G.hi=1;say(G,'howdy')}},
// Whoever is beaten and still falling cannot be hit again. Otherwise fast swipes at the edge of the picture keep them in the air for ever
strike(G,c,m){for(const q of G.caps)if(!q.tire&&q.st!=='drop'&&!c.hit.includes('cap'+q.id)&&inReach(q,c,m)){c.hit.push('cap'+q.id);say(G,'cap',{x:q.x,z:q.z,y:30,back:q.st==='fly'&&!q.mine});launch(G,q,m.both?Math.sign(q.x-c.x)||c.face:c.face)}},
resize(G,k){for(const q of[...G.caps,...G.stacks,...G.boss?.pals||[],G.boss?.train])if(q)q.z*=k;for(const m of G.mud)m[1]*=k},
hint:G=>G.boss?G.boss.st==='end'?null:bossHint(G,G.boss):yardHint(G)};
})();
