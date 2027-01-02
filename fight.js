// The brawler's rules, with no drawing or input, so it also runs in Node. One step is 1/60 of a second.
// x runs along the level, z runs from the back wall (0) to the front edge (DEPTH), y is height off the floor.
"use strict";
const LEVEL=5400;
// How much of the level can be seen from left to right, and how deep the floor is. A wide screen shows more of it, and a phone has a deeper floor
let VIEW=960,DEPTH=130;const setView=(w,deep=130)=>{VIEW=w;DEPTH=deep};
// The screen changes size in the middle of a fight: the picture moves, but nobody in it does. On a deeper or shallower floor they all keep their places next to each other
function resizeFight(G,w,deep=130){const wide=VIEW,h=G.hen,k=deep/DEPTH;setView(w,deep);if(k!==1)for(const o of[G.cat,...G.foes,h,G.boss,G.boss?.paw,...G.boss?.bells||[]])if(o?.z!==undefined)o.z*=k;if(k!==1)G.L.resize?.(G,k);if(w===wide)return;G.cam=camIn(G.L,G.room,mid(G.cam+(wide-w)/2,G.cat.x+60-w,G.cat.x-60));if(h&&h.f>=100)h.go=(h.dir||-1)<0?G.cam+w+190-h.x:h.x-G.cam+190}
// A level can be cut into rooms, with holes that lead from one to another. The others are one long room
const roomOf=(L,x)=>L.rooms?L.rooms.findIndex(([a,b])=>x>=a&&x<=b):0,roomEnds=(L,room)=>L.rooms?.[room]||[0,L.length];
// Where the picture may start, so that it stays in the room. A room smaller than the picture sits in the middle of it
const camIn=(L,room,x)=>{const[a,b]=roomEnds(L,room);return b-a<VIEW?(a+b-VIEW)/2:mid(x,a,b-VIEW)};
const FOES={
mouse:{hp:20,speed:2.3,dmg:8,windup:28,lunge:5.6,rest:46,size:1.15,h:52},
rat:{hp:46,speed:1.8,dmg:15,windup:40,lunge:7.6,rest:60,size:1.4,h:64},
// dig = tunnels along where nothing can touch it, then pops up under Dot. roll = how long it keeps rolling, starting from gap away
molerat:{hp:34,speed:2.5,dmg:12,windup:46,lunge:0,rest:120,size:1.25,h:50,dig:1},
gerbil:{hp:24,speed:3,dmg:9,windup:26,lunge:8.4,rest:40,size:1.2,h:52},
guinea:{hp:58,speed:1.4,dmg:16,windup:46,lunge:6.8,rest:74,size:1.4,h:54},
hamster:{hp:34,speed:2,dmg:12,windup:48,lunge:9,rest:80,size:1.25,h:54,roll:58,gap:260},
// The large spider is twice as wide and high as the spider. wide = how much further from its middle it can be hit, and stops to attack
// Bugs can be fought but not caught. When beaten they run away. More of them attack at once
ant:{hp:12,speed:2.7,dmg:8,windup:24,lunge:5.4,rest:32,size:1.15,h:40,bug:1},
spider:{hp:26,speed:2.1,dmg:14,windup:32,lunge:8.4,rest:48,size:1.4,h:42,bug:1},
centi:{hp:40,speed:2.2,dmg:16,windup:44,lunge:7.4,rest:80,size:1.05,h:48,roll:46,gap:240,bug:1},
big:{hp:58,speed:1.5,dmg:22,windup:48,lunge:7,rest:76,size:1.49,h:86,bug:1,wide:26},
snake:{hp:76,speed:1.6,dmg:24,windup:48,lunge:9.6,rest:80,size:1.15,h:84,bug:1}};
// From the basement on (giant:1 in a level) the giant spiders are the scary ones: tougher, faster, and they hit harder
const GIANT={...FOES.big,hp:96,speed:2.1,dmg:28,windup:40,lunge:8.8,rest:52},traits=(G,k)=>{const M=G.M;return G.kinds[k]||=(F=>M===PLAIN?F:{...F,hp:Math.round(F.hp*M.hp),speed:F.speed*M.speed,windup:Math.round(F.windup*M.wind),rest:Math.round(F.rest*M.rest)})(k==='big'&&G.L.giant?GIANT:FOES[k])};
// ---------- Easy, medium and hard ----------
// Easy is for 8 to 10 years, medium for 12 and 13, and hard for people who play a lot. Chosen with a new game, and it stays that way, so in hard there is a little help too, but only after five losses: nobody should be stuck for good.
// hurt: damage to Dot. hp, speed, wind, rest: of every enemy (wind is how long the ! shows before an attack, rest how long it waits after one). more: how many more attack at once. help: after how many losses in the same fight it gets easier . milk: how much a bowl heals
const PLAIN={hurt:1,hp:1,speed:1,wind:1,rest:1,more:0,help:2,milk:40},MODES={easy:{...PLAIN,hurt:.85,wind:1.15,rest:1.15,help:1},medium:{hurt:1.2,hp:1.05,speed:1.06,wind:.84,rest:.7,more:1,help:2,milk:35},hard:{hurt:1.5,hp:1.12,speed:1.1,wind:.75,rest:.55,more:1,help:5,milk:32}};
// The first two levels are for learning, so medium and hard are only partly as strong there. Later Dot has better gear, so medium goes part of the way to hard
const LEARN={medium:{coop:.2,crawl:.6},hard:{coop:.4,crawl:.65}},LATER={sheshed:.15,pantry:.2,basement:.3,park:.3,pond:.35,garden:.4};
const modeIn=(mode,id)=>{const M=MODES[mode]||PLAIN,part=LEARN[mode]?.[id],on=mode==='medium'&&LATER[id];if(!part&&!on)return M;const from=part?PLAIN:M,to=part?M:MODES.hard,at={...M,more:id==='coop'?0:M.more};for(const k of['hurt','hp','speed','wind','rest'])at[k]=from[k]+(to[k]-from[k])*(part||on);return at};
// The beetle and the stinkbug come with medium, and the queen and the mantis only with hard. Each needs something else. The beetle's shell stops everything from the front: get behind it, pounce on it, or wait until it rests (NOW! shows when).
// The stinkbug bursts into a cloud when somebody stays close. The queen keeps away and calls ants until she is beaten.
// The mantis puts up its arms (f.guard), and whoever hits it then is hit back at once. Wait until the arms are down, or until it has struck
const shelled=(G,f,push)=>f.k==='beetle'&&!['rest','fall','hurt'].includes(f.st)&&Math.sign(push)!==f.face&&!['leap','shadow'].includes(G.cat.st);
Object.assign(FOES,{
beetle:{hp:46,speed:1.7,dmg:17,windup:44,lunge:9,rest:140,size:1.35,h:60,bug:1,tiger:1,step(G,f){const now=f.st==='rest';if(now&&!f.open)say(G,'soft',{x:f.x,z:f.z,y:70});f.open=now;return false},block(G,f,dmg,push){if(!shelled(G,f,push))return false;f.shake=8;say(G,'tink',{x:f.x,z:f.z,y:60,armor:1});return true}},
stink:{hp:34,speed:1.9,dmg:16,windup:44,lunge:0,rest:80,size:1.25,h:50,bug:1,tiger:1,step(G,f,walk){const c=G.cat,near=Math.abs(c.x-f.x)<96&&Math.abs(c.z-f.z)<34;if(f.st==='come'){f.face=Math.sign(c.x-f.x)||1;if(f.cool<=0&&near){f.st='wind';f.f=0;f.vx=0;say(G,'warn',{x:f.x,z:f.z,y:50});return true}walk(c.x-f.face*70,c.z,this.speed);return true}
  if(f.st!=='wind')return false;f.vx=0;if(f.f>=this.windup){f.st='rest';f.f=0;f.cloud=40;say(G,'stinks',{x:f.x,z:f.z,y:30});if(Math.abs(c.x-f.x)<112&&Math.abs(c.z-f.z)<42&&c.y<80)wound(G,this.dmg,f.x);for(const o of G.foes)if(o!==f&&!out(o)&&!under(o)&&!['dizzy','fall','nap'].includes(o.st)&&Math.abs(o.x-f.x)<112&&Math.abs(o.z-f.z)<42)harm(G,o,10,Math.sign(o.x-f.x||1)*5,1)}return true}},
mantis:{hp:56,speed:2.3,dmg:15,windup:30,lunge:9.4,rest:64,size:1.4,h:84,bug:1,tiger:1,
step(G,f){f.guard=f.st==='come'&&(G.t+Math.floor(f.off*40))%190<110&&Math.abs(G.cat.x-f.x)<240;return false},
block(G,f){if(!f.guard||G.cat.st==='shadow')return false;f.guard=false;f.shake=8;f.face=Math.sign(G.cat.x-f.x)||1;f.st='lunge';f.f=0;f.hitOnce=0;f.vy=3.6;say(G,'parry',{x:f.x,z:f.z,y:80});return true}},
queen:{hp:52,speed:2.2,dmg:10,windup:50,lunge:0,rest:60,size:1.5,h:70,bug:1,tiger:1,step(G,f,walk){const c=G.cat;if(!['come','wind'].includes(f.st))return false;f.face=Math.sign(c.x-f.x)||1;f.calls=(f.calls||0)+1;
  if(f.st==='come'){const side=f.x<c.x?-1:1;let x=c.x+side*330;if(x<G.cam+50||x>G.cam+VIEW-50)x=mid(x,G.cam+50,G.cam+VIEW-50);walk(x,DEPTH*.5+Math.sin(G.t*.01+f.off)*DEPTH*.3,this.speed);if(f.calls>280&&G.foes.filter(o=>o.k==='ant'&&!out(o)).length<3&&f.x>G.cam&&f.x<G.cam+VIEW){f.st='wind';f.f=0;f.vx=0;say(G,'warn',{x:f.x,z:f.z,y:70})}}
  else{f.vx=0;if(f.f>=this.windup){f.calls=0;f.st='come';f.f=0;say(G,'summon',{x:f.x,z:f.z,y:80});for(const s of[-1,1])spawn(G,'ant',s,0,0)}}return true}}});
