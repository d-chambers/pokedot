// How the game works, without any drawing: floors, battles, catching and the city. Runs in Node for the tests.
"use strict";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let rng=Math.random;
const setRng=f=>{rng=f};
const rnd=(a,b)=>a+rng()*(b-a),int=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(rng()*a.length)];
const weighted=o=>{const e=Object.entries(o);let x=rng()*e.reduce((a,[,w])=>a+w,0);for(const[k,w]of e)if((x-=w)<=0)return k;return e[0][0]};
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

// ---------- A new game ----------
function makeRat(s,lv=1,used=[],name){const free=NAMES.filter(n=>!used.includes(n)),sk={};for(const k in SKILLS)sk[k]=clamp(SPECIES[s].sk[k]+(rng()<.3?1:0),1,10);return{id:newId(),s,name:name||pick(free.length?free:NAMES),lv,sk,prac:{},home:null,work:null,study:'green',les:0}}
function freshGame(){
  const S={v:1,t:Date.now(),coins:50,cheese:6,wood:12,stone:0,bag:{basket:5,milk:2,treat:1},gear:[],cat:{lv:1,xp:0,hp:0},rats:[],city:[],lv:0,beaten:[],seen:['mouse'],partner:null,goal:0,quests:[],run:null,won:0,n:{caught:0,shooed:0,cheese:0,built:0,lessons:0,quests:0,floors:0}};
  S.cat.hp=catMax(S);
  place(S,'burrow',3,4);place(S,'farm',7,5);for(let x=5;x<=8;x++)place(S,'path',x,7);place(S,'path',5,6);place(S,'path',5,5);place(S,'flowers',3,6);
  S.rats.push(makeRat('mouse',1,[],'Crumb'));settle(S);S.n.built=0;fillQuests(S);return S}

// ---------- Polkadot ----------
const catMax=S=>24+S.cat.lv*7,catAtk=S=>(4.2+S.cat.lv*1.25)*(S.gear.includes('claws')?1.25:1),xpNeed=l=>Math.round(14*Math.pow(l,1.45));
const has=(S,k)=>S.gear.includes(k),amount=(S,k)=>k in STUFF?S[k]:S.bag[k]||0;
function give(S,o){for(const k in o)if(k in STUFF)S[k]+=o[k];else S.bag[k]=(S.bag[k]||0)+o[k]}
const canPay=(S,o)=>Object.entries(o).every(([k,v])=>amount(S,k)>=v);
function pay(S,o){if(!canPay(S,o))return false;for(const k in o)if(k in STUFF)S[k]-=o[k];else S.bag[k]-=o[k];return true}
function gainXp(S,n){S.cat.xp+=n;let up=0;while(S.cat.xp>=xpNeed(S.cat.lv)){S.cat.xp-=xpNeed(S.cat.lv);S.cat.lv++;up++}if(up)S.cat.hp=catMax(S);return up}

