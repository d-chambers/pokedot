// The scene after the She Shed. story.js says what every part of a line is for.
"use strict";
(()=>{
// lu = Luna: st = her pose, wraps = how much yarn is left on her, bag = she wears the satchel. held = Dot holds it out. mo = the small mouse with the letter
const LUNA=[682,446],MOUSE=[846,470],PEEK=[922,402],HOOK=[470,214],WALL=6660;
const envelope=c=>{rr(c,-15,-10,30,20,2,'#fffdf6',INK,2.6);curve(c,'M-14-9L0 3L14-9',null,INK,2.2);el(c,0,2,3.4,3.4,'#e0435e',null)};
const WRITER={...TINY,fur:'#c9a386',belly:'#f3e4d2'};
const satchel=(c,strap)=>{if(strap)curve(c,'M-26-4Q0-54 26-4',null,INK,9),curve(c,'M-26-4Q0-54 26-4',null,'#8c5a34',4.5);rr(c,-29,-8,58,42,8,'#b9713f');curve(c,'M-29-2Q-28 18 0 20Q28 18 29-2Q28-9 20-8H-20Q-28-9-29-2Z','#cf8850');rr(c,-6,13,12,12,3,'#ffc933',INK,2.4)};
const worn=c=>{curve(c,'M-34-106Q8-84 40-50',null,INK,11);curve(c,'M-34-106Q8-84 40-50',null,'#8c5a34',6);at0(c,42,-42,.08,.9,c=>satchel(c))};
function draw(c,b,i,k,t,talk){const S=SCENES.sheshed,lines=STORY.luna.lines,was=lines[Math.max(0,i-1)],L=b.lu,W=was.lu,go=smooth(part(k,.1,.7));
  c.save();c.translate(-SIDE,0);S.shed(c,WALL-250-SIDE,1,t,{bare:1});c.restore();c.save();c.translate(0,-UP);
  S.stitch(c,486,138,['THE','SHE SHED'],{size:42,w:264,h:138,col:['#3f7fb0','#c93f63']});
  const mouse=()=>{const m=b.mo||'hide',q=was.mo||'hide',out=m==='hide'?0:q==='hide'?go:1,X=blend(PEEK[0],MOUSE[0],out),y=blend(PEEK[1],MOUSE[1],out)-Math.sin(out*3.14)*46,mine=b.who==='A mouse'?1:0;if(out===1)el(c,X,y+3,24,6,'#2b1d3344',null);pageAt(c,X,y-(mine?Math.abs(wave(t,13,2)):0),1.35,c=>{c.scale(-1,1);if(m==='gulp')c.translate(wave(t,31,.7),0);c.save();c.scale(.72,.72);upright(c,WRITER,out>0&&out<1?'walk':'idle',t);c.restore();
      if(!b.sent&&!was.sent)at0(c,24,-26,-.1,.95,envelope)})
    // One feather is left, and it knows where to land
    if(m==='gulp'){const f=part(k,.1,1.5),fx=X-2+Math.sin(f*9)*44*(1-f),fy=y-350+f*224;at0(c,fx,fy,Math.sin(f*9)*.6*(1-f),1.1,S.feather)}};
  // The lamp is on, and it can stay on
  el(c,556,440,24,7,'#2b1d3344',null);at0(c,556,438,0,1.35,c=>S.lamp(c,1,t));const g=c.createRadialGradient(556,430,10,556,430,330);g.addColorStop(0,'#ffe79a66');g.addColorStop(1,'#ffe79a00');c.save();c.translate(0,300);c.scale(1,.3);c.fillStyle=g;c.fillRect(200,100,720,680);c.restore();
  // Until it is needed, the mouse only looks over the edge of the basket
  const inside=!b.mo||!was.mo&&k<.35;if(inside)mouse();S.basket(c,936,440,1.5);S.ball(c,770,500,17,1,.4);S.ball(c,236,502,20,4,1);
  // The satchel hangs on a hook until somebody needs it
  curve(c,`M${HOOK[0]} ${HOOK[1]-4}v14q-9 2-9-6`,null,INK,5);if(!b.held&&!L.bag&&!was.held)at0(c,HOOK[0],HOOK[1]+44,wave(t,1.4,.04),1.25,c=>satchel(c,1));
  const hand=standing(c,b,t,talk,[300,440]),SAT=[hand[0]+2,hand[1]+34];
  // Luna. She takes the letter, and then she takes off
  const away=b.fly?part(k,.45,2.3):0,up=away*away,[lx,ly]=LUNA,flying=b.fly&&k>.3,x=lx+up*190,y=ly-up*620,lean=b.who==='A mouse'&&!b.fly?smooth(part(k,.5,1))*.1:0;
  const luna=()=>{if(b.gone)return;el(c,x,ly+3,74*(1-up*.8),13*(1-up*.8),'#2b1d3344',null);pageAt(c,x,y-(b.who==='Luna'?talk*4:0),1.42,c=>{c.rotate(lean+(L.tilt?wave(t,1.1,.04):0));owl(c,flying?'walk':L.st||'idle',t);c.save();if(flying)c.translate(0,-46+wave(t,7,7));else if(L.st==='wind')c.translate(0,-34);
      const n=L.wraps||0,before=W.wraps||0;if(before>n&&k<.6){c.save();c.globalAlpha=1-go;c.translate(-go*70,go*30);S.loops(c,before);c.restore()}else if(n)S.loops(c,n);if(L.bag)worn(c);c.restore()});
    if(b.sent&&!was.sent){const q=smooth(part(k,.8,1.5));if(q<1)at0(c,blend(MOUSE[0]-34,lx+60,q),blend(MOUSE[1]-36,ly-62,q)-Math.sin(q*3.14)*40,q*-.5,1.3,envelope)}};
  luna();if(!inside)mouse();
  // From the hook to Dot, and from Dot to her
  if(b.held){const q=was.held?1:smooth(part(k,0,.5));at0(c,blend(HOOK[0],SAT[0],q),blend(HOOK[1]+44,SAT[1],q),wave(t,2.2,.05),1.25,c=>satchel(c,1));if(q>.9)pawOver(c,hand)}else if(was.held&&k<.5){const q=go;at0(c,blend(SAT[0],LUNA[0]+50,q),blend(SAT[1],LUNA[1]-60,q)-Math.sin(q*3.14)*70,0,1.25,c=>satchel(c,1))}
  c.restore();
  const v=c.createRadialGradient(560,300,240,560,300,760);v.addColorStop(0,'#150f2400');v.addColorStop(1,'#150f24a6');c.fillStyle=v;flood(c)}
// Hegel, in the preface to the Philosophy of Right: the owl of Minerva spreads its wings only when dusk begins to fall
STORY.luna={n:'The night mail',next:'index.html?home',pic:'luna',draw,
noises:{
 // Somewhere outside, one cricket
 stare:(g,t)=>{for(const d of[.35,1.05])for(let n=0;n<4;n++)tone(ac,g,t+d+n*.06,4100,.035,{type:'sine',v:.03})},
 squeak:(g,t)=>{tone(ac,g,t+.2,1500,.09,{type:'sine',v:.06,to:2300});tone(ac,g,t+.38,1900,.16,{type:'sine',v:.06,to:2700});tone(ac,g,t+1.1,500,.12,{type:'triangle',v:.05,to:900})},
 gulp:(g,t)=>{tone(ac,g,t+1.55,1700,.2,{type:'sine',v:.05,to:1100});tone(ac,g,t+2,260,.09,{type:'sine',v:.12,to:120})}},
lines:[
{k:'sheshed1',who:'Polkadot',s:'Promise me you’ll stop eating rodents.',cam:[490,290,1.08],lu:{wraps:3},dot:{aF:[-.3,40]}},
{k:'sheshed2',who:'Luna',s:'All of them?',cam:[676,300,1.7],lu:{wraps:3}},
{k:'sheshed3',who:'Polkadot',s:'All of them.',cam:[340,310,1.7],lu:{wraps:2},dot:{aF:[-.2,40]}},
{k:'sheshed4',who:'Luna',s:'I’m an owl. What else would I do all night?',cam:[650,280,1.3],lu:{wraps:1}},
{k:'sheshed5',who:'Polkadot',s:'You’re quiet, you can see in the dark, and you never get lost. My city needs somebody to deliver the mail.',cam:[450,290,1.15],lu:{wraps:0},dot:{aF:[-.9,36]}},
{k:'sheshed6',who:'Luna',s:'And if I get hungry?',cam:[740,320,1.5],lu:{},mo:'out'},
{k:'sheshed6a',who:'Polkadot',s:'We have berries.',cam:[400,310,1.5],lu:{},mo:'out',dot:{happy:1,aF:[-.2,44]}},
{k:'sheshed6b',who:'Luna',s:'Do I look like a jam sandwich?',cam:[676,290,1.7],lu:{tilt:1},mo:'out'},
{k:'sheshed6c',who:'Polkadot',s:'Sunflower seeds?',cam:[400,310,1.6],lu:{},mo:'out',dot:{aF:[-.1,40],lean:.08}},
{k:'sheshed6d',who:'Luna',s:'...',sound:'stare',d:1.9,cam:[682,270,2.3],lu:{},mo:'out'},
{k:'sheshed6e',who:'Polkadot',s:'Mosquitoes! All you can eat.',cam:[450,290,1.25],lu:{},mo:'out',dot:{happy:1,aF:[-.9,40]}},
{k:'sheshed6f',who:'Luna',s:'Won’t anybody miss them?',cam:[676,290,1.5],lu:{tilt:1},mo:'out'},
{k:'sheshed6g',who:'Polkadot',s:'Nobody likes mosquitoes.',cam:[400,310,1.5],lu:{},mo:'out',dot:{aF:[-.1,42]}},
{k:'sheshed8',who:'Luna',s:'Hmm. Is there a satchel?',cam:[660,290,1.5],lu:{tilt:1},mo:'out'},
{k:'sheshed9',who:'Polkadot',s:'There is a satchel.',cam:[400,310,1.5],lu:{},mo:'out',held:1,dot:{happy:1,aF:[.1,46]}},
{k:'sheshed7',who:'Polkadot',s:'You deliver the letter. You don’t eat the mouse who wrote it.',cam:[570,310,1.05],lu:{},mo:'out',held:1,dot:{aF:[.1,46],lean:.12}},
{k:'sheshed10',who:'Luna',s:'Then I promise.',cam:[676,300,1.5],lu:{bag:1},mo:'out'},
{k:'sheshed11',who:'Polkadot',s:'Hegel said the owl of wisdom only flies at dusk.',cam:[430,290,1.15],lu:{bag:1},mo:'out',dot:{aF:[-1.1,38]}},
{k:'sheshed12',who:'Luna',s:'Good. I don’t do mornings.',cam:[680,290,1.6],lu:{bag:1},mo:'out',hold:.7},
{k:'sheshed13',who:'A mouse',s:'Squeak?',sound:'squeak',d:1.9,cam:[770,370,1.7],lu:{bag:1},mo:'out',sent:1},
{k:'sheshed14',who:'Polkadot',s:'Don’t worry. She promised.',cam:[560,270,1],lu:{bag:1},mo:'out',sent:1,fly:1,dot:{happy:1,aF:[-1,40]},hold:1},
{k:'sheshed15',who:'A mouse',s:'...Squeak.',sound:'gulp',d:2.6,cam:[800,410,2],lu:{},gone:1,mo:'gulp',sent:1,dot:{happy:1},hold:1.6}]};
})();
