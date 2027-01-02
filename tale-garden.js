// The scene after Poppy's House: what the letters were for. story.js says what every part of a line is for.
// Feared or loved: that question is chapter 17 of Machiavelli's The Prince. Dot's answer is his own
"use strict";
(()=>{
// pop: where Poppy is (leaves, away, back, hold, carry, gone). bug: where the small spider is (lost, near, up on his head). letter: Dot holds one. run: Dot goes home
const SEAT=[668,440],BUG={lost:[846,476,-1],near:[446,466,-1]};
const LOST=[['ant',770,470,1.15,1],['centi',968,456,1.1,-1],['ant',548,470,1.1,-1]];
const pearls=(c,y,w,n,r)=>{for(let i=0;i<n;i++){const u=i/(n-1)*2-1;el(c,u*w,y-u*u*8,r,r*.94,'#fff',INK,2.4)}};
// Prince in a bonnet and a dress, sitting up very straight
function dressed(c,t){CAST.prince.draw(c,t);const hy=-160+wave(t,2.2,1.4);curve(c,`M-24 ${hy+30}L-60-22Q0-4 60-22L24 ${hy+30}Q0 ${hy+40}-24 ${hy+30}Z`,'#ffb3c7');for(const[x,y]of[[-30,-52],[-8,-40],[22,-54],[36,-36],[-14,-80],[14,-86]])el(c,x,y,4.4,4.4,'#fff',null);pearls(c,-12,58,9,8.5);for(const k of[-1,1]){curve(c,`M${k*38} ${hy-10}Q${k*42} ${hy+26} ${k*7} ${hy+37}`,null,INK,8);curve(c,`M${k*38} ${hy-10}Q${k*42} ${hy+26} ${k*7} ${hy+37}`,null,'#e0435e',4)}at0(c,0,hy-26,0,1.62,c=>bonnet(c,true));at0(c,0,hy+40,0,1.15,HATS.bow)}
function fluffyScene(c,b,i,k,t,talk){const was=TALE.lines[Math.max(0,i-1)],{place,things}=SCENES.garden,say=n=>b.who===n?talk:0;c.save();c.translate(-SIDE,0);place(c,8652-SIDE,3,t);c.restore();c.save();c.translate(0,-UP);
  // What is left of the throne
  for(const[x,y,r,l,q]of[[806,410,.2,'B','#7fb2e5'],[874,420,-.35,'O','#ffc933'],[934,402,.1,'O','#b5e0a4'],[846,392,.7,'P','#ff9fb8']])at0(c,x,y,r,1,c=>things.letterBlock(c,-20,-20,40,l,q));at0(c,760,430,-.5,1.5,HATS.crown);
  // Nobody tells them where to stand any more
  for(const[n,[s,x,y,z,d]]of LOST.entries()){el(c,x,y+2,26*z,5,'#2b1d3344',null);const turn=Math.sin(t*.7+n*2)>0?d:-d;pageAt(c,x,y,z,c=>{c.scale(still.matches?d:turn,1);BUGS[s](c,t+n,false);if(!n||n===2)things.paper(c,n?-52:-46,-4,.8)});if((t*.6+n*.4)%1<.62)c.font='800 26px Grandstander,sans-serif',c.textAlign='center',c.fillStyle='#ffe07a',c.strokeStyle=INK,c.lineWidth=6,c.strokeText('?',x+turn*(s==='centi'?66:18),y-46*z),c.fillText('?',x+turn*(s==='centi'?66:18),y-46*z)}
  // Prince, on a cushion, until she picks him up
  const comes=b.pop==='hold'&&was.pop==='back'?part(k,0,.5):1,held=comes===1&&['hold','carry','gone'].includes(b.pop);el(c,SEAT[0],SEAT[1]+4,96,17,'#2b1d3344',null);el(c,SEAT[0],SEAT[1]-4,92,18,'#8d6bd1',INK,4);for(const s of[-1,1])el(c,SEAT[0]+s*90,SEAT[1]-4,7,7,'#ffc933',INK,3);
  if(!held)pageAt(c,SEAT[0],SEAT[1]-8-say('Prince')*4,.98,c=>{if(b.who==='Prince')c.rotate(wave(t,3,.012));dressed(c,t)});
  // Poppy: off for the shoes, back again, and away with him
  const runs=(x,dir,st)=>{el(c,x,447,58,9,'#2b1d3344',null);pageAt(c,x,444,1.42,c=>{c.scale(dir,1);poppyRun(c,st,t)})};
  if(b.pop==='leaves'){const g=part(k,b.d-.35,b.d+.4+GAP);runs(846+g*g*560,g>0?1:-1,g>0?'walk':'idle')}
  if(b.pop==='back'){const g=smooth(part(k,0,.75));runs(blend(1330,846,g),-1,g<1?'walk':'idle')}
  if(comes<1)runs(blend(846,SEAT[0]+34,smooth(comes)),-1,'walk');
  if(held){const g=b.pop==='gone'?1:b.pop==='hold'?0:part(k,.25,b.d+GAP),x=SEAT[0]+34+(b.pop==='gone'?700:g*g*520),hop=Math.abs(wave(t,6,7))*(g>0?1:0);el(c,x,447,64,9,'#2b1d3344',null);pageAt(c,x,444-hop,1.42,c=>{c.rotate(wave(t,6,.025));poppyRun(c,'end',t,c=>{c.scale(.96,.96);dressed(c,t)})})}
  // Dot, and somebody small who would rather be with him
  const go=b.run?part(k,b.d*.72,b.d+2.1):0,D=[300-go*go*760-go*60,440],spider=(x,y,d,moving,z=1.12)=>pageAt(c,x,y,z,c=>{c.scale(d,1);BUGS.spider(c,t,moving)});
  if(go>0){el(c,D[0],D[1]+3,60,10,'#2b1d3344',null);pageAt(c,...D,1.75,c=>{c.scale(-1,1);drawFighter(c,poseOf({st:'walk',run:1,f:t*60},t))})}
  else{const p=standing(c,b,t,talk,D);if(b.letter){things.envelope(c,p[0]+18,p[1]-22,-.12+wave(t,2.6,.06),1.35);pawOver(c,p)}}
  if(b.bug==='up'){const g=was.bug==='up'?1:smooth(part(k,0,.6)),r=go>0?-1:1,X=D[0]+(go>0?-64:14),Y=D[1]-(go>0?218:240)+(go>0?wave(t,16,5):wave(t,2.4,2));g<1?spider(blend(BUG.near[0],X,g),blend(BUG.near[1],Y,g)-Math.sin(g*3.14)*60,-1,true):spider(X,Y+18,r,go>0,1)}
  else{const g=b.bug==='near'&&was.bug!=='near'?smooth(part(k,.1,Math.max(1.1,b.d))):1,[x0,y0]=BUG[was.bug]||BUG.lost,[x1,y1,d]=BUG[b.bug],x=blend(x0,x1,g),y=blend(y0,y1,g);el(c,x,y+2,30,6,'#2b1d3344',null);spider(x,y-(b.bug==='near'&&g===1?Math.abs(wave(t,5,5)):0),d,g<1)}
  c.restore();const g=c.createRadialGradient(520,290,260,520,290,820);g.addColorStop(0,'#1d142000');g.addColorStop(1,'#1d142088');c.fillStyle=g;flood(c)}

STORY.prince={n:'Mister Fluffy',next:'index.html?home',pic:'prince',draw:fluffyScene,
noises:{eep:(g,t)=>{tone(ac,g,t+.15,900,.12,{type:'sine',v:.06,to:1350});tone(ac,g,t+.4,1150,.2,{type:'sine',v:.05,to:1700})}},
lines:[
{k:'gardenp1',who:'Poppy',s:'Mister Fluffy, stay right there! I’ll get the matching shoes.',cam:[720,310,1.12],pop:'leaves',bug:'lost'},
{k:'gardend1',who:'Polkadot',s:'Purple ink, and a paw print. You wrote me those letters!',cam:[390,310,1.45],pop:'away',bug:'lost',letter:1,dot:{lean:.1,aF:[-.35,42]}},
{k:'gardenf1',who:'Prince',s:'Of course I did. Who else around here has such beautiful handwriting?',cam:[655,318,1.5],pop:'away',bug:'lost'},
{k:'gardend2',who:'Polkadot',s:'The park, the pond, and now here. Why did you send me out every night?',cam:[430,310,1.25],pop:'away',bug:'lost',letter:1,dot:{lean:.12,aF:[-.1,42]}},
{k:'gardenf2',who:'Prince',s:'To keep you busy, while the bugs raided your town. It almost worked.',cam:[660,300,1.8],pop:'away',bug:'lost'},
{k:'gardenf3',who:'Prince',s:'I don’t understand how you did it, but you made a strong city out of rodents.',cam:[655,318,1.5],pop:'away',bug:'lost'},
{k:'gardenf6',who:'Prince',s:'Let’s join forces, Dot. We could conquer the whole neighborhood! Imagine our army of bugs and rodents. No one could stand against us!',cam:[640,320,1.2],pop:'away',bug:'lost'},
{k:'gardenf7',who:'Prince',s:'Look, I will even cede to you half of my subjects.',cam:[660,305,1.7],pop:'away',bug:'lost'},
{k:'gardend3',who:'Polkadot',s:'Which half?',cam:[330,300,1.75],pop:'away',bug:'lost',dot:{aF:[-.7,30]}},
{k:'gardenf4',who:'Prince',s:'The half with the spiders.',cam:[720,330,1.4],pop:'away',bug:'lost'},
{k:'gardend4',who:'Polkadot',s:'No, thank you. Fear only works while you’re watching. Love still works while you’re asleep.',cam:[470,310,1.2],pop:'away',bug:'lost',dot:{aF:[-1,36]}},
{k:'gardend5',who:'Polkadot',s:'And I’m asleep a lot.',cam:[330,305,1.7],pop:'away',bug:'lost',dot:{happy:1,aF:[-.5,34]}},
{k:'gardens1',who:'A small spider',s:'...Eep?',sound:'eep',d:1.7,cam:[480,360,1.5],pop:'away',bug:'near',dot:{aF:[.7,28]}},
{k:'gardend6',who:'Polkadot',s:'Oh. I guess you spiders aren’t so bad. You can come back to the city with me, if you like.',cam:[400,335,1.55],pop:'away',bug:'near',dot:{lean:.16,happy:1,aF:[.45,42]}},
{k:'gardenp2',who:'Poppy',s:'I found the shoes! And now it’s bath time!',cam:[690,310,1.15],pop:'back',bug:'near'},
{k:'gardenf5',who:'Prince',s:'I never should have listened to that other cat... You aren’t weak and gullible, like she said.',cam:[700,310,1.35],pop:'hold',bug:'near'},
{k:'gardend8',who:'Polkadot',s:'What other cat?',cam:[560,310,1.05],pop:'carry',bug:'near',hold:1.2,dot:{lean:.16,aF:[-.2,40]}},
{k:'gardend9',who:'Polkadot',s:'He kept me out every night. I better get back to the city to see what is going on there.',cam:[330,290,1.4],pop:'gone',bug:'up',run:1,dot:{aF:[-1.3,30]},hold:2.3}]};
})();
