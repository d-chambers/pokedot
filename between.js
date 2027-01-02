// Plays a scene from story.js. Every line lasts as long as its recording, or as long as it takes to read if it has none yet. A tap goes on to the next one
"use strict";
const $=i=>document.getElementById(i),cv=$('stage'),cx=cv.getContext('2d'),TALE=STORY[Object.keys(STORY).find(k=>location.search.slice(1).split('&')[0]===k)||'playdough'];
const START=1.3,GAP=.4,FADE=.9;let sum=START;const BEATS=TALE.lines.map(l=>{const v=TOLD[l.k],d=v?.d??l.d??Math.max(1.3,l.s.length*.062),b={...l,t:sum,d,mouth:v?.mouth||'36251'.repeat(Math.ceil(d*4))};sum+=b.d+(l.hold||GAP);return b}),END=sum;
const part=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),smooth=k=>k*k*(3-2*k),blend=(a,b,k)=>a+(b-a)*k;
let T=0,on=false,ink=1,now=-1,ac=null,bus=null,src=null,last=0,woke=0;const clips={};
// ---------- The picture ----------
// UP: how much higher than the floor lines below everybody is drawn, so that the words do not cover their feet
const UP=32,PLACE={behind:[676,424],front:[604,432],leave:[706,436],can:[652,351]},CAN=[652,430],LIGHT=[452,436],STAND=[330,434],WALL=[800,372];
// Something small, drawn as one dark shape
let shade1=null;function shadowOf(c,x,y,s,f,alpha,face){shade1=shade1||document.createElement('canvas');const v=shade1;if(v.width!==700){v.width=700;v.height=700}const q=v.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.clearRect(0,0,700,700);q.translate(330,640);q.scale(s*2*face,s*2);f(q);q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#2b1d33';q.fillRect(0,0,700,700);c.globalAlpha=alpha;c.drawImage(v,x-165,y-320,350,350);c.globalAlpha=1}
// In the shadow the hat is much bigger, and stands up between the ears
const small=(hat,shadow)=>(c,st,t)=>{c.save();c.scale(.72,.72);upright(c,hat?{...TINY,hat:shadow?(c,r)=>pageAt(c,0,-r*.5,1.75,c=>MAYOR.hat(c,r*.5)):MAYOR.hat}:TINY,st,t);c.restore()};
// Dot, upright. His arms glide from one line to the next. A raised paw is the far one, so it never covers his face, unless the near one holds something. Gives back where his near paw is
const dotNow={};function standing(c,b,t,talk,[x,y]=STAND){el(c,x,y+3,60,10,'#2b1d3344',null);const D=b.dot||{},full=D.letter||b.letter||b.held||b.mail==='held',a=D.aF||[.9,24],lift=a[0]<-.45&&!D.aB&&!full;
  const P={lean:.06,lF:.3,lB:-.3,aB:[1.1,24],...D,aF:[...a],tail:wave(t,2.2,6)};if(D.aB)P.aB=[...D.aB];if(lift){P.aB=[Math.max(-.55,a[0]),44];P.aF=[1.05,24]}
  settle(dotNow,b.k,t,P,11,0);P.hurt=D.hurt;P.happy=D.happy;P.bob=wave(t,2.4,1.2)+(b.who==='Polkadot'?talk*1.6:0);(lift?P.aB:P.aF)[0]+=wave(t,2.6,.08);pageAt(c,x,y,1.75,c=>drawFighter(c,P));const[u,v]=dotPaw(P);return[x+u*1.75,y+v*1.75]}
// His paw again, on top of what he holds
const pawOver=(c,[x,y])=>el(c,x,y,13.5,12.5,'#fff8ea',INK,4.5);
function crawlScene(c,b,i,k,t,talk){const was=TALE.lines[Math.max(0,i-1)],go=smooth(part(k,0,.55)),P=b.pd,Q=was.pd,[x0,y0]=PLACE[Q.at],[x1,y1]=PLACE[P.at],moving=P.at!==Q.at&&k<.55,face=P.dir||(P.at==='leave'?1:-1),x=blend(x0,x1,go),y=blend(y0,y1,go)-(P.at==='can'&&moving?Math.sin(go*3.14)*54:0);
  c.save();c.translate(-SIDE,0);crawlWall(c,560);c.restore();c.save();c.translate(0,-UP);
  // The light on the wall, and his shadow in it
  const scary=b.shadow==='scary'?smooth(part(k,.5,1.3)):was.shadow==='scary'?1-smooth(part(k,0,.4)):0,bigNow=b.shadow==='mayor'?smooth(part(k,.1,1.8)):0;
  c.save();el(c,WALL[0],250,205,165,'#ffe9a3cc',null);c.fillStyle='#fff0a83d';c.beginPath();c.moveTo(LIGHT[0]+30,LIGHT[1]-30);c.lineTo(WALL[0]-130,122);c.lineTo(WALL[0]-60,400);c.lineTo(LIGHT[0]+30,LIGHT[1]-4);c.fill();
  c.beginPath();c.ellipse(WALL[0],250,205,165,0,0,TAU);c.clip();if(scary<1)shadowOf(c,WALL[0]+(x-640)*.5,WALL[1]+28,1.25+bigNow*.75,c=>small(P.hat,1)(c,moving?'walk':P.st||'idle',t),.62*(1-scary),face);if(scary>0){c.globalAlpha=scary;pageAt(c,WALL[0],WALL[1]+40,1.12,c=>bigShadow(c,t));c.globalAlpha=1}c.restore();
  // The can, the flashlight and the two of them
  const mouse=()=>{el(c,x,P.at==='can'&&!moving?y+2:PLACE.front[1]+3,22,5,'#2b1d3344',null);pageAt(c,x,y-(talk&&b.who==='Playdough'?talk*3:0),1,c=>{c.scale(face,1);small(P.hat)(c,moving?'walk':P.st||'idle',t)})},can=()=>{el(c,CAN[0],CAN[1]+3,52,9,'#2b1d3344',null);pageAt(c,...CAN,1.22,doughCan)};
  if(P.at==='behind'){mouse();can()}else{can();mouse()}
  standing(c,b,t,talk);
  flashlight(c,...LIGHT,1);
  // The hat sails over, turning
  if(b.hat==='flies'&&k<b.d+GAP){const h=smooth(part(k,.5,b.d+.25));pageAt(c,blend(STAND[0]+66,PLACE.can[0]-4,h),blend(STAND[1]-160,PLACE.can[1]-66,h)-Math.sin(h*3.14)*70,.9,c=>{c.rotate(h*TAU);c.translate(2,TINY.r*.92);MAYOR.hat(c,TINY.r)})}
  c.restore();
  // Dark corners
  const g=c.createRadialGradient(560,300,200,560,300,680);g.addColorStop(0,'#150f2400');g.addColorStop(1,'#150f24d9');c.fillStyle=g;flood(c)}

// ---------- Grandpa's Shop ----------
// The stool, with three legs that do not agree. down goes from 0 to 1 while it falls apart
function stool(c,t,down){const w=down?0:wave(t,3,.05),leg=(a,b,n)=>pageAt(c,down*[-46,10,58][n],down*[2,6,3][n],1,c=>{c.translate((a+b)/2,-31+down*26);c.rotate(down*[-1.35,1.6,1.25][n]);c.translate(-(a+b)/2,31);curve(c,`M${a}-62L${b} 0`,null,INK,14);curve(c,`M${a}-62L${b} 0`,null,'#c98a52',7)});
  c.save();c.rotate(w);leg(-34,-44,0);leg(-6,2,1);leg(30,40,2);c.translate(0,down*58);c.rotate(-.1+down*.24);rr(c,-52,-78,104,18,6,'#e3b277');c.restore()}
// What is left of the table, and the cup
function table(c){curve(c,'M-96 0L-70-14M84 2L58-12',null,INK,15);curve(c,'M-96 0L-70-14M84 2L58-12',null,'#b9793f',8);poly(c,[[-84,-10],[-6,-34],[2,-20],[-76,4]],'#d9a563');poly(c,[[2,-36],[86,-8],[78,6],[-4,-20]],'#c98d4c');rr(c,-14,-62,26,24,4,'#7fb2e5');curve(c,'M12-56q13 1 9 9t-10 6',null,INK,8);curve(c,'M12-56q13 1 9 9t-10 6',null,'#7fb2e5',3)}
const BENCH={home:[640,438],table:[770,440]};
function shopScene(c,b,i,k,t,talk){const was=TALE.lines[Math.max(0,i-1)],P=b.rat,Q=was.rat,at=p=>BENCH[p.at||'home'],go=smooth(part(k,0,.6)),x=blend(at(Q)[0],at(P)[0],go),moving=(P.at||'')!==(Q.at||'')&&k<.6,down=b.crash?smooth(part(k,b.crash,b.crash+.35)):0;
  c.save();c.translate(-SIDE,0);shopWall(c,900);c.restore();c.save();c.translate(0,-UP);
  el(c,880,442,104,13,'#2b1d3333',null);pageAt(c,880,442,1.1,table);el(c,520,434,64,9,'#2b1d3333',null);pageAt(c,520,434,1.12,c=>stool(c,t,down));
  if(down>0&&k<b.crash+1)for(let n=0;n<5;n++){const a=part(k,b.crash,b.crash+.9);c.globalAlpha=.8*(1-a);el(c,520+(n-2)*(26+a*34),428-a*(16+n%2*18),12+a*16,10+a*12,'#f3dcb5',null)}c.globalAlpha=1;
  standing(c,b,t,talk,[300,440]);el(c,x,443,46,9,'#2b1d3344',null);
  const st=moving?'walk':P.st==='wind'&&k>b.d*.8?'idle':P.st||'idle';pageAt(c,x,440-(b.who==='Carpenter'?talk*3:0),1.42,c=>{c.scale(moving?Math.sign(at(P)[0]-at(Q)[0]):P.dir||-1,1);if(P.sad)c.rotate(.07);carpenter(c,st,t)});c.restore()}
// ---------- Ted's Place, as the sun goes down ----------
const junkOf=[...Array(46)].map((_,i)=>{const h=n=>{const v=Math.sin(i*127.1+n*311.7)*43758.5;return v-Math.floor(v)},row=Math.floor(i/10),w=158-row*33;return{x:-w+(i%10+.2+h(1)*.7)/10*w*2,y:-6-row*42-h(2)*22,r:h(3)*1.6-.8,s:.8+h(4)*.35,k:i%7}}).sort((a,b)=>a.y-b.y);
const JUNK=[c=>hubcap(c),c=>{el(c,0,0,30,30,'#3a3540');el(c,0,0,15,15,'#6d6577',INK,3)},c=>{rr(c,-15,-20,30,40,4,'#c3ccd6');rr(c,-15,-9,30,18,0,'#e0435e',null);rr(c,-15,-20,30,40,4,null)},c=>{for(let i=0;i<5;i++)el(c,0,16-i*9,20,6,null,INK,6);for(let i=0;i<5;i++)el(c,0,16-i*9,20,6,null,'#cfd8e2',2.6)},c=>{rr(c,-48,-7,96,14,3,'#b9793f');curve(c,'M-38 0H34',null,'#8c5a34',2)},c=>{for(const r of[24,15])el(c,0,0,r,r*.8,null,INK,10);for(const r of[24,15])el(c,0,0,r,r*.8,null,'#4f9a58',5)},c=>{rr(c,-26,-22,52,44,6,'#8fb0c8');el(c,0,0,14,14,'#dfe7ee',INK,3)}];
function pile(c){curve(c,'M-196 6C-170-70-120-120-70-182C-40-216 30-222 64-180C116-120 172-76 198 6Z','#7d7288');for(const q of junkOf)at0(c,q.x,q.y,q.r,q.s,JUNK[q.k]);at0(c,14,-214,-.5,1,c=>{curve(c,'M-6 46L6-60M2-18L26-40',null,INK,13);curve(c,'M-6 46L6-60M2-18L26-40',null,'#8b5a37',7)})}
const TARP='M-214 10C-186-76-128-134-78-196C-40-234 38-236 74-192C124-130 186-84 214 10Q170-8 140 12T60 10T-20 12T-100 8T-214 10Z';
function yard(c,t){const g=c.createLinearGradient(0,0,0,360);g.addColorStop(0,'#5b5a92');g.addColorStop(.55,'#e08a7a');g.addColorStop(1,'#ffd08a');c.fillStyle=g;flood(c);el(c,690,318,58,58,'#fff0b8',null);
  curve(c,'M-320 330Q-120 262 90 318T520 300T930 312T1280 286V540H-320Z','#8a6f8e',null);curve(c,'M-320 372Q0 330 300 362T900 350T1280 360V540H-320Z','#8f9a55',INK,4);
  for(let x=-300;x<1280;x+=74){if(x>-40&&x<470)continue;rr(c,x,322,12,62,3,'#a9795a',INK,3)}curve(c,'M470 340H1280M470 362H1280M-320 340H-20M-320 362H-20',null,INK,3);
  // The trailer has seen better days
  c.save();c.translate(214,392);c.rotate(-.022);for(const x of[-120,96])pageAt(c,x,6,1,c=>{el(c,0,0,25,25,'#3a3540');el(c,0,0,11,11,'#b9c4ce',INK,3)});rr(c,-216,-178,432,172,30,'#e8dcc0',INK,5);c.fillStyle='#7fa9a0';c.fillRect(-213,-92,426,30);curve(c,'M-214-92H214M-214-62H214',null,INK,3);rr(c,-216,-178,432,172,30,null,INK,5);
  rr(c,-176,-150,92,50,6,'#ffe07a',INK,4);curve(c,'M-130-150V-100M-176-136q46 12 92 0',null,INK,3);rr(c,98,-150,78,50,6,'#5b6b8c',INK,4);curve(c,'M100-148L174-102M174-148L100-102',null,'#c98d4c',7);rr(c,-28,-152,72,146,6,'#b9793f',INK,4);el(c,32,-76,4,4,'#ffc933',INK,2);curve(c,'M-190-178q30-34 60 0',null,INK,4);for(const[x,y]of[[-60,-34],[70,-30],[190,-44]])el(c,x,y,11,5,'#b9793f99',null);c.restore();
  curve(c,'M-320 408Q100 386 520 404T1280 398V540H-320Z','#b7a566',INK,4);for(let i=0;i<44;i++){const x=-310+(i*173)%1590,y=424+(i*61)%110;curve(c,`M${x} ${y}q3-12 6 0q4-9 7 1`,null,i%2?'#8f9a55':'#97854c',3)}}
// A garden hose, played like a trumpet
function horn(c,t,loud){const q=loud?wave(t,34,2.4):0,d=`M-4-113Q40-72 70-84C104-118 116-44 78-46C44-48 60-108 ${118+q} ${-112+q}`;limb(c,'M40-72Q52-50 76-47',17,'#fffaf0');curve(c,d,null,INK,16);curve(c,d,null,'#4f9a58',10);curve(c,d,null,'#8fd08a',2.6);at0(c,122+q,-114+q,-.55,loud?1.16:1,c=>{curve(c,'M-8-8L34-26V26L-8 8Z','#ffc933');el(c,34,0,8,26,'#c98a1e')});el(c,78,-46,11,10,'#fffaf0');if(loud)for(let n=0;n<3;n++){const a=(t*2.2+n/3)%1;c.globalAlpha=1-a;at0(c,168+a*90,-140-a*52,-.55,1,c=>curve(c,`M0 ${-18-a*40}Q${14+a*18} 0 0 ${18+a*40}`,null,'#fff7c9',7));c.globalAlpha=1}}
function junkScene(c,b,i,k,t,talk){const din=b.hose==='play'&&k<b.d*.8&&!still.matches;yard(c,t);c.save();c.translate(din?wave(t,47,2.5):0,-UP+(din?wave(t,39,2):0));const was=TALE.lines[Math.max(0,i-1)],off=b.tarp==='gone'?1:b.tarp==='off'?smooth(part(k,b.d*.55,b.d*.55+.7)):0;
  // The present
  el(c,870,424,205,16,'#2b1d3344',null);pageAt(c,870,420,1,c=>{if(off>0)pile(c);if(off<1){c.save();c.translate(off*330,-off*170);c.rotate(off*.9);c.globalAlpha=1-off*off;curve(c,TARP,'#4b7fb5',INK,5);curve(c,'M-120-116Q-70-60-96-8M0-214Q14-110-8-4M104-150Q86-80 118-8',null,'#3a6796',4);c.restore();c.globalAlpha=1}});if(off>.9)for(let n=0;n<4;n++)star(c,[730,850,960,1010][n],[260,196,250,330][n]+wave(t+n,3,3),9+wave(t*1.4+n*2,3,3),'#fff7c9',null);
  const buck=[486,430],say=b.who==='Cousin Buck';el(c,buck[0],buck[1]+3,74,12,'#2b1d3344',null);pageAt(c,buck[0],buck[1]-(say?talk*5:0),1.02,c=>{if(say)c.rotate(wave(t,5,.02));CAST.buck.draw(c,t);if(b.hose)horn(c,t,b.hose==='play'&&k<b.d*.8)});
  standing(c,b,t,talk,[262,452]);
  // Lying down, looking up with one eye, or on their feet again
  const one=(who,x,y,now,before,name,z)=>{const up=now==='up'?before==='up'?1:smooth(part(k,.05,.45)):0,mine=b.who===name?talk:0;el(c,x,y+3,58,10,'#2b1d3344',null);if(up<.5)pageAt(c,x,y-mine*2,z,c=>{c.scale(-1,1);possumBoss(who)(c,'end',t);if(now==='peek'&&k>.15){el(c,59,-23,6.5,7,'#fff',INK,2.6);el(c,60,-23,3,4,INK,null)}});else pageAt(c,x,y-mine*4+(1-up)*30,z,c=>{c.scale(-1,1);possumBoss(who)(c,'idle',t)})};
  one('muscle',846,474,b.pal,was.pal,'The other possum',1.02);one('leader',650,484,b.lead,was.lead,'Possum',1.12);c.restore();
  const g=c.createRadialGradient(520,280,300,520,280,820);g.addColorStop(0,'#3a1f4400');g.addColorStop(1,'#3a1f4488');c.fillStyle=g;flood(c)}
// ---------- Royal's gym ----------
const gymWas={};function gymScene(c,b,i,k,t,talk){c.save();c.translate(-SIDE,0);royalWall(c,10420-SIDE,GYM,[],t);c.restore();c.save();c.translate(0,-UP);
  // His class. They have all been hiding from leg day
  for(const[x,y,s,z,o]of[[836,418,'gerbil',1.15,0],[914,436,'guinea',1.35,.9],[800,456,'mouse',1.2,1.8]]){const up=Math.max(0,wave(t*1.1+o,3,14));el(c,x,y+3,38*z,7,'#2b1d3344',null);pageAt(c,x,y,z,c=>{c.scale(-1,1);drawRodent(c,s,{t:t+o,hat:'band'});at0(c,20,-64-up,0,.62,c=>{rr(c,-24,-3,48,6,2,'#c98a52');for(const q of[-26,26])el(c,q,0,12,11,'#b98a4f')})})}
  standing(c,b,t,talk,[300,440]);el(c,650,443,72,12,'#2b1d3344',null);const R=b.roy||{};pageAt(c,650,440,1.62,c=>{c.scale(R.dir||-1,1);buffRabbit(c,R.st||'idle',t,{was:gymWas,happy:b.k==='r6'})});c.restore()}
// ---------- Bessie at home ----------
// Where everybody is: in Dot's basket, out of it, near her, petting her, and at home. [kind, how big, and then x and y for each, and dir]
const BASKET=[404,464],PALS=[['mouse',1.05,{out:[528,482,1],near:[490,492,1],pet:[528,484,1],home:[528,484,1]}],['rat',1.05,{out:[486,448,1],near:[506,446,1],pet:[540,444,1],home:[500,446,1]}],['mouse',.95,{out:[466,512,1],near:[560,512,1],pet:[590,512,1],home:[748,366,-1]}],['rat',.95,{out:[572,452,1],near:[872,468,-1],pet:[838,470,-1],home:[846,474,-1]}],['mouse',.85,{out:[640,506,-1],near:[840,492,-1],pet:[790,512,-1],home:[800,502,-1]}]];
const straw=(c,x,y,w,front)=>{for(let i=0;i<w/5;i++){const a=i*2.4,q=x-w+((i*53)%100)/50*w,Y=y-(front?4:10)-Math.abs(Math.sin(a))*10;curve(c,`M${q} ${Y}l${18+i%4*5} ${i%2?-7:7}`,null,INK,6.5);curve(c,`M${q} ${Y}l${18+i%4*5} ${i%2?-7:7}`,null,i%3?'#f0cb6a':'#dcb04c',3.4)}};
function nestScene(c,b,i,k,t,talk){c.save();coopRoom(c);c.restore();c.save();c.translate(0,-UP);const was=TALE.lines[Math.max(0,i-1)],sitting=x=>x!=='cross'&&x!=='calm',down=blend(+sitting(was.hen),+sitting(b.hen),smooth(part(k,.1,.9))),cross=b.hen==='cross',glad=b.hen==='happy',hen=[672,456];
  el(c,hen[0],hen[1]+4,128,17,'#2b1d3344',null);straw(c,hen[0],hen[1]+2,130);
  // She sinks into the straw, and swells a little with every breath
  const puffed=cross?wave(t,17,.02):0,breath=wave(t,glad?2.2:3,.014);c.save();if(down>.3){c.beginPath();c.rect(-400,-400,1800,426+hen[1]);c.clip()}pageAt(c,hen[0],hen[1]+down*44-(cross?Math.abs(wave(t,8,9)):0),1.32,c=>{c.rotate(puffed+(glad?wave(t,2.2,.018):0));c.scale(1+breath+down*.05,1-breath-down*.05);CAST.bessie.draw(c,t,true)});c.restore();
  if(cross)for(const[x,y,a]of[[520,250,-.4],[820,230,.4],[800,190,.1]])at0(c,x+wave(t+x,9,3),y,a,1,c=>curve(c,'M0-16V6M0 14V16',null,'#e0435e',7));
  const seat=(name,p)=>name==='basket'?[...BASKET,1]:p[2][name];
  const pal=(p,n)=>{const from=seat(was.them,p),to=seat(b.them,p),same=was.them===b.them||i===0,wait=n*.16,g=same?1:smooth(part(k,.15+wait,.95+wait)),moving=g>0&&g<1,hid=b.them==='basket'||(was.them==='basket'&&g===0);if(hid)return;
    const high=to[1]<400||from[1]<400,hop=was.them==='basket'?Math.sin(g*3.14)*64:high?Math.sin(g*3.14)*90:0,x=blend(from[0],to[0],g),y=blend(from[1],to[1],g)-hop,dir=moving?Math.sign(to[0]-from[0])||to[2]:to[2],pets=b.them==='pet'&&!moving,asleep=b.them==='home'&&!moving&&(n===2||n===4);
    if(!high||moving)el(c,x,blend(from[1],to[1],g)+2,32*p[1],6,'#2b1d3333',null);
    pageAt(c,x,y,p[1],c=>{c.scale(dir,1);if(pets)c.rotate(-.05+wave(t+n,5,.04));drawRodent(c,p[0],{t:t+n*.7,walk:moving,sleep:asleep});
      if(pets){const s=wave(t+n*.9,5,9),f=shade(SPECIES[p[0]].color||'#b9a69a',0);limb(c,`M20-24Q32-34 ${44+s*.4} ${-34+s}`,6,f);el(c,44+s*.4,-34+s,5,5,'#f2b8ae',INK,2.4)}})};
  PALS.forEach((p,n)=>{if(n<2||(n===2&&b.them==='home'))pal(p,n)});if(down>0){c.globalAlpha=Math.min(1,down*1.6);curve(c,`M${hen[0]-136} ${hen[1]+26}Q${hen[0]-124} ${hen[1]-14} ${hen[0]-84} ${hen[1]-8}Q${hen[0]} ${hen[1]+12} ${hen[0]+84} ${hen[1]-8}Q${hen[0]+124} ${hen[1]-14} ${hen[0]+136} ${hen[1]+26}Q${hen[0]} ${hen[1]+46} ${hen[0]-136} ${hen[1]+26}Z`,'#e3b64f');straw(c,hen[0]-8,hen[1]+30,116,1);straw(c,hen[0]-4,hen[1]+18,104,1);c.globalAlpha=1}PALS.forEach((p,n)=>{if(n>2||(n===2&&b.them!=='home'))pal(p,n)});
  if(glad)for(let n=0;n<3;n++){const q=(t*.45+n*.34)%1;c.globalAlpha=Math.min(1,(1-q)*2);heart(c,700+n*38+wave(t+n*2,2,7),240-q*78,.9+n*.12);c.globalAlpha=1}
  // The basket they came in
  const eyesIn=b.them==='basket'||(was.them==='basket'&&k<.15);el(c,BASKET[0],BASKET[1]+4,50,9,'#2b1d3344',null);pageAt(c,...BASKET,1,c=>{curve(c,'M-34-40Q0-96 34-40',null,INK,11);curve(c,'M-34-40Q0-96 34-40',null,'#b9793f',5);el(c,0,-40,42,12,'#4a2c26');if(eyesIn)for(const x of[-22,-2,18])bugEyes(c,x,-42+wave(t+x,3,1.5),4,false);curve(c,'M-42-40Q-38 0-26 2H26Q38 0 42-40Q0-24-42-40Z','#d9a05c');curve(c,'M-38-24Q0-8 38-24M-33-10Q0 4 33-10M-20-32L-14 1M0-29V2M20-32L14 1',null,'#8c5a34',3)});
  standing(c,b,t,talk,[288,456]);c.restore();
  const g=c.createRadialGradient(600,300,260,600,300,800);g.addColorStop(0,'#ffcf7a22');g.addColorStop(1,'#4a241f77');c.fillStyle=g;flood(c)}
const BACKDROPS={coop:nestScene,gym:gymScene,crawl:crawlScene,shop:shopScene,junk:junkScene};
function draw(t){const i=Math.max(0,BEATS.findLastIndex(b=>t>=b.t)),b=BEATS[i],k=t-b.t,was=BEATS[Math.max(0,i-1)].cam,m=smooth(part(k,-.1,.6)),[x,y,z]=b.cam.map((v,n)=>blend(was[n],v,m)),drift=1+Math.max(0,k)*.006,Z=z*drift,talk=(+b.mouth[Math.floor(k*20)]||0)/9;
  wholeStage(cx,ink);setView(960+SIDE*2);cx.save();const w=480/Z,X=Math.max(w,Math.min(960-w,x)),h=270/Z,Y=Math.max(h,Math.min(540-h,y));cx.translate(480,270);cx.scale(Z,Z);cx.translate(-X,-Y);(TALE.draw||BACKDROPS[TALE.where])(cx,b,i,Math.max(0,k),t,still.matches?0:talk);cx.restore();
  const dark=Math.max(1-part(t,0,FADE),part(t,END-FADE,END));if(dark>0){cx.fillStyle=`rgba(21,15,36,${dark})`;flood(cx)}}
// ---------- The sound ----------
const running=()=>ac?.state==='running';
// unpacked: every recording of this scene is ready
let unpacked=null;function wake(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(!bus){bus=master(ac);if(mute)bus.gain.value=0;const all=BEATS.filter(b=>TOLD[b.k]).map(b=>ac.decodeAudioData(Uint8Array.from(atob(TOLD[b.k].mp3),c=>c.charCodeAt(0)).buffer).then(d=>{clips[b.k]=d;if(BEATS[now]===b&&!src)speak()},()=>{}));unpacked=Promise.all(all)}return ac.resume()}catch{return Promise.resolve()}}
const quiet=()=>{try{src?.stop()}catch{}src=null};
// The recordings are quieter than the instruments, so they go around the volume knob of the music
let voice=null,effects=null;function speak(){quiet();const b=BEATS[now],from=T-b?.t;if(!b||!on||!running()||!clips[b.k]||from>b.d-.05)return;if(!voice){voice=ac.createGain();voice.connect(ac.destination)}voice.gain.value=mute?0:1;src=ac.createBufferSource();src.buffer=clips[b.k];src.connect(voice);src.start(0,Math.max(0,from))}
// Lines without words
const NOISES={coming:(g,t)=>{cluck(ac,g,t,'coming');cluck(ac,g,t+.75,'love')},peck:(g,t)=>cluck(ac,g,t+.35,'peck',.08),squeak:(g,t)=>{tone(ac,g,t+.15,1500,.09,{type:'sine',v:.06,to:2300});tone(ac,g,t+.32,1900,.16,{type:'sine',v:.06,to:2700})},
  // A hen's purr: a low trill
  purr:(g,t)=>{for(let n=0;n<26;n++)tone(ac,g,t+.1+n*.085,250+(n%9)*5,.07,{v:.045,to:215,cut:900})},
  hose:(g,t)=>{for(const[f,v]of[[98,.16],[147,.08],[196,.05]]){tone(ac,g,t+.1,f*.8,.2,{type:'sawtooth',v,to:f,cut:1500});tone(ac,g,t+.28,f,1.75,{type:'sawtooth',v,to:f*.93,attack:.03,cut:1300})}noise(ac,g,t+.1,1.8,{v:.05,f:500,q:.8});[.55,.85].forEach(q=>noise(ac,g,t+q,.14,{v:.2,f:170,q:1}))}};
