// The scene after Grandpa's basement. story.js says what every part of a line is for.
// Marcus Aurelius, Meditations 4.3: "nowhere can anybody find a quieter or more untroubled retreat than in their own soul."
// at = where Arlow is: in the tub, hiding in it, or on his way to the stairs
"use strict";
(()=>{
const TUB=[640,446],DOT=[262,458],OUT=[806,478],THUMPS=[.35,.95,1.55],sway=k=>{let q=0;for(const a of THUMPS)if(k>a&&k<a+.4)q=(1-(k-a)/.4)*4;return q};
// The towel he found, and the duck, for the way to the pond
function packed(c,t,moving){capybara(c,moving?'wind':'idle',t);const y=wave(t,1.8,1.2)-(moving?52:0);pageAt(c,0,y,1,c=>{curve(c,'M-62-136Q-22-150 20-144L34-92Q36-80 24-82L-54-78Q-70-78-68-92Z','#fff8ea',INK,4);for(const q of[-52,-36])curve(c,`M${q}-137L${q-5}-79`,null,'#e0435e',5);SCENES.basement.art.duck(c,-18,-142,.95,t)})}
function draw(c,b,i,k,t,talk){const A=SCENES.basement.art,was=TALE.lines[Math.max(0,i-1)],cam=(3840-SIDE)/.92,thump=b.sound&&!still.matches?sway(k):0;
  c.save();c.translate(-SIDE,thump*Math.sin(k*70)*.5);SCENES.basement.wall(c,cam);c.save();c.rotate(thump*.002);A.life(c,cam,t+thump*.3);c.restore();c.restore();
  A.stairs(c,934);pageAt(c,408,FLOOR+2,1,c=>A.furnace(c,t,1));
  const out=b.at==='stairs',leaving=out&&was.at!=='stairs',go=out?leaving?smooth(part(k,.25,1.05)):1:0,wet=out?leaving?smooth(part(k,.95,1.6)):1:0;
  c.save();c.translate(0,-UP);
  // The puddle, and the way it goes
  if(wet){c.globalAlpha=wet;curve(c,'M322 474Q340 438 520 442T860 438Q985 444 956 478T780 512T520 504T322 474Z','#a9d3e0','#dcf1f6',4);el(c,400,472,40,5,'#e6f6fa',null);el(c,820,494,30,4,'#e6f6fa',null);c.globalAlpha=1}
  el(c,TUB[0],TUB[1]+4,170,14,'#2b1d3344',null);const low=v=>v==='hide'?1:0,sunk=blend(low(was.at),low(b.at),smooth(part(k,b.at==='hide'&&b.sound?.45:.1,b.at==='hide'?.9:.7)));
  pageAt(c,...TUB,1.16,c=>{c.scale(-1,1);A.tub(c,t,{fill:go?.7:1,warm:.6,arlow:go?'':'idle',low:sunk*.74,duck:go<.05})});
  if(b.who==='Arlow'&&!out&&talk>.2)for(let n=0;n<2;n++)el(c,TUB[0]-60-n*30,TUB[1]-116-wave(t+n,6,4),4+n*2,4+n*2,'#eafcffbb','#fff',2);
  standing(c,b,t,talk,DOT);
  if(go>0){const x=blend(TUB[0]+16,OUT[0],go),y=blend(TUB[1]-30,OUT[1],go)-Math.sin(go*Math.PI)*46;el(c,x,OUT[1]+4,130,14,'#2b1d3340',null);pageAt(c,x,y-(b.who==='Arlow'?talk*3:0),1.24,c=>{c.scale(-1,1);packed(c,t,go<1)});
    // Still dripping
    for(let n=0;n<5;n++){const q=still.matches?.5:(t*.9+n*.23)%1;c.globalAlpha=(1-q)*go;el(c,x-96+n*42,y-34+q*32,3,5,'#bfe6f2','#7cc4dd',1.6);c.globalAlpha=1}
    if(leaving&&k>1&&k<1.7)for(let n=0;n<12;n++){const q=(k-1)/.7;c.globalAlpha=1-q;el(c,x+(n-5.5)*(12+q*24),OUT[1]-Math.sin(q*Math.PI)*(40+n%4*18),6,7,'#bfe6f2','#7cc4dd',2);c.globalAlpha=1}}
  c.restore();
  // Dust falls when somebody walks about upstairs
  if(b.sound)for(const[n,a]of THUMPS.entries()){const q=part(k,a,a+1);if(q>0&&q<1)for(let j=0;j<6;j++){c.globalAlpha=(1-q)*.8;el(c,430+n*170+j*13-30,50+q*(70+j%3*36),3+j%2*2,3,'#e8dcc4',null);c.globalAlpha=1}}
  const g=c.createRadialGradient(560,290,280,560,290,760);g.addColorStop(0,'#1c224000');g.addColorStop(1,'#1c2240aa');c.fillStyle=g;flood(c)}
STORY.arlow={n:'A quiet place',next:'index.html?home',pic:'the-capybara',draw,
noises:{upstairs:(g,t)=>{for(const a of THUMPS){noise(ac,g,t+a,.18,{v:.3,f:120,q:.9});tone(ac,g,t+a,78,.2,{type:'sine',v:.2,to:40})}tone(ac,g,t+2.05,210,.5,{type:'sawtooth',v:.025,to:330,cut:900})}},
lines:[
{k:'basements1',who:'Arlow',s:'This is the best puddle I have ever had.',cam:[600,290,1.45],at:'tub'},
{k:'basements2',who:'Polkadot',s:'How long have you been down here?',cam:[370,310,1.45],at:'tub',dot:{aF:[-.4,34]}},
{k:'basements3',who:'Arlow',s:'A few weeks. Erin brought me here. Erin said to stay small and quiet.',cam:[560,285,1.35],at:'tub'},
{k:'basements4',who:'Arlow',s:'I’m quiet.',cam:[640,280,1.05],at:'tub',hold:1.1},
{k:'basements5',who:'Polkadot',s:'All by yourself? Weren’t you lonely?',cam:[350,310,1.6],at:'tub',dot:{lean:.14,aF:[.2,36]}},
{k:'basements6',who:'Arlow',s:'No. When it gets loud, I go and sit inside my head. It’s nice in there.',cam:[590,285,1.6],at:'tub'},
{k:'basements7',who:'Polkadot',s:'Marcus Aurelius said there is no quieter place to go than inside yourself.',cam:[470,300,1.2],at:'tub',dot:{happy:1,aF:[-1.1,38]}},
{k:'basementsteps',who:'Upstairs',s:'Thump. Thump. Thump. Creak.',sound:'upstairs',d:2.7,cam:[560,270,1],at:'hide',dot:{lean:-.14,aF:[-.3,38],aB:[-2.3,38]}},
{k:'basements8',who:'Arlow',s:'I’m being small.',cam:[590,320,1.75],at:'hide',hold:.9},
{k:'basements9',who:'Polkadot',s:'Our city has a pond. Nobody there has to be small.',cam:[400,310,1.35],at:'hide',dot:{happy:1,aF:[-.3,42]}},
{k:'basements10',who:'Arlow',s:'Can I bring the duck?',cam:[600,290,1.55],at:'tub'},
{k:'basements11',who:'Polkadot',s:'Of course. But who is going to tell Grandpa about this puddle?',cam:[560,280,1],at:'stairs',dot:{aF:[.35,42]}},
{k:'basements12',who:'Arlow',s:'Say it was the cat.',cam:[700,310,1.45],at:'stairs',hold:.7},
{k:'basements13',who:'Polkadot',s:'I AM the cat.',cam:[310,290,1.9],at:'stairs',dot:{aF:[.5,26]},hold:2.4}]};
})();
