// The front page (New Game or Load), then the main screen: the coop, and the fork in the road where Dot picks his next mission.
"use strict";
const $=i=>document.getElementById(i),cv=$('stage'),cx=cv.getContext('2d'),W=960,H=540;
// The Dev page shows every level, scene, character and voice. Set this to false when the game is finished
const SHOW_DEV=true;
// Set this to true once town.html is there. Until then, Rodent Utopia shows the inside of the coop
const TOWN=true;
// What is on screen: title, sure, coop, utopia, fork, level (easy, medium or hard), carrier (the start of the last mission) or map (every place again).
// giver: who is at the fork. MISSIONS: what is on the signs. n: how many missions are finished
let giver,MISSIONS,n=0;const isDone=m=>S.done.includes(m.id);
// index.html is the front page, and index.html?home goes straight to the coop. A refresh leads to the front page again
const TOUR=/[?&]signpost=(\d+)/.exec(location.search)?.[1];let S=kept(),at=location.search==='?home'?'coop':'title',look=0,ink=1;
// walk: Dot is on his way. bye: somebody has nothing left to do, says so and makes room. came: when the one at the fork arrived
let walk=null,bye=null,came=-9;
if(location.search&&TOUR===undefined)try{history.replaceState(null,'',location.pathname+location.hash)}catch{}
// The town's voices are big, so they are on their way while somebody is still on this screen
const early=f=>{if(!document.querySelector('[rel=prefetch]'))document.head.append(Object.assign(document.createElement('link'),{rel:'prefetch',as:'script',href:f}))};
// These voices are only here once they have been recorded
for(const f of['grandma','luna'])document.head.append(Object.assign(document.createElement('script'),{src:`voice-${f}.js`,onload(){if(owed&&giver.who===f){const d=speak(owed);if(walk)walk.d=Math.max(walk.d,clock-walk.t+d+.4)}}}));
const VOICES={millie:()=>MILLIE_SAYS,polkadot:()=>DOT_SAYS,grandpa:()=>GRANDPA,ellie:()=>ELLIE_SAYS,grandma:()=>typeof GRANDMA_SAYS==='undefined'?null:GRANDMA_SAYS,luna:()=>typeof LUNA_SAYS==='undefined'?null:LUNA_SAYS};
// They talk out loud. Without sound, the words are on the screen anyway. Returns how long it takes
// owed: a line whose recording was not there yet
let voice=null,owed='',readOn=0;const hush=()=>{clearTimeout(readOn);voice?.a.pause();voice=null;owed=''};
function speak(k,who=giver.alone?'polkadot':giver.who){hush();if(tour)tour.shy=0;const v=VOICES[who]?.()?.[k];if(!v&&!mute)owed=k;if(mute||!v)return 0;const me=voice={v,who},a=me.a=utter(v,()=>{if(voice===me)voice=null;if(tour)tour.shy=1});a.onended=()=>{if(voice!==me)return;voice=null;if(who==='luna'&&!tour&&VOICES.luna()[k+'letter'])readOn=setTimeout(()=>{if(at==='fork'&&!walk&&!bye)speak(k+'letter')},450)};return v.d}
// Luna has one line for each letter, called after its mission. Then she reads the letter to Dot
const speakLine=()=>speak(giver.letter?giver.missions[0].id:giverLine(giver,S.done));
const reading=s=>1.4+s.length*.05;
// Whoever has been thanked already does not say goodbye again. Not part of the save: at worst they say it twice
const MET=SAVE+'-met';let met='';const goodbye=i=>`${S.g}:${i}`;
const wasMet=i=>{try{met=localStorage.getItem(MET)||met}catch{}return met===goodbye(i)},nowMet=i=>{met=goodbye(i);try{localStorage.setItem(MET,met)}catch{}};
const btn=(a,label,cls='')=>`<button class="${cls}" data-a="${a}">${label}</button>`;
// One quest, then one night: the next quest waits while the bugs of the last one are still to come
const nightDue=()=>TOWN&&n>0&&n<STORY_ORDER.length?Math.max(0,stageOf(S.done.filter(k=>k!=='finale'))-(S.town?.nights||0)):0;
const questHint=()=>n===0?'Clear out the chicken coop':n===STORY_ORDER.length?'Visit every place again':giver.letter?'Luna has a letter for you':giver.alone?giver.missions[0].d:giverName(giver)+(giver.with?' need':' needs')+' your help';
const say=(who,s)=>{$('line').hidden=!s;$('who').textContent=who;$('words').textContent=s};
function forkButtons(){return MISSIONS.map((m,i)=>btn('go'+i,`${m.n}. ${isDone(m)?'Done! Play it again':m.d}`,'sr')).join('')+btn('back','Home','corner')+btn('mute','','corner right sound')}
// A small picture of a place, for the map
const placePic=id=>shot('place-'+id,150,112,c=>{c.translate(75,102);c.scale(.48,.48);SPOTS[id](c,1)});
const mapButtons=()=>STORY_ORDER.filter(isDone).map(m=>`<button data-a="to-${m.id}"><img alt="" src="${placePic(m.id)}">${m.n}</button>`).join('');
// What the three are called, and who they are for.
const HOW_HARD={easy:['Kitten','Easy'],medium:['Cat','Medium. Some new enemies and gear'],hard:['Tiger','Hard. All the enemies, all the gear!']};
const VIEWS={title:'Polkadot beside the chicken coop',utopia:'Inside the chicken coop, where the rodents live',fork:'A fork in the road, with a signpost',carrier:'An open cat carrier beside the chicken coop, with a trail of snacks',map:'Every place you have been to'};
function show(focus){const c=$('choices'),home=S.done.includes('coop');n=stageOf(S.done);if(!bye)giver=giverNow(S.done);MISSIONS=signsOf(giver,S.done).map((m,i)=>({...m,side:i?1:-1}));
  document.body.dataset.at=at;const letter=at==='fork'&&!bye&&giver.letter;document.body.toggleAttribute('data-letter',!!letter);$('letter').hidden=!letter;if(letter)$('letter').firstElementChild.textContent=letter;
  $('note').hidden=true;$('opening').hidden=at!=='coop';$('dev').hidden=!SHOW_DEV||at!=='title';$('map').hidden=at!=='map';
  if(at==='fork')say(giverName(giver),giverSays(giver,S.done));else say('','');
  if(at==='title'){c.innerHTML=btn('new','New Game','big')+btn('load','Load'+(started(S)?`<small>${HOW_HARD[S.level][0]}</small>`:''),'big')+btn('credits','Credits','corner');c.querySelector('[data-a=load]').disabled=!started(S)}
  // Only with a new game, and then it stays that way. Everybody gets the same story
  else if(at==='level'){c.innerHTML=Object.keys(HOW_HARD).map(k=>btn('is-'+k,`${HOW_HARD[k][0]}<small>${HOW_HARD[k][1]}</small>`,'big path')).join('')+btn('title','Back','corner');$('note').textContent='How hard should it be? It stays that way for the whole game.';$('note').hidden=false}
  else if(at==='sure'){c.innerHTML=btn('title','Keep my game','big')+btn('over','Start over');$('note').textContent='A new game erases the one you have saved. Start over?';$('note').hidden=false}
  else if(at==='coop'){c.innerHTML=(home?btn('utopia',`Rodent Utopia<small>${nightDue()?'Bugs are coming tonight!':'Visit your rodents'}</small>`,'big path'):'')+btn('quest',`${n===STORY_ORDER.length?'Map':'Quest'}<small>${nightDue()?nightDue()>1?`First, ${nightDue()} nights in town`:'First, guard the town tonight':questHint()}</small>`,'big path');c.lastElementChild.disabled=nightDue()>0}
  else if(at==='utopia'){c.innerHTML=btn('back','Home','corner');const k=S.rodents.length;$('note').textContent=`${k===1?'1 rodent lives':k+' rodents live'} here so far. Next we build them a city!`;$('note').hidden=false}
  else if(at==='map'){c.innerHTML=btn('back','Home','corner');$('map').innerHTML=mapButtons()}
  else c.innerHTML=bye?btn('skip','Go on','sr'):forkButtons();
  speakers();cv.setAttribute('aria-label',VIEWS[at]||VIEWS.title);if(focus)(at==='map'?$('map'):c).firstElementChild?.focus({preventScroll:true})}