// ---------- Floors ----------
const W=30,H=22,at=(x,y)=>y*W+x;
const DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
// Shortest way over squares that ok() allows, as a list of steps without the start
function route(x,y,tx,ty,ok,w=W,h=H){const from=new Map([[y*w+x,-1]]),q=[y*w+x],end=ty*w+tx;for(let i=0;i<q.length;i++){const c=q[i];if(c===end){const out=[];for(let p=c;from.get(p)!==-1;p=from.get(p))out.unshift([p%w,Math.floor(p/w)]);return out}const cx=c%w,cy=Math.floor(c/w);for(const[dx,dy]of DIRS){const nx=cx+dx,ny=cy+dy,n=ny*w+nx;if(nx<0||ny<0||nx>=w||ny>=h||from.has(n)||!(n===end||ok(nx,ny)))continue;from.set(n,c);q.push(n)}}return null}
const makeFoe=(s,lv,o={})=>{const sp=SPECIES[s],k=1+(lv-1)*.2,hp=Math.round(sp.hp*k*(o.boss?2.1:1));return{s,lv,hp,max:hp,atk:sp.atk*(1+(lv-1)*.17)*(o.boss?1.12:1),...o}};
function makeFloor(S,placeId,floor){
  const P=PLACES[placeId],map=Array(W*H).fill(0),rooms=[];
  for(let i=0;i<200&&rooms.length<9;i++){const w=int(4,7),h=int(3,5),x=int(1,W-w-2),y=int(2,H-h-2);if(rooms.some(r=>x<r.x+r.w+2&&r.x<x+w+2&&y<r.y+r.h+2&&r.y<y+h+2))continue;rooms.push({x,y,w,h,cx:x+(w>>1),cy:y+(h>>1)})}
  for(const r of rooms)for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)map[at(x,y)]=1;
  const dig=(a,b)=>{let{cx:x,cy:y}=a;const flat=rng()<.5,stepX=()=>{while(x!==b.cx){x+=Math.sign(b.cx-x);map[at(x,y)]=1}},stepY=()=>{while(y!==b.cy){y+=Math.sign(b.cy-y);map[at(x,y)]=1}};flat?(stepX(),stepY()):(stepY(),stepX())};
  for(let i=1;i<rooms.length;i++){const near=rooms.slice(0,i).sort((a,b)=>Math.abs(a.cx-rooms[i].cx)+Math.abs(a.cy-rooms[i].cy)-Math.abs(b.cx-rooms[i].cx)-Math.abs(b.cy-rooms[i].cy))[0];dig(near,rooms[i])}
  dig(rooms[0],rooms[rooms.length-1]);
  const start=rooms[0],open=(x,y)=>map[at(x,y)]===1,far=r=>route(start.cx,start.cy,r.cx,r.cy,open).length;
  const end=rooms.slice(1).sort((a,b)=>far(b)-far(a))[0],last=floor===P.floors,things=[],foes=[],taken=new Set([at(start.cx,start.cy),at(end.cx,end.cy)]);
  const spot=(r)=>{for(let i=0;i<60;i++){const q=r||pick(rooms.slice(1)),x=int(q.x,q.x+q.w-1),y=int(q.y,q.y+q.h-1);if(!taken.has(at(x,y))){taken.add(at(x,y));return{x,y}}}return null};
  const add=(k,o,r)=>{const p=spot(r);if(p)things.push({k,...p,...o})};
  // The way back up is always where Polkadot arrives
  things.push({k:'up',x:start.cx,y:start.cy});
  if(last&&!S.beaten.includes(placeId))foes.push({id:'boss',x:end.cx,y:end.cy,mind:'guard',...makeFoe(P.boss.s,P.boss.lv,{boss:1,name:P.boss.name})});
  else if(last)things.push({k:'chest',x:end.cx,y:end.cy,big:1});
  else things.push({k:'down',x:end.cx,y:end.cy});
  const tier=Object.keys(PLACES).indexOf(placeId);
  for(let i=0;i<2;i++)add('chest');for(let i=0;i<5+tier;i++)add('crate');for(let i=0;i<3+tier;i++)add('trap');if(floor>1||rng()<.5)add('bowl');for(let i=0;i<3;i++)add('coins',{v:int(4,9)+tier*6});
  const n=6+floor+(tier>1?1:0);
  for(let i=0;i<n;i++){const p=spot();if(!p)continue;const s=weighted(P.w),span=P.lv[1]-P.lv[0],lv=clamp(Math.round(P.lv[0]+span*(floor-1)/Math.max(1,P.floors-1)+rnd(-1,1)),P.lv[0],P.lv[1]),nature=SPECIES[s].nature;foes.push({id:'f'+i,...p,mind:nature==='sleepy'||rng()<.25?'sleep':'roam',...makeFoe(s,lv)})}
  return{place:placeId,floor,map,seen:Array(W*H).fill(0),x:start.cx,y:start.cy,face:1,foes,things,turn:0}}
