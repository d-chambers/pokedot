// The opening scene. Everything on screen is worked out from the time T, so it can be paused, skipped along or replayed.
"use strict";
const $=i=>document.getElementById(i),cv=$('stage'),cx=cv.getContext('2d'),W=960,H=540,GROUND=476;
const span=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),ease=k=>k*k*(3-2*k),mix=(a,b,k)=>a+(b-a)*k;
// Outside, Dot thinks. Everything there follows from how long each recording (d) takes, so a new voice needs no new times.
// SAY = when each thought starts, DONE = when he raises his net
const THINKS=SPOKEN.filter(m=>m.who==='Polkadot'&&!m.say),SAY=[49.2];[.55,1.35,.5,.6,.25,.6].forEach((gap,i)=>SAY.push(SAY[i]+THINKS[i].d+gap));THINKS.forEach((m,i)=>m.t=SAY[i]);
const DONE=SAY[6]+THINKS[6].d+.35,BURP=SAY[1]+THINKS[1].d+.35,BARS=SAY[2]+THINKS[2].d*.62,THINK=DONE-47.2;
// The scene's own clock, which every time in this file uses, runs slower while Millie, Ivy and Dot talk indoors, so they can take their time and a new voice needs no new times.
// SLOW = from scene time a to b really takes d seconds. scene() turns seconds since the start into scene time, and real() goes back
const MILLIE=SPOKEN.filter(m=>m.who==='Millie').map((m,i)=>{const a=m.t,b=[23.85,27.25,31.8,34.4][i];return{a,b,d:Math.max(b-a,m.d+.2)}}),[JOB,SISYPHUS,NAP]=['job','sisyphus','nap'].map(k=>SPOKEN.find(m=>m.say===k)),IVY=SPOKEN.filter(m=>m.who==='Ivy'),IVY_AT=34.8,IVY_TO=37.3,PURR=1.7,SIGH=1.5,IVY_GAP=.35;
const ANSWER={a:28.35,b:29.4,d:JOB.d+.5},SLOW=[...MILLIE.slice(0,2),ANSWER,...MILLIE.slice(2),{a:IVY_AT,b:IVY_TO,d:PURR+IVY[0].d+IVY_GAP+IVY[1].d+.4},
  // Before he leaves: a sigh and a thought, then one more in front of the cat flap
  {a:41.8,b:42,d:SIGH+SISYPHUS.d+.45},{a:45.1,b:45.2,d:NAP.d+.7}];
const scene=T=>{for(const{a,b,d}of SLOW){if(T<a)return T;if(T<a+d)return a+(T-a)*(b-a)/d;T-=d-(b-a)}return T};
const real=t=>SLOW.reduce((T,{a,b,d})=>T+Math.max(0,Math.min(t,b)-a)*(d/(b-a)-1),t);
JOB.t=scene(real(ANSWER.a)+.15);IVY[0].t=scene(real(IVY_AT)+PURR);IVY[1].t=scene(real(IVY_AT)+PURR+IVY[0].d+IVY_GAP);SISYPHUS.t=scene(real(41.8)+SIGH);NAP.t=scene(real(45.1)+.3);const END=real(56+THINK);
// Who says what, and when. Words in brackets are what a cat means: people only hear a meow or a purr
const LINES=[
{a:16,b:17.6,who:'Polkadot',s:'Mrow?'},
{a:20.4,b:23.9,who:'Millie',s:'Polkadot! You have been staring at that thing all morning.'},
{a:24.1,b:27.3,who:'Millie',s:'You are getting so fat and lazy. You need to find a job!'},
{a:27.6,b:JOB.t-.02,who:'Polkadot',s:'Mrow?!'},
{a:JOB.t,b:29.45,who:'Polkadot',says:1,s:'(But I already have a job. I am a philosopher. I think deep thoughts, and you feed me.)'},
{a:29.5,b:31.85,who:'Millie',s:'I’m turning the chicken coop into my art studio.'},
{a:31.9,b:34.45,who:'Millie',s:'It’s full of mice and spiders. Go clear it out!'},
{a:IVY_AT,b:IVY[0].t-.02,who:'Ivy',purr:1,s:'Purrrrr...'},
{a:IVY[0].t,b:IVY[1].t-.05,who:'Ivy',s:'(Mice? How nice for you.)'},
{a:IVY[1].t,b:IVY_TO+.3,who:'Ivy',s:'(I love mice! So tasty!)'},
{a:41.802,b:SISYPHUS.t-.002,who:'Polkadot',s:'Mrow.'},
{a:SISYPHUS.t,b:42,who:'Polkadot',says:1,s:'(All right. If Sisyphus can find meaning in tedious manual labor, maybe I can too.)'},
{a:NAP.t,b:45.2,who:'Polkadot',says:1,s:'(But I doubt he had to do it before his nap.)'},
{a:SAY[0],b:SAY[1]-.05,who:'Polkadot',think:1,s:'Most cats eat mice...'},
{a:SAY[1],b:BURP,who:'Polkadot',think:1,s:'Yuck!'},
{a:SAY[2],b:SAY[3]-.05,who:'Polkadot',think:1,s:'Thomas More said that first we make thieves, and then punish them.'},
{a:SAY[3],b:SAY[4]-.05,who:'Polkadot',think:1,s:'We say rodents are thieves, and pests. But we haven’t given them any other path.'},
{a:SAY[4],b:SAY[5]-.05,who:'Polkadot',think:1,s:'Millie thinks I need a job. Maybe that’s all they need, too.'},
{a:SAY[5],b:SAY[6]-.05,who:'Polkadot',think:1,s:'Plus, a little education and society, and we could build a real Utopia!'},
{a:SAY[6],b:DONE,who:'Polkadot',think:1,s:'But I will have to catch and teach them first.'}];
// Camera: from time t, look at x,y with zoom z, drifting to X,Y,Z before the next shot
const SHOTS=[
[0,760,300,.78,800,300,.86],[4.6,938,384,1.5,945,386,1.6],[10.4,1012,386,2.6,1012,390,2.7],[14.8,868,380,2.5,872,380,2.65],[18,700,300,.92,700,300,.96],
[23.9,700,235,1.65,700,232,1.75],[27.4,868,378,2.7,868,378,3],[29.5,730,300,1.12,740,300,1.18],[34.5,356,240,2.1,372,238,2.15],[37.9,372,238,2.15,470,205,3.6],[41.8,868,378,2.7,868,376,2.85],[42,1150,320,1,1240,320,1.04],[47,0,0,1,0,0,1]];
const shotAt=t=>{let i=0;while(i+1<SHOTS.length&&SHOTS[i+1][0]<=t)i++;const s=SHOTS[i],k=ease(span(t,s[0],i+1<SHOTS.length?SHOTS[i+1][0]:END));return{i,x:mix(s[1],s[4],k),y:mix(s[2],s[5],k),z:mix(s[3],s[6],k)}};
const lineAt=t=>LINES.find(l=>t>=l.a&&t<l.b),talking=(t,who)=>{const l=lineAt(t);if(l&&who==='Millie'&&l.who===who){const m=SPOKEN.find(m=>m.t===l.a);return(+m?.mouth[Math.floor((real(t)-real(l.a))*20)]||0)/9}return l&&l.who===who&&real(t)<real(l.b)-.6?Math.abs(Math.sin(real(t)*17))*.8+.2:0};
const blink=(t,o=0)=>((t+o)%3.7)<.13?1:0;