// For the Dev page: index.html?signpost=2&dev plays everything that person says at the signpost. Each tap goes on to the next line, and the last one leads back to the Dev page.
// shy: the browser wanted a touch before the first line, so the first tap says that one
let tour=null;function startTour(i){const g=QUEST_GIVERS[i];if(!g)return;const before=QUEST_GIVERS.slice(0,i).flatMap(q=>q.missions.map(m=>m.id)),lines=[];
  if(g.letter){const m=g.missions[0];lines.push([m.id,g.hello,[]],[m.id+'letter',readOut(g),[]]);if(m.dot)lines.push([m.id,m.dot,[],'polkadot'])}else{if(g.hello)lines.push(['hello',g.hello,[]]);g.missions.forEach((m,j)=>{const done=g.missions.slice(0,j).map(q=>q.id);if(j===1||j&&!g.half)lines.push(['half',g.half,done]);if(m.say)lines.push([m.id,m.say,done])});if(g.alone)lines.push(['half',g.half,[]]);if(g.done)lines.push(['done',g.done,g.missions.map(m=>m.id)])}
  tour={g,before,lines,i:0,shy:0};stop()}
function stop(){const{g,before,lines,i}=tour,[k,s,done,who]=lines[i];S={...S,done:[...before,...done]};at=g.alone?'carrier':'fork';came=-9;giver=g;bye=k==='done'?{t:clock,d:1e9}:null;walk=g.alone&&k==='hello'?{m:g.missions[0],t:clock,d:1e9,gone:true}:null;show();giver=g;say(g.alone||who?'Polkadot':giverName(g),s);look=g.missions.some(m=>m.id===k)&&!g.letter?MISSIONS.find(m=>m.id===k)?.side||0:0;
  $('choices').innerHTML=btn('next',i+1<lines.length?`Next <small>${i+1} of ${lines.length}</small>`:'Done','big')+btn('mute','','corner right sound')+'<a class="btn corner" href="dev.html?tab=scenes">Dev</a>';speakers();speak(k,who)}