const thingAt=(R,x,y)=>R.things.find(t=>t.x===x&&t.y===y),foeAt=(R,x,y)=>R.foes.find(f=>f.x===x&&f.y===y);
const solid=t=>t&&(t.k==='crate'||t.k==='chest'&&!t.open||t.k==='bowl');
const sight=S=>has(S,'lantern')?8:6;
function clear(R,x0,y0,x1,y1){let x=x0,y=y0;const dx=Math.abs(x1-x0),dy=Math.abs(y1-y0),sx=Math.sign(x1-x0),sy=Math.sign(y1-y0);let e=dx-dy;while(x!==x1||y!==y1){if((x!==x0||y!==y0)&&!R.map[at(x,y)])return false;const f=2*e;if(f>-dy){e-=dy;x+=sx}if(f<dx){e+=dx;y+=sy}}return true}
// Which squares Polkadot sees now. They are also remembered in R.seen
function look(S,R){const v=new Set(),n=sight(S);for(let y=Math.max(0,R.y-n);y<=Math.min(H-1,R.y+n);y++)for(let x=Math.max(0,R.x-n);x<=Math.min(W-1,R.x+n);x++)if((x-R.x)**2+(y-R.y)**2<=n*n+1&&clear(R,R.x,R.y,x,y)){v.add(at(x,y));R.seen[at(x,y)]=1}return v}
const loot=(tier,big)=>{const o={coins:int(8,16)+tier*10+(big?20+tier*20:0)};const k=weighted({basket:4,milk:3,treat:3,yarn:2,catnip:1.4,map:1.2,gold:big?2:.4});o[k]=k==='basket'?int(1,3):1;return o};
// One step or bump. Returns what happened, for the screen to show
function step(S,dx,dy){const R=S.run,out=[],x=R.x+dx,y=R.y+dy,tier=Object.keys(PLACES).indexOf(R.place);if(dx)R.face=dx;
  if(!R.map[at(x,y)])return[{k:'wall'}];
  const f=foeAt(R,x,y);if(f)return[{k:'fight',foe:f,ambush:f.mind==='sleep'||f.mind==='roam'}];
  const t=thingAt(R,x,y);
  if(t?.k==='crate'){R.things=R.things.filter(o=>o!==t);const g=weighted({coins:4,wood:4,milk:.7,basket:1,cheese:2,none:2});if(g!=='none'){const o={[g]:g==='coins'?int(2,6)+tier*3:g==='wood'?int(1,3)+tier:g==='cheese'?int(1,3):1};give(S,o);out.push({k:'got',o,x,y,why:'crate'})}else out.push({k:'say',m:'Just dust and an old sock.',why:'crate',x,y})}
  else if(t?.k==='chest'&&!t.open){t.open=1;const o=loot(tier,t.big),want=Object.keys(GEAR).filter(g=>!has(S,g));if(want.length&&rng()<(t.big?.5:.08+tier*.03)){const g=pick(want);S.gear.push(g);out.push({k:'gear',g})}give(S,o);out.push({k:'got',o,x,y,why:'chest'})}
  else if(t?.k==='bowl'){R.things=R.things.filter(o=>o!==t);S.cat.hp=catMax(S);out.push({k:'heal',m:'A full bowl of milk! Polkadot feels brand new.',x,y})}
  else{R.x=x;R.y=y;out.push({k:'move'});
    if(t?.k==='coins'){R.things=R.things.filter(o=>o!==t);give(S,{coins:t.v});out.push({k:'got',o:{coins:t.v},x,y,why:'coins'})}
    else if(t?.k==='trap'&&!t.sprung){t.sprung=1;if(has(S,'charm'))out.push({k:'say',m:'The whisker charm tingles. Polkadot steps around a mousetrap.'});else{const h=Math.round(catMax(S)*.12);S.cat.hp=Math.max(1,S.cat.hp-h);out.push({k:'trap',h,x,y})}}
    else if(t?.k==='down')out.push({k:'stairs'});else if(t?.k==='up'&&R.turn>0)out.push({k:'exit'})}
  const hit=roam(S,R);if(hit)out.push({k:'fight',foe:hit,ambush:false});return out}
// Every rodent takes its turn. Returns one that ran into Polkadot
function roam(S,R){R.turn++;let hit=null;
  const free=(x,y,f)=>R.map[at(x,y)]&&!solid(thingAt(R,x,y))&&!R.foes.some(o=>o!==f&&o.x===x&&o.y===y);
  for(const f of R.foes){if(f.stun>0){f.stun--;continue}if(f.mind==='guard')continue;
    const d=Math.abs(f.x-R.x)+Math.abs(f.y-R.y),near=has(S,'boots')?3:6,sees=d<=near&&clear(R,f.x,f.y,R.x,R.y);
    if(f.mind==='sleep'){if(d<=2&&rng()<(has(S,'boots')?.05:.14))f.mind='roam';continue}
    if(f.mind==='roam'){if(sees&&rng()<.55){f.mind=SPECIES[f.s].nature==='shy'?'flee':'chase';continue}if(rng()<.5){const[dx,dy]=pick(DIRS);if(free(f.x+dx,f.y+dy,f)&&!(f.x+dx===R.x&&f.y+dy===R.y)){f.x+=dx;f.y+=dy}}continue}
    if(d>10){f.mind='roam';continue}
    if(f.mind==='chase'){if(d===1){hit=hit||f;continue}if(rng()<.2)continue;const p=route(f.x,f.y,R.x,R.y,(x,y)=>free(x,y,f));if(p?.length>1){[f.x,f.y]=p[0]}}
    else if(rng()<.7){const best=DIRS.map(([dx,dy])=>[f.x+dx,f.y+dy]).filter(([x,y])=>free(x,y,f)&&!(x===R.x&&y===R.y)).sort((a,b)=>Math.abs(b[0]-R.x)+Math.abs(b[1]-R.y)-Math.abs(a[0]-R.x)-Math.abs(a[1]-R.y))[0];if(best&&Math.abs(best[0]-R.x)+Math.abs(best[1]-R.y)>=d)[f.x,f.y]=best}}
  return hit}