// The noises belong to their line: they fade away when somebody taps on to the next one
function chimeIn(b){effects?.gain.setTargetAtTime(0,ac.currentTime,.05);effects=null;if(!running()||mute)return;const t=ac.currentTime+.02,g=effects=ac.createGain();g.connect(bus);if(b.shadow==='scary')tone(ac,g,t+.5,70,1.4,{v:.05,to:58});(TALE.noises?.[b.sound||b.under]||NOISES[b.sound])?.(g,t);if(b.crash>0){noise(ac,g,t+b.crash+.1,.22,{v:.22,f:700,q:.8});[180,140,210].forEach((f,i)=>tone(ac,g,t+b.crash+.14+i*.09,f,.12,{type:'square',v:.04,to:f*.6}))}if(b.tarp==='off'){noise(ac,g,t+b.d*.55,.6,{v:.08,f:900,to:2600,q:.7});[67,71,74,79].forEach((n,i)=>pluck(ac,g,t+b.d*.55+.35+i*.11,n,.05,.6))}if(b.hat==='flies')tone(ac,g,t+.5,320,.7,{type:'sine',v:.03,to:760});if(b.pd?.hat&&!b.shadow)[72,79].forEach((n,i)=>pluck(ac,g,t+i*.09,n,.05));if(b.shadow==='mayor')[60,64,67,72,76,79,84].forEach((n,i)=>pluck(ac,g,t+.3+i*.16,n,.045,.6))}
// ---------- Playing it ----------
const leave=()=>{quiet();if(ac&&effects)effects.gain.setTargetAtTime(0,ac.currentTime,.03);location.href=passOn(TALE.next)};
function show(){const more=T>0;$('veil').hidden=on;$('veil').classList.toggle('loading',starting);$('bar').hidden=!on;const no=refused>1;$('vh').textContent=starting?'Loading…':lost()?'The voices did not load':no?'This device plays no sound':more?'Pawzed':TALE.n;$('start').textContent=lost()?'Try again':no?'Watch without sound':more?'Keep watching':'Watch';if(!on&&!starting)$('start').focus({preventScroll:true})}
// A phone whose sound got stuck needs a new start, and only a touch may begin that
function freshSound(){quiet();try{ac?.close()}catch{}ac=bus=voice=effects=unpacked=null;for(const k in clips)delete clips[k];broken=false}
const unlock=()=>{woke=performance.now();wake().then(()=>{speakers(mute||!running());if(on)speak()})};
// The scene never plays without its voices. It says "Loading…" until all of them are ready and the sound runs, and goes back to its start if the phone still refuses. After the second time the button says that there will be no sound, for a device that has none at all
// visit: goes up when somebody comes back with the Back button, and whatever was still waiting then is forgotten
let starting=false,visit=0,refused=0,broken=false,deaf=false;async function startNow(){if(on||starting)return;if(lost())return location.reload();const v=visit;if(refused>1)deaf=true;if(broken&&!deaf)freshSound();starting=true;show();wake();
  if(!mute&&!deaf){const runs=mayPlay(ac,2000);await atMost(unpacked,20000);const may=await runs;if(v!==visit)return;if(!may){refused++;broken=true;starting=false;return show()}refused=0;if(BEATS.some(b=>TOLD[b.k]&&!clips[b.k])){window.voicesLost=true;starting=false;return show()}}
  starting=false;on=!document.hidden;show();speakers(mute||!running());if(on)speak()}
