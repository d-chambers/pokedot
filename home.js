// The front page (New Game or Load), then the main screen: the coop, and the fork in the road where Dot picks his next mission.
"use strict";
const $=i=>document.getElementById(i),cv=$('stage'),cx=cv.getContext('2d'),W=960,H=540;
// The Dev page shows every level, scene, character and voice. Set this to false when the game is finished
const SHOW_DEV=true;
let giver,MISSIONS;const isDone=m=>S.done.includes(m.id);
// index.html is the front page, and index.html?home goes straight to the coop. A refresh leads to the front page again
let S=kept(),at=location.search==='?home'?'coop':'title',look=0,walk=null,ink=1;
if(location.search)try{history.replaceState(null,'',location.pathname+location.hash)}catch{}
// Grandpa talks out loud. Without sound, the words are on the screen anyway
let voice=null;const hush=()=>{voice?.a.pause();voice=null};
function speak(k){hush();const v=giver.who==='grandpa'&&GRANDPA[k];if(mute||!v)return 0;const a=new Audio('data:audio/mpeg;base64,'+v.mp3),me=voice={a,v};a.onended=()=>{if(voice===me)voice=null};a.play().catch(()=>{if(voice===me)voice=null});return v.d}
const btn=(a,label,cls='')=>`<button class="${cls}" data-a="${a}">${label}</button>`;
function show(focus){const c=$('choices');document.body.dataset.at=at;$('note').hidden=true;$('opening').hidden=at!=='coop';$('dev').hidden=!SHOW_DEV||at!=='title';giver=giverNow(S.done);MISSIONS=giver.missions.map((m,i)=>({...m,side:i?1:-1}));
  $('line').hidden=at!=='fork';if(at==='fork'){$('who').textContent=CAST[giver.who].n;$('words').textContent=giverSays(giver,S.done)}
  const home=S.done.includes('coop'),next=MISSIONS.find(m=>!isDone(m));
  if(at==='title'){c.innerHTML=btn('new','New Game','big')+btn('load','Load','big');c.lastElementChild.disabled=!started(S)}
  else if(at==='sure'){c.innerHTML=btn('title','Keep my game','big')+btn('over','Start over');$('note').textContent='A new game erases the one you have saved. Start over?';$('note').hidden=false}
  else if(at==='coop')c.innerHTML=(home?btn('utopia','Rodent Utopia<small>Visit your rodents</small>','big path'):'')+btn('quest',`Quest<small>${home?next?CAST[giver.who].n+' needs your help':'Pick a mission':'Clear out the chicken coop'}</small>`,'big path');
  else if(at==='utopia'){c.innerHTML=btn('back','Home','corner');const n=S.rodents.length;$('note').textContent=`${n===1?'1 rodent lives':n+' rodents live'} here so far. Next we build them a city!`;$('note').hidden=false}
  else if(at==='fork')c.innerHTML=MISSIONS.map((m,i)=>btn('go'+i,`${m.n}. ${isDone(m)?'Done! Play it again':m.d}`,'sr')).join('')+btn('back','Home','corner')+btn('mute','','corner right sound');
  else c.innerHTML=btn('fork','Pick another path','big')+btn('back','Home');
  speakers();cv.setAttribute('aria-label',['title','sure','coop'].includes(at)?'Polkadot beside the chicken coop':at==='utopia'?'Inside the chicken coop, where the rodents live':'A fork in the road, with a signpost');if(focus)c.firstElementChild.focus({preventScroll:true})}