// ---------- Battles ----------
const INTENT={bite:['Bite','A quick bite is coming.'],big:['Big attack','A big attack! Dodge it to leave it dizzy.'],guard:['Curled up','Attacks do half, but a basket works better.'],eat:['Snack','It is about to eat and heal. Hiss or pounce to stop it.'],run:['Escape','It is about to run away! Hiss or pounce to stop it.'],dizzy:['Dizzy','It cannot act. Hits hurt more, and a basket works better.']};
const HELP={green:'heals Polkadot',handy:'ties the rodent up',strong:'charges in',clever:'finds a weak spot'};
const best=r=>Object.keys(SKILLS).sort((a,b)=>r.sk[b]-r.sk[a])[0];
const partner=S=>S.rats.find(r=>r.id===S.partner)||null;
function plan(B){B.intent=weighted({...SPECIES[B.foe.s].act,...(B.foe.boss?{run:0,big:4}:{}),...(B.foe.hp>B.foe.max*.7?{eat:0,run:0}:{}),...(B.intent==='big'?{big:0}:{})})}
function startBattle(S,foe,ambush){const B={foe,rest:0,help:0,calm:0,hiss:0,nip:0,weak:0,over:''};if(ambush){foe.hp=Math.max(1,Math.round(foe.hp-foe.max*(foe.boss?.1:.2)));B.intent='dizzy'}else plan(B);return B}
function catchOdds(S,B,k='basket'){const f=B.foe;if(f.boss&&f.hp>f.max*.35)return 0;let c=(.12+.68*(1-f.hp/f.max))*SPECIES[f.s].ease+B.calm*.13+(B.intent==='guard'?.12:0)+(B.intent==='dizzy'?.15:0)-Math.max(0,f.lv-S.cat.lv)*.025;if(k==='gold')c=c*1.35+.2;if(has(S,'collar'))c+=.1;if(f.boss)c*=.7;return clamp(c,.03,.97)}
// One turn. a = swipe, pounce, dodge, hiss, help, flee, or an item. Returns events for the screen
function act(S,B,a){const f=B.foe,out=[],sp=SPECIES[f.s],nm=f.name||sp.n,ev=(k,m,o={})=>out.push({k,m,...o});let dodge=false,stop=false;
  const hurt=(mul,how)=>{let d=catAtk(S)*mul*rnd(.88,1.12);if(B.intent==='guard')d*=.5;if(B.intent==='dizzy')d*=1.35;if(B.nip>0)d*=2;if(B.weak){d*=2;B.weak=0}d=Math.max(1,Math.round(d));f.hp=Math.max(0,f.hp-d);ev('hit',how,{d,to:'foe',big:mul>1.2})};
  if(a in ITEMS){if(ITEMS[a].use==='crawl'||!pay(S,{[a]:1}))return[];}
  if(a==='pounce'&&B.rest>0||a==='help'&&(B.help>0||!partner(S))||a==='flee'&&f.boss)return[];
  if(B.rest>0)B.rest--;if(B.help>0)B.help--;
  if(a==='swipe')hurt(1,'Polkadot swipes!');
  else if(a==='pounce'){hurt(1.75,'Polkadot pounces!');B.rest=2;if(B.intent==='eat'||B.intent==='run')stop=true}
  else if(a==='dodge'){dodge=true;ev('dodge','Polkadot crouches, ready to spring aside.')}
  else if(a==='hiss'){B.hiss=Math.min(3,B.hiss+1);ev('hiss','Hissss! '+nm+' loses some nerve.');if(B.intent==='eat'||B.intent==='run')stop=true}
  else if(a==='milk'){const h=Math.round(catMax(S)*.4);S.cat.hp=Math.min(catMax(S),S.cat.hp+h);ev('heal','Polkadot laps up the milk.',{d:h})}
  else if(a==='treat'){B.calm=Math.min(2,B.calm+1);ev('treat',nm+' munches the treat and calms down.')}
  else if(a==='yarn'){B.intent='dizzy';ev('yarn',nm+' is all tangled up!')}
  else if(a==='catnip'){B.nip=4;ev('nip','Polkadot’s eyes go very wide.')}
  else if(a==='help'){const p=partner(S),k=best(p),pow=p.lv+p.sk[k];B.help=4;if(k==='strong'){hurt(.7+pow*.07,p.name+' charges in!')}else if(k==='green'){const h=Math.round(catMax(S)*(.12+pow*.015));S.cat.hp=Math.min(catMax(S),S.cat.hp+h);ev('heal',p.name+' shares a snack.',{d:h})}else if(k==='handy'){B.intent='dizzy';ev('yarn',p.name+' ties '+nm+' up with string!')}else{B.weak=1;ev('treat',p.name+' spots a weak point. The next hit does double.')}}
  else if(a==='basket'||a==='gold'){const c=catchOdds(S,B,a);if(rng()<c){B.over='caught';ev('caught',nm+' is in the basket!');return out}ev('miss',c<=0?nm+' is far too strong to catch yet.':pick([nm+' bursts out of the basket!','So close! '+nm+' wriggles free.']))}
  else if(a==='flee'){if(rng()<.75){B.over='fled';ev('fled','Polkadot slips away.');return out}ev('miss','No way out!')}
  if(B.nip>0)B.nip--;
  if(f.hp<=0){B.over='won';ev('won',nm+(f.boss?' gives up!':' scampers off for good.'));return out}
  const atk=f.atk*(1-B.hiss*.12)*(has(S,'cloak')?.8:1),bite=(mul,m)=>{const d=Math.max(1,Math.round(atk*mul*rnd(.85,1.15)));S.cat.hp=Math.max(0,S.cat.hp-d);ev('hit',m,{d,to:'cat',big:mul>1.5})};
  let dizzy=false;
  if(stop)ev('stop',nm+' is startled and forgets what it was doing.');
  else if(B.intent==='bite')bite(dodge?.25:1,dodge?'Just a nip.':nm+' bites!');
  else if(B.intent==='big'){if(dodge){dizzy=true;ev('stop',nm+' misses, and sees stars!')}else bite(2.1,nm+' hits hard!')}
  else if(B.intent==='eat'){const h=Math.round(f.max*.22);f.hp=Math.min(f.max,f.hp+h);ev('eat',nm+' gobbles a snack.',{d:h})}
  else if(B.intent==='run'){B.over='gone';ev('gone',nm+' dashes away!');return out}
  if(S.cat.hp<=0){B.over='lost';ev('lost','Polkadot needs a nap.');return out}
  if(dizzy)B.intent='dizzy';else plan(B);return out}
