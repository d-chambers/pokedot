// Rodent Town, the rules. No drawing here, so it also runs in Node.
// By day you build. Houses are homes for rodents, rodents who have food find scrap, and scrap builds more. By night bugs come for the food, and the defenses stop them on their own.
// The floor is 1000 long and 420 wide. x runs from the wall (0) to the wall with the barn door (1000). y runs across.
// The page decides how that lies on the screen: held upright, the door is at the bottom.
"use strict";
const TOWN=(()=>{
// DOOR: from where to where the barn door is open. Everybody comes in and goes out there
const L=1000,D=420,DOOR=[105,315],BEDS=3,beds=S=>BEDS+(knows(S,'share')?1:0);
// A house can get two more floors, each with room for FLOOR more. Who lives up there only looks out of the window, unless there is a job for them
const FLOOR=4,FLOORS=2,roomIn=(S,h)=>beds(S)+FLOOR*(h.floors||0),floorsOf=S=>all(S,'house').reduce((n,h)=>n+(h.floors||0),0),floorCost=S=>18+4*floorsOf(S);
const canFloor=(S,h)=>h?.k==='house'&&S.phase==='day'&&have(S,SHOWN.house)&&(h.floors||0)<FLOORS&&S.scrap>=floorCost(S),outside=S=>S.folk.filter(p=>!p.up);
function addFloor(S,h){if(!canFloor(S,h))return false;pay(S,h,floorCost(S));h.floors=(h.floors||0)+1;S.ver++;fill(S);return true}
const dice=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// Math.hypot is slow, and this is asked thousands of times a second
const hyp=(x,y)=>Math.sqrt(x*x+y*y),far=(a,b)=>hyp(a.x-b.x,a.y-b.y),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// ---------- The bugs. nerve = how much fuss before it runs off. want = what it is after, best first. pay = scrap it drops when it is beaten ----------
const BUG={ant:{nerve:2,v:56,want:['food','book'],pay:.2},silver:{nerve:2,v:72,want:['book','food'],pay:.25},spider:{nerve:6,v:46,climbs:1,want:['pal','food'],pay:.7},centi:{nerve:11,v:36,heavy:1,want:['thing','food'],pay:1},big:{nerve:17,v:33,heavy:1,climbs:1,want:['pal','food'],pay:2},snake:{nerve:34,v:28,heavy:1,climbs:1,want:['food'],pay:5}};
// ---------- What stands on the floor. r = room it takes. flat = bugs walk over it. cost = scrap, up = how much more the next one costs. A level brings the ones without a cost ----------
// reach, rest and hit: how far it sees, the seconds between two shots, and how much nerve one costs
const T={
house:{r:38,cost:10,up:5,max:6,hp:6},garden:{r:30,cost:8,up:4,max:5,flat:1},
statue:{r:26,cost:30,up:30,max:3,reach:150},
sling:{r:27,cost:6,up:3,max:12,hp:5,junk:1,reach:185,rest:1.1,hit:1},
// A catapult is what a slingshot can become. splash: everybody this close to the bug is hit too
cata:{r:27,cost:18,up:10,max:3,hp:8,junk:1,reach:200,rest:1.9,hit:1.3,splash:46},
// Every wall is equally long, and bugs walk around it. fence: cheap, and can become a line of hubcaps
fence:{r:16,cost:3,max:6,junk:1,wall:58,hp:3},caps:{r:16,cost:4,up:1,max:5,junk:1,wall:58,hp:5},spring:{r:44,cost:8,up:5,max:3,junk:1,flat:1,hp:6},hose:{r:22,cost:7,up:4,max:3,junk:1,hp:5},horn:{r:30,cost:9,up:5,max:2,junk:1,hp:5,reach:165},
// By day these four help the town, and three of them also help at night
hive:{r:26,cost:12,up:8,max:2,hp:5,reach:135,rest:2.2,hit:1},cellar:{r:34,cost:16,max:1},bell:{r:26,cost:22,max:1},market:{r:40,cost:20,max:1},
// Only in peace: nothing but nice
fountain:{r:38,cost:20,max:1},bloom:{r:24,cost:5,up:3,max:4,flat:1},
// The rodents who work here go out at night and come back with scrap
scrappers:{r:34,cost:10,up:6,max:4},
heap:{r:34},gear:{r:38},school:{r:50},gym:{r:38,reach:120},shop:{r:42},tower:{r:24,reach:270,rest:1.5,hit:1.5},perch:{r:20,reach:160},kitchen:{r:40,reach:95},pond:{r:52,reach:145},den:{r:36},goose:{r:20},hen:{r:42,fixed:1},nest:{r:44,fixed:1}};
// What Dot can buy for himself in the Gear Shop, and for how much scrap: the first one, and the better one. What it does in a fight is in KIT, in fight.js.
// Every tool from Grandpa's Shop takes one scrap off every price
const GEARS={collar:[12,22],lunch:[10,20],wraps:[14,24],boots:[10,18],net:[12,22]};
// What each finished level brings, and where it lands
const BRINGS={coop:[['hen',62,330],['nest',62,96],['heap',372,212],['house',498,150]],crawl:[['school',236,86],['house',498,318]],shop:[['shop',226,344]],royal:[['gym',130,214]],ted:[['spring',716,210],['caps',800,330]],feeders:[['tower',624,96],['hose',668,356]],sheshed:[['perch',400,48],['horn',760,96]],pantry:[['kitchen',290,232]],basement:[['pond',612,232]],park:[['den',392,352]],pond:[['goose',560,250]],garden:[]};
const LEVELS=Object.keys(BRINGS);
// From which level on something can be built, one or two new things at a time
const SHOWN={sling:'coop',fence:'crawl',garden:'crawl',scrappers:'crawl',house:'shop',spring:'ted',hose:'feeders',horn:'sheshed',fountain:'coop',bloom:'coop'};
// ---------- The books in the library ----------
// Each one is about a big question, and teaches the town one thing. from: the level that brings it. opens: what can be built then. Without that it makes something better: see knows().
// was: from which level on that could be built before there were books to read, for older towns
const BOOKS={cart:{n:3,from:'crawl',opens:'cata',was:'shop'},bush:{n:3,from:'crawl'},ring:{n:4,from:'crawl',opens:'cellar',was:'pantry'},house:{n:4,from:'shop',opens:'caps',was:'ted'},box:{n:5,from:'royal',opens:'hive',was:'royal'},promise:{n:5,from:'ted'},clock:{n:5,from:'feeders',opens:'bell',was:'sheshed'},dream:{n:6,from:'sheshed'},soup:{n:6,from:'pantry'},share:{n:6,from:'basement'},lie:{n:6,from:'park',opens:'statue',was:'pantry'},mouse:{n:6,from:'pond',opens:'market',was:'basement'}};
// n in BOOKS: how many nights one reader needs for it. Later books are longer, and six readers finish any of them in one night
const pagesOf=k=>BOOKS[k].n,NEEDS=Object.fromEntries(Object.entries(BOOKS).filter(([,b])=>b.opens).map(([k,b])=>[b.opens,k]));
const knows=(S,k)=>S.read.includes(k),open=(S,k)=>NEEDS[k]?knows(S,NEEDS[k]):have(S,SHOWN[k]);
// read: what the town has learned, for good. robbed: what the silverfish have, and that waits until it is won back. Every other book is here
const unread=S=>one(S,'school')?Object.keys(BOOKS).filter(k=>have(S,BOOKS[k].from)&&!S.read.includes(k)&&!S.robbed.includes(k)):[];
// line: the order that was chosen, and lineUp puts a book in front. The rest comes after it, and silverfish take the last one
const order=S=>{const a=unread(S),l=S.line.filter(k=>a.includes(k));return[...l,...a.filter(k=>!l.includes(k))]};
function lineUp(S,k){const a=order(S);if(S.phase!=='day'||!a.includes(k)||a[0]===k)return false;S.line=[k,...a.filter(q=>q!==k)];return true}
// How many nights until this book is done, with the readers of today, after the ones that come before it
function wait(S,k){const a=order(S),n=a.slice(0,a.indexOf(k)+1).reduce((n,q)=>n+pagesOf(q)-(S.pages[q]||0),0);return Math.ceil(n/Math.max(1,teamOf(S,one(S,'school')).length))}
// Everybody reads in the same book, and goes on with the next one when it is done
function study(S,n){const done=[];for(let k;n>0&&(k=order(S)[0]);){const m=Math.min(n,pagesOf(k)-(S.pages[k]||0));n-=m;S.pages[k]=(S.pages[k]||0)+m;if(S.pages[k]>=pagesOf(k)){S.read.push(k);delete S.pages[k];S.line=S.line.filter(q=>q!==k);done.push(k)}}return done}
// ---------- The nights: [when, which bugs, how many]. Two gangs at about the same time never use the same spot ----------
const NIGHTS=[
[[.5,'ant',3],[14,'ant',4],[26,'ant',5]],
[[1,'ant',4],[11,'silver',2],[20,'ant',5],[29,'silver',3],[33,'ant',4]],
[[1,'ant',5],[11,'spider',1],[17,'silver',4],[26,'ant',6],[28,'spider',1],[34,'ant',4]],
[[1,'ant',6],[8,'silver',4],[15,'spider',2],[23,'ant',6],[24,'silver',4],[31,'centi',1],[36,'ant',6]],
[[1,'ant',8],[7,'silver',4],[13,'ant',6],[14,'spider',2],[23,'centi',1],[25,'ant',8],[27,'silver',5],[35,'spider',2],[37,'ant',6]],
[[1,'silver',6],[3,'ant',7],[11,'spider',2],[13,'ant',8],[18,'centi',2],[23,'silver',6],[25,'ant',9],[31,'spider',2],[34,'ant',8],[36,'silver',5]],
[[1,'ant',9],[3,'silver',6],[9,'spider',2],[12,'ant',9],[14,'silver',6],[19,'big',1],[23,'ant',9],[26,'centi',2],[29,'silver',6],[31,'spider',3],[35,'ant',9]],
[[1,'silver',7],[3,'ant',10],[7,'spider',3],[11,'ant',10],[13,'centi',2],[18,'silver',8],[19,'big',1],[23,'ant',10],[27,'spider',3],[29,'silver',7],[33,'ant',10],[35,'centi',2]],
[[1,'ant',10],[2,'silver',8],[6,'spider',3],[10,'ant',11],[11,'centi',3],[16,'silver',8],[17,'big',1],[20,'ant',11],[22,'spider',3],[27,'silver',8],[29,'ant',10],[31,'big',1],[34,'ant',10]],
[[1,'spider',3],[2,'ant',11],[6,'silver',8],[10,'ant',10],[11,'big',1],[14,'centi',3],[18,'ant',11],[19,'silver',9],[22,'spider',4],[26,'ant',11],[27,'big',2],[30,'silver',9],[34,'ant',11],[35,'centi',3]],
[[1,'ant',11],[2,'silver',9],[5,'spider',4],[9,'ant',11],[11,'centi',3],[14,'silver',9],[16,'big',2],[19,'ant',11],[21,'spider',4],[24,'ant',11],[27,'big',2],[29,'silver',9],[32,'ant',11],[34,'centi',3],[37,'ant',10]],
[[1,'ant',11],[2,'ant',11],[6,'silver',9],[8,'spider',4],[11,'snake',1],[14,'ant',11],[16,'centi',3],[19,'silver',9],[21,'big',2],[24,'ant',11],[27,'spider',4],[29,'silver',9],[31,'big',2],[33,'ant',11],[36,'centi',3],[37,'ant',11]]];
// ---------- Setting up, from the saved game ----------
// Where the rodents go by day
const JOBS=['heap','scrappers','gear','school','gym','shop','kitchen','den','pond','garden','tower','statue','hive','bell','market','fountain','bloom'];
// The market sells this much food for so much scrap
const SELL=[2,5];
// In peace: wishes a day, and the scrap that one brings
const DAILY=5,THANKS=3;
const have=(S,id)=>S.done.includes(id),all=(S,k)=>S.things.filter(t=>t.k===k),one=(S,k)=>S.things.find(t=>t.k===k),home=(S,p)=>S.things.find(t=>t.id===p.h),living=(S,h)=>S.folk.filter(p=>p.h===h.id);
const add=(S,k,x,y)=>{const t={id:S.ids++,k,x,y,hp:T[k].hp||9,wait:0,on:0,song:0};S.things.push(t);S.ver++;return t};
// Everybody who was caught, but has no house, sleeps in the nest boxes. One of each kind looks out, the newest kind first
const asleep=S=>{const n={};for(const k of S.rodents)n[k]=(n[k]||0)+1;for(const p of S.folk)if(p.h>=0)n[p.k]--;const a=Object.entries(n).filter(e=>e[1]>0),i=a.length>3?(S.turn||0)%a.length:0;return[...a.slice(i),...a.slice(0,i)]};
const named=S=>{const used=new Set([...S.folk.map(p=>p.n),...S.gone.map(g=>g.n)]);for(let i=0;i<9999;i++)if(!used.has(i))return i};
// Easy, medium and hard, like MODES in fight.js. n: how many bugs come, nerve: how tough they are
const MODES={easy:{n:.9,nerve:.95},medium:{n:1.1,nerve:1.12},hard:{n:1.25,nerve:1.3}},modeOf=S=>{const M=MODES[S.mode]||{n:1,nerve:1};
  // The very first night is for learning. Later a good town would have it too easy, so in medium and hard the nights get tougher and tougher
  if(!S.nights)return{n:Math.min(1,M.n),nerve:Math.min(1,M.nerve)};const[from,n,nerve]=LATE[S.mode]||[12,0,0],late=Math.max(0,Math.min(12,S.nights+1)-from);return{n:M.n*(1+late*n),nerve:M.nerve*(1+late*nerve)}};
// After which night that begins, and how much more bugs and nerve come with each one
const LATE={medium:[7,.05,.11],hard:[8,.1,.22]};
function make(save,rand=Math.random){const w=save.town,S={mode:save.level||'',tiger:[...w?.tiger||[]],wears:w?.wears||'',rand,ids:1,ver:0,t:0,phase:'day',done:save.done.filter(k=>BRINGS[k]),party:save.done.includes('finale'),rodents:[...save.rodents],things:[],folk:[],gone:[],nights:w?.nights||0,food:w?.food??6,scrap:w?.scrap??8,read:[],robbed:[],line:[...w?.line||[]].filter(k=>BOOKS[k]),pages:{},best:w?.best||0,safe:w?.safe||0,seen:[...w?.seen||[]],told:[...w?.told||[]],foes:[],balls:[],ev:[],news:[],coins:0,wood:true,granted:w?.granted||0,g:save.g||0,tries:w?.tries||0,gear:{...w?.gear},learned:[...w?.learned||[]],style:w?.style||'',ideas:{...w?.ideas},mused:w?.mused||0,fewer:w?.fewer??-1,twice:w?.twice??-1,paid:{...w?.paid},tools:Math.min(3,save.tools?.length||0),brought:0,shop:0};
  if(w){const ids=[];for(const[k0,x,y,...who]of w.things){// An older town had lamps, and flowers where the gardens are now
      const k=k0==='flowers'?'garden':k0,spare=k0==='lamp'||k0==='flowers'&&all(S,'garden').length>=T.garden.max;if(spare)S.scrap+=k0==='lamp'?4:2;ids.push(T[k]&&!spare?add(S,k,x,y).id:-1);if(k==='house'&&who[0])S.things.at(-1).floors=Math.min(FLOORS,who[0]);if(who.length&&CREW.includes(k)){const t=S.things.at(-1);t.team=[...new Set(who)].map(n=>n-1).filter(n=>!S.things.some(t=>t.team?.includes(n))).slice(0,SEATS(t))}}
    for(const[i,a,b]of w.costs||[]){const t=S.things.find(t=>t.id===ids[i]);if(t){t.paid=a;t.was=b}}
    // Before there was peace, the third number meant something else
    w.folk.forEach(([k,n,g,h])=>S.folk.push({...pal(k,n,ids[h]??-1),glad:S.told.includes('townPeace')&&g?1:0}));S.gone=w.gone.map(([k,n])=>({k,n}));
    // A garden needs more room than the flowers did
    for(const t of all(S,'garden'))if(!fits(S,t,t.x,t.y)){const at=free(S,t,t.x,t.y);if(at)[t.x,t.y]=at;else{S.things.splice(S.things.indexOf(t),1);S.scrap+=2}}
    // Dot used to do the pouncing. Whoever comes back to such a town gets what it takes to build defenses
    if(w.nights&&!S.told.includes('defend')&&!one(S,'sling'))S.scrap+=8+4*Math.min(8,w.nights)}
  if(!S.told.includes('defend'))S.told.push('defend');
  // The list of who was caught is the truth: nobody can live here who is not on it
  const left=[...S.rodents];S.folk=S.folk.filter(p=>{const i=left.indexOf(p.k);if(i<0||!S.things.some(t=>t.id===p.h))return false;left.splice(i,1);return true});
  for(const id of LEVELS)if(have(S,id)&&!S.seen.includes(id)){S.seen.push(id);S.news.push(id);if(id!=='coop'){S.food+=3;S.scrap+=id==='ted'?20:10}for(const[k,x,y]of BRINGS[id]){const t=add(S,k,x,y);if(T[k].fixed)continue;[t.x,t.y]=free(S,t,x,y)||[x,y]}}
  if(w){const ok=a=>[...new Set(a)].filter(k=>BOOKS[k]);
    // A town from before the books keeps everything it could build, and never hears a question twice
    S.read=w.read?ok(w.read):Object.keys(BOOKS).filter(k=>BOOKS[k].was?(w.seen||[]).includes(BOOKS[k].was):S.ideas[k]&&have(S,BOOKS[k].from));S.robbed=ok(w.robbed||[]).filter(k=>!S.read.includes(k)&&have(S,BOOKS[k].from));for(const k of[...unread(S),...S.robbed])if(w.pages?.[k])S.pages[k]=Math.min(pagesOf(k)-1,w.pages[k])}
  // The Gear Shop opens together with the workshop, also in a town that is older than the Gear Shop
  if(have(S,'shop')&&!one(S,'gear')){const t=add(S,'gear',330,60);[t.x,t.y]=free(S,t,330,60)||[330,60];S.shop=1}
  // The scrap that Dot found in the levels. Each piece arrives once
  for(const[id,got]of Object.entries(save.loot||{})){const n=got.reduce((a,w)=>a+(typeof w==='number'?3:1),0),more=n-(S.paid[id]||0);if(more>0){S.paid[id]=n;S.scrap+=more;S.brought+=more}}
  fill(S);S.ev=[];S.plan=plan(S);for(const p of S.folk)stand(S,p);return S}
const pal=(k,n,h)=>({k,n,h,x:0,y:0,st:'stand',wait:0,dir:1,glad:0});
// What goes into the save. Houses are remembered by their place in the list of things. A night that is not over counts for nothing yet, except who was lost
function pack(S){const q=S.phase==='night'?S.start:{},things=S.things.slice(0,q.n??S.things.length);return{nights:S.nights,food:q.food??S.food,scrap:q.scrap??S.scrap,read:S.read,robbed:q.robbed??S.robbed,line:S.line,pages:S.pages,best:S.best,safe:S.safe,granted:S.granted,tries:S.tries,gear:S.gear,tiger:S.tiger,wears:S.wears,learned:S.learned,style:S.style,ideas:S.ideas,mused:S.mused,fewer:S.fewer,twice:S.twice,paid:S.paid,seen:S.seen,told:S.told,things:things.map(t=>[t.k,Math.round(t.x),Math.round(t.y),...t.floors?[t.floors]:teamOf(S,t).map(p=>p.n+1)]),folk:S.folk.map(p=>[p.k,p.n,p.glad,S.things.findIndex(t=>t.id===p.h)]),gone:S.gone.map(g=>[g.k,g.n]),costs:things.flatMap((t,i)=>t.was===undefined?[]:[[i,t.paid||0,t.was]])}}
// ---------- The day ----------
const spanOf=t=>T[t.k].wall?{x0:t.x-14,x1:t.x+14,y0:t.y-T.caps.wall,y1:t.y+T.caps.wall}:{x0:t.x-T[t.k].r,x1:t.x+T[t.k].r,y0:t.y-T[t.k].r*.82,y1:t.y+T[t.k].r*.82};
const overlap=(a,b)=>a.x0<b.x1&&b.x0<a.x1&&a.y0<b.y1&&b.y0<a.y1;
function fits(S,t,x,y){const q=spanOf({...t,x,y});return q.x0>=8&&q.x1<=L-50&&q.y0>=2&&q.y1<=D-2&&!S.things.some(o=>o!==t&&o.id!==t.id&&overlap(q,spanOf(o)))}
// The nearest place where it fits, so that "it doesn't fit there" is never said
function free(S,t,x,y,max=420){for(let r=0;r<=max;r+=9)for(let a=0;a<(r?20:1);a++){const u=x+Math.cos(a*Math.PI/10)*r,v=y+Math.sin(a*Math.PI/10)*r;if(fits(S,t,u,v))return[u,v]}return null}
// A long wall: one piece after the other from here to there, as many as there is scrap for
function row(S,k,x0,y0,x1,y1){const a=free(S,{k,id:0},x0,y0,90);if(!a)return[];const long=2*T.caps.wall+1,dx=x1-x0,dy=y1-y0,m=Math.abs(dy)/long,q=Math.abs(dx)/60,n=Math.round(Math.max(m,q)),S2={...S,things:[...S.things]},out=[a];out.cost=price(S,k);S2.things.push({id:-1,k,x:a[0],y:a[1]});
  for(let i=1;i<=n&&out.length<left(S,k);i++){const x=a[0]+(m>=q?dx*i/n:Math.sign(dx)*60*i),y=a[1]+(m>=q?Math.sign(dy)*long*i:dy*i/n);if(!fits(S2,{k,id:0},x,y))continue;const c=price(S2,k);if(out.cost+c>S.scrap)break;out.cost+=c;out.push([x,y]);S2.things.push({id:-1-i,k,x,y})}return out}
// A catapult still counts as a slingshot, so that an upgrade does not make the next slingshot cheaper
const count=(S,k)=>all(S,k).length+(k==='sling'?all(S,'cata').length:0),price=(S,k)=>T[k].cost+(T[k].up||0)*Math.max(0,count(S,k)-(k==='house'?2:0));
// ---------- Better buildings, and helpers ----------
const BETTER={sling:'cata',fence:'caps'},canUpgrade=(S,t)=>{const k=BETTER[t.k];return!!k&&S.phase==='day'&&open(S,k)&&T[k].max>all(S,k).length&&S.scrap>=price(S,k)};
function upgrade(S,t){if(!canUpgrade(S,t))return false;const k=BETTER[t.k];pay(S,t,price(S,k));t.k=k;t.hp=sturdy(S,t);t.wait=0;S.ver++;return true}
// One rodent can help at each of these. Small ones are quick and big ones are strong. A helper eats MEAL every night, and finds no scrap the next day
const CREW=['sling','cata','fence','caps','spring','hose','horn','hive','school','scrappers'],BIG=['rat','molerat','guinea','muskrat','beaver'],MEAL=1,sizeOf=p=>BIG.includes(p.k)?'big':'small';
// team: who helps there. HAUL: what one scrapper brings home every morning
const HAUL=2,SEATS=t=>t.k==='school'?6:t.k==='scrappers'?3:1,teamOf=(S,t)=>(t.team||[]).map(n=>S.folk.find(p=>p.n===n)).filter(Boolean),helperOf=(S,t)=>teamOf(S,t)[0]||null,works=(S,p)=>S.things.some(t=>t.team?.includes(p.n)),crew=S=>S.folk.filter(p=>works(S,p)),idle=(S,size)=>S.folk.filter(p=>(!size||sizeOf(p)===size)&&!works(S,p));
// size: small or big, or nothing for anybody, small ones first. Where there is only one seat, the new one takes over
function hire(S,t,size,who){const p=S.phase==='day'&&CREW.includes(t.k)&&idle(S,size).filter(p=>!who||p===who).sort((a,b)=>BIG.includes(a.k)-BIG.includes(b.k))[0];if(!p)return null;const a=teamOf(S,t).map(q=>q.n);if(SEATS(t)>1&&a.length>=SEATS(t))return null;t.team=SEATS(t)>1?[...a,p.n]:[p.n];return p}
// In the evening whoever is free looks for a job: at the defenses first, then in turns in the library and in the scrappers' dens. Half of the food stays in the crate. Gives how many found one
function volunteer(S){if(S.phase!=='day'||peace(S))return 0;let n=0;const more=t=>crew(S).length+1<=S.food/2&&teamOf(S,t).length<SEATS(t)&&!!hire(S,t,'')&&++n,jobs=S.things.filter(t=>CREW.includes(t.k)),many=jobs.filter(t=>SEATS(t)>1&&(t.k!=='school'||unread(S).length)&&real(S));for(const t of jobs)if(SEATS(t)===1)more(t);while(many.filter(more).length);return n}
// p goes home, or whoever came last
const dismiss=(S,t,p=teamOf(S,t).at(-1))=>{if(S.phase==='day')t.team=teamOf(S,t).filter(q=>q!==p).map(q=>q.n)};
// All the jobs, one row for each kind of building, the ones nearest to the door first. The library only while there is something to read
const jobs=S=>CREW.map(k=>({k,all:all(S,k).sort((a,b)=>b.x-a.x)})).filter(j=>j.all.length&&(j.k!=='school'||unread(S).length||teamOf(S,j.all[0]).length)).map(j=>({...j,team:j.all.flatMap(t=>teamOf(S,t)),seats:j.all.reduce((n,t)=>n+SEATS(t),0)}));
// One more there, or one less. Nobody loses a place to somebody else. Gives who it was
function assign(S,k,more){const a=jobs(S).find(j=>j.k===k)?.all||[];if(more){const t=a.find(t=>teamOf(S,t).length<SEATS(t));return t?hire(S,t,''):null}const t=a.filter(t=>teamOf(S,t).length).at(-1),p=t&&S.phase==='day'&&teamOf(S,t).at(-1);if(!p)return null;dismiss(S,t,p);return p}
// Without a job: in a house, and not helping anywhere
const jobless=S=>idle(S).length;
// What a helper changes at night. In the library everybody reads until the morning
const quick=t=>t.crew==='small'?.75:1,strong=t=>t.crew==='big'?1.35:1;
// ---------- The Gear Shop ----------
const gearCost=(S,k)=>{const at=S.gear[k]||0;return at<GEARS[k].length?GEARS[k][at]-S.tools:0},canGear=(S,k)=>S.phase==='day'&&!!one(S,'gear')&&gearCost(S,k)>0&&S.scrap>=gearCost(S,k);
function buyGear(S,k){if(!canGear(S,k))return false;S.scrap-=gearCost(S,k);S.gear[k]=(S.gear[k]||0)+1;return true}
// Royal's gym: Dot learns to get his energy back faster, or to make his special stronger. He can learn both, but he only ever uses one of them, and changing over is free
const TRAIN={fast:14,strong:14},canTrain=(S,k)=>S.phase==='day'&&!!one(S,'gym')&&!S.learned.includes(k)&&S.scrap>=TRAIN[k];
function train(S,k){if(S.phase!=='day'||!TRAIN[k])return false;if(!S.learned.includes(k)){if(!canTrain(S,k))return false;S.scrap-=TRAIN[k];S.learned.push(k)}S.style=k;return true}
// Secret gear: the first two are for sale in a medium game, and all four in a hard one. Dot wears one piece of it at a time, and may change it every day. The mask and the bell need energy, so Royal comes first
const TIGER={claws:24,mask:24,bell:28,lives:32},tigerCost=(S,k)=>TIGER[k]-S.tools,tigerShelf=S=>Object.keys(TIGER).filter(k=>(S.mode==='hard'||S.mode==='medium'&&['claws','mask'].includes(k))&&one(S,'gear')&&(['claws','lives'].includes(k)||one(S,'gym')));
function wearTiger(S,k){if(S.phase!=='day'||!tigerShelf(S).includes(k))return false;if(!S.tiger.includes(k)){if(S.scrap<tigerCost(S,k))return false;S.scrap-=tigerCost(S,k);S.tiger.push(k)}S.wears=k;return true}
// At night there is only time for defenses
const shelf=S=>(peace(S)?['house','garden','fountain','bloom','hive','cellar','bell','market','statue']:['sling','fence','spring','caps','hose','horn','house','garden','scrappers','hive','cellar','bell','market','statue']).filter(k=>open(S,k)&&(S.phase==='day'||T[k].junk));
// In peace there is room for more houses, so that nobody has to sleep in the nest boxes
const left=(S,k)=>T[k].max+(peace(S)?{house:4,garden:2}[k]||0:0)-count(S,k),can=(S,k)=>left(S,k)>0&&S.scrap>=price(S,k);
function buy(S,k,x,y){if(!shelf(S).includes(k)||!can(S,k))return null;const at=free(S,{k,id:0},x,y,90);if(!at)return null;const cost=price(S,k),t=add(S,k,...at);t.was=0;pay(S,t,cost);t.hp=sturdy(S,t);if(k==='house')fill(S);if(S.phase==='night')walls(S);for(const p of wishes(S))if(p.want===k){grant(S,p);break}return t}
// Only what can be built again can be sold. What was paid today comes back in full, and half of what was paid before.
// t.paid: scrap put in today. t.was: scrap put in before. Nobody knows that for the things of an older save, so they count as the first of their kind
const wasOf=t=>t.was??(t.paid?0:(t.k==='cata'?T.sling.cost:0)+T[t.k].cost+18*(t.floors||0));
const canSell=(S,t)=>S.phase==='day'&&!T[t.k].fixed&&shelf({...S,things:S.things.filter(o=>o!==t)}).includes(t.k==='cata'?'sling':t.k);
const worth=(S,t)=>(t.paid||0)+Math.floor(wasOf(t)/2),pay=(S,t,n)=>{S.scrap-=n;t.was=wasOf(t);t.paid=(t.paid||0)+n};
function sell(S,t){if(!canSell(S,t))return 0;const n=worth(S,t);S.things.splice(S.things.indexOf(t),1);S.scrap+=n;S.ver++;if(t.k==='house'){const out=living(S,t).map(p=>p.n);S.folk=S.folk.filter(p=>p.h!==t.id);for(const q of S.things)if(q.team)q.team=q.team.filter(i=>!out.includes(i));fill(S)}return n}
function move(S,t,x,y){if(T[t.k].fixed||S.phase!=='day')return false;const at=free(S,t,x,y,120);if(!at)return false;[t.x,t.y]=at;S.ver++;for(const p of living(S,t))p.go=null;return true}
// Whoever sleeps in the nest boxes moves in as soon as there is a bed. Every house gets three different ones if it can
function fill(S){for(const h of all(S,'house'))while(living(S,h).length<roomIn(S,h)){const w=asleep(S);if(!w.length)break;const here=living(S,h).map(p=>p.k),k=(w.find(e=>!here.includes(e[0]))||w[0])[0],p=pal(k,named(S),h.id);S.folk.push(p);stand(S,p);S.ev.push(['home',p])}
  for(const h of all(S,'house'))living(S,h).forEach((p,i)=>{p.up=i>=beds(S)?1:0;if(p.up&&S.phase==='day')stand(S,p)})}
// Four places in front of each house
const post=(S,p)=>{if(p.duty&&S.phase==='night')return{x:Math.max(16,p.duty.x-T[p.duty.k].r-14),y:clamp(p.duty.y+12+30*Math.max(0,(p.duty.team||[]).indexOf(p.n)),14,D-12)};const h=home(S,p);if(!h)return{x:120,y:110};const i=living(S,h).indexOf(p),[a,b]=[[62,6],[44,-44],[44,50],[84,-20]][i]||[62,0];return{x:h.x+a,y:clamp(h.y+b,14,D-12)}};
const stand=(S,p)=>{Object.assign(p,post(S,p),{st:'stand',dir:1,go:null})};
// Everybody walks to some work, does it for a while, and walks on
function errand(S,p){const jobs=S.things.filter(t=>JOBS.includes(t.k)),t=S.rand()<.72&&jobs.length?jobs[Math.floor(S.rand()*jobs.length)]:home(S,p);if(!t)return{x:130,y:120,t:9};const r=T[t.k].r+16,a=.35+S.rand()*2.4;return{x:clamp(t.x+Math.cos(a)*r,16,L-70),y:clamp(t.y+Math.sin(a)*r*.9,14,D-12),t:4+S.rand()*6,at:t.k}}
const toward=(o,x,y,d)=>{const l=hyp(x-o.x,y-o.y);if(l<=d){o.x=x;o.y=y;return true}o.x+=(x-o.x)/l*d;o.y+=(y-o.y)/l*d;if(Math.abs(x-o.x)>2)o.dir=x>o.x?1:-1;return false};
function dayStep(S,dt){for(const p of S.folk){if(p.held||p.up)continue;if(p.want){const at=post(S,p);p.st=toward(p,at.x,at.y,58*dt)?'stand':'walk';p.go=null;continue}if(!p.go){p.go=errand(S,p);p.st='walk'}if(p.st==='walk'){if(toward(p,p.go.x,p.go.y,58*dt)){p.st='work';p.busy=p.go.t}}else if((p.busy-=dt)<0)p.go=null}}
// ---------- The big questions ----------
// Mayor Playdough asks one in the morning, from a book that was read. Nobody is told what an answer does before they choose.
// war: only asked while bugs still come and steal
const MUSE={lie:{war:1},soup:{war:1},ring:{},promise:{},cart:{},bush:{},dream:{},share:{},house:{},mouse:{},box:{},clock:{}};
// One a day, in the order in which the books were read
const muse=S=>S.phase!=='day'||!one(S,'school')||S.mused>S.tries||!S.told.includes('built')?'':S.read.find(k=>!S.ideas[k]&&!(MUSE[k].war&&peace(S)))||'';
// Only ever a small bonus. Food alone is worth little while the story goes on, because a good town has plenty, so most of it comes with some scrap
const gain=(S,more)=>{for(const k in more)S[k]+=more[k]},easier=S=>{S.fewer=S.nights;S.plan=plan(S)};
// What it gives, and how that is told. The last two are for the days of peace, when no night has to get easier
const ANSWER={
lie:{a:[S=>{S.twice=S.nights},'The little mouse stays up with Bessie. Tonight she has two eggs for you.'],b:[{scrap:3},'Everybody sleeps well, and works well.']},
soup:{a:[easier,'The beetle told the others about you. A few bugs stay home tonight.'],b:[{scrap:3},'The beetle dropped its loot. It is at the bottom of the soup.']},
ring:{a:[{food:4,scrap:1},'It was a very big cheese.'],b:[{scrap:2},'You walk home with empty paws, and find something on the way.']},
promise:{a:[{scrap:3},'Your friend helps you back.'],b:[{food:3,scrap:2},'You bring home cake and decorations.']},
cart:{a:[{scrap:3},'Nobody in our town was hurt. But now every cart gets brakes, and there are parts left over.'],b:[{food:3,scrap:2},'Nobody in our town was hurt. But everybody talks about it, and helps each other all day.']},
bush:{a:[{},'The bush keeps growing. +1 food every morning'],b:[{food:4},'Everybody brings home berries.']},
dream:{a:[{scrap:2},'You dreamed up a clever machine, and somebody builds it.'],b:[{food:2,scrap:2},'Somebody goes on a real adventure, and brings something home.']},
share:{a:[{},'Everybody helps to look for more. +1 scrap every morning'],b:[{scrap:3},'The strong ones carry even more. +1 food every morning, and today']},
house:{a:[{scrap:3},'There are nails left over from all that fixing.'],b:[{food:2,scrap:2},'Somebody hid a lunch box behind the old boards.']},
mouse:{a:[{food:3,scrap:1},'It shares both cheeses with everybody.'],b:[{scrap:2},'Somebody builds a little bench, so that nobody forgets it. There are boards left over.']},
box:{a:[{scrap:3},'The box can write for us, too. It makes a list of everything we lost.'],b:[easier,'A mouse learns real Ant, and writes to the ants. A few bugs stay home tonight.',{food:3,scrap:1},'A mouse learns real Ant, and the ants send a present.']},
clock:{a:[{food:3,scrap:1},'You are just in time for lunch.'],b:[{scrap:2},'You fix the clock, and keep the spare parts.']}};
const NAMED={food:'food',scrap:'scrap'};
function answer(S,k,a){let A=ANSWER[k]?.[a];if(A?.[2]&&peace(S))A=A.slice(2);if(S.phase!=='day'||S.ideas[k]||!A)return'';S.ideas[k]=a;S.mused=S.tries+1;if(typeof A[0]==='function')A[0](S);else gain(S,A[0]);const got=Object.entries(A[0]).map(([k,n])=>`+${n} ${NAMED[k]}`).join(', ');return A[1]+(got?' '+got:'')}
// ---------- Tonight ----------
// Which gangs come, and where. Chosen in the morning, so that the day can show it, and the same again after the page was closed. Without a school there are no silverfish
function plan(S){if(peace(S))return[];const r=dice(S.g*97+S.nights*31+S.tries*7+5),n=Math.min(S.nights,NIGHTS.length-1),out=[];for(const[t,k0,m]of NIGHTS[n]){const k=k0==='silver'&&!one(S,'school')?'ant':k0;let y=0;for(let i=0;i<30;i++){y=DOOR[0]+24+r()*(DOOR[1]-DOOR[0]-48);if(!out.some(g=>Math.abs(g.t-t)<7&&Math.abs(g.y-y)<80))break}out.push({t,k,n:Math.max(1,Math.round(m*modeOf(S).n*(S.fewer===S.nights?.88:1))),y})}return out}
// Every finished quest brings one night, and the next quest waits until it is over. See nightDue in home.js
const due=S=>Math.max(0,S.done.length-S.nights),real=S=>due(S)>0;
// ---------- Peace. After the story and its last night nobody attacks any more, because there is a bowl of food outside the door ----------
// Now the town looks after its rodents. Three at a time wish for something: a place to go, or one that isn't built yet
const peace=S=>S.party&&!real(S);
const WISH={school:'hear a story',gym:'run in the big wheel',pond:'swim in the pond',den:'play a game',garden:'dig in the garden',kitchen:'eat some soup',perch:'send a letter',hive:'taste some honey',market:'go to the market',bell:'ring the bell',cellar:'smell the cheese',fountain:'splash in the fountain',bloom:'smell the flowers',statue:'look at the statue',spring:'jump on the trampoline',hose:'slide on the wet floor',horn:'dance to the music'};
function wishes(S){if(!peace(S)||S.phase!=='day')return[];const w=outside(S).filter(p=>!p.glad).slice(0,Math.min(3,DAILY-S.granted)),shop=shelf(S);for(const p of w)if(!p.want){const all=Object.keys(WISH).filter(k=>(one(S,k)||shop.includes(k))&&!w.some(q=>q.want===k)),there=all.filter(k=>one(S,k));
    // At most one of the three has to be built first
    const from=w.some(q=>q.want&&!one(S,q.want))&&there.length?there:all;p.want=from[(p.n*5+S.tries*3)%from.length]}return w}
// Nobody needs slingshots now. They and the hubcaps become scrap again, and make room for nicer things
function disarm(S){const old=S.things.filter(t=>['sling','cata','fence','caps','scrappers'].includes(t.k)),n=old.reduce((a,t)=>a+T[t.k].cost,0);S.things=S.things.filter(t=>!old.includes(t));for(const t of S.things)t.team=[];S.scrap+=n;S.ver++;
  // The bugs bring the books back, and nobody is asked to build a slingshot any more
  S.robbed=[];if(!S.told.includes('built'))S.told.push('built');return n}
// Somebody got what they wished for. True if now everybody is happy
function grant(S,p){p.glad=1;p.want='';S.granted++;S.scrap+=THANKS;S.ev.push(['glad',p]);if(outside(S).every(p=>p.glad))S.ev.push(['allglad']);wishes(S)}
function nightfall(S){Object.assign(S,{phase:'night',start:{food:S.food,robbed:[...S.robbed],scrap:S.scrap,n:S.things.length},nt:0,foes:[],balls:[],ev:[],coins:0,taken:null,lostOne:0,late:0,light:0,egg:peace(S)?0:S.twice===S.nights?2:S.nights>0?1:0,quiet:peace(S),rang:0,played:0,total:S.plan.reduce((n,g)=>n+g.n,0),score:{out:0,food:0,books:0,saved:0,wood:0,wonBack:0,scrap:0,lost:[],meals:0,hungry:0}});S.queue=S.plan.flatMap((g,j)=>Array.from({length:g.n},(_,i)=>({at:g.t+3+i*(g.k==='ant'?.62:g.k==='silver'?.55:1.2),k:g.k,y:clamp(g.y+(i%2?1:-1)*(g.k==='ant'?15:24),DOOR[0]+14,DOOR[1]-14),g:j}))).sort((a,b)=>a.at-b.at);
  // A stolen book comes back in somebody's arms, being read
  if(S.robbed.length&&!S.quiet){S.queue.push({at:9,k:'silver',y:D*.4+S.rand()*D*.2,reads:1});S.queue.sort((a,b)=>a.at-b.at);S.total++}
  // Dinner for the helpers. With bread from the kitchen, every second one costs nothing. Nobody sits in the library without a book. The last food is never used up for it, and whoever gets none goes to bed
  let fed=0;for(const p of S.folk)p.duty=null;for(const t of S.things){t.crew='';t.mend=0;if(!S.quiet&&(t.k!=='school'||unread(S).length))for(const p of teamOf(S,t)){const n=knows(S,'soup')&&fed%2?0:MEAL;if(!n||S.food>n){fed++;S.food-=n;S.score.meals+=n;t.crew=sizeOf(p);p.duty=t}else S.score.hungry++}}
  for(const t of S.things){t.hp=full(S,t);t.wait=0;t.on=0;t.song=0}for(const p of S.folk){stand(S,p);p.held=0;if(p.duty?.k==='scrappers')p.st='walk'}walls(S);S.ver++}
// Fences and hubcaps that touch become one long line
function walls(S){const w=S.things.filter(t=>T[t.k].wall&&t.hp>0).map(t=>({x:t.x,y0:t.y-T.caps.wall,y1:t.y+T.caps.wall,of:[t]})).sort((a,b)=>a.y0-b.y0);S.walls=[];for(const a of w){const b=S.walls.find(b=>Math.abs(b.x-a.x)<44&&a.y0<b.y1+22);if(b){b.y1=Math.max(b.y1,a.y1);b.of.push(...a.of)}else S.walls.push(a)}}
// Upstairs is too high for spiders and beetles
const asleepAt=(S,p)=>S.phase==='night'&&p.st!=='taken'&&!p.duty&&!p.up&&home(S,p)?.hp>0;
// strong: only the puddles that a big helper looks after
const wet=(S,o,strong)=>S.things.some(t=>(!strong||t.crew==='big')&&t.k==='hose'&&t.hp>0&&o.x>t.x-6&&o.x<t.x+puddle(t)&&Math.abs(o.y-t.y)<36),puddle=t=>t.crew==='small'?350:250;
// ---------- Stopping bugs ----------
// Royal's gym makes everything hit harder
const might=S=>one(S,'gym')?1.25:1;
// A statue of Dot scares every bug that is near it, so everything that hits them counts for half as much again
const scared=(S,f)=>S.things.some(t=>t.k==='statue'&&far(t,f)<T.statue.reach)?1.5:1;
// Carpenter looks after the defenses: with the workshop, whatever bugs chew on lasts longer
const sturdy=(S,t)=>(T[t.k].hp||9)+(T[t.k].hp&&one(S,'shop')?2:0),full=(S,t)=>sturdy(S,t)*(T[t.k].wall&&t.crew==='big'?2:1);
// A hit costs nerve. Without any left, the bug drops what it carries and runs, and now and then it leaves some scrap
function hurt(S,f,n){if(f.st==='gone'||f.st==='flee')return;f.nerve-=n*might(S)*scared(S,f);f.flash=.12;S.ev.push(['hit',f]);if(f.nerve<=0&&!f.fly)beaten(S,f)}
function beaten(S,f){if(f.st==='flee'||f.st==='gone')return;f.won=1;S.coins+=BUG[f.k].pay;const n=Math.floor(S.coins);if(n){S.coins-=n;S.scrap+=n;S.score.scrap+=n;S.ev.push(['coin',f,n])}run(S,f)}
// A bug is thrown. d = how far, n = how much nerve it costs. It cannot leave through the wall
function shove(S,f,dx,dy,d,n,up=1){if(f.st==='gone'||f.st==='flee')return;const soaked=wet(S,f);if(BUG[f.k].heavy&&!soaked)d*=.34;if(soaked)d*=1.5;d*=might(S);const l=hyp(dx,dy)||1;let x=f.x+dx/l*d,y=clamp(f.y+dy/l*d,12,D-12);
  // A thrown bug bounces off hubcaps
  if(!f.fly)for(const w of S.walls)if((f.x-w.x)*(x-w.x)<0){const q=f.y+(y-f.y)*(w.x-f.x)/(x-f.x);if(q>w.y0-8&&q<w.y1+8){const s=Math.sign(x-f.x);x=w.x-s*Math.min(70,18+Math.abs(x-w.x)*.4);y=q;n+=1.2;S.ev.push(['bong',{x:w.x,y:q}])}}
  loot(S,f);f.nerve-=n*might(S)*scared(S,f);f.fly={x0:f.x,y0:f.y,x,y,t:0,d:clamp(d/420,.28,.75),up,hitting:[]};f.stun=Math.max(f.stun,.4);S.ev.push(['hit',f])}
// It lets go of whatever it carries
function loot(S,f){if(f.has==='food'){S.food++;S.score.food--;S.ev.push(['back','food',f])}if(f.has==='book'){S.robbed=S.robbed.filter(k=>k!==f.book);if(f.reads){S.score.wonBack++;S.ev.push(['wonback',f])}else{S.score.books--;S.ev.push(['back','book',f])}}if(f.has==='pal'){const p=f.pal;Object.assign(p,{x:f.x,y:f.y,st:'back'});S.taken=null;S.score.saved++;S.ev.push(['saved',p,f])}f.grab=0;f.has='';f.pal=null;f.reads=0}
const out=(S,f)=>{if(f.st==='gone')return;f.st='gone';if(f.won)S.score.out++;S.ev.push(['out',f])};
const bugsNear=(S,o,r)=>S.foes.filter(f=>f.st!=='gone'&&f.st!=='flee'&&!f.fly&&!f.enter&&far(f,o)<r);
// Whoever carries a rodent comes first, then whoever carries anything, then whoever is furthest in
const worst=a=>a.sort((a,b)=>(b.has==='pal')-(a.has==='pal')||!!b.has-!!a.has||a.x-b.x)[0];
const onSpring=(S,t)=>S.foes.filter(f=>f.st!=='gone'&&f.st!=='flee'&&!f.fly&&!f.enter&&far(f,t)<50);
function defend(S,dt){for(const t of S.things){if(t.wait>0)t.wait-=dt;if(t.whack>0)t.whack-=dt;if(t.hoot>0)t.hoot-=dt;
    // A small helper mends a wall, even one that is gone
    if(T[t.k].wall&&t.crew==='small'&&t.hp<full(S,t)&&(t.mend+=dt)>5){t.mend=0;if(!t.hp++){walls(S);S.ver++}S.ev.push(['mend',t])}
    if(t.hp<=0)continue;const Q=T[t.k];
    // Slingshots, and Chestnut in his feeder, who throws further
    if(Q.hit&&t.wait<=0){const f=worst(bugsNear(S,t,Q.reach));if(f){t.wait=Q.rest*quick(t);t.aim=[f.x,f.y];S.balls.push({k:t.k==='hive'?'bee':'acorn',x:t.x,y:t.y,f,n:Q.hit*strong(t),splash:Q.splash||0,high:t.k==='tower'?58:40});S.ev.push([t.k==='hive'?'buzz':'throw',t])}}
    // A bedspring waits a moment, so that more than one bug is on it
    if(t.k==='spring'&&t.wait<=0){const a=onSpring(S,t);if(!a.length)t.on=0;else if((t.on+=dt)>.6||a.length>3){t.on=0;const more=knows(S,'promise')?1.3:1;t.wait=6/more*quick(t);for(const f of a)shove(S,f,1,(f.y-t.y)/200,260*Math.sqrt(strong(t)*more),2*strong(t)*more,1.7);S.ev.push(['boing',t,a.length])}}
    // The song starts by itself. Light bugs fall for it once, and so do the big ones when the town has read about the dream box
    if(t.k==='horn'){if(t.song>0)t.song-=dt;const a=bugsNear(S,t,Q.reach).filter(f=>(!BUG[f.k].heavy||knows(S,'dream'))&&!f.danced&&!f.has);if(t.wait<=0&&a.length&&!(t.song>0)){t.song=5*strong(t);t.wait=16*quick(t);S.ev.push(['song',t])}if(t.song>1)for(const f of a){f.danced=1;f.dance=t;f.spot={x:Math.min(L-14,t.x+52+(f.id%3)*17),y:t.y-24+(f.id*13)%48}}}
    // Royal does not wait for anybody to hit him first, and Luna has a voice that stops small legs
    if(t.k==='gym'&&t.wait<=0){const f=worst(bugsNear(S,t,Q.reach));if(f){t.wait=5;t.whack=.5;shove(S,f,1,(f.y-t.y)/160,170,2);S.ev.push(['royal',t])}}
    if(t.k==='perch'&&t.wait<=0){const a=bugsNear(S,t,Q.reach);if(a.length){t.wait=11;t.hoot=.9;for(const f of a)f.stun=Math.max(f.stun,BUG[f.k].heavy?.8:2);S.ev.push(['hoot',t])}}
    if(t.k==='kitchen'&&t.wait<=0){const h=one(S,'heap'),f=bugsNear(S,t,Q.reach)[0]||h&&bugsNear(S,h,86)[0];if(f){t.wait=4;t.whack=.5;shove(S,f,1,0,95,2,.6);S.ev.push(['ladle',t])}}}}
// Acorns fly after their bug. Bessie's egg rolls through everybody
function ballStep(S,b,dt){b.t=(b.t||0)+dt;if(b.k!=='egg'){const f=b.f;if(f.st==='gone'||f.st==='flee'){b.end=1;return}if(toward(b,f.x,f.y,(b.k==='bee'?300:520)*dt)){b.end=1;if(b.splash){S.ev.push(['splash',f]);for(const g of bugsNear(S,f,b.splash))if(g!==f)hurt(S,g,b.n)}hurt(S,f,b.n)}return}
  const m=b.v0*dt;b.x+=b.u*m;b.y+=b.v*m;b.d-=m;for(const f of bugsNear(S,b,42))if(!b.hit.includes(f)){b.hit.push(f);shove(S,f,1,(f.y-b.y)/50,170,4)}if(b.d<=0)b.end=1}
// Once a night a tap on Bessie makes her lay an egg, and it rolls after the worst of them
function layEgg(S){if(!S.egg||S.phase!=='night')return false;const h=one(S,'hen');if(!h)return false;S.egg--;const to=worst(S.foes.filter(f=>f.st!=='gone'&&f.st!=='flee'&&f.x<L-20))||{x:L,y:h.y},l=far(to,h)||1;S.balls.push({k:'egg',x:h.x+30,y:h.y,u:Math.max(.4,(to.x-h.x)/l),v:(to.y-h.y)/l,v0:430,d:1100,hit:[]});S.ev.push(['egg',h]);return true}
// ---------- What the bugs do ----------
const goals={food:(S,f)=>S.food>0?one(S,'heap'):null,book:(S,f)=>unread(S).length?one(S,'school'):null,
// Nobody is ever taken on the first two nights, never more than one a night, and never in the night after somebody was lost (or in the same one, played again)
pal:(S,f)=>S.nights<2||S.safe>=S.nights||S.taken&&S.taken!==f||S.lostOne||S.folk.length<=BEDS?null:S.folk.filter(p=>asleepAt(S,p)).sort((a,b)=>far(a,f)-far(b,f))[0],
thing:(S,f)=>(f.ate||0)>1?null:S.things.filter(t=>T[t.k].hp&&t.hp>0).sort((a,b)=>far(a,f)-far(b,f))[0]};
// The next point to walk to: around houses, and around the end of a line of hubcaps
function steer(S,f,g){const climbs=BUG[f.k].climbs;let tx=g.x,ty=g.y;if(!climbs)for(const w of S.walls){if((f.x-w.x)*(tx-w.x)>=0||w===g.wall)continue;const q=f.y+(ty-f.y)*(w.x-f.x)/(tx-f.x);if(q<w.y0-12||q>w.y1+12)continue;const ends=[w.y0-24,w.y1+24].filter(y=>y>6&&y<D-6).sort((a,b)=>Math.abs(a-f.y)+Math.abs(a-ty)*.6-Math.abs(b-f.y)-Math.abs(b-ty)*.6);if(!ends.length)return{chew:w,x:w.x+Math.sign(f.x-w.x)*20,y:f.y};tx=w.x+Math.sign(f.x-w.x)*4;ty=ends[0]}
  const dx=tx-f.x,dy=ty-f.y,d=hyp(dx,dy)||1,u=dx/d,v=dy/d;let o=null,best=1e9,side=0;for(const t of S.things){if(T[t.k].flat||T[t.k].wall||t===g)continue;const a=t.x-f.x,b=t.y-f.y,al=a*u+b*v,R=T[t.k].r+11;if(al<0||al>Math.min(d,95)||al>=best)continue;const s=a*v-b*u;if(Math.abs(s)<R){o=t;best=al;side=s}}
  if(!o)return{x:tx,y:ty};const R=T[o.k].r+17;let s=side>0?-1:1;const way=s=>({x:o.x+v*s*R,y:o.y-u*s*R}),p=way(s);return p.y<8||p.y>D-8?way(-s):p}
// The way out: to the door, then through it
const exit=f=>{const y=clamp(f.y,DOOR[0]+14,DOOR[1]-14);return Math.abs(f.y-y)>4&&f.x<L-4?{x:L-16,y}:{x:L+40,y}};
const run=(S,f)=>{loot(S,f);f.st='flee';f.stun=0;f.fly=null;f.dance=null;S.ev.push(['flee',f])};
function bugStep(S,f,dt){const B=BUG[f.k];f.t+=dt;if(f.flash>0)f.flash-=dt;if(f.st==='gone')return;
  if(f.fly){const q=f.fly;q.t+=dt;const k=Math.min(1,q.t/q.d);f.x=q.x0+(q.x-q.x0)*k;f.y=q.y0+(q.y-q.y0)*k;
    // Bugs are bowling balls, but one that was only bumped knocks nobody else over
    if(!q.soft&&k>.3)for(const g of S.foes)if(q.hitting.length<2&&g!==f&&!g.fly&&g.st!=='gone'&&g.st!=='flee'&&!g.enter&&!q.hitting.includes(g)&&far(f,g)<24){q.hitting.push(g);shove(S,g,q.x-q.x0,q.y-q.y0,46,.5,.5);if(g.fly)g.fly.soft=1}
    const wall=f.x>L-10&&(f.y<=DOOR[0]||f.y>=DOOR[1]||f.nerve>0);if(wall)f.x=L-10;if(k>=1||wall||f.x>=L){f.fly=null;if(f.nerve<=0)beaten(S,f)}return}
  if(f.nerve<=0)beaten(S,f);
  if(f.st==='flee'){const q=exit(f);f.dir=1;toward(f,q.x,q.y,165*dt);if(f.x>L+10)out(S,f);return}
  if(f.enter){f.x-=B.v*1.1*dt;if(f.x<=L-28)f.enter=0;return}
  if(f.stun>0){f.stun-=dt;return}
  if(f.dance&&!(f.dance.song>0&&f.dance.hp>0))f.dance=null;
  if(f.dance){toward(f,f.spot.x,f.spot.y,B.v*1.3*dt);return}
  let v=B.v*f.fast;if(S.things.some(t=>t.k==='pond'&&far(t,f)<T.pond.reach))v*=.58;if(wet(S,f))v*=wet(S,f,1)?.34:.5;if(f.k==='silver')v*=Math.sin(f.t*5+f.id)>-.35?1.25:.25;
  // It walks in reading, turns around in the middle, and takes the book home again
  if(f.reads===1){if(toward(f,500,f.y,v*.8*dt))f.reads=2;return}
  // Off with it, out through the door. Somebody who is carried always leaves at least twelve seconds to do something
  if(f.has){if(f.has==='pal')v=f.pace;const q=steer(S,f,exit(f));f.dir=1;if(toward(f,q.x,q.y,v*dt)&&q.chew)chew(S,f,bite(f,q.chew),dt);if(f.has==='pal')Object.assign(f.pal,{x:f.x,y:f.y});if(f.x>=L)away(S,f);return}
  // Epicurus has a second controller, and nobody can say no to that. Two bugs a night at most
  if(f.plays){const n=one(S,'den');if(n&&toward(f,n.x+44,n.y+26,v*dt)&&(f.plays-=dt)<=0){f.plays=0;beaten(S,f)}return}
  let g=null,w='';for(const q of B.want)if(g=goals[q](S,f)){w=q;break}if(!g){if(B.want[0]==='thing'||f.t>4)run(S,f);return}
  const q=steer(S,f,g);if(q.chew){if(toward(f,q.x,q.y,v*dt))chew(S,f,bite(f,q.chew),dt);return}
  const reach=w==='pal'?20:T[g.k].r+16;if(w==='thing'&&T[g.k].wall?Math.abs(f.x-g.x)<26&&Math.abs(f.y-g.y)<T.caps.wall+16:far(f,g)<=reach){grab(S,f,g,w,dt);return}f.busy=0;f.grab=0;toward(f,q.x,q.y,v*dt)}
// The piece of a long wall that is right in front of it
const bite=(f,w)=>w.of.filter(t=>t.hp>0).sort((a,b)=>Math.abs(a.y-f.y)-Math.abs(b.y-f.y))[0];
function chew(S,f,t,dt){if(!t)return;f.chews=t;if((f.busy=(f.busy||0)+dt)<1)return;f.busy=0;t.hp--;S.ev.push(['chew',t]);if(t.hp<=0){f.ate=(f.ate||0)+1;walls(S);S.ver++;S.ev.push(['broke',t])}}
function grab(S,f,g,w,dt){if(w==='thing'){chew(S,f,g,dt);return}
  f.busy=(f.busy||0)+dt;if(w==='pal'){if(S.taken&&S.taken!==f)return;S.taken=f;if(!f.grab){f.grab=1;S.ev.push(['grab',g,f])}if(f.busy<1.2)return;f.busy=0;f.grab=0;f.has='pal';f.pal=g;f.pace=Math.min(34,(L-f.x)/13);g.st='taken';const bell=!S.rang&&one(S,'bell');if(one(S,'goose')&&!bell){f.stun=2.6;S.ev.push(['honk',one(S,'goose')])}S.ev.push(['taken',g,f]);
    // The bell rings once a night. Every bug stands still, and the thief drops the rodent and runs
    if(bell){S.rang=1;for(const q of S.foes)if(q.st!=='flee')q.stun=Math.max(q.stun,3.5);S.ev.push(['ring',bell]);beaten(S,f)}return}
  if(f.busy<(f.k==='snake'?1.4:.7))return;f.busy=0;if(w==='food'){S.food--;S.score.food++;f.has='food';if(f.k==='snake'){f.ate=(f.ate||0)+1;if(f.ate<5){f.has='';return}}}else{f.book=order(S).at(-1);S.robbed.push(f.book);S.score.books++;f.has='book'}S.ev.push(['steal',f])}
// It got away with something
function away(S,f){f.st='gone';if(f.has==='pal'){const p=f.pal;S.taken=null;S.folk.splice(S.folk.indexOf(p),1);S.rodents.splice(S.rodents.lastIndexOf(p.k),1);S.gone.push({k:p.k,n:p.n});S.lostOne=1;S.safe=S.nights+1;S.score.lost.push(p.n);S.ev.push(['lost',p])}else{// With a cellar every second thief only gets a wooden cheese
    if(f.has==='food'&&one(S,'cellar')&&(S.wood=!S.wood)){S.food++;S.score.food--;S.score.wood++;S.ev.push(['wood',f]);f.has='';return}
    S.ev.push(['gotaway',f])}f.has=''}
// ---------- One step ----------
// Each night the same bugs are a little tougher and quicker
function step(S,dt){S.t+=dt;if(S.phase!=='night'){dayStep(S,dt);return}S.nt+=dt;if(S.quiet){if(S.nt>4.5)dawn(S);return}const late=Math.min(11,S.nights);
  while(S.queue.length&&S.queue[0].at<=S.nt){const q=S.queue.shift(),B=BUG[q.k],f={id:S.ids++,k:q.k,x:L+30,y:q.y,st:'come',nerve:B.nerve*modeOf(S).nerve*(1+Math.max(0,late-TOUGH[0])*TOUGH[1]),fast:1+late*.03,stun:0,t:0,dir:-1,enter:1,has:q.reads?'book':'',book:q.reads?S.robbed[0]:'',reads:q.reads||0};f.full=f.nerve;if(one(S,'den')&&S.played<2&&!B.heavy&&!q.reads&&S.nt>12+S.played*18){S.played++;f.plays=7}S.foes.push(f)}
  defend(S,dt);// The scrappers leave through the door, and nobody can grab them out there
  for(const p of S.folk)if(p.duty?.k==='scrappers'&&p.x<L+30)toward(p,p.x<L-20?L-10:L+40,210,230*dt);for(const p of S.folk)if(p.st==='back'&&p.duty?.k!=='scrappers'){const at=post(S,p);if(toward(p,at.x,at.y,105*dt)){p.st='stand';p.dir=1}}for(const b of S.balls)ballStep(S,b,dt);S.balls=S.balls.filter(b=>!b.end);for(const f of S.foes)bugStep(S,f,dt);S.foes=S.foes.filter(f=>f.st!=='gone');
  // First light. Bugs with empty hands go home, so no night takes much longer than a minute
  if(!S.queue.length&&(S.late+=dt)>20){if(S.light<1){S.light=1;S.ev.push(['light'])}for(const f of S.foes)if(!f.has&&!f.fly&&f.st!=='flee'&&!f.grab)run(S,f);
    // Whoever is still stuck in here much later drops everything, so that every night ends
    if(S.late>60)for(const f of S.foes)if(!f.fly&&f.st!=='flee')run(S,f)}
  if(!S.queue.length&&!S.foes.length)dawn(S)}
const TOUGH=[0,.13];
// ---------- Morning ----------
// Food grows in the gardens, and in peace also in the window boxes upstairs, enough for everybody who lives there. Every rodent who has something to eat finds scrap, and the more places Dot has been to, the more they know where to look
const fed=S=>Math.min(S.food,S.folk.length),income=S=>2+(S.ideas.bush==='a'?1:0)+(S.ideas.share==='b'?1:0)+all(S,'garden').length*((peace(S)?5:2)+(knows(S,'bush')?1:0))+all(S,'hive').length+(peace(S)?FLOOR*floorsOf(S):0)+(one(S,'perch')?1:0),// Whoever sleeps in the nest boxes helps too, a little
helpers=S=>Math.min(5,Math.floor((S.rodents.length-S.folk.length)/4)),finds=S=>3+(S.ideas.share==='a'?1:0)+Math.ceil(Math.min(S.food,S.folk.filter(p=>!p.duty).length)*.6)+Math.ceil(S.done.length/3)+helpers(S)+HAUL*S.folk.filter(p=>p.duty?.k==='scrappers').length;
function dawn(S){const s=S.score;S.phase='day';S.balls=[];S.tries++;s.total=S.total;s.learned=[];s.grown=0;s.found=0;s.sold=0;s.eaten=0;s.quiet=S.quiet;
  s.grown=income(S);S.food+=s.grown;s.found=finds(S);S.scrap+=s.found;s.learned=study(S,S.quiet?6:S.folk.filter(p=>p.duty?.k==='school').length);if(S.quiet){S.granted=0;s.eaten=fed(S);S.food-=s.eaten}if(one(S,'market')&&S.food>=S.folk.length+SELL[0]){S.food-=SELL[0];S.scrap+=SELL[1];s.sold=1}if(!S.quiet)S.nights++;
    // When everybody is happy, a few think of something new every morning
    else{const o=outside(S);if(o.every(p=>p.glad))for(let i=0;i<Math.min(3,o.length);i++)o[(S.tries*3+i)%o.length].glad=0}
  for(const t of S.things){t.crew='';t.hp=sturdy(S,t);t.song=0;t.was=wasOf(t)+(t.paid||0);t.paid=0}for(const p of S.folk){p.duty=null;p.st='stand';p.go=null}
  // Nothing left to read: the readers are free again
  if(!S.robbed.length&&!unread(S).length&&one(S,'school'))one(S,'school').team=[];fill(S);S.plan=plan(S);S.ver++;S.ev.push(['dawn',s])}
return{FLOOR,FLOORS,roomIn,floorsOf,floorCost,canFloor,addFloor,outside,BOOKS,pagesOf,HAUL,row,NEEDS,knows,open,unread,order,lineUp,wait,study,beds,SEATS,teamOf,jobless,BETTER,canUpgrade,upgrade,CREW,sizeOf,helperOf,idle,crew,hire,volunteer,dismiss,full,puddle,MUSE,muse,answer,tigerCost,tigerShelf,wearTiger,TRAIN,canTrain,train,sturdy,GEARS,gearCost,canGear,buyGear,helpers,L,D,DOOR,BEDS,T,BUG,BRINGS,SHOWN,LEVELS,NIGHTS,TOUGH,make,pack,step,nightfall,due,jobs,assign,layEgg,onSpring,buy,canSell,worth,sell,move,fill,free,fits,price,shelf,can,left,asleep,all,one,home,living,asleepAt,wet,post,real,peace,disarm,wishes,grant,WISH,JOBS,SELL,have,income,finds,fed,plan,dice,far,goals,steer,walls}})();
