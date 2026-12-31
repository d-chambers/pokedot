// The Dev page: every level, scene, character and voice in one place, to try or to show. Nothing done from here touches the saved game.
// To hide it, set SHOW_DEV to false in home.js
"use strict";
const page=document.getElementById('page'),esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
// ---------- Everybody ----------
// A pose is [its name, draw(c,t)], drawn standing on 0,0 and about 200 wide and high
const PEOPLE={},scaled=(k,f)=>(c,t)=>{c.save();c.scale(k,k);f(c,t);c.restore()};
const addPerson=(id,group,n,sub,about,bg,poses)=>{const p=PEOPLE[id];if(p)p.poses.push(...poses);else PEOPLE[id]={id,group,n,sub,about,bg,poses}};
// Dot: [name, pose, how many frames it takes, anything else]
const DOT_POSES=[['Stand','idle',60],['Walk','walk',600],['Run','walk',600,{run:1}],['Swipe','swipe1',26],['Second swipe','swipe2',26],['Third swipe','swipe3',34],['Pounce','pounce',44],['Slide','slide',36],['Leap','leap',44,{hop:44}],['Spin','spin',34],['Jump','jump',44,{hop:44}],['Jump swipe','air',40,{hop:36}],['Net','net',44,{x:-34}],['Hurt','hurt',40],['Knocked down','down',70],['Hooray','win',60]];
const dotPose=([,st,len,o={}])=>(c,t)=>{const f=still.matches?Math.min(10,len/2):t*60%len,k=f/len;c.save();c.translate(o.x||0,-Math.sin(k*Math.PI)*(o.hop||0));const p=poseOf({st,f,...o,vy:.5-k},t);if(p.flip)c.scale(-1,1);drawFighter(c,p);c.restore()};
addPerson('polkadot','The main cast',CAST.polkadot.n,CAST.polkadot.role,CAST.polkadot.feel,CAST.polkadot.bg,[['Sitting',CAST.polkadot.draw],...DOT_POSES.map(p=>[p[0],scaled(1.35,dotPose(p))]),...Object.values(MOODS)]);
for(const id in CAST)if(id!=='polkadot')addPerson(id,'The main cast',CAST[id].n,CAST[id].role,CAST[id].feel,CAST[id].bg,[['Sitting',CAST[id].draw]]);
for(const b of BOSSES)for(const[row,draw,k,poses,left=0]of b.rows){const id=row?slug(row):b.n.startsWith('Playdough')?'playdough':slug(b.n),n=row?'Possum: '+row.toLowerCase():id==='playdough'?'Playdough':b.n;
  addPerson(id,'Bosses',n,b.at.replace(/^\d+\. /,''),b.d,b.bg,poses.map(([st,words])=>[words,(c,t)=>{c.save();c.scale(k*1.4,k*1.4);if(st==='hit')c.translate(-left,0);draw(c,st,t);c.restore()}]))}