// Settles a finished battle into the game. Returns what was won
function endBattle(S,B){const f=B.foe,R=S.run,boss=!!f.boss,res={xp:0,coins:0,up:0,rat:null,boss};
  if(B.over==='caught'||B.over==='won'){const k=B.over==='caught'?1.2:1;res.xp=Math.round((5+f.lv*3.2)*k*(boss?4:1));res.coins=Math.round((4+f.lv*2.2)*(boss?6:1)*(B.over==='won'?1.3:.7));S.coins+=res.coins;res.up=gainXp(S,res.xp);S.n[B.over==='caught'?'caught':'shooed']++;
    for(const q of S.quests)if(q.k==='clear'&&q.place===R?.place||q.k==='catch'&&B.over==='caught'&&q.s===f.s)q.have=Math.min(q.need,q.have+1);
    if(boss&&!S.beaten.includes(R.place)){S.beaten.push(R.place)}
    // A beaten boss joins the city, however the fight ended
    if(B.over==='caught'||boss){const r=makeRat(f.s,f.lv,S.rats.map(r=>r.name),f.name);if(boss)for(const k in r.sk)r.sk[k]=Math.min(10,r.sk[k]+2);S.rats.push(r);res.rat=r;res.isNew=!S.seen.includes(f.s);if(res.isNew)S.seen.push(f.s);settle(S)}}
  if(R){if(B.over==='fled')f.stun=4,f.mind=boss?'guard':f.mind;else R.foes=R.foes.filter(o=>o.id!==f.id);if(boss&&S.beaten.includes(R.place)&&!R.things.some(t=>t.big))R.things.push({k:'chest',x:f.x,y:f.y,big:1})}
  if(B.over==='lost'){res.lost=Math.round(S.coins*.15);S.coins-=res.lost;S.run=null;S.cat.hp=catMax(S)}
  return res}