// ---------- The apartment ----------
function room(c,t){
  c.fillStyle='#9ec9b8';c.fillRect(-400,-300,2600,740);c.fillStyle='#93beac';for(let x=-400;x<2200;x+=70)c.fillRect(x,-300,32,740);
  rr(c,-420,424,2700,22,0,'#fff4e0',INK,3);c.fillStyle='#d29a5c';c.fillRect(-400,446,2700,500);c.strokeStyle='#b27c43';c.lineWidth=2.5;for(let y=466;y<900;y+=30){c.beginPath();c.moveTo(-400,y);c.lineTo(2300,y);c.stroke();for(let x=-400+(y*7)%190;x<2300;x+=230){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+30);c.stroke()}}
  // Morning sun from the window lies across the floor
  c.fillStyle='#ffe9ae55';c.beginPath();c.moveTo(330,446);c.lineTo(610,446);c.lineTo(800,560);c.lineTo(470,560);c.fill();
  el(c,880,506,250,36,'#d86b5c',INK,3);el(c,880,506,214,27,null,'#ffd98a',5);
  windowAt(c,t);
  // Pictures, a clock and a plant
  gothic(c,756,76);
  rr(c,1140,96,82,96,5,'#ffd98a',INK,5);c.save();c.translate(1181,184);c.scale(.36,.36);CAST.royal.draw(c,0);c.restore();
  el(c,930,150,40,40,'#fff8ea',INK,6);const m=t>=11.2?0:-6;for(const[a,l,w]of[[(8+m/360)*TAU/12,20,6],[m/60*TAU/10,29,4]])curve(c,`M930 150L${930+Math.sin(a)*l} ${150-Math.cos(a)*l}`,null,INK,w);
  curve(c,'M1300 446L1292 384H1348L1340 446Z','#c8683f');for(const[a,l]of[[-1,58],[-.5,82],[0,92],[.5,80],[1,56]])curve(c,`M1320 384Q${1320+a*22} ${384-l*.8} ${1320+a*l*.7} ${384-l}Q${1320+a*42} ${384-l*.5} 1320 384Z`,'#5f9e45');
  bookcase(c);c.save();c.translate(764,458);el(c,2,1,32,5,'#2b1d3338',null);c.rotate(-.04);utopiaBook(c,.92);c.restore();
  frontDoor(c,t);tree(c)}
// Grandma and Grandpa, posed like the old painting American Gothic. x,y = top left of the frame
function gothic(c,x,y){rr(c,x,y,112,140,4,'#b9812f',INK,4);rr(c,x+5,y+5,102,130,2,'#e9b84c','#8a5c1e',1.5);c.save();c.beginPath();c.rect(x+10,y+10,92,120);c.clip();c.translate(x+56,y+130);c.scale(.46,.46);
  c.fillStyle='#cfe3e6';c.fillRect(-110,-270,220,270);for(const[a,b,r]of[[-88,-130,34],[-60,-112,26],[92,-126,36],[62,-108,24]])el(c,a,b,r,r,'#7f9f58',INK,3);
  // The white farmhouse with its pointed window
  poly(c,[[-66,-60],[-66,-172],[0,-262],[66,-172],[66,-60]],'#fbf6e8',INK,4);for(let i=-54;i<66;i+=12)curve(c,`M${i} ${-256+Math.abs(i)*1.36+8}V-60`,null,'#d9d0b8',2);curve(c,'M-82-150L0-264L82-150',null,INK,15);curve(c,'M-82-150L0-264L82-150',null,'#7d6152',8);
  curve(c,'M-15-186V-210Q-13-228 0-238Q13-228 15-210V-186Z','#5c7480',INK,4);curve(c,'M0-236V-186M-14-206L0-222L14-206',null,'#fbf6e8',3);
  c.save();c.translate(-44,56);c.scale(.98,.98);CAST.grandma.draw(c,0);c.restore();c.save();c.translate(40,56);CAST.grandpa.draw(c,0,true);c.restore();
  // The pitchfork, with his hand round it
  const fork='M4 40V-108M-14-160V-124Q-14-108 4-108Q22-108 22-124V-160M4-108V-162';curve(c,fork,null,INK,9);curve(c,fork,null,'#c9ced6',4);curve(c,'M4 40V-104',null,'#b9813f',4);rr(c,-7,-52,23,24,8,'#ffcdb0',INK,3);curve(c,'M-6-44H6M-6-37H6',null,INK,2);
  c.restore();rr(c,x+10,y+10,92,120,1,null,INK,2.5);rr(c,x+32,y+131,48,8,2,'#f7dd8f','#8a5c1e',1.5)}
function windowAt(c,t){rr(c,232,84,356,272,8,'#fff4e0',INK,5);c.save();c.beginPath();c.rect(248,100,324,232);c.clip();c.fillStyle='#bfe6f2';c.fillRect(248,100,324,232);el(c,300,140,26,26,'#ffe38a',null);for(const[x,y]of[[350,132],[540,120]])el(c,x+wave(t,.2,6),y,26,9,'#fff',null);
  el(c,260,330,90,54,'#8fc06a',null);
  // The house across the street, and who is in its window
  poly(c,[[412,206],[486,142],[560,206]],'#a4493d',INK,3);rr(c,424,204,124,140,0,'#e7b7a0',INK,3);rr(c,444,284,30,60,3,'#5b7fa8',INK,2.5);rr(c,488,220,44,44,3,'#2b2036',INK,3);
  const up=span(t,37,38.2);if(up>0){c.save();c.beginPath();c.rect(490,222,40,40);c.clip();c.translate(510,322-up*22);c.scale(.3,.3);CAST.prince.draw(c,0);c.fillStyle='#2b203688';c.fillRect(-90,-320,180,360);
    // His own eyes shine through the dark, and close when he blinks
    const shut=t>40&&t<40.18||t>40.5&&t<40.68;for(const k of[-1,1])if(shut){el(c,k*20,-162,16,14,'#2b2036',null)}else eye(c,k*20,-162,14,11.5,{iris:'#ffd83d',lid:.28,pupil:.17,pupilH:.9,tilt:-.3*k,fur:'#2b2036'});c.restore()}curve(c,'M510 221V263M489 242H531',null,'#fff4e0',2);
  c.fillStyle='#8fa3a8';c.fillRect(248,322,324,14);c.restore();curve(c,'M410 100V332M248 216H572',null,INK,9);curve(c,'M410 100V332M248 216H572',null,'#fff4e0',5);
  // Curtains and sill
  for(const[x,k]of[[228,1],[592,-1]])curve(c,`M${x-k*12} 70H${x+k*58}Q${x+k*42} 200 ${x+k*14+wave(t,1,2)} 352H${x-k*12}Z`,'#e98d72');curve(c,'M196 70H624',null,INK,13);curve(c,'M196 70H624',null,'#a4693d',7);rr(c,216,348,388,20,5,'#fff8ea',INK,4)}