const again=()=>{const[k,,,who]=tour.lines[tour.i];speak(k,who)};
function nextStop(){if(tour.shy){tour.shy=0;again();return}if(++tour.i<tour.lines.length)stop();else{hush();location.href='dev.html?tab=scenes'}}
// To the signpost. Whoever sent Dot out last is still there the first time, to thank him
function toFork(){at='fork';giver=giverNow(S.done);const i=QUEST_GIVERS.indexOf(giver),old=QUEST_GIVERS[i-1];
  if(old?.done&&giverLine(giver,S.done)==='hello'&&!wasMet(i)){nowMet(i);giver=old;bye={t:clock};show(true);bye.d=Math.max(reading(old.done),speak('done')+.5)}else arrive()}
function arrive(){bye=null;came=clock;show(true);speakLine()}
// The last mission: Dot walks into the carrier by himself, one snack at a time
function toCarrier(){at='carrier';giver=giverNow(S.done);show();say('Polkadot',giver.hello);speak('hello');walk={m:giver.missions[0],t:clock,d:8.2,carrier:true};onlySkip()}
const onlySkip=()=>{$('choices').innerHTML=btn('skip','Go!','sr');$('choices').firstElementChild.focus({preventScroll:true})};
const hurry=()=>{if(bye)bye.t=-1e9;else if(walk)walk.t=-1e9};
function walkTo(m){const s=m.say||m.dot;look=m.side;walk={m,t:clock,d:Math.max(s?reading(s):0,2.1,(m.dot?speak(m.id,'polkadot'):m.say?speak(m.id):(hush(),0))+.4)};if(s)say(m.dot?'Polkadot':giverName(giver),s);else $('line').hidden=true;onlySkip()}
function go(a){if(tour){if(a==='mute'){flipSound();again()}else if(a==='next')nextStop();return}if(walk||bye){if(a==='skip')hurry();return}if(a==='mute'){flipSound();hush();return}hush();look=0;const home=S.done.includes('coop'),quest=a==='quest'||a==='utopia'&&!home;
  if(a==='over'||a==='new'&&!started(kept())){at='level';show(true);return}
  if(a.startsWith('is-')){// Somebody played on in another tab in the meantime: ask again before that is erased
    const now=kept();if(now.g!==S.g||now.n!==S.n){S=now;at=started(S)?'sure':'level';show(true);return}const k=a.slice(3);newGame(k);location.href=passOn('intro.html');return}
  if(a==='credits'){location.href=passOn('scene.html?credits');return}
  if(a.startsWith('to-')){location.href=passOn(STORY_ORDER.find(m=>m.id===a.slice(3)).page);return}
  if(a.startsWith('go'))return walkTo(MISSIONS[+a.slice(2)]);
  if(quest&&!home){location.href=passOn('coop.html');return}
  if(a==='quest'&&nightDue())return;
  if(quest&&n<STORY_ORDER.length)return giver.alone?toCarrier():toFork();
  if(a==='utopia'&&TOWN){location.href=passOn('town.html');return}
  at=a==='new'?'sure':quest?'map':a==='load'||a==='back'?'coop':a;show(true)}