// ---------- The city ----------
const sizeOf=b=>BUILD[b.k].size,covers=(b,x,y)=>x>=b.x&&y>=b.y&&x<b.x+sizeOf(b)&&y<b.y+sizeOf(b),cityAt=(S,x,y)=>S.city.find(b=>covers(b,x,y));
function fits(S,k,x,y,but){const n=BUILD[k].size;if(x<0||y<0||x+n>CITY||y+n>CITY)return false;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const c=cityAt(S,x+i,y+j);if(c&&c!==but)return false}return true}
function place(S,k,x,y){if(!fits(S,k,x,y))return null;const b={id:newId(),k,x,y,lv:1,out:0,prog:0};S.city.push(b);return b}
const locked=(S,k)=>{const d=BUILD[k];if(S.lv<d.lv)return'Needs a '+LEVELS[d.lv][1];if(k==='monument'&&!S.beaten.includes('keep'))return'Beat the Rat King first';if(d.once&&S.city.some(b=>b.k===k))return'Built';return''};
function buy(S,k,x,y){if(locked(S,k)||!fits(S,k,x,y)||!pay(S,BUILD[k].cost))return null;const b=place(S,k,x,y);if(BUILD[k].size>1)S.n.built++;settle(S);rate(S);return b}
const beds=b=>(BUILD[b.k].beds||0)*b.lv,slots=b=>['work','school','power'].includes(BUILD[b.k].t)?b.lv:0,capOf=b=>(BUILD[b.k].makes in STUFF?12:4)*b.lv*(BUILD[b.k].per||1);
const upCost=b=>{const o={};for(const k in BUILD[b.k].cost)o[k]=Math.round(BUILD[b.k].cost[k]*(b.lv+.6));if(b.lv>1)o.stone=(o.stone||0)+15;return o};
const canUp=b=>['home','work','school','power'].includes(BUILD[b.k].t)&&b.lv<3;
function upgrade(S,b){if(!canUp(b)||!pay(S,upCost(b)))return false;b.lv++;settle(S);rate(S);return true}
// Everyone without a home moves into the first free bed of the right kind
function settle(S){for(const r of S.rats){if(r.home&&!S.city.some(b=>b.id===r.home))r.home=null;if(!r.home){const b=S.city.find(b=>b.k===SPECIES[r.s].home&&S.rats.filter(o=>o.home===b.id).length<beds(b));if(b)r.home=b.id}if(r.work&&(!r.home||!S.city.some(b=>b.id===r.work)))r.work=null}rate(S)}
const crew=(S,b)=>S.rats.filter(r=>r.work===b.id);
function hire(S,r,b){if(!r.home||crew(S,b).length>=slots(b)||r.id===S.partner&&S.run)return false;if(r.work!==b.id)r.les=0;r.work=b.id;rate(S);return true}
function clearAway(S,b){const o={};for(const k in BUILD[b.k].cost)o[k]=Math.floor(BUILD[b.k].cost[k]*.5);give(S,o);S.city=S.city.filter(x=>x!==b);settle(S)}
function release(S,r){if(S.partner===r.id)S.partner=null;S.rats=S.rats.filter(x=>x!==r);settle(S)}
function joy(S){const d=S.city.reduce((a,b)=>a+(BUILD[b.k].joy||0),0),n=S.rats.length||1,homed=S.rats.filter(r=>r.home).length/n,busy=S.rats.filter(r=>r.work).length/n,suit=S.rats.filter(r=>{const b=S.city.find(b=>b.id===r.work);return b&&(BUILD[b.k].skill===undefined||r.sk[BUILD[b.k].skill]>=4)}).length/n;return Math.round(clamp(20+homed*20+busy*15+suit*10+35*(1-Math.exp(-d/(10+n*2))),0,100))}
const points=S=>Math.round(S.rats.filter(r=>r.home).length*3+S.city.reduce((a,b)=>a+(sizeOf(b)>1?b.lv*2:0),0)+S.rats.reduce((a,r)=>a+Object.values(r.sk).filter(v=>v>=7).length*2,0)+joy(S)/10);
function rate(S){const p=points(S);let l=S.lv;while(l<4&&p>=LEVELS[l+1][0])l++;if(S.city.some(b=>b.k==='monument'))l=5;const up=l>S.lv;S.lv=Math.max(S.lv,l);return up}
const nearPath=(S,b)=>S.city.some(p=>p.k==='path'&&(p.x>=b.x&&p.x<b.x+2&&(p.y===b.y-1||p.y===b.y+2)||p.y>=b.y&&p.y<b.y+2&&(p.x===b.x-1||p.x===b.x+2)));
const pace=S=>(.7+joy(S)/160)*(1+S.city.filter(b=>b.k==='wheel').reduce((a,b)=>a+crew(S,b).reduce((c,r)=>c+.04+r.sk.strong*.012,0),0));
const away=(S,r)=>!!S.run&&S.partner===r.id,effort=v=>.55+v*.15;
const speed=(S,b)=>{const d=BUILD[b.k];return crew(S,b).filter(r=>!away(S,r)).reduce((a,r)=>a+effort(r.sk[d.skill]),0)/d.sec*pace(S)*(nearPath(S,b)?1.15:1)};
const lessonSec=(r)=>r.study==='brave'?35+r.lv*8:25+r.sk[r.study]*11;
const studyMax=(r)=>r.study==='brave'?r.lv>=15:r.sk[r.study]>=10;
// Lets time pass, up to eight hours at once, and returns news such as finished lessons
function tick(S,now=Date.now()){let dt=clamp((now-S.t)/1000,0,8*3600);S.t=now;const news=[];if(!dt)return news;
  const learn=(r,k,n)=>{r.prac[k]=(r.prac[k]||0)+n;while(r.sk[k]<10&&r.prac[k]>=r.sk[k]*8){r.prac[k]-=r.sk[k]*8;r.sk[k]++;news.push({k:'skill',r,sk:k})}};
  const long=dt>120?Math.min(240,Math.ceil(dt/60)):1;dt/=long;
  // Long gaps go in short turns, so farms can feed kitchens while nobody is watching
  for(let i=0;i<long;i++)for(const b of S.city){const d=BUILD[b.k];
    if(d.t==='work'){const team=crew(S,b).filter(r=>!away(S,r));if(!team.length)continue;const per=d.per||1,room=Math.floor((capOf(b)-b.out)/per);if(room<=0){b.prog=0;continue}b.prog+=dt*speed(S,b);let n=Math.min(Math.floor(b.prog),room);if(d.uses)for(const k in d.uses)n=Math.min(n,Math.floor(amount(S,k)/d.uses[k]));b.short=!!d.uses&&!Object.entries(d.uses).every(([k,v])=>amount(S,k)>=v*Math.max(1,n));if(n>0){for(const k in d.uses||{})S[k]-=d.uses[k]*n;b.out+=n*per;b.prog-=n;for(const r of team)learn(r,d.skill,n/team.length)}b.prog=Math.min(b.prog,1)}
    else if(d.t==='power')for(const r of crew(S,b))learn(r,'strong',dt/25);
    else if(d.t==='school')for(const r of crew(S,b)){if(away(S,r)||studyMax(r))continue;r.les+=dt*(nearPath(S,b)?1.15:1)/lessonSec(r);while(r.les>=1&&!studyMax(r)&&S.cheese>=2){S.cheese-=2;r.les--;S.n.lessons++;if(r.study==='brave')r.lv++;else r.sk[r.study]++;news.push({k:'lesson',r,sk:r.study})}r.les=Math.min(r.les,1)}}
  if(news.length)rate(S);return news}