// The file with the voices did not arrive
const lost=()=>!mute&&window.voicesLost===true;
// Starts by itself where the browser allows sound. Where it does not, the scene waits at its start for a tap
async function autostart(){if(document.hidden||lost())return show();if(mute)return startNow();const v=visit;starting=true;show();wake();const may=await mayPlay(ac);if(v!==visit)return;starting=false;may?startNow():show()}
function halt(){on=false;quiet();ac?.suspend();show()}
function onward(){const b=BEATS.find(b=>b.t>T+.05);T=b?b.t:END}
function said(i){if(i===now)return;now=i;const b=BEATS[i],L=$('line');L.hidden=!b;L.classList.toggle('sr',!!b?.card);quiet();if(!b)return;$('who').textContent=b.who;$('words').textContent=b.s;L.dataset.who=b.who;speak();chimeIn(b)}
$('start').onclick=startNow;for(const i of['skip','coop'])$(i).addEventListener('click',e=>{e.preventDefault();leave()});
$('mute').onclick=()=>{if(!mute&&(!running()||performance.now()-woke<500))return;flipSound();if(bus)bus.gain.value=mute?0:LOUD;if(voice)voice.gain.value=mute?0:1};
// A browser may refuse sound until the first tap. That tap only turns the sound on
addEventListener('pointerup',()=>{if(on&&!running())unlock()},true);
for(const i of['stage','line'])$(i).addEventListener('click',()=>{if(on&&performance.now()-woke>500)onward()});
addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;if(on&&!running())unlock();if(e.target.closest?.('button,a')&&(e.code==='Space'||e.code==='Enter'))return;if(['Escape','KeyP','Space'].includes(e.code)){e.preventDefault();on?halt():startNow()}else if(e.code==='ArrowRight'&&on)onward()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&on)halt()});
// Coming back with the browser's Back button: the scene waits at its start
addEventListener('pageshow',e=>{if(e.persisted){effects?.disconnect();effects=null;visit++;starting=false;on=false;T=0;now=-1;$('line').hidden=true;show()}});
const size=()=>{ink=fitStage(cv)};new ResizeObserver(size).observe(cv);
// The sound's own clock leads while it runs, so that slow phones keep the words and pictures together
// When it stops in the middle, the scene stops too, and waits for a tap
let heard=0,stuck=0;function passed(byScreen){if(mute&&!running()||deaf)return byScreen;const d=running()?ac.currentTime-heard:0;if(ac)heard=ac.currentTime;stuck=d>0||!on?0:stuck+byScreen;if(stuck>.8){stuck=0;if(mute)return byScreen;broken=true;halt();return 0}return Math.min(2,Math.max(0,d))}
function frame(ms){const dt=passed(Math.min(.1,(ms-last)/1000));last=ms;requestAnimationFrame(frame);if(on){T+=dt;if(T>=END){on=false;quiet();draw(END);leave();return}said(BEATS.findLastIndex(b=>T>=b.t))}draw(T)}
size();autostart();requestAnimationFrame(ms=>{last=ms;frame(ms)});
