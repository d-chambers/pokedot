// The big questions Mayor Playdough asks at the start of a day, as little cartoons. What he says is in town-says.js, and what an answer does to the town is in town-rules.js.
// Whoever answers is not told what an answer does before they choose. No answer is called wrong.
// draw(c,t,pick,p): t = seconds since it began, pick = '' while nobody has answered, then 'a' or 'b', p = seconds since the answer, me = who is behind the curtain. The stage is 320 wide and 150 high, and the floor is at 128
"use strict";
const IDEAS=(()=>{
const{put,mate,thing}=LOOK,W=320,H=150,F=128;
const ramp=(t,a,b)=>{const k=Math.max(0,Math.min(1,(t-a)/(b-a)));return k*k*(3-2*k)},mix=(a,b,k)=>a+(b-a)*k,hop=(t,h=10,v=9)=>Math.abs(Math.sin(t*v))*h;
// Somebody: kind, place, size, and dir -1 to look left
const pal=(c,x,y,o={})=>put(c,x,y,o.s||.62,c=>{if(o.a!==undefined)c.globalAlpha=o.a;mate(c,{k:o.k||'mouse'},{t:(o.t||0)+x,...o})},o.dir||1);
const word=(c,s,x,y,size=20,col='#fff8ea',line=INK)=>{c.font=`800 ${size}px Grandstander,Figtree,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';if(line){c.strokeStyle=line;c.lineWidth=size*.28;c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)};
const ask=(c,x,y,t,s=24)=>word(c,'?',x,y+wave(t,4,3),s,'#ffc933');
const day=(c,sky='#bfe3ea',floor='#e5b566')=>{c.fillStyle=sky;c.fillRect(0,0,W,H);c.fillStyle=floor;c.fillRect(0,F-14,W,H);c.fillStyle='#2b1d3322';c.fillRect(0,F-14,W,3)};
const love=(c,x,y,p,n=3)=>{for(let i=0;i<n;i++){const k=(p*.7+i/n)%1;c.globalAlpha=1-k;heart(c,x+(i-(n-1)/2)*15,y-k*30,.8);c.globalAlpha=1}};
const puff=(c,x,y,k)=>{if(k<=0||k>=1)return;c.globalAlpha=1-k;for(let i=0;i<6;i++){const a=i*TAU/6;el(c,x+Math.cos(a)*k*28,y+Math.sin(a)*k*18,8*(1-k*.4),7*(1-k*.4),'#fff8ea',INK,2)}c.globalAlpha=1};
const cheese=(c,x,y,s=1)=>put(c,x,y,s,c=>{poly(c,[[-18,0],[18,0],[18,-12],[-18,-6]],'#ffd75e',INK,3);poly(c,[[-18,-6],[18,-12],[6,-22]],'#ffe99a',INK,3);el(c,6,-5,3,2.4,'#e9a93a',null);el(c,-6,-3,2.4,2,'#e9a93a',null)});
const table=(c,x,y,w)=>{for(const k of[-1,1])curve(c,`M${x+k*(w/2-6)} ${y}v12`,null,INK,6);rr(c,x-w/2,y-6,w,8,3,'#a9683f',INK,3)};
const lever=(c,x,y,a)=>{curve(c,`M${x} ${y}L${x+Math.sin(a)*26} ${y-Math.cos(a)*26}`,null,INK,7);el(c,x+Math.sin(a)*26,y-Math.cos(a)*26,6,6,'#e0435e',INK,3);rr(c,x-9,y-3,18,8,3,'#8a93a3',INK,3)};
// Somebody who died, on the way up. Nothing worse is ever shown
const ghost=(c,x,y,p,s=.5,k='mouse',h=58)=>{if(p<=0)return;const up=Math.min(1,p/3.2),Y=y-up*h;c.save();c.globalAlpha=.62*(1-Math.max(0,up-.75)*1.6);put(c,x+wave(p,2.2,4),Y,s,c=>{c.filter='grayscale(1) brightness(1.9)';mate(c,{k},{t:p,sleep:true});c.filter='none'});el(c,x+10*s+wave(p,2.2,4),Y-52*s,13*s,4.5*s,null,'#ffc933',3);c.restore()};
const flower=(c,x,y,k)=>{if(k<=0)return;put(c,x,y,Math.min(1,k),c=>{curve(c,'M0 0V-11',null,'#3f7a35',3);for(let i=0;i<5;i++)el(c,Math.cos(i*TAU/5)*4,-14+Math.sin(i*TAU/5)*4,3,3,'#fff8ea',INK,1.4);el(c,0,-14,2.4,2.4,'#ffc933',null)})};
const D={};
// Two cheeses, both the same, and a mouse who cannot choose
D.mouse=(c,t,pick,p)=>{const dead=pick==='b'?ramp(p,3,3.6):0,dark=pick==='b'&&p<3.4?Math.max(0,Math.sin(p*3.7)):0;day(c,dark>.5?'#3a3f78':'#bfe3ea');if(pick==='b'&&p<3.4){const k=(p*1.18)%1;el(c,20+k*280,58-Math.sin(k*Math.PI)*36,12,12,dark>.5?'#fff1b8':'#ffc933',INK,3)}
  const a=pick==='a'?ramp(p,.3,1.4):0;cheese(c,48,F,1.1);cheese(c,272,F,1.1);const left=pick==='a'||Math.floor(t/.8)%2;if(dead<1)pal(c,mix(160,88,a),F-(a===1?hop(p,9):0),{t,s:.85*(1-dead*.1),dir:left?-1:1,walk:a>0&&a<1,sleep:dead>.3});else{pal(c,160,F,{t:0,s:.76,sleep:true});ghost(c,160,F-8,p-3.6,.7)}
  if(!pick)ask(c,160,46,t,30);else if(a===1)love(c,88,60,p);else if(pick==='b'&&dead===0)word(c,'...',160,46,26)};
// A runaway cart, five mice asleep on the road, and a lever that sends it to the one
const barrow=(c,x,y,t,tip=0)=>put(c,x,y,.8,c=>{c.rotate(tip);poly(c,[[-24,-30],[24,-30],[14,-10],[-16,-10]],'#e0435e',INK,3.4);curve(c,'M-22-28L-40-34',null,INK,6);el(c,12,-6,10,10,'#4a4450',INK,3.4);const a=t*9;curve(c,`M${12+Math.cos(a)*7} ${-6+Math.sin(a)*7}L${12-Math.cos(a)*7} ${-6-Math.sin(a)*7}`,null,'#cfd8e2',2.6);for(const u of[-10,2,13])el(c,u,-34,9,7,'#8fa3b8',INK,2.6)});
D.cart=(c,t,pick,p)=>{day(c,'#cfe9c0','#8fc35a');curve(c,'M-10 66H116C150 66 150 46 184 46H330',null,'#b98a52',20);curve(c,'M116 66C150 66 150 118 184 118H330',null,'#b98a52',20);
  const turn=pick==='a',hit=pick&&p>1.3,u=t%3.4,k=pick?ramp(p,0,2):0;let x=pick?mix(98,360,k):ramp(u,0,2.7)*112-14;const q=ramp(x,116,184),y=mix(66,pick&&turn?118:46,q);
  for(let i=0;i<5;i++){const X=212+i*22;if(!turn&&hit){flower(c,X,52,p-3-i*.15);ghost(c,X,50,p-1.3-i*.12,.4,KIND[i],20)}else pal(c,X,50,{t:t+i,s:.4,k:KIND[i],sleep:!(turn&&p>2.2),dir:-1})}
  if(turn&&hit){flower(c,248,122,p-3);ghost(c,248,122,p-1.3,.5,'rat',36)}else pal(c,248,122,{t,s:.48,k:'rat',sleep:!(pick&&p>2.2),dir:-1});
  if(!pick)for(const[X,Y]of[[256,20],[266,92]])word(c,'z z',X,Y+wave(t,2,2),13);lever(c,120,106,pick&&turn?.7:-.5);pal(c,82,114,{t,s:.52});if(x<345)barrow(c,x,y+4,t);if(!pick){ask(c,80,82,t,20);if(u>2.3)word(c,'!',x+4,24,24,'#e0435e','#fff8ea')}else if(p>2.6)word(c,'...',82,80,20)};
const KIND=['mouse','hamster','mouse','gerbil','mouse'];
// A ring that makes its owner invisible, next to somebody else's cheese
D.ring=(c,t,pick,p)=>{day(c,'#d9cdf0','#b99ad0');const on=pick==='b'?1-ramp(p,.2,.8):ramp(t%5,1,1.8)*(1-(pick?0:ramp(t%5,4.3,4.9))),seen=pick==='a'?.2:1-on*.82,go=pick?ramp(p,.9,2.4):0,X=pick==='a'?(p<1.5?mix(96,196,ramp(p,0,1.3)):mix(196,350,ramp(p,1.6,3.4))):pick==='b'?mix(96,-40,go):96;
  rr(c,236,58,66,30,5,'#fff8ea',INK,3);word(c,'NOT',269,67,12,INK,null);word(c,'YOURS',269,80,12,INK,null);curve(c,'M269 88V114',null,INK,5);table(c,222,F-14,52);
  cheese(c,pick==='a'&&p>1.5?X+18:222,pick==='a'&&p>1.5?F-16:F-20,.95);
  pal(c,X,F,{t,s:.85,a:seen,walk:!!pick,dir:pick==='b'&&go>0?-1:1});c.save();c.globalAlpha=pick==='b'?1-go:1;el(c,X+2,F-70+wave(t,3,3),11,11,null,INK,8);el(c,X+2,F-70+wave(t,3,3),11,11,null,'#ffc933',4);c.restore();if(!pick&&on>.5)for(let i=0;i<4;i++)star(c,X+Math.cos(t*2+i*1.57)*40,F-32+Math.sin(t*2+i*1.57)*30,4,'#fff8ea',null);if(pick==='a'&&p>1.5)word(c,'Hm?',269,42,15)};
// Every board of the house is changed, one after the other, and the old ones become a second house
const NEW='#f0c27a',OLD='#94593a',board=(c,x,y,i,col)=>{if(i<4)rr(c,x-34,y-15*(i+1),68,15,2,col,INK,3.2);else{poly(c,[[x-44,y-58],[x,y-94],[x+44,y-58]],col,INK,3.6);curve(c,`M${x-22} ${y-65}h44`,null,'#2b1d3355',3)}};
const door=(c,x,y)=>{rr(c,x-10,y-32,20,32,9,'#3a3145',INK,3);el(c,x+5,y-15,2,2,'#ffc933',null)};
D.house=(c,t,pick,p)=>{day(c,'#cfe9c0','#8fc35a');const u=pick?99:t%10;for(let i=0;i<5;i++){const k=ramp(u,.5+i*1.1,1.4+i*1.1);board(c,96,F-2,i,k>.02?NEW:OLD);if(k>.02&&k<1)board(c,mix(96,230,k),F-2-Math.sin(k*Math.PI)*34,i,OLD)}for(let i=0;i<5;i++)if(u>=1.4+i*1.1)board(c,230,F-2,i,OLD);
  door(c,96,F-2);if(u>6)door(c,230,F-2);pal(c,36,F,{t,s:.62,k:'hamster',hat:'cap'});if(pick){const x=pick==='a'?96:230,k=ramp(p,.1,1.2);pal(c,mix(163,x+(pick==='a'?50:-50),k),F,{t,s:.56,dir:pick==='a'?-1:1,walk:k<1});love(c,x,46,p)}else{pal(c,163,F,{t,s:.56,dir:Math.floor(t/1.1)%2?-1:1});if(u>6.2)ask(c,163,70,t,26)}};
// One bush, and everybody picks
D.bush=(c,t,pick,p)=>{day(c,'#cfe9c0','#8fc35a');const u=t%6,bad=pick==='b'?ramp(p,1.4,2.4):0,n=pick==='a'?10:pick==='b'?Math.round(12*(1-ramp(p,0,1.4))):Math.round(12*(1-ramp(u,1.5,4.8))),col=bad>.5?'#8f9a4a':'#5f9a35';
  put(c,160,F,1-bad*.18,c=>{for(const[x,y,r]of[[-34,-24,26],[34,-24,26],[0,-42,32],[0,-16,28]])el(c,x,y,r,r*.86,col,INK,3.5);for(const[x,y,r]of[[-34,-24,22],[34,-24,22],[0,-40,28]])el(c,x,y,r,r*.8,col,null);for(let i=0;i<n;i++){const a=i*2.4,r=9+i*3.5;el(c,Math.cos(a)*r,-34+Math.sin(a)*r*.52,5,5,'#e0435e',INK,2)}});
  [[46,1],[92,1],[228,-1],[274,-1]].forEach(([x,d],i)=>{const eat=pick!=='a'&&(pick?p<1.5:u>1.5&&u<4.8);pal(c,x,F-(eat?hop(t+i*.3,9):0),{t,s:.6,k:['mouse','hamster','rat','gerbil'][i],dir:d});const have=pick==='a'?1:pick==='b'?3:Math.min(3,Math.floor(ramp(u,1.5,4.8)*3.4));for(let j=0;j<have;j++)el(c,x+(j-1+(have===1?1:0))*9,F-46-(j===1?5:0),4.6,4.6,'#e0435e',INK,2)});
  if(!pick&&u>4.9)ask(c,160,30,t,30);if(pick==='a')love(c,160,50,p);if(bad===1)word(c,'Oh.',160,28,18)};
// A friend with a leaky roof on the left, a party on the right
D.promise=(c,t,pick,p)=>{day(c);const k=pick?ramp(p,.1,1.5):0,x=mix(160,pick==='a'?98:pick==='b'?206:160,k),there=k===1;
  rr(c,18,60,56,F-60,4,'#c98d4c',INK,3.4);poly(c,[[10,62],[46,30],[82,62]],'#e0435e',INK,3.4);if(!(pick==='a'&&p>2.2)){el(c,58,47,6,6,'#4a4450',INK,2.4);for(let i=0;i<2;i++){const q=(t*.8+i/2)%1;el(c,58,58+q*52,2.6,4.4,'#7fb7e0',INK,1.6)}}else rr(c,48,40,20,13,2,'#f0c27a',INK,2.6);pal(c,46,F,{t,s:.55,k:'hamster'});
  for(const[X,Y,col]of[[238,34,'#e0435e'],[266,24,'#ffc933'],[294,36,'#5aa9d6']]){curve(c,`M${X} ${Y+14}Q${X+4} 70 266 92`,null,INK,2);el(c,X+wave(t+X,2,2),Y,12,14,col,INK,3)}table(c,266,F-14,56);rr(c,248,F-38,36,18,4,'#fff8ea',INK,3);rr(c,248,F-40,36,7,3,'#f3a3b5',INK,2.6);curve(c,`M266 ${F-41}v-9`,null,'#ffc933',4);
  pal(c,304,F-hop(t,7,6),{t,s:.5,k:'rat',dir:-1});pal(c,228,F-hop(t+.3,7,6),{t,s:.44,k:'gerbil'});for(let i=0;i<9;i++)rr(c,214+(i*37%100),(i*23+t*26)%96,4,6,1,['#ffc933','#e0435e','#5aa9d6'][i%3],null);
  pal(c,x,F-(there?hop(p,8):0),{t,s:.72,dir:pick?(pick==='a'?-1:1):Math.floor(t/1.1)%2?-1:1,walk:pick&&!there});if(!pick)ask(c,160,52,t,28);if(there&&pick==='a')love(c,92,60,p)};
// Bowls for everybody, and nobody knows whose is whose
D.share=(c,t,pick,p)=>{day(c,'#f3ddbb');const me=pick==='a'?1:3,at=pick?me:Math.floor(t/.5)%5,open=pick?ramp(p,.4,1.2):1-ramp(t,4.6,5.4),X=i=>36+i*62,load=[2,4,2,1,3],size=[.5,.7,.54,.4,.6];
  for(let i=0;i<5;i++){const x=X(i);rr(c,x-25,20,50,F-26,8,'#4a3552',INK,3.4);if(open>0){pal(c,x-4,F-14,{t,s:size[i],k:['mouse','rat','hamster','mouse','gerbil'][i]});if(!pick)for(let j=0;j<load[i];j++)thing(c,'food',x+(j%2?9:-9),46-Math.floor(j/2)*12+wave(t+i,3,1.5),.5)}
    if(open<1){c.save();c.beginPath();c.rect(x-22,22,44,F-30);c.clip();for(const k of[-1,1]){rr(c,x+(k<0?-22-open*22:open*22),20,22,F-26,2,i%2?'#b3274a':'#c93a5c','#8d1d3a',2.4)}c.restore();if(open<.3)word(c,'?',x,62+(at===i?wave(t,9,4):0),26,'#fff8ea')}
    const n=pick==='b'?load[i]:2;if(pick)for(let j=0;j<n;j++)thing(c,'food',x+(j-(n-1)/2)*11,F+9,.46)}
  if(pick||open<.3){const x=X(at);c.globalAlpha=.3;poly(c,[[x-9,0],[x+9,0],[x+28,F],[x-28,F]],'#ffe99a',null);c.globalAlpha=1}if(pick&&open===1)word(c,'You!',X(me),34,19,'#ffc933')};
// A dream box, and a real window with rain
D.dream=(c,t,pick,p)=>{day(c,'#8fa6b8','#a98468');rr(c,232,18,70,58,5,'#b9d3df',INK,4);c.save();c.beginPath();c.rect(235,21,64,52);c.clip();for(let i=0;i<9;i++){const q=(t*1.3+i*.37)%1;curve(c,`M${238+i*7.4} ${18+q*58}l-3 9`,null,'#4f7fa8',2.4)}c.restore();curve(c,'M267 18V76M232 47H302',null,INK,3.4);
  const out=pick==='b'?ramp(p,.2,1.3):0,big=pick==='a'?1+ramp(p,0,1)*.16:1-out;if(big>.02)put(c,118,56,big,c=>{for(const[x,y,r]of[[-34,0,30],[34,0,30],[0,-12,36],[0,10,36]])el(c,x,y,r,r*.8,'#fff8ea',INK,3.4);for(const[x,y,r]of[[-34,0,27],[34,0,27],[0,-10,33],[0,10,33]])el(c,x,y,r,r*.8,'#fff8ea',null);cheese(c,-26,18,.8);cheese(c,22,22,1);put(c,0,wave(t,2.4,5),.5,c=>{curve(c,'M-10-14Q-32-40 -6-34M6-18Q20-46 26-26',`#cfeefc`,INK,2.6);mate(c,{k:'mouse'},{t,walk:true})});heart(c,-34,-14,.8);star(c,36,-14,8,'#ffc933')});
  rr(c,14,F-34,76,36,8,'#5a7fb0',INK,3.6);if(!out)pal(c,48,F-22,{t,s:.66,sleep:true});rr(c,14,F-18,76,22,6,'#7fa7d8',INK,3.6);for(let i=0;i<4;i++)el(c,28+i*16,F-7,3.6,3.6,['#ffc933','#e0435e','#a6e08c','#fff8ea'][(i+Math.floor(t*3))%4],INK,2);if(big>.3&&!out)for(const[x,y,r]of[[80,94,5],[92,84,7]])el(c,x,y,r,r,'#fff8ea',INK,2.6);
  if(out)pal(c,mix(70,222,out),F-Math.sin(out*Math.PI)*24-(out===1?hop(p,6):0),{t,s:.72,walk:out<1});if(!pick)ask(c,190,106,t,26)};
// A beetle in the soup
D.soup=(c,t,pick,p)=>{day(c,'#f3ddbb','#c98d4c');const up=pick==='a'?ramp(p,.3,1.1):pick==='b'?ramp(p,1.7,2.5):0,off=ramp(p,pick==='a'?1.3:2.7,pick==='a'?2.8:4.2)*(pick?1:0),x=mix(190,pick?246:190,up)+off*150,y=mix(74,pick?F:74,up)-Math.sin(up*Math.PI)*56;
  const bug=()=>put(c,x,y+(up?0:wave(t,7,3)),.66,c=>{c.rotate(up?0:wave(t,6,.16));BUGS.beetle(c,t,true)});if(up===1)bug();el(c,190,70,58,13,'#3a3145',INK,4);el(c,190,71,50,9,'#e98a3a',null);if(up<1)bug();curve(c,`M132 72Q134 ${F} 190 ${F}Q246 ${F} 248 72Q190 92 132 72Z`,'#5b6675',INK,4);curve(c,'M146 88Q150 112 170 120',null,'#8e9bab',4);if(!up)for(let i=0;i<4;i++){const q=(t*1.5+i/4)%1;el(c,190+(i-1.5)*24*(1+q*.4),66-Math.sin(q*Math.PI)*20,3,4,'#e98a3a',INK,1.8)}
  pal(c,64,F,{t,s:.82,hat:'straw'});const r=pick==='a'&&p<1.3?ramp(p,0,.5):0;curve(c,`M84 ${F-22}L${mix(104,186,r)} ${mix(44,64,r)}`,null,INK,8);curve(c,`M84 ${F-22}L${mix(104,186,r)} ${mix(44,64,r)}`,null,'#c98d4c',4);el(c,mix(104,186,r),mix(42,66,r),9,7,'#b9c4d0',INK,3);
  if(!pick){ask(c,64,46,t,26);word(c,'Help!',228,34+wave(t,5,2),15)}else if(pick==='b'&&p<1.7)word(c,'...',64,46,24);else if(off>0&&off<1)word(c,pick==='a'?'Hmpf!':'HMPF!',Math.min(286,x),70,16)};
// A small one who cannot sleep, and the shadow of a bug on the wall
D.lie=(c,t,pick,p)=>{day(c,'#3a3f78','#54406a');el(c,40,28,13,13,'#fff1b8',null);for(const[x,y]of[[90,20],[130,38],[290,18]])star(c,x,y,4,'#fff1b8',null);const fear=pick==='b'?1-ramp(p,.3,1.3):1;c.save();c.globalAlpha=.5*fear;put(c,256,58+wave(t,1.6,4),1.2,c=>{const q=['#151330'];for(const k of[-1,1])for(let i=0;i<4;i++)curve(c,`M${k*12}-10Q${k*(34+i*5)} ${-46+i*16} ${k*(40+i*3)} ${-12+i*15}`,null,q[0],5);el(c,0,-12,21,18,q[0],null)});c.restore();
  rr(c,178,F-22,100,20,5,'#a9683f',INK,3.6);rr(c,270,F-50,9,48,4,'#a9683f',INK,3.4);el(c,252,F-26,18,8,'#fff8ea',INK,3);const shake=fear>.1&&pick!=='b'?Math.sin(t*40)*1.3:0;pal(c,232+shake,F-22,{t,s:.52,dir:-1,hat:'night',sleep:pick==='b'&&p>1});curve(c,`M182 ${F-22}Q184 ${F-40} 212 ${F-36}Q226 ${F-34} 232 ${F-22}Z`,'#7fa7d8',INK,3.4);
  const near=pick==='a'?ramp(p,.2,1.2):0;pal(c,mix(110,154,near),F,{t,s:.84,walk:near>0&&near<1});if(!pick){ask(c,110,48,t,26);word(c,'Will they come?',226,80,14)}else if(pick==='a'){word(c,'Yes. But I am here.',150,48,15);if(near===1)love(c,186,92,p,2)}else{word(c,'No, never!',110,48,15);if(p>1.2)for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;word(c,'z',222-q*16,88-q*40,10+q*9)}}};
// Letters go in, answers come out, and the mouse in the middle only looks things up
const letter=(c,x,y,s='!')=>{rr(c,x-14,y-10,28,20,3,'#fff8ea',INK,3);word(c,s,x,y+1,12,'#b3274a',null)};
D.box=(c,t,pick,p)=>{day(c);const u=t%5,open=1;put(c,34,F,.8,c=>BUGS.ant(c,t,false));put(c,290,F-(u>4?hop(t,8):0),.8,c=>BUGS.ant(c,t,false),-1);
  rr(c,92,24,136,F-22,10,pick==='a'&&p>.3?'#ffd98a':'#b9c4d0',INK,4);rr(c,110,50,100,F-62,6,'#4a3552',INK,3.4);for(const x of[92,228])rr(c,x-5,72,10,26,3,'#2b1d33',null);
  pal(c,140,F-14,{t,s:.66,dir:1});const flip=u>1.6&&u<3.2?Math.sin(t*16)*5:0;poly(c,[[168,F-50],[186,F-45],[186,F-20],[168,F-25]],'#fff8ea',INK,3);poly(c,[[204,F-50],[186,F-45],[186,F-20],[204,F-25]],'#fff8ea',INK,3);curve(c,`M186 ${F-45}Q${186+flip*3} ${F-58} ${186+flip*3} ${F-30}`,'#ffe99a',INK,2.4);
  if(u<1.4){const k=ramp(u,0,1.2);letter(c,mix(46,90,k),mix(74,84,k),'%#')}if(u>3.2){const k=ramp(u,3.3,4.2);letter(c,mix(230,270,k),mix(84,72,k),'&!')}
  if(!pick){word(c,u>1.6&&u<3.2?'Rule 12...':'',160,37,14);if(u>=3.2||u<=1.6)ask(c,160,38,t,20)}else if(pick==='a'){word(c,'I get it!',160,37,15);love(c,160,22,p)}else{word(c,'I have no idea!',160,37,14);ask(c,140,64,t,18)}};
// A clock that stopped at three, and somebody who looks up at the right moment
D.clock=(c,t,pick,p)=>{const on=pick==='a'?ramp(p,1.6,3.6):0;day(c,on>.5?'#f2b98a':'#bfe3ea');const u=pick?1:ramp(t%7,0,4.5);el(c,pick?mix(214,300,on):mix(20,214,u),pick?mix(26,86,on):64-Math.sin(u*Math.PI*.62)*40,13,13,'#ffc933',INK,3);
  rr(c,112,20,14,F-20,3,'#a9683f',INK,3.6);el(c,119,46,33,33,'#fff8ea',INK,5);for(let i=0;i<12;i++){const a=i*TAU/12;el(c,119+Math.cos(a)*26,46+Math.sin(a)*26,i%3?1.4:2.6,i%3?1.4:2.6,INK,null)}const spin=pick==='b'&&p>1.6?(p-1.6)*5:0,hand=(a,l,w)=>curve(c,`M119 46L${119+Math.cos(a)*l} ${46+Math.sin(a)*l}`,null,INK,w);hand(-Math.PI/2+spin,22,4);hand(spin/12,15,5);if(!spin)curve(c,'M92 28L106 40M92 28L102 30M92 28L96 42M98 32Q96 36 97 38',null,'#8a93a3',1.8);
  if(pick==='b')for(let i=0;i<3;i++){const k=Math.min(1,Math.max(0,(p-.5-i*.25)/.7));if(k>0)thing(c,'scrap',mix(119,70-i*22,k),mix(60,F,k*k),.7)}
  const at=pick==='b'?mix(206,160,ramp(p,0,.5)):206;pal(c,at,F-(pick==='a'&&p<1.6||spin?hop(p,8):0),{t,s:.85,dir:-1});if(pick==='a')word(c,p<1.6?'Three!':'Still three?',222,62,17);else if(pick==='b'){if(spin)word(c,'Tick tock!',216,62,17)}else if(t%7>4.6)word(c,'It’s three!',222,58,17);else word(c,'...',214,62,20)};
return{W,H,draw:(c,k,...a)=>{c.save();c.beginPath();c.rect(0,0,W,H);c.clip();D[k](c,...a);c.restore()},D}})();
