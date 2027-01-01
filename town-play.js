// Rodent Town, played: fingers, buttons, sounds, and who says what. The rules are in town-rules.js and the pictures in town-look.js.
"use strict";
const PLAY=(()=>{
const $=i=>document.getElementById(i),cv=$('stage'),cx=cv.getContext('2d'),{T,L,D}=TOWN,FACE={Polkadot:'dot',Playdough:'mayor',Carpenter:'carpenter',Royal:'royal','Cousin Buck':'buck',Chestnut:'chestnut',Luna:'luna','The mouse chef':'chef',Arlow:'arlow',Epicurus:'epicurus','The goose':'goose'};
// The name on the card, what it does, and good places for it, the best one first
const GOODS={
sling:['Slingshot','Hits one bug at a time.',[640,210],[600,120],[600,300],[700,160],[700,270],[520,210],[640,60],[640,360],[540,130],[540,300],[760,110],[760,310]],
spring:['Bedspring','Throws bugs back to the door.',[780,210],[720,110],[720,310]],caps:['Hubcaps','Bugs have to walk around them.',[820,160],[820,270],[760,60],[760,360],[700,210]],hose:['Hose','Bugs are slow on the wet floor.',[680,160],[680,260],[640,100]],horn:['Music','Small bugs stop and dance.',[680,240],[600,210]],
hive:['Beehive','Honey by day, angry bees by night.',[760,210],[760,110],[760,310],[690,370]],cellar:['Cellar','Every second thief runs off with fake cheese.',[300,160],[450,390],[200,390]],bell:['Bell tower','Scares the first bug that grabs a rodent. Ding dong!',[480,80],[560,390],[440,390]],market:['Market',`Swaps ${TOWN.SELL[0]} spare food for ${TOWN.SELL[1]} scrap every morning.`,[420,290],[330,60],[560,300]],fountain:['Fountain','Splash! It is only here to be nice.',[500,210],[420,290]],bloom:['Flowers','They smell wonderful. That is all they do.',[560,390],[420,390],[640,300],[640,120]],
house:['House','Three rodents move in, and they find scrap.',[500,330],[420,60],[330,390],[560,60]],garden:['Garden','Grows 2 food every night.',[300,300],[200,390],[420,390],[120,300],[300,60]],statue:['Statue','A statue of Dot. It does nothing, beautifully.',[160,400],[300,390],[450,120]]};
// What a tap on somebody's place says again
const PLACE={school:'townCrawl',shop:'townShop',gym:'townRoyal',tower:'townFeeders',perch:'townSheshed',kitchen:'townPantry',pond:'townBasement',den:'townPark',goose:'townPond'};
let finger=null,S,now=0,o={taps:{},dark:0,clock:0,fx:[],eyes:1,shake:0},hold=null,slow=0,stop=0,sayTill=0,tellTill=0,lines=[],showFood=0,showScrap=0;
// ---------- Sound ----------
let ac=null,bus=null,beat=0,voice=null;
const wake=()=>{try{if(!ac){ac=new AudioContext;bus=ac.createGain();bus.connect(master(ac))}ac.resume?.();bus.gain.value=mute?0:1}catch{}};
const N=(n,at=0,v=.06,d=.2)=>pluck(ac,bus,ac.currentTime+.01+at,n,v,d);
const SND={lift:()=>N(76,0,.045,.12),drop:t=>{noise(ac,bus,t,.07,{v:.12,f:300});N(60,.03,.06,.16)},yes:()=>[67,72,76].forEach((n,i)=>N(n,i*.06,.05)),no:()=>N(52,0,.06,.12),leap:t=>tone(ac,bus,t,190,.24,{v:.06,to:560}),pow:t=>{noise(ac,bus,t,.13,{v:.22,f:420});tone(ac,bus,t,240,.2,{v:.09,to:80})},miss:t=>noise(ac,bus,t,.09,{v:.09,f:260}),hit:t=>noise(ac,bus,t,.05,{v:.06,f:900}),out:()=>N(84+Math.floor(Math.random()*4)*2,0,.035,.12),bong:t=>{tone(ac,bus,t,520,.5,{type:'sine',v:.07,to:505});tone(ac,bus,t,1310,.3,{type:'sine',v:.03})},boing:t=>{tone(ac,bus,t,130,.45,{v:.1,to:760});tone(ac,bus,t+.1,300,.4,{type:'sine',v:.05,to:150})},ooh:()=>{N(79,0,.03,.1);N(83,.08,.03,.12)},flop:t=>tone(ac,bus,t,330,.2,{v:.045,to:150}),trick:t=>{noise(ac,bus,t,.06,{v:.1,f:620});N(72,0,.03,.1)},learned:()=>[67,71,74,79,83].forEach((n,i)=>N(n,i*.09,.06,.4)),steal:()=>{N(64,0,.05,.12);N(58,.09,.05,.2)},back:()=>{N(69,0,.045,.12);N(76,.07,.045,.16)},grab:()=>[70,64,70,64].forEach((n,i)=>N(n,i*.1,.07,.12)),saved:()=>[72,76,79,84].forEach((n,i)=>N(n,i*.08,.07,.3)),lost:()=>[67,63,60,55].forEach((n,i)=>N(n,i*.28,.06,.6)),honk:t=>{for(const q of[0,.24])tone(ac,bus,t+q,330,.18,{type:'sawtooth',v:.09,to:250,cut:1500})},egg:t=>cluck(ac,bus,t,'love',.09),cluck:t=>cluck(ac,bus,t,'coming',.08),song:()=>[72,76,79,76,81,79,76,72,74,72].forEach((n,i)=>N(n,i*.34,.05,.4)),dawn:()=>[60,64,67,72,76].forEach((n,i)=>N(n,i*.13,.055,.6)),dusk:()=>[72,67,64,60].forEach((n,i)=>N(n,i*.16,.05,.6)),buzz:t=>tone(ac,bus,t,210,.26,{type:'sawtooth',v:.025,to:260,cut:900}),ring:t=>{for(let i=0;i<4;i++){tone(ac,bus,t+i*.42,i%2?523:659,.9,{type:'sine',v:.1,to:i%2?520:655});tone(ac,bus,t+i*.42,i%2?1570:1977,.35,{type:'sine',v:.03})}},squeak:t=>tone(ac,bus,t,900+Math.random()*500,.09,{type:'sine',v:.05,to:1500}),purr:t=>{for(let i=0;i<7;i++)noise(ac,bus,t+i*.07,.05,{v:.05,f:130})},ladle:t=>tone(ac,bus,t,700,.25,{type:'sine',v:.07,to:680})};
const snd=k=>{if(mute||!ac)return;try{SND[k]?.(ac.currentTime+.01)}catch{}};const buzz=p=>{try{if(!mute)navigator.vibrate?.(p)}catch{}};
// A few quiet notes, so that the night has a pulse. They get quicker when somebody is being carried
const TUNE={night:[45,,52,57,,52,48,,43,,50,55,,50,47,],day:[60,,,67,,,64,,,,62,,,69,,]};
function music(dt){if(mute||!ac||ac.state!=='running')return;const night=S.phase==='night',len=night?S.taken?.17:.29:.42;if((music.t=(music.t||0)+dt)<len)return;music.t=0;const n=TUNE[night?'night':'day'][beat++%16];if(n)try{N(n+(beat%64>32?(night?-2:5):0),0,night?.035:.018,.5)}catch{}}
// ---------- Words on the screen: one bubble, and one short strip ----------
// The recordings may not be there. The words are on the screen anyway
// They are big, so the first line may have to wait for them
let voices='coming',current='';document.head.append(Object.assign(document.createElement('script'),{src:'voice-town.js',onload(){voices='here';if(current&&o.unsaid===current)recite(current)},onerror(){voices='none'}}));
// Says a line out loud. On a phone the first one has to wait for a tap as well
function recite(k){o.unsaid='';const v=voices==='here'&&VOICE_TOWN[k],[who,s]=TOWN_SAYS[k];if(mute)return;if(v){voice=new Audio('data:audio/mpeg;base64,'+v.mp3);voice.play().catch(e=>{if(e.name==='NotAllowedError'&&!mute&&current===k){o.unheard=k;sayTill=Infinity}});sayTill=Math.max(sayTill,now+v.d+.6)}else if(voices==='coming'){o.unsaid=k;sayTill+=8}
  else if(ac)try{babble(ac,bus,ac.currentTime+.02,s,{Playdough:620,'The mouse chef':560,Chestnut:520,Luna:240,Arlow:170,Royal:210,'The goose':300}[who]||270,.04)}catch{}}
const hush=()=>{voice?.pause();voice=null};
function nextLine(){hush();o.unheard=o.unsaid='';const k=current=lines.shift()||'';$('say').hidden=!k;if(!k){sayTill=0;if(o.advise&&S.phase==='day'&&$('shelf').hidden){o.advise=0;advise()}return}const[who,s]=TOWN_SAYS[k];$('say').querySelector('img').src=LOOK.face(FACE[who]);$('say').querySelector('b').textContent=who;$('say').querySelector('i').textContent=s;sayTill=now+2+s.length*.055;recite(k)}
const say=(...k)=>{lines=k;nextLine()},once=k=>{if(S.told.includes(k))return false;S.told.push(k);return true};
function tell(s,cls='',d=3.4){const e=$('tell');e.hidden=!s;e.textContent=s||'';e.className=cls;const low=!LOOK.V.tall&&S&&TOWN.peace(S)&&$('say').hidden&&$('shelf').hidden;e.style.top=low?'auto':Math.round(LOOK.V.band+(LOOK.V.tall?8:6))+'px';e.style.bottom=low?'14px':'auto';tellTill=now+d}
// ---------- The save. A night that is not over counts for nothing yet, except who was lost ----------
function keep(lost){if(!DEV&&!kept().done.length)return;const w=TOWN.pack(S);
  // The town went on in another tab, or a new game was started there
  if(!keepTown(w,lost))location.reload()}
// ---------- The boxes and buttons ----------
const put=(id,n)=>{const e=$(id).querySelector('b');if(e.textContent!==String(n)){const up=e.textContent!==''&&+e.textContent<n;e.textContent=n;if(up){$(id).classList.remove('up');void $(id).offsetWidth;$(id).classList.add('up')}}};
function hud(){const night=S.phase==='night',real=TOWN.real(S),shelf=TOWN.shelf(S),first=!S.told.includes('built');document.body.classList.toggle('night',night);put('food',S.food-Math.round(showFood));$('food').classList.toggle('low',S.food<1);put('scrap',S.scrap-Math.round(showScrap));const calm=TOWN.peace(S);document.body.classList.toggle('peace',calm);$('books').hidden=!TOWN.one(S,'school');put('books',S.books);put('folk',calm?`${S.folk.filter(p=>p.glad).length}/${S.folk.length}`:S.folk.length);if(calm&&!o.calm){o.calm=1;const e=$('folk');e.title='Happy rodents';e.querySelector('img').alt='Happy rodents';e.querySelector('img').src=LOOK.badge('heart');$('moon').querySelector('small').textContent='Sleep'}
  const quiet=!o.pick&&!lines.length&&$('shelf').hidden&&$('morning').hidden;$('hammer').hidden=!shelf.length;$('hammer').classList.toggle('glow',first&&!night&&quiet);$('moon').classList.toggle('glow',(real||calm&&!TOWN.wishes(S).length)&&!first&&quiet);$('moon').querySelector('small').hidden=real;$('out').classList.toggle('glow',!night&&!real&&!first&&!S.party&&S.nights>0&&$('morning').hidden);$('shelf').classList.toggle('first',first)}
// Scrap also comes in at night, so the cards are changed in place: a finger or the keyboard never loses the one it is on
const NEWS=['hive','bell','cellar','market','fountain','bloom'],isNew=k=>NEWS.includes(k)&&!S.told.includes('had-'+k)&&!TOWN.one(S,k);
let shown='';function shelfNow(){const e=$('shelf');if(e.hidden)return;const all=TOWN.shelf(S),keys=[...all.filter(isNew),...all.filter(k=>!isNew(k))],mark=keys.join();if(mark!==shown||!e.children.length){shown=mark;e.innerHTML=keys.map(k=>`<button data-k="${k}"${isNew(k)?' class="new"':''}><img class="pic" alt="" src="${LOOK.card(k)}"><em>${GOODS[k][0]}</em><span></span></button>`).join('')}
  keys.forEach((k,i)=>{const b=e.children[i],full=TOWN.left(S,k)<1,cost=TOWN.price(S,k),now=`${full}${cost}${TOWN.can(S,k)}`;if(b.dataset.now===now)return;b.dataset.now=now;b.classList.toggle('no',!TOWN.can(S,k));b.setAttribute('aria-label',`${GOODS[k][0]}. ${GOODS[k][1]} ${full?'No more of those.':cost+' scrap'}`);b.lastChild.innerHTML=full?'Full':`<img alt="" src="${LOOK.badge('scrap')}">${cost}`})}
const longRow=()=>$('shelf').classList.toggle('wide',$('shelf').scrollWidth>$('shelf').clientWidth+2);
const openShelf=v=>{$('shelf').hidden=!v;setTimeout(longRow);$('hammer').setAttribute('aria-expanded',v);shown='';if(v)tell('');shelfNow();if(v){$('say').hidden=true;lines=[];sayTill=0;o.unheard=o.unsaid=current='';if(!S.told.includes('built'))tell('Build a slingshot!','good',9)}};
// By day in peace the traps are toys
const CALM={spring:'Trampoline: Boing! Everybody gets a turn.',hose:'Water slide: Wheee!',horn:'Music: It plays all day.',bell:'Bell tower: Ding dong! Dinner!',cellar:'Cellar: It smells wonderful in there.',hive:'Beehive: Honey every morning.',garden:'Garden: Grows 4 food every night.'},about=k=>TOWN.peace(S)&&CALM[k]||`${GOODS[k][0]}: ${GOODS[k][1]}`;
// What a wish sounds like when it comes true
const YAY={school:'Once upon a time...',gym:'Faster!',pond:'Splash!',den:'I won!',garden:'Carrots!',kitchen:'Yum!',perch:'Whoosh!',hive:'Sweet!',market:'Ooh, cheese!',bell:'Ding dong!',cellar:'Mmm, cheese!',fountain:'Splash!',bloom:'Aaah!',statue:'So shiny!',spring:'Boing!',hose:'Wheee!',horn:'La la la!'};
// ---------- Things that fly off ----------
const fx=(k,x,y,d,more)=>{o.fx.push({k,x,y,d,t:now,s:1,...more});if(o.fx.length>60)o.fx.shift()},word=(p,s,col,z)=>fx('word',p.x,p.y,1.1,{s,col,z});
const ON={
bong:p=>{fx('tap',p.x,p.y,.4);const w=S.things.filter(t=>t.k==='caps').sort((a,b)=>TOWN.far(a,p)-TOWN.far(b,p))[0];if(w)w.bong=1;snd('bong')},throw:()=>snd('flop'),hit:f=>{fx('puff',f.x,f.y,.25,{s:.3});snd('hit')},
coin:(f,n)=>fx('home',f.x,f.y,.7,{i:'scrap',X:f.x-30,Y:Math.max(0,f.y-60)}),out:f=>{if(f.won)fx('word',L-14,f.y,.8,{s:'Bye!',z:16});snd('out')},flee:f=>fx('puff',f.x,f.y,.3,{s:.5}),
buzz:t=>{snd('buzz');if(!t.said||now-t.said>3){t.said=now;word(t,'Bzzz!','#ffe07a',20)}},wood:f=>{fx('word',L-20,f.y,1.4,{s:'Fake cheese!',z:18,col:'#ffe07a'});snd('boing')},ring:b=>{b.ring=3.5;fx('word',b.x,b.y,1.6,{s:'DING DONG!',z:26,col:'#ffe07a'});snd('ring');buzz([80,40,80])},
glad:p=>{p.cheer=1.6;tell(`${TOWN.nameOf(p.n)} is happy!`,'good',2.2);for(let i=0;i<4;i++)fx('heart',p.x+(i%2?16:-16),p.y,1.3,{t:now+i*.16});snd('saved')},allglad:()=>{o.feast=now+9;o.next=now+8;if(once('townFeast')){say('townFeast');o.justSaid=now}tell('Everybody is happy!','good',7)},
steal:f=>{snd('steal');word(f,f.has==='book'?'−1 book':'−1','#ffb3c8')},back:(k,f)=>{const h=TOWN.one(S,k==='food'?'heap':'school');if(h)fx('home',f.x,f.y,.6,{i:k,X:h.x,Y:h.y});snd('back')},
wonback:f=>{const h=TOWN.one(S,'school');if(h)fx('home',f.x,f.y,.8,{i:'book',X:h.x,Y:h.y});tell('Your book is back!','good');snd('saved')},
grab:()=>{snd('grab');buzz([30,40,30])},taken:(p,f)=>{tell(`That ${{spider:'spider',big:'giant spider'}[f.k]||'bug'} has ${TOWN.nameOf(p.n)}!`,'bad',99);snd('grab');buzz([60,40,60]);slow=still.matches?0:1.3;o.thief=now},
saved:p=>{tell(`${TOWN.nameOf(p.n)} is safe!`,'good');p.cheer=2;p.fresh=2.4;fx('ears',p.x,p.y,1);snd('saved');slow=0},
lost:p=>{tell(`${TOWN.nameOf(p.n)} was carried off.`,'bad',5);snd('lost');keep([p.k])},homeagain:p=>{tell(`Only practice. ${TOWN.nameOf(p.n)} walks home.`,'',4);p.cheer=1},gotaway:f=>fx('word',L-20,f.y,.9,{s:f.has==='book'?'Hey!':'Mine!',z:16}),
honk:b=>{b.honk=1.4;fx('word',b.x,b.y,1.2,{s:'HONK!',z:26,col:'#ffe07a'});snd('honk')},chew:t=>{fx('puff',t.x,t.y,.3,{s:.4});snd('hit')},broke:t=>{fx('puff',t.x,t.y,.6);snd('miss')},egg:h=>{once('egg');h.bawk=1;word(h,'Bawk!');snd('egg')},
boing:t=>{fx('slam',t.x,t.y,.5);fx('word',t.x,t.y,.9,{s:'BOING!',z:24,col:'#ffe07a'});snd('boing');buzz(24)},song:t=>{for(let i=0;i<9;i++)fx('notes',t.x,t.y,1.1,{t:now+i*.5});snd('song')},ladle:t=>{word(t,'BONK!');snd('ladle')},royal:t=>{word(t,'BRO!');snd('bong')},hoot:t=>{fx('word',t.x,t.y,1.2,{s:'HOO!',z:24,col:'#cfeefc'});snd('ooh')},light:()=>{tell('Almost morning!');snd('cluck')},home:p=>{p.fresh=3;p.cheer=1.2},dawn:morning};
// ---------- Night and morning ----------
// What the first gangs are after tonight, in one line
const NAMES={ant:['ant','ants'],silver:['silverfish','silverfish'],spider:['spider','spiders'],centi:['centipede','centipedes'],big:['giant spider','giant spiders'],snake:['snake','snakes']};
function tonight(){const n={};for(const g of S.plan)n[g.k]=(n[g.k]||0)+g.n;const a=Object.entries(n).map(([k,m])=>`${m} ${NAMES[k][m>1?1:0]}`);return'Tonight: '+(a.length>1?a.slice(0,-1).join(', ')+' and ':'')+a.at(-1)+'.'}
function night(){if(S.phase==='night')return;cancel();o.gifts=[];wake();openShelf(false);say();S.ev=[];$('morning').hidden=true;const at=S.folk.map(p=>[p.x,p.y]);TOWN.nightfall(S);S.folk.forEach((p,i)=>{[p.x,p.y]=at[i];p.st='back'});LOOK.forget();tell(S.quiet?'Good night!':S.practice?'Practice. Nothing can be lost.':'','',4);snd('dusk');hud()}
// Everything is saved before anything is said
function morning(s){keep();snd('dawn');o.thief=0;cancel();openShelf(false);
  const quiet=s.quiet,row=(i,t,bad)=>`<li${bad?' class="bad"':''}><img alt="" src="${LOOK.badge(i)}">${t}</li>`,n=(k,w)=>`${k} ${w}${k===1?'':'s'}`,clean=s.food<1&&s.books<1&&!s.lost.length;
  $('morning').innerHTML=`<h2>${s.lost.length?`${TOWN.nameOf(S.gone.at(-1).n)} was carried off.`:quiet?'Good morning!':clean?'Nothing got away!':'Good morning!'}</h2><ul>${quiet?row('ant','The bugs ate from the bowl'):row('ant',`${s.out} of ${s.total} bugs stopped`)}${s.food>0&&!s.practice?row('food',`${s.food} food stolen`,1):''}${s.books>0&&!s.practice?row('book',`${n(s.books,'book')} stolen`,1):''}${s.grown?row('food',`${s.grown} food grew`):''}${s.scrap+s.found?row('scrap',`${s.scrap+s.found} scrap found`):''}${s.wood?row('food',`${n(s.wood,'bug')} got fake cheese`):''}${s.eaten?row('mouse',`${s.eaten} food eaten for dinner`):''}${s.sold?row('scrap',`${TOWN.SELL[0]} food sold for ${TOWN.SELL[1]} scrap`):''}</ul><b>${s.practice&&!quiet?'Good practice':'Start the day'}</b>`;$('morning').hidden=false;
  const k=s.lost.length?'townLost':s.practice?'':s.wonBack&&once('townWonBack')?'townWonBack':s.saved&&once('townSaved')?'townSaved':s.books>0&&once('townStolen')?'townStolen':clean&&s.total>20&&once('townSelf')?'townSelf':'';o.after=k;keep();hud()}
function wakeUp(){if($('morning').hidden)return;$('morning').hidden=true;wake();snd('yes');if(peaceBegins())o.advise=1;else if(o.after)say(o.after);else advise();o.after='';hud()}
// A building that is new in the row of cards, said once
function fresh(){const k=NEWS.find(k=>TOWN.shelf(S).includes(k)&&!TOWN.one(S,k)&&!S.told.includes('new-'+k));if(!k)return false;once('new-'+k);tell(`New: ${GOODS[k][0]}! ${GOODS[k][1]}`,'good',7);return true}
// In peace: a wish, and when there is none, what else would help
function calmAdvice(){const p=TOWN.wishes(S)[0],beds=TOWN.asleep(S).reduce((a,e)=>a+e[1],0);if(p)tell(wishOf(p),'good',8);else if(o.freed){tell(`The slingshots are ${o.freed} scrap now. Build something nice!`,'good',8);o.freed=0}else if(S.food<S.folk.length&&TOWN.left(S,'garden')>0)tell('Dinner is getting small. Plant a garden!','',6);else if(beds&&TOWN.can(S,'house'))tell(`${beds} rodents still need a home. Build a house!`,'',6);else tell('No more wishes today. Good night!','good',6)}
// Said once, when the story is over and the last real night too
const PEACE=['townPeace','townPeace2','townPeace3'],peaceBegins=(...before)=>{if(!TOWN.peace(S)||!once('townPeace'))return false;const n=TOWN.disarm(S);o.freed=n;say(...before,...PEACE);keep();return true};
// One line about what to do next, by day
function advise(){if(gift())return;if(!S.told.includes('built'))tell(TOWN.real(S)?'Bugs are coming tonight. Tap the hammer!':'Tap the hammer, and build a slingshot!','',9);else if(!TOWN.peace(S)&&fresh())o.next=now+7;else if(TOWN.real(S))tell(tonight(),'',7);else if(TOWN.peace(S))calmAdvice();else if(!S.party)tell('All quiet. Go and find more rodents!','',7)}
const wishOf=p=>`${TOWN.nameOf(p.n)} wants to ${TOWN.WISH[p.want]}. ${TOWN.one(S,p.want)?'Drag them there!':`Build ${p.want==='bloom'?'flowers':'a '+GOODS[p.want][0].toLowerCase()}!`}`;
// ---------- Fingers ----------
const Z=()=>LOOK.V.z,near=(x,y,X,Y,up,r)=>{const[a,b]=LOOK.at(x,y);return Math.hypot(a-X,(b-up*Z()-Y))<Math.max(r*Z(),22)};
const palAt=(X,Y)=>(S.phase==='day'?TOWN.wishes(S):[]).find(p=>{const[x,y,s]=LOOK.wishAt(p);return Math.abs(X-x)<23*s&&Math.abs(Y-y)<24*s})||S.folk.filter(p=>p.h>=0&&p.st!=='taken').map(p=>{const[a,b]=LOOK.at(p.x,p.y);return[Math.hypot(a-X,b-18*Z()-Y),p]}).filter(q=>q[0]<Math.max(26*Z(),24)).sort((a,b)=>a[0]-b[0])[0]?.[1];
const thingAt=(X,Y)=>S.things.filter(t=>{const[a,b]=LOOK.at(t.x,t.y),r=T[t.k].r*Z();if(T[t.k].wall){const w=T.caps.wall*LOOK.V.ky;return LOOK.V.tall?Math.abs(X-a)<w&&Math.abs(Y-b+10*Z())<26:Math.abs(X-a)<24&&Math.abs(Y-b+8*Z())<w}return Math.abs(X-a)<Math.max(r*1.05,22)&&Y>b-Math.max(r*1.5,34*Z())&&Y<b+r*.8}).sort((a,b)=>b.y-a.y)[0];
const windowAt=(X,Y)=>LOOK.panes().findIndex(([x,y,w,h])=>Math.abs(X-x)<w/2+6&&Math.abs(Y-y)<h/2+6);
// A thing that is dragged floats above the finger. One that is only tapped lands right there
const lift=h=>h.pick&&!h.far?0:h.touch?34:8;
function down(X,Y,touch){wake();if(!$('morning').hidden){wakeUp();return}if(!$('say').hidden&&S.phase!=='night'&&lines.length&&!o.unheard)nextLine();
  if(o.pick){hold={X,Y,x0:X,y0:Y,touch,card:o.pick,pick:1,on:1};drag(X,Y);return}
  if(S.phase==='night'){const hen=TOWN.one(S,'hen');if(S.egg&&hen&&near(hen.x+20,hen.y,X,Y,30,62)){TOWN.layEgg(S);return}const w=windowAt(X,Y);if(w>=0){blink(w);return}hold={X,Y,x0:X,y0:Y,touch,t:thingAt(X,Y)};return}
  if(!$('shelf').hidden)openShelf(false);
  const p=palAt(X,Y),t=!p&&thingAt(X,Y);hold={X,Y,x0:X,y0:Y,touch,p,t};if(p)p.held=1}
function drag(X,Y){const h=hold;if(!h)return;h.X=X;h.Y=Y;if(Math.hypot(X-h.x0,Y-h.y0)>12)h.far=1;if(!h.on){const a=Math.abs(X-h.x0),b=Math.abs(Y-h.y0);if(Math.hypot(a,b)<9)return;
    // Sideways over a long row of cards is scrolling
    if(h.card&&$('shelf').classList.contains('wide')&&a>b){hold=null;return}h.on=1;o.named=null;
    if(h.p)o.held={p:h.p};else if(h.t&&!T[h.t.k].fixed&&S.phase==='day')o.held={b:h.t,x:h.t.x,y:h.t.y};else if(h.card)o.held={b:{k:h.card,id:0,hp:T[h.card].hp||9,wait:0}};else{hold=null;return}snd('lift');buzz(8);$('shelf').classList.toggle('faint',!!h.card)}
  const q=o.held;if(!q)return;if(q.b){const[x,y]=LOOK.from(X,Y-lift(h)),at=TOWN.free(S,q.b,Math.max(0,Math.min(L,x)),Math.max(0,Math.min(D,y)),q.b.id?120:90),off=h.card&&(!inFloor(X,Y)||!h.pick&&onShelf(X,Y));q.bad=!at||off;[q.x,q.y]=at&&!off?at:[x,y]}else{q.X=X;q.Y=Y-(h.touch?18:0)}}
// Let go over the cards, and nothing is built
const onShelf=(X,Y)=>{const r=$('shelf').getBoundingClientRect();return X>r.left&&X<r.right&&Y>r.top&&Y<r.bottom};
const inFloor=(X,Y)=>{const[x,y]=LOOK.from(X,Y);return x>0&&x<L-10&&y>-10&&y<D-2};
// The phone took the finger away, or the night began: nothing is bought or moved
function cancel(){o.pick='';$('shelf').classList.remove('faint');finger=null;if(hold?.p)hold.p.held=0;hold=null;o.held=null}
// Only the finger is gone: what was waiting for a place still waits
function letGo(){const k=o.pick;cancel();if(k){o.pick=k;aim(k)}}
function up(){$('shelf').classList.remove('faint');const h=hold,q=o.held;if(!h)return;hold=null;o.held=null;if(h.p)h.p.held=0;
  if(!h.on){if(h.card)pick(h.card);else tapped(h);return}
  if(!q)return;if(q.b){if(q.bad){snd('no');if(h.pick){tell('It doesn’t fit there.','bad',3);aim(h.card)}return}o.pick='';const at=[q.x,q.y];if(q.b.id){if(TOWN.move(S,q.b,...at))dropped(q.b);else snd('no');if(h.card==='gift'){tell('');advise()}}else{const t=TOWN.buy(S,q.b.k,...at);if(t)bought(t);else snd('no')}return}
  // Somebody who is put down next to a place goes to work there
  const w=LOOK.from(h.X,h.Y),p=q.p;p.x=Math.max(10,Math.min(L-60,w[0]));p.y=Math.max(14,Math.min(D-10,w[1]));const wish=p.want&&TOWN.all(S,p.want).find(t=>TOWN.far(t,p)<T[t.k].r+58);
  const job=wish||S.things.filter(t=>TOWN.JOBS.includes(t.k)&&TOWN.far(t,p)<T[t.k].r+46).sort((a,b)=>TOWN.far(a,p)-TOWN.far(b,p))[0];p.go={x:p.x,y:p.y,t:job?14:3,at:job?.k};p.st='walk';p.cheer=.4;snd('drop');if(wish){wish.pop=.35;if(wish.k==='bell')wish.ring=1.6;fx('word',wish.x,wish.y,1.5,{s:YAY[wish.k],z:22,col:'#ffe07a'});const k={bell:'ring',spring:'boing',horn:'song',hive:'buzz'}[wish.k];if(k)snd(k);o.next=now+2.3;TOWN.grant(S,p);keep()}else if(p.want)tell(wishOf(p),'good',5)}
const dropped=t=>{once('had-'+t.k);t.pop=.35;fx('puff',t.x,t.y,.4);snd('drop');buzz([12,40,18]);if(T[t.k].reach)ring(t,2.4);keep();shelfNow();hud()},ring=(t,d)=>{o.ring=t;o.ringTill=now+d};
function bought(t){showScrap=0;const glad=S.ev.some(e=>e[0]==='glad');for(const[k,...a]of S.ev.splice(0))ON[k]?.(...a);dropped(t);setTimeout(()=>snd('yes'),120);const first=once('built');if(!glad)tell('');if(first||S.phase==='night')openShelf(false);if(first)tell('Now tap the moon, and watch!','good',9);else if(glad)o.next=now+2.3;else if(once('tip-'+t.k))tell(about(t.k),'good',5);else if(S.phase==='day'&&once('tip-move'))tell('You can drag everything to another place.','',5);keep()}
// What a finished level brought: the player says where it goes. Until then, and if the page is closed, it stands in a good place already
const WHOSE={school:'the school',shop:'the workshop',gym:'Royal’s gym',tower:'Chestnut’s tower',perch:'Luna’s perch',kitchen:'the kitchen',pond:'Arlow’s pond',den:'Epicurus’ den',goose:'the goose'};
function gift(){const t=o.gifts?.shift();if(!t||S.phase!=='day')return false;cancel();o.gift=t;o.pick='gift';aim('gift');snd('lift');tell(`Where should ${WHOSE[t.k]||'the '+GOODS[t.k][0].toLowerCase()} go? Tap the floor!`,'good',99);return true}
const poor=k=>{if(TOWN.can(S,k))return false;snd('no');tell(TOWN.left(S,k)<1?'No more of those.':'Not enough scrap yet.');return true},goodSpot=k=>{const a=GOODS[k].slice(2);return a.map(q=>TOWN.free(S,{k,id:0},...q,24)).find(Boolean)||TOWN.free(S,{k,id:0},...a[0])};
// A card that is tapped waits for a second tap, on the floor. Until then it shows a good place
function aim(k){if(k==='gift'){o.held={b:o.gift,x:o.gift.x,y:o.gift.y};return}const at=goodSpot(k);if(at)o.held={b:{k,id:0,hp:T[k].hp||9,wait:0},x:at[0],y:at[1]}}
function pick(k){if(poor(k))return;openShelf(false);o.pick=k;aim(k);snd('lift');buzz(8);tell('Tap where it goes!','good',99)}
// The keyboard cannot point, so it builds in the good place at once
function place(k){if(poor(k))return;const at=goodSpot(k),t=at&&TOWN.buy(S,k,...at);if(t)bought(t);else snd('no')}
const blink=w=>{if(w===o.eyes){o.eyes=-1;o.eyesBack=now+7;snd('squeak')}};
function tapped({p,t,X,Y}){if(p){p.cheer=.8;snd('squeak');o.named=p;o.namedTill=now+4.5;tell(p.want?wishOf(p):TOWN.habitOf(p.n),p.want?'good':'',4.5);return}
  const lost=LOOK.portraitAt(S,X,Y);if(lost){tell(`${TOWN.nameOf(lost.n)}. ${TOWN.habitOf(lost.n)}`,'',5);snd('ooh');return}
  if(t){t.pop=.35;if(t.k==='hen'){t.bawk=1;word(t,'Bawk?');snd('cluck');return}if(t.k==='nest'){snd('squeak');S.turn=(S.turn||0)+1;const n=TOWN.asleep(S).reduce((a,e)=>a+e[1],0);tell(n?`${n} sleep here. Build a house, and they move in.`:'Everybody has a house.');return}if(t.k==='bell'){t.ring=1.6;snd('ring')}if(t.k==='goose'){t.honk=.8;snd('honk')}if(T[t.k].reach)ring(t,3);
    if(t.k==='house'){const w=TOWN.living(S,t);tell(w.length?w.map(p=>TOWN.nameOf(p.n)).join(', ')+(w.length>1?' live here.':' lives here.'):'Nobody lives here yet.');for(const p of w)p.cheer=.7;snd('squeak');return}if(t.k==='heap'){tell(`${S.food} food. Rodents who eat find scrap.`);snd('back');return}snd('drop');if(GOODS[t.k]){tell(about(t.k));return}if(S.phase==='night')return;
    const k=PLACE[t.k];if(k){const n=o.taps[k]=(o.taps[k]||0)+1,all=[2,5,3,4,''].map(i=>k+i).filter(k=>TOWN_SAYS[k]);say(all[(n-1)%all.length])}return}
  const w=windowAt(X,Y);if(w>=0&&w===LOOK.dotAt(now)){o.purr=now+2;tell('Prrr.','',2);snd('purr')}else if(w>=0)snd('ooh')}
// ---------- What the ghost hand shows ----------
// Bessie's egg, explained once
function hint(){o.hint=null;if(hold||S.phase!=='night'||!S.egg||S.told.includes('egg')||!S.foes.some(f=>f.has))return;const h=TOWN.one(S,'hen');o.hint={at:LOOK.at(h.x+20,h.y-10)};if(!o.eggTold){o.eggTold=1;tell('Tap Bessie!','good',5)}}
// ---------- Every frame ----------
function run(dt){now+=dt;if(slow>0)slow-=dt;if(stop>0){stop-=dt;dt=0}const game=dt*(slow>0?.3:1);o.rest=(o.rest||0)+game;while(o.rest>=1/60){o.rest-=1/60;TOWN.step(S,1/60);for(const[k,...a]of S.ev.splice(0))ON[k]?.(...a)}
  const night=S.phase==='night',want=night?1:0;o.dark+=(want-o.dark)*Math.min(1,dt*3.2);if(Math.abs(want-o.dark)<.01)o.dark=want;o.clock=night?Math.min(1,S.nt/((S.plan.at(-1)?.t||30)+18)):o.clock;
  if(o.shake>0)o.shake=Math.max(0,o.shake-dt*26);if(showFood>0&&now>1)showFood=Math.max(0,showFood-dt*4);if(showScrap>0&&now>1)showScrap=Math.max(0,showScrap-dt*4);for(const p of S.folk){if(p.cheer>0)p.cheer-=dt;if(p.fresh>0)p.fresh-=dt;if(p.hello>0&&(p.hello-=dt)<=0&&S.phase==='day'){p.fresh=1.8;p.cheer=.8;snd('squeak')}}for(const t of S.things)for(const k of['pop','bong','honk','bawk','ring'])if(t[k]>0)t[k]-=dt*(k==='bong'?2.4:1);
  if(o.named&&now>o.namedTill)o.named=null;if(o.ring&&now>o.ringTill)o.ring=null;if(o.eyes<0&&now>o.eyesBack)o.eyes=Math.floor(Math.random()*LOOK.panes().length);if(sayTill&&now>sayTill)nextLine();if(o.next&&now>o.next){o.next=0;if(!night&&!o.pick&&!o.held&&$('shelf').hidden&&$('morning').hidden&&$('say').hidden)advise()}if(tellTill&&now>tellTill){tell('');tellTill=0}if(night)shelfNow();
  if(night&&!S.taken&&o.thief){o.thief=0}o.fx=o.fx.filter(f=>now<f.t+f.d);o.busy=!!o.held;o.plan=o.held?.b||!$('shelf').hidden;if(o.feast>now&&!still.matches&&Math.random()<dt*9)fx('ears',60+Math.random()*(L-160),30+Math.random()*(D-60),1.1);hint();music(dt);hud()}
const paint=()=>LOOK.draw(cx,S,now,o);
function size(){const w=innerWidth,h=innerHeight,d=Math.min(2,devicePixelRatio||1),s=getComputedStyle(document.documentElement),q=k=>parseFloat(s.getPropertyValue('--s'+k))||0;cv.width=w*d;cv.height=h*d;LOOK.fit(w,h,d,{l:q('l'),r:q('r'),t:q('t'),b:q('b')});if(S){paint();longRow()}}
let last=0;function frame(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;run(dt);paint();requestAnimationFrame(frame)}
// ---------- Opened ----------
// town.html?dev&night=7 pretends that seven levels are done, and that something was built after every one
function pretend(n){const got=['mouse mouse mouse rat rat mouse','molerat molerat mouse rat','hamster hamster rat mouse','gerbil guinea hamster gerbil','rat mouse mouse','squirrel squirrel chipmunk chipmunk','mouse chipmunk','mouse rat hamster','molerat hamster','rat squirrel','muskrat muskrat beaver beaver','mouse guinea'],want=['sling','house','garden','sling','spring','horn','sling','house','hose','sling','garden','caps'];let s={g:5,done:[],rodents:[],town:null};const over=n>12;n=Math.max(1,Math.min(12,n));for(let i=0;i<n;i++){s={...s,done:[...s.done,TOWN.LEVELS[i]],rodents:[...got[i].split(' '),...s.rodents]};const S=TOWN.make(s,TOWN.dice(i+3)),news=S.news;if(i<n-1){for(let k=0;k<4;k++){const g=want[(i*2+k)%want.length],at=TOWN.shelf(S).includes(g)&&TOWN.can(S,g)&&GOODS[g].slice(2).map(q=>TOWN.free(S,{k:g,id:0},...q,24)).find(Boolean);if(at)TOWN.buy(S,g,...at)}S.food+=TOWN.income(S);S.scrap+=TOWN.finds(S)+i*2;S.nights++}if(i)S.told.push('townFirst','built');s={...s,town:TOWN.pack(S),news}}if(over){s.done.push('finale');s.town.nights=12;s.town.scrap+=40;s.news=[]}return s}
function begin(save){S=TOWN.make(save);S.ev=[];o.fx=[];o.calm=0;const late=save.news||S.news,first=late.includes('coop')&&S.nights<1;
  // Many at once: only the friends are asked about
  o.gifts=late.filter(k=>k!=='coop').flatMap(id=>TOWN.BRINGS[id].filter(([k])=>late.length<3||WHOSE[k]).map(([k])=>TOWN.all(S,k).at(-1)));keep();
  if(S.party&&once('townParty')){if(!peaceBegins('townParty'))say('townParty')}else if(peaceBegins()){}else if(late.length>2){once('townFirst');say('townGrown')}else if(first&&once('townFirst')){say('townFirst','townBugs','townBuild');S.folk.forEach((p,i)=>{p.hello=2.4+i*1.7})}else{const k=late.filter(k=>k!=='coop').map(k=>'town'+k[0].toUpperCase()+k.slice(1)).filter(k=>TOWN_SAYS[k]);if(k.length)say(...k)}if($('say').hidden)advise();else o.advise=1;
  for(const id of late)for(const[k]of TOWN.BRINGS[id])for(const t of TOWN.all(S,k).slice(-1)){t.pop=.5;fx('ears',t.x,t.y,1.2,{t:now+.3})}
  for(const[k,i]of[['food','food'],['scrap','scrap'],['books','book'],['folk','mouse']])$(k).querySelector('img').src=LOOK.badge(i);keep();hud();size()}
$('moon').onclick=()=>{if(o.pick){snd('no');tell('First tap where it goes!','good',99)}else night()};$('morning').onclick=wakeUp;$('hammer').onclick=()=>{wake();snd('lift');if(o.pick){cancel();o.gifts=[];tell('')}openShelf($('shelf').hidden)};$('say').onclick=()=>{if(now-o.justSaid<.5)return;wake();nextLine()};document.querySelector('.sound').onclick=()=>{flipSound();wake();if(mute)hush()};
// Without a finger or a mouse: at night the space bar asks Bessie for her egg. Everything else is a button
function keys(e){if(e.key!==' '||e.target.closest?.('button,a')||S.phase!=='night')return;e.preventDefault();wake();TOWN.layEgg(S)}
// The tap that turns the sound on does only that, unless it was on another button
addEventListener('pointerup',e=>{const k=o.unheard;if(!k||e.target.closest?.('button:not(#say),a'))return;if(hold&&!hold.on)cancel();wake();lines.unshift(k);nextLine();o.justSaid=now},true);
const xy=e=>[e.clientX,e.clientY,e.pointerType!=='mouse'];
cv.addEventListener('pointerdown',e=>{if(finger!==null&&hold)return;finger=e.pointerId;try{cv.setPointerCapture(e.pointerId)}catch{}down(...xy(e));e.preventDefault()});
addEventListener('pointermove',e=>{if(e.pointerId===finger)drag(...xy(e))});addEventListener('pointerup',e=>{if(e.pointerId===finger){finger=null;up()}});addEventListener('pointercancel',e=>{if(e.pointerId===finger)letGo()});
$('shelf').addEventListener('pointerdown',e=>{if(finger!==null&&hold)return;const b=e.target.closest('button');if(!b)return;wake();const k=b.dataset.k;if(poor(k))return;finger=e.pointerId;hold={x0:e.clientX,y0:e.clientY,touch:e.pointerType!=='mouse',card:k};e.preventDefault()});
// Enter on a card with the keyboard. A finger or a mouse has already been dealt with
$('shelf').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!e.detail)place(b.dataset.k)});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(o.pick){cancel();tell('');advise()}else if(hold)cancel();openShelf(false)}else keys(e)});addEventListener('pagehide',()=>{if(S.phase==='night')keep()});addEventListener('pageshow',e=>{if(e.persisted)location.reload()});addEventListener('resize',size);document.addEventListener('visibilitychange',()=>{if(document.hidden){letGo();if(S.phase==='night')keep();hush();ac?.suspend?.()}else ac?.resume?.()});cv.addEventListener('contextmenu',e=>e.preventDefault());
speakers();size();const ask=DEV&&/night=(\d+)/.exec(location.search);// Nobody lives here before the coop is cleared
{const k=openTown();if(!DEV&&!k.done.length)location.replace('index.html');begin(ask?pretend(+ask[1]):k.done.length?k:{...k,done:['coop'],rodents:['mouse','rat','mouse','mouse','rat','mouse']})}
(document.fonts?.load('800 20px Grandstander')||Promise.resolve()).catch(()=>{}).finally(()=>requestAnimationFrame(frame));
return{get S(){return S},get o(){return o},get now(){return now},place,wakeUp,tonight,pick,run,paint,down,drag,up,night,begin,tell,ON}})();
