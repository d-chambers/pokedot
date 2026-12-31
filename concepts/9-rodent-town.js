// 9. Rodent Town: no grid. Buildings of different sizes go anywhere they fit, food keeps the rodents alive, and every kind of bug wants something else.
// The books, Playdough's questions and the conversations come from number 8
"use strict";{
const R=MOCK.republic.helpers,{talk,nextTalk,question,own,finale,study,reading,list,say,p,face,dotPic,dots,BOOK}=R;
// What the screen shows (left, top, width, height), where things may stand, and the bugs' own hidden map of squares, 20 by 20 each
const VIEW=[0,-78,1152,648],FOOT=VIEW[1]+VIEW[3],AREA=[100,132,1050,468],C=20,W=52,H=20,X0=80,Y0=98,cx0=i=>X0+i%W*C+C/2,cy0=i=>Y0+Math.floor(i/W)*C+C/2,cellAt=(x,y)=>{const a=Math.floor((x-X0)/C),b=Math.floor((y-Y0)/C);return a<0||b<0||a>=W||b>=H?-1:b*W+a};
// The left side is a wall, and hubcaps can reach it. The right side is open: bugs come in, and get away, anywhere along it
const EDGE=Array.from({length:H-2},(_,n)=>(n+2)*W-1),onEdge=i=>i%W===W-1,DAYS=5,CAP=14,POST=22,PER=3;
// w and h = the room it takes on the floor, seats = how many rodents work there, book = the building a book gives you
const T={
burrow:{n:'Burrow',cost:3,w:88,h:46,hp:9,d:'3 beds',art:['burrow',.66]},
pantry:{n:'Pantry',cost:4,w:86,h:52,hp:9,d:'holds '+CAP+' food',art:['kitchen',.68]},
farm:{n:'Farm',cost:6,w:150,h:78,hp:12,seats:2,d:'4 food each',art:['farm',.95]},
gym:{n:'Gym',cost:5,w:80,h:46,hp:10,seats:1,book:1,art:['wheel',.62]},
shop:{n:'Workshop',cost:5,w:92,h:54,hp:10,seats:2,book:1,art:['workshop',.74]},
tower:{n:'Watchtower',cost:5,w:48,h:34,hp:8,seats:1,book:1},
school:{n:'School',w:156,h:86,hp:99,seats:3,art:['school',1.05]},
cart:{n:'scrap cart',w:88,h:36,hp:99,seats:3},basket:{n:'food cart',w:88,h:36,hp:99,seats:3},
nest:{n:'Nest boxes',w:112,h:50,hp:99},bessie:{n:'Bessie',w:104,h:50,hp:99,fixed:1},
guard:{n:'Guard',cost:0,w:34,h:22,hp:1}};
// wants = what it goes for first, and then what else if there is none of that
const KIND={ant:{n:'Ants',hp:4,v:62,s:.5,bite:1,wants:['food','books']},silver:{n:'Silverfish',hp:3,v:80,s:.6,bite:1,wants:['books','food']},centi:{n:'Centipedes',hp:12,v:46,s:.42,bite:1,wants:['walls','food','books']},spider:{n:'Spiders',hp:7,v:50,s:.6,bite:1,climbs:1,wants:['mice','food']},big:{n:'Giant spiders',hp:20,v:34,s:.638,bite:3,climbs:1,wants:['mice','food']}};
const OUT=VIEW[2]+25;
const row=(t,k,n,gap=1.2)=>Array.from({length:n},(_,i)=>[t+i*gap,k]);
const WAVES=[[...row(0,'ant',5)],[...row(0,'ant',5),...row(5,'silver',3)],[...row(0,'ant',6),...row(4,'spider',2,3),...row(9,'silver',3)],[...row(0,'centi',2,4),...row(3,'ant',7),...row(8,'spider',2,3),...row(12,'silver',4)],[...row(0,'ant',6),...row(4,'silver',4),...row(8,'big',1),...row(11,'centi',2,5),...row(16,'spider',2,3),...row(20,'ant',6)]].map(n=>n.sort((a,b)=>a[0]-b[0]));
const TOUGH=[1,1,1.1,1.1,1.15],PAWS=[3,2,2,1,0],HOME=[{mice:3,scrap:6,food:5,book:'plato'},{mice:3,scrap:7,food:5},{mice:3,scrap:7,food:6},{mice:3,scrap:9,food:6}];
const all=(S,k)=>S.ents.filter(d=>d.k===k),one=(S,k)=>S.ents.find(d=>d.k===k),works=d=>d&&d.who>0&&!(d.hp<=0),beds=S=>6+3*all(S,'burrow').length,crew=S=>S.ents.reduce((n,d)=>n+(d.who||0)+(d.k==='guard'),S.mice),room=S=>CAP*all(S,'pantry').length,larder=S=>S.phase==='night'?all(S,'pantry').reduce((n,d)=>n+d.food,0):S.food;
const hits=(a,b,m)=>Math.abs(a.x-b.x)<(T[a.k].w+(b.k?T[b.k].w:18))/2+m&&Math.abs(a.y-b.y)<(T[a.k].h+(b.k?T[b.k].h:18))/2+m;
const posts=S=>S.fences.flatMap(f=>f.p);
const fits=(S,d,x=d.x,y=d.y)=>{const q={k:d.k,x,y},{w,h}=T[d.k];return x-w/2>=AREA[0]&&x+w/2<=AREA[2]&&y-h/2>=AREA[1]&&y+h/2<=AREA[3]&&!S.ents.some(e=>e!==d&&hits(q,e,3))&&!posts(S).some(e=>hits(q,e,0))};
const add=(S,k,x,y,o={})=>{const d={k,x,y,hp:T[k].hp,who:0,cool:0,...o};S.ents.push(d);S.ver++;return d};
// ---------- Night ----------
// Which floor squares are taken, and by what
function floor(S){if(S.floorVer===S.ver)return S.floor;const g=Array(W*H).fill(null);for(const d of S.ents){if(d.k==='guard'||d.hp<=0)continue;const{w,h}=T[d.k];for(let i=0;i<W*H;i++)if(Math.abs(cx0(i)-d.x)<=w/2&&Math.abs(cy0(i)-d.y)<=h/2)g[i]=d}
  for(const f of S.fences)f.p.forEach((a,n)=>{const mark=(x,y,o)=>{const i=cellAt(x,y);if(o.hp>0&&i>=0&&!g[i])g[i]=o};mark(a.x,a.y,a);
    // A line that ends right beside a wall leaves no gap there
    if(a.y<AREA[1]+12){mark(a.x,Y0+10,a);mark(a.x,Y0+30,a)}if(a.y>AREA[3]-24){mark(a.x,AREA[3]-10,a);mark(a.x,AREA[3]+10,a)}if(a.x<X0+40)mark(X0+10,a.y,a);const b=f.p[n+1];if(b&&b.on)for(let t=1;t<8;t++)mark(a.x+(b.x-a.x)*t/8,a.y+(b.y-a.y)*t/8,t<4?a:b)});
  S.floorVer=S.ver;S.fields={};return S.floor=g}
const near=i=>{const x=i%W,y=Math.floor(i/W),o=[];for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if((a||b)&&x+a>=0&&x+a<W&&y+b>=0&&y+b<H)o.push(i+b*W+a);return o};
const WANT={food:S=>all(S,'pantry').filter(d=>d.food>0),books:S=>S.books>0?all(S,'school'):[],walls:S=>S.ents.filter(d=>['burrow','pantry','farm','gym','shop','tower'].includes(d.k)&&d.hp>0),mice:S=>[...all(S,'guard'),...(sleepers(S)?S.ents.filter(d=>d.k==='nest'||d.k==='burrow'&&d.hp>0):[])]};
const sleepers=S=>S.mice+S.ents.reduce((n,d)=>n+(d.k!=='cart'&&d.k!=='basket'?d.who||0:0),0);
const goalOf=(S,f)=>f.st==='take'?'out':(f.odd?[...KIND[f.k].wants].reverse():KIND[f.k].wants).find(w=>WANT[w](S).length);
// How far it is from everywhere to what this bug wants. Chewing through something counts as a long walk, so they go around if they can
function field(S,f,goal){const g=floor(S),key=f.k+goal;if(S.fields[key])return S.fields[key];const K=KIND[f.k],dist=Array(W*H).fill(Infinity),ends=new Map;if(goal==='out')for(const i of EDGE)ends.set(i,null);else for(const d of WANT[goal](S)){if(d.k==='guard')ends.set(cellAt(d.x,d.y),d);else{const{w,h}=T[d.k];for(let i=0;i<W*H;i++)if(Math.abs(cx0(i)-d.x)<=w/2&&Math.abs(cy0(i)-d.y)<=h/2)ends.set(i,d)}}
  const price=i=>{if(ends.has(i))return 1;const o=g[i];return!o?1:o.k==='bessie'?1e6:K.climbs&&!o.k?1.8:1+Math.max(1,Math.min(o.hp,40))/K.bite*.8*K.v/C};
  const heap=[],push=(d,i)=>{let n=heap.push([d,i])-1;while(n){const q=n-1>>1;if(heap[q][0]<=heap[n][0])break;[heap[q],heap[n]]=[heap[n],heap[q]];n=q}},pop=()=>{const top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;let n=0;for(;;){let m=n;for(const q of[2*n+1,2*n+2])if(q<heap.length&&heap[q][0]<heap[m][0])m=q;if(m===n)break;[heap[m],heap[n]]=[heap[n],heap[m]];n=m}}return top};
  for(const i of ends.keys()){dist[i]=0;push(0,i)}while(heap.length){const[d,u]=pop();if(d>dist[u])continue;const c=price(u);for(const v of near(u))if(open(g,v,u)){const n=d+c*(Math.abs(v-u)===1||Math.abs(v-u)===W?1:1.414);if(n<dist[v]){dist[v]=n;push(n,v)}}}
  return S.fields[key]={dist,price,ends}}
