// 4. Raid night: junkyard defenses in three lanes, with mouse guards, and with or without Dot joining in. The raiders are bugs, and a snake
"use strict";{
const LY=[222,326,430],CX=i=>232+i*96,SHELF=92,DEF={
guard:{n:'Mouse guard',cost:4,hp:7,solid:1},wall:{n:'Hubcaps',cost:3,hp:10,solid:1},cans:{n:'Tin cans',cost:2,hp:1},spring:{n:'Spring',cost:4,hp:1},hose:{n:'Hose',cost:5,hp:4,solid:1},scare:{n:'Scarecrow',cost:4,hp:5,solid:1}};
// climbs = walks right over a hubcap wall, legs = too many to trip over cans, bite = how hard it chews
const KINDS={ant:{hp:3,v:54,s:.95,bite:1},spider:{hp:6,v:42,s:1,bite:1,climbs:1},centi:{hp:12,v:36,s:.8,bite:1,legs:1},big:{hp:18,v:26,s:.8,bite:3,climbs:1},snake:{hp:28,v:21,s:.85,bite:4}};
// how far a body stretches to each side, so a tap anywhere on it counts
const LONG={ant:10,spider:20,centi:62,big:55,snake:80};
const bug=(c,f,x,y,k,t,go,dir)=>{shade0(c,x,y,34*k);put(c,x,y,k,c=>BUGS[f](c,t,go),dir)};
const WAVES=[[[0,'ant',1],[1,'ant',1],[2,'ant',1],[7,'spider',0],[10,'ant',2],[11,'ant',2],[15,'spider',1],[17,'ant',0],[18,'ant',0]],
[[0,'centi',0],[1.5,'spider',2],[5,'ant',1],[6,'ant',1],[7,'ant',1],[11,'spider',0],[12,'centi',2],[15,'big',1],[19,'ant',2],[20,'ant',2]],
[[0,'ant',0],[1,'ant',0],[2,'ant',2],[3,'ant',2],[5,'big',0],[8,'snake',1],[11,'spider',2],[13,'centi',0],[15,'big',2],[18,'spider',0],[20,'centi',2],[22,'ant',1],[23,'ant',1]]];
const hurt=(S,r,n)=>{r.hp-=n;r.flash=.15;if(r.hp<=0&&r.st!=='flee'){if(r.book){S.books++;r.book=0;tellS(S,'Got the book back!','good')}r.st='flee';S.scrap++;ping(S,'pop')}};
MOCK.raid={n:'Raid Night',like:'Mice against bugs, with the books at stake',verb:'Defend',asks:'In a raid, should Dot fight too, or do you set things up and watch?',
how:['Bugs come from the right. They want the books on the left.','Choose a mouse guard or a defense, then tap a square. It costs scrap.','Spiders climb over hubcaps. Centipedes have too many legs to trip on tin cans.','Try it both ways: with Dot fighting, and without him.','If Dot is fighting, tap a bug and he leaps at it.','Keep at least one of five books through three waves.'],
make:r=>({r,t:0,mode:'',wave:0,on:false,wt:0,scrap:12,books:5,sel:'guard',defs:[],foes:[],drops:[],tick:0,dot:{x:150,y:LY[1],cool:0,dir:1,hit:0}}),
status:S=>S.mode?`Wave ${Math.min(3,S.wave+1)} of 3`:'Choose how to play',
buttons:S=>!S.mode?[['fight','Dot fights too',false],['watch','Set up and watch',false]]:[...Object.entries(DEF).map(([k,d])=>[k,`${d.n} <small>${d.cost}</small>`,S.sel===k,S.scrap<d.cost]),...(S.on?[]:[['go','Ready!',true]])],
press(S,k){if(k==='fight'||k==='watch'){S.mode=k;if(k==='watch')S.scrap+=16;tellS(S,'Set up your defenses, then press Ready!');return}if(k==='go'){if(!S.on){S.on=true;S.wt=0;S.next=0;ping(S,'bad');tellS(S,S.wave===2?'Hisssss... They brought a snake!':'Here they come!')}return}S.sel=k},
move(){},up(){},
down(S,x,y){if(!S.mode)return;
  if(S.mode==='fight'){const f=S.foes.filter(f=>f.st!=='flee').map(f=>[Math.hypot(Math.max(0,Math.abs(x-f.x)-LONG[f.k]),y-LY[f.l]+22),f]).sort((a,b)=>a[0]-b[0]||Math.abs(x-a[1].x)-Math.abs(x-b[1].x))[0];if(f&&f[0]<52){if(S.dot.cool<=0){S.dot.at=f[1];ping(S,'tap')}return}}
  const l=LY.findIndex(Y=>y>Y-72&&y<=Y+32),i=Math.round((x-CX(0))/96);if(l<0||i<0||i>5)return;const d=DEF[S.sel];if(S.defs.some(o=>o.l===l&&o.i===i))return;if(S.scrap<d.cost){tellS(S,'Not enough scrap yet.');return}S.scrap-=d.cost;S.defs.push({k:S.sel,l,i,x:CX(i),hp:d.hp,cool:0});ping(S,'pop')},
step(S,dt){S.t+=dt;const D=S.dot;D.cool-=dt;D.hit-=dt;
  if(D.at){const f=D.at;if(f.st==='flee'||f.gone)D.at=null;else if(toward(D,f.x-46,LY[f.l],620*dt)){D.dir=1;D.hit=.25;D.cool=1.2;D.at=null;hurt(S,f,2);f.x+=34;ping(S,'hit')}}else if(!S.on)toward(D,150,LY[1],200*dt);
  if(!S.on)return;S.wt+=dt;if((S.tick+=dt)>=(S.mode==='watch'?2.2:3.2)){S.tick=0;S.scrap++}
  const W=WAVES[S.wave];while(S.next<W.length&&W[S.next][0]<=S.wt){const[,k,l]=W[S.next++];S.foes.push({k,l,x:1000,hp:KINDS[k].hp,st:'come',stun:0,bite:0,flash:0,id:S.foes.length+S.wave*20,seen:0})}
  for(const f of S.foes){const K=KINDS[f.k];f.flash-=dt;if(f.st==='flee'||f.st==='take'){f.x+=(f.st==='flee'?190:K.v*1.1)*dt;if(f.x>1010){f.gone=1;if(f.book)tellS(S,'They got away with a book!','bad')}if(f.st==='flee')continue}
    if(f.stun>0){f.stun-=dt;if(f.st==='take')f.x-=K.v*1.1*dt;continue}
    if(f.st==='take')continue;let block=null;
    for(const d of S.defs)if(d.l===f.l&&f.x-d.x<48&&f.x-d.x>-20){
      if(d.k==='cans'){if(d.cool<=0&&!K.legs){d.cool=7;f.stun=2.6;ping(S,'hit')}}
      else if(d.k==='spring'){if(d.cool<=0&&f.x-d.x<20){d.cool=6;f.x=Math.min(980,f.x+300);f.hop=.5;hurt(S,f,1);ping(S,'boing')}}
      else if(d.k==='wall'&&K.climbs)f.up=.2;
      else{if(d.k==='scare'&&!f.seen){f.seen=1;f.stun=4.5}block=d}}
    if(f.st==='flee'||f.stun>0)continue;f.hop=Math.max(0,(f.hop||0)-dt);f.up=Math.max(0,(f.up||0)-dt);
    if(block){if((f.bite+=dt)>.8){f.bite=0;block.hp-=K.bite;ping(S,'hit')}}else f.x-=K.v*(f.up?.6:1)*dt;
    if(f.x<SHELF+44){if(S.books>0){S.books--;f.book=1;f.st='take';tellS(S,'It took a book! Stop it!','bad')}else f.st='flee'}}
  for(const d of S.defs){d.cool-=dt;if(d.k==='guard'&&d.cool<=0){const f=S.foes.find(f=>f.l===d.l&&f.st!=='flee'&&f.x-d.x<96&&f.x-d.x>-60);if(f){d.cool=.95;d.jab=.2;hurt(S,f,2);f.x+=f.st==='take'?0:10;ping(S,'hit')}}d.jab=Math.max(0,(d.jab||0)-dt);if(d.k==='hose'&&d.cool<=0){const f=S.foes.filter(f=>f.l===d.l&&f.st!=='flee'&&f.x>d.x&&f.x<950).sort((a,b)=>a.x-b.x)[0];if(f){d.cool=1.6;d.shot=[f.x,.22];hurt(S,f,1)}}if(d.shot&&(d.shot[1]-=dt)<=0)d.shot=null}
  S.defs=S.defs.filter(d=>d.hp>0);S.foes=S.foes.filter(f=>!f.gone);
  if(!S.books&&!S.foes.some(f=>f.book))S.over={won:0,text:'They took every book. Now nobody can read about cheese.'};
  else if(S.next>=W.length&&!S.foes.length){S.on=false;S.wave++;S.scrap+=6;if(S.wave>2)S.over=S.books?{won:1,text:`${S.books} of 5 books are safe. ${S.mode==='fight'?'Now try it without Dot fighting.':'Now try it with Dot fighting.'}`}:{won:0,text:'They took every book.'};else tellS(S,'You held them off! 6 more scrap.','good')}},
draw(c,S,t){coopFloor(c,120);c.fillStyle='#1d153055';c.fillRect(0,0,960,540);for(let l=0;l<3;l++)for(let i=0;i<6;i++)rr(c,CX(i)-44,LY[l]-60,88,86,8,(i+l)%2?'#fff8ea2e':'#fff8ea1a',S.on?null:'#fff8ea55',2);
  rr(c,20,140,86,316,8,'#7a4a2a',INK,4);for(let i=0;i<5;i++){rr(c,28,150+i*61,70,52,3,'#4d2d1c',null);if(i<S.books){thing(c,'book',50,200+i*61,1.35)}}
  const all=[];for(const d of S.defs)all.push([LY[d.l],()=>put(c,d.x,LY[d.l]+8,1,c=>{shade0(c,0,0,30);ART[d.k](c,t,d);if(DEF[d.k].solid&&d.hp<DEF[d.k].hp)meter(c,0,8,50,d.hp/DEF[d.k].hp)})]);
  for(const f of S.foes)all.push([LY[f.l]+1,()=>{const K=KINDS[f.k],dir=f.st==='come'?-1:1,y=LY[f.l]+10-Math.sin((f.hop||0)*6)*50-(f.up?26:0);if(f.flash>0)c.globalAlpha=.5;bug(c,f.k,f.x,y,K.s,t+f.id,!(f.stun>0),dir);if(f.stun>0)star(c,f.x+dir*20,y-64+wave(t,6,3),9,'#ffe07a');c.globalAlpha=1;if(f.book)thing(c,'book',f.x,y-44,.8);if(f.st!=='flee')meter(c,f.x,y+4,44,f.hp/K.hp,'#e0435e')}]);
  const D=S.dot;if(S.mode==='fight')all.push([D.y+2,()=>dotAt(c,D.x,D.y+12,.72,t,D.hit>0?{lean:.25,aF:[-.1,46],arc:1}:D.at?{lean:.5,lF:-.3,lB:-.8,aF:[-1.3,42],aB:[-1,40]}:{},D.dir)]);
  all.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]());for(const d of S.defs)if(d.shot)curve(c,`M${d.x+20} ${LY[d.l]-32}Q${(d.x+d.shot[0])/2} ${LY[d.l]-58} ${d.shot[0]} ${LY[d.l]-18}`,null,'#8ecdf0',7);
  card(c,14,72,132,42);thing(c,'metal',42,103,1);txt(c,String(S.scrap),80,94,24);txt(c,'scrap',118,95,14);
  if(S.mode&&!S.on){for(let l=0;l<3;l++){const g=(WAVES[S.wave]||[]).filter(w=>w[2]===l);card(c,810,LY[l]-50,134,56);[...new Set(g.map(w=>w[1]))].forEach((k,i,a)=>{const x=877+(i-(a.length-1)/2)*(a.length>3?32:42);put(c,x,LY[l]-14,({snake:.24,big:.27,centi:.23,spider:.42})[k]||.55,c=>BUGS[k](c,t,0),-1);txt(c,'×'+g.filter(w=>w[1]===k).length,x,LY[l]-4,13)})}txt(c,'Coming next',877,146,16,'#fff8ea')}}};