// Where they turn up: in medium in two fights of a level and in hard in three, always another one, and never in a fight with a boss. The level itself stays as it is
const TIGERS={medium:['beetle','stink'],hard:['beetle','queen','stink','mantis']};
function reinforce(L,id,mode){const T=TIGERS[mode];if(!T)return L;const n=Object.keys(STAGES).indexOf(id);return{...L,waves:L.waves.map((w,i)=>{if(w.boss||(mode==='hard'?i%2<1:i%3<2))return w;const k=T[((mode==='hard'?i>>1:(i+1)/3)+n)%T.length],m=(w.more||[]).map(g=>[...g]);if(!m.length)return{...w,foes:[...w.foes,[k,1]]};m[m.length-1].push([k,-1]);return{...w,more:m}})}}
const out=f=>f.st==='caught'||f.st==='flee';
const under=f=>!!FOES[f.k].dig&&(f.st==='come'||f.st==='wind');
// dur = length, on/off = when it can hit, reach = how far in front, z = how far to the side
const MOVES={
swipe1:{dur:15,on:4,off:8,reach:92,z:32,dmg:6,push:1.5},
swipe2:{dur:15,on:4,off:8,reach:96,z:32,dmg:6,push:1.5},
swipe3:{dur:24,on:6,off:11,reach:104,z:34,dmg:10,push:7,down:1},
air:{dur:22,on:3,off:14,reach:90,z:32,dmg:8,push:5,down:1},
pounce:{dur:30,on:5,off:24,reach:72,z:32,dmg:14,push:8,down:1},
// Combos: spin is swipe, swipe, pounce. slide and leap start from a run
spin:{dur:28,on:4,off:20,reach:108,z:46,dmg:16,push:7,down:1,both:1},
slide:{dur:30,safe:22,on:3,off:22,reach:84,z:32,dmg:13,push:9,down:1},
leap:{dur:200,on:999,off:0,reach:135,z:62,dmg:18,push:7,down:1,both:1},
net:{dur:28,on:10,off:17,reach:116,z:40},
// These take energy, see POWER. safe = how long nothing can hurt Dot
dodge:{dur:22,on:999,off:0,safe:20},
hairball:{dur:34,on:999,off:0,safe:18},
shadow:{dur:38,on:999,off:0,safe:30}};
// Energy comes back by itself, and faster when Dot hits somebody. One button: with half of it he dodges, and with all of it he does the special that the player chose before the level.
// So the choice is to get out of trouble now, or to save up. Hairball is for a crowd, Shadow Step for one big one. Royal teaches them, see rules in the town.
// style: what Dot trains in Royal's gym, either fast (energy comes quicker) or strong (specials hit harder). Never both at once
const POWER={full:100,dodge:50,start:50,rest:.07,light:4,heavy:8,fast:1.5,ball:[16,26],shadow:[42,66]},SPECIALS=['hairball','shadow'];
const charge=(G,n)=>{if(!G.special||G.energy>=POWER.full)return;G.energy=Math.min(POWER.full,G.energy+n*(G.style==='fast'?POWER.fast:1));if(G.energy>=POWER.full)say(G,'full')};
// more = groups that rush in when only one rodent is left. hen = Bessie walks through. think = Dot stops to think first.
// helpers = how many times a boss gets help. boss = Bessie has to be won over with seeds, and ants and mice keep turning up until then
const WAVES=[
{x:480,foes:[['mouse',1]],lazy:1},
{x:1150,foes:[['ant',1],['mouse',-1],['ant',1]],more:[[['ant',-1],['mouse',1]]]},
{x:1850,foes:[['mouse',1],['rat',1]],more:[[['ant',-1],['ant',1]],[['spider',-1]]]},
{x:2600,foes:[['spider',1],['ant',-1],['mouse',1]],more:[[['rat',1],['ant',-1]]],hen:1,think:0},
{x:3350,foes:[['rat',1],['spider',-1],['ant',1]],more:[[['ant',1],['mouse',-1],['spider',1]],[['centi',-1],['ant',1]]]},
{x:4100,foes:[['ant',1],['centi',-1],['mouse',1]],more:[[['rat',1],['ant',-1],['spider',1]],[['mouse',1],['spider',-1],['centi',1]]],hen:1},
{x:4900,foes:[['mouse',1],['ant',-1]],boss:1,think:1}];
const THINK_TIME=400,LOVE=3;
// Hooks, so that a level can have rules of its own in its own file: make(G) at the start, step(G,I) every step, strike(G,c,m) when Dot hits, resize(G,k) when the floor gets k times as deep, and hint(G) for the test player (see test/bot.mjs).
// A kind in FOES can have step(G,f,walk), which gives true if it did the thinking itself, and block(G,f,dmg,push,down), which gives true if nothing got through. no = what pops up when Dot tries to net one that is not a bug and not a rodent
// gentle = in the first level a big one that gets up waits a moment before it fights back.
// bold = in the later levels one more attacks at the same time, and they rest for less long (2 in the last one).
// Every level: its fights, how long it is, how many pages each of Dot's thoughts has, and bowls of milk. The others are in levels.js and rules-*.js
const STAGES={coop:{gentle:1,waves:WAVES,length:LEVEL,pages:[3,3],bowls:[[2230,80],[3730,50],[4440,40],[4500,90]],
crates:[[820,20,''],[1520,104,'mouse'],[2240,24,''],[2980,106,''],[3000,18,'rat'],[3760,104,'']]}};
// MISS = how long Dot needs to get up after a pounce that hit nothing
const DIZZY=480,HP=100,MISS=16;
const mid=(v,a,b)=>Math.max(a,Math.min(b,v));
// losses = how many times in a row Dot has lost this fight. gear = see KIT.
// What Dot still has after a loss, and which fight he goes back to. Easy: he keeps every rodent. Medium: half of them get away, rounded up, the newest first. Hard: all of them do, and the whole level starts again
// from = where each of them was: in a crate or asleep at that place, or in fight number w. Whoever he keeps is not there again, or counts only once
const KEEPS={medium:.5,hard:0},afterLoss=G=>{const n=Math.floor(G.caught.length*(KEEPS[G.mode]??1)),all=G.mode==='hard';return{wave:all?0:G.mark.wave,caught:G.caught.slice(0,n),from:G.from.slice(0,n)}};
// from = {wave,caught,from,tools,got,losses,at,gear,special,style,tiger,mode}: start again at that fight, with any tools and scrap already found. losses = how often he lost fight number at. mark = the fight to go back to, and how many were caught when it began. twice = who is in the net already and comes again
function newFight(rand=Math.random,from,id='coop'){const M=modeIn(from?.mode,id),L=reinforce(STAGES[id],id,from?.mode),w=from?.wave||0,room=roomOf(L,L.waves[w].x),x0=w&&roomOf(L,L.waves[w-1].x)===room?L.waves[w-1].x:roomEnds(L,room)[0]+150,tools=[...from?.tools||[]],got=[...from?.got||[]],gear={net:0,collar:0,boots:0,lunch:0,wraps:0,...from?.gear},max=HP+KIT.collar.hp*gear.collar,again=from?.losses>=M.help?from.losses+2-M.help:0,help=Math.min(.5,.15*again),at=from?.at??w,soft=at===w?help:0;const where=from?.from||[],new1=q=>!where.includes(q);const G={help,helpAt:at,from:[...where],twice:(from?.caught||[]).filter((k,i)=>where[i]==='w'+w),L,M,mode:from?.mode||'',kinds:{},tiger:from?.tiger||'',lives:from?.tiger==='lives'?1:0,met:[],tools,boss:null,got,gear,special:SPECIALS.includes(from?.special)?from.special:'',style:from?.style||'',energy:POWER.start,hairballs:[],soft,snack:gear.lunch,found:0,hiding:[...L.crates||[],...L.bins||[]].filter(b=>b[0]>x0&&FOES[b.at(-1)]&&new1(b[0])).length,crates:(L.crates||[]).filter(b=>b[0]>x0&&!tools.includes(b[2])&&!got.includes(b[0])&&new1(b[0])).map(([x,z,item])=>({x,z,item})),steam:(L.steam||[]).map(([x,z,o])=>({x,z,o,hit:[]})),rand,think:null,thought:[],more:0,sacks:[],love:0,mark:{wave:w,had:from?.caught?.length||0},t:0,room,door:null,been:[],naps:(L.naps||[]).filter(b=>new1(b[0])).map(([x,z,k])=>({x,z,k})),cam:camIn(L,room,x0-VIEW*.42),wave:w,locked:false,over:'',ended:0,stop:0,caught:[...from?.caught||[]],foes:[],hen:null,henIn:0,bowls:L.bowls.filter(b=>b[0]>x0).map(([x,z])=>({x,z})),next:1,ev:[],
  cat:{x:x0,z:70,y:0,vx:0,vy:0,vz:0,face:1,hp:max,max,st:'idle',f:0,safe:0,combo:0,comboT:0,rest:0,hit:[],queue:[],run:0,tap:0,tapT:0,was:0}};L.make?.(G);
  // After two losses in the same fight everything hurts a little less, and there is a bowl of milk next to Dot
  if(soft)G.bowls.push({x:x0+70,z:DEPTH*.7});return G}