function frontDoor(c,t){rr(c,1450,96,196,350,4,'#fff4e0',INK,5);rr(c,1466,112,164,334,3,'#c8683f',INK,4);for(const y of[130,232])rr(c,1486,y,124,82,3,'#b55a34',INK,3);el(c,1612,336,8,8,'#ffc933');
  const s=t>45.6&&t<47?Math.sin((t-45.6)*11)*Math.exp(-(t-45.6)*2)*.9:0;rr(c,1494,344,108,102,8,'#4a2c26',INK,4);c.save();c.translate(1548,350);c.transform(1,0,s*.35,1-Math.abs(s)*.4,0,0);rr(c,-46,0,92,92,6,'#e9d6b4',INK,3);el(c,0,44,13,11,'#b59a70',null);for(const x of[-15,-5,5,15])el(c,x,28,4.5,5.5,'#b59a70',null);c.restore();rr(c,1420,452,256,16,6,'#7d6152',INK,3)}
function tree(c){rr(c,40,436,150,18,5,'#8fb04e',INK,4);rr(c,96,214,36,224,6,'#d9b98a',INK,4);for(let y=226;y<432;y+=13)curve(c,`M97 ${y}l34 7`,null,'#b08f5f',2.5);rr(c,50,198,130,20,8,'#8fb04e',INK,4)}
// kibble: 0 none, 1 falling to 2 lying in the bowl
function dispenser(c,t){const x=1012,shake=t>12&&t<13.9&&!still.matches?Math.sin(t*70)*1.6:0;c.save();c.translate(x+shake,GROUND);el(c,4,2,74,13,'#2b1d3338',null);
  rr(c,-38,-176,76,72,12,'#d7f0f4aa',INK,4);c.save();c.beginPath();c.roundRect(-36,-174,72,68,10);c.clip();for(let i=0;i<34;i++)el(c,-32+(i*19)%66,-112-Math.floor(i/7)*8-(i%3)*2,5,4.4,i%2?'#a5673a':'#8c5230','#5f3420',1);c.restore();rr(c,-42,-186,84,16,6,'#4b5a6e',INK,4);
  curve(c,'M-46-106H46L52-20H-52Z','#eef3f5');rr(c,-31,-94,62,30,5,'#22313a',INK,3);c.fillStyle='#8df0b0';c.font='800 22px Grandstander,sans-serif';c.textAlign='center';if(!(t>11.2&&t<12&&Math.floor(t*6)%2))c.fillText(t>=11.2?'8:00':'7:59',0,-71);
  rr(c,-15,-52,30,26,5,'#3a4654',INK,3);curve(c,'M-46-12H46L36 6H-36Z','#e0435e');el(c,0,-12,46,8,'#8d2a3d');
  const k=span(t,13.9,14.25);if(k>0&&t<43.45)el(c,6*k,-38+26*k*k-(k===1?Math.max(0,Math.sin(span(t,14.25,14.6)*Math.PI))*8:0),6,5,'#a5673a','#5f3420',2);c.restore()}
// ---------- People and cats in the room ----------
function cast(c,t){
  // Ivy on the sill. She glances out, and her tail taps the glass
  {const tap=[38.7,39.05,39.4].some(a=>t>a&&t<a+.14),turn=span(t,37.2,37.7);c.save();c.translate(330,350);c.scale(.66,.66);CAST.ivy.draw(c,t+(tap?.6:0));if(t>IVY[1].t+.45&&t<IVY_TO+.2){const k=Math.sin(span(t,IVY[1].t+.45,IVY_TO+.2)*Math.PI);c.save();c.translate(-9+18*span(t,IVY[1].t+.6,IVY_TO),-134+wave(t,2.2,1.4));curve(c,`M-6 0V${7*k}Q0 ${15*k} 6 ${7*k}V0Z`,'#f2809a',INK,2.4);c.restore()}if(turn>0){c.translate(0,-150+wave(t,2.2,1.4));for(const k of[-1,1])eye(c,k*20,-2,12.5,13,{iris:'#e6cf4e',lid:.3,look:mix(.75,1.15,turn),pupil:.42,fur:'#a08a6c',tilt:.12*k})}c.restore();
    if(tap){for(const a of[-.5,0,.5])curve(c,`M${398+Math.cos(a)*12} ${286+Math.sin(a)*12}l${Math.cos(a)*14} ${Math.sin(a)*14}`,null,'#fff',4)}}
  if(t>18&&!(t>34.45&&t<41.8)){const k=span(t,18,20.2),x=mix(40-SIDE*1.1,672,k),go=k<1,point=t>29.6&&t<34.3||t>24.1&&t<27.3;c.save();c.translate(x,GROUND+4);c.scale(1.72,1.72);el(c,0,2,42,7,'#2b1d3338',null);CAST.millie.draw(c,t,{talk:talking(t,'Millie'),step:go?t*11:0,arms:point?'point':'hips'});c.restore()}
  if(t<42){const shock=t>27.4&&t<28.35,sad=t>14.8&&t<18,o=t<14.8?{look:.75,up:t<4.6?.1:.3}:sad?{look:.6,up:-.5}:{look:-.6,up:.5},r=real(t);c.save();c.translate(858,GROUND+6);c.scale(.72,.72);el(c,8,0,88,13,'#2b1d3338',null);if(shock&&!still.matches)c.translate(Math.sin(t*40)*Math.max(0,28-t)*8,-Math.max(0,Math.sin(span(t,27.4,27.8)*Math.PI))*30);
    const wide=t>6&&t<10.4||shock;sitCat(c,polkadot({eye:{iris:'#b5e0a4',w:shock?15.5:13.5,h:wide?18:15.5,pupil:shock?.34:wide?.8:.6,pupilH:shock?.36:wide?.84:.76,lid:blink(r)?.98:sad?.22:t>JOB.t&&t<29.45||t>=41.8?.3:0,...o},...(shock||talking(t,'Polkadot')?{mouth:c=>el(c,0,6,6,shock?8:1.5+7*talking(t,'Polkadot'),'#7a2b3c')}:sad?{mouth:c=>curve(c,'M-9 8Q0-1 9 8',null,'#fff8ea',3)}:{})}),r);c.restore();
    // He is thinking about breakfast
    const q=Math.min(span(t,5.4,5.8),1-span(t,9.8,10.1));if(q>0){c.save();c.translate(728,316);c.scale(q,q);el(c,86,44,5,5,'#fff');el(c,68,34,8,8,'#fff');for(const[x,y,r]of[[-34,6,28],[32,8,27],[0,-12,34],[0,20,32]])el(c,x,y,r+2.5,r+2.5,INK,null);for(const[x,y,r]of[[-34,6,28],[32,8,27],[0,-12,34],[0,20,32]])el(c,x,y,r,r,'#fff',null);curve(c,'M-28 14H28L19 34H-19Z','#e0435e');for(const[x,y]of[[-16,8],[0,6],[16,8],[-8,-2],[8,-2],[0,-10]])el(c,x,y,8,7,'#a5673a','#5f3420',2);c.restore()}}
  else if(t<46.2){const k=span(t-Math.max(0,Math.min(t,45.2)-45.1),42.9,45.9),x=mix(858,1548,k);c.save();c.beginPath();c.rect(-400,0,1994,900);c.clip();c.globalAlpha=1-span(t,45.7,46.1);c.translate(x,GROUND+6);c.scale(1.05,1.05);el(c,0,0,52,8,'#2b1d3338',null);drawCat(c,{t:real(t),walk:k>0&&!(t>45.1&&t<45.2)});c.restore()}}