// Slipping diagonally between two things is not allowed
const open=(g,a,b)=>{const dx=b%W-a%W,dy=(b-a-dx)/W;return!dx||!dy||!g[a+dx]&&!g[a+dy*W]};
const hurt=(S,f,n)=>{if(f.st==='flee')return;f.hp-=n;f.flash=.15;if(f.hp<=0)drop(S,f)};
const drop=(S,f)=>{if(f.food){const d=all(S,'pantry').sort((a,b)=>a.food-b.food)[0];d.food+=f.food;S.ver++;tellS(S,'Got the food back!','good')}if(f.book){S.books++;S.ver++;tellS(S,'Got the book back!','good')}if(f.mouse){S.mice++;S.took--;S.ver++;tellS(S,'Rescued!','good')}f.food=f.book=f.mouse=0;f.st='flee';f.t=0;ping(S,'pop')};
// One rodent leaves: somebody without a job first
const leave=(S,out)=>{if(S.mice>0){S.mice--;return true}const d=S.ents.filter(d=>d.who>0&&(out||d.k!=='cart'&&d.k!=='basket')).sort((a,b)=>b.who-a.who)[0];if(d){d.who--;return true}const i=out?S.ents.findIndex(d=>d.k==='guard'):-1;if(i<0)return false;S.ents.splice(i,1);S.ver++;return true};
function grab(S,f,d){if(d.k==='guard'&&S.said.ant==='no'&&!d.shook){d.shook=1;f.stun=1.5;ping(S,'hit');return}f.st='take';if(d.k==='pantry'){f.food=Math.min(2,d.food);d.food-=f.food;S.ver++;tellS(S,'They are taking the food!','bad')}else if(d.k==='school'){f.book=1;S.books--;S.ver++;tellS(S,'It took a book!','bad')}else{if(d.k==='guard'){S.ents.splice(S.ents.indexOf(d),1);S.ver++}else if(!leave(S,false)){f.st='come';S.ver++;return}f.mouse=1;S.took++;S.ver++;tellS(S,'It’s carrying somebody off! Stop it!','bad')}}
const chew=(S,f,o,dt)=>{if((f.chew+=dt)<.8)return;f.chew=0;o.hp-=KIND[f.k].bite;ping(S,'hit');if(o.hp<=0){S.ver++;if(o.k){S.broken++;if(o.food)o.food-=Math.min(3,o.food);tellS(S,`They broke the ${T[o.k].n.toLowerCase()}!`,'bad')}if(f.k==='centi'&&o.k&&++f.ate>1)drop(S,f)}};
function tick(S,dt){S.nt+=dt;const N=S.waves[S.night],D=S.dot,F=TOUGH[S.night];
  while(S.next<N.length&&N[S.next][0]<=S.nt){const[,k]=N[S.next],c=EDGE[Math.floor(S.r()*EDGE.length)];S.foes.push({k,c,to:-1,x:OUT,y:cy0(c),enter:1,hp:KIND[k].hp*F,max:KIND[k].hp*F,st:'come',stun:0,chew:0,ate:0,flash:0,t:0,dir:-1,id:S.next,odd:k==='ant'&&S.next%5===4});S.next++}
  if(D.st==='go'){if(toward(D,D.tx,D.ty,900*dt)){D.st='done';D.t=.4;ping(S,'boing');for(const f of S.foes)if(f.st!=='flee'&&far(f.x,f.y,D.x,D.y)<92){f.stun=1.6;hurt(S,f,5)}}}else if((D.t-=dt)<0&&D.st==='done'&&S.paws>0)D.st='nap';
  for(const f of S.foes){const K=KIND[f.k];f.flash-=dt;f.t+=dt;if(f.st==='flee'){f.x-=f.dir*150*dt;if(f.t>1)f.gone=1;continue}if(f.stun>0){f.stun-=dt;continue}const v=K.v*(S.web?.8:1);
    if(f.out){f.dir=1;if((f.x+=v*dt)>=OUT){f.gone=1;if(f.mouse)S.lost++}continue}
    if(f.enter){if(toward(f,cx0(f.c),cy0(f.c),v*dt))f.enter=0;continue}
    if(f.to<0||f.ver!==S.ver){const goal=goalOf(S,f);if(!goal){drop(S,f);continue}const g=floor(S),m=field(S,f,goal);f.ver=S.ver;
      const at=f.st==='come'&&m.ends.get(f.c);if(at){grab(S,f,at);f.to=-1;continue}if(f.st==='take'&&onEdge(f.c)){f.out=1;continue}
      let b=-1,q=Infinity;for(const u of near(f.c))if(open(g,f.c,u)){const d=m.dist[u]+m.price(u)*(Math.abs(u-f.c)===1||Math.abs(u-f.c)===W?1:1.414);if(d<q-1e-9||f.id%2&&Math.abs(d-q)<1e-9){q=d;b=u}}if(b<0){drop(S,f);continue}f.to=b;f.aim=m.ends.get(b)}
    const o=floor(S)[f.to];f.up=0;
    if(f.st==='come'&&f.aim&&f.aim.k!=='guard'){if(f.aim.hp>0&&goalOf(S,f)==='walls')chew(S,f,f.aim,dt);else grab(S,f,f.aim);if(f.st!=='come'||f.aim.hp<=0)f.to=-1;continue}
    if(o&&!(f.st==='take'&&onEdge(f.to))){if(K.climbs&&!o.k)f.up=1;else{f.dir=cx0(f.to)>f.x+2?1:cx0(f.to)<f.x-2?-1:f.dir;chew(S,f,o,dt);continue}}
    if(toward(f,cx0(f.to),cy0(f.to),v*(f.up?.6:1)*dt)){f.c=f.to;f.to=-1}}
  const power=works(one(S,'gym'))?4:3;for(const d of S.ents){d.cool-=dt;d.jab=Math.max(0,(d.jab||0)-dt);const g=d.k==='guard';if(d.cool>0||!g&&!(d.k==='tower'&&works(d)))continue;const f=S.foes.filter(f=>f.st!=='flee'&&!f.enter&&far(f.x,f.y,d.x,d.y)<(g?86:240)).sort((a,b)=>(b.food||b.book||b.mouse?1:0)-(a.food||a.book||a.mouse?1:0)||far(a.x,a.y,d.x,d.y)-far(b.x,b.y,d.x,d.y))[0];if(!f)continue;d.cool=g?.9:1.1;d.dir=f.x<d.x?-1:1;if(g){d.jab=.2;hurt(S,f,power);ping(S,'hit')}else{S.shots.push([d.x,d.y-60,f.x,f.y,.2]);hurt(S,f,1)}}
  for(const s of S.shots)s[4]-=dt;S.shots=S.shots.filter(s=>s[4]>0);S.foes=S.foes.filter(f=>!f.gone);if(S.next>=N.length&&!S.foes.length)dawn(S)}