function collect(S,b){const k=BUILD[b.k].makes,n=b.out;if(!k||n<1)return null;b.out=0;give(S,{[k]:n});if(k==='cheese')S.n.cheese+=n;return{[k]:n}}
const titleOf=(S,r)=>{const b=S.city.find(b=>b.id===r.work);if(!b)return r.home?'Looking for a job':'Needs a home';const d=BUILD[b.k];return d.skill?RANKS[clamp(Math.floor((r.sk[d.skill]-1)/2),0,4)]+' '+d.job.toLowerCase():d.job};

// ---------- Quests and goals ----------
function makeQuest(S){const open=Object.keys(PLACES).filter((p,i)=>!i||S.beaten.includes(Object.keys(PLACES)[i-1])),tier=open.length;let k=weighted({clear:4,catch:3,give:S.n.cheese>5?2:0});
  if(S.quests.filter(q=>q.k===k).length>1)k='clear';const[who,say]=pick(GIVERS[k]),q={id:newId(),k,who,say,have:0};
  if(k==='clear'){q.place=rng()<.6?open[tier-1]:pick(open);q.need=int(4,7);const t=Object.keys(PLACES).indexOf(q.place);q.pay={coins:q.need*(7+t*9)}}
  else if(k==='catch'){q.s=weighted(PLACES[open[tier-1]].w);q.need=1;q.pay={coins:Math.round((25+tier*18)/SPECIES[q.s].ease)}}
  else{q.res=pick(S.lv>=1?['cheese','wood','stone']:['cheese','wood']);q.need=int(8,14)+S.lv*4;q.pay={coins:Math.round(q.need*3.2)}}
  const extra=weighted({basket:3,milk:2,treat:2,yarn:1,catnip:1,gold:.6});q.pay[extra]=extra==='basket'?3:1;return q}