// ---------- Outside ----------
// What Dot is thinking about, inside the bubble
function musing(c,t){const mouse=(x,y,s,o={},dir=1)=>{c.save();c.translate(x,y);c.scale(s*dir,s);drawRodent(c,'mouse',{t,...o});c.restore()};
  const robber=walks=>{mouse(-20,74,2,{walk:walks},1);c.save();c.translate(-86,38);curve(c,'M-34 34C-52 0-30-26-6-30H6C32-24 48 4 34 34Z','#cfae74');curve(c,'M-10-30l-8-13l12 4l8-6l8 7l11-3l-8 11Z','#b8955c');el(c,0,4,9,9,'#f4d977',INK,3);c.restore();};
  if(t<(SAY[2]-.15)){el(c,0,66,128,26,'#fff',INK,5);el(c,0,63,92,15,'#e8eef2',INK,2.5);mouse(0,64,1.75);curve(c,'M-176 84V-8M-190-44V-20Q-190-6-176-6Q-162-6-162-20V-44M-176-44V-8',null,INK,11);curve(c,'M-176 84V-8M-190-44V-20Q-190-6-176-6Q-162-6-162-20V-44M-176-44V-8',null,'#c9ced6',5);curve(c,'M170 84V20M170 22C190 10 190-34 170-46Z','#c9ced6',INK,4);
    if(t>SAY[1]){const k=Math.min(1,(t-SAY[1])/.18);c.save();c.scale(k,k);for(const[w,col]of[[25,INK],[15,'#e0435e']])curve(c,'M-64-50L64 60M64-50L-64 60',null,col,w);c.restore()}}
  else if(t<(SAY[3]-.1)){robber(t<BARS);
    if(t<BARS){c.save();c.translate(158,76);c.rotate(.12);utopiaBook(c,1.25);c.restore()}else{const k=still.matches?1:Math.min(1,(t-BARS)/.22);c.save();c.translate(0,-190*(1-k));for(let x=-150;x<=130;x+=40)curve(c,`M${x}-92V92`,null,INK,13),curve(c,`M${x}-92V92`,null,'#8d98a5',7);for(const y of[-88,86])rr(c,-168,y-7,316,15,5,'#8d98a5',INK,4);c.restore()}}
  // Nobody ever offered him another way to go
  else if(t<(SAY[4]-.15)){const d=THINKS[3].d;c.save();c.translate(-78,14);c.scale(.8,.8);robber(false);c.restore();rr(c,101,-84,16,176,5,'#b9813f',INK,4);
    for(const[at,y,dir,word,col]of[[.2,-66,1,'THIEF','#e0435e'],[.42,-22,-1,'PEST','#eda24f'],[.8,22,1,'?','#6fcf7f']]){const k=still.matches?+(t>SAY[3]+d*at):span(t,SAY[3]+d*at,SAY[3]+d*at+.22);if(k>0){c.save();c.translate(109,y);c.scale(k*(1+Math.sin(k*Math.PI)*.25),k);poly(c,[[-56*dir,-18],[48*dir,-18],[70*dir,0],[48*dir,18],[-56*dir,18]],col,INK,4);c.font='800 25px Grandstander,sans-serif';c.textAlign='center';c.fillStyle='#fff8ea';c.fillText(word,2*dir,9);c.restore()}}}
  else{const grow=(a,x,f)=>{const k=still.matches?+(t>=a):ease(span(t,a,a+.5));if(k<=0)return;c.save();c.translate(x,88);c.scale(k,k);f();c.restore()};
    // The city is a little smaller, to leave room for its banner
    c.save();c.translate(0,18);c.scale(.82,.82);curve(c,'M-214 90Q0 74 214 90',null,'#93c353',9);
    grow((SAY[4]+.2),-140,()=>{rr(c,-44,-84,88,84,4,'#e9b84c',INK,4);poly(c,[[-56,-80],[0,-128],[56,-80]],'#e0435e',INK,4);rr(c,-13,-40,26,40,10,'#7d4a2d',INK,3);rr(c,-34,-70,18,18,3,'#bfe6f2',INK,3);rr(c,16,-70,18,18,3,'#bfe6f2',INK,3)});
    grow((SAY[5]+.2),8,()=>{rr(c,-36,-136,72,136,4,'#7fb2e5',INK,4);rr(c,-44,-148,88,16,4,'#5b7fa8',INK,4);for(const y of[-118,-84,-50])for(const x of[-22,6])rr(c,x,y,17,19,3,'#ffdf94',INK,2.5)});
    grow((SAY[4]+1.5),146,()=>{rr(c,-46,-66,92,66,4,'#b5e0a4',INK,4);for(let i=0;i<4;i++)rr(c,-52+i*26,-84,26,24,6,i%2?'#fff8ea':'#ff9fb8',INK,3);rr(c,-32,-46,64,26,3,'#fff8ea',INK,3);el(c,-12,-28,9,6,'#d98a49',INK,2);el(c,10,-28,9,6,'#d98a49',INK,2)});
    if(t>(SAY[4]+1)){mouse(-72,96,.95,{hat:'lamp'});c.save();c.translate(-38,66);c.rotate(-.5+Math.abs(wave(t,8,.8)));curve(c,'M0 12V-20',null,INK,8);curve(c,'M0 12V-20',null,'#b9813f',4);rr(c,-12,-30,24,13,3,'#8d98a5',INK,3);c.restore()}
    if(t>(SAY[4]+2.3))mouse(96,96,.95,{hat:'chef'},-1);
    // Education: a mouse with a book. Then the name of the place
    if(t>(SAY[5]+1.2)){mouse(178,98,.8,{hat:'bow'},-1);c.save();c.translate(134,84);c.rotate(-.1);utopiaBook(c,.5);c.restore()}
    c.restore();
    const k=still.matches?+(t>(SAY[6]-1.7)):span(t,(SAY[6]-1.7),(SAY[6]-1.3));if(k>0){c.save();c.translate(0,-62);c.scale(ease(k),ease(k)*(1+Math.sin(k*Math.PI)*.2));curve(c,'M-112-20Q0-38 112-20V18Q0 0-112 18Z','#e0435e',INK,5);c.font='800 30px Grandstander,sans-serif';c.textAlign='center';c.fillStyle='#fff8ea';c.fillText('UTOPIA',0,2);c.restore()}}}