// ---------- Morning ----------
const KEEP=['ents','fences','mice','scrap','food','found','read','got','said','friend','web','debt','lost'];
const save=S=>{S.kept=JSON.stringify(Object.fromEntries(KEEP.map(k=>[k,S[k]])))};
const mend=S=>{for(const d of S.ents){d.hp=T[d.k].hp;d.cool=0;d.shook=0}for(const f of S.fences)for(const a of f.p)a.hp=S.said.own==='shut'?8:4;S.ver++};
const newDay=S=>{if(S.debt){leave(S,true);S.debt=0}S.phase='day';S.books=5;S.foes=[];S.shots=[];S.tool='';S.menu=0;Object.assign(S.dot,{st:'nap',t:0});mend(S);save(S)};
const plural=(n,a,b=a+'s')=>`${n} ${n===1?a:b}`;
function dawn(S){S.food=all(S,'pantry').reduce((n,d)=>n+d.food,0);S.phase='dawn';S.shots=[];
  if(!S.books&&!S.food||!crew(S)){S.tries++;talk(S,crew(S)?'They took all the food and every book!':'They carried everybody off!',face()+say('It’s all right, Dot. We remember most of it.')+p('This night starts again, just as it was. Dot found 4 more scrap to help.'),[['ok','Try again',1]],()=>{Object.assign(S,JSON.parse(S.kept));S.scrap+=4;S.q=[]},['lost']);nextTalk(S);return}
  const out=[`${plural(S.food,'piece')} of food and ${S.books} of 5 books are safe.`],who=k=>one(S,k)?.who||0,farm=all(S,'farm').reduce((n,d)=>n+(d.hp>0?d.who*4:0),0),shop=works(one(S,'shop'))?[0,2,6][who('shop')]:0,scrap=3+who('cart')*(S.said.pile==='split'?5:3)+shop,food=who('basket')*4+farm;
  if(S.took)out.push(`<b>${plural(S.took,'rodent')} carried off.</b>`);S.scrap+=scrap;if(S.broken){const n=Math.min(S.scrap,S.broken*2);S.scrap-=n;out.push(`Mending ${plural(S.broken,'building')} took ${n} scrap.`)}
  out.push(`New: ${scrap} scrap${food?` and ${food} food`:''}.`);if(S.said.pile==='rule'){S.scrap+=4;out.push('The counting mouse saved 4 more scrap.')}if(S.said.pile==='trust'){const ok=S.r()<.7;if(ok)S.scrap+=5;out.push(ok?'Nobody took too much, so there are 5 more scrap.':'Somebody took the extra scrap. Nobody will say who.')}
  const ant=S.said.ant==='feed'?2:0,eat=crew(S)+ant;S.food+=food;const short=Math.max(0,eat-S.food);S.food=Math.max(0,S.food-eat);
  if(short){const n=Math.min(Math.ceil(short/2),crew(S)-1);for(let i=0;i<n;i++)leave(S,true);S.lost+=n;out.push(`<b>There wasn’t enough breakfast${n?`, so ${plural(n,'hungry rodent')} left`:''}.</b>`)}else out.push(`Breakfast took ${eat} food.`);
  if(S.food>room(S)){out.push(`The pantry is full, so ${S.food-room(S)} food went bad.`);S.food=room(S)}
  const old=R.sum(S.got),done=study(S,reading(S)?Math.min(who('school'),S.books):0),turned=R.sum(S.got)-old;if(turned)out.push(`The school read ${plural(turned,'page')}.`);
  const last=S.night>=DAYS-1,go=last?'OK':'Go on an adventure';talk(S,`Night ${S.night+1} is over`,`<ul>${out.map(o=>`<li>${o}</li>`).join('')}</ul>`,[['ok',done.length?'OK':go,1]]);
  done.forEach((k,i)=>talk(S,`They finished ${BOOK[k].n}!`,dotPic()+say(BOOK[k].says)+(last?'':p(`You can now build ${BOOK[k].gives}`)),[['ok',i<done.length-1?'OK':go,1]]));if(last){finale(S);return}
  const G=HOME[S.night];S.night++;S.scrap+=G.scrap;const kept=Math.max(0,Math.min(G.food,room(S)-S.food));S.food+=kept;const stay=Math.max(0,Math.min(G.mice,beds(S)-crew(S)));S.mice+=stay;if(G.book)S.found.push(G.book);
  talk(S,'Dot is back',dotPic()+p('In the real game, you would play a dungeon now.')+p(`You came home with ${G.mice} rodents, ${G.scrap} scrap, ${G.food} food${G.book?` and a book: <b>${BOOK[G.book].n}, <i>${BOOK[G.book].b}</i></b>`:''}.`)+(kept<G.food?p(`<b>Only ${kept} food fit in the pantry.</b>`):'')+(stay<G.mice?p(`<b>There were only beds for ${stay}. Build more burrows!</b>`):''),[['ok','OK',1]],()=>{const k={1:'pile',3:'ant'}[S.night];if(k)question(S,k);if(S.night===4)own(S);if(S.night===2)talk(S,'Playdough can help',face()+say('I’ve been watching how you do it. If you like, I could give everybody a job. You can still change it!'),[['ok','Thank you, Mayor',1]],null,['help']);if(S.night===4)talk(S,'The last night',face()+say('Stay in bed tonight, Dot. I think… I think we can do this one ourselves.')+p('Dot won’t pounce tonight.'),[['ok','Good luck, Mayor',1]],null,['bed'])});nextTalk(S)}