for(const k of['choices','map'])$(k).addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)go(b.dataset.a)});
// The signs and the places are the buttons here: left, top, right and bottom of each, and which mission it is. Whoever stands in front of a place is not a door
const DOORS=[[0,100,478,350,0],[478,136,960,250,1],[772,250,960,350,1]];
function doorAt(e){const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*(W+SIDE*2)-SIDE,y=(e.clientY-r.top)/r.height*H;return{x,door:DOORS.find(([a,b,c,d,i])=>MISSIONS[i]&&x>a&&x<c&&y>b&&y<d)}}
cv.addEventListener('click',e=>{if(tour)return nextStop();if(walk||bye)return hurry();const{x,door}=doorAt(e);if(at==='fork'){if(door)go('go'+door[4])}else if(at==='coop'&&x>580)go('utopia')});
// The way under the mouse lights up, and so does the one a keyboard has reached: its button is there, but out of sight
const light=m=>{if(!walk)look=m?m.side:0};
for(const k of['pointermove','pointerleave'])cv.addEventListener(k,e=>{if(e.pointerType==='touch'||tour)return;const{x,door}=doorAt(e),on=k==='pointermove',busy=walk||bye;if(at==='fork'&&!busy&&on)document.activeElement.closest('[data-a^=go]')?.blur();if(at==='fork'&&!bye)light(on&&door&&MISSIONS[door[4]]);cv.style.cursor=on&&(busy||(at==='fork'?door:at==='coop'&&x>580))?'pointer':''});
$('choices').addEventListener('focusin',e=>{const b=e.target.closest('[data-a^=go]');if(b?.matches(':focus-visible'))light(MISSIONS[+b.dataset.a.slice(2)])});$('choices').addEventListener('focusout',()=>light());