function fillQuests(S){while(S.quests.length<3)S.quests.push(makeQuest(S))}
const questReady=(S,q)=>q.k==='give'?S[q.res]>=q.need:q.have>=q.need;
function finishQuest(S,q){if(!questReady(S,q))return false;if(q.k==='give')S[q.res]-=q.need;give(S,q.pay);S.n.quests++;S.quests=S.quests.filter(x=>x!==q);fillQuests(S);return true}
function nextGoal(S){const g=GOALS[S.goal];if(!g||!g.done(S))return null;give(S,g.pay);S.goal++;return g}
const openPlaces=S=>Object.keys(PLACES).filter((p,i,a)=>!i||S.beaten.includes(a[i-1]));
// A loaded save is filled in from a new game, and pieces that make no sense are dropped
function mend(s){const f=freshGame();if(!s||typeof s!=='object'||!Array.isArray(s.rats)||!Array.isArray(s.city))return null;const S={...f,...s,n:{...f.n,...s.n},cat:{...f.cat,...s.cat},bag:{...s.bag}};
  for(const k of['coins','cheese','wood','stone','lv','goal','t'])if(!Number.isFinite(S[k])||S[k]<0)S[k]=f[k];S.lv=clamp(Math.floor(S.lv),0,5);S.goal=clamp(Math.floor(S.goal),0,GOALS.length);for(const k of['lv','xp','hp'])if(!Number.isFinite(S.cat[k]))S.cat[k]=f.cat[k];
  for(const k in S.bag)if(!ITEMS[k]||!Number.isFinite(S.bag[k]))delete S.bag[k];
  S.city=S.city.filter(b=>b&&BUILD[b.k]&&Number.isInteger(b.x)&&Number.isInteger(b.y)&&b.id).map(b=>({...b,id:String(b.id),lv:clamp(b.lv|0,1,3),out:+b.out||0,prog:+b.prog||0}));S.rats=S.rats.filter(r=>r&&SPECIES[r.s]&&r.id&&r.sk&&Object.keys(SKILLS).every(k=>Number.isFinite(r.sk[k]))).map(r=>({...r,id:String(r.id),name:String(r.name).slice(0,24),lv:+r.lv||1,prac:{...r.prac},les:+r.les||0,study:r.study in SKILLS||r.study==='brave'?r.study:'green'}));
  for(const k of['gear','beaten','seen','quests'])if(!Array.isArray(S[k]))S[k]=f[k];S.gear=S.gear.filter(g=>GEAR[g]);S.beaten=S.beaten.filter(p=>PLACES[p]);S.seen=S.seen.filter(x=>SPECIES[x]);
  S.quests=S.quests.filter(q=>q&&q.pay&&Object.entries(q.pay).every(([k,v])=>(ITEMS[k]||STUFF[k])&&Number.isFinite(v))&&Number.isFinite(q.need)&&(q.k==='clear'&&PLACES[q.place]||q.k==='catch'&&SPECIES[q.s]||q.k==='give'&&STUFF[q.res]));
  const R=S.run;if(R&&!(PLACES[R.place]&&Array.isArray(R.map)&&R.map.length===W*H&&Array.isArray(R.seen)&&Array.isArray(R.foes)&&Array.isArray(R.things)&&R.map[at(R.x,R.y)]))S.run=null;
  S.cat.hp=clamp(S.cat.hp,1,catMax(S));settle(S);fillQuests(S);return S}