// ---------- Day ----------
const can=(S,k)=>!T[k].book||!one(S,k)&&S.read.some(b=>BOOK[b].k===k),MENU=['guard','fence','burrow','pantry','farm','gym','shop','tower'];
const seat=(S,d)=>{const n=T[d.k].seats;if(!n)return;if(d.who>=n||!S.mice&&d.who){S.mice+=d.who;d.who=0;ping(S,'tap')}else if(!S.mice)tellS(S,'Nobody is free. Tap a guard or a full building to call them back.');else{S.mice--;d.who++;ping(S,'pop')}};
// What is under the finger. Its own floor space comes first, then the picture above it
const hit=(S,x,y)=>{const on=(d,up,m)=>{const{w,h}=T[d.k];return Math.abs(x-d.x)<=w/2+m&&y<=d.y+h/2+m&&y>=d.y-h/2-up},high=d=>d.k==='guard'?16:d.k==='cart'||d.k==='basket'?12:30,by=(a,b)=>b.y-a.y;return S.ents.filter(d=>on(d,0,0)).sort(by)[0]||(S.tool?undefined:S.ents.filter(d=>on(d,high(d),3)).sort(by)[0])};
const onSign=(S,x,y)=>{const d=one(S,'school');return Math.abs(x-d.x)<=74&&y>=d.y-3&&y<=d.y+42};
// Hubcaps go down in a line behind the finger. PER of them cost 1 scrap
const lay=(S,x,y)=>{const f=S.line,z=f.p.at(-1);for(let n=0;n<60;n++){const a=f.p.length?f.last:null,d=a?far(a.x,a.y,x,y):POST;if(d<POST)return;const q=a?{x:a.x+(x-a.x)/d*POST,y:a.y+(y-a.y)/d*POST}:{x,y};f.last=q;const ok=q.x>=AREA[0]-20&&q.x<=AREA[2]+20&&q.y>=AREA[1]-12&&q.y<=AREA[3]&&!S.ents.some(e=>hits(e,q,0))&&!posts(S).some(e=>far(e.x,e.y,q.x,q.y)<14);if(!ok){f.gap=1;continue}if(f.p.length%PER===0){if(S.scrap<1){tellS(S,'Not enough scrap.');return}S.scrap--}f.p.push({...q,hp:4,on:f.p.length>0&&!f.gap});f.gap=0;S.ver++;ping(S,'tap')}};
const spot=(S,k,near)=>{for(let r=30;r<420;r+=14)for(let a=0;a<16;a++){const x=near.x+Math.cos(a*Math.PI/8+r)*r*1.2,y=near.y+Math.sin(a*Math.PI/8+r)*r;if(fits(S,{k},x,y))return[x,y]}return null};
// Playdough gives everybody without a job something to do
const plan=S=>{const guards=()=>all(S,'guard').length,sit=(k,max)=>{const d=S.ents.find(d=>d.k===k&&d.who<Math.min(max,T[k].seats));if(!d)return false;d.who++;S.mice--;return true},guard=()=>{const P=[one(S,'school'),...all(S,'pantry'),one(S,'nest')],s=spot(S,'guard',P[guards()%P.length]);if(!s)return false;add(S,'guard',...s);S.mice--;return true};
  while(S.mice>0){const hungry=S.food+4*(one(S,'basket').who)+4*all(S,'farm').reduce((n,d)=>n+d.who,0)+5<crew(S)*1.5;if(hungry&&(sit('farm',2)||sit('basket',2))||guards()<S.night+3&&guard()||sit('gym',1)||sit('tower',1)||sit('shop',2)||reading(S)&&sit('school',2)||sit('cart',1)||guard()||sit('basket',3)||sit('cart',3))continue;break}ping(S,'good');tellS(S,'Playdough gave everybody a job. Change anything you like.')};
