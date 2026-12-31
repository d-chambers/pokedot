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
const BUG_NAMES={ant:['Ant',2.6],spider:['Spider',2.2],centi:['Centipede',1.45],big:['Large spider',1.25],snake:['Snake',1.05]};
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
const card=(id,h,p,buttons)=>`<div class="card"><canvas width="520" height="300" data-pic="${id}"></canvas><div><h2>${esc(h)}</h2><p>${esc(p)}</p><div class="row">${buttons}</div></div></div>`,link=(href,words)=>`<a class="btn" href="${href}">${words}</a>`;
const dev_LEVELS=[['coop','The chicken coop','Clear out the mice, and win over Betsy.','betsy'],['crawl',SCENES.crawl.n,SCENES.crawl.blurb,'playdough'],['shop',SCENES.shop.n,SCENES.shop.blurb,'carpenter']];
const TABS={
levels:()=>`<h1>Levels</h1><p>Play any level. Nothing here changes your saved game.</p><div class="grid">${dev_LEVELS.map(([id,n,d,who])=>card(who,n,d,link(`coop.html?level=${id}&dev`,'Play')+link(`coop.html?level=${id}&boss&dev`,'Last fight'))).join('')}${card('rodent-mouse','The city','Nine small mock-ups. The newest is number 9, Rodent Town.',link('concepts/index.html','See all nine')+link('concepts/index.html#ville','Rodent Town'))}</div>`,
scenes:()=>`<h1>Scenes</h1><p>Tap to go to the next line.</p><div class="grid">${card('millie','The opening','Millie gives Dot a job.',link('intro.html?dev','Watch'))}${[['playdough','After the crawl space.','playdough'],['carpenter','After Grandpa’s Shop.','carpenter'],['buck','After Ted’s Place, which is not built yet.','buck']].map(([k,d,who])=>card(who,STORY[k].n,d,link(`scene.html?${k}&dev`,'Watch'))).join('')}</div>`,
characters:()=>`<h1>Characters</h1><p>Tap one to see every animation and hear every line.</p>${[...new Set(Object.values(PEOPLE).map(p=>p.group))].map(g=>`<h2>${g}</h2><div class="grid small">${Object.values(PEOPLE).filter(p=>p.group===g).map(p=>`<button class="card" data-who="${p.id}"><canvas width="280" height="255" data-pic="${p.id}"></canvas><b>${esc(p.n)}</b></button>`).join('')}</div>`).join('')}`,
voices:()=>`<h1>Voices</h1><p>Every recorded line, by who says it.</p>${Object.values(PEOPLE).filter(p=>linesOf(p.id).length).map(p=>{const a=linesOf(p.id),n=a.filter(l=>l.v).length;return`<details><summary>${esc(p.n)} (${n||'not recorded yet'})</summary>${n>1?'<button class="all" data-all>Play all</button>':''}${list(a)}</details>`}).join('')}<details><summary>Betsy</summary>${clucks()}</details>`};
function character(p){const a=linesOf(p.id);return`<p><button data-tab="characters">All characters</button></p><div class="who"><canvas id="big" width="840" height="765" role="img" aria-label="${esc(p.n)}"></canvas><div><h1>${esc(p.n)}</h1><p>${esc(p.sub)}${p.about?'. '+esc(p.about):''}</p><h2>Animations</h2><div class="row">${p.poses.map((q,i)=>`<button data-pose="${i}" aria-pressed="${!i}">${esc(q[0])}</button>`).join('')}</div>${p.id==='betsy'?`<h2>Sounds</h2>${clucks()}`:''}${a.length?`<h2>Lines</h2>${list(a)}`:''}</div></div>`}
// The address says which tab or character it is, so the Back button works
let shown=null;function show(){quiet();views=[];const q=new URLSearchParams(location.search),p=Object.hasOwn(PEOPLE,q.get('who'))?PEOPLE[q.get('who')]:null,tab=p?'characters':Object.hasOwn(TABS,q.get('tab'))?q.get('tab'):'levels';shown=p;page.innerHTML=p?character(p):TABS[tab]();
  for(const b of document.querySelectorAll('header [data-tab]'))b.dataset.tab===tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');
  for(const v of page.querySelectorAll('[data-pic]')){const p=PEOPLE[v.dataset.pic];view(v,p.bg,p.poses[0][1])}if(p)view(page.querySelector('#big'),p.bg,p.poses[0][1])}
const visit=search=>{history.pushState(null,'','dev.html'+search+location.hash);show();scrollTo(0,0)};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.tab)visit('?tab='+d.tab);else if(d.who)visit('?who='+d.who);else if(d.line)speakLine(b);else if(d.cluck)clucking(d.cluck);else if('all'in d){const l=[...b.parentElement.querySelectorAll('[data-line]')];l.includes(playing?.b)?quiet():sayAll(l)}
  else if(d.pose){views[0].draw=shown.poses[+d.pose][1];for(const o of b.parentElement.children)o.setAttribute('aria-pressed',o===b)}});
addEventListener('popstate',show);addEventListener('pagehide',quiet);show();requestAnimationFrame(paint);