for(const id in SPECIES){const s=SPECIES[id],k=Math.min(2.1,76/s.look.w),r=o=>scaled(k,(c,t)=>drawRodent(c,id,{t,...o}));addPerson('rodent-'+id,'Rodents',s.n,'Can be caught','',"#d6e6b8",[['Stand',r({})],['Walk',r({walk:1})],['Dizzy',r({dizzy:1})],['Asleep',r({sleep:1})],['On guard',r({guard:1})],['Thimble helmet',r({hat:'thimble'})]])}
const BUG_NAMES={ant:['Ant',2.6],spider:['Spider',1.22],centi:['Centipede',1.45],big:['Large spider',1.3],snake:['Snake',1.05]};
for(const id in BUGS){const[n,k]=BUG_NAMES[id]||[id,1.5],b=(go,curl)=>scaled(k,(c,t)=>BUGS[id](c,t,go,curl));addPerson('bug-'+id,'Bugs',n,'Can be fought, never caught','','#cfd8e6',[['Stand',b(0)],['Walk',b(1)],...id==='centi'?[['Rolled up',b(0,1)]]:[]])}
const linesOf=id=>ALL_LINES.filter(l=>l.who===id);
// ---------- Pictures. Only those on the screen are drawn ----------
let views=[];const view=(cv,bg,draw)=>views.push({cv,bg,draw});
const picture=({cv,bg,draw},t)=>{const w=cv.width,h=cv.height,c=cv.getContext('2d'),k=Math.min(w/300,h/285);c.setTransform(1,0,0,1,0,0);c.fillStyle=bg;c.fillRect(0,0,w,h);c.setTransform(k,0,0,k,w/2,h*.89);el(c,0,2,106,15,shade(bg,-.13),null);draw(c,t)};
function paint(ms){for(const v of views){const r=v.cv.getBoundingClientRect();if(r.bottom>-40&&r.top<innerHeight+40)picture(v,ms/1000)}requestAnimationFrame(paint)}
// ---------- Playing the recordings ----------
// One player for all of them: a phone lets a player go on by itself only after a tap has started it
const player=new Audio();let playing=null;const quiet=()=>{player.pause();playing?.b.classList.remove('on');playing=null};
function speakLine(b,then){const again=playing?.b===b&&!then;quiet();if(again)return;const me=playing={b};player.src='data:audio/mpeg;base64,'+ALL_LINES[+b.dataset.line].v.mp3;b.classList.add('on');player.onended=()=>{if(playing!==me)return;quiet();then?.()};player.play().catch(()=>{if(playing===me)quiet()})}
function sayAll(list){const next=i=>{if(list[i]?.isConnected)speakLine(list[i],()=>next(i+1))};next(0)}
let hens=null;const clucking=which=>{hens=hens||new(window.AudioContext||window.webkitAudioContext)();hens.resume();cluck(hens,henBus??=master(hens),hens.currentTime+.03,which)};let henBus=null;
const list=a=>`<ul class="lines">${a.map(l=>`<li>${l.v?`<button data-line="${ALL_LINES.indexOf(l)}">`:'<div class="none">'}<span>${esc(l.s)}<small>${esc(l.at)}${l.v?'':'. Not recorded yet'}</small></span>${l.v?'</button>':'</div>'}</li>`).join('')}</ul>`;
const clucks=()=>`<div class="row">${Object.keys(CLUCKS).map((k,i)=>`<button data-cluck="${k}">Cluck ${i+1}</button>`).join('')}</div>`;
// ---------- The four tabs ----------
const card=(id,h,p,buttons,note,unmade)=>`<div class="card${unmade?' soon':''}"><canvas width="520" height="300" data-pic="${id}"></canvas><div><h2>${esc(h)}</h2><p>${esc(p)}</p>${noteBox(note,h)}<div class="row">${buttons}</div></div></div>`,link=(href,words)=>`<a class="btn" href="${href}">${words}</a>`;
// 'The She Shed' inside a sentence
const inside=n=>n.replace(/^The /,'the ');
// Every level in the story, in order: its boss, and the scene that follows. Those without a page are not built yet
const STAGE_LIST=[
{id:'coop',n:'The chicken coop',d:'Clear out the mice, and win over Betsy.',boss:'betsy',page:1,after:'Betsy is won over, and the coop is ready for the city.'},
{id:'crawl',n:SCENES.crawl.n,d:SCENES.crawl.blurb,boss:'playdough',page:1,scene:'playdough'},
{id:'shop',n:SCENES.shop.n,d:SCENES.shop.blurb,boss:'carpenter',page:1,scene:'carpenter'},
{id:'royal',n:'Royal’s Rabbit House',d:'Full of rodents, and Royal is in no mood for visitors.',boss:'royal',after:'Royal admits that he is bored and lonely. He joins Dot and starts the gym.'},
{id:'ted',n:'Ted’s Place',d:'A run-down trailer. Cousin Buck lives here, and he’s so glad you came. Junk from here protects the city.',boss:'the-leader',scene:'buck'},
{id:'sheshed',n:'The She Shed',d:'Grandma’s big shed: gardening tools, cross stitch, and a slide down to the lower level.',boss:'the-owl',after:'What the owl does next is not decided.'},
{id:'feeders',n:'The bird feeders',d:'Squirrels are stealing the birds’ seeds, and the chipmunks are fighting them for it.',boss:'the-stuck-squirrel',after:'The squirrel is still stuck in the feeder.'},
{id:'pond',n:'The duck pond',d:'The pond in the park. Muskrats, angry ducks, and beavers that are very hard to catch.',boss:'the-goose',after:'What the goose does next is not decided.'},
{id:'pantry',n:'Grandma’s Pantry',d:'A ton of mice, all at once. Somebody has been at the cookies.',boss:'the-mouse-queen',after:'Maybe the Queen moves in, and expects a cookie jar in the city.'},
{id:'garden',n:'Poppy’s Garden Shed',d:'Across the street, where the black cat lives. Stay out of Poppy’s way, or end up in doll clothes.',boss:'the-venus-flytrap',after:'Maybe it was Ivy who sent Dot here, and it was a trap.'},
{id:'basement',n:'Grandpa’s basement',d:'The last level. The largest rodent of all is hiding down here.',boss:'the-capybara',after:'The capybara turns out to be somebody’s pet.'},
{id:'finale',n:'The last battle',d:'Ivy was behind the raids all along. The same fight keeps starting again, until Dot stops fighting.',boss:'ivy',after:'Ivy meets a mayor who has read her book. Then there is a party at the coop.'}];
// Every scene: the opening, then one after each level. lines = its script as it is now
const SCENE_LIST=[{id:'opening',n:'The opening',d:'Millie gives Dot a job.',pic:'millie',page:'intro.html?dev',lines:INTRO_SCRIPT.map(([who,s],i)=>({k:'o'+i,who,s,v:SPOKEN[INTRO_SCRIPT[i][2]]}))},
...STAGE_LIST.map(l=>l.scene?{id:l.scene,n:STORY[l.scene].n,d:`After ${inside(l.n)}.`,pic:l.boss==='the-leader'?'buck':l.boss,page:`scene.html?${l.scene}&dev`,lines:STORY[l.scene].lines.map(({k,who,s})=>({k,who,s,v:TOLD[k]}))}:{id:'after-'+l.id,n:`After ${inside(l.n)}`,d:l.after,pic:l.boss,lines:[]})];
const soon='<small>Not made yet</small>';
const TABS={
levels:()=>`<h1>Levels</h1><p>Play any level. Nothing here changes your saved game. Your notes stay on this device until you save them to a file.${Hears?' Tap a mic to speak instead of typing. Your browser may send the sound to Google or Apple to turn it into words.':''}</p><div class="grid">${STAGE_LIST.map((l,i)=>card(l.boss,`${i+1}. ${l.n}`,l.d,l.page?link(`coop.html?level=${l.id}&dev`,'Play')+link(`coop.html?level=${l.id}&boss&dev`,'Last fight'):soon,'level:'+l.id,!l.page)).join('')}${card('rodent-mouse','The city','Nine small mock-ups. The newest is number 9, Rodent Town.',link('concepts/index.html','See all nine')+link('concepts/index.html#ville','Rodent Town'),'level:city')}</div><h2>Notes about anything else</h2>${noteBox('general','Anything else')}`,
scenes:()=>`<h1>Scenes</h1><p>Watch a scene, or read its script and change the words.</p><div class="grid">${SCENE_LIST.map(s=>card(s.pic,s.n,s.d,(s.page?link(s.page,'Watch'):'')+`<button data-scene="${s.id}">${s.page?'Script':'Write a script'}</button>${s.page?'':soon}`,'scene:'+s.id,!s.page)).join('')}</div>`,
characters:()=>`<h1>Characters</h1><p>Tap one to see every animation and hear every line.</p>${[...new Set(Object.values(PEOPLE).map(p=>p.group))].map(g=>`<h2>${g}</h2><div class="grid small">${Object.values(PEOPLE).filter(p=>p.group===g).map(p=>`<button class="card" data-who="${p.id}"><canvas width="280" height="255" data-pic="${p.id}"></canvas><b>${esc(p.n)}</b></button>`).join('')}</div>`).join('')}`,
voices:()=>`<h1>Voices</h1><p>Every recorded line, by who says it.</p>${Object.values(PEOPLE).filter(p=>linesOf(p.id).length).map(p=>{const a=linesOf(p.id),n=a.filter(l=>l.v).length;return`<details><summary>${esc(p.n)} (${n||'not recorded yet'})</summary>${n>1?'<button class="all" data-all>Play all</button>':''}${list(a)}<h2>Notes</h2>${noteBox('character:'+p.id,p.n)}</details>`}).join('')}<details><summary>Betsy</summary>${clucks()}</details>`};
function character(p){const a=linesOf(p.id);return`<p><button data-tab="characters">All characters</button></p><div class="who"><canvas id="big" width="840" height="765" role="img" aria-label="${esc(p.n)}"></canvas><div><h1>${esc(p.n)}</h1><p>${esc(p.sub)}${p.about?'. '+esc(p.about):''}</p><h2>Animations</h2><div class="row">${p.poses.map((q,i)=>`<button data-pose="${i}" aria-pressed="${!i}">${esc(q[0])}</button>`).join('')}</div>${p.id==='betsy'?`<h2>Sounds</h2>${clucks()}`:''}<h2>Notes</h2>${noteBox('character:'+p.id,p.n)}${a.length?`<h2>Lines</h2>${list(a)}`:''}</div></div>`}
// A scene's script. Every change is kept as it is typed
const SCRIPT_NAMES=[...new Set([...SCENE_LIST.flatMap(s=>s.lines.map(l=>l.who)),...Object.values(CAST).map(p=>p.n),'The owl','The squirrel','The goose','The Mouse Queen','The capybara','Somebody else'])];
function script(s){const now=scriptOf(s),old=k=>wasOf(s).find(l=>l.k===k),clip=k=>s.lines.find(l=>l.k===k)?.v,row=(l,i)=>{const o=old(l.k);return`<li data-row="${i}"${!o||o.s!==l.s||o.who!==l.who?' class="changed"':''}><select data-who-says aria-label="Who says line ${i+1}">${SCRIPT_NAMES.map(n=>`<option${n===l.who?' selected':''}>${esc(n)}</option>`).join('')}</select>${clip(l.k)?`<button data-line="${ALL_LINES.findIndex(a=>a.v===clip(l.k))}" aria-label="Play line ${i+1}" title="Play the recording">▶</button>`:'<span></span>'}<button data-add="${i}" aria-label="Add a line after line ${i+1}" title="Add a line below">+</button><button data-cut="${i}" aria-label="Remove line ${i+1}" title="Remove this line">×</button>${withMic(`<textarea rows="1" data-words aria-label="Line ${i+1}">${esc(l.s)}</textarea>`,`line ${i+1}`)}</li>`};
  return`<p><button data-tab="scenes">All scenes</button></p><h1>${esc(s.n)}</h1><p>${esc(s.d)} ${s.page?'Changes here do not change the scene yet. Save your notes to a file and send it.':'Not made yet. Write down who says what.'}</p><ul class="script">${now.map(row).join('')}</ul><div class="row">${now.length?'':'<button data-add="-1">Add a line</button>'}<button data-undo${isEdited(s)?'':' hidden'}>Undo all my changes</button></div><h2>Notes</h2>${noteBox('scene:'+s.id,s.n)}`}