const drawKind=(c,d,t,o={})=>{const{art}=T[d.k],k=d.k;if(k==='bessie'){henAt(c,d.x,d.y+20,.56,t);return}if(k==='guard'){put(c,d.x,d.y+8,.66,c=>{shade0(c,0,0,28);DEFENSE.guard(c,t+d.x,d)},d.dir||1);return}
  if(k==='nest'){for(let i=0;i<3;i++){const x=d.x-54+i*36;rr(c,x+1,d.y-24,34,42,5,'#7a4a2a',INK,3);el(c,x+18,d.y+10,14,7,'#f1d264',INK,2);el(c,x+18,d.y+2,7,9,'#fff4e0',INK,2.4)}return}
  if(k==='cart'||k==='basket'){if(o.night&&d.who){txt(c,'Fetching',d.x,d.y,17,'#fff8ea','center',INK);return}shade0(c,d.x,d.y+16,44);put(c,d.x,d.y+16,1,c=>{rr(c,-40,-34,80,22,5,k==='cart'?'#c98d4c':'#7fb547',INK,3.4);for(const x of[-24,24]){el(c,x,-8,10,10,'#7a4a2a',INK,3);el(c,x,-8,3,3,'#ffe07a',null)}if(k==='cart'){thing(c,'metal',-14,-32,.9);thing(c,'wood',14,-30,.7)}else{thing(c,'food',-14,-32,.9);thing(c,'food',14,-32,.9)}});return}
  if(k==='tower'){put(c,d.x,d.y+14,1.05,c=>DEFENSE.tower(c,t,d));return}
  if(d.hp<=0)c.globalAlpha=.4;put(c,d.x,d.y,art[1],c=>BART[art[0]](c,{t,lv:1,on:d.who>0}));c.globalAlpha=1;if(k==='pantry'&&o.food!==undefined){card(c,d.x-24,d.y+2,48,22);thing(c,'food',d.x-11,d.y+20,.5);txt(c,o.food,d.x+10,d.y+14,15)}};