// Dot's favorite book, standing up. 0,0 = middle of its foot
function utopiaBook(c,s=1){c.save();c.scale(s,s);rr(c,-22,-66,50,66,3,'#fff8ea',INK,3);for(const x of[24.5])curve(c,`M${x}-62V-4`,null,'#cdbfa6',1.5);rr(c,-26,-68,48,68,4,'#2f7f74',INK,3.5);curve(c,'M-19-65V-3',null,'#235f57',2.5);rr(c,-15,-61,33,54,2,null,'#ffc933',1.6);c.fillStyle='#ffc933';c.textAlign='center';c.font='800 9.6px Grandstander,sans-serif';c.fillText('UTOPIA',1.5,-46);c.font='800 6px Grandstander,sans-serif';c.fillText('T. MORE',1.5,-12);
  // A little island on the cover, and a paw print for a bookmark
  el(c,1.5,-25,11,4,'#93c353','#ffc933',1.2);rr(c,-3,-37,9,11,1,'#ffe9ae','#ffc933',1.2);curve(c,'M10-68V-78L13-75L16-78V-68','#e0435e',INK,1.6);c.restore()}
// A bookcase under Royal's picture: philosophy, economics, and a pile with two of Dot's own. The spines are real thinkers
function bookcase(c){rr(c,1098,222,164,224,5,'#8b5a37',INK,5);for(const y of[232,303,374])rr(c,1108,y,144,64,2,'#5a3626',INK,3);
  [[295,[['PLATO','#5b7fa8'],['ARISTOTLE','#c8683f'],['CONFUCIUS','#b23a48'],['KANT','#6b8f4e'],['HOBBES','#7d55c7'],['DESCARTES','#d99a2b'],['VOLTAIRE','#2f7f74']]],
  [366,[['SMITH','#2f7f74'],['RICARDO','#d99a2b'],['MALTHUS','#7d55c7'],['MARX','#b23a48'],['MILL','#5b7fa8'],['KEYNES','#6b8f4e'],['HAYEK','#c8683f']]]].forEach(([foot,row],r)=>row.forEach(([n,k],i)=>{const h=58-(i*5+r*4)%9,x=1111+i*19.6;rr(c,x,foot-h,18,h,2,k,INK,2.4);c.save();c.translate(x+12.2,foot-h/2);c.rotate(-Math.PI/2);c.fillStyle='#fff8ea';c.textAlign='center';c.font=`800 ${n.length>8?7.6:9}px Grandstander,sans-serif`;c.fillText(n,0,0);c.restore()}));
  [['MEDITATIONS','#b23a48',112],['KIBBLENOMICS','#5b7fa8',118],['I NAP, THEREFORE I AM','#ffc933',126]].forEach(([n,k,w],i)=>{const y=420-i*17;rr(c,1114+(i%2)*5,y,w,17,2,k,INK,2.4);c.fillStyle=k==='#ffc933'?INK:'#fff8ea';c.textAlign='center';c.font='800 9px Grandstander,sans-serif';c.fillText(n,1114+(i%2)*5+w/2,y+12)})}
