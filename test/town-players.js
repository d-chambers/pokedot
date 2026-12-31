// Simple players for Rodent Town. They only do what a finger can do: tap, hold, let go, buy and drag.
"use strict";
(()=>{const T=TOWN,CAUGHT={coop:'mouse mouse mouse mouse mouse mouse rat rat rat',crawl:'mouse mouse molerat molerat molerat rat',shop:'mouse rat rat rat hamster hamster hamster',royal:'gerbil gerbil gerbil guinea guinea guinea hamster molerat',ted:'rat rat rat mouse mouse',feeders:'squirrel squirrel squirrel squirrel chipmunk chipmunk chipmunk chipmunk',sheshed:'mouse mouse chipmunk',pantry:'mouse mouse mouse mouse mouse rat rat hamster molerat',basement:'molerat hamster rat',park:'rat rat squirrel',pond:'muskrat muskrat muskrat beaver beaver',garden:'mouse guinea gerbil'};
const alive=S=>S.foes.filter(f=>f.st!=='gone'&&f.st!=='flee'&&!f.fly&&!f.enter);
// Everywhere worth landing: on each bug, and halfway between two
function spots(S){const a=alive(S),o=a.flatMap(f=>[[f.x,f.y],[f.x-45,f.y]]);for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(T.far(a[i],a[j])<150)o.push([(a[i].x+a[j].x)/2,(a[i].y+a[j].y)/2]);return o}
const caught=(S,x,y)=>alive(S).filter(f=>(f.x-x)**2+(f.y-y)**2<(T.LAND-6)**2);
const urgent=S=>alive(S).find(f=>f.has==='pal'||f.grab)||alive(S).find(f=>f.has&&f.x>620);
// A finger is never exact
const tap=(S,x,y)=>T.pounce(S,x+(S.rand()-.5)*90,y+(S.rand()-.5)*90);
const PLAYERS={
nothing(){},
// As early as it can, and never a look at who is watching
early(S){if(S.dot.rest>0||S.dot.st==='leap')return;const u=urgent(S);if(u){tap(S,u.x+14,u.y);return}const b=spots(S).map(p=>[caught(S,...p).length,...p]).sort((a,b)=>(b[1]>760)-(a[1]>760)||b[0]-a[0]||b[1]-a[1])[0];if(b)tap(S,b[1],b[2])},
// Waits until a pupil can see it, unless something is already being carried off
teach(S){if(S.dot.rest>0||S.dot.st==='leap')return;const u=urgent(S);if(u){tap(S,u.x+14,u.y);return}const pupils=S.folk.filter(p=>(p.l<3||!p.slept)&&p.l<T.BEST&&p.did!==0&&T.awake(S,p)),near=S.foes.some(f=>f.x<560&&!f.has&&f.st==='come');
  const b=spots(S).map(p=>{const n=caught(S,...p).length,w=pupils.filter(q=>T.inSight(S,q,...p)).length;return[n+w*2.2,...p,n,w]}).sort((a,b)=>b[0]-a[0])[0];if(b&&(b[4]||!pupils.length&&b[3]>1||near))tap(S,b[1],b[2])}};
// Holds a spring until three bugs are on it, or the first is about to leave
const springs=S=>{for(const t of T.all(S,'spring')){const n=T.onSpring(S,t);if(t.held){if(n.length>=3||t.held>1.8)T.release(S,t,1)}else if(n.length&&!S.foes.some(f=>f.has==='pal'))T.hold(S,t)}};
// What gets built. style: town = houses, a lamp and some junk. houses, junk, mice = only that
const BACK=[[560,96],[590,330],[500,40],[470,390],[600,40],[620,390]],YARD=[[640,110],[640,330],[700,215],[560,390],[560,40],[760,350],[760,90]];
function build(S,style,yard=YARD){const fill=k=>{for(const h of T.all(S,'house'))while(T.living(S,h).length<T.BEDS&&T.asleep(S).length)if(!T.moveIn(S,null,h,k))break};if(style!=='empty')fill(style==='mice'?'mouse':style==='rats'?'rat':T.asleep(S)[S.nights%3]?.[0]);
  const want=style==='junk'?['spring','caps','hose','spring','horn','caps','spring','hose','horn','spring']:style==='springs'?['spring','spring','spring','spring']:style==='empty'?[]:style==='houses'||style==='mice'||style==='rats'?Array(9).fill('house'):['house','house','spring','house','lamp','horn','house','spring','house','hose','caps','lamp','house','flowers'];
  const n={};for(const k of want){n[k]=(n[k]||0)+1;const base={house:2,spring:1,caps:1,hose:1,horn:1}[k]||0;if(T.all(S,k).length>=n[k]+(T.have(S,{spring:'ted',caps:'ted',hose:'feeders',horn:'sheshed'}[k]||'crawl')?base:0))continue;if(!T.shelf(S).includes(k))continue;if(!T.can(S,k))break;const[x,y]=k==='house'?yard[(T.all(S,'house').length-2+yard.length)%yard.length]:k==='spring'?[[760,140],[770,280],[700,60]][n[k]%3]:k==='lamp'?[600,215]:k==='horn'?[700,180]:[820,n[k]%2?120:300];T.buy(S,k,x,y);if(k==='house'&&style!=='empty')fill(style==='mice'?'mouse':style==='rats'?'rat':T.asleep(S)[S.nights%3]?.[0])}}
// Plays every night in story order, and says what happened
function season(player,{style='town',seed=1,nights=12,spring=player!=='nothing',from=null}={}){const r=T.dice(seed*7919);let save=from||{done:[],rodents:[],g:seed,town:null};const log=[];for(let i=save.done.length;i<nights;i++){const id=T.LEVELS[i];save={...save,done:[...save.done,id],rodents:[...CAUGHT[id].split(' '),...save.rodents]};const S=T.make(save,r);build(S,style,player==='teach'?YARD:BACK);T.nightfall(S);let n=0;while(S.phase==='night'&&n<60*240){if(n%45===0){PLAYERS[player](S);if(spring)springs(S);if(player!=='nothing'&&S.foes.some(f=>f.has==='pal'))T.layEgg(S)}T.step(S,1/60);n++}
    const s=S.score;log.push({night:i+1,time:Math.round(n/60),total:s.total,town:s.town,dot:s.dot,junk:s.junk,food:s.food,books:s.books,lost:s.lost.length,saved:s.saved,learned:s.learned.length,folk:S.folk.filter(p=>p.h>=0).length,knows:S.folk.filter(p=>p.l>2).length,best:S.folk.filter(p=>p.l>=T.BEST).length,purse:S.food,stuck:S.phase==='night'});save={...save,town:T.pack(S),rodents:S.rodents}}return{log,save}}
globalThis.TOWNPLAY={PLAYERS,season,CAUGHT,build,springs}})();
