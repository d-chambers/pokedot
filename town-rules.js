// Rodent Town, the rules. No drawing here, so it also runs in Node.
// The floor is 1000 long and 420 wide. x runs from the wall (0) to the grass (1000), where the bugs come in and get away. y runs across.
// The page decides how that lies on the screen: held upright, the grass is at the bottom.
"use strict";
const TOWN=(()=>{
// DOOR: from where to where the barn door is open, in the wall on the right. Everybody comes in and goes out there
const L=1000,D=420,DOOR=[105,315],BEDS=3,START=.32,REST=4,LAND=78,SEE=88,LIGHT=132;
const dice=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// Math.hypot is slow, and this is asked thousands of times a second
const hyp=(x,y)=>Math.sqrt(x*x+y*y),far=(a,b)=>hyp(a.x-b.x,a.y-b.y),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// ---------- Who lives here. A habit is only a line to read. If it had a number, people would sort their friends by usefulness ----------
const WHO=[['Pip','Says “after you” to everybody. Even to spiders.'],['Crumb','Eats on guard duty. Calls it evidence.'],['Button','Has read one page of Aristotle. Will tell you about it.'],['Fidget','Always carries a spoon. Won’t say why.'],['Turnip','Faints when it gets exciting.'],['Waffle','Never finishes a'],['Gravy','Waves at everybody, just in case.'],['Duchess','Fixes things that weren’t broken. Now they are.'],['Hazel','Buried lunch. Then buried the map.'],['Moss','Talks with a full mouth. It is always full.'],['Big Linda','Hums all night. Nobody knows the song.'],['Norm','Looks at your building and sucks air through both teeth.'],
['Pickle','Claps after every sunset.'],['Nibbles','Apologizes to the cheese first.'],['Biscuit','Sleeps standing up. Falls over at noon.'],['Widget','Takes clocks apart to see what time is made of.'],['Clover','Has a lucky leaf. Has lost it nine times.'],['Bramble','Tells very long jokes and forgets the end.'],['Pudding','Is on a diet, starting tomorrow.'],['Teasel','Collects lint. Has names for it.'],['Acorn','Is not a squirrel, and is tired of explaining it.'],['Pepper','Sneezes before anything important.'],['Sorrel','Writes poems. They all rhyme with cheese.'],['Truffle','Can smell Tuesday.'],['Bean','Counts everything twice. Everything twice.'],['Tansy','Once met a cow. Brings it up a lot.'],['Rolo','Practices a brave face in a spoon.'],['Figgy','Waters the flowers. And the rocks.'],['Sprout','Is taller than yesterday. Check again.'],['Maple','Knocks before leaving a room.'],['Cricket','Is afraid of crickets.'],['Thimble','Has a hat for every feeling.'],['Barley','Snores in a perfect waltz.'],['Juniper','Asks the moon for advice. Takes it.'],['Dumpling','Gives long hugs and short speeches.'],['Noodle','Got stuck in a jar once. Went back for the jar.'],['Bracken','Whispers everything. Even “good morning”.'],['Peaches','Has a plan. It involves string.'],['Marrow','Remembers everybody’s birthday, wrongly.'],['Radish','Runs everywhere. Arrives early, and waits.'],['Skipper','Calls the pond “the sea”.'],['Tuppence','Saves up. Nobody knows for what.'],['Olive','Reads the last page first.'],['Conker','Has never lost a staring contest with a wall.'],['Parsnip','Keeps a list of good smells.'],['Mabel','Knits scarves. They are all one scarf.'],['Dot Two','Admires somebody. Won’t say who.'],['Gus','Agrees with everybody, one after the other.'],['Fern','Thinks the hen is a mountain.'],['Otis','Walks backwards, to see where the day went.'],['Plum','Laughs first, then hears the joke.'],['Beetle','Is a rodent. The name was a mix-up.'],['Socks','Has one sock. Is hopeful.'],['Marble','Rolls downhill on purpose.'],['Quill','Signs everything. Even the soup.'],['Toast','Always lands on the same side.'],['Midge','Is very small and very loud.'],['Basil','Asks “but why?” until bedtime.'],['Poppet','Tucks in the vegetables at night.'],['Zeno','Is almost there. Always almost there.']];
// The same trick in every body. reach = how close a bug must come, rest = seconds between tries, w = the one word on the card
const TRICK={
mouse:{w:'Gangs up',d:'Pounces harder when other mice help.',reach:118,rest:4.2},
rat:{w:'Wallops',d:'Slow, but one hit goes a long way.',reach:104,rest:6},
hamster:{w:'Rolls',d:'Rolls over a whole row of bugs.',reach:215,rest:7},
molerat:{w:'Pops up',d:'Digs under a bug, and up it goes.',reach:185,rest:5.6},
gerbil:{w:'Kicks',d:'Kicks everybody who comes near.',reach:82,rest:5.2},
guinea:{w:'Whistles',d:'Bugs freeze, and friends are ready at once.',reach:140,rest:8},
squirrel:{w:'Throws',d:'Throws acorns a long way.',reach:290,rest:3.4},
chipmunk:{w:'Fetches',d:'Runs up to thieves and takes it all back.',reach:225,rest:4.6},
muskrat:{w:'Hugs',d:'Holds on to a bug, and won’t let go.',reach:112,rest:6.5},
beaver:{w:'Slaps',d:'One tail slap, and the floor jumps.',reach:125,rest:6.5}};
const trickOf=k=>TRICK[k]||TRICK.mouse;
// How far they are, kept forever: 0 has seen nothing, 1 saw Dot do it, 2 has tried, 3 can do it (cat ears), and BEST does it like Dot (a red scarf too). After that every good pounce they see, on two bugs or more, is one step, but only one a night: they have to sleep on it
const BEST=7,slow=p=>p.l<3?1:2.8-(p.l-3)*.46,might=p=>.36+Math.min(4,p.l-3)*.12;
// ---------- The bugs. nerve = how much fuss before it runs off. want = what it is after, best first ----------
const BUG={ant:{nerve:3,v:60,want:['food','book']},silver:{nerve:2,v:80,want:['book','food']},spider:{nerve:6,v:50,climbs:1,want:['pal','food']},centi:{nerve:10,v:38,heavy:1,want:['thing','food']},big:{nerve:16,v:35,heavy:1,climbs:1,want:['pal','food']},snake:{nerve:30,v:30,heavy:1,climbs:1,want:['food']}};
// ---------- What stands on the floor. r = room it takes. flat = bugs walk over it. cost = scrap. A level brings the ones without a cost ----------
const T={
house:{r:38,cost:8,up:4,max:6,hp:5},lamp:{r:13,cost:4,up:1,max:8},flowers:{r:15,cost:2,flat:1,max:14},
statue:{r:26,cost:30,up:30,max:3},
caps:{r:16,cost:4,up:1,max:5,junk:1,wall:58,hp:4},spring:{r:44,cost:8,up:5,max:3,junk:1,flat:1,hp:5},hose:{r:22,cost:7,up:4,max:3,junk:1,hp:5},horn:{r:26,cost:9,up:5,max:2,junk:1,hp:5},
heap:{r:34},school:{r:50},gym:{r:38},shop:{r:42},tower:{r:24},perch:{r:20},kitchen:{r:40},pond:{r:52},den:{r:36},goose:{r:20},hen:{r:42,fixed:1},nest:{r:44,fixed:1}};
// What each finished level brings, and where it lands. The junk comes from Cousin Buck: "'Fore you go, lemme show ya one more thing"
const BRINGS={coop:[['hen',62,330],['nest',62,96],['heap',372,212],['house',498,150]],crawl:[['school',236,86],['house',498,318]],shop:[['shop',226,344]],royal:[['gym',130,214]],ted:[['spring',716,210],['caps',800,330]],feeders:[['tower',624,96],['hose',668,356]],sheshed:[['perch',400,48],['horn',760,96]],pantry:[['kitchen',290,232]],basement:[['pond',612,232]],park:[['den',392,352]],pond:[['goose',560,250]],garden:[]};
const LEVELS=Object.keys(BRINGS);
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
const have=(S,id)=>S.done.includes(id),all=(S,k)=>S.things.filter(t=>t.k===k),one=(S,k)=>S.things.find(t=>t.k===k),home=(S,p)=>S.things.find(t=>t.id===p.h),living=(S,h)=>S.folk.filter(p=>p.h===h.id);
const add=(S,k,x,y)=>{const t={id:S.ids++,k,x,y,hp:T[k].hp||9,wait:0};S.things.push(t);S.ver++;return t};
// Everybody who was caught, but has no house, sleeps in the nest boxes. Whoever had a name keeps it, and everything they learned. One of each kind looks out, the newest kind first
const asleep=S=>{const n={};for(const k of S.rodents)n[k]=(n[k]||0)+1;for(const p of S.folk)if(p.h>=0)n[p.k]--;const a=Object.entries(n).filter(e=>e[1]>0),i=a.length>3?(S.turn||0)%a.length:0;return[...a.slice(i),...a.slice(0,i)]};
const named=S=>{const used=new Set([...S.folk.map(p=>p.n),...S.gone.map(g=>g.n)]);for(let i=0;i<9999;i++)if(!used.has(i))return i};
const nameOf=n=>WHO[n%WHO.length][0]+(n<WHO.length?'':' '+['','the Second','the Third','the Fourth'][Math.floor(n/WHO.length)]),habitOf=n=>WHO[n%WHO.length][1];
function make(save,rand=Math.random){const w=save.town,S={rand,ids:1,ver:0,t:0,phase:'day',done:save.done.filter(k=>BRINGS[k]),party:save.done.includes('finale'),rodents:[...save.rodents],things:[],folk:[],gone:[],nights:w?.nights||0,food:w?.food??6,scrap:w?.scrap||0,books:w?.books||0,stolen:w?.stolen||0,best:w?.best||0,safe:w?.safe||0,seen:[...w?.seen||[]],told:[...w?.told||[]],foes:[],ev:[],news:[],dot:{x:455,y:262,st:'sit',t:0,rest:0,dir:1},seed:(save.g||0)*97+(w?.nights||0)*31+(w?.tries||0)*7,tries:w?.tries||0};
  if(w){for(const[k,x,y]of w.things)if(T[k])add(S,k,x,y);const ids=S.things.map(t=>t.id);w.folk.forEach(([k,n,l,h])=>S.folk.push(pal(k,n,l,ids[h]??-1)));S.gone=w.gone.map(([k,n])=>({k,n}))}
  // The list of who was caught is the truth: nobody can live here who is not on it
  const left=[...S.rodents];S.folk=S.folk.filter(p=>{const i=left.indexOf(p.k);if(i<0)return false;left.splice(i,1);return true});
  for(const id of LEVELS)if(have(S,id)&&!S.seen.includes(id)){S.seen.push(id);S.news.push(id);if(id!=='coop'){S.food+=5;const n=id==='ted'?20:10;S.scrap+=n;S.found=(S.found||0)+n}if(id==='crawl')S.books=3;else if(S.books||have(S,'crawl'))S.books++;for(const[k,x,y]of BRINGS[id]){const t=add(S,k,x,y);if(T[k].fixed)continue;[t.x,t.y]=free(S,t,x,y)||[x,y]}}
  // The very first night starts with three rodents who already have a home
  if(S.news.includes('coop'))for(let i=0;i<BEDS;i++)moveIn(S,null,all(S,'house')[0]);
  S.plan=plan(S);for(const p of S.folk)stand(S,p);return S}
const pal=(k,n,l,h)=>({k,n,l,h,x:0,y:0,st:'stand',wait:0,dir:1});
// What goes into the save. Houses are remembered by their place in the list of things
const pack=S=>({nights:S.nights,food:S.food,scrap:S.scrap,books:S.books,stolen:S.stolen,best:S.best,safe:S.safe,tries:S.tries,seen:S.seen,told:S.told,things:S.things.map(t=>[t.k,Math.round(t.x),Math.round(t.y)]),folk:S.folk.map(p=>[p.k,p.n,p.l,S.things.findIndex(t=>t.id===p.h)]),gone:S.gone.map(g=>[g.k,g.n])});
// ---------- The day ----------
const spanOf=t=>T[t.k].wall?{x0:t.x-14,x1:t.x+14,y0:t.y-T.caps.wall,y1:t.y+T.caps.wall}:{x0:t.x-T[t.k].r,x1:t.x+T[t.k].r,y0:t.y-T[t.k].r*.82,y1:t.y+T[t.k].r*.82};
const overlap=(a,b)=>a.x0<b.x1&&b.x0<a.x1&&a.y0<b.y1&&b.y0<a.y1;
function fits(S,t,x,y){const q=spanOf({...t,x,y});return q.x0>=8&&q.x1<=L-50&&q.y0>=2&&q.y1<=D-2&&!S.things.some(o=>o!==t&&o.id!==t.id&&overlap(q,spanOf(o)))}
// The nearest place where it fits, so that "it doesn't fit there" is never said
function free(S,t,x,y,max=420){for(let r=0;r<=max;r+=9)for(let a=0;a<(r?20:1);a++){const u=x+Math.cos(a*Math.PI/10)*r,v=y+Math.sin(a*Math.PI/10)*r;if(fits(S,t,u,v))return[u,v]}return null}
const price=(S,k)=>T[k].cost+(T[k].up||0)*Math.max(0,all(S,k).length-(k==='house'?2:0));
// Carpenter opens the shop. Buck's junk can be bought once he has shown it
const SHOWN={statue:'pantry',spring:'ted',caps:'ted',hose:'feeders',horn:'sheshed'};
const shelf=S=>have(S,'shop')?['house','lamp','flowers','spring','caps','hose','horn','statue'].filter(k=>!SHOWN[k]||have(S,SHOWN[k])):[];
const left=(S,k)=>T[k].max-all(S,k).length,can=(S,k)=>left(S,k)>0&&S.scrap>=price(S,k);
function buy(S,k,x,y){if(!shelf(S).includes(k)||!can(S,k))return null;const at=free(S,{k,id:0},x,y,90);if(!at)return null;S.scrap-=price(S,k);return add(S,k,...at)}
function move(S,t,x,y){if(T[t.k].fixed)return false;const at=free(S,t,x,y,120);if(!at)return false;[t.x,t.y]=at;S.ver++;for(const p of living(S,t))p.go=null;return true}
// Three places in front of each house, on the side the bugs come from
const post=(S,p)=>{const h=home(S,p);if(!h)return{x:120,y:110};const i=living(S,h).indexOf(p),[a,b]=[[62,6],[44,-44],[44,50]][i]||[62,0];return{x:h.x+a,y:clamp(h.y+b,14,D-12)}};
const stand=(S,p)=>{Object.assign(p,post(S,p),{st:'stand',wait:0,dir:1})};
// p moves into a house. p=null: the next one out of the nest boxes, who gets a name. If the house is full, somebody changes places
function moveIn(S,p,h,kind){if(!h||h.k!=='house')return null;let fresh=0;if(!p){const w=asleep(S);if(!w.length)return null;const k=w.some(e=>e[0]===kind)?kind:w[0][0];p=S.folk.filter(q=>q.h<0&&q.k===k).sort((a,b)=>b.l-a.l)[0];if(!p)S.folk.push(p=pal(k,named(S),0,-1));p.x=one(S,'nest')?.x||80;p.y=(one(S,'nest')?.y||90)+50;p.st='stand';fresh=1}
  if(p.h===h.id)return p;const there=living(S,h);if(there.length>=BEDS){const q=there[there.length-1];if(p.h<0||fresh){q.h=-1}else q.h=p.h;q.go=null}p.h=h.id;p.go=null;S.ev.push(['home',p]);return p}
// Somebody new gets a welcome dinner. Whoever lived here before does not need another one
const DINNER=2,stranger=(S,k)=>!S.folk.some(p=>p.h<0&&p.k===k);
function welcome(S,h,kind){const w=asleep(S);if(!w.length)return null;const k=w.some(e=>e[0]===kind)?kind:((S.food<DINNER&&w.find(e=>!stranger(S,e[0])))||w[0])[0],pay=stranger(S,k)?DINNER:0;if(S.food<pay)return null;const p=moveIn(S,null,h,k);if(p)S.food-=pay;return p}
const toBed=(S,p)=>{p.h=-1;p.go=null};
// Playful days: everybody walks to some work, does it for a while, and walks on
function errand(S,p){const jobs=S.things.filter(t=>['heap','school','gym','shop','kitchen','den','pond','flowers','tower','statue'].includes(t.k)),t=S.rand()<.72&&jobs.length?jobs[Math.floor(S.rand()*jobs.length)]:home(S,p);if(!t)return{x:130,y:120,t:9};const r=T[t.k].r+16,a=.35+S.rand()*2.4;return{x:clamp(t.x+Math.cos(a)*r,16,L-70),y:clamp(t.y+Math.sin(a)*r*.9,14,D-12),t:4+S.rand()*6,at:t.k}}
const toward=(o,x,y,d)=>{const l=hyp(x-o.x,y-o.y);if(l<=d){o.x=x;o.y=y;return true}o.x+=(x-o.x)/l*d;o.y+=(y-o.y)/l*d;if(Math.abs(x-o.x)>2)o.dir=x>o.x?1:-1;return false};
// By day Dot plays with a ball of wool, wherever you tap. Whoever is near comes running and tries it too. Only for fun: the lessons are at night
function play(S,x,y){const c=S.dot;if(S.phase!=='day'||c.st==='leap')return false;x=clamp(x,30,L-90);y=clamp(y,24,D-24);Object.assign(c,{st:'leap',t:0,x0:c.x,y0:c.y,tx:x,ty:y});S.wool={x,y,x0:x,y0:y,tx:x,ty:y,t:1,left:9};S.ev.push(['leap',c]);return true}
function kick(S,x,y,far=130){const w=S.wool;if(!w)return;const a=Math.atan2(w.y-y,w.x-x)+(S.rand()-.5)*1.4;w.x0=w.x;w.y0=w.y;w.tx=clamp(w.x+Math.cos(a)*far,26,L-80);w.ty=clamp(w.y+Math.sin(a)*far*.8,20,D-20);w.t=0;w.left=Math.max(w.left,5)}
function playStep(S,dt){const c=S.dot,w=S.wool;if(c.st==='leap'){c.t+=dt;const k=Math.min(1,c.t/START);c.x=c.x0+(c.tx-c.x0)*k;c.y=c.y0+(c.ty-c.y0)*k;if(k>=1){c.st='sit';S.ev.push(['wool',c]);kick(S,c.x-20,c.y);if(w)S.folk.filter(p=>p.h>=0&&!p.held&&p.st!=='down'&&far(p,c)<260).sort((a,b)=>far(a,c)-far(b,c)).slice(0,5).forEach((p,i)=>{p.go={x:clamp(w.tx+Math.cos(i*1.3)*30,16,L-70),y:clamp(w.ty+Math.sin(i*1.3)*26,14,D-12),t:0,wool:1};p.st='walk';p.cheer=.3})}}
  if(!w)return;if(w.t<1){w.t=Math.min(1,w.t+dt*1.7);const k=1-(1-w.t)**2;w.x=w.x0+(w.tx-w.x0)*k;w.y=w.y0+(w.ty-w.y0)*k}if((w.left-=dt)<0)S.wool=null}
function dayStep(S,dt){playStep(S,dt);for(const p of S.folk){if(p.held||p.h<0)continue;
    if(p.st==='go'){if((p.t+=dt)>.26){p.go=null;if(p.l>=3){p.st='walk';S.ev.push(['trick',p]);if(S.wool&&far(p,S.wool)<90)kick(S,p.x,p.y,90+might(p)*60)}else{p.st='down';p.down=1.1;S.ev.push(['flop',p])}}continue}
    if(p.st==='down'){if((p.down-=dt)<=0){p.st='walk';p.go=null}continue}
    if(p.go?.wool&&p.st==='work'){p.st='go';p.t=0;continue}
    if(!p.go){p.go=errand(S,p);p.st='walk'}if(p.st==='walk'){if(toward(p,p.go.x,p.go.y,(p.go.wool?130:58)*dt)){p.st='work';p.busy=p.go.t}}else if((p.busy-=dt)<0)p.go=null}
  const c=S.dot;if(c.rest>0)c.rest-=dt}
// ---------- Tonight ----------
// Which gangs come, and where. Chosen in the morning, so that the day can show it. Without a school there are no silverfish
function plan(S){const r=dice(S.seed+5),n=Math.min(S.nights,NIGHTS.length-1),out=[];for(const[t,k0,m]of NIGHTS[n]){let k=k0==='silver'&&!one(S,'school')?'ant':k0,y=0;for(let i=0;i<30;i++){y=DOOR[0]+24+r()*(DOOR[1]-DOOR[0]-48);if(!out.some(g=>Math.abs(g.t-t)<7&&Math.abs(g.y-y)<80))break}
    // The first night comes straight past the only house
    if(!S.nights){const h=all(S,'house')[0];y=clamp((h?.y??180)+[22,48,-30][out.length%3],DOOR[0]+24,DOOR[1]-24)}out.push({t,k,n:m,y})}return out}
const real=S=>S.nights<S.done.length;
// practice: nothing can be lost, but what they learn, they keep
function nightfall(S,practice=!real(S)){Object.assign(S,{phase:'night',practice,wool:null,start:{food:S.food,books:S.books,stolen:S.stolen},nt:0,foes:[],balls:[],ev:[],taken:null,lostOne:0,late:0,light:0,egg:S.nights>0?1:0,played:0,total:S.plan.reduce((n,g)=>n+g.n,0),score:{light:0,town:0,dot:0,junk:0,food:0,books:0,back:0,saved:0,wonBack:0,learned:[],lost:[]}});S.queue=S.plan.flatMap((g,j)=>Array.from({length:g.n},(_,i)=>({at:g.t+3+i*(g.k==='ant'?.62:g.k==='silver'?.55:1.2),k:g.k,y:clamp(g.y+(i%2?1:-1)*(g.k==='ant'?15:24),DOOR[0]+14,DOOR[1]-14),g:j}))).sort((a,b)=>a.at-b.at);
  // A stolen book comes back in somebody's arms, being read
  if(S.stolen&&!practice){S.queue.push({at:9,k:'silver',y:D*.4+S.rand()*D*.2,reads:1});S.queue.sort((a,b)=>a.at-b.at);S.total++}
  for(const t of S.things){t.hp=T[t.k].hp||9;t.wait=0;t.held=0;t.on=0}for(const p of S.folk){stand(S,p);p.held=0;p.down=0;p.slept=0;p.did=1}Object.assign(S.dot,{st:'sit',rest:0,t:0,next:null});walls(S);S.ver++}
// Lines of hubcaps that touch become one long line
function walls(S){const w=all(S,'caps').filter(t=>t.hp>0).map(t=>({x:t.x,y0:t.y-T.caps.wall,y1:t.y+T.caps.wall,of:[t]})).sort((a,b)=>a.y0-b.y0);S.walls=[];for(const a of w){const b=S.walls.find(b=>Math.abs(b.x-a.x)<44&&a.y0<b.y1+22);if(b){b.y1=Math.max(b.y1,a.y1);b.of.push(...a.of)}else S.walls.push(a)}}
const awake=(S,p)=>S.phase==='night'&&p.h>=0&&p.st!=='taken'&&home(S,p)?.hp>0;
const wet=(S,o)=>S.things.some(t=>t.k==='hose'&&t.hp>0&&o.x>t.x-6&&o.x<t.x+250&&Math.abs(o.y-t.y)<36);
// A bug is thrown. d = how far, hit = how much nerve it costs, by = who did it. Over the grass is out
function shove(S,f,dx,dy,d,hit,by,up=1){if(f.st==='gone'||f.st==='flee')return;f.by=by;const B=BUG[f.k],soaked=wet(S,f);if(B.heavy&&!soaked)d*=.34;if(soaked)d*=1.7;d*=by==='town'&&one(S,'gym')?1.25:1;const l=hyp(dx,dy)||1;let x=f.x+dx/l*d,y=clamp(f.y+dy/l*d,12,D-12);
  // A thrown bug bounces off hubcaps
  if(!f.fly)for(const w of S.walls)if((f.x-w.x)*(x-w.x)<0){const q=f.y+(y-f.y)*(w.x-f.x)/(x-f.x);if(q>w.y0-8&&q<w.y1+8){const s=Math.sign(x-f.x);x=w.x-s*Math.min(70,18+Math.abs(x-w.x)*.4);y=q;hit+=1.2;f.bong=1;S.ev.push(['bong',{x:w.x,y:q}])}}
  loot(S,f);f.nerve-=hit;f.sits=0;f.fly={x0:f.x,y0:f.y,x,y,t:0,d:clamp(d/420,.28,.75),up,hitting:[]};f.stun=Math.max(f.stun,.55);S.ev.push(['hit',f])}
// It lets go of whatever it carries
function loot(S,f){if(f.has==='food'){S.food++;S.score.food--;S.score.back++;S.ev.push(['back','food',f])}if(f.has==='book'){S.books++;if(f.reads){S.stolen--;S.score.wonBack++;S.ev.push(['wonback',f])}else{S.score.books--;S.score.back++;S.ev.push(['back','book',f])}}if(f.has==='pal'){const p=f.pal;Object.assign(p,{x:f.x,y:f.y,st:'back',wait:1});S.taken=null;S.score.saved++;S.ev.push(['saved',p,f])}if(f.grab)f.grab=0;f.has='';f.pal=null;f.reads=0}
const out=(S,f)=>{if(f.st==='gone')return;f.st='gone';if(!f.has){S.score[f.by==='dot'||f.by==='egg'?'dot':f.by==='town'?'town':f.by==='light'?'light':'junk']++;S.ev.push(['out',f])}};
// ---------- Dot ----------
// He leaps wherever you tap. A tap just before he is ready is remembered
function pounce(S,x,y){const c=S.dot;x=clamp(x,16,L-14);y=clamp(y,10,D-8);if(S.phase!=='night')return false;if(c.st==='leap'||c.rest>1.2){S.ev.push(['notyet',{x,y}]);return false}if(c.rest>0){c.next=[x,y];return true}Object.assign(c,{st:'leap',t:0,x0:c.x,y0:c.y,tx:x,ty:y,dir:x<c.x-4?-1:x>c.x+4?1:c.dir});S.ev.push(['leap',c]);return true}
const inSight=(S,p,x,y)=>hyp(p.x-x,p.y-y)<SEE+(S.things.some(t=>t.k==='lamp'&&far(t,p)<LIGHT)?50:0)+(S.nights?0:50);// On the very first night the whole class is watching
function dotStep(S,dt){const c=S.dot;if(c.rest>0&&(c.rest-=dt)<=0){S.ev.push(['ready',c]);if(c.next){const n=c.next;c.next=null;pounce(S,...n)}}if(c.st==='land'&&(c.t+=dt)>.5)c.st='sit';if(c.st!=='leap')return;c.t+=dt;const k=Math.min(1,c.t/START);c.x=c.x0+(c.tx-c.x0)*k;c.y=c.y0+(c.ty-c.y0)*k;if(k<1)return;
  Object.assign(c,{st:'land',t:0,rest:REST-(one(S,'kitchen')?.6:0)});// He bowls them away from himself, so it pays to land on the town's side of them
  const got=S.foes.filter(f=>f.st!=='gone'&&f.st!=='flee'&&!f.fly&&far(f,c)<LAND);for(const f of got)shove(S,f,(f.x-c.x)/LAND+.3,(f.y-c.y)/LAND*.8,120,1.5,'dot');S.ev.push(['pow',c,got.length]);
  // A good aim is worth more than patience
  if(got.length>=3){c.rest=1;S.ev.push(['again',c])}
  // Whoever sees it land on somebody tries it too, clumsily. Seeing it once more after a try, they have it for good
  if(got.length)for(const p of S.folk)if(awake(S,p)&&p.st!=='down'&&inSight(S,p,c.x,c.y)){if(!p.l){p.l=1;p.wait=1.1;S.ev.push(['ooh',p])}else if(p.l>1&&p.l<BEST&&p.did&&(p.l<3||got.length>1&&!p.slept)){p.did=0;if(p.l>2)p.slept=1;p.l++;p.wait=Math.min(p.wait,1);if(p.l===3||p.l===BEST){S.score.learned.push(p.n);S.ev.push(['learned',p])}else S.ev.push(['aha',p])}}}
// ---------- What the rodents do ----------
const bugsNear=(S,o,r)=>S.foes.filter(f=>f.st!=='gone'&&f.st!=='flee'&&!f.fly&&!f.enter&&far(f,o)<r);
function palStep(S,p,dt){if(!awake(S,p)||p.st==='taken')return;p.wait-=dt;const P=trickOf(p.k),at=post(S,p);
  if(p.st==='down'){if((p.down-=dt)<=0)p.st='back';return}
  if(p.st==='away')return;
  if(p.st==='back'){if(toward(p,at.x,at.y,105*dt)){p.st='stand';p.dir=1}return}
  if(p.st==='go'){p.t+=dt;const k=Math.min(1,p.t/.26);p.x=p.x0+(p.tx-p.x0)*k;p.y=p.y0+(p.ty-p.y0)*k;if(k>=1)land(S,p);return}
  const a=bugsNear(S,p,P.reach).sort((a,b)=>(b.has?1:0)-(a.has?1:0)||far(a,p)-far(b,p)),f=a[0];p.scared=!p.l&&f&&far(f,p)<100;
  if(p.st==='wind'){if((p.t+=dt)>(p.l<3?.75:.36)){if(!f){p.st='stand';return}const g=a.includes(p.aim)?p.aim:f;start(S,p,g)}return}
  if(p.l&&p.wait<=0&&f){p.st='wind';p.t=0;p.aim=f;p.dir=f.x<p.x?-1:1}}
// Three of the kinds send something instead of jumping
function start(S,p,f){p.wait=trickOf(p.k).rest*slow(p);if(p.l>2)p.did=1;p.dir=f.x<p.x?-1:1;const l=far(f,p)||1,u=(f.x-p.x)/l,v=(f.y-p.y)/l;if(p.l>=3){
    if(p.k==='squirrel'){S.balls.push({k:'acorn',x:p.x,y:p.y,u,v,f,v0:430,d:l+30,p});p.st='stand';S.ev.push(['throw',p]);return}
    if(p.k==='hamster'){S.balls.push({k:'roll',x:p.x,y:p.y,u,v,v0:340,d:Math.max(230,l+110),p,hit:[]});p.st='away';S.ev.push(['roll',p]);return}
    if(p.k==='gerbil'||p.k==='guinea'||p.k==='beaver'){p.st='go';Object.assign(p,{t:0,x0:p.x,y0:p.y,tx:p.x+(p.k==='gerbil'?u*20:0),ty:p.y,f});return}}
  Object.assign(p,{st:'go',t:0,x0:p.x,y0:p.y,tx:f.x-u*14,ty:f.y-v*14,f});S.ev.push(['jump',p])}
function land(S,p){const f=p.f,near=f&&f.st!=='gone'&&f.st!=='flee'&&!f.fly&&far(f,p)<48;p.st='back';
  // Until they have seen it a second time, it is a belly flop
  if(p.l<3){if(near){f.stun=Math.max(f.stun,1.1);f.nerve-=.5;if(f.has||f.grab)loot(S,f);p.l=2;p.did=1;p.wait=3.4;S.ev.push(['flop',p]);if(f.nerve<=0){f.by='town';run(S,f)}}else p.wait=1;p.st='down';p.down=1.1;return}
  p.did=1;S.ev.push(['trick',p]);const m=might(p),push=(g,d,h)=>shove(S,g,1,(g.y-p.y)/160,d*m,h*m,'town'),round=(o,r)=>bugsNear(S,o,r);
  if(p.k==='gerbil'){for(const g of round(p,88))push(g,120,1.3);return}
  if(p.k==='beaver'){for(const g of round(p,130))shove(S,g,1,0,(BUG[g.k].heavy?330:120)*m,1.6*m,'town');return}
  if(p.k==='guinea'){for(const g of round(p,155))g.stun=Math.max(g.stun,1.5);for(const q of S.folk)if(q!==p&&q.k!=='guinea'&&far(p,q)<175)q.wait=Math.min(q.wait,.1);return}
  if(!near)return;
  if(p.k==='rat')push(f,210,2.6);else if(p.k==='molerat')for(const g of round(p,44))push(g,130,1.6);
  else if(p.k==='chipmunk'){if(f.has)loot(S,f);push(f,55,1)}
  else if(p.k==='muskrat'){if(f.has||f.grab)loot(S,f);f.stun=Math.max(f.stun,3.4);f.nerve-=1.2;f.by='town';f.hug=p;p.st='down';p.down=2.6;if(f.nerve<=0)run(S,f)}
  else{const pals=Math.min(2,S.folk.filter(q=>q!==p&&q.k===p.k&&q.l>=3&&awake(S,q)&&far(q,p)<150).length);push(f,75+pals*32,1.1+pals*.5)}}
// Acorns, rolling hamsters and Bessie's egg
function ballStep(S,b,dt){const m=b.v0*dt;b.x+=b.u*m;b.y+=b.v*m;b.d-=m;b.t=(b.t||0)+dt;if(b.k==='acorn'){if(far(b,b.f)<20||b.d<=0){if(b.d>0&&!b.f.fly&&b.f.st!=='gone'&&b.f.st!=='flee')shove(S,b.f,b.u,b.v*.3,30,.9*might(b.p),'town',.3);b.end=1}return}
  for(const f of bugsNear(S,b,b.k==='egg'?42:32))if(!b.hit.includes(f)){b.hit.push(f);if(b.k==='egg')shove(S,f,1,(f.y-b.y)/50,170,2.4,'egg');else shove(S,f,Math.max(.5,b.u),b.v*.5+(f.y-b.y)/60,110*might(b.p),1.5*might(b.p),'town')}
  if(b.k==='roll')b.y=clamp(b.y,10,D-10);if(b.d<=0||b.k==='roll'&&b.x>L-24){b.end=1;if(b.p&&b.p.st==='away'){Object.assign(b.p,{x:clamp(b.x,10,L-30),y:b.y,st:'back'})}}}
// Once a night Bessie lays an egg, and it rolls after the worst of them
function layEgg(S){if(!S.egg||S.phase!=='night')return false;const h=one(S,'hen');if(!h)return false;S.egg=0;const a=S.foes.filter(f=>f.st!=='gone'&&f.st!=='flee'&&f.x<L-20),to=a.find(f=>f.has==='pal')||a.find(f=>f.has)||a.sort((a,b)=>a.x-b.x)[0]||{x:L,y:h.y},l=far(to,h)||1;S.balls.push({k:'egg',x:h.x+30,y:h.y,u:Math.max(.4,(to.x-h.x)/l),v:(to.y-h.y)/l,v0:430,d:1100,hit:[]});S.ev.push(['egg',h]);return true}
// ---------- Buck's junk ----------
const onSpring=(S,t)=>S.foes.filter(f=>f.st!=='gone'&&!f.fly&&!f.enter&&far(f,t)<50);
function release(S,t,hard){t.held=0;t.on=0;const a=onSpring(S,t);if(!a.length)return 0;t.wait=7;for(const f of a)shove(S,f,1,(f.y-t.y)/200,hard?340:190,hard?2:1,'junk',1.7);S.ev.push(['boing',t,a.length,hard]);return a.length}
const hold=(S,t)=>{if(S.phase!=='night'||t.k!=='spring'||t.wait>0||t.hp<=0)return false;t.held=.001;return true};
function junkStep(S,dt){for(const t of S.things){if(t.wait>0)t.wait-=dt;if(t.hp<=0)continue;
    if(t.k==='spring'&&t.wait<=0){if(t.held){t.held+=dt;if(t.held>3)release(S,t,1)}else if(onSpring(S,t).length){t.on+=dt;if(t.on>.85)release(S,t,0)}else t.on=0}
    // The song starts by itself. Light bugs fall for it once
    if(t.k==='horn'){if(t.song>0){t.song-=dt;}const a=bugsNear(S,t,165).filter(f=>!BUG[f.k].heavy&&!f.danced&&!f.has);if(t.wait<=0&&a.length&&!(t.song>0)){t.song=5;t.wait=18;S.ev.push(['song',t])}if(t.song>1)for(const f of a){f.danced=1;f.dance=t;f.spot={x:Math.min(L-14,t.x+52+(f.id%3)*17),y:t.y-24+(f.id*13)%48}}}
    if(t.k==='kitchen'&&t.wait<=0){const h=one(S,'heap'),f=h&&bugsNear(S,h,86)[0];if(f){t.wait=5.5;t.whack=.5;shove(S,f,1,0,95,1,'town',.6);S.ev.push(['ladle',t])}}if(t.whack>0)t.whack-=dt}}
// ---------- What the bugs do ----------
const goals={food:(S,f)=>S.food>0?one(S,'heap'):null,book:(S,f)=>S.books>0?one(S,'school'):null,
// Nobody is ever taken on the first two nights, never more than one a night, and never in the night after somebody was lost (or in the same one, played again)
pal:(S,f)=>S.nights<2||S.safe>=S.nights||S.taken&&S.taken!==f||S.lostOne||S.folk.filter(p=>p.h>=0).length<=BEDS?null:S.folk.filter(p=>awake(S,p)&&p.st!=='away').sort((a,b)=>far(a,f)+a.l*18-far(b,f)-b.l*18)[0],
thing:(S,f)=>(f.ate||0)>1?null:S.things.filter(t=>T[t.k].hp&&t.hp>0).sort((a,b)=>far(a,f)-far(b,f))[0]};
// The next point to walk to: around houses, and around the end of a line of hubcaps
function steer(S,f,g){const climbs=BUG[f.k].climbs;let tx=g.x,ty=g.y;if(!climbs)for(const w of S.walls){if((f.x-w.x)*(tx-w.x)>=0||w===g.wall)continue;const q=f.y+(ty-f.y)*(w.x-f.x)/(tx-f.x);if(q<w.y0-12||q>w.y1+12)continue;const ends=[w.y0-24,w.y1+24].filter(y=>y>6&&y<D-6).sort((a,b)=>Math.abs(a-f.y)+Math.abs(a-ty)*.6-Math.abs(b-f.y)-Math.abs(b-ty)*.6);if(!ends.length)return{chew:w,x:w.x+Math.sign(f.x-w.x)*20,y:f.y};tx=w.x+Math.sign(f.x-w.x)*4;ty=ends[0]}
  const dx=tx-f.x,dy=ty-f.y,d=hyp(dx,dy)||1,u=dx/d,v=dy/d;let o=null,best=1e9,side=0;for(const t of S.things){if(T[t.k].flat||T[t.k].wall||t===g)continue;const a=t.x-f.x,b=t.y-f.y,al=a*u+b*v,R=T[t.k].r+11;if(al<0||al>Math.min(d,95)||al>=best)continue;const s=a*v-b*u;if(Math.abs(s)<R){o=t;best=al;side=s}}
  if(!o)return{x:tx,y:ty};const R=T[o.k].r+17;let s=side>0?-1:1;const way=s=>({x:o.x+v*s*R,y:o.y-u*s*R}),p=way(s);return p.y<8||p.y>D-8?way(-s):p}
// The way out: to the door, then through it
const exit=f=>{const y=clamp(f.y,DOOR[0]+14,DOOR[1]-14);return Math.abs(f.y-y)>4&&f.x<L-4?{x:L-16,y}:{x:L+40,y}};
const run=(S,f)=>{loot(S,f);f.st='flee';f.stun=0;f.fly=null;f.dance=null;S.ev.push(['flee',f])};
function bugStep(S,f,dt){const B=BUG[f.k];f.t+=dt;if(f.st==='gone')return;
  if(f.fly){const q=f.fly;q.t+=dt;const k=Math.min(1,q.t/q.d);f.x=q.x0+(q.x-q.x0)*k;f.y=q.y0+(q.y-q.y0)*k;
    // Bugs are bowling balls, but one that was only bumped knocks nobody else over
    if(!q.soft&&k>.3)for(const g of S.foes)if(q.hitting.length<2&&g!==f&&!g.fly&&g.st!=='gone'&&g.st!=='flee'&&!g.enter&&!q.hitting.includes(g)&&far(f,g)<24){q.hitting.push(g);shove(S,g,q.x-q.x0,q.y-q.y0,46,.5,f.by,.5);if(g.fly)g.fly.soft=1}
    if(f.x>=L&&f.y>DOOR[0]&&f.y<DOOR[1]){out(S,f);return}const wall=f.x>L-10&&(f.y<=DOOR[0]||f.y>=DOOR[1]);if(wall)f.x=L-10;if(k>=1||wall){f.fly=null;if(f.nerve<=0){run(S,f);return}if(!wall&&wet(S,f)&&!f.slid){f.slid=1;f.fly={x0:f.x,y0:f.y,x:f.x+250,y:f.y,t:0,d:.7,up:0,hitting:[]};S.ev.push(['slide',f])}else f.slid=0}return}
  if(f.nerve<=0&&f.st!=='flee')run(S,f);
  if(f.st==='flee'){const q=exit(f);f.dir=1;toward(f,q.x,q.y,165*dt);if(f.x>L+10)out(S,f);return}
  if(f.enter){f.x-=B.v*1.1*dt;if(f.x<=L-28)f.enter=0;return}
  if(f.stun>0){f.stun-=dt;return}
  if(f.dance&&!(f.dance.song>0&&f.dance.hp>0))f.dance=null;
  if(f.dance){toward(f,f.spot.x,f.spot.y,B.v*1.3*dt);return}
  let v=B.v*f.fast*(f.has?1.1:1);if(S.things.some(t=>t.k==='pond'&&far(t,f)<145))v*=.58;if(f.k==='silver')v*=wet(S,f)?1.5:Math.sin(f.t*5+f.id)>-.35?1.25:.25;for(const t of S.things)if(t.k==='spring'&&t.held&&far(t,f)<50)v*=.3;
  // It walks in reading, turns around in the middle, and takes the book home again
  if(f.reads===1){if(toward(f,500,f.y,v*.8*dt))f.reads=2;return}
  if(f.has){// Off with it, straight to the grass. Somebody who is carried always leaves at least twelve seconds to do something
    if(f.has==='pal')v=f.pace;const q=steer(S,f,exit(f));f.dir=1;if(toward(f,q.x,q.y,v*dt)&&q.chew)chew(S,f,q.chew.of.find(t=>t.hp>0),dt);if(f.has==='pal')Object.assign(f.pal,{x:f.x,y:f.y});if(f.x>=L)away(S,f);return}
    // Epicurus has a second controller, and nobody can say no to that. Two bugs a night at most
  if(f.plays){const n=one(S,'den');if(n&&toward(f,n.x+44,n.y+26,v*dt)&&(f.plays-=dt)<=0){f.by='town';f.plays=0;run(S,f)}return}
  let g=null,w='';for(const q of B.want)if(g=goals[q](S,f)){w=q;break}if(!g){f.by=f.by||'light';if(B.want[0]==='thing'||f.t>4)run(S,f);return}
  const q=steer(S,f,g);if(q.chew){if(toward(f,q.x,q.y,v*dt))chew(S,f,q.chew.of.find(t=>t.hp>0),dt);return}
  const reach=w==='pal'?20:w==='thing'&&g.k==='caps'?24:T[g.k].r+16;if(w==='thing'&&g.k==='caps'?Math.abs(f.x-g.x)<26&&Math.abs(f.y-g.y)<T.caps.wall+16:far(f,g)<=reach){grab(S,f,g,w,dt);return}f.busy=0;f.grab=0;toward(f,q.x,q.y,v*dt)}
function chew(S,f,t,dt){f.chews=t;if((f.busy=(f.busy||0)+dt)<1)return;f.busy=0;t.hp--;S.ev.push(['chew',t]);if(t.hp<=0){f.ate=(f.ate||0)+1;walls(S);S.ver++;S.ev.push(['broke',t]);for(const p of S.folk)if(p.h===t.id&&p.st!=='taken')p.st='stand'}}
function grab(S,f,g,w,dt){if(w==='thing'){chew(S,f,g,dt);return}
  f.busy=(f.busy||0)+dt;if(w==='pal'){if(S.taken&&S.taken!==f)return;S.taken=f;if(!f.grab){f.grab=1;S.ev.push(['grab',g,f])}if(f.busy<1.2)return;f.busy=0;f.grab=0;f.has='pal';f.pal=g;f.pace=Math.min(34,(L-f.x)/13);g.st='taken';if(one(S,'goose')){f.stun=2.6;S.ev.push(['honk',one(S,'goose')])}S.ev.push(['taken',g,f]);return}
  if(f.busy<(f.k==='snake'?1.4:.7))return;f.busy=0;if(w==='food'){S.food--;S.score.food++;f.has='food';if(f.k==='snake'){f.ate=(f.ate||0)+1;if(f.ate<5){f.has='';return}}}else{S.books--;S.score.books++;f.has='book'}S.ev.push(['steal',f])}
// It got away with something
function away(S,f){f.st='gone';if(f.has==='pal'){const p=f.pal;S.taken=null;if(S.practice){Object.assign(p,{st:'back',x:L-40});S.ev.push(['homeagain',p])}else{S.folk.splice(S.folk.indexOf(p),1);S.rodents.splice(S.rodents.lastIndexOf(p.k),1);S.gone.push({k:p.k,n:p.n});S.lostOne=1;S.safe=S.nights+1;S.score.lost.push(p.n);S.ev.push(['lost',p])}}else{if(f.has==='book'&&!f.reads&&!S.practice)S.stolen++;S.ev.push(['gotaway',f])}f.has=''}
// ---------- One step ----------
function step(S,dt){S.t+=dt;if(S.phase!=='night'){dayStep(S,dt);return}S.nt+=dt;
  while(S.queue.length&&S.queue[0].at<=S.nt){const q=S.queue.shift(),B=BUG[q.k],f={id:S.ids++,k:q.k,x:L+30,y:q.y,st:'come',nerve:B.nerve*(1+Math.max(0,Math.min(11,S.nights)-5)*.25),fast:1+Math.min(11,S.nights)*.07+Math.max(0,Math.min(11,S.nights)-4)*.06,stun:0,t:0,dir:-1,enter:1,has:q.reads?'book':'',reads:q.reads||0};if(one(S,'den')&&S.played<2&&!B.heavy&&!q.reads&&S.nt>12+S.played*18){S.played++;f.plays=7}S.foes.push(f)}
  dotStep(S,dt);junkStep(S,dt);for(const p of S.folk)palStep(S,p,dt);for(const b of S.balls)ballStep(S,b,dt);S.balls=S.balls.filter(b=>!b.end);for(const f of S.foes)bugStep(S,f,dt);S.foes=S.foes.filter(f=>f.st!=='gone');
  // First light. Bugs with empty hands go home, so no night takes much longer than a minute
  if(!S.queue.length&&(S.late=(S.late||0)+dt)>20){if(S.light<1){S.light=1;S.ev.push(['light'])}for(const f of S.foes)if(!f.has&&!f.fly&&f.st!=='flee'&&!f.grab){f.by=f.by||'light';run(S,f)}
    // Whoever is still stuck in here much later drops everything, so that every night ends
    if(S.late>60)for(const f of S.foes)if(!f.fly&&f.st!=='flee')run(S,f)}
  if(!S.queue.length&&!S.foes.length&&S.dot.st!=='leap')dawn(S)}
// ---------- Morning ----------
// Food grows a little every day. Scrap is found by rodents who have eaten, and books give them ideas where to look
const fed=S=>Math.min(S.food,S.folk.filter(p=>p.h>=0).length);
const income=S=>3+Math.ceil(S.folk.filter(p=>p.h>=0).length/6)+(one(S,'perch')?1:0),finds=S=>2+Math.ceil(fed(S)/4)+Math.ceil(S.books/4);
function dawn(S){const s=S.score;S.phase='day';s.practice=S.practice;s.total=S.total;s.first=0;s.pay=0;s.scrap=0;S.tries++;for(const b of S.balls)if(b.p)b.p.st='back';S.balls=[];
  if(S.practice){// Once the story is over there are only practice nights, so they bring a little food and scrap too
    s.pay=S.party?3:0;s.scrap=S.party?4:0;S.scrap+=s.scrap;S.food+=Math.max(0,s.food)+s.pay;S.books+=Math.max(0,s.books)}else{s.scrap=finds(S);S.scrap+=s.scrap;s.pay=income(S);S.food+=s.pay;S.nights++;s.first=s.town>S.best&&S.best>0;S.best=Math.max(S.best,s.town)}
  for(const t of S.things){t.hp=T[t.k].hp||9;t.held=0;t.song=0}for(const p of S.folk){if(p.st==='taken'||p.st==='away'||p.st==='down')p.st='back';p.go=null;p.scared=0}S.seed=S.seed+13;S.plan=plan(S);S.ver++;S.ev.push(['dawn',s])}
return{L,D,DOOR,BEDS,REST,LAND,SEE,LIGHT,START,BEST,T,BUG,TRICK,BRINGS,LEVELS,NIGHTS,WHO,make,pack,step,pounce,play,nightfall,layEgg,hold,release,onSpring,buy,move,moveIn,welcome,fed,DINNER,toBed,free,fits,price,shelf,can,left,asleep,all,one,home,living,nameOf,habitOf,trickOf,inSight,awake,wet,post,real,have,income,plan,dice,far,goals,steer,walls}})();
if(typeof module!=='undefined')module.exports=TOWN;