function yard(c,t){const u=t-THINK;const g=c.createLinearGradient(0,0,0,400);g.addColorStop(0,'#5a7fc0');g.addColorStop(.55,'#ffb27a');g.addColorStop(1,'#ffe3a3');c.fillStyle=g;flood(c);const up=ease(span(t,47,52));
  if(!still.matches)c.globalAlpha=.35;for(let i=0;i<12;i++){const a=i*TAU/12+t*.06;if(still.matches)c.globalAlpha=.35;poly(c,[[480,330-up*40],[480+Math.cos(a)*1100,330-up*40+Math.sin(a)*1100],[480+Math.cos(a+.22)*1100,330-up*40+Math.sin(a+.22)*1100]],'#fff1b8',null)}c.globalAlpha=1;el(c,480,330-up*40,74,74,'#fff3c4',null);
  drawYard(c);drawCoop(c,730,440,{t,eyes:t>49});
  // A scruffy mouse comes out with a stolen seed, burps, and later runs back in
  {const out=span(t,49,50.4),back=span(u,49,49.8),x=mix(mix(726,628,out),726,back),y=mix(mix(424,470,out),424,back);if(out>0&&back<1){c.save();c.translate(x,y);el(c,0,1,36,7,'#2b1d3340',null);const burp=t>BURP&&t<(BURP+.35);c.scale(back>0?1.15:-1.15,burp?1.28:1.15);drawRodent(c,'mouse',{t,walk:out<1||back>0});if(t<BURP)el(c,36,-20+Math.abs(wave(t,9,2)),7,5,'#f1d264',INK,2);c.restore();
    if(t>BURP&&t<(BURP+.9)){const k=t-BURP;c.save();c.globalAlpha=1-span(t,(BURP+.5),(BURP+.9));c.translate(x-66,y-62-k*26);c.rotate(-.12);c.font='800 30px Grandstander,sans-serif';c.textAlign='center';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=8;c.strokeText('burp',0,0);c.fillStyle='#b5e0a4';c.fillText('burp',0,0);c.restore()}}}
  const k=span(t,47,49),x=mix(-80-SIDE,226,k),there=k===1,yuck=t>SAY[1]&&t<(SAY[1]+1)&&!still.matches?Math.sin(t*46)*4*((SAY[1]+1)-t):0;c.save();c.translate(x+yuck,478);el(c,0,2,66,11,'#2b1d3340',null);c.scale(1.55,1.55);
  if(!there){const w=wave(t,11);drawFighter(c,{lean:.1,bob:Math.abs(w)*3,lF:w*.7,lB:-w*.7,aF:[.4-w*.5,25],aB:[.5+w*.6,25],tail:wave(t,3,6)})}
  else{const q=ease(span(u,49,49.5));drawFighter(c,u<48.9?{lean:t>SAY[1]&&t<BURP?-.14:-.02,bob:wave(t,2.4,1.2),lF:.3,lB:-.3,aF:t>(SAY[2]-.1)&&t<(SAY[4]-.2)||t>SAY[5]&&t<SAY[6]?[-.5,30]:[.9,24],aB:[1.2,24],tail:wave(t,3,6),hurt:t>SAY[1]&&t<(SAY[1]+1.1)}:{lean:-.04,bob:wave(t,2.4,1.2),lF:.4,lB:-.4,aF:[mix(.4,-.35,q),38],aB:[.9,22],net:mix(.5,-1.15,q),tail:wave(t,3,6),happy:u>51.4&&u<52.6})}c.restore();
  // The bubble
  {const k=Math.min(ease(span(t,49.1,49.5)),1-ease(span(t,DONE,(DONE+.3))));if(k>0){for(const[a,b,r]of[[284,288,7],[302,266,11],[328,246,15]])el(c,a,b,r*k,r*.85*k,'#fffdf6',INK,4);c.save();c.translate(480,150);c.scale(k*.92,k*.92);thoughtCloud(c);musing(c,t);c.restore()}}
  const s=span(u,50,50.5);if(s>0){const b=still.matches?1:1+Math.sin(s*Math.PI)*.12;c.save();c.translate(585,100);c.scale(ease(s)*b,ease(s)*b);c.font='800 68px Grandstander,sans-serif';c.textAlign='center';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=16;for(const[m,y]of[['Polkadot’s',0],['Rodent Utopia',68]]){c.strokeText(m,0,y);c.fillStyle=y?'#ffc933':'#fff8ea';c.fillText(m,0,y)}c.restore()}}

let ink=1;function draw(t){const c=cx,s=shotAt(t);wholeStage(c,ink);c.clearRect(-SIDE,0,W+SIDE*2,H);
  if(s.i===SHOTS.length-1)yard(c,t);else{c.save();c.translate(W/2,H/2);c.scale(s.z,s.z);c.translate(-s.x,-s.y);room(c,t);dispenser(c,t);cast(c,t);c.restore()}
  const dark=Math.max(1-span(t,0,.9),span(t,46.4,46.95)*(1-span(t,47,47.6)));if(dark>0){c.fillStyle=`rgba(27,17,20,${dark})`;flood(c)}}