// The address says which tab or character it is, so the Back button works
let shown=null,scene1=null;function show(){quiet();stopHearing();readNotes();views=[];const q=new URLSearchParams(location.search),p=Object.hasOwn(PEOPLE,q.get('who'))?PEOPLE[q.get('who')]:null,sc=SCENE_LIST.find(s=>s.id===q.get('scene')),tab=p?'characters':sc?'scenes':Object.hasOwn(TABS,q.get('tab'))?q.get('tab'):'levels';shown=p;scene1=sc;page.innerHTML=p?character(p):sc?script(sc):TABS[tab]();
  for(const b of document.querySelectorAll('header [data-tab]'))b.dataset.tab===tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');
  for(const v of page.querySelectorAll('[data-pic]')){const p=PEOPLE[v.dataset.pic];view(v,p.bg,p.poses[0][1])}if(p)view(page.querySelector('#big'),p.bg,p.poses[0][1])}
const visit=search=>{history.pushState(null,'','dev.html'+search+location.hash);show();scrollTo(0,0)};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('mic'in d){if(hearing?.button===b&&!hearing.ending)finishHearing();else{quiet();startHearing(b.previousElementSibling,b,tellNotes)}return}
  if(d.tab)visit('?tab='+d.tab);else if(d.who)visit('?who='+d.who);else if(d.scene)visit('?scene='+d.scene);else if(d.add||d.cut||'undo'in d){const a=scriptOf(scene1).map(l=>({...l}));if(d.cut)a.splice(+d.cut,1);if(d.add)a.splice(+d.add+1,0,{k:'new'+Date.now().toString(36),who:a[+d.add]?.who||'Polkadot',s:''});keepScript(scene1,'undo'in d?null:a);checkKept();const y=scrollY;show();scrollTo(0,y);if(d.add)page.querySelector(`[data-row="${+d.add+1}"] textarea`).focus()}else if(b.id==='save')saveNotes();else if(d.line){stopHearing();speakLine(b)}else if(d.cluck)clucking(d.cluck);else if('all'in d){stopHearing();const l=[...b.parentElement.querySelectorAll('[data-line]')];l.includes(playing?.b)?quiet():sayAll(l)}
  else if(d.pose){views[0].draw=shown.poses[+d.pose][1];for(const o of b.parentElement.children)o.setAttribute('aria-pressed',o===b)}});
