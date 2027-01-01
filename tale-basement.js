// The scene after Grandpa's basement. story.js says what every part of a line is for.
// Marcus Aurelius, Meditations 4.3: "nowhere can anybody find a quieter or more untroubled retreat than in their own soul."
// at = where Arlow is: in the tub, hiding in it, or on his way to the stairs
"use strict";
(()=>{
const TUB=[640,446],DOT=[262,458],OUT=[806,478],
// Grandpa's television, right above: when its bombs go off, the whole basement shakes. The joke is our own, about a duck without a hat and a potato salad on a plane, with a bow to a famous sketch about a joke that wins a war
BOOMS={war:[.35,3.4,4.1],get joke(){return[(TOLD.basementtv?.d||5)+.25]}},sway=(b,k)=>{let q=0;for(const a of BOOMS[b.sound||b.under]||[])if(k>a&&k<a+.6)q=(1-(k-a)/.6)*6;return q},
plane=(g,t,d,v)=>{for(const f of[92,97.5])tone(ac,g,t,f*1.16,d,{type:'sawtooth',v:.09*v,to:f*.74,cut:1500});tone(ac,g,t+d*.2,260,d*.7,{type:'triangle',v:.02*v,to:150})},
guns=(g,t,n,v=1)=>{for(let i=0;i<n;i++)noise(ac,g,t+i*.085,.05,{v:.34*v,f:1100,q:.9})},
falling=(g,t)=>tone(ac,g,t,1500,1.1,{type:'sine',v:.08,to:330}),
boom=(g,t)=>{noise(ac,g,t,1,{v:.34,f:210,to:60,q:.6});noise(ac,g,t,.14,{v:.16,f:900,q:.7});tone(ac,g,t,82,.7,{type:'sine',v:.24,to:30})};
// The towel he found, and the duck, for the way to the pond
function packed(c,t,moving){capybara(c,moving?'wind':'idle',t);const y=wave(t,1.8,1.2)-(moving?52:0);pageAt(c,0,y,1,c=>{curve(c,'M-62-136Q-22-150 20-144L34-92Q36-80 24-82L-54-78Q-70-78-68-92Z','#fff8ea',INK,4);for(const q of[-52,-36])curve(c,`M${q}-137L${q-5}-79`,null,'#e0435e',5);SCENES.basement.art.duck(c,-18,-142,.95,t)})}
function draw(c,b,i,k,t,talk){const A=SCENES.basement.art,was=TALE.lines[Math.max(0,i-1)],cam=(3840-SIDE)/.92,thump=still.matches?0:sway(b,k);
  c.save();c.translate(-SIDE,thump*Math.sin(k*70)*.5);SCENES.basement.wall(c,cam);c.save();c.rotate(thump*.002);A.life(c,cam,t+thump*.3);c.restore();c.restore();
  A.stairs(c,934);pageAt(c,408,FLOOR+2,1,c=>A.furnace(c,t,1));
  const out=b.at==='stairs',leaving=out&&was.at!=='stairs',go=out?leaving?smooth(part(k,.25,1.05)):1:0,wet=out?leaving?smooth(part(k,.95,1.6)):1:0;
  c.save();c.translate(0,-UP);
  // The puddle, and the way it goes
  if(wet){c.globalAlpha=wet;curve(c,'M322 474Q340 438 520 442T860 438Q985 444 956 478T780 512T520 504T322 474Z','#a9d3e0','#dcf1f6',4);el(c,400,472,40,5,'#e6f6fa',null);el(c,820,494,30,4,'#e6f6fa',null);c.globalAlpha=1}
  el(c,TUB[0],TUB[1]+4,170,14,'#2b1d3344',null);const low=v=>v==='hide'?1:0,sunk=blend(low(was.at),low(b.at),smooth(part(k,0,b.at==='hide'?.3:.6)));
  pageAt(c,...TUB,1.16,c=>{c.scale(-1,1);A.tub(c,t,{fill:go?.7:1,warm:.6,arlow:go?'':'idle',low:sunk*.74,duck:go<.05})});
  if(b.who==='Arlow'&&!out&&talk>.2)for(let n=0;n<2;n++)el(c,TUB[0]-60-n*30,TUB[1]-116-wave(t+n,6,4),4+n*2,4+n*2,'#eafcffbb','#fff',2);
  standing(c,b,t,talk,DOT);
  if(go>0){const x=blend(TUB[0]+16,OUT[0],go),y=blend(TUB[1]-30,OUT[1],go)-Math.sin(go*Math.PI)*46;el(c,x,OUT[1]+4,130,14,'#2b1d3340',null);pageAt(c,x,y-(b.who==='Arlow'?talk*3:0),1.24,c=>{c.scale(-1,1);packed(c,t,go<1)});
    // Still dripping
    for(let n=0;n<5;n++){const q=still.matches?.5:(t*.9+n*.23)%1;c.globalAlpha=(1-q)*go;el(c,x-96+n*42,y-34+q*32,3,5,'#bfe6f2','#7cc4dd',1.6);c.globalAlpha=1}
    if(leaving&&k>1&&k<1.7)for(let n=0;n<12;n++){const q=(k-1)/.7;c.globalAlpha=1-q;el(c,x+(n-5.5)*(12+q*24),OUT[1]-Math.sin(q*Math.PI)*(40+n%4*18),6,7,'#bfe6f2','#7cc4dd',2);c.globalAlpha=1}}
  c.restore();
  // Dust falls when a bomb goes off on television, and its light flickers down the stairs
  for(const[n,a]of(BOOMS[b.sound||b.under]||[]).entries()){const q=part(k,a,a+1.1);if(q>0&&q<1)for(let j=0;j<12;j++){c.globalAlpha=(1-q)*.8;el(c,330+(n*97+j*53)%560,50+q*(80+j%3*40),3+j%2*2,3,'#e8dcc4',null);c.globalAlpha=1}}
  if(b.sound||b.under){const hot=sway(b,k)/6,x=c.createRadialGradient(950,60,10,950,60,330);c.globalAlpha=still.matches?.3:.26+.1*Math.sin(t*13)*Math.sin(t*7.3)+hot*.35;x.addColorStop(0,hot>.05?'#ffcf70':'#9fd0ff');x.addColorStop(1,'#9fd0ff00');c.fillStyle=x;flood(c);c.globalAlpha=1}
  const g=c.createRadialGradient(560,290,280,560,290,760);g.addColorStop(0,'#1c224000');g.addColorStop(1,'#1c2240aa');c.fillStyle=g;flood(c)}
STORY.arlow={n:'A quiet place',next:'index.html?home',pic:'the-capybara',draw,
noises:{war:(g,t)=>{plane(g,t,3.4,1);guns(g,t+1.15,9);guns(g,t+2.1,6);falling(g,t+2.3);for(const a of BOOMS.war)boom(g,t+a)},far:(g,t)=>{plane(g,t,3.6,.45);guns(g,t+.7,7,.4);guns(g,t+2.3,9,.4)},joke:(g,t)=>{plane(g,t,5,.25);boom(g,t+BOOMS.joke[0])}},
lines:[
{k:'basements1',who:'Arlow',s:'This is the best puddle I have ever had.',cam:[600,290,1.45],at:'tub'},
{k:'basements2',who:'Polkadot',s:'How long have you been down here?',cam:[370,310,1.45],at:'tub',dot:{aF:[-.4,34]}},
{k:'basements3',who:'Arlow',s:'A few weeks. Erin brought me here, and told me to stay hidden.',cam:[560,285,1.35],at:'tub'},
{k:'basements4',who:'Arlow',s:'I think she may have forgotten about me.',cam:[640,280,1.05],at:'tub',hold:.9},
{k:'basements5',who:'Polkadot',s:'All by yourself? Weren’t you lonely?',cam:[350,310,1.6],at:'tub',dot:{lean:.14,aF:[.2,36]}},
{k:'basements6',who:'Arlow',s:'No. When it gets loud, I go and sit inside my head. It’s nice in there.',cam:[590,285,1.6],at:'tub'},
{k:'basements7',who:'Polkadot',s:'Marcus Aurelius said there is no quieter place to go than inside yourself.',cam:[470,300,1.2],at:'tub',dot:{happy:1,aF:[-1.1,38]}},
{k:'basementwar',who:'Upstairs',s:'Neeeeeow! Ratatatata! BOOM!',sound:'war',d:4.9,cam:[560,270,1],at:'hide',dot:{lean:-.14,aF:[-.3,38],aB:[-2.3,38]}},
{k:'basements8',who:'Arlow',s:'Oh. Grandpa’s watching World War Two documentaries again.',under:'far',cam:[590,300,1.5],at:'tub'},
{k:'basementtv',who:'The TV',s:'Achtung! Warum hat die Ente keinen Hut? Weil der Kartoffelsalat schon im Flugzeug sitzt!',under:'joke',cam:[560,270,1],at:'tub',hold:1.5,dot:{lean:-.1,aF:[-.3,38]}},
{k:'basementduck',who:'Arlow',s:'The duck likes that one.',cam:[600,300,1.6],at:'tub',hold:.7},
{k:'basements9',who:'Polkadot',s:'Our city has a pond. Nobody there has to be small.',cam:[400,310,1.35],at:'tub',dot:{happy:1,aF:[-.3,42]}},
{k:'basements10',who:'Arlow',s:'Can I bring the duck?',cam:[600,290,1.55],at:'tub'},
{k:'basements11',who:'Polkadot',s:'Of course. But who is going to tell Grandpa about this puddle?',cam:[560,280,1],at:'stairs',dot:{aF:[.35,42]}},
{k:'basements12',who:'Arlow',s:'Say it was the cat.',cam:[700,310,1.45],at:'stairs',hold:.7},
{k:'basements13',who:'Polkadot',s:'But I AM the cat.',cam:[310,290,1.9],at:'stairs',dot:{aF:[.5,26]},hold:2.4}]};
})();