// ---------- The score: every sound with its time ----------
function score(){const S=[],on=(t,f)=>S.push({t,f});
  // A lazy morning tune: four bars, one melody note or rest per eighth
  const B=.33,lazy=[[36,43,[67,0,64,0,60,0,64,67]],[33,40,[69,0,64,0,60,0,0,0]],[38,45,[65,0,69,0,62,0,65,69]],[31,43,[67,0,62,0,59,0,0,0]]];
  for(let bar=0;bar*8*B<17.4;bar++){const[a,b,m]=lazy[bar%4],t0=.9+bar*8*B;if(t0>10.4&&t0<14)continue;on(t0,(x,o,w)=>bass(x,o,w,a));on(t0+4*B,(x,o,w)=>bass(x,o,w,b,.1));m.forEach((n,i)=>n&&on(t0+i*B,(x,o,w)=>pluck(x,o,w,n)))}
  // Lighter under the talking
  const chords=[[48,64,67],[45,60,64],[50,62,65],[43,59,65]];// Counted in real seconds, so it keeps its beat while the scene waits for somebody
  for(let i=0;real(19.8)+i*4*B<real(34.4)-1;i++){const t0=real(19.8)+i*4*B,c=chords[i%4];on(scene(t0),(x,o,w)=>bass(x,o,w,c[0]-12,.08));for(const k of[1,3])on(scene(t0+k*B),(x,o,w)=>{pluck(x,o,w,c[1],.032,.18);pluck(x,o,w,c[2],.032,.18)})}
  // Something is up with Ivy
  [[34.6,45],[35.3,48],[36,51],[36.7,50],[37.6,44],[38.4,45]].forEach(([t,n])=>on(t,(x,o,w)=>tone(x,o,w,NOTE(n),.62,{type:'sine',v:.12})));for(const n of[57,60,63])on(37.9,(x,o,w)=>tone(x,o,w,NOTE(n),3.3,{type:'sawtooth',v:.022,attack:.9,cut:700}));
  // Off to work, then the title
  const M=.25,march=[60,0,64,67,0,64,67,72, 65,0,69,72,0,69,65,0, 67,0,71,74,71,67,0,0];// Counted in real seconds, like the chords: the scene almost stands still while Dot thinks about his nap.
  // The tune waits for him on a soft beat. Then it runs up, lands as he pushes the flap, and the last note is an upbeat
  const from=real(42),e=(real(45.7)-from)/36,hush=Math.ceil((real(45.1)-from)/e),run=Math.ceil((real(45.2)-from)/e),step=(i,f)=>on(scene(from+i*e),f);
  for(let i=0;i<36;i++){const n=i<hush?march[i%24]:i>=run?[67,71,74,77][i-32]:0,low=[36,41,43][(i>>3)%3];n&&step(i,(x,o,w)=>pluck(x,o,w,n,.075,.22));i%2||step(i,(x,o,w)=>shaker(x,o,w,i<hush||i>=run?undefined:.03));i%4||step(i,(x,o,w)=>bass(x,o,w,i<hush?low:43,i<hush||i>=run?.12:.07,.25))}
  for(const[i,...c]of[[36,60,64,67,72],[39,64,67,72,84]]){for(const n of c)step(i,(x,o,w)=>pluck(x,o,w,n,.055,i===39?.5:.3));step(i,(x,o,w)=>bass(x,o,w,i===39?48:36,.13,.3))}
  const fan=[[47.2,67],[47.45,67],[47.7,67],[47.95,72],[48.7,71],[48.95,72],[49.2,74],[50,76],[50.75,74],[51,72],[51.5,79],[52.5,76],[53,72]];fan.forEach(([t,n])=>on(t+THINK,(x,o,w)=>{tone(x,o,w,NOTE(n),.5,{type:'square',v:.045,cut:2600});pluck(x,o,w,n+12,.05)}));
  [[47.2,36],[48,41],[49,43],[50,36],[51,41],[52,43],[53,36]].map(([t,n])=>[t+THINK,n]).forEach(([t,n])=>{on(t,(x,o,w)=>bass(x,o,w,n,.2,.85));for(const k of[12,16,19])on(t,(x,o,w)=>tone(x,o,w,NOTE(n+k+12-(k===16&&n===41?0:0)),.95,{type:'triangle',v:.035,attack:.03}));for(let i=0;i<4;i++)on(t+i*M,(x,o,w)=>shaker(x,o,w,.03))});for(const[i,n]of[84,88,91,96].entries())on(53+THINK+i*.12,(x,o,w)=>chime(x,o,w,n));
  // The room: clock, tummy, feeder, feet
  for(let t=.5;t<11;t+=1)on(t,(x,o,w)=>noise(x,o,w,.03,{v:t>4.6?.1:.06,f:t%2<1?2600:2100,q:5}));
  on(8,(x,o,w)=>{for(const[d,f]of[[0,70],[.22,92],[.42,62],[.7,82]])tone(x,o,w+d,f,.26,{type:'sawtooth',v:.16,to:f*.7,attack:.05,cut:260})});
  for(const d of[0,.22,.44])on(11.2+d,(x,o,w)=>tone(x,o,w,1320,.12,{type:'square',v:.045}));
  on(12,(x,o,w)=>{tone(x,o,w,95,1.8,{type:'sawtooth',v:.08,to:130,attack:.15,cut:700});for(let i=0;i<13;i++)noise(x,o,w+i*.14,.06,{v:.06,f:900+i%3*300,q:3})});on(13.85,(x,o,w)=>noise(x,o,w,.08,{v:.2,f:420,q:2}));
  on(14.25,(x,o,w)=>chime(x,o,w,96,.09,.5));on(14.5,(x,o,w)=>chime(x,o,w,96,.035,.3));
  on(16,(x,o,w)=>meow(x,o,w,.75,[430,560,520,330]));
  for(let i=0;i<8;i++)on(18.1+i*.27,(x,o,w)=>noise(x,o,w,.09,{v:.16,f:i%2?240:190,q:1.5}));
  on(41.802,(x,o,w)=>{meow(x,o,w,.8,[430,470,380,270],.13);noise(x,o,w+.75,.6,{v:.09,f:900,to:380,q:.8,attack:.12})});
  on(27.6,(x,o,w)=>meow(x,o,w,.6,[480,900,820,640],.19));on(27.4,(x,o,w)=>tone(x,o,w,300,.22,{type:'triangle',v:.09,to:900}));
  for(const l of LINES)if(l.purr)on(l.a,(x,o,w)=>{for(let i=0;i<36;i++){const k=Math.sin((i%18+.5)/18*Math.PI);noise(x,o,w+i*.042,.04,{v:.08+.24*k,f:i<18?210:270,q:1.2});tone(x,o,w+i*.042,95,.035,{type:'sawtooth',v:.03+.08*k,cut:400})}});else if(l.who!=='Polkadot'||l.think||l.says)on(l.a,(x,o,w)=>{const i=SPOKEN.findIndex(m=>m.t===l.a);if(!clips[i])return l.think||l.says||(l.who==='Ivy'?babble(x,o,w,l.s,235,.1,.19,'sawtooth'):babble(x,o,w,l.s,410,.085,.115));const s=x.createBufferSource(),g=x.createGain();s.buffer=clips[i];g.gain.value=.3;s.connect(g).connect(o);s.start(w)});
  for(const t of[38.7,39.05,39.4])on(t,(x,o,w)=>{noise(x,o,w,.05,{v:.17,f:1800,q:6});tone(x,o,w,1500,.09,{type:'sine',v:.05})});for(const t of[40.1,40.6])on(t,(x,o,w)=>chime(x,o,w,75,.04,.7));
  // One bite of breakfast, a jingle of the bell on his collar at each step, and out through the flap
  for(const d of[0,.16,.3])on(43.45+d,(x,o,w)=>noise(x,o,w,.07,{v:.16,f:2300,q:1.2}));for(let i=0;i<9;i++)on(43+i*.32,(x,o,w)=>chime(x,o,w,i%2?100:98,.014,.25));
  for(const[d,v]of[[0,.24],[.29,.14],[.57,.07]])on(45.7+d,(x,o,w)=>noise(x,o,w,.1,{v,f:330,q:1.4}));
  for(const[d,f]of[[0,2400],[.12,2900],[.24,2500],[1.7,2700],[1.82,3100]])on(47.5+d,(x,o,w)=>tone(x,o,w,f,.09,{type:'sine',v:.03,to:f*1.25}));on(49.05+THINK,(x,o,w)=>noise(x,o,w,.35,{v:.1,f:500,to:2600,q:1.4,attack:.1}));
  on(51.5+THINK,(x,o,w)=>meow(x,o,w,.7,[520,700,760,600],.15));for(const d of[0,.13])on(54+THINK+d,(x,o,w)=>tone(x,o,w,1900,.08,{type:'sine',v:.03,to:2700}));
  // Dot thinks: soft and slow, then climbing as the little city goes up
  [[SAY[2]+.2,45,60,64],[SAY[2]+2.2,41,57,60],[SAY[0],43,59,62]].forEach(([t,a,b,d])=>{on(t,(x,o,w)=>bass(x,o,w,a,.09,1.4));for(const[k,n]of[[.5,b],[1,d],[1.5,b+12]])on(t+k,(x,o,w)=>pluck(x,o,w,n,.03,.5))});
  [60,64,67,72,64,67,72,76,67,72,76,79,84].forEach((n,i)=>on(SAY[4]+.2+i*(DONE-SAY[4]-.8)/13,(x,o,w)=>{pluck(x,o,w,n,.035+i*.004,.5);if(i%2===0)bass(x,o,w,[36,41,43,36,41,43,48][i/2],.08,.9)}));
  on(BURP,(x,o,w)=>tone(x,o,w,150,.34,{type:'sawtooth',v:.12,to:85,attack:.03,cut:520}));on((BARS+.05),(x,o,w)=>{noise(x,o,w,.12,{v:.16,f:900,q:3});tone(x,o,w,210,.2,{type:'square',v:.05,to:150})});for(const t of[(SAY[4]+.2),(SAY[4]+1.5),(SAY[5]+.2),SAY[3]+THINKS[3].d*.2,SAY[3]+THINKS[3].d*.42,SAY[3]+THINKS[3].d*.8])on(t+.1,(x,o,w)=>noise(x,o,w,.07,{v:.13,f:500,q:2}));
  for(const e of S)e.t=real(e.t);
  return S.sort((a,b)=>a.t-b.t)}
