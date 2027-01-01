// Rodent Town, played: fingers, buttons, sounds, and who says what. The rules are in town-rules.js and the pictures in town-look.js.
"use strict";
const PLAY=(()=>{
const $=i=>document.getElementById(i),cv=$('stage'),cx=cv.getContext('2d'),{T,L,D}=TOWN,FACE={Polkadot:'dot',Playdough:'mayor',Carpenter:'carpenter',Royal:'royal','Cousin Buck':'buck',Chestnut:'chestnut',Luna:'luna','The mouse chef':'chef',Arlow:'arlow',Epicurus:'epicurus','The goose':'goose'};
// What a tap on somebody's place says again
const PLACE={school:'townCrawl',shop:'townShop',gym:'townRoyal',tower:'townFeeders',perch:'townSheshed',kitchen:'townPantry',pond:'townBasement',den:'townPark',goose:'townPond'};
let finger=null,S,now=0,o={taps:{},dark:0,clock:0,fx:[],eyes:1,shake:0},hold=null,slow=0,stop=0,teach=0,sayTill=0,tellTill=0,lines=[],showFood=0,showScrap=0;
// ---------- Sound ----------
let ac=null,bus=null,beat=0,voice=null;
const wake=()=>{try{if(!ac){ac=new AudioContext;bus=ac.createGain();bus.connect(master(ac))}ac.resume?.();bus.gain.value=mute?0:1}catch{}};
const N=(n,at=0,v=.06,d=.2)=>pluck(ac,bus,ac.currentTime+.01+at,n,v,d);
const SND={lift:()=>N(76,0,.045,.12),drop:t=>{noise(ac,bus,t,.07,{v:.12,f:300});N(60,.03,.06,.16)},yes:()=>[67,72,76].forEach((n,i)=>N(n,i*.06,.05)),no:()=>N(52,0,.06,.12),leap:t=>tone(ac,bus,t,190,.24,{v:.06,to:560}),pow:t=>{noise(ac,bus,t,.13,{v:.22,f:420});tone(ac,bus,t,240,.2,{v:.09,to:80})},miss:t=>noise(ac,bus,t,.09,{v:.09,f:260}),hit:t=>noise(ac,bus,t,.05,{v:.06,f:900}),out:()=>N(84+Math.floor(Math.random()*4)*2,0,.035,.12),bong:t=>{tone(ac,bus,t,520,.5,{type:'sine',v:.07,to:505});tone(ac,bus,t,1310,.3,{type:'sine',v:.03})},boing:t=>{tone(ac,bus,t,130,.45,{v:.1,to:760});tone(ac,bus,t+.1,300,.4,{type:'sine',v:.05,to:150})},ooh:()=>{N(79,0,.03,.1);N(83,.08,.03,.12)},flop:t=>tone(ac,bus,t,330,.2,{v:.045,to:150}),trick:t=>{noise(ac,bus,t,.06,{v:.1,f:620});N(72,0,.03,.1)},learned:()=>[67,71,74,79,83].forEach((n,i)=>N(n,i*.09,.06,.4)),steal:()=>{N(64,0,.05,.12);N(58,.09,.05,.2)},back:()=>{N(69,0,.045,.12);N(76,.07,.045,.16)},grab:()=>[70,64,70,64].forEach((n,i)=>N(n,i*.1,.07,.12)),saved:()=>[72,76,79,84].forEach((n,i)=>N(n,i*.08,.07,.3)),lost:()=>[67,63,60,55].forEach((n,i)=>N(n,i*.28,.06,.6)),honk:t=>{for(const q of[0,.24])tone(ac,bus,t+q,330,.18,{type:'sawtooth',v:.09,to:250,cut:1500})},egg:t=>cluck(ac,bus,t,'love',.09),cluck:t=>cluck(ac,bus,t,'coming',.08),song:()=>[72,76,79,76,81,79,76,72,74,72].forEach((n,i)=>N(n,i*.34,.05,.4)),dawn:()=>[60,64,67,72,76].forEach((n,i)=>N(n,i*.13,.055,.6)),dusk:()=>[72,67,64,60].forEach((n,i)=>N(n,i*.16,.05,.6)),squeak:t=>tone(ac,bus,t,900+Math.random()*500,.09,{type:'sine',v:.05,to:1500}),purr:t=>{for(let i=0;i<7;i++)noise(ac,bus,t+i*.07,.05,{v:.05,f:130})},ladle:t=>tone(ac,bus,t,700,.25,{type:'sine',v:.07,to:680})};
const snd=k=>{if(mute||!ac)return;try{SND[k]?.(ac.currentTime+.01)}catch{}};const buzz=p=>{try{if(!mute)navigator.vibrate?.(p)}catch{}};
// A few quiet notes, so that the night has a pulse. They get quicker when somebody is being carried
const TUNE={night:[45,,52,57,,52,48,,43,,50,55,,50,47,],day:[60,,,67,,,64,,,,62,,,69,,]};
function music(dt){if(mute||!ac||ac.state!=='running')return;const night=S.phase==='night',len=night?S.taken?.17:.29:.42;if((music.t=(music.t||0)+dt)<len)return;music.t=0;const n=TUNE[night?'night':'day'][beat++%16];if(n)try{N(n+(beat%64>32?(night?-2:5):0),0,night?.035:.018,.5)}catch{}}
// ---------- Words on the screen: one bubble, and one short strip ----------
// The recordings may not be there. The words are on the screen anyway
document.head.append(Object.assign(document.createElement('script'),{src:'voice-town.js'}));
const hush=()=>{voice?.pause();voice=null};
function nextLine(){hush();const k=lines.shift();$('say').hidden=!k;if(!k){sayTill=0;return}const[who,s]=TOWN_SAYS[k];$('say').querySelector('img').src=LOOK.face(FACE[who]);$('say').querySelector('b').textContent=who;$('say').querySelector('i').textContent=s;let d=2+s.length*.055;const v=typeof VOICE_TOWN==='undefined'?null:VOICE_TOWN[k];if(v&&!mute){voice=new Audio('data:audio/mpeg;base64,'+v.mp3);voice.play().catch(()=>{});d=Math.max(d,v.d+.6)}else if(!mute&&ac)try{babble(ac,bus,ac.currentTime+.02,s,{Playdough:620,'The mouse chef':560,Chestnut:520,Luna:240,Arlow:170,Royal:210,'The goose':300}[who]||270,.04)}catch{}sayTill=now+d}
const say=(...k)=>{lines=k;nextLine()},once=k=>{if(S.told.includes(k))return false;S.told.push(k);return true};
function tell(s,cls='',d=3.4){const e=$('tell');e.hidden=!s;e.textContent=s||'';e.className=cls;e.style.top=Math.round(LOOK.V.band+(LOOK.V.tall?8:6))+'px';tellTill=now+d}
// ---------- The save. A night that is not over counts for nothing yet, except what was learned and who was lost ----------
function keep(lost){if(!DEV&&!kept().done.length)return;const w=TOWN.pack(S);if(S.phase==='night')Object.assign(w,S.start);
  // The town went on in another tab, or a new game was started there
  if(!keepTown(w,lost))location.reload()}
// ---------- The boxes and buttons ----------
const put=(id,n)=>{const e=$(id).querySelector('b');if(e.textContent!==String(n)){const up=e.textContent!==''&&+e.textContent<n;e.textContent=n;if(up){$(id).classList.remove('up');void $(id).offsetWidth;$(id).classList.add('up')}}};
function hud(){const night=S.phase==='night',real=TOWN.real(S);document.body.classList.toggle('night',night);put('food',S.food-Math.round(showFood));$('food').classList.toggle('low',S.food<1);$('scrap').hidden=!S.done.some(k=>k!=='coop');put('scrap',S.scrap-Math.round(showScrap));$('books').hidden=!TOWN.one(S,'school');put('books',S.books);put('folk',S.folk.filter(p=>p.h>=0).length);
  $('hammer').hidden=!TOWN.shelf(S).length;$('moon').classList.toggle('glow',real&&!lines.length&&$('shelf').hidden);$('moon').querySelector('small').hidden=real;$('out').classList.toggle('glow',!night&&!real&&!S.party&&S.nights>0)}
function shelfNow(){const e=$('shelf');if(e.hidden)return;e.innerHTML=TOWN.shelf(S).map(k=>{const full=TOWN.left(S,k)<1;return`<button data-k="${k}" class="${TOWN.can(S,k)?'':'no'}" aria-label="${{house:'House',lamp:'Lamp',flowers:'Flowers',spring:'Bedspring',caps:'Hubcaps',hose:'Leaky hose',horn:'Record player',statue:'Statue of Dot'}[k]}"><img class="pic" alt="" src="${LOOK.card(k)}"><span>${full?'Full':`<img alt="scrap" src="${LOOK.badge('scrap')}">${TOWN.price(S,k)}`}</span></button>`}).join('')}
const openShelf=v=>{$('shelf').hidden=!v;setTimeout(()=>$('shelf').classList.toggle('wide',$('shelf').scrollWidth>$('shelf').clientWidth+2));$('hammer').setAttribute('aria-expanded',v);shelfNow();if(v){$('say').hidden=true;lines=[];sayTill=0}};
// ---------- Things that fly off ----------
const fx=(k,x,y,d,more)=>{o.fx.push({k,x,y,d,t:now,s:1,...more});if(o.fx.length>60)o.fx.shift()},word=(p,s,col,z)=>fx('word',p.x,p.y,1.1,{s,col,z});
const OOH=['Ooh!','Whoa.','I can do that!','Again!'],TRY=['Oof.','Almost!','Did it work?','Ow, my dignity.'];let turn=0;const pick=a=>a[turn++%a.length];
const ON={
leap:()=>{snd('leap');buzz(8)},notyet:p=>{fx('tap',p.x,p.y,.35,{col:'#ffb3c8'});S.dot.no=.3;snd('no')},ready:c=>{fx('tap',c.x,c.y,.4,{col:'#a8ef74'});snd('ooh')},
pow:(c,n)=>{fx('ring',c.x,c.y,.5,{r:TOWN.LAND});fx('puff',c.x,c.y,.45);if(n){fx('pow',c.x,c.y,.7,{n});snd('pow');buzz([18,26,18]);stop=still.matches?0:.07;o.shake=still.matches?0:3+Math.min(5,n)}else snd('miss')},
again:c=>{word(c,'Again!','#a8ef74',26);setTimeout(()=>snd('ooh'),90)},wool:c=>{fx('puff',c.x,c.y,.35,{s:.6});snd('drop');const h=TOWN.one(S,'hen');if(h&&TOWN.far(h,c)<110){h.bawk=1;word(h,'Bawk!');snd('cluck')}once('wool')},
ooh:p=>{word(p,pick(OOH));p.cheer=.8;snd('ooh')},aha:p=>{fx('ears',p.x,p.y,.7);p.cheer=.6;snd('ooh')},
learned:p=>{fx('ears',p.x,p.y,1.1);p.cheer=2.2;p.fresh=2.6;snd('learned');word(p,p.l>=TOWN.BEST?'Like Dot!':TOWN.trickOf(p.k).w+'!','#ffe07a',23);keep()},
flop:p=>{word(p,pick(TRY));fx('puff',p.x,p.y,.4,{s:.6});snd('flop')},trick:p=>{fx(p.k==='beaver'?'slam':p.k==='guinea'?'ring':'puff',p.x,p.y,p.k==='beaver'||p.k==='guinea'?.6:.35,{s:.6,r:155});snd(p.k==='guinea'?'squeak':'trick')},
throw:()=>snd('flop'),roll:()=>snd('leap'),jump:()=>{},hit:()=>snd('hit'),bong:p=>{fx('tap',p.x,p.y,.4);const w=S.things.filter(t=>t.k==='caps').sort((a,b)=>TOWN.far(a,p)-TOWN.far(b,p))[0];if(w)w.bong=1;snd('bong')},
out:f=>{fx('word',L-14,f.y,.8,{s:'Bye!',z:16});snd('out')},flee:f=>fx('puff',f.x,f.y,.3,{s:.5}),slide:f=>fx('zoom',f.x,f.y,.5),
steal:f=>{snd('steal');word(f,f.has==='book'?'−1 book':'−1','#ffb3c8')},back:(k,f)=>{const h=TOWN.one(S,k==='food'?'heap':'school');if(h)fx('home',f.x,f.y,.6,{i:k,X:h.x,Y:h.y});snd('back')},
wonback:f=>{const h=TOWN.one(S,'school');if(h)fx('home',f.x,f.y,.8,{i:'book',X:h.x,Y:h.y});tell('Your book is back!','good');snd('saved');keep()},
grab:(p,f)=>{snd('grab');buzz([30,40,30])},taken:(p,f)=>{tell(`That ${{spider:'spider',big:'giant spider'}[f.k]||'bug'} has ${TOWN.nameOf(p.n)}!`,'bad',99);snd('grab');buzz([60,40,60]);slow=still.matches?0:1.3;o.thief=now},
saved:p=>{tell(`${TOWN.nameOf(p.n)} is safe!`,'good');p.cheer=2;p.fresh=2.4;fx('ears',p.x,p.y,1);snd('saved');slow=0},
lost:p=>{tell(`${TOWN.nameOf(p.n)} was carried off.`,'bad',5);snd('lost');keep([p.k])},homeagain:p=>{tell(`Only practice. ${TOWN.nameOf(p.n)} walks home.`,'',4);p.cheer=1},gotaway:f=>{fx('word',L-20,f.y,.9,{s:f.has==='book'?'Hey!':'Mine!',z:16})},
honk:b=>{b.honk=1.4;fx('word',b.x,b.y,1.2,{s:'HONK!',z:26,col:'#ffe07a'});snd('honk')},chew:t=>{fx('puff',t.x,t.y,.3,{s:.4});snd('hit')},broke:t=>{fx('puff',t.x,t.y,.6);snd('miss')},egg:h=>{once('egg');h.bawk=1;word(h,'Bawk!');snd('egg')},
boing:(t,n,hard)=>{fx('slam',t.x,t.y,.5);fx('word',t.x,t.y,.9,{s:'BOING!',z:hard?30:21,col:'#ffe07a'});snd('boing');buzz(24);if(hard&&!still.matches){o.shake=5;stop=.05}},song:t=>{for(let i=0;i<9;i++)fx('notes',t.x,t.y,1.1,{t:now+i*.5});snd('song')},ladle:t=>{word(t,'BONK!');snd('ladle')},light:()=>{tell('Almost morning!');snd('cluck')},home:p=>{p.fresh=3;p.cheer=1.2},dawn:morning};
// ---------- Night and morning ----------
function night(){if(S.phase==='night')return;cancel();wake();openShelf(false);say();S.ev=[];const at=S.folk.map(p=>[p.x,p.y]);TOWN.nightfall(S);S.folk.forEach((p,i)=>{if(p.h>=0){[p.x,p.y]=at[i];p.st='back'}});LOOK.forget();teach=!S.nights&&once('townWatch')?1:0;tell(S.practice?'Practice. Nothing can be lost.':'','',4);snd('dusk');hud()}
// Everything is saved before anything is said
function morning(s){keep();snd('dawn');o.thief=0;hold=null;o.held=null;const self=s.town+s.junk;for(const p of S.folk)if(s.learned.includes(p.n))p.fresh=5;
  if(s.pay){const h=TOWN.one(S,'heap');showFood=s.pay;for(let i=0;i<Math.min(12,s.pay);i++)fx('home',30+i*22,20,.8,{t:now+1.2+i*.08,i:'food',X:h.x,Y:h.y})}
  if(s.scrap){showScrap=s.scrap;const h=TOWN.one(S,'shop');if(h)for(let i=0;i<Math.min(12,s.scrap);i++)fx('home',L-20,60+i*26,.9,{t:now+1.6+i*.08,i:'scrap',X:h.x-30,Y:h.y+20})}
  // Somebody is praised, not a number
  const who=S.folk.filter(p=>s.learned.includes(p.n)),best=who.find(p=>p.l>=TOWN.BEST),own=best?`${TOWN.nameOf(best.n)} pounces just like Dot!`:who.length>1?`${who.length} rodents can pounce now!`:who.length?`${TOWN.nameOf(who[0].n)} can pounce now!`:s.saved?'Everybody came home safely!':s.first?`The town threw out ${self} bugs. A new best!`:self?`The town threw out ${self} bug${self>1?'s':''}!`:'Good morning!',k=s.lost.length?'townLost':s.books>2?'townStolen':s.saved&&once('townSaved')?'townSaved':s.wonBack&&once('townWonBack')?'townWonBack':!S.told.includes('townCopy')&&S.folk.some(p=>p.l)&&once('townCopy')?'townCopy':s.learned.length&&once('townLearned')?'townLearned':s.books<0||s.books>0&&once('townStolen')?s.books>0?'townStolen':'':self>=s.total*.8&&once('townSelf')?'townSelf':'';
  if(s.lost.length)tell(`${TOWN.nameOf(S.gone.at(-1).n)} was carried off. The town will not forget.`,'',7);else tell(s.practice&&!who.length?'Good practice.':own,who.length||s.first||s.saved?'good':'',6);if(k)say(k);keep();hud()}
// ---------- Fingers ----------
const Z=()=>LOOK.V.z,near=(x,y,X,Y,up,r)=>{const[a,b]=LOOK.at(x,y);return Math.hypot(a-X,(b-up*Z()-Y))<Math.max(r*Z(),22)};
const palAt=(X,Y)=>S.folk.filter(p=>p.h>=0&&p.st!=='taken').map(p=>{const[a,b]=LOOK.at(p.x,p.y);return[Math.hypot(a-X,b-18*Z()-Y),p]}).filter(q=>q[0]<Math.max(26*Z(),24)).sort((a,b)=>a[0]-b[0])[0]?.[1];
const thingAt=(X,Y)=>S.things.filter(t=>{const[a,b]=LOOK.at(t.x,t.y),r=T[t.k].r*Z();if(T[t.k].wall){const w=T.caps.wall*LOOK.V.ky;return LOOK.V.tall?Math.abs(X-a)<w&&Math.abs(Y-b+10*Z())<26:Math.abs(X-a)<24&&Math.abs(Y-b+8*Z())<w}return Math.abs(X-a)<Math.max(r*1.05,22)&&Y>b-Math.max(r*1.5,34*Z())&&Y<b+r*.8}).sort((a,b)=>b.y-a.y)[0];
const windowAt=(X,Y)=>LOOK.panes().findIndex(([x,y,w,h])=>Math.abs(X-x)<w/2+6&&Math.abs(Y-y)<h/2+6);
// The whole class was waiting for the first one
function strike(x,y){if(teach===2){teach=3;tell('');slow=0}TOWN.pounce(S,x,y)}
const lift=h=>h.touch?34:8;
function down(X,Y,touch){wake();if(!$('say').hidden&&now>(sayTill-99)&&S.phase!=='night'&&lines.length)nextLine();
  if(S.phase==='night'){const w=windowAt(X,Y);if(w>=0){blink(w);return}const[x,y]=LOOK.from(X,Y);
    const sp=S.things.find(t=>t.k==='spring'&&!(t.wait>0)&&t.hp>0&&near(t.x,t.y,X,Y,14,46));if(sp&&TOWN.hold(S,sp)){hold={spring:sp};snd('lift');return}
    const hen=TOWN.one(S,'hen');if(S.egg&&hen&&near(hen.x+20,hen.y,X,Y,30,62)){TOWN.layEgg(S);return}
    if(Y<LOOK.V.band-6&&!LOOK.V.tall)return;strike(x,y);return}
  if(!$('shelf').hidden)openShelf(false);
  const p=palAt(X,Y),t=!p&&thingAt(X,Y);hold={X,Y,x0:X,y0:Y,touch,p,t};if(p)p.held=1}
function drag(X,Y){const h=hold;if(!h||h.spring)return;h.X=X;h.Y=Y;if(!h.on){if(Math.hypot(X-h.x0,Y-h.y0)<9)return;h.on=1;o.named=null;
    if(h.p){o.held={p:h.p}}else if(h.t?.k==='nest'){const w=TOWN.asleep(S);if(!w.length){hold=null;return}const i=Math.max(0,Math.min(w.length-1,Math.floor((h.x0-LOOK.at(h.t.x,h.t.y)[0])/(34*Z())+1.5)));o.held={fresh:S.folk.filter(p=>p.h<0&&p.k===w[i][0]).sort((a,b)=>b.l-a.l)[0]||{k:w[i][0],l:0},k:w[i][0]}}else if(h.t&&!T[h.t.k].fixed)o.held={b:h.t,x:h.t.x,y:h.t.y};else if(h.card)o.held={b:{k:h.card,id:0,hp:T[h.card].hp||9,wait:0}};else{hold=null;return}snd('lift');buzz(8);$('shelf').classList.toggle('faint',!!h.card)}
  const q=o.held;if(!q)return;if(q.b){const[x,y]=LOOK.from(X,Y-lift(h)),at=TOWN.free(S,q.b,Math.max(0,Math.min(L,x)),Math.max(0,Math.min(D,y)),q.b.id?120:90),off=h.card&&!inFloor(X,Y);q.bad=!at||off;[q.x,q.y]=at&&!off?at:[x,y]}else{q.X=X;q.Y=Y-(h.touch?18:0);o.over=TOWN.all(S,'house').filter(b=>near(b.x,b.y,X,Y-18,16,74)).sort((a,b)=>TOWN.far(a,pt(X,Y))-TOWN.far(b,pt(X,Y)))[0]}}
const pt=(X,Y)=>{const[x,y]=LOOK.from(X,Y);return{x,y}},inFloor=(X,Y)=>{const[x,y]=LOOK.from(X,Y);return x>0&&x<L-10&&y>-10&&y<D-2};
// The phone took the finger away, or the night began: nothing is bought or moved
function cancel(){$('shelf').classList.remove('faint');finger=null;if(hold?.p)hold.p.held=0;if(hold?.spring)TOWN.release(S,hold.spring,0);hold=null;o.held=null;o.over=null}
function up(){$('shelf').classList.remove('faint');const h=hold,q=o.held;hold=null;o.held=null;const over=o.over;o.over=null;if(!h)return;if(h.spring){TOWN.release(S,h.spring,h.spring.held>.3);return}if(h.p)h.p.held=0;
  if(!h.on){if(h.card)place(h.card);else tapped(h);return}
  if(!q)return;if(q.b){if(q.bad){snd('no');return}const at=[q.x,q.y];if(q.b.id){if(TOWN.move(S,q.b,...at)){dropped(q.b)}else snd('no')}else{const t=TOWN.buy(S,q.b.k,...at);if(t){showScrap=0;bought(t)}else snd('no')}return}
  const nest=TOWN.one(S,'nest');if(over){const p=q.p?TOWN.moveIn(S,q.p,over):TOWN.welcome(S,over,q.k);if(!p){snd('no');tell(`A welcome dinner costs ${TOWN.DINNER} food.`)}if(p){showFood=0;over.pop=.35;snd('yes');buzz(14);o.named=p;o.namedTill=now+3.2;const w=LOOK.from(h.X,h.Y);if(q.p){p.x=Math.max(10,Math.min(L-60,w[0]));p.y=Math.max(14,Math.min(D-10,w[1]))}else fx('ears',p.x=over.x+20,p.y=Math.min(D-12,over.y+44),.8);once('drag');tell(`${TOWN.nameOf(p.n)} moves in. ${TOWN.trickOf(p.k).w} at night.`,'good',4);keep()}}
  else if(q.p){if(nest&&near(nest.x,nest.y,h.X,h.Y,14,60)){TOWN.toBed(S,q.p);snd('drop');keep();return}const w=LOOK.from(h.X,h.Y),p=q.p;p.x=Math.max(10,Math.min(L-60,w[0]));p.y=Math.max(14,Math.min(D-10,w[1]));
    // Put down next to a place, somebody goes to work there
    const job=S.things.filter(t=>['heap','school','gym','shop','kitchen','den','pond','flowers','tower','statue'].includes(t.k)&&TOWN.far(t,p)<T[t.k].r+46).sort((a,b)=>TOWN.far(a,p)-TOWN.far(b,p))[0];p.go={x:p.x,y:p.y,t:job?14:3,at:job?.k};p.st='walk';p.cheer=.4;snd('drop')}else snd('no')}
const dropped=t=>{t.pop=.35;fx('puff',t.x,t.y,.4);snd('drop');buzz([12,40,18]);keep();shelfNow();hud()},bought=t=>{dropped(t);setTimeout(()=>snd('yes'),120);openShelf(!$('shelf').hidden)};
// A card that is only tapped builds the thing in a good free place
function place(k){if(!TOWN.can(S,k)){snd('no');tell(TOWN.left(S,k)<1?'No more of those.':'Not enough scrap yet.');return}const at=TOWN.free(S,{k,id:0},...{house:[560,230],lamp:[600,230],flowers:[330,300],spring:[770,210],caps:[850,210],hose:[690,210],horn:[740,210],statue:[450,120]}[k]);const t=at&&TOWN.buy(S,k,...at);if(t){showScrap=0;bought(t)}else snd('no')}
const blink=w=>{if(w===o.eyes){o.eyes=-1;o.eyesBack=now+7;snd('squeak')}};
function tapped({p,t,X,Y}){if(p){p.cheer=.8;snd('squeak');o.named=p;o.namedTill=now+4.5;tell(TOWN.habitOf(p.n),'',4.5);return}
  const lost=LOOK.portraitAt(S,X,Y);if(lost){tell(`${TOWN.nameOf(lost.n)}. ${TOWN.habitOf(lost.n)}`,'',5);snd('ooh');return}
  const d=LOOK.at(S.dot.x,S.dot.y);if(Math.hypot(d[0]-X,d[1]-26*Z()-Y)<34*Z()){o.nap=!o.nap;fx('word',S.dot.x,S.dot.y,1.2,{s:'Prrr.'});snd('purr');return}
  if(t){t.pop=.35;if(t.k==='hen'){t.bawk=1;word(t,'Bawk?');snd('cluck');return}if(t.k==='nest'){snd('squeak');S.turn=(S.turn||0)+1;const n=TOWN.asleep(S).reduce((a,e)=>a+e[1],0);tell(n?'Drag a sleeper onto a house.':'Everybody has moved out.');return}if(t.k==='goose'){t.honk=.8;snd('honk')}if(t.k==='house'){const w=TOWN.living(S,t);tell(w.length?w.map(p=>TOWN.nameOf(p.n)).join(', ')+' live here.':'Nobody lives here yet.');for(const p of w)p.cheer=.7;snd('squeak');return}if(t.k==='heap'){tell(`${S.food} food. Fed rodents go and find scrap.`);snd('back');return}snd('drop');const k=PLACE[t.k];if(k){const n=o.taps[k]=(o.taps[k]||0)+1,all=[2,3,4,''].map(i=>k+i).filter(k=>TOWN_SAYS[k]);say(all[(n-1)%all.length])}return}
  const w=windowAt(X,Y);if(w>=0){snd('ooh');return}const q=LOOK.from(X,Y);if(inFloor(X,Y))TOWN.play(S,...q)}
// ---------- What the ghost hand shows ----------
function hint(){o.hint=null;if(hold)return;
  if(S.phase==='night'){if(teach===2){const f=target();if(f)o.hint={at:LOOK.at(f.x-24,f.y)}}else if(o.thief){const f=S.foes.find(f=>f.has==='pal');if(f)o.hint={at:LOOK.at(f.x-20,f.y)}}
    // Bessie's egg, explained once
    else if(S.egg&&!S.told.includes('egg')&&S.foes.some(f=>f.has)){const h=TOWN.one(S,'hen');o.hint={at:LOOK.at(h.x+20,h.y-10)};if(!o.eggTold){o.eggTold=1;tell('Tap Bessie!','good',5)}}return}
  const free=TOWN.all(S,'house').find(h=>TOWN.living(S,h).length<TOWN.BEDS);if(!S.told.includes('drag')&&S.nights>0&&free&&TOWN.asleep(S).length){const n=TOWN.one(S,'nest');o.hint={from:LOOK.at(n.x-30,n.y),to:LOOK.at(free.x,free.y)}}
  else if(!S.told.includes('wool')&&S.nights>0&&$('say').hidden&&$('shelf').hidden){if(o.open?.ver!==S.ver)o.open={ver:S.ver,at:TOWN.free(S,{k:'house',id:0},560,250)};if(o.open.at)o.hint={at:LOOK.at(...o.open.at)}}}
// The first lesson: everything slows down once the ants are where the class can see them
const target=()=>S.foes.filter(f=>f.st==='come'&&!f.enter).sort((a,b)=>a.x-b.x)[0];
function lesson(){if(teach!==1)return;const f=target();if(f&&S.folk.some(p=>TOWN.far(p,f)<92)){teach=2;tell('Tap the ants!','good',99);say('townWatch')}}
// ---------- Every frame ----------
function run(dt){now+=dt;if(slow>0)slow-=dt;if(stop>0){stop-=dt;dt=0}const game=dt*(teach===2?.02:slow>0?.3:1);o.rest=(o.rest||0)+game;while(o.rest>=1/60){o.rest-=1/60;TOWN.step(S,1/60);for(const[k,...a]of S.ev.splice(0))ON[k]?.(...a)}
  lesson();const night=S.phase==='night',want=night?1:0;o.dark+=(want-o.dark)*Math.min(1,dt*3.2);if(Math.abs(want-o.dark)<.01)o.dark=want;o.clock=night?Math.min(1,S.nt/((S.plan.at(-1)?.t||30)+18)):o.clock;
  if(o.shake>0)o.shake=Math.max(0,o.shake-dt*26);if(showFood>0&&now>1)showFood=Math.max(0,showFood-dt*4);if(showScrap>0&&now>1)showScrap=Math.max(0,showScrap-dt*4);for(const p of S.folk){if(p.cheer>0)p.cheer-=dt;if(p.fresh>0)p.fresh-=dt;if(p.hello>0&&(p.hello-=dt)<=0&&S.phase==='day'){p.fresh=1.8;p.cheer=.8;snd('squeak')}}for(const t of S.things)for(const k of['pop','bong','honk','bawk'])if(t[k]>0)t[k]-=dt*(k==='bong'?2.4:1);
  if(o.named&&now>o.namedTill)o.named=null;if(o.aim&&(now>o.aimTill||S.phase!=='night'))o.aim=null;if(o.eyes<0&&now>o.eyesBack)o.eyes=Math.floor(Math.random()*LOOK.panes().length);if(sayTill&&now>sayTill)nextLine();if(tellTill&&now>tellTill){tell('');tellTill=0}
  if(night&&!S.taken&&o.thief){o.thief=0;if(S.score.saved)once('thief')}o.fx=o.fx.filter(f=>now<f.t+f.d);o.busy=!!o.held;o.plan=o.held?.b||!$('shelf').hidden;hint();music(dt);hud()}
const paint=()=>LOOK.draw(cx,S,now,o);
function size(){const w=innerWidth,h=innerHeight,d=Math.min(2,devicePixelRatio||1),s=getComputedStyle(document.documentElement),q=k=>parseFloat(s.getPropertyValue('--s'+k))||0;cv.width=w*d;cv.height=h*d;LOOK.fit(w,h,d,{l:q('l'),r:q('r'),t:q('t'),b:q('b')});if(S)paint()}
let last=0;function frame(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;run(dt);paint();requestAnimationFrame(frame)}
// ---------- Opened ----------
// town.html?dev&night=7 pretends that seven levels are done, and that the town learned a little every night
function pretend(n){const got=['mouse mouse mouse rat rat mouse','molerat molerat mouse rat','hamster hamster rat mouse','gerbil guinea hamster gerbil','rat mouse mouse','squirrel squirrel chipmunk chipmunk','mouse chipmunk','mouse rat hamster','molerat hamster','rat squirrel','muskrat muskrat beaver beaver','mouse guinea'];let s={g:5,done:[],rodents:[],town:null};for(let i=0;i<Math.min(12,n);i++){s={...s,done:[...s.done,TOWN.LEVELS[i]],rodents:[...got[i].split(' '),...s.rodents]};const S=TOWN.make(s,TOWN.dice(i+3));for(let k=0;k<3;k++){if(S.scrap>TOWN.price(S,'house')+4&&TOWN.shelf(S).includes('house')&&TOWN.all(S,'house').length<6){const at=TOWN.free(S,{k:'house',id:0},[600,420,620,480,540][k+i%3],[130,390,320,60,240][k+i%3]);if(at)TOWN.buy(S,'house',...at)}}for(const h of TOWN.all(S,'house'))while(TOWN.living(S,h).length<TOWN.BEDS&&TOWN.asleep(S).length)TOWN.moveIn(S,null,h,TOWN.asleep(S)[i%TOWN.asleep(S).length][0]);if(i===n-1){s.town=TOWN.pack(S);S.told=['townFirst','townWatch','drag','townCopy'];return{...s,town:TOWN.pack(S),news:S.news}}S.nights++;S.food+=4;S.scrap+=7;S.told=['townFirst','townWatch','drag','townCopy'];for(const p of S.folk)if(p.h>=0)p.l=Math.min(TOWN.BEST,p.l+(p.l?1:3));s={...s,town:TOWN.pack(S)}}return s}
function begin(save){S=TOWN.make(save);S.ev=[];o.fx=[];o.calm=0;const late=save.news||S.news,first=late.includes('coop')&&S.nights<1;keep();
  if(S.party&&once('townParty'))say('townParty');else if(late.length>2){once('townFirst');say('townGrown')}else if(first&&once('townFirst')){say('townFirst');S.folk.forEach((p,i)=>{p.hello=2.4+i*1.7})}else{const k=late.filter(k=>k!=='coop').map(k=>'town'+k[0].toUpperCase()+k.slice(1)).filter(k=>TOWN_SAYS[k]);if(k.length)say(...k)}
  for(const id of late)for(const[k]of TOWN.BRINGS[id])for(const t of TOWN.all(S,k).slice(-1)){t.pop=.5;fx('ears',t.x,t.y,1.2,{t:now+.3})}
  for(const[k,i]of[['food','food'],['scrap','scrap'],['books','book'],['folk','mouse']])$(k).querySelector('img').src=LOOK.badge(i);keep();hud();size()}
$('moon').onclick=night;$('hammer').onclick=()=>{wake();snd('lift');openShelf($('shelf').hidden)};$('say').onclick=()=>{wake();nextLine()};document.querySelector('.sound').onclick=()=>{flipSound();wake();if(mute)hush()};
// Without a finger or a mouse: the arrows aim, and the space bar pounces. Without aiming he goes for the worst of them. By day the space bar gives a sleeper a home
const worst=()=>S.foes.filter(f=>f.st!=='gone'&&f.st!=='flee'&&!f.fly&&f.x<L).sort((a,b)=>(b.has==='pal')-(a.has==='pal')||!!b.grab-!!a.grab||!!b.has-!!a.has||a.x-b.x)[0];
function keys(e){if(e.key==='e'&&S.phase==='night'){TOWN.layEgg(S);return}
  let a={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],go=e.key===' '||e.key==='Enter';if(!a&&!go||e.target.closest?.('button,a'))return;e.preventDefault();wake();
  if(S.phase!=='night'){if(!go||e.repeat)return;const h=TOWN.all(S,'house').find(h=>TOWN.living(S,h).length<TOWN.BEDS),p=h&&TOWN.welcome(S,h);if(p){showFood=0;tell(`${TOWN.nameOf(p.n)} moves in.`,'good',4);snd('yes');keep()}else tell(h&&TOWN.asleep(S).length?`A welcome dinner costs ${TOWN.DINNER} food.`:h?'Everybody has a home.':'Every house is full.');return}
  if(a){if(LOOK.V.tall)a=[a[1],a[0]];const[x,y]=o.aim||[S.dot.x,S.dot.y];o.aim=[Math.max(16,Math.min(L-14,x+a[0]*30)),Math.max(10,Math.min(D-8,y+a[1]*30))];o.aimTill=now+4;return}
  if(e.repeat)return;const f=worst();if(o.aim)strike(...o.aim);else if(f)strike(f.x-20,f.y)}
const xy=e=>[e.clientX,e.clientY,e.pointerType!=='mouse'];
cv.addEventListener('pointerdown',e=>{if(finger!==null&&hold)return;finger=e.pointerId;try{cv.setPointerCapture(e.pointerId)}catch{}down(...xy(e));e.preventDefault()});
addEventListener('pointermove',e=>{if(e.pointerId===finger)drag(...xy(e))});addEventListener('pointerup',e=>{if(e.pointerId===finger){finger=null;up()}});addEventListener('pointercancel',e=>{if(e.pointerId===finger)cancel()});
$('shelf').addEventListener('pointerdown',e=>{if(finger!==null&&hold)return;const b=e.target.closest('button');if(!b)return;wake();const k=b.dataset.k;if(!TOWN.can(S,k)){place(k);return}finger=e.pointerId;hold={x0:e.clientX,y0:e.clientY,touch:e.pointerType!=='mouse',card:k};e.preventDefault()});
// Enter on a card with the keyboard. A finger or a mouse has already been dealt with
$('shelf').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!e.detail)place(b.dataset.k)});
addEventListener('keydown',e=>{if(e.key==='Escape')openShelf(false);else keys(e)});addEventListener('pagehide',()=>{if(S.phase==='night')keep()});addEventListener('pageshow',e=>{if(e.persisted)location.reload()});addEventListener('resize',size);document.addEventListener('visibilitychange',()=>{if(document.hidden){cancel();if(S.phase==='night')keep();hush();ac?.suspend?.()}else ac?.resume?.()});cv.addEventListener('contextmenu',e=>e.preventDefault());
speakers();size();const ask=DEV&&/night=(\d+)/.exec(location.search);// Nobody lives here before the coop is cleared
{const k=openTown();if(!DEV&&!k.done.length)location.replace('index.html');begin(ask?pretend(+ask[1]):k.done.length?k:{...k,done:['coop'],rodents:['mouse','rat','mouse','mouse','rat','mouse']})}
(document.fonts?.load('800 20px Grandstander')||Promise.resolve()).catch(()=>{}).finally(()=>requestAnimationFrame(frame));
return{get S(){return S},get o(){return o},get now(){return now},get teach(){return teach},run,paint,down,drag,up,night,begin,tell,ON}})();