const cloud=(c,x,y,s,col='#fff')=>{for(const[a,b,r]of[[-34,6,20],[0,-6,28],[32,5,21]])el(c,x+a*s,y+b*s,r*s,r*.75*s,col,null)};
const clouds=(c,t,season,list)=>{for(const[x,y,s]of list)cloud(c,x+wave(t,.12,14),y,s,season.night?'#ffffff22':season.dusk?'#ffd9c8':'#fff')};
function title(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);c.font='800 62px Grandstander,sans-serif';c.textAlign='center';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=15;for(const[m,d]of[['Polkadot’s',0],['Rodent Utopia',62]]){c.strokeText(m,0,d);c.fillStyle=d?'#ffc933':'#fff8ea';c.fillText(m,0,d)}c.restore()}
// Everyone caught so far potters about on the grass. The more friends there are, the fewer of them are out at once
function rodentsOut(c,t,party){S.rodents.slice(0,party?5:Math.max(3,9-n)).forEach((k,i)=>{if(party?i%4:n===12&&i!==1)return;const go=Math.sin(t*.35+i*2.1),dir=Math.cos(t*.35+i*2.1)>0?1:-1,x=[400,690,470,790,540,350,600,440,850][i]+(still.matches?0:go*24),y=[424,448,440,456,454,446,466,466,452][i],z=(k==='mouse'?.62:.78)*(.8+(y-400)/500);c.save();c.translate(x,y);shadowAt(c,0,1,30*z);if(party)c.translate(0,-Math.abs(wave(t+i,5,9)));c.scale(z*dir,z);drawRodent(c,k,{t:t+i,walk:Math.abs(go)<.9,hat:(party?['crown','bow','grad','crown','chef']:['straw','cap','chef','lamp','bow'])[i%5]});c.restore()})}
const dancing=(c,x,y,t,f)=>{c.save();c.translate(x,y-Math.abs(wave(t,4.4,7)));c.rotate(wave(t,2.2,.07));f(c);c.restore()};
function friendsOut(c,t,party){for(const[id,x0,y0,draw]of FRIENDS){const[x,y]=party&&PARTY_AT[id]||[x0,y0];if(!S.done.includes(id)||id==='sheshed'&&letterWaits()||n===12&&(id==='crawl'||id==='pantry'))continue;if(y>400)shadowAt(c,x,y,24);if(party&&!['feeders','basement','shop'].includes(id))dancing(c,x,y,t+x,c=>draw(c,t));else{c.save();c.translate(x,y);draw(c,t+x);c.restore()}}}
function guestsOut(c,t,list){for(const[k,x,y,z]of list)dancing(c,x,y,t+x,c=>{c.scale(z,z);k==='possums'?possumGang(c,t):CAST[k].draw(c,t+x,true)})}
function poppyOut(c,t){dancing(c,944,396,t,c=>{c.scale(.44,.44);princeFight(c,'end',t)})}
const letterWaits=()=>giver.letter&&at==='coop';
function coopScreen(c,t){const P=seasonOf(n),party=n===STORY_ORDER.length,b=(t%4.1)<.13;skyOf(c,P);
  if(P.night)el(c,64,84,34,34,'#fff3c4',null);else el(c,P.dusk?560:120,P.dusk?338:92,42,42,P.dusk?'#ffe0a0':'#fff0a8',null);clouds(c,t,P,[[330,60,.7],[840,110,1],[60,200,.8]]);if(party)fireworks(c,t);
  poppyHouse(c,926,374,.98,t,false,S.done.includes('garden')?'bonnet':n>3?'eyes':'');drawYard(c,P);ivyWindow(c,t,n);oak(c,t,P);HUT_AT.slice(0,Math.floor(n/3)).forEach(([x,y,s],i)=>hut(c,i,x,y,s,n>4));if(party){guestsOut(c,t,GUESTS);poppyOut(c,t)}
  drawCoop(c,730,440,{t,eyes:!n,lit:!!n,studio:party?'art classes on Mondays':STUDIO[n],city:party&&'RODENT UTOPIA'});if(n>5&&!party)paintCans(c,n);
  if(party)lanterns(c,t);friendsOut(c,t,party);if(party)guestsOut(c,t,LATE_GUESTS);if(letterWaits())at0(c,850,262+wave(t,3,5),0,.42,c=>{owl(c,'walk',t);mailBag(c,true)});
  rodentsOut(c,t,party);if(n===STORY_ORDER.length-1)carrierScene(c,t);else{
    c.save();c.translate(212,456);el(c,8,0,96,14,'#2b1d3333',null);c.scale(1.12,1.12);sitCat(c,polkadot({eye:{iris:'#b5e0a4',w:13.5,h:15.5,pupil:.6,pupilH:.76,up:.1,look:.6,lid:b?.98:0}}),t);c.restore()}
  if(party){shadowAt(c,330,470,44);at0(c,330,470,0,.82,c=>CAST.ivy.draw(c,t));heart(c,284,254+wave(t,2.4,4),1.1)}drifting(c,t,P);title(c,480,72,.92)}