// Notes and scripts are kept while typing
for(const n of['input','change'])document.addEventListener(n,e=>{const t=e.target;if(e.isTrusted&&n==='input'&&hearing?.box===t)stopHearing();if(t.dataset.note){keepNote(t.dataset.note,t.value);checkKept()}const li=t.closest('[data-row]');if(li){const a=scriptOf(scene1).map(l=>({...l})),l=a[+li.dataset.row];l.who=li.querySelector('select').value;l.s=li.querySelector('textarea').value;const o=wasOf(scene1).find(q=>q.k===l.k);keepScript(scene1,a);checkKept();li.classList.toggle('changed',!o||o.s!==l.s||o.who!==l.who);page.querySelector('[data-undo]').hidden=!isEdited(scene1)}});
function tellNotes(words,ms=5000){const s=document.getElementById('saved');s.textContent=words;s.hidden=false;clearTimeout(tellNotes.t);tellNotes.t=setTimeout(()=>s.hidden=true,ms)}
const checkKept=()=>{if(notesLost)tellNotes('This browser will not keep your notes. Tap Save notes before you leave this page.',12000)};
async function saveNotes(){await finishHearing();readNotes();const f=notesFile(id=>{const[kind,k]=id.split(':');return kind==='general'?'Anything else':kind==='level'?STAGE_LIST.find(l=>l.id===k)?.n||'The city':kind==='scene'?SCENE_LIST.find(s=>s.id===k)?.n||k:PEOPLE[k]?.n||k},SCENE_LIST),n=f.notes.length+f.scripts.length;if(await download(f))tellNotes(n?`Saved ${f.notes.length} ${f.notes.length===1?'note':'notes'} and ${f.scripts.length} changed ${f.scripts.length===1?'script':'scripts'} to a file.`:'Saved a file, but there are no notes in it yet.')}
// A mic must not go on listening in a part that was closed
document.addEventListener('toggle',e=>{if(!e.target.open&&hearing&&e.target.contains(hearing.box))stopHearing()},true);
addEventListener('popstate',show);
// Notes or scripts were changed in another tab, so show the newest here too
addEventListener('storage',e=>{if(e.key!==NOTES_AT)return;const y=scrollY;show();scrollTo(0,y)});addEventListener('pageshow',e=>{if(e.persisted)show()});addEventListener('pagehide',()=>{quiet();stopHearing()});document.addEventListener('visibilitychange',()=>{if(document.hidden)stopHearing()});show();requestAnimationFrame(paint);
