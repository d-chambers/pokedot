// After the bird feeders. In his second letter to Lucilius, Seneca writes that it is not the one who has too little who is poor, but the one who wants more (non qui parum habet, sed qui plus cupit, pauper est).
// Squirrels do forget where some of their acorns are, and some of those grow into oaks.
// box: how Chestnut's feeder is: in = he is in it, pop = he shoots out, empty, off = he pushes it away. bird: where the small bird is. sap = the little oak shines. sq = how he stands once he is out
"use strict";
(()=>{
const HOME=[640,446],OAK=[930,420],OUT=[796,454],POP=1.05;
const S=()=>SCENES.feeders;
// A young oak, not much taller than Dot, held up by a stick
function sapling(c,t,glow){if(glow>0){const g=c.createRadialGradient(0,-90,10,0,-90,130);g.addColorStop(0,`rgba(255,240,150,${.75*glow})`);g.addColorStop(1,'rgba(255,240,150,0)');c.fillStyle=g;c.fillRect(-140,-230,280,280)}
  el(c,0,3,38,8,'#2b4a1d44',null);rr(c,14,-96,6,98,2,'#d9b98a',INK,2.6);curve(c,'M12-52Q18-46 24-52',null,'#e0435e',4);const d='M0 2Q-4-60 2-128M0-70Q-18-86-30-88M1-92Q18-106 32-108';curve(c,d,null,INK,12);curve(c,d,null,'#8b5a37',6.5);
  const w=wave(t,1.8,.07);for(const[x,y,r,k,q]of[[0,-124,0,1.15,0],[4,-116,.8,1,1],[-2,-114,-.85,1,0],[-28,-86,-1.3,.95,1],[-20,-84,-.4,.85,0],[31,-106,1.3,.95,0],[24,-103,.5,.85,1]])S().leaf(c,x,y,r+w,k,q?'#85c25a':'#6fae45');at0(c,-12,-76,.2,.8,c=>S().acorn(c))}
function chestnutScene(c,b,i,k,t,talk){const was=TALE.lines[Math.max(0,i-1)],mine=b.who==='Chestnut'?talk:0,F=S(),pop=b.box==='pop'?part(k,POP,POP+1):0,gone=b.box==='empty'||pop>0;
  // The camera of the wall starts further left on a wide screen, so that everything stays where it is
  c.save();c.translate(-SIDE,0);F.gardenWall(c,4560-SIDE,t,{x:SIDE+(b.box==='off'?700+k*70:b.who==='Polkadot'?300:640),mood:b.box==='pop'&&k>POP-.1?'duck':''});c.restore();
  // The sun goes down
  const g=c.createLinearGradient(0,0,0,540);g.addColorStop(0,'#ff9a5a55');g.addColorStop(.7,'#ffd07a2b');g.addColorStop(1,'#7a3a5a3d');c.fillStyle=g;flood(c);
  c.save();c.translate(0,-UP);const glow=b.sap?smooth(part(k,.2,1)):was.sap?1-smooth(part(k,0,.5)):0;pageAt(c,...OAK,1.12,c=>sapling(c,t,glow));
  // The house, with or without him
  const off=b.box==='off',push=off?smooth(part(k,.9,1.7))*14+Math.max(0,k-1.3)*52:0,X=HOME[0]+push,down=off||b.box==='empty'?28:28*smooth(part(pop,0,.35)),shake=b.box==='pop'&&k<POP?part(k,.1,POP):0;
  el(c,X,HOME[1]+3,104,14,'#2b4a1d55',null);
  const drawBox=()=>pageAt(c,X+wave(t,43,4)*shake,HOME[1]+down-(b.box==='in'?mine*3:0),1.24,c=>{c.scale(-1,1);c.rotate(off?wave(t,9,.025):b.box==='in'?.03:gone?.03+wave(t,30,.05)*Math.max(0,1-pop*1.4)*(pop>0?1:0):.03+wave(t,37,.05)*shake);c.scale(1+shake*.07,1-shake*.05);
    if(gone||off){F.house(c);if(off){const q=smooth(part(k,.5,1));pageAt(c,0,-30,1.5*q,c=>F.seedHeap(c));pageAt(c,-20,-52,1.05*q,c=>F.seedHeap(c))}}else feeder(c,b.box==='pop'?'wind':b.st||'idle',t);F.twig(c)});
  drawBox();
  // One seed, held out as far as it will go
  if(b.give){const q=smooth(part(k,b.d*.3,b.d*.3+.5)),taken=k>b.d*.78,x=HOME[0]-88-q*34,y=HOME[1]-112+q*36;limb(c,`M${HOME[0]-52} ${HOME[1]-104}Q${HOME[0]-84} ${HOME[1]-70} ${x} ${y}`,13,'#cf6237');el(c,x,y,10,9,'#ffe6cc');if(!taken)el(c,x-9,y-5,8,5,'#f1d264',INK,2.4,.4)}
  // The small bird
  const seats={tree:[OAK[0]-34,OAK[1]-104,-1],near:[HOME[0]-152,HOME[1]+4,1],roof:[X+6,HOME[1]-246+down,1]},[x0,y0,d0]=seats[was.bird||'tree'],[x1,y1,d1]=seats[b.bird||'tree'],fly=b.bird===was.bird?1:smooth(part(k,.1,.95)),air=fly>0&&fly<1,bx=blend(x0,x1,fly),by=blend(y0,y1,fly)-Math.sin(fly*Math.PI)*70;
  at0(c,bx,by-(b.give&&k>b.d*.6&&k<b.d*.8?Math.abs(wave(t,8,16)):0),0,1.2,c=>{F.bird(c,'chick',t,air?Math.sign(x1-x0)||1:d1,'');if(air){const w=wave(t,28,16);curve(c,`M-10-22Q-20 ${-40+w} -4 ${-46+w*1.3}Q8 ${-34+w*.5} 6-22Z`,'#6d7380',INK,2.6)}
    // A seed in the beak
    if((b.give&&k>b.d*.78)||was.give&&k<1)el(c,30,-37,5.5,3.6,'#f1d264',INK,2)});
  standing(c,b,t,talk,[300,452]);
  // Chestnut on his own feet
  if(pop>0){const[x,y]=OUT,q=pop,H=HOME[1]-120;pageAt(c,blend(HOME[0],x,q),blend(H,y,q*q)-Math.sin(q*Math.PI)*110,1.42,c=>{c.scale(-1,1);c.translate(0,-60);if(q<1)c.rotate(-q*TAU);c.translate(0,60);F.chestnut(c,q<1?'hurt':'idle',t)});if(q<.35)for(let n=0;n<9;n++){const a=n*.7+3.3,r=30+q*330;el(c,HOME[0]+Math.cos(a)*r,H+Math.sin(a)*r*.7,8,5,n%2?'#f1d264':'#5b4a4f',INK,2,a)}
    if(q<.4){c.globalAlpha=1-q*2.5;star(c,HOME[0],H,70+q*160,'#ffe07a',INK,4);c.globalAlpha=1}}
  else if(b.box==='empty'){const[x,y]=OUT;el(c,x,y+3,46,9,'#2b4a1d55',null);pageAt(c,x,y-mine*4-(b.sq==='wind'?Math.abs(wave(t,9,16)):0),1.42,c=>{c.scale(-1,1);F.chestnut(c,b.sq==='wind'&&k>b.d*.55?'idle':b.sq||'idle',t)})}
  else if(off){const go=smooth(part(k,.05,.9)),x=blend(OUT[0],HOME[0]-134,go)+push,y=OUT[1]+8,runs=go<1||push>0;el(c,x,y+3,46,9,'#2b4a1d55',null);pageAt(c,x,y-mine*2,1.42,c=>{c.scale(go<1?-1:1,1);F.chestnut(c,go<1?'walk':'push',runs?t:t*.4,go>.6)});
    // He leaves a trail of seeds, and the birds come after it
    for(let n=0;n<9;n++){const sx=HOME[0]-60+n*42;if(sx<X-70)el(c,sx,HOME[1]+12+n%3*6,6,4,n%2?'#f1d264':'#5b4a4f',INK,2)}
    ['cardinal','finch','jay'].forEach((kind,n)=>{const q=part(k,2+n*.4,3+n*.4),tx=X-250-n*66;if(q>0)at0(c,blend(tx-60,tx,q),blend(120,HOME[1]+22-n%2*9,smooth(q))-(q>=1?Math.abs(wave(t+n,8,6)):0),0,1.1,c=>{F.bird(c,kind,t+n,1);if(q<1){const w=wave(t+n,28,16);curve(c,`M-10-22Q-20 ${-40+w} -4 ${-46+w*1.3}Q8 ${-34+w*.5} 6-22Z`,'#fff8ea',INK,2.6)}})})}
  c.restore()}
STORY.chestnut={n:'One seed',next:'index.html?home',pic:'the-stuck-squirrel',draw:chestnutScene,
noises:{cork:(g,t)=>{for(let n=0;n<7;n++)tone(ac,g,t+.1+n*.13,150+n*34,.1,{type:'square',v:.03,to:210+n*40,cut:900});tone(ac,g,t+POP,320,.12,{type:'sine',v:.2,to:1100});noise(ac,g,t+POP,.12,{v:.2,f:900,q:.7});tone(ac,g,t+POP+.1,1500,.75,{type:'sine',v:.05,to:420});tone(ac,g,t+POP+.98,120,.16,{type:'triangle',v:.16,to:50})}},
lines:[
{k:'feed1',who:'Chestnut',s:'I am not stuck. I live here now.',cam:[740,330,1.7],box:'in'},
{k:'feed2',who:'Polkadot',s:'How many seeds do you have in there?',cam:[430,320,1.35],box:'in',dot:{lean:.16,aF:[-.2,40]}},
{k:'feed3',who:'Chestnut',s:'All of them! And it’s still not enough.',cam:[740,325,1.8],box:'in',st:'wind'},
{k:'feed4',who:'Polkadot',s:'Seneca said it isn’t having too little that makes you poor. It’s wanting more.',cam:[400,310,1.4],box:'in',dot:{aF:[-1.1,38]}},
{k:'feed5',who:'Chestnut',s:'Did Seneca ever lose a thousand acorns? I hid them all, and forgot where!',cam:[740,340,1.75],box:'in',st:'walk'},
{k:'feed6',who:'Polkadot',s:'Look behind you. Somebody forgot an acorn there once.',cam:[680,310,1.15],box:'in',sap:1,dot:{aF:[-.3,46]}},
{k:'feed7',who:'Chestnut',s:'...I made a tree?',cam:[760,330,1.75],box:'in',sap:1,hold:.8},
{k:'feed8',who:'Polkadot',s:'By accident. Imagine what you could do on purpose. Start with one seed.',cam:[450,370,1.25],box:'in',bird:'near',dot:{happy:1,aF:[-.5,36]}},
{k:'feed9',who:'Chestnut',s:'One? ...All right. But only a small one.',cam:[580,350,1.7],box:'in',give:1,bird:'near'},
{k:'feed10',who:'Chestnut',s:'POP!',sound:'cork',d:2.5,cam:[690,270,1.05],box:'pop',bird:'roof'},
{k:'feed11',who:'Chestnut',s:'I’m out! I’m free! ...Can I have it back?',cam:[790,330,1.65],box:'empty',bird:'roof',sq:'wind'},
{k:'feed12',who:'Polkadot',s:'No. But my city’s tower needs a watchman. The job comes with a snack.',cam:[540,350,1.15],box:'empty',bird:'roof',dot:{happy:1,aF:[-1,40]}},
{k:'feed13',who:'Chestnut',s:'One snack is enough for me! ...I’ll bring the rest, just in case.',cam:[600,300,1.08],box:'off',bird:'roof',dot:{happy:1,aF:[.5,28]},hold:2.8}]};
})();