// Snacks, a carrier, and behind it a striped tail that thinks nobody can see it. Dot goes in, and then the door shuts
const TRAIL=[318,346,374];
function carrierScene(c,t){const go=at==='carrier',s=go?walk?Math.max(0,t-walk.t):9:0,X=500,Y=462,in_=still.matches?+(s>4):smooth01((s-2.4)/2.9),shut=still.matches?in_:smooth01((s-5.6)/.18),x=212+in_*276;
  c.save();c.translate(X,Y);shadowAt(c,8,0,118);const q=wave(t,2.2,7);rope(c,`M92-8C142-6 ${146+q}-50 ${120+q}-78`,'#a08a6c',13);for(const[a,b]of[[128,-26],[134,-44]])curve(c,`M${a-5} ${b}l13-3`,null,'#4a3b30',4);
  // The ears of somebody who is certainly not there
  if(shut<1)for(const k of[0,1])poly(c,[[82+k*28,-126],[88+k*28,-170],[106+k*28,-126]],'#a08a6c',INK,4);c.scale(1.4,1.4);catCarrier(c,t,shut,in_===1);c.restore();
  for(const[i,a]of TRAIL.entries())if(x<a-46||!go)drawIcon(c,'treat',a,Y+2,.62);
  if(!go||in_===0){c.save();c.translate(212,456);el(c,8,0,96,14,'#2b1d3333',null);c.scale(1.12,1.12);sitCat(c,polkadot({eye:{iris:'#b5e0a4',w:13.5,h:15.5,pupil:.8,pupilH:.86,up:-.5,look:.9,lid:(t%4.1)<.13?.98:0}}),t);c.restore()}
  else if(in_<1){c.save();c.beginPath();c.rect(-400,0,400+X-54,540);c.clip();c.translate(x,Y);shadowAt(c,0,0,54);c.scale(1.42-in_*.3,1.42-in_*.3);drawCat(c,{t,walk:true,crouch:in_>.5,happy:true});c.restore()}
  if(shut===1&&s<7.2){c.save();c.translate(X-70,Y-176);c.rotate(-.08);c.font='800 46px Grandstander,sans-serif';c.textAlign='center';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=11;c.strokeText('CLICK!',0,0);c.fillStyle='#ffc933';c.fillText('CLICK!',0,0);c.restore()}
  if(go&&walk&&!walk.gone){if(shut===1&&$('words').textContent!==giver.half){say('Polkadot',giver.half);speak('half')}if(s>=walk.d){walk.gone=true;location.href=passOn(walk.m.page)}}}
const smooth01=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)};
// Inside the coop, before there is a city: nesting boxes, straw, and whoever lives here
function utopiaScreen(c,t){coopRoom(c);
  S.rodents.slice(0,12).forEach((k,i)=>{const p=t*.4+i*1.9,go=still.matches?0:Math.sin(p),row=i%3,x=130+(i*197)%720+go*46,y=404+row*22,z=(k==='mouse'?.8:1)*(.85+row*.1);c.save();c.translate(x,y);el(c,0,1,32*z,6*z,'#2b1d3333',null);c.scale(z*(Math.cos(p)>0?1:-1),z);drawRodent(c,k,{t:t+i,walk:!still.matches&&Math.abs(go)<.9,hat:['straw','cap','chef','lamp','bow'][i%5]});c.restore()});
  // The bosses who joined
  for(const[id,x,y,z,f]of[['crawl',250,512,1.05,tinyMouse],['shop',760,516,1.05,carpenter],['royal',500,520,1.05,(c,st,t)=>CAST.royal.draw(c,t)]])if(S.done.includes(id)){c.save();c.translate(x,y);el(c,0,1,34*z*(id==='crawl'?.5:1),6*z,'#2b1d3333',null);c.scale(id==='shop'?-z:z,z);f(c,'idle',t);c.restore()}}
function sign(c,x,y,side,m,hot,done,t){const z=hot?1.32:1.25+(walk?0:wave(t,2.4,.025));c.save();c.translate(x,y);c.scale(z,z);const p=[[0,-22],[176,-22],[204,0],[176,22],[0,22]].map(([a,b])=>[a*side,b]);poly(c,p,hot?'#ffc933':'#e6b87a',INK,5);c.fillStyle=INK;c.font='800 21px Grandstander,sans-serif';c.textAlign='center';c.fillText(m,92*side,7,166);if(done){el(c,176*side,-22,13,13,'#4f9a52',INK,3);curve(c,`M${176*side-6}-22l4 5 8-9`,null,'#fff',3.5)}c.restore()}
// One road that splits in two. The chosen branch lights up
const branch=side=>`M480 452C480 400 ${480+side*120} 410 ${480+side*200} 376Q${480+side*250} 360 ${480+side*(side<0?258:326)} 340`,road=(c,p,w,k)=>{c.save();c.lineCap='round';curve(c,p,null,k,w);c.restore()};
// Where each of them waits, so that the place behind stays in sight
const STAND={ellie:[628,712],grandma:[640],luna:[628],grandpa:[690]};
function giverThere(c,t){const[x,x2]=STAND[giver.who]||[660],out=bye&&!still.matches?smooth01((t-bye.t-bye.d+.7)/.7)*420:0,k=still.matches?1:smooth01((t-came)/1),luna=giver.letter,into=bye||!k?0:(1-k)*420;
  const one=(who,x,y,t,talks)=>{c.save();c.translate(x+out+into,y);shadowAt(c,0,0,46);if(luna)c.translate(0,-(1-k)*260);if(talks&&voice?.who===giver.who&&!still.matches)c.translate(0,-(+voice.v.mouth[Math.floor(voice.a.currentTime*20)]||0)*.55);c.scale(.94,.94);if(luna){c.scale(.84,.84);owl(c,k<1?'walk':'idle',t);mailBag(c)}else CAST[who].draw(c,t,!!giver.with);c.restore()};
  if(giver.with)one(giver.with,x2,460,t+1.3);one(giver.who,x,giver.who==='grandma'?462:452,t,true)}