// The recordings, unpacked when the scene starts. Without all of them it does not begin
const clips=[];let unpacked=null,gone=false;
function unpack(a){return unpacked??=Promise.all(SPOKEN.map(async(m,i)=>{try{clips[i]=await a.decodeAudioData(Uint8Array.from(atob(m.mp3),c=>c.charCodeAt(0)).buffer)}catch{}}))}
const SCORE=score();

// ---------- Playing it ----------
let T=0,on=false,ac=null,bus=null,next=0,last=0,shown;
function newBus(){if(bus)bus.disconnect();bus=master(ac);if(mute)bus.gain.value=0}
// Starts by itself where the browser allows sound. Where it does not, it waits for a tap on Watch. If the sound still does not run, any later tap or key turns it on
let silent=false,woke=-1e9;const muteText=()=>speakers(mute||silent);muteText();
async function autostart(){if(document.hidden)return show();if(mute)return start();starting=true;show();try{ac=new(window.AudioContext||window.webkitAudioContext)();unpack(ac)}catch{}const may=await mayPlay(ac);starting=false;may?start():show()}
function loud(){if(!silent)return;woke=performance.now();ac.resume().then(()=>{if(!silent)return;silent=false;newBus();from(T);muteText()},()=>{})}
for(const n of['pointerup','keydown'])addEventListener(n,loud,true);
const line=l=>{const k=l?l.a:-1;if(k===shown)return;shown=k;const b=$('line');b.hidden=!l;if(l){$('who').textContent=l.think?'Polkadot, the Philosopher':l.who;$('words').textContent=l.s;b.dataset.who=l.who;b.classList.toggle('thinks',!!l.think)}};
const from=t=>{T=t;next=SCORE.findIndex(e=>e.t>=t-.02);if(next<0)next=SCORE.length};
function show(){const over=T>=END;$('veil').hidden=on;$('veil').classList.toggle('loading',starting);$('bar').hidden=!on;const no=refused>1;$('vh').textContent=starting?'Loading…':gone?'The voices did not load':over?'Off to the coop!':no?'This device plays no sound':T>0?'Pawzed':'The opening scene';$('vp').textContent=over||T>0?'':'A little over a minute long. Turn your sound on.';$('start').textContent=gone?'Try again':over?'Watch again':no?'Watch without sound':T>0?'Keep watching':'Watch';$('coop').textContent=over?'Go to the main screen':'Skip';if(!on&&!starting)$('start').focus({preventScroll:true})}
// "Loading…" stays until every voice is ready. If the phone refuses the sound once, it goes back to Watch. After the second time the button says that there will be no sound, for a device that has none at all
// broken: the sound got stuck, and needs a new start. Only a touch may begin that
let starting=false,refused=0,broken=false,deaf=false;async function start(){if(on||starting)return;if(gone)return location.reload();if(refused>1)deaf=true;if(broken&&!deaf){try{ac?.close()}catch{}ac=bus=unpacked=null;clips.length=0;broken=false}starting=true;show();try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();unpack(ac)}catch{}
  if(!mute&&!deaf){const runs=mayPlay(ac,2000);await atMost(unpacked,20000);if(!await runs){refused++;broken=true;starting=false;return show()}refused=0;if(SPOKEN.some((m,i)=>!clips[i])){gone=true;starting=false;return show()}}
  starting=false;if(document.hidden)return show();if(T>=END||!bus){from(T>=END?0:T);if(ac)newBus()}on=true;silent=!!ac&&ac.state!=='running';muteText();show()}
// The sound is frozen too, so a sentence carries on from where it stopped
function halt(){on=false;ac?.suspend();show()}
// Moves on to the next line or shot
const STOPS=[...LINES.map(l=>l.a),...SHOTS.map(s=>s[0]).filter(a=>!LINES.some(l=>l.a>=a&&l.a<a+.6))].map(real).sort((a,b)=>a-b);
function onward(){const to=STOPS.find(t=>t>T+.05);if(ac)newBus();from(to??END)}
// The opening leads into the main screen, and so does skipping it
function leave(){sawOpening();location.href=passOn('index.html?home')}
for(const i of['skip','coop'])$(i).addEventListener('click',e=>{e.preventDefault();leave()});
$('start').onclick=start;$('mute').onclick=()=>{if((silent||performance.now()-woke<500)&&!mute)return;flipSound();if(bus)bus.gain.value=mute?0:LOUD};
// On a keyboard, Space pauses. On a phone, leaving the page does
addEventListener('keydown',e=>{if(e.target.closest?.('button,a')&&(e.code==='Space'||e.code==='Enter'))return;if(e.code==='Escape'||e.code==='KeyP'||e.code==='Space'){e.preventDefault();on?halt():start()}else if(e.code==='ArrowRight'&&on)onward()});
// A tap on the picture or the words moves on. The tap that turns the sound on does only that
for(const i of['stage','line'])$(i).addEventListener('click',()=>{if(on&&!silent&&performance.now()-woke>500)onward()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&on)halt()});
function size(){ink=fitStage(cv)}new ResizeObserver(size).observe(cv);
// The picture follows the sound's clock, so they stay together on a slow phone. If that clock stops in the middle, the scene stops too, and waits for a tap
let heard=0,quiet=0;function passed(byScreen){const runs=ac?.state==='running';if(mute&&!runs||deaf)return byScreen;const d=runs?ac.currentTime-heard:0;if(ac)heard=ac.currentTime;quiet=d>0||!on?0:quiet+byScreen;if(quiet>.8){quiet=0;if(mute)return byScreen;broken=true;halt();return 0}return Math.min(2,Math.max(0,d))}
function frame(ms){const byScreen=Math.min(.1,(ms-last)/1000);last=ms;const dt=passed(byScreen);if(on){T=Math.min(END,T+dt);while(next<SCORE.length&&SCORE[next].t<=T+.12){const e=SCORE[next++];if(ac&&bus&&!silent)e.f(ac,bus,ac.currentTime+Math.max(0,e.t-T)+.01)}if(T>=END){on=false;show();leave()}}draw(scene(T>=END?END-.01:T||1.4));line(T<END?lineAt(scene(T)):null);requestAnimationFrame(frame)}
size();autostart();requestAnimationFrame(ms=>{last=ms;frame(ms)});