function go(a){if(walk){if(a==='skip')walk.t=-1e9;return}if(a==='mute'){flipSound();hush();return}hush();const home=S.done.includes('coop');if(a==='new'&&started(kept()))at='sure';else if(a==='new'||a==='over'){newGame();location.href=passOn('intro.html');return}else if(a==='title')at='title';else if(a==='load')at='coop';else if(a==='utopia'&&home)at='utopia';else if((a==='quest'||a==='utopia')&&!home){location.href=passOn('coop.html');return}else if(a==='fork'||a==='quest')at='fork';else if(a==='back')at='coop';else{const m=MISSIONS[+a.slice(2)];look=m.side;walk={m,t:clock,d:Math.max(2.1,speak(m.id)+.4)};$('words').textContent=m.say||'';$('line').hidden=!m.say;$('choices').innerHTML=btn('skip','Go!','sr');$('choices').firstElementChild.focus({preventScroll:true});return}look=0;show(true);if(at==='fork')speak(giverLine(giver,S.done))}
$('choices').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)go(b.dataset.a)});
// The signs and the places are the buttons here: left, top, right and bottom of each, and which mission it is. Grandpa stands in front of his shop, and is not a door
const DOORS=[[20,100,478,350,0],[478,136,950,250,1],[772,250,950,350,1]];
function doorAt(e){const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*(W+SIDE*2)-SIDE,y=(e.clientY-r.top)/r.height*H;return{x,door:DOORS.find(([a,b,c,d])=>x>a&&x<c&&y>b&&y<d)}}
cv.addEventListener('click',e=>{if(walk){walk.t=-1e9;return}const{x,door}=doorAt(e);if(at==='fork'){if(door)go('go'+door[4])}else if(at==='coop'&&x>580)go('utopia')});
// The way under the mouse lights up, and so does the one a keyboard has reached: its button is there, but out of sight
const light=m=>{if(!walk)look=m?m.side:0};
for(const n of['pointermove','pointerleave'])cv.addEventListener(n,e=>{if(e.pointerType==='touch')return;const{x,door}=doorAt(e),on=n==='pointermove';if(at==='fork'&&!walk&&on)document.activeElement.closest('[data-a^=go]')?.blur();if(at==='fork')light(on&&door&&MISSIONS[door[4]]);cv.style.cursor=on&&(walk||(at==='fork'?door:at==='coop'&&x>580))?'pointer':''});
$('choices').addEventListener('focusin',e=>{const b=e.target.closest('[data-a^=go]');if(b?.matches(':focus-visible'))light(MISSIONS[+b.dataset.a.slice(2)])});$('choices').addEventListener('focusout',()=>light());

const sky=(c,a,b)=>{const g=c.createLinearGradient(0,0,0,400);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;flood(c)};
const cloud=(c,x,y,s)=>{for(const[a,b,r]of[[-34,6,20],[0,-6,28],[32,5,21]])el(c,x+a*s,y+b*s,r*s,r*.75*s,'#fff',null)};
function title(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);c.font='800 62px Grandstander,sans-serif';c.textAlign='center';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=15;for(const[m,d]of[['Polkadot’s',0],['Rodent Utopia',62]]){c.strokeText(m,0,d);c.fillStyle=d?'#ffc933':'#fff8ea';c.fillText(m,0,d)}c.restore()}
function coopScreen(c,t){sky(c,'#7cc4e8','#e6f6ee');el(c,120,92,42,42,'#fff0a8',null);for(const[x,y,s]of[[330,60,.7],[840,110,1],[60,200,.8]])cloud(c,x+wave(t,.12,14),y,s);drawYard(c);
  drawCoop(c,730,440,{t,eyes:!S.done.includes('coop'),lit:!!S.done.includes('coop'),studio:true});
  // Everyone caught so far potters about on the grass
  S.rodents.slice(0,9).forEach((k,i)=>{const go=Math.sin(t*.35+i*2.1),dir=Math.cos(t*.35+i*2.1)>0?1:-1,x=[430,520,600,690,850,470,905,560,790][i]+(still.matches?0:go*24),y=[402,420,446,452,436,450,440,408,428][i],z=(k==='mouse'?.62:.78)*(.8+(y-400)/500);c.save();c.translate(x,y);el(c,0,1,30*z,6*z,'#2b1d3333',null);c.scale(z*dir,z);drawRodent(c,k,{t:t+i,walk:Math.abs(go)<.9,hat:['straw','cap','chef','lamp','bow'][i%5]});c.restore()});
  c.save();c.translate(212,456);el(c,8,0,96,14,'#2b1d3333',null);c.scale(1.12,1.12);const b=(t%4.1)<.13;sitCat(c,polkadot({eye:{iris:'#b5e0a4',w:13.5,h:15.5,pupil:.6,pupilH:.76,up:.1,look:.6,lid:b?.98:0}}),t);c.restore();title(c,480,72,.92)}