const icon=k=>typeof shot!=='function'?'':`<img alt="" src="${shot('town-'+k,110,76,c=>{if(k==='fence'){for(let i=0;i<4;i++)cap(c,19+i*24,60);return}const f=T[k],s=k==='guard'?1.5:k==='tower'?.68:Math.min(.95,92/f.w);c.translate(55,k==='farm'?46:k==='gym'?66:k==='guard'?52:k==='tower'?54:52);c.scale(s,s);drawKind(c,{k,x:0,y:0,hp:9,who:0,dir:1},0)})}">`;
const cap=(c,x,y)=>{el(c,x,y-13,11,14,'#b9c4d0',INK,3);el(c,x,y-13,5,6.5,'#e3eaf0',INK,2.2)};
if(typeof BUGS==='object')BUGS.silver=(c,t,go)=>{const w=go?wave(t,14,3):0;for(const y of[-9,0,9])curve(c,`M-34-12Q-50 ${-12+y*.6} -62 ${-12+y+w}`,null,INK,3);for(const y of[-6,5])curve(c,`M36-13Q50 ${-14+y*1.4} 60 ${-16+y*2-w}`,null,INK,2.6);for(let i=0;i<4;i++)curve(c,`M${-14+i*13}-6l${i%2?3+w:-3-w} 8`,null,INK,3);curve(c,'M-38-12C-22-28 24-32 40-14C28 0-18 0-38-12Z','#c9d3de');for(const x of[-18,-4,10])curve(c,`M${x}-23Q${x+5}-13 ${x}-3`,null,'#8e9bab',2.4);el(c,29,-16,3,3.4,INK,null)};
const wall=c=>{c.fillStyle='#a5653f';c.fillRect(0,84,76,FOOT-84);for(const x of[25,50])curve(c,`M${x} 84V${FOOT}`,null,'#7e4a2f',3);for(const y of[150,330,500])rr(c,-6,y,82,20,3,'#8a5232',INK,3);curve(c,`M76 82V${FOOT}`,null,INK,4)};
// The back wall has windows, with the weather of the hour in them. Late in the story, somebody looks in at night
const PANES=[150,362,574,786,998];
const back=(c,S,t)=>{const night=S.phase==='night',[,top,w]=VIEW;c.fillStyle='#a5653f';c.fillRect(0,top,w,84-top);for(let x=48;x<w;x+=48)curve(c,`M${x} ${top}V84`,null,'#7e4a2f',3);c.fillStyle='#dcab62';c.fillRect(0,84,w,FOOT-84);for(let i=0;i<90;i++){const x=(i*137)%w,y=98+(i*89)%(FOOT-104);curve(c,`M${x} ${y}l${10+i%9} ${i%3*4-4}`,null,i%2?'#f0cb86':'#c08f4a',3)}
  PANES.forEach((x,i)=>{rr(c,x-52,-6,104,76,6,'#8a5232',INK,3.4);c.save();c.beginPath();c.rect(x-43,3,86,58);c.clip();c.fillStyle=night?'#27306b':'#9fd8f0';c.fillRect(x-43,3,86,58);
    if(night){for(let n=0;n<5;n++)el(c,x-34+(n*31+i*17)%72,9+(n*13+i*7)%30,1.7,1.7,'#fff8ea',null);if(i===1){el(c,x+14,22,13,13,'#fff1b8',null);el(c,x+20,18,11,11,'#27306b',null)}}else{const q=(i*37+t*3)%130-22;for(const[a,b,z]of[[0,20,11],[13,16,13],[27,21,10]])el(c,x-43+q+a,b,z,z*.75,'#fff',null)}
    el(c,x-20,66,48,17,night?'#31533c':'#7fb547',null);el(c,x+34,68,40,15,night?'#284633':'#6aa13c',null);
    if(night&&i===3&&S.night>1){curve(c,`M${x-22} 61C${x-24} 40 ${x-20} 34 ${x-19} 20L${x-8} 31H${x+8}L${x+19} 20C${x+20} 34 ${x+24} 40 ${x+22} 61Z`,'#171022',null);if(still.matches||t%6>.2)for(const k of[-8,8])el(c,x+k,42,4.6,4,'#ffd83d',null)}
    c.restore();curve(c,`M${x} 3V61M${x-43} 32H${x+43}`,null,INK,7);curve(c,`M${x} 3V61M${x-43} 32H${x+43}`,null,'#8a5232',3.4);rr(c,x-43,3,86,58,2,null,INK,3);rr(c,x-58,66,116,9,4,'#a9683f',INK,3)});
  curve(c,`M0 84H${w}`,null,INK,4);
  // Sunshine, or moonlight, on the floor
  c.save();c.globalAlpha=night?.1:.2;for(const x of PANES)curve(c,`M${x-43} 88H${x+43}L${x+16} 170H${x-84}Z`,night?'#c9d6ff':'#fff6c9',null);c.restore()};