function forkScreen(c,t){const P=seasonOf(n);skyOf(c,P);clouds(c,t,P,[[180,70,.9],[620,50,.7],[850,96,1]]);curve(c,'M-320 296Q-160 372 0 330Q200 270 480 318T960 300Q1120 286 1280 318V540H-320Z',P.hill,INK,4);
  curve(c,'M-320 404Q-160 446 0 420Q240 372 480 402T960 396Q1120 390 1280 410V540H-320Z',P.grass,null);const two=MISSIONS.length>1,ways=['M480 570V452',branch(-1),...two?[branch(1)]:[]];for(const p of ways)road(c,p,58,INK);for(const p of ways)road(c,p,49,'#e8cf9c');if(look)road(c,branch(look),49,'#ffe9a8');
  for(const m of MISSIONS)at0(c,m.side<0?148:giver.with?834:814,m.side<0?344:342,0,m.side<0?1.06:.96,c=>SPOTS[m.id](c,t));
  rr(c,472,116,16,260,4,'#8b5a37',INK,4);MISSIONS.forEach((m,i)=>sign(c,480,160+i*56,m.side,m.n,look===m.side,isDone(m),t+i*1.3));
  for(const[x,y,k]of[[60,470,'#ff9fb8'],[250,500,'#fff'],[880,480,'#ffc933'],[720,512,'#fff'],[340,440,'#b48cf0']])flower(c,x,y,k,2);
  if(giver.who)giverThere(c,t);
  const k=walk?Math.min(1,(t-walk.t)/walk.d):0,side=look||1,u=still.matches?0:smooth01(k),px=480+(walk?walk.m.side*u*(side<0?258:326):0),py=446-u*100,z=1.05-u*.65;c.save();c.translate(px,py);el(c,0,2,44*z,8*z,'#2b1d3340',null);c.scale(z*side,z);const w=walk?wave(t,11):0;drawFighter(c,walk?{lean:.1,bob:Math.abs(w)*3,lF:w*.7,lB:-w*.7,aF:[.4-w*.5,25],aB:[.5+w*.6,25],tail:wave(t,3,6)}:{lean:0,bob:wave(t,2.4,1.2),lF:.3,lB:-.3,aF:look?[-.15,34]:[.9,24],aB:[1.2,24],tail:wave(t,3,6)});c.restore();drifting(c,t,P);
  if(bye&&t-bye.t>=bye.d)arrive();if(walk&&k===1&&!walk.gone){walk.gone=true;hush();location.href=passOn(walk.m.page)}}
let clock=0;function size(){ink=fitStage(cv)}new ResizeObserver(size).observe(cv);
// Also when a browser brings this page back with its Back button
addEventListener('pageshow',()=>{S=kept();walk=bye=null;look=0;if(at==='carrier'||at==='fork')at='coop';if(at==='sure'||at==='level'||!S.done.includes('coop')&&at!=='coop')at='title';if(TOUR!==undefined&&QUEST_GIVERS[+TOUR])startTour(+TOUR);else{show();if(S.done.includes('coop'))early('voice-town.js')}});
function frame(ms){clock=ms/1000;wholeStage(cx,ink);if(at!=='map')(at==='utopia'?utopiaScreen:at==='fork'?forkScreen:coopScreen)(cx,clock);requestAnimationFrame(frame)}
size();show();requestAnimationFrame(frame);