// What Dot wears from the Gear Shop in the town: how often each thing was bought, 0 to 2. Every level can be won without any of it
const KIT={net:{reach:22,z:9},collar:{hp:15},boots:{jump:.6,pounce:.9},lunch:{heal:[0,35,60],low:30},wraps:{dmg:.12}};
// hat: 1 = a thimble helmet, 2 = goes to Royal's gym, so it is bigger and can take more
function spawn(G,k,side,lazy,i,hat){const F=traits(G,k),fit=hat===2;if(fit)hat=0;const hp=fit?Math.round(F.hp*1.4):F.hp;G.foes.push({id:G.next++,k,x:side>0?G.cam+VIEW+50+i*46:G.cam-50-i*46,z:20+G.rand()*(DEPTH-40),y:0,vx:0,vy:0,face:-side,fit,hp,top:hp,st:'come',f:0,cool:50+G.rand()*70,lazy,hat,off:G.rand()*7,shake:0});if(F.tiger&&!G.met.includes(k)){G.met.push(k);say(G,'meet',{s:k})}}
const say=(G,k,o={})=>G.ev.push({k,...o});
// Scrap for the town. G.got lists the crates it came out of and the combos that earned some, so that each pays once in a level, even after a loss
// STASH = the energy Dot gets from the thrill of finding something Grandma has hidden
const SCRAP=3,STASH=40,TRICKS=['spin','slide','leap'];
function loot(G,at){if(G.got.includes(at.x))return;G.got.push(at.x);say(G,'scrap',{x:at.x,z:at.z,y:70,n:SCRAP})}
const scrapOf=G=>G.got.reduce((n,w)=>n+(TRICKS.includes(w)?1:SCRAP),0);
// Some rodents hide in crates, fast asleep. One that tumbles out is dizzy, and if nobody nets it, it runs off when it wakes up
function tumble(G,k,x,z){const hp=FOES[k].hp;G.foes.push({id:G.next++,k,x,z,y:0,vx:0,vy:4,face:-G.cat.face,hp,top:hp,st:'dizzy',f:0,cool:60,off:x%7,shake:8,hid:1,home:x});say(G,'found',{x,z,y:60,s:k})}
// Whoever is beaten and falling cannot be hit again, and nor can a big one that is down or just getting up, except by a leap
const guarded=(f,c)=>f.st==='fall'&&f.hp<=0||f.up>0||f.top>=40&&f.st==='fall'&&c.st!=='leap';
function strike(G,c,m){
  if(G.love<LOVE)for(const s of G.sacks){const dx=(s.x-c.x)*c.face;if(s.st==='full'&&s.y<=0&&dx>=(m.both?-m.reach:-30)&&dx<=m.reach&&Math.abs(s.z-c.z)<=m.z+6&&c.y<80){s.st='spilt';c.hit.push('sack');say(G,'spill',{x:s.x,z:s.z,y:20})}}
  for(const b of G.crates){const dx=(b.x-c.x)*c.face;if(!b.gone&&dx>=(m.both?-m.reach:-30)&&dx<=m.reach&&Math.abs(b.z-c.z)<=m.z+6&&c.y<80){b.gone=1;c.hit.push('crate');say(G,'crate',{x:b.x,z:b.z,y:30});if(b.item==='milk')G.bowls.push({x:b.x,z:b.z});else if(!b.item)loot(G,b);else if(G.L.stash?.includes(b.item)){loot(G,b);charge(G,STASH);G.treats.push({k:b.item,x:b.x,z:b.z,f:0});say(G,'treat',{x:b.x,z:b.z,y:60,s:b.item})}else if(FOES[b.item])tumble(G,b.item,b.x,b.z);else{G.tools.push(b.item);say(G,'tool',{x:b.x,z:b.z,y:60,item:b.item})}}}
  if(G.boss)G.L.boss.strike(G,c,m);G.L.strike?.(G,c,m);
  for(const f of G.foes){if(out(f)||under(f)||c.hit.includes(f.id)||guarded(f,c))continue;const dx=(f.x-c.x)*c.face;const far=m.reach+(FOES[f.k].wide||0);if(dx<(m.both?-far:-18)||dx>far||Math.abs(f.z-c.z)>m.z||f.y>95||Math.abs(f.y-c.y)>90)continue;c.hit.push(f.id);if(c===G.cat&&f.st!=='dizzy')charge(G,m.down?POWER.heavy:POWER.light);
    if(f.st==='dizzy'){f.vx=c.face*2.5;f.shake=8;say(G,'bump',{x:f.x,z:f.z,y:30});continue}
    harm(G,f,m.dmg*(/swipe|air/.test(c.st)?1+KIT.wraps.dmg*G.gear.wraps:1),(m.both&&dx<0?-1:1)*c.face*m.push,m.down);
    // A combo is called by its name, once each time, and the first one of its kind in a level finds some scrap
    if(TRICKS.includes(c.st)&&!c.hit.includes('name')){c.hit.push('name');const n=G.got.includes(c.st)?0:1;if(n)G.got.push(c.st);say(G,'trick',{x:c.x,z:c.z,y:c.y+60,s:c.st,n})}}}