// The yard outside: a strip of grass along the open side
const yard=c=>{const w=VIEW[2];let d=`M${w+6} 82H${w-18}`;for(let y=84;y<FOOT;y+=12)d+=`L${w-(y/12%2?32:26)} ${y+6}L${w-(y/12%2?16:20)} ${y+12}`;curve(c,d+`H${w+6}Z`,'#7fb547',INK,3)};
MOCK.ville={n:'Rodent Town',like:'Build a real little town, anywhere you like',verb:'Build',asks:'Does it feel like your own city now?',view:VIEW,
how:['Press Build, pick something, and put it anywhere it fits. Drag a building to move it for free.','Tap a building or a cart to send a rodent there. When it’s full, a tap calls everybody back.','Every rodent eats 1 food each morning and needs a bed. No bed, no new rodents!','Ants want your food, and now and then a book. Silverfish eat books, spiders carry off rodents, and centipedes chew on buildings.','The left side is a wall, and the right side is open, so bugs can come from anywhere on the right. At night, tap a spot and Dot pounces on it. You lose if the bugs get all the food and all the books.'],
make:r=>{const S={r,t:0,phase:'day',night:0,ver:0,floorVer:-1,ents:[],fences:[],mice:6,scrap:12,food:10,books:5,found:['aristotle','smith'],read:[],got:{},said:{},friend:0,web:0,debt:0,lost:0,tries:0,took:0,broken:0,foes:[],shots:[],q:[],talk:null,tool:'',menu:0,hold:null,fast:0,paws:0,waves:WAVES,newDay,words:s=>s.replace(/(\d) scrap every morning/,'$1 food every morning'),dot:{st:'nap',x:0,y:0,dir:1,t:0}};
  add(S,'bessie',214,412);add(S,'nest',196,285);add(S,'pantry',620,300);add(S,'school',430,250);add(S,'cart',196,164);add(S,'basket',300,164);save(S);list(S);return S},
status:S=>[['',`${S.phase==='night'?'Night':'Day'} ${Math.min(DAYS,S.night+1)} of ${DAYS}`],...S.phase==='night'?[['food',larder(S),'food'],['book',S.books,'books']]:[['metal',S.scrap,'scrap'],['food',S.food,'food'],['mouse',crew(S),'rodents',S.mice+' free']]],
buttons(S){if(S.phase==='night')return[['fast','Faster',!!S.fast]];if(S.phase!=='day')return[];if(!S.menu)return[['build','Build',false],...(S.night>1&&S.mice?[['ask','Ask Playdough']]:[]),['night','Night falls',true]];
  return[...MENU.filter(k=>k==='fence'||can(S,k)).map(k=>[k,`${icon(k)}${k==='fence'?'Hubcaps':T[k].n} <small>${k==='guard'?'1 rodent':k==='fence'?PER+' for 1 scrap':T[k].cost+' scrap'}</small>`,S.tool===k,k==='guard'?!S.mice:k==='fence'?!S.scrap:S.scrap<T[k].cost]),['done','Done',false]]},
press(S,k){if(S.talk){const f=S.act;S.talk=S.act=null;f?.(k);nextTalk(S);return}if(S.phase==='night'){if(k==='fast')S.fast=!S.fast;return}if(S.phase!=='day')return;stop(S);
  if(k==='build')S.menu=1;else if(k==='done'){S.menu=0;S.tool=''}else if(k==='ask'){if(S.night>1&&S.mice)plan(S)}
  else if(k==='night'){S.tool='';S.menu=0;S.took=S.broken=0;mend(S);const P=all(S,'pantry');P.forEach((d,i)=>{d.food=Math.floor(S.food/P.length)+(i<S.food%P.length)});save(S);const s=one(S,'school'),n=one(S,'nest');Object.assign(S,{phase:'night',nt:0,next:0,foes:[],shots:[],books:5,paws:PAWS[S.night]});S.ver++;Object.assign(S.dot,{st:S.paws?'nap':'done',t:0,x:S.paws?s.x:n.x,y:S.paws?s.y-40:n.y+50,dir:S.paws?1:-1});tellS(S,S.paws?'Shhh. Tap a spot to send Dot.':'Dot is only watching tonight.','bad')}
  else if(k==='fence'||MENU.includes(k)&&can(S,k)){S.tool=k;tellS(S,k==='fence'?'Draw a line on the floor.':`Tap where the ${T[k].n.toLowerCase()} should go.`)}},
down(S,x,y){if(S.phase==='night'){if(S.paws&&S.dot.st==='nap'&&y>90&&y<AREA[3]+24){S.paws--;Object.assign(S.dot,{st:'go',tx:x,ty:y})}return}if(S.phase!=='day'||S.hold||S.line)return;
  if(S.tool==='fence'){S.line={p:[]};S.fences.push(S.line);lay(S,x,y);return}
  const d=hit(S,x,y);if(d){S.hold={d,x,y,dx:d.x-x,dy:d.y-y,fx:d.x,fy:d.y,sign:d.k==='school'&&onSign(S,x,y)};return}
  if(S.tool){const k=S.tool;if(k==='guard'?!S.mice:S.scrap<T[k].cost){tellS(S,k==='guard'?'Nobody is free.':'Not enough scrap.');return}S.hold={new:1,d:{k,x,y,hp:9,who:0},x,y,dx:0,dy:0,moved:1};return}
  const f=S.fences.find(f=>f.p.some(a=>far(a.x,a.y-8,x,y)<20));if(f){S.fences.splice(S.fences.indexOf(f),1);S.scrap+=Math.ceil(f.p.length/PER);S.ver++;ping(S,'tap');tellS(S,'Took those hubcaps back.')}},
move(S,x,y){if(S.phase!=='day')return;if(S.line){lay(S,x,y);return}const h=S.hold;if(!h)return;if(!h.moved&&far(x,y,h.x,h.y)>12&&!T[h.d.k].fixed)h.moved=1;if(h.moved){h.d.x=x+h.dx;h.d.y=y+h.dy;h.red=!fits(S,h.d)}},
up(S,x,y){if(S.line){stop(S);return}const h=S.hold;if(!h)return;S.hold=null;const d=h.d;
  if(h.new){if(!fits(S,d)){tellS(S,'It doesn’t fit there.');return}const n=add(S,d.k,d.x,d.y);ping(S,'good');if(d.k==='guard'){S.mice--;if(!S.mice)S.tool=''}else{S.scrap-=T[d.k].cost;S.tool='';S.menu=0;if(T[d.k].seats&&S.mice)seat(S,n)}return}
  if(h.moved){if(!fits(S,d)){d.x=h.fx;d.y=h.fy;tellS(S,'It doesn’t fit there.')}else ping(S,'pop');S.ver++;return}
  if(d.k==='guard'){S.ents.splice(S.ents.indexOf(d),1);S.mice++;S.ver++;ping(S,'tap')}else if(h.sign&&reading(S))list(S);else if(d.k==='bessie')tellS(S,'Bessie won’t move. Nobody can make her.');else if(T[d.k].seats)seat(S,d);else if(d.k==='pantry')tellS(S,`All your pantries together hold ${room(S)} food.`);else tellS(S,`You have beds for ${beds(S)} rodents.`)},
cancel:S=>stop(S),
step(S,dt){S.t+=dt;if(S.phase==='night')for(let n=S.fast?3:1;n--&&S.phase==='night';)tick(S,dt)},
draw(c,S,t){back(c,S,t);wall(c);const night=S.phase==='night',day=S.phase==='day';
  yard(c);
  if(night){c.fillStyle='#1d153077';c.fillRect(0,84,VIEW[2],FOOT-84);const s=one(S,'school'),g=c.createRadialGradient(s.x,s.y,40,s.x,s.y,360);g.addColorStop(0,'#ffd97a4d');g.addColorStop(1,'#ffd97a00');c.fillStyle=g;c.fillRect(0,84,VIEW[2],FOOT-84)}
  const H1=S.hold,list1=[],P=all(S,'pantry');for(const f of S.fences)f.p.forEach((a,i)=>{const b=f.p[i+1];if(a.hp<=0){list1.push([a.y,()=>el(c,a.x,a.y,10,4,'#2b1d3355',null)]);return}list1.push([a.y,()=>{if(b?.on&&b.hp>0)curve(c,`M${a.x} ${a.y-12}L${b.x} ${b.y-12}`,null,INK,5);cap(c,a.x,a.y)}])});
  const show=(d,i)=>{const{w,h,seats}=T[d.k];list1.push([d.y+h/2,()=>{if(H1?.d===d&&H1.moved){rr(c,d.x-w/2,d.y-h/2,w,h,10,H1.red||H1.new&&!fits(S,d)?'#e0435e88':'#8fd14f88',INK,2.4)}else if(d.k!=='guard'&&d.k!=='cart'&&d.k!=='basket'&&d.k!=='bessie')el(c,d.x,d.y+4,w*.54,h*.52,'#2b1d3322',null);const n=P.indexOf(d);drawKind(c,d,t,{night,food:n<0?undefined:night?d.food:Math.floor(S.food/P.length)+(n<S.food%P.length)});
    if(d.k==='school'){const b=reading(S);card(c,d.x-74,d.y-3,148,44);txt(c,night?`${S.books} books`:b?`${BOOK[b].n} ${S.got[b]||0}/${BOOK[b].pages}`:'All read!',d.x-(b&&!night?9:0),d.y+12,15);if(b&&!night)for(const y of[-5,0,5])curve(c,`M${d.x+55} ${d.y+11+y}h11`,null,INK,2.4);dots(c,d.x,d.y+29,d.who,3);put(c,d.x+(d.x>AREA[2]-100?-100:100),d.y+40,.62,c=>mayor(c,'idle',t))}
    else if(seats&&!night)dots(c,d.x,d.y+h/2-5,d.who,seats);if(night&&d.hp>0&&d.hp<T[d.k].hp)meter(c,d.x,d.y+h/2+2,46,d.hp/T[d.k].hp)}])};S.ents.forEach(show);if(H1?.new)show(H1.d);
  for(const f of S.foes)list1.push([f.y+16,()=>{const K=KIND[f.k],y=f.y+12-(f.up?20:0);c.globalAlpha=f.st==='flee'?Math.max(0,1-f.t):f.flash>0?.5:1;shade0(c,f.x,f.y+12,34*K.s);put(c,f.x,y,K.s,c=>BUGS[f.k](c,t+f.id,!(f.stun>0)),f.dir);if(f.stun>0)star(c,f.x,y-40+wave(t,6,3),8,'#ffe07a');if(f.food)thing(c,'food',f.x,y-22,.8);if(f.book)thing(c,'book',f.x,y-22,.7);if(f.mouse)put(c,f.x,y-22,.42,c=>drawRodent(c,'mouse',{t}));if(f.st!=='flee')meter(c,f.x,f.y+16,34,f.hp/f.max,'#e0435e');c.globalAlpha=1}]);
  const s=one(S,'school'),D=S.dot;if(S.web)list1.push([s.y+44,()=>put(c,s.x-92,s.y+36,.42,c=>BUGS.spider(c,t,0))]);if(S.friend)list1.push([s.y+45,()=>put(c,s.x-60,s.y+58,.5,c=>BUGS.ant(c,t,0))]);
  if(night&&D.st!=='nap')list1.push([D.y+24,()=>dotAt(c,D.x,D.y+24,.62,t,D.st==='go'?{lean:.5,lF:-.3,lB:-.8,aF:[-1.3,42],aB:[-1,40]}:D.t>0?{lean:.25,aF:[-.1,46],arc:1}:{},D.dir)]);
  if(day){const n=one(S,'nest');for(let i=0;i<Math.min(10,S.mice);i++){const a=i*2.4+S.night,x=n.x-60+i%5*30+wave(t*.4+a,1,9),y=n.y+44+Math.floor(i/5)*22;list1.push([y,()=>rod(c,i%3===2?'hamster':'mouse',x,y,.48,{t:t+i},Math.cos(t*.4+a)>0?1:-1)])}}
  list1.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]());for(const s of S.shots)curve(c,`M${s[0]} ${s[1]}Q${(s[0]+s[2])/2} ${Math.min(s[1],s[3])-34} ${s[2]} ${s[3]}`,null,'#e9b877',5);
  if(night&&D.st==='nap')txt(c,S.paws>1?`Dot is ready, ${S.paws} pounces`:'Dot is ready',VIEW[2]/2,102,15,'#fff8ea','center',INK);
  // What is coming tonight. A watchtower tells them apart
  if(day){const seen=works(one(S,'tower')),g=S.waves[S.night],ks=[...new Set(g.map(w=>w[1]))],x=VIEW[2]-76,y=108;if(!seen){card(c,x-36,y-12,72,62,'#cfc3dc');curve(c,`M${x-26} ${y+45}C${x-32} ${y+4} ${x-14} ${y-6} ${x} ${y-6}S${x+32} ${y+4} ${x+26} ${y+45}Z`,'#2b1d33',null);for(const k of[-9,9])el(c,x+k,y+16,5,6,'#ffd83d',null);txt(c,'?',x,y+35,17,'#ffd83d')}
    else{card(c,x-38,y-12,76,20+ks.length*28);ks.forEach((k,j)=>{put(c,x-14,y+14+j*28,{big:.22,centi:.2,spider:.48,silver:.34}[k]||.4,c=>BUGS[k](c,t,0),-1);txt(c,'×'+g.filter(w=>w[1]===k).length,x+23,y+5+j*28,15)})}}},
helpers:{T,WAVES,AREA,CAP,all,one,crew,beds,room,fits,add,spot,floor,field,cellAt,larder,posts}};
// A line of hubcaps ends when the finger lifts, or when another button is pressed
function stop(S){if(S.line){if(!S.line.p.length)S.fences=S.fences.filter(f=>f!==S.line);S.line=null}const h=S.hold;if(h){if(!h.new&&h.moved){h.d.x=h.fx;h.d.y=h.fy;S.ver++}S.hold=null}}
}