// Inside the coop, before there is a city: nesting boxes, straw, and whoever lives here
function utopiaScreen(c,t){c.fillStyle='#a8663f';flood(c,0,360);for(let x=-FAR+20;x<W+FAR;x+=60)curve(c,`M${x} 0V360`,null,'#8a4f30',4);c.fillStyle='#d9a964';flood(c,360,180);curve(c,'M-320 360H1280',null,INK,5);rr(c,-330,60,1620,22,2,'#7c4a2e',INK,4);
  for(let i=-2;i<7;i++){const x=70+i*170;rr(c,x,190,140,110,6,'#7c4a2e',INK,5);rr(c,x+12,202,116,86,4,'#4a2c26',INK,3);curve(c,`M${x+12} 288Q${x+24} 252 ${x+70} 260T${x+128} 288Z`,'#ffd98a',INK,3)}
  curve(c,'M-440 84Q-210 150 20 84Q250 150 480 88T940 84Q1170 150 1400 84',null,INK,3);for(let i=-5;i<17;i++){const x=60+i*76,y=92+Math.abs(Math.sin((x-20)/460*Math.PI))*24;el(c,x,y+9,8,11,['#ffc933','#7ed8c3','#ff9fb8'][(i+6)%3],INK,2.5)}
  for(let i=0;i<64;i++){const x=i*211%1600-FAR,y=374+i*67%160;curve(c,`M${x} ${y}l${14+i%3*6} ${i%2?-5:5}`,null,'#f3cf80',3)}
  S.rodents.slice(0,12).forEach((k,i)=>{const p=t*.4+i*1.9,go=still.matches?0:Math.sin(p),row=i%3,x=130+(i*197)%720+go*46,y=404+row*22,z=(k==='mouse'?.8:1)*(.85+row*.1);c.save();c.translate(x,y);el(c,0,1,32*z,6*z,'#2b1d3333',null);c.scale(z*(Math.cos(p)>0?1:-1),z);drawRodent(c,k,{t:t+i,walk:!still.matches&&Math.abs(go)<.9,hat:['straw','cap','chef','lamp','bow'][i%5]});c.restore()});
  // The bosses who joined
  for(const[id,x,y,z,f]of[['crawl',250,512,1.05,tinyMouse],['shop',760,516,1.05,carpenter]])if(S.done.includes(id)){c.save();c.translate(x,y);el(c,0,1,34*z*(id==='crawl'?.5:1),6*z,'#2b1d3333',null);c.scale(id==='shop'?-z:z,z);f(c,'idle',t);c.restore()}}