function harm(G,f,dmg,push,down){if(FOES[f.k].block?.(G,f,dmg,push,down))return;
  // Light swipes bounce off a thimble helmet. A heavy hit knocks it off
  if(f.hat){if(!down){f.shake=8;f.vx=push*.3;say(G,'tink',{x:f.x,z:f.z,y:60});return}f.hat=0;say(G,'hatoff',{x:f.x,z:f.z,y:60})}
  f.hp=Math.max(0,f.hp-dmg);f.vx=push;f.f=0;f.shake=8;G.stop=down?6:3;say(G,'hit',{x:f.x,z:f.z,y:34,big:!!down});if(f.hp<=0||down){f.st='fall';f.vy=down?5.5:4}else f.st='hurt'}
function wound(G,dmg,from){const c=G.cat;if(c.st==='dodge'&&c.f<=MOVES.dodge.safe&&G.tiger==='bell'&&!c.hit.includes('bell')){c.hit.push('bell');G.energy=Math.min(POWER.full,G.energy+POWER.dodge);say(G,'perfect',{x:c.x,z:c.z,y:110})}if(c.safe>0||c.st==='down'||c.f<=MOVES[c.st]?.safe||G.over)return false;c.hp=Math.max(0,c.hp-Math.ceil(dmg*G.M.hurt*(1-G.soft)));
  // Nine lives: once in every fight Dot gets up again
  if(c.hp<=0&&G.lives){G.lives=0;c.hp=40;c.f=0;c.queue=[];start(c,'hurt');c.vy=4;c.safe=120;G.energy=G.special?POWER.full:G.energy;G.stop=10;say(G,'again',{x:c.x,z:c.z,y:110});return true}c.f=0;c.combo=0;c.queue=[];c.vx=Math.sign(c.x-from||-c.face)*4;c.safe=70;c.st=c.hp<=0?'down':'hurt';if(c.y>0||c.hp<=0)c.vy=4;G.stop=5;say(G,'ouch',{x:c.x,z:c.z,y:60});if(c.hp<=0){G.over='lost';say(G,'lost')}return true}