const ART={
guard:(c,t,d)=>{const j=d.jab?26:0;put(c,0,0,1,c=>drawRodent(c,'mouse',{t,hat:'pot'}));curve(c,`M${6+j}-16H${58+j}`,null,INK,7);curve(c,`M${6+j}-16H${58+j}`,null,'#e9c98f',3.4)},
wall:c=>{for(const x of[-14,14]){el(c,x,-24,20,24,'#b9c4d0',INK,3.4);el(c,x,-24,9,11,'#e3eaf0',INK,2.6)}},
cans:(c,t,d)=>{curve(c,'M-36-30Q0-14 36-30',null,'#fff8ea',3);for(const x of[-22,0,22])rr(c,x-7,-22+(d.cool>5?wave(t+x,22,3):0),14,18,3,x?'#e0435e':'#b9c4d0',INK,2.6)},
spring:(c,t,d)=>{const h=d.cool>0?16:38;for(let i=0;i<4;i++)el(c,0,-4-i*h/4,22,6,null,INK,6);for(let i=0;i<4;i++)el(c,0,-4-i*h/4,22,6,null,'#cfd8e2',2.6);rr(c,-28,-h-8,56,9,4,'#e9b877',INK,3)},
hose:c=>{for(const r of[22,14])el(c,-8,-16,r,r*.7,null,INK,9);for(const r of[22,14])el(c,-8,-16,r,r*.7,null,'#4f9a58',5);curve(c,'M8-22L26-34',null,INK,11);curve(c,'M8-22L26-34',null,'#ffc933',6)},
scare:c=>{curve(c,'M0 0V-60M-30-44H30',null,INK,9);curve(c,'M0 0V-60M-30-44H30',null,'#c98d4c',5);curve(c,'M-15-50H15V-12H-15Z','#4b7fb5');el(c,0,-66,13,13,'#f0d59a');for(const x of[-5,5])el(c,x,-67,2,2.4,INK,null);put(c,0,-76,.8,HATS.straw)}};
}