function sign(c,x,y,side,m,hot,done,t){const z=hot?1.32:1.25+(walk?0:wave(t,2.4,.025));c.save();c.translate(x,y);c.scale(z,z);const p=[[0,-22],[176,-22],[204,0],[176,22],[0,22]].map(([a,b])=>[a*side,b]);poly(c,p,hot?'#ffc933':'#e6b87a',INK,5);c.fillStyle=INK;c.font='800 21px Grandstander,sans-serif';c.textAlign='center';c.fillText(m,92*side,7);if(done){el(c,176*side,-22,13,13,'#4f9a52',INK,3);curve(c,`M${176*side-6}-22l4 5 8-9`,null,'#fff',3.5)}c.restore()}
// One road that splits in two. The chosen branch lights up
const branch=side=>`M480 452C480 400 ${480+side*120} 410 ${480+side*200} 376Q${480+side*250} 360 ${480+side*(side<0?258:326)} 340`,road=(c,p,w,k)=>{c.save();c.lineCap='round';curve(c,p,null,k,w);c.restore()};
function forkScreen(c,t){sky(c,'#6fb6dd','#fbe9c0');for(const[x,y,s]of[[180,70,.9],[620,50,.7],[850,96,1]])cloud(c,x+wave(t,.12,14),y,s);curve(c,'M-320 296Q-160 372 0 330Q200 270 480 318T960 300Q1120 286 1280 318V540H-320Z','#7fae48',INK,4);
  curve(c,'M-320 404Q-160 446 0 420Q240 372 480 402T960 396Q1120 390 1280 410V540H-320Z','#93c353',null);const ways=['M480 570V452',branch(-1),branch(1)];for(const p of ways)road(c,p,58,INK);for(const p of ways)road(c,p,49,'#e8cf9c');if(look)road(c,branch(look),49,'#ffe9a8');
  // Left: Millie's apartment, with the hatch to the crawl space. Right: Grandpa's Shop
  c.save();c.translate(158,342);rr(c,-106,-190,212,190,4,'#e9c9a0',INK,5);poly(c,[[-124,-184],[-96,-226],[96,-226],[124,-184]],'#3f7f8c',INK,5);for(const x of[-70,34])for(const y of[-164,-104])rr(c,x,y,38,36,3,'#bfe6f2',INK,3.5);rr(c,-16,-62,32,62,3,'#c8683f',INK,4);rr(c,46,-26,48,26,3,'#1d1218',INK,4);for(const d of[-6,6])el(c,70+d,-13,3,3.5,(t%3.4)<.15?'#1d1218':'#ffe79a',null);c.restore();
  c.save();c.translate(808,342);rr(c,-104,-128,208,128,3,'#b98459',INK,5);for(let x=-78;x<104;x+=26)curve(c,`M${x}-126V-2`,null,'#96653f',3);poly(c,[[-126,-122],[0,-204],[126,-122]],'#7a4a3a',INK,5);rr(c,-40,-86,80,86,3,'#7c5236',INK,4);curve(c,'M0-86V0M-38-80L-2-6M38-80L2-6',null,INK,3);c.save();c.translate(0,-150);c.rotate(still.matches?0:t*.5);const q=[];for(let i=0;i<28;i++){const a=i*TAU/28;q.push([Math.cos(a)*(i%2?20:26),Math.sin(a)*(i%2?20:26)])}poly(c,q,'#dfe7ee',INK,3);el(c,0,0,5,5,'#7d8a97',INK,2);c.restore();rr(c,54,-96,32,30,3,'#ffdf94',INK,3.5);if((t*.8%1)<2)smoke(c,-70,-178,t);c.restore();
  rr(c,472,116,16,260,4,'#8b5a37',INK,4);sign(c,480,160,-1,MISSIONS[0].n,look===-1,isDone(MISSIONS[0]),t);sign(c,480,216,1,MISSIONS[1].n,look===1,isDone(MISSIONS[1]),t+1.3);
  for(const[x,y,k]of[[60,470,'#ff9fb8'],[250,500,'#fff'],[880,480,'#ffc933'],[720,512,'#fff'],[340,440,'#b48cf0']])flower(c,x,y,k,2);
  // Whoever gives the missions waits by the signpost
  c.save();c.translate(690,452);el(c,0,0,46,9,'#2b1d3340',null);if(voice&&!still.matches)c.translate(0,-(+voice.v.mouth[Math.floor(voice.a.currentTime*20)]||0)*.55);c.scale(.94,.94);CAST[giver.who].draw(c,t);c.restore();
  const k=walk?Math.min(1,(t-walk.t)/walk.d):0,side=look||1,u=still.matches?0:k*k*(3-2*k),px=480+(walk?walk.m.side*u*(side<0?258:326):0),py=446-u*100,z=1.05-u*.65;if(k<1||at==='fork'){c.save();c.translate(px,py);el(c,0,2,44*z,8*z,'#2b1d3340',null);c.scale(z*side,z);const w=walk?wave(t,11):0;drawFighter(c,walk?{lean:.1,bob:Math.abs(w)*3,lF:w*.7,lB:-w*.7,aF:[.4-w*.5,25],aB:[.5+w*.6,25],tail:wave(t,3,6)}:{lean:0,bob:wave(t,2.4,1.2),lF:.3,lB:-.3,aF:look?[-.15,34]:[.9,24],aB:[1.2,24],tail:wave(t,3,6)});c.restore()}
  if(walk&&k===1){const m=walk.m;walk=null;hush();if(m.page)location.href=passOn(m.page);else{at='arrived';show(true);$('note').textContent=m.soon;$('note').hidden=false}}}
let clock=0;function size(){ink=fitStage(cv)}new ResizeObserver(size).observe(cv);
addEventListener('pageshow',()=>{S=kept();if(at==='sure'||!S.done.includes('coop')&&at!=='coop')at='title';show()});
function frame(ms){clock=ms/1000;wholeStage(cx,ink);(at==='utopia'?utopiaScreen:at==='fork'||at==='arrived'?forkScreen:coopScreen)(cx,clock);requestAnimationFrame(frame)}
size();show();requestAnimationFrame(frame);