// Remembers the next two presses for a moment, so quick tapping still makes a combo
// I.presses gives them in the order they were made
const remember=(c,I)=>{for(const b of I.presses||['swipe','pounce','jump','net','power'].filter(b=>I[b]))if(c.queue.length<2)c.queue.push({b,t:34});else if(b!=='swipe')c.queue[1]={b,t:34}};
const pushX=I=>(I.right?1:0)-(I.left?1:0);
// Forward, forward: the second push starts a run, which lasts while it is held
function steer(c,mx){if(c.tapT>0)c.tapT--;if(mx&&mx!==c.was){if(c.tap===mx&&c.tapT>0)c.run=mx;c.tap=mx;c.tapT=c.thumb?40:24}c.was=mx;if(mx!==c.run)c.run=0}
const start=(c,st)=>{c.st=st;c.f=0;c.hit=[]};
const gluey=(G,o)=>!(o.y>0)&&!!G.L.glue?.some(([x,z,r])=>((o.x-x)/r)**2+((o.z-z)/(r*.34))**2<1);
// Who Shadow Step goes for: the strongest one on the screen, and the nearest of those
const prey=G=>G.foes.filter(f=>!out(f)&&!under(f)&&!['dizzy','nap','fall'].includes(f.st)&&f.x>G.cam+10&&f.x<G.cam+VIEW-10).sort((a,b)=>b.hp-a.hp||Math.abs(a.x-G.cat.x)-Math.abs(b.x-G.cat.x))[0];
function usePower(G,I){const c=G.cat;if(!G.special||G.held||c.st==='down')return;
  if(G.energy>=POWER.full){G.energy=0;start(c,G.special);c.vx=0;c.combo=0;c.queue=[];say(G,G.special,{x:c.x,z:c.z,y:c.y+60});return}
  if(G.energy<POWER.dodge){say(G,'tired',{x:c.x,z:c.z,y:c.y+50});return}
  // A dodge goes where the stick points, or straight back
  G.energy-=POWER.dodge;const mx=pushX(I),mz=(I.down?1:0)-(I.up?1:0);start(c,'dodge');c.combo=0;c.queue=[];c.vx=(mx||(mz?0:-c.face))*10.5;c.vz=mz*6;say(G,'dodge',{x:c.x,z:c.z,y:20})}
function powerStep(G){const c=G.cat;
  // Secret gear, one piece at a time: not for sale in an easy game. The third swipe sends out a wave, or a dodge hits whoever is in the way. The bell and the nine lives are in wound
  if(G.tiger==='claws'&&c.st==='swipe3'&&c.f===8)G.hairballs.push({x:c.x+c.face*70,z:c.z,y:0,face:c.face,st:'wave',hit:[...c.hit],f:0});
  if(G.tiger==='mask'&&c.st==='dodge'&&c.f>1&&c.f<18)strike(G,c,{reach:50,z:34,dmg:12,push:5,down:1,both:1});
  if(c.st==='hairball'&&c.f===12){G.hairballs.push({x:c.x+c.face*40,z:c.z,y:0,face:c.face,st:'ball',hit:[],f:0});say(G,'coughed',{x:c.x+c.face*40,z:c.z,y:40})}
  // Gone for a moment, and then behind somebody
  if(c.st==='shadow'&&c.f===12){const f=prey(G),b=G.boss,to=f||(b&&Number.isFinite(b.x)&&Math.abs(b.x-c.x)<VIEW?b:null);c.y=0;c.vy=0;if(to){const side=Math.sign(to.x-c.x)||c.face,room=x=>mid(x,Math.max(G.cam,roomEnds(G.L,G.room)[0])+44,Math.min(G.cam+VIEW,roomEnds(G.L,G.room)[1])-44);let x=room(to.x+side*62);if(Math.abs(x-to.x)<30)x=room(to.x-side*62);c.x=x;c.z=mid(to.z||0,0,DEPTH);c.face=Math.sign(to.x-c.x)||1}c.hit=[];c.prey=f?.id||0;say(G,'stepped',{x:c.x,z:c.z,y:40})}
  // The one he went for gets all of it, and whoever stands there too is only knocked over
  if(c.st==='shadow'&&c.f===17){const f=G.foes.find(f=>f.id===c.prey),n=POWER.shadow[G.style==='strong'?1:0];if(f&&!out(f)&&f.st!=='fall'&&f.st!=='dizzy'&&Math.abs(f.x-c.x)<130){c.hit.push(f.id);f.up=0;harm(G,f,n,c.face*6,1)}strike(G,c,{reach:96,z:36,dmg:12,push:6,down:1})}
  // A hairball rolls through everybody in its way, until it is off the screen
  for(const b of G.hairballs){b.f++;b.x+=b.face*9.5;if(b.st==='wave'){strike(G,b,{reach:30,z:34,dmg:8,push:6,down:1});if(b.f>24)b.gone=1;continue}const big=G.style==='strong';strike(G,b,{reach:30,z:big?40:30,dmg:POWER.ball[big?1:0],push:8,down:1});if(b.x<G.cam-60||b.x>G.cam+VIEW+60)b.gone=1}
  G.hairballs=G.hairballs.filter(b=>!b.gone)}
function catStep(G,I){const c=G.cat;c.f++;charge(G,POWER.rest);if(c.safe>0)c.safe--;if(c.rest>0)c.rest--;if(c.comboT>0&&--c.comboT===0)c.combo=0;
  remember(c,I);if(c.queue.some(q=>q.b==='power')){c.queue=c.queue.filter(q=>q.b!=='power');usePower(G,I)}powerStep(G);c.queue=c.queue.filter(q=>--q.t>0);
  const inAir=()=>{const i=c.queue.findIndex(q=>q.b==='swipe'||q.b==='pounce');return i>=0&&!!c.queue.splice(0,i+1)},take=b=>c.queue[0]?.b===b&&!!c.queue.shift(),mx=pushX(I),mz=(I.down?1:0)-(I.up?1:0),m=MOVES[c.st];
  steer(c,mx);
  if(c.st==='down'){c.vx*=.92}
  else if(c.st==='hurt'){c.vx*=.88;if(c.f>18&&c.y<=0)start(c,'idle')}
  else if(m){if(c.f>=m.on&&c.f<=m.off&&c.st!=='net')strike(G,c,m);
    if(c.st==='net'&&c.f>=m.on&&c.f<=m.off)for(const f of G.foes){const dx=(f.x-c.x)*c.face;if(c.hit.includes(f.id)||out(f)||under(f)||dx<-22||dx>m.reach+KIT.net.reach*G.gear.net||Math.abs(f.z-c.z)>m.z+KIT.net.z*G.gear.net)continue;c.hit.push(f.id);if(f.st==='dizzy'||f.st==='nap'){f.st='caught';f.f=0;G.stop=4;{const k=FOES[f.k].as||f.k,i=f.home?-1:G.twice.indexOf(k);if(i<0){G.caught.push(f.k);G.from.push(f.home||'w'+G.wave)}else G.twice.splice(i,1)}if(f.hid)G.found++;say(G,'caught',{x:f.x,z:f.z,y:40,s:f.k})}else{f.shake=8;say(G,FOES[f.k].bug?'nobug':'early',{x:f.x,z:f.z,y:50,s:f.k})}}
    if(c.st==='pounce'){c.vx=c.f<22?c.face*(8.4+KIT.boots.pounce*G.gear.boots):c.vx*.8}else if(c.st==='slide')c.vx*=.965;else if(c.st==='leap')c.vx=c.face*(mx===c.face?8.6:5.2);else if(c.st==='dodge'){c.vx*=.95;c.vz*=.95}else if(c.st!=='air')c.vx*=.8;
    if(c.f>=m.dur+(c.st==='pounce'&&!c.hit.length?MISS:0)){if(c.st==='pounce')c.rest=24;start(c,c.y>0?'jump':'idle')}}
  else{if(mx)c.face=mx;const air=c.y>0;c.vx=mx*(c.run?6:air?3.7:3.5);c.vz=mz*(air?1.4:2.4);
    if(!air){c.st=mx||mz?'walk':'idle';
      if(take('jump')){start(c,'jump');c.vy=9.6+KIT.boots.jump*G.gear.boots;say(G,'jump')}
      else if(c.run&&take('swipe')){start(c,'slide');c.vx=c.face*10;c.combo=0;say(G,'leap')}
      else if(c.combo===2&&c.comboT>0&&take('pounce')){start(c,'spin');c.combo=0;say(G,'spin')}
      else if(c.run&&take('pounce')){start(c,'leap');c.vy=11.4;c.combo=0;say(G,'leap')}
      else if(take('swipe')){c.combo=c.combo%3+1;c.comboT=34;start(c,'swipe'+c.combo);c.vx=c.face*3.4;say(G,'swing')}
      else if(c.rest<=0&&take('pounce')){start(c,'pounce');c.vy=6.4;c.combo=0;say(G,'leap')}
      else if(take('net')){start(c,'net');c.combo=0;say(G,'swing')}}
    else if(inAir()){start(c,'air');say(G,'swing')}}
  if(MOVES[c.st]&&c.st!=='air'&&c.st!=='dodge'||c.st==='hurt'||c.st==='down')c.vz=0;
  const slow=gluey(G,c);if(slow){if(!c.glued)say(G,'glue',{x:c.x,z:c.z,y:50});c.run=0}c.glued=slow;
  c.x+=c.vx*(slow?.45:1);c.z=mid(c.z+(c.vz||0)*(slow?.45:1),0,DEPTH);if(c.y>0||c.vy>0){c.y+=c.vy;c.vy-=.56;if(c.y<=0){c.y=0;c.vy=0;if(c.st==='leap'){c.hit=[];strike(G,c,MOVES.leap);start(c,'idle');c.vx=0;c.rest=24;say(G,'slam',{x:c.x,z:c.z,y:0})}else{if(c.st==='jump'||c.st==='air')start(c,'idle');say(G,'land')}}}
  {const[a,b]=roomEnds(G.L,G.room);c.x=mid(c.x,Math.max(G.cam,a)+44,Math.min(G.cam+VIEW,b)-44)}
  // The lunch box opens by itself when Dot is nearly out of health
  if(G.snack&&c.hp>0&&c.hp<=KIT.lunch.low){const n=Math.min(KIT.lunch.heal[G.snack],c.max-c.hp);G.snack=0;c.hp+=n;say(G,'snack',{n,x:c.x,z:c.z,y:110})}
  for(const b of G.bowls)if(!b.gone&&c.hp<c.max&&c.st!=='down'&&Math.abs(b.x-c.x)<34&&Math.abs(b.z-c.z)<24*DEPTH/130&&c.y<20){const n=Math.min(G.M.milk,c.max-c.hp);b.gone=1;c.hp+=n;say(G,'milk',{n,x:c.x,z:c.z,y:110})}}
// Rodents go dizzy, and bugs run for it
function beaten(G,f){const bug=FOES[f.k].bug;f.st=bug?'flee':'dizzy';f.f=0;say(G,bug?'flee':'dizzy',{x:f.x,z:f.z,y:FOES[f.k].h,s:f.k})}
// Whoever is knocked flying bowls over the others
const bowl=(G,f)=>{if(f.y>0&&Math.abs(f.vx)>3)for(const o of G.foes)if(o!==f&&!(f.bowl||=[]).includes(o.id)&&!out(o)&&!under(o)&&!['fall','dizzy','nap'].includes(o.st)&&Math.abs(o.x-f.x)<46&&Math.abs(o.z-f.z)<26){f.bowl.push(o.id);harm(G,o,6,f.vx*.8,1)}};
function foeStep(G,f){const F=traits(G,f.k),c=G.cat;f.f++;if(f.up>0)f.up--;if(f.shake>0)f.shake--;if(f.cool>0)f.cool--;const dx=c.x-f.x,dz=c.z-f.z,busy=G.foes.filter(o=>o!==f&&(o.st==='wind'||o.st==='lunge')).length;
  const walk=(tx,tz,s)=>{const ax=tx-f.x,az=tz-f.z,d=Math.hypot(ax,az);if(d<4){f.vx=0;return}f.vx=ax/d*s;f.z+=az/d*s*.7};
  if(F.step?.(G,f,walk)){}
  else if(f.st==='come'){f.face=Math.sign(dx)||1;let side=f.x<c.x?-1:1;const ready=f.cool<=0&&f.x>G.cam+30&&f.x<G.cam+VIEW-30&&busy<(G.wave>2?3:2)+(F.bug?2:0)+(G.L.bold||0)+G.M.more&&!f.lazy&&!G.over;
    // The practice mouse comes close, then waits to be bopped
    if(f.lazy){if(Math.abs(dx)>130)f.vx=f.face*F.speed;else f.vx*=.8;f.x+=f.vx;return}
    // Those who are not attacking keep their distance and shuffle about
    const gap=ready?F.dig?0:F.gap||92+(F.wide||0):(F.gap||165+(F.wide||0))+Math.sin(f.off*3)*35;
    // With no room on that side of Polkadot, come round to the other
    const to=c.x+side*gap;if(to<G.cam+34||to>G.cam+VIEW-34)side=-side;walk(c.x+side*gap,mid(ready?c.z:c.z+Math.sin(G.t*.013+f.off)*60,6,DEPTH-6),F.speed*(ready?1:.75));
    if(ready&&Math.abs(Math.abs(dx)-gap)<(F.roll?70:26)&&Math.abs(dz)<12){f.st='wind';f.f=0;f.vx=0;say(G,'warn',{x:f.x,z:f.z,y:F.h})}}
  else if(f.st==='wind'){f.vx=F.dig?0:-f.face*.4;if(f.f>=F.windup){f.f=0;f.hitOnce=0;f.vy=F.roll?0:3.6;f.st='lunge';if(F.dig){f.st='rest';f.vy=6;say(G,'popup',{x:f.x,z:f.z,y:0});if(Math.abs(dx)<46&&Math.abs(dz)<24&&c.y<50)wound(G,F.dmg,f.x)}else if(F.roll)say(G,'roll')}}
  else if(f.st==='lunge'){f.vx=f.face*F.lunge;if(!f.hitOnce&&Math.abs(dx)<44&&Math.abs(dz)<22&&c.y<30&&wound(G,F.dmg,f.x))f.hitOnce=1;if(f.f>(F.roll||18)||F.roll&&(f.x<G.cam+36||f.x>G.cam+VIEW-36)){f.st='rest';f.f=0}}
  else if(f.st==='rest'){f.vx*=.85;if(f.f>F.rest){f.st='come';f.cool=((G.wave>2?30:60)+G.rand()*(G.wave>2?50:80))/(1+(G.L.bold||0)*.5)*G.M.rest}}
  else if(f.st==='hurt'){f.vx*=.85;if(f.f>20){f.st='come';f.cool=Math.max(f.cool,24)}}
  else if(f.st==='fall'){f.vx*=.96;bowl(G,f);if(f.y<=0&&f.f>4){f.vx*=.7;if(f.hp<=0){if(f.f>14)beaten(G,f)}else if(f.f>46){const tough=f.top>=40;f.st='come';f.cool=tough&&(!G.L.gentle||G.mode==='hard')?0:40;f.up=tough?26:0}}}
  else if(f.st==='dizzy'){f.vx*=.85;if(f.f>DIZZY&&!(G.boss&&G.love>=LOVE)){f.hp=Math.round(F.hp*.4);f.f=0;f.st=f.hid?'flee':'come';f.cool=60;say(G,f.hid?'ranoff':'woke',{x:f.x,z:f.z,y:F.h})}}
  else if(f.st==='flee'){f.face=f.x<c.x?-1:1;f.vx=f.face*7;if(f.f>45)f.gone=1}
  else if(f.st==='caught'){f.vx=0;if(f.f>24)f.gone=1}
  f.x+=f.vx*(!out(f)&&gluey(G,f)?.5:1);if(f.y>0||f.vy>0){f.y+=f.vy;f.vy-=.45;if(f.y<=0){f.y=0;f.vy=0}}
  f.z=mid(f.z,2,DEPTH-2);if(f.hid){if(f.x<G.cam-60)f.gone=1}else if(f.st!=='come'&&f.st!=='flee')f.x=mid(f.x,G.cam+30,G.cam+VIEW-30)}
// Bessie walks straight through, and flattens anybody in her lane. She cannot be hurt
function henStep(G){const h=G.hen;if(!h){if(--G.henIn<=0){G.hen={x:0,z:mid(G.cat.z,24,DEPTH-20),f:0,hit:[],dir:G.L.waves[G.wave]?.boss&&G.rand()<.5?1:-1,go:0};say(G,'cluck')}return}
  const dir=h.dir||-1,speed=5.2+G.love*.7;if(h.go===undefined)h.go=Math.max(0,h.f-100)*speed;
  h.f++;
  // A pile of seeds in her way is worth stopping for. Three meals and she is a friend
  if(h.eat){if(--h.eat>0)return;h.pile.st='gone';h.pile.f=0;G.love++;say(G,'love',{x:h.x,z:h.z,y:150,n:G.love});if(G.love>=LOVE){h.happy=1;return}}
  if(h.happy)return;
  if(h.f>=100)h.go+=speed;h.x=dir<0?G.cam+VIEW+190-h.go:G.cam-190+h.go;if(h.f<100)return;
  for(const s of G.sacks)if(s.st==='spilt'&&Math.abs(s.z-h.z)<34&&Math.abs(s.x-(h.x+dir*70))<speed+1){h.eat=110;h.pile=s;say(G,'peck');return}
  if(h.f%22===0)say(G,'stomp');
  if(Math.abs(G.cat.x-h.x)<80&&Math.abs(G.cat.z-h.z)<27&&G.cat.y<70)wound(G,18,h.x);
  for(const f of G.foes)if(!h.hit.includes(f.id)&&!['caught','dizzy','flee'].includes(f.st)&&Math.abs(f.x-h.x)<80&&Math.abs(f.z-h.z)<27){h.hit.push(f.id);harm(G,f,16,-7,1)}
  if(h.go>VIEW+450){G.hen=null;G.henIn=G.L.waves[G.wave]?.boss?170:420}}
// Sacks of seed drop from the rafters, and a new one follows when one has been eaten
function sackStep(G){const W=G.L.waves[G.wave];for(const s of G.sacks){s.f++;if(s.y>0){s.y=Math.max(0,s.y-9);if(!s.y)say(G,'thud')}if(s.st==='gone'&&s.f>90&&G.love<LOVE){s.st='full';s.f=0;s.y=420;s.x=W.x+[-230,0,230][Math.floor(G.rand()*3)]+G.rand()*60-30;s.z=36+G.rand()*60}}}
// ---------- Holes that lead to another room ----------
const doorsIn=G=>(G.L.doors||[]).filter(d=>roomOf(G.L,d.x)===G.room);
// They open when there is nobody left to fight in this room, and nobody who has been woken up
const awake=f=>!['nap','dizzy','caught','flee'].includes(f.st);
const doorsOpen=G=>!G.locked&&!G.over&&!!G.L.doors&&roomOf(G.L,G.L.waves[G.wave]?.x)!==G.room&&!G.foes.some(awake);
const HOLE=46,DARK=18;
function doorStep(G,I){const c=G.cat;if(!I.up)c.fresh=1;if(!doorsOpen(G)||c.y>0||['down','hurt'].includes(c.st))return;
  for(const d of doorsIn(G)){if(Math.abs(d.x-c.x)>HOLE||(d.floor?Math.abs(d.z*DEPTH/130-c.z)>24:c.z>10||!I.up||!c.fresh))continue;G.door={d,f:0};say(G,'hole');return}}
// The screen goes dark, and Dot is somewhere else
function passStep(G){const{d}=G.door,c=G.cat;if(++G.door.f===DARK){if(!G.been.includes(d.x))G.been.push(d.x);Object.assign(c,{x:d.to,z:d.on?DEPTH/2:4,vx:0,vy:0,y:d.floor?260:0,run:0,combo:0,queue:[],fresh:0});start(c,d.floor?'jump':'idle');G.room=roomOf(G.L,d.to);G.cam=camIn(G.L,G.room,c.x-VIEW*.42);
    // Whoever is asleep in here was asleep the last time, too
    G.foes=G.naps.filter(n=>!n.f?.gone&&n.f?.st!=='caught'&&roomOf(G.L,n.x)===G.room).map(n=>n.f={id:G.next++,k:n.k,x:n.x,z:n.z*DEPTH/130,y:0,vx:0,vy:0,face:-1,hp:FOES[n.k].hp,top:FOES[n.k].hp,st:'nap',f:0,cool:60,off:n.x,shake:0,home:n.x});say(G,'room',{n:G.room,d})}
  if(G.door.f>=DARK*2)G.door=null}
const ponder=(G,n)=>{G.think={n,page:0,f:0};say(G,'think',{n,page:0})};
// Pipes hiss, and then steam bursts out. It hurts everybody
const HISS=190,BURST=235,PUFF=290,steamAt=(G,s)=>{const f=(G.t+s.o)%PUFF;return f<HISS?0:f<BURST?1:2};
function steamStep(G){for(const s of G.steam){const k=steamAt(G,s);if(k<2){s.hit=[];continue}const c=G.cat;if(!s.hit.length&&s.x>G.cam-60&&s.x<G.cam+VIEW+60&&(G.t+s.o)%PUFF===BURST)say(G,'steam');if(Math.abs(c.x-s.x)<38&&Math.abs(c.z-s.z)<24)wound(G,8,s.x);
  for(const f of G.foes)if(!s.hit.includes(f.id)&&!under(f)&&!['caught','dizzy','fall','flee'].includes(f.st)&&Math.abs(f.x-s.x)<38&&Math.abs(f.z-s.z)<24){s.hit.push(f.id);harm(G,f,8,Math.sign(f.x-s.x||1)*5,1)}}}
// Dot stops to think. A press turns the page, and so does waiting
function thinkStep(G,I){const k=G.think;k.f++;if(k.f>60&&(I.presses?I.presses.length:I.swipe||I.pounce||I.jump||I.net)||k.f>THINK_TIME){k.f=0;if(++k.page>=G.L.pages[k.n]){G.think=null;G.cat.queue=[];say(G,'thought')}else say(G,'think',{n:k.n,page:k.page})}}
function stepFight(G,I={}){G.t++;if(G.think){thinkStep(G,I);return}if(G.door){passStep(G);return}if(G.stop>0){G.stop--;if(!G.over){remember(G.cat,I);if(!['down','hurt'].includes(G.cat.st))steer(G.cat,pushX(I))}return}
  catStep(G,G.over?{}:I);for(const f of G.foes)foeStep(G,f);G.foes=G.foes.filter(f=>!f.gone);
  doorStep(G,I);const W=G.L.waves[G.wave];sackStep(G);steamStep(G);G.L.step?.(G,I);if(G.boss)G.L.boss.step(G);
  if(!G.locked){const here=G.L.rooms,to=camIn(G.L,G.room,here?G.cat.x-VIEW*.42:Math.max(G.cam,G.cat.x-VIEW*.42));G.cam+=(to-G.cam)*.12;if(here&&doorsOpen(G)&&G.t%105===0)say(G,'thump');if(W&&roomOf(G.L,W.x)===G.room&&G.cat.x>=W.x-VIEW*.08){G.locked=true;W.foes.forEach(([k,s,hat],i)=>spawn(G,k,s,W.lazy,i,hat));if(W.boss&&G.L.boss)G.boss=G.L.boss.make(G);G.more=0;G.henIn=W.hen?200:W.boss===1?120:1e9;if(W.boss===1)G.sacks=[[250,40],[690,88]].map(([x,z])=>({x:W.x-480+x,z,y:420,st:'full',f:0}));say(G,'wave',{n:G.wave});if(W.think!==undefined&&!G.thought.includes(W.think)){G.thought.push(W.think);ponder(G,W.think)}}}
  else{const to=camIn(G.L,G.room,W.x-VIEW/2);G.cam+=(to-G.cam)*.06;const left=G.foes.filter(f=>!out(f)).length,group=W.boss?G.love<LOVE&&left<1&&G.t%240===0&&G.more<(W.helpers??6)?[[G.more%2?'mouse':'spider',1],['ant',-1]]:null:left<=1&&W.more?.[G.more];
    if(group&&!G.over){G.more++;group.forEach(([k,s,hat],i)=>spawn(G,k,s,0,i,hat));say(G,'rush')}
    if(!G.over&&!G.foes.length&&(!W.boss||G.love>=LOVE&&(!G.boss||G.boss.st==='end'&&!G.think))){G.wave++;G.soft=G.wave===G.helpAt?G.help:0;if(G.soft)G.bowls.push({x:G.cat.x+160,z:DEPTH*.7});G.twice=[];G.mark={wave:G.wave,had:G.caught.length};if(G.tiger==='lives')G.lives=1;G.locked=false;G.henIn=1e9;if(G.wave>=G.L.waves.length){G.over='won';say(G,'won')}else say(G,doorsOpen(G)?'fork':'go',{n:G.room})}}
  // Bessie finishes her walk even when the last rodent is caught
  if(G.hen||G.locked&&(W.hen||W.boss===1))henStep(G);
  if(G.over)G.ended++}
