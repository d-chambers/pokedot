// The last battle: how it looks and sounds. scenes.js says what every part is for. The rules are in rules-finale.js
"use strict";
(()=>{
const L=STAGES.finale,HERE=/[?&]level=finale\b/.test(location.search||'');
// ---------- Playdough fights like Dot, because Dot taught him ----------
// p = one of Dot's poses, from poseOf in characters.js. st = which face he makes, see headOf in bosses.js
function hero(c,p,t,st='idle',o={}){const w=21,r=29,sh=-64,fur=MAYOR.fur,dark=shade(fur,-.2),skin='#eab3a8',low=Math.abs(p.lean)>.6,turn=low?0:p.lean;
  const leg=(x,a,col)=>{const X=x+Math.sin(a)*25,Y=-25+Math.cos(a)*20;limb(c,`M${x}-26Q${x+Math.sin(a)*6+(a>0?5:-3)} ${-14} ${X} ${Y}`,8,col);el(c,X+4,Y,10,5.5,skin)};
  const arm=(x,[a,l],col)=>{const X=x+Math.cos(a)*l*.82,Y=sh+7+Math.sin(a)*l*.82;limb(c,`M${x} ${sh+7}Q${(x+X)/2-Math.sin(a)*5} ${(sh+7+Y)/2+Math.cos(a)*5} ${X} ${Y}`,8,col);el(c,X,Y,6.5,6.5,skin);return[X,Y]};
  c.save();c.translate(0,-(p.bob||0));if(low){c.translate(0,-42);c.rotate(p.lean*.92);c.translate(0,42)}
  leg(-7,p.lB,dark);c.translate(0,-26);c.rotate(turn);c.translate(0,26);
  limb(c,`M-15-20C-42-6-60-26-54 ${-48+(p.tail||0)*.7}S-74 ${-64+(p.tail||0)} -80 ${-54+(p.tail||0)}`,4,skin);arm(-9,p.aB,dark);
  const body=`M${-w*.55} ${sh-6}C${-w*1.12} ${sh+12} ${-w*1.25}-22 ${-w*.72}-14Q0-6 ${w*.72}-14C${w*1.25}-22 ${w*1.12} ${sh+12} ${w*.55} ${sh-6}Z`;curve(c,body,fur);c.save();c.clip(new Path2D(body));el(c,w*.28,-32,w*.72,29,MAYOR.belly,null);c.restore();curve(c,body,null);
  MAYOR.over(c,w,sh);leg(9,p.lF,fur);
  c.save();c.translate(5,sh-r*.96);if(low)c.rotate(-p.lean*.72);if(o.tilt)c.rotate(o.tilt);headOf(c,MAYOR,st,t,p.happy?'happy':0);c.restore();
  const[X,Y]=arm(9,p.aF,fur);
  // Calling everybody: a paper cone, and big words that nobody can hear, except everybody
  if(o.cone)at0(c,X+2,Y-3,-.25,1,c=>{curve(c,'M-6-5L30-19V19L-6 5Z','#fff4dc');curve(c,'M2-2L24-10',null,'#e0435e',4);for(let i=0;i<3;i++)curve(c,`M${42+i*12} ${-13-i*5}Q${50+i*14} 0 ${42+i*12} ${13+i*5}`,null,'#ffe07a',5)});
  if(p.arc){const s=d=>{curve(c,d,null,'#ffffffe6',7);curve(c,d,null,'#ffe07a',3)};
    if(p.arc===1){s('M46-98Q86-74 60-42');s('M36-92Q70-72 49-48')}if(p.arc===2){s('M30-18Q104-48 58-124');s('M26-32Q82-58 46-112')}if(p.arc===3){s('M28-80Q88-58 58-12');s('M24-68Q70-52 48-18')}if(p.arc===5){el(c,0,-44,82,23,null,'#ffffffe6',7);el(c,0,-44,82,23,null,'#ffe07a',3)}if(p.arc===4)for(const y of[-4,10,24])curve(c,`M-42 ${y-26}H-76`,null,'#ffffffb0',4)}
  c.restore()}
const FACES={hurt:'hurt',down:'end',swipe3:'hit',pounce:'hit',leap:'hit',spin:'hit',air:'hit',slide:'hit',net:'hit',swipe1:'wind',swipe2:'wind'};

// ---------- The crowd ----------
const CAPS={mouse:'cap',gerbil:'chef',chipmunk:'straw',hamster:'band',guinea:'lamp'},SIZE={carpenter:.86,chef:.8,chestnut:1.5,royal:.98,epicurus:1.04,luna:.66};
const NAMES={carpenter:'Carpenter',chef:'The mouse chef',chestnut:'Chestnut',royal:'Royal',epicurus:'Epicurus',luna:'Luna'};
// st: idle, walk, hit (charging) or cheer. They stand on 0,0 and face right. Each one is kept by its own memory, so that poses flow
const memory={};function friend(c,k,st,t){const z=SIZE[k]||1.02,go=st==='walk'||st==='hit';c.save();c.scale(z,z);
  if(k==='carpenter')carpenter(c,st,t);else if(k==='chef')upright(c,CHEF,st,t);
  else if(k==='royal')buffRabbit(c,st==='hit'?'charge':st==='cheer'?'flex':st,t,{was:memory.royal||={}});else if(k==='epicurus')raccoon(c,st==='hit'?'push':st,t);
  else if(k==='luna')owl(c,'walk',t);else if(k==='chestnut'){drawRodent(c,'squirrel',{t,walk:go});if(!go)at0(c,34,-13,0,.5,acorn)}
  else drawRodent(c,k,{t,walk:go,hat:CAPS[k]});c.restore()}
const acorn=c=>{el(c,0,3,10,12,'#c98d4c');curve(c,'M-13-3Q0-22 13-3Q0 4-13-3Z','#7a4a2e');curve(c,'M0-13V-19',null,INK,4)};
function palLook(G,p,i,t){const go=Math.abs(p.vx)>.7,q=G.call&&G.call.f<L.CALL&&p.st==='with',hop=!go&&G.locked&&!still.matches&&p.small?Math.max(0,Math.sin(t*5+i*1.7))*9:0,fly=p.k==='luna'?58+wave(t,2,8):0;return{st:q?'hit':go?'walk':G.locked&&!G.boss&&(t+i*1.3)%5<2.2?'cheer':'idle',y:hop+fly}}

// ---------- Ivy's things ----------
const THING={
mug:c=>{curve(c,'M22-30q24 2 18 22t-22 16',null,INK,13);curve(c,'M22-30q24 2 18 22t-22 16',null,'#7fb2e5',6);rr(c,-27,-42,54,60,8,'#7fb2e5',INK,4);c.fillStyle='#fff8ea';c.font='800 11px Grandstander,sans-serif';c.textAlign='center';c.fillText('I HATE',0,-16);c.fillText('MONDAYS',0,-3)},
pencil:c=>{rr(c,-9,-58,18,72,2,'#ffc933',INK,4);poly(c,[[-9,14],[9,14],[0,34]],'#f3dcb5',INK,4);poly(c,[[-3,27],[3,27],[0,34]],INK,null);rr(c,-9,-70,18,14,4,'#ff9fb8',INK,4)},
clock:c=>{for(const k of[-1,1]){el(c,k*17,-42,12,10,'#ffc933');curve(c,`M${k*14} 12l${k*8} 10`,null,INK,7)}el(c,0,-12,30,30,'#e0435e');el(c,0,-12,22,22,'#fff8ea',INK,3);curve(c,'M0-26V-12L9-7',null,INK,4)},
pot:c=>{for(const[a,h]of[[-14,-54],[0,-66],[14,-54]])curve(c,`M0-28Q${a} -44 ${a*1.6} ${h}Q${a*.2} ${h+10} 0-28Z`,'#5f9e45',INK,3);poly(c,[[-26,-28],[26,-28],[18,18],[-18,18]],'#c8683f',INK,4);rr(c,-30,-36,60,14,4,'#d98458',INK,4)},
spoon:c=>{rr(c,-5,-30,10,58,5,'#c3ccd6',INK,4);el(c,0,-46,17,23,'#dfe7ee',INK,4);el(c,0,-47,10,15,'#aeb9c6',null)},
globe:c=>{curve(c,'M-14 20H14M0 20V8',null,INK,8);el(c,0,-18,29,29,'#6fb0d6');curve(c,'M-22-30Q-8-42 0-30T18-30Q22-14 6-10T-6 4Q-24-6-22-30Z','#8fc06a',INK,2.5);curve(c,'M-20-46Q-46-8-10 14',null,'#ffc933',4)}};
// Her front leg, reaching along x from 0,0 to -long. The paw is at the end
const armOfIvy=(c,long,open=1)=>{const f='#a08a6c',dk='#4a3b30';limb(c,`M40 0H${-long+20}`,40,f);for(let x=-long+80;x<30;x+=46)curve(c,`M${x}-20Q${x-9} 0 ${x} 20`,null,dk,9);el(c,-long+14,0,36,29,'#c9b594',INK,4.5);if(open)for(const y of[-17,0,17])poly(c,[[-long-12,y-5],[-long-34,y+3],[-long-11,y+6]],'#fff',INK,2.5);for(const y of[-9,9])curve(c,`M${-long-20} ${y}h16`,null,INK,3.5)};
function vacuum(c,t,st){const on=st!=='dock',b=on?wave(t,40,1.2):0;c.save();c.translate(0,b);curve(c,'M-70-13Q-70-46-34-50H34Q70-46 70-13Q70-3 58-3H-58Q-70-3-70-13Z','#5d6b80',INK,4.5);curve(c,'M-68-17H68',null,'#3f4a5c',7);curve(c,'M-52-38Q-40-45-24-45',null,'#93a3ba',5);rr(c,-15,-61,30,13,5,st==='warn'?'#ffc933':'#e0435e',INK,4);
  // It has a face, and it is asleep unless somebody pushes its button
  if(st==='dock'||st==='off'){for(const x of[-22,16])curve(c,`M${x-8}-29q8 6 16 0`,null,INK,4)}else{const mad=st==='go'||st==='warn';for(const x of[18,44])el(c,x,-31,8,8,mad?'#ff7043':'#8df0b0',INK,3);if(mad)curve(c,'M6-45L25-38M58-45L39-38',null,INK,4.5);else curve(c,'M24-19q7 6 14 0',null,INK,3)}
  c.restore();if(on)for(const x of[-46,0,46])curve(c,`M${x+wave(t+x,30,5)}-2l${wave(t+x,30,9)} 8`,null,INK,3)}

// ---------- The carrier. 0,0 is the bottom of the latch side of its door, and it is 268 wide ----------
// o: work = how far the latch is, open = how far the door is, from 0 (shut) to 1, eye = other eyes for Dot, empty
const MAIN='#3f9a94';
function carrier(c,t,o={}){const top=-226;el(c,128,2,150,14,'#1c163355',null);curve(c,`M52 ${top+6}Q58 ${top-34} 92 ${top-34}H170Q204 ${top-34} 208 ${top+6}`,null,INK,21);curve(c,`M52 ${top+6}Q58 ${top-34} 92 ${top-34}H170Q204 ${top-34} 208 ${top+6}`,null,'#fff1d6',12);
  curve(c,`M-14-112V${top+46}Q-10 ${top} 38 ${top}H220Q264 ${top} 270 ${top+46}V-112Z`,'#fff1d6',INK,5);curve(c,'M-14-116H270V-20Q268 0 246 0H10Q-12 0-14-20Z',MAIN,INK,5);curve(c,'M-10-104H266',null,shade(MAIN,.3),5);for(const y of[-196,-174,-152])rr(c,212,y,40,9,4,'#4a3b57',null);for(const y of[-84,-62,-40])rr(c,212,y,40,9,4,shade(MAIN,-.35),null);
  // Inside, and who is in there
  c.save();c.beginPath();c.roundRect(4,top+24,192,196,[34,34,14,14]);c.fillStyle='#2a2036';c.fill();c.clip();el(c,100,2,120,26,'#6b5a8e',null);if(!o.empty)pageAt(c,100+(o.out||0),4,.92,c=>sitCat(c,polkadot(o.eye?{eye:{iris:'#b5e0a4',w:13.5,h:15.5,pupil:.6,pupilH:.76,...o.eye},...o.more}:{}),t));c.restore();rr(c,4,top+24,192,196,[34,34,14,14],null,INK,6);
  // The door turns around its right side
  const a=(o.open||0)*2.2,k=Math.cos(a);c.save();c.translate(196,0);c.transform(Math.abs(k)<.06?.06:k,-Math.sin(a)*.12,0,1,0,0);c.translate(-196,0);for(let i=0;i<7;i++){const x=16+i*28,d=`M${x} ${top+(i===0||i===6?44:28)}V-8`;curve(c,d,null,INK,9);curve(c,d,null,'#dfe7ee',4.5)}for(const y of[-160,-106,-52]){curve(c,`M4 ${y}H196`,null,INK,9);curve(c,`M4 ${y}H196`,null,'#dfe7ee',4.5)}rr(c,4,top+24,192,196,[34,34,14,14],null,INK,12);rr(c,4,top+24,192,196,[34,34,14,14],null,'#c3ccd6',6);c.restore();
  // Three clips hold it shut
  if(!o.free)for(let i=0;i<3;i++){const y=-160+i*50,done=(o.work||0)>=(i+1)*L.CLIP;at0(c,4,y,done?-1.2:0,1,c=>{rr(c,-17,-11,36,22,6,done?'#b5e0a4':'#ffc933',INK,4);el(c,-7,0,3.5,3.5,INK,null)})}
  // A label
  at0(c,234,-134,.04,1,c=>{rr(c,-28,-12,56,22,4,'#fff8ea',INK,3);c.fillStyle=INK;c.font='800 14px Grandstander,sans-serif';c.textAlign='center';c.fillText('1 CAT',0,4)})}
const coupon=(c,t,k=1)=>{c.save();c.scale(k,k);poly(c,[[-104,-58],[104,-66],[108,54],[-100,62]],'#fff4b8',INK,4);c.setLineDash([9,8]);poly(c,[[-94,-48],[95,-55],[98,45],[-91,52]],null,'#e0435e',3.5);c.setLineDash([]);c.textAlign='center';c.fillStyle='#e0435e';c.font='800 26px Grandstander,sans-serif';c.fillText('THE GROOMER',2,-22);c.fillStyle=INK;c.font='800 16px Grandstander,sans-serif';c.fillText('Wash, comb and a bow',2,4);c.font='800 21px Grandstander,sans-serif';c.fillText('For ONE cat',2,33);c.restore()};
// Ivy's only book. It is turned around, so nobody can read the title
const backwards=c=>{rr(c,-36,-104,72,104,3,'#e9dfc8',INK,4.5);for(let x=-28;x<34;x+=8)curve(c,`M${x}-98V-6`,null,'#c4b699',2);curve(c,'M-39-106V2M39-106V2',null,INK,11);curve(c,'M-39-106V2M39-106V2',null,'#6a3f73',5)};

// ---------- The apartment at night, seen by a mouse ----------
// far = where something on the wall has to be, to stand behind x in the level
const far=x=>x*.92+38,NIGHT={wall:'#4c7280',stripe:'#456878',board:'#aab3cf',floor:'#7f5a50',line:'#5f4240'};
const sofaAt=cam=>{const m=cam+VIEW/2;return mid((m-1560)/200,0,1)*mid((2640-m)/200,0,1)};
function legOf(c,x,w,foot){rr(c,x-w/2,-20,w,FLOOR+14,3,'#8a5a40',INK,5);curve(c,`M${x-w*.24} -10V${FLOOR-26}`,null,'#b07c5a',w*.13);if(foot){el(c,x,FLOOR-8,w*.92,24,'#c6dd55',INK,5);curve(c,`M${x-w*.7} ${FLOOR-20}Q${x} ${FLOOR-2} ${x+w*.75} ${FLOOR-16}`,null,'#fff8ea',4)}}
const TOMES=[['PLATO','#5b7fa8',300],['KANT','#6b8f4e',272],['HOBBES','#7d55c7',290],['MORE','#2f7f74',262],['VOLTAIRE','#c8683f',296],['MILL','#b23a48',276],['I NAP, THEREFORE I AM','#d9a52b',300]];
function wall(c,cam){const a=cam*.92,G1=typeof G==='undefined'?null:G,t=G1?G1.t/60:0,B=FLOOR-112;
  c.fillStyle=NIGHT.wall;c.fillRect(0,0,VIEW,FLOOR);c.fillStyle=NIGHT.stripe;for(let i=Math.floor(a/170);i<=(a+VIEW)/170;i++)c.fillRect(i*170-a,0,80,FLOOR);
  windowBig(c,a);
  // The front door is behind the carrier
  placed([far(5936)],a,460,x=>{rr(c,x-232,-30,464,FLOOR+30,4,'#b3bbd4',INK,6);rr(c,x-204,-30,408,FLOOR+26,3,'#8f4f3c',INK,5);for(const q of[-172,14])rr(c,x+q,-30,158,150,4,'#7d4233',INK,4)});
  // A skirting board as high as a house
  c.fillStyle=NIGHT.board;c.fillRect(0,B,VIEW,112);c.fillStyle='#c5cce2';c.fillRect(0,B,VIEW,13);curve(c,`M0 ${B}H${VIEW}M0 ${B+22}H${VIEW}`,null,INK,3.5);c.fillStyle='#00000018';c.fillRect(0,FLOOR-24,VIEW,20);
  holeAndPlug(c,a);table1(c,a,t);sofa(c,a,t);bookcase1(c,a,t);kitchenCorner(c,a,t);
  placed([far(5270)],a,160,x=>pageAt(c,x,204,.94,c=>{coupon(c,t);el(c,0,-54,8,8,'#e0435e')}));
  // Floor boards, each as wide as a street
  c.fillStyle=NIGHT.floor;c.fillRect(0,FLOOR-6,VIEW,EDGE-FLOOR+6);c.fillStyle='#0000002e';c.fillRect(0,FLOOR-6,VIEW,14);c.strokeStyle=NIGHT.line;c.lineWidth=4;for(let i=Math.floor(cam/230)-2;i<=(cam+VIEW)/230+2;i++)floorLine(c,i*230-cam);
  for(let i=Math.floor(cam/120)-1;i<=(cam+VIEW)/120+1;i++){const z=hash(i+40)*(EDGE-380),x=scatter(cam,i*120+hash(i)*80,z),y=FLOOR+6+z;hash(i+3)>.66?el(c,x,y,8+hash(i)*5,5,hash(i+7)>.5?'#b98a5a':'#d6b98a',INK,2.5):curve(c,`M${x-22} ${y}q20-5 44 0`,null,'#6d4a43',3)}
  // Moonlight
  for(const x0 of[760,2760,4440,5300]){const x=far(x0)-a;if(x>-400&&x<VIEW+200)beam(c,'#cfe0ff24',x,FLOOR-6,90,190,40)}}
function windowBig(c,a){placed([far(5330),far(2740)],a,420,(x,p)=>{rr(c,x-250,-40,500,190,6,'#c5cce2',INK,6);c.save();c.beginPath();c.rect(x-232,-40,464,172);c.clip();c.fillStyle='#232c5c';c.fillRect(x-232,-40,464,172);for(let i=0;i<14;i++)el(c,x-220+hash(i+p)*440,hash(i*3+p)*110,1.8,1.8,'#fff7d6',null);el(c,x-120,74,30,30,'#fff3c4',null);el(c,x-108,68,24,24,'#232c5c',null);
    // The house across the street. Somebody has hung a bonnet out to dry
    if(p>4000){poly(c,[[x+70,72],[x+140,18],[x+210,72]],'#4a2f3f',INK,3);rr(c,x+82,70,116,90,0,'#6a4b5c',INK,3);rr(c,x+122,86,36,34,3,'#ffdf94',INK,3);pageAt(c,x+140,104,.7,c=>bonnet(c))}c.restore();curve(c,`M${x} -40V132`,null,INK,15);curve(c,`M${x} -40V132`,null,'#c5cce2',8);
    rr(c,x-276,132,552,22,5,'#d3d9ea',INK,5);if(p>4000)pageAt(c,x+44,132,.86,backwards)})}
// Where he comes in, and a socket that looks surprised
function holeAndPlug(c,a){placed([far(150)],a,200,x=>{curve(c,`M${x-52} ${FLOOR-4}V${FLOOR-62}Q${x-48} ${FLOOR-112} ${x} ${FLOOR-112}T${x+52} ${FLOOR-62}V${FLOOR-4}Z`,'#1d1528',INK,5);el(c,x-12,FLOOR-52,3.4,4.4,'#ffe79a',null);el(c,x+2,FLOOR-52,3.4,4.4,'#ffe79a',null);at0(c,x,FLOOR-140,-.04,1,c=>board(c,0,0,176,'MIND YOUR HEAD','#c9a274',17))});
  placed([far(560),far(2880)],a,120,x=>{rr(c,x-46,110,92,112,12,'#dfe3ef',INK,5);for(const k of[-17,17])rr(c,x+k-5,140,10,26,3,INK,null);el(c,x,190,9,11,INK,null)});
  // The robot's dock
  placed([far(3230)],a,140,x=>{rr(c,x-82,FLOOR-82,164,80,8,'#4a5266',INK,5);rr(c,x-60,FLOOR-70,120,14,5,'#8df0b0',INK,3);curve(c,`M${x+82} ${FLOOR-30}Q${x+130} ${FLOOR-16} ${x+140} ${FLOOR-120}V120`,null,INK,7)})}
// Under the table: a hanging cloth, chairs in tennis balls, and somebody's tail
function table1(c,a,t){const x0=far(930)-a,x1=far(1660)-a;if(x1<-200||x0>VIEW+200)return;legOf(c,x0,64);legOf(c,x1,64);for(const q of[1080,1190,1420,1530])legOf(c,far(q)-a,34,1);
  const X=far(1305)-a,s=wave(t,2,26),tail=`M${X} 40C${X-8} 120 ${X+s} 150 ${X+s*.6+18} 206`;limb(c,tail,22,'#a08a6c');c.save();c.setLineDash([9,22]);c.lineCap='butt';c.strokeStyle='#4a3b30';c.lineWidth=22;c.stroke(new Path2D(tail));c.restore();
  const drop=[];for(let x=x0-70,i=0;x<x1+70;x+=58,i++){drop.push([x,i]);poly(c,[[x,-20],[x+58,-20],[x+58,92],[x+29,116],[x,92]],i%2?'#d9596b':'#f3e6da',INK,4)}for(const[x,i]of drop)rr(c,x+3,36,52,22,0,i%2?'#f3e6da55':'#d9596b66',null);
  // A toy mouse. Nobody talks about it
  pageAt(c,far(1720)-a+20,FLOOR-3,1.5,c=>{curve(c,'M-34-8C-58-8-60-28-78-22',null,'#c9ced6',4);curve(c,'M-36 0C-40-32 14-38 40-6Q38 0 30 0Z','#8b93a8');el(c,-2,-27,9,9,'#e79ab0');curve(c,'M14-19l8 8m0-8l-8 8',null,INK,3);curve(c,'M-24-6l6-6l6 6l6-6l6 6',null,INK,2)})}
function sofa(c,a,t){const x0=far(1790)-a,x1=far(2440)-a;if(x1<-260||x0>VIEW+260)return;const l=x0-60,w=x1-x0+120;const g=c.createLinearGradient(0,100,0,FLOOR);g.addColorStop(0,'#0d0a1ef2');g.addColorStop(1,'#15102acc');c.fillStyle=g;c.fillRect(l,60,w,FLOOR-62);
  for(let i=0;i<Math.floor(w/88);i++){const x=l+50+i*88;for(let k=0;k<4;k++)el(c,x,134+k*13,17,7,null,'#7d8a97',4)}
  // Everything that was ever lost
  const F=FLOOR-4;at0(c,x0+130,F,.0,1,c=>{curve(c,'M-30-92H12V-36Q14-20 44-18Q64-14 60 0H-6Q-30-2-30-34Z','#e6ecf5',INK,4.5);for(const y of[-78,-62])curve(c,`M-28 ${y}H10`,null,'#e0435e',7);el(c,34,-9,9,6,'#eab3a8',INK,3)});
  for(let i=0;i<5;i++)rr(c,x0+246+i%2*5,F-14-i*13,58,14,6,'#e3b64f',INK,4);at0(c,x0+392,F,-.05,1,c=>{rr(c,-38,-136,64,136,10,'#38314a',INK,5);for(let i=0;i<9;i++)rr(c,-28+i%3*17,-100+(i/3|0)*20,11,12,3,'#8f88b0',null);el(c,-6,-118,8,7,'#e0435e',INK,3)});
  at0(c,x0+500,F-20,.3,1,c=>{for(const[x,y,r]of[[-14,0,15],[10,-10,16],[14,10,13],[-4,12,13]])el(c,x,y,r,r*.9,'#fff3d0',INK,4)});at0(c,x0+580,F-26,.14,1,c=>curve(c,'M-26-26H-8Q-14-44 0-44T8-26H26V-8Q44-14 44 0T26 8V26H-26Z','#6fb0d6',INK,4.5));
  for(const x of[x0-30,x1+30])poly(c,[[x-34,96],[x+34,96],[x+22,FLOOR-4],[x-22,FLOOR-4]],'#6a4433',INK,5);
  rr(c,l-24,-40,w+48,142,16,'#8d4560',INK,6);curve(c,`M${l-4} 84H${l+w+4}`,null,'#c47a92',6);for(let x=l-14;x<l+w+14;x+=15)curve(c,`M${x} 102v26`,null,Math.round(x-l)%2?'#e9b84c':'#d09a35',6)}
function bookcase1(c,a,t){const x0=far(3420)-a,w=TOMES.length*102+66;if(x0+w<-60||x0>VIEW+60)return;rr(c,x0-30,-30,w+60,FLOOR+22,4,'#4e2f26',INK,6);rr(c,x0-46,-30,34,FLOOR+26,3,'#7d5038',INK,5);rr(c,x0+w+4,-30,34,FLOOR+26,3,'#7d5038',INK,5);
  TOMES.forEach(([n,k,h],i)=>{const x=x0+8+i*102+(i>3?58:0),y=FLOOR-14-h;rr(c,x,y,96,h,5,k,INK,5);for(const q of[y+20,FLOOR-44])curve(c,`M${x+6} ${q}h84`,null,'#ffe9ae',4);c.save();c.translate(x+58,y+h/2);c.rotate(-Math.PI/2);c.fillStyle='#fff8ea';c.textAlign='center';c.font=`800 ${n.length>9?20:36}px Grandstander,sans-serif`;c.fillText(n,0,0);c.restore()});
  // Somebody lives between the books, and reads at night
  const X=x0+8+4*102+22;rr(c,X-20,FLOOR-112,46,98,20,'#7a4a2e',INK,4);rr(c,X-7,FLOOR-94,22,24,4,'#ffdf94',INK,3);el(c,X+16,FLOOR-52,3,3,'#ffc933',null);rr(c,x0-30,FLOOR-15,w+60,14,2,'#7d5038',INK,4)}
// The food dispenser is a tower, with kibble all around it
function kitchenCorner(c,a,t){placed([far(4470)],a,240,x=>{rr(c,x-128,-40,256,150,20,'#a9cbd8',INK,6);for(let i=0;i<20;i++)el(c,x-108+(i*47)%216,96-Math.floor(i/5)*26,17,14,i%2?'#a5673a':'#8c5230','#4f2f1f',3);curve(c,`M${x-148} 108H${x+148}L${x+164} ${FLOOR-46}H${x-164}Z`,'#c9d1e0',INK,6);rr(c,x-94,138,188,74,10,'#22313a',INK,5);c.fillStyle='#8df0b0';c.textAlign='center';c.font='800 54px Grandstander,sans-serif';c.fillText('3:07',x,194);curve(c,`M${x-150} ${FLOOR-60}H${x+150}L${x+120} ${FLOOR-4}H${x-120}Z`,'#c93a52',INK,6);c.fillStyle='#fff8ea';c.font='800 32px Grandstander,sans-serif';c.fillText('DOT',x,FLOOR-20)});
  placed([far(4840)],a,240,x=>{for(const[q,h]of[[-1,250],[-.5,330],[.1,360],[.6,320],[1,240]])curve(c,`M${x} ${FLOOR-120}Q${x+q*70} ${FLOOR-120-h*.7} ${x+q*170} ${FLOOR-110-h}Q${x+q*130+26} ${FLOOR-100-h*.4} ${x} ${FLOOR-120}Z`,'#4f8a4a',INK,5);poly(c,[[x-96,FLOOR-128],[x+96,FLOOR-128],[x+70,FLOOR-4],[x-70,FLOOR-4]],'#a5553a',INK,6);rr(c,x-108,FLOOR-150,216,32,6,'#bd6a4a',INK,5)})}

// ---------- What is said, with the words over whoever says it ----------
const SAYS={
finCarpenter:['carpenter','You weren’t going without us, were you?'],finChef:['the-mouse-chef','Nobody saves anybody on an empty stomach!'],finChestnut:['the-stuck-squirrel','I brought my seeds. All of them. For sharing!'],finRoyal:['royal','Rescue day, bro! Nobody skips rescue day.'],finEpicurus:['epicurus','Player two has joined the game.'],finLuna:['luna','Good evening. I have an urgent letter for one cat.'],
finCall1:['playdough','Everybody, now!'],finCall2:['playdough','All together!'],finCall3:['playdough','Charge! Please!'],finNobody:['playdough','Is anybody there? No. All right.'],
finOops:['ivy','Oops.'],finOops2:['ivy','It fell. Everything does.'],finUnder:['ivy','Is somebody under there?'],finButton:['ivy','Oh, look. A button.'],
finRoomy:['polkadot','I’m all right! It’s quite roomy in here.'],finLure:['polkadot','The clips are behind her! Make her jump at you.'],finMeant:['ivy','I meant to do that.'],finBoo:['ivy','Boo.'],finThat:['ivy','Was that you?'],
finClip1:['polkadot','That’s one! You’re doing it!'],finClip2:['polkadot','That’s two! Careful, now she jumps twice.'],finSit:['ivy','Enough jumping. It’s all pointless, anyway. Sit.'],finPhil:['ivy','So you think you’re a philosopher now? Well, let’s see.'],finStand:['polkadot','Answer her, Playdough! Stand under a thought.'],
finQ0:['ivy','In a hundred years, nobody will remember any of this.'],finA00:['playdough','Then tonight doesn’t care about a hundred years, either.'],finA01:['playdough','I’ll write it down. Who has a pencil?'],finA02:['playdough','I will. I never forget a cheese.'],
finR00:['ivy','...Hm. That was almost clever.'],finR01:['ivy','Nobody will read it. Believe me.'],finR02:['ivy','This is not about cheese.'],finC0:['polkadot','Very good, Playdough! That was philosophy!'],
finQ1:['ivy','The strong take what they want. That’s all there is.'],finA10:['playdough','Are you strong enough for the groomer, then?'],finA11:['playdough','I’m strong, too. I lifted a raisin.'],finA12:['playdough','Royal is strong, and he carries my shopping.'],
finR10:['ivy','...Who told you about the groomer?'],finR11:['ivy','Congratulations.'],finR12:['ivy','The rabbit is not the point.'],finC1:['polkadot','It’s only warm water and a comb, Ivy.'],
finQ2:['ivy','In the end, everybody is alone, little mouse.'],finA20:['playdough','So was I. Then a cat came along.'],finA21:['playdough','There are twelve of us. I counted twice.'],finA22:['playdough','I’m never alone. I have a can.'],
finR20:['ivy','...'],finR21:['ivy','And one of you is a raccoon.'],finR22:['ivy','A can.'],finC2:['polkadot','That was me! I’m the cat!'],
finNo:['ivy','No! It stays shut. He goes, and I stay!'],finPull:['playdough','Everybody pull!'],finShaking:['polkadot','Stop, Playdough. Look at her. She’s shaking.'],finDont:['ivy','Please don’t.'],finFine:['ivy','...All right. Open it.']};
const WHO={carpenter:1,royal:1,epicurus:1,luna:1,'the-mouse-chef':'chef','the-stuck-squirrel':'chestnut'};
let line=null,later=[],until=0;
// Is somebody talking? It never counts for longer than the recording, in case a phone stops it
const talking=()=>!!spoken&&!spoken.ended&&!spoken.paused&&(!!remark||G.t<until),lasts=k=>{until=G.t+(BOSS_SAYS[k]?.d||0)*60+90};
// secs: how long the words stay. at = steps from now
const speak=k=>{bossSay(k);lasts(k);const[who,s]=SAYS[k],d=BOSS_SAYS[k]?.d;line={who,s,at:G.t,left:Math.max(110,(d||s.length*.065)*60+45)}},soon=(k,at)=>later.push([G.t+at,k]),
// next = after whoever is talking now. aside = only if nobody is talking
next=k=>talking()?later.push([G.t,k]):speak(k),aside=(k,n,once)=>{if(!talking()&&(!once||every(n,once)))speak(k)};
const perPix=()=>Math.max(18,Math.round(14.5/scale()));
function wrap(c,s,w){const rows=[''];for(const q of s.split(' ')){const r=rows.at(-1),n=r?r+' '+q:q;if(c.measureText(n).width>w&&r)rows.push(q);else rows[rows.length-1]=n}return rows}
// A card with words, x is its middle and y its bottom. to = where its tail points, col = its colour
function card(c,s,x,y,w,o={}){const f=perPix(),rowsAt=f*1.22;c.save();c.font=`700 ${f}px Figtree,sans-serif`;const rows=wrap(c,s,w-26),W=o.fit?Math.min(w,Math.max(...rows.map(r=>c.measureText(r).width))+30):w,H=rows.length*rowsAt+18,X=mid(x,W/2+8,VIEW-W/2-8),Y=Math.max(TOP+(o.top??58)/scale()+H,y),fill=o.fill||'#fff8ea';c.globalAlpha=o.alpha??1;
  rr(c,X-W/2,Y-H,W,H,14,fill,o.line||INK,o.lw||4);if(o.to&&o.to[1]>Y+4){const T=mid(o.to[0],X-W/2+22,X+W/2-22);poly(c,[[T-10,Y-2],[T+10,Y-2],[mid(o.to[0],T-34,T+34),Math.min(o.to[1],Y+30)]],fill,INK,4);c.fillStyle=fill;c.fillRect(T-9,Y-8,18,7)}
  // Beside whoever talks: the tail points to the left
  else if(o.to&&o.to[0]<X-W/2){poly(c,[[X-W/2+2,Y-H/2-9],[X-W/2-20,Y-H/2+12],[X-W/2+2,Y-H/2+9]],fill,INK,4);c.fillStyle=fill;c.fillRect(X-W/2+2,Y-H/2-7,6,14)}
  c.fillStyle=INK;c.textAlign='center';c.textBaseline='middle';rows.forEach((r,i)=>c.fillText(r,X,Y-H+9+rowsAt*(i+.5)+1));c.restore();return{X,Y,H,W}}
const mouthOf=(G,who)=>{const b=G.boss;if(who==='playdough')return[G.cat.x-G.cam,FLOOR+G.cat.z-G.cat.y-128];if(who==='polkadot'&&b)return[b.X+306-G.cam,FLOOR-206];
  if(who==='ivy')return b?[b.x-G.cam+(sits(b)?0:b.face*90),FLOOR+b.z-b.y-(sits(b)?268:222)]:G.paw?[G.paw.side>0?VIEW-150:150,210]:G.vac.st==='warn'?[VIEW/2,170]:[(G.falls.at(-1)?.x??G.cam+VIEW/2)-G.cam,TOP+130/scale()];
  const p=G.pals.find(p=>p.k===(WHO[who]===1?who:WHO[who]));return p?[p.x-G.cam,FLOOR+p.z-(p.k==='luna'?170:p.k==='chestnut'?104:140)]:[VIEW/2,200]};
const sits=b=>['ask','told','shaky','open','end'].includes(b.st);

// ---------- Ivy, and the last fight ----------
const BIG=1.72;
function ivyNow(c,b,t){if(b.st==='shaky'||b.st==='open'||b.st==='end'){c.scale(1.24,1.24);c.translate(b.st==='shaky'?wave(t,38,1.6):0,0);sitCat(c,ivySad(b.st),t);return}
  if(sits(b)){c.scale(1.24,1.24);CAST.ivy.draw(c,t);return}
  c.scale(BIG*b.face,BIG);const st=b.st==='wind'?'wind':b.st==='leap'?'hit':b.st==='pull'?'wind':b.st==='back'||b.st==='stroll'?'walk':'idle';if(b.st==='wind')c.translate(wave(t,26,1.6),0);ivyFight(c,st,t);if(b.st==='rest')for(let i=0;i<2;i++)curve(c,`M${88+i*12} -118q8-10 0-18`,null,'#fffaf0',4)}
// Wide eyes and flat ears. She is only scared
function ivySad(st){const calm=st!=='shaky';return{fur:'#a08a6c',belly:'#c9b594',w:40,hw:43,hh:35,neck:calm?14:4,muzzle:'#efe2cb',nose:'#c9694f',inner:'#d3a08e',whisk:'#ffffff',ear:calm?{tall:32,out:.9}:{tall:15,out:1.16},tail:c=>{const d='M34-10C80 6 88-26 58-32C40-34 30-20 4-8';ropeTail(d,'#a08a6c',14)(c);for(const q of['M62-5L66-17','M76-20L68-26'])curve(c,q,null,'#4a3b30',5)},
  body:c=>{for(const y of[-92,-76,-60,-44,-28])for(const k of[-1,1])curve(c,`M${k*50} ${y}Q${k*36} ${y+7} ${k*24} ${y+1}`,null,'#4a3b30',5)},face:c=>{for(const k of[-1,1]){curve(c,`M${k*6}-36L${k*5}-19M${k*17}-34Q${k*15}-26 ${k*13}-21`,null,'#4a3b30',5);curve(c,`M${k*45}-1L${k*34} 1M${k*44} 12L${k*33} 10`,null,'#4a3b30',4);curve(c,`M${k*12}-19L${k*28}-13`,null,'#4a3b30',4)}},
  eye:{iris:'#e6cf4e',w:14,h:15.5,lid:calm?.2:0,look:calm?-.5:.15,up:calm?-.2:.3,pupil:.66,pupilH:.76},mouth:c=>curve(c,calm?'M0 0Q-3 6-10 4M0 0Q3 6 10 4':'M-9 8Q0 0 9 8',null,INK,3),under:(c,hy)=>collar('#2f7d4c',c=>{curve(c,'M0-4C-15-2-12 12 0 20C12 12 15-2 0-4Z','#6fcf7f');curve(c,'M0 0V15',null,'#2f7d4c',2)})(c,hy)}}
const ring=(c,x,y,rx,ry,k,col)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,-Math.PI/2,-Math.PI/2+TAU*mid(k,0,1));c.strokeStyle=INK;c.lineWidth=11;c.stroke();c.strokeStyle=col;c.lineWidth=6;c.stroke()};
const arrowAt=(c,x,y,t,col='#ffc933')=>{const b=y+wave(t,5,6);poly(c,[[x-15,b],[x+15,b],[x,b+21]],col,INK,4)};
function bossItems(G,t,add){const b=G.boss,X=b.X-G.cam,l=L.latchOf(b),[lx,ly]=at(l.x,l.z),shaky=['shaky','open','end'].includes(b.st),go=b.st==='open'?mid(b.f/70,0,1):b.st==='end'||G.love>=LOVE?1:0,swing=b.open/100*.42+go*.95;
  add(l.z-9,()=>{cx.save();cx.translate(X+206,FLOOR+l.z-8);carrier(cx,t,{work:b.work,open:G.love>1?Math.min(1,swing):0,free:G.love>1,eye:shaky?{look:-.7,up:-.1,lid:.12}:b.st==='rest'||b.st==='back'?{look:-.4,up:.2}:{look:-.7,up:0}});cx.restore()});
  if(!G.love){const free=L.away(b);if(free)add(l.z-8,()=>{ring(cx,lx+6,ly-168+Math.floor(b.work/L.CLIP)*50,30,30,b.work%L.CLIP/L.CLIP,'#b5e0a4');arrowAt(cx,lx+6,ly-262,t,'#b5e0a4')});add(-1,()=>el(cx,lx,ly,70,24*Math.sqrt(DEPTH/130),free?'#b5e0a455':'#1c163322',free?'#b5e0a4':null,4))}
  if(b.st==='wind'||b.st==='leap'){const[x,y]=at(b.tx,b.tz),k=b.st==='leap'?1:b.f/(b.quick?34:52);add(-1,()=>{el(cx,x,y,96,29,'#e0435e44','#e0435e',4);el(cx,x,y,96*k,29*k,'#1d121866',null)})}
  if(b.st==='pull'||b.st==='shaky'){const y=FLOOR+L.ropeZ(),hx=X+206+190*(1-Math.cos(swing*2.2));add(L.ropeZ()-7,()=>{const d=`M${hx+8} ${FLOOR+l.z-70}Q${X+150} ${y-44} ${X+100} ${y-46}T${X-330} ${y-40+(b.st==='pull'?wave(t,9,3):8)}`;curve(cx,d,null,INK,13);curve(cx,d,null,'#e6cf9c',7)});
    if(b.st==='pull')add(L.ropeZ()+1,()=>{rr(cx,X-94,TOP+118,200,20,9,'#fff8ea',INK,4);rr(cx,X-90,TOP+122,Math.max(8,192*b.open/70),12,6,'#b5e0a4',null)})}
  if(b.st==='shaky'){const[x,y]=at(b.X+44,DEPTH*.34);add(-1,()=>{el(cx,x,y+6,84,30,'#ffe07a44','#ffe07a',4)});add(200,()=>{if(b.f>90){ring(cx,x,y+6,84,30,b.calm/L.CALM,'#ff9fb8');if(!b.calm)arrowAt(cx,x,y-150,t)}})}
  add(b.z,()=>{const[x,y]=at(b.x,b.z,b.y);shadow(b.x,b.z,sits(b)?76:118,b.y);cx.save();cx.translate(x+(b.ear?wave(t,40,2):0),y);ivyNow(cx,b,t);cx.restore();if(b.st==='wind')alarm(x+b.face*95,y-236);if(b.st==='end'||b.st==='open'&&b.f>60)heart(cx,x-34,y-262+wave(t,2.4,4),1.2)});
  if(b.st==='ask'||b.st==='told')thoughts(G,b,t,add)}
// Three thoughts hang in the air. Stand under one, or swipe at it
function thoughts(G,b,t,add){const w=Math.min(250,L.gapOf()-10),y=FLOOR-108;for(let i=0;i<3;i++){const n=b.order[i],x=L.thoughtX(b,i)-G.cam,gone=b.out.includes(n),mine=b.st==='told'&&b.spot===i,on=b.st==='ask'&&b.on===i;if(gone||b.st==='told'&&!mine||b.st==='ask'&&b.f<50)continue;if(mine&&b.f>120)continue;const k=mine?0:mid((b.f-50-i*8)/12,0,1);if(!k&&!mine)continue;
    add(-.5,()=>{const[,py]=at(0,DEPTH*.55);el(cx,x,py,w*.36,24,on?'#fff3c488':'#fff8ea2e',on?'#ffc933':'#fff8ea88',4);if(on)ring(cx,x,py,w*.36,24,b.hold/L.HOLD,'#ffc933')});
    // Nobody has moved for a while, so arrows show where to stand
    if(b.st==='ask'&&b.f>420&&b.on<0)add(290,()=>arrowAt(cx,x,at(0,DEPTH*.55)[1]-40,t+i*.3));
    if(!mine)add(300,()=>{const q=card(cx,SAYS['finA'+b.q+n][1],x,y-26+wave(t+i,2,4)-(on?8:0),w,{fill:on?'#fff3b0':'#fffdf6',alpha:k,lw:on?6:4});for(const[a,r]of[[16,8],[34,5]])el(cx,x,q.Y+a,r,r*.85,'#fffdf6',INK,3.5)})}}

// ---------- Sounds, and what they say about it ----------
const FIRST={mug:'finOops',pencil:'finOops2'},every=(n,k)=>{const d=G.told||={};if(d[k]!==undefined&&G.t-d[k]<n)return false;d[k]=G.t;return true};
const hear={
ouch:e=>{pop(e,'EEP!','#ff9fb8');shakeT=9;squeal()},flee:e=>{pop(e,'SHOO!','#d9e36b');beep(500,1300,.16,'triangle',.05)},
friend:e=>{burst(e,16,'#ffe07a',{star:1});next({carpenter:'finCarpenter',chef:'finChef',chestnut:'finChestnut',royal:'finRoyal',epicurus:'finEpicurus',luna:'finLuna'}[e.s]);[523,659,784].forEach((f,i)=>beep(f,f,.13,'square',.05,i*.09));if(e.s==='carpenter')tell(`${touchy?'Tap the megaphone':'Press L'}, and everybody charges!`,520)},
call:e=>{pop(e,['EVERYBODY!','ALL TOGETHER!','CHARGE! PLEASE!'][e.n%3],'#ffc933',1);if(!talking()){const k='finCall'+(e.n%3+1);bossSay(k);lasts(k)}shakeT=8;[392,523,659].forEach((f,i)=>beep(f,f*1.05,.16,'square',.06,i*.07))},
nobody:()=>{aside('finNobody',400,'nobody');beep(300,200,.2,'triangle',.05)},notyet:e=>{pop(e,'Catching breath...','#c4ecf2');beep(220,170,.1,'square',.03)},ready:()=>beep(880,1180,.12,'sine',.06),
cookie:e=>{pop(e,'Cookie! +'+e.n,'#b5e0a4');beep(440,880,.25,'sine',.07)},acorn:e=>{burst(e,5,'#c98d4c');beep(700,260,.08,'square',.05)},swoop:e=>{burst(e,10,'#ecd2a4');beep(900,200,.25,'triangle',.08)},
fluff:e=>{burst(e,18,'#b7b2c6');pop(e,'POOF!','#dcd8e8',1);hissOut(.16)},
shove:()=>{const k=FIRST[G.falls.at(-1)?.k];if(k&&!G.boss&&!G.shoved?.[k]&&!talking()){(G.shoved||={})[k]=1;speak(k)}beep(700,500,.1,'sine',.05)},
crash:e=>{shakeT=11;burst(e,12,{mug:'#7fb2e5',pencil:'#ffc933',clock:'#e0435e',pot:'#c8683f',spoon:'#dfe7ee',globe:'#6fb0d6'}[e.s]);beep(1200,300,.12,'square',.06);beep(110,40,.2,'triangle',.16)},
eyes:()=>{aside('finUnder',1500,'under');beep(80,110,.6,'sawtooth',.05)},reach:()=>{shakeT=6;beep(300,90,.2,'sawtooth',.07)},
button:()=>{aside('finButton',1e9,'button');[1200,900].forEach((f,i)=>beep(f,f,.08,'square',.05,i*.12));tell('Out of the red lane! Or jump over it.',130)},vroom:()=>{beep(90,140,1.6,'sawtooth',.06);beep(180,220,1.6,'sawtooth',.03)},
spring:()=>beep(200,700,.2,'sawtooth',.05),pounced:e=>{shakeT=13;burst(e,14,'#d6b98a');beep(100,35,.24,'triangle',.18)},missed:e=>{if(e.near){tell('She is still in the way! Make her jump further.',200);return}aside(e.got?'finBoo':'finMeant',700,'missed');tell('Quick! To the clips, everybody!',200)},
pry:e=>{burst(e,2,'#ffe07a',{star:1});beep(500+Math.random()*200,300,.06,'square',.035)},nothing:e=>{pop(e,'...','#c9b594');aside('finThat',600,'nothing');beep(260,220,.08,'square',.04)},
clip:e=>{pop(e,'CLICK!','#b5e0a4',1);burst(e,14,'#ffe07a',{star:1});[700,1000,1400].forEach((f,i)=>beep(f,f,.09,'square',.05,i*.07));later=[];next(['','finClip1','finClip2','finSit'][e.n]);if(e.n===3){tell('',0);soon('finPhil',230);soon('finStand',430)}},
ask:e=>{later=[];tell('',0);speak('finQ'+e.q);line.left=1e9},answer:e=>{speak(`finA${e.q}${e.i}`);beep(500,760,.12,'triangle',.07)},reply:e=>{speak(`finR${e.q}${e.i}`);if(!e.i){[523,659,784].forEach((f,i)=>beep(f,f,.18,'sine',.06,i*.1))}else beep(260,190,.25,'triangle',.06)},cheer:e=>speak('finC'+e.q),
pull:()=>{speak('finNo');soon('finPull',250);later.push([G.t+250,()=>tell(`Pull! Swipe, or ${touchy?'tap the megaphone':'press L'}.`,420)])},shaky:()=>{speak('finShaking');later=[[G.t+230,()=>tell('Go and stand beside her. No swiping.',1e9)]];tell('',0);beep(400,200,.5,'sine',.05)},dont:e=>{aside('finDont');beep(300,200,.3,'sine',.06)},
opens:()=>{tell('',0);speak('finFine');[392,494,587,784].forEach((f,i)=>beep(f,f,.3,'sine',.06,.6+i*.16))}};

SCENES.finale={after:'ending',n:'The last battle',blurb:'Dot is shut in the cat carrier. This time you are Playdough, and somebody has to get him out.',alt:'Playdough, a tiny mouse, in a huge apartment at night',wall,crate:'#d9a874',
lost:G=>['Playdough needs a moment','Nobody gets left behind. '+(G.mode==='hard'?'They start the whole battle again.':'They all start again at the same fight.')],won:()=>['The door is open!','Nobody was caught tonight. One cat was rescued.'],
hero:(c,k,t,p,G)=>{c.scale(.9,.9);hero(c,p,t,G.over==='won'?'idle':FACES[k.st]||'idle',{cone:k.st==='net'})},
tips:touch=>['Ants! They’re as big as you are. Do it the way Dot does.','Cats push things off tables. Keep away from the shadows!','Dust bunnies! They fall apart in two. And something is watching...','',`Books, pencils, clocks! When you see one shadow, run.`,'Nearly there. Call everybody as often as you can!',''],
goal:G=>G.boss&&!G.love?'Make Ivy jump at you. Then run to the clips!':'',
back(c,G,t){if(HERE)dress(G);const v=G.vac,x=v.x-G.cam;
  // It snores in its dock
  if(v.st==='dock'&&x>-120&&x<VIEW+120){pageAt(c,x,FLOOR+v.z,1.05,c=>vacuum(c,t,'dock'));c.fillStyle='#fff8ea';c.font='800 24px Grandstander,sans-serif';for(let i=0;i<3;i++){const k=still.matches?i/3:(t*.4+i/3)%1;c.globalAlpha=1-k;c.fillText('z',x+20+k*30,FLOOR-70-k*60)}c.globalAlpha=1}
  if(v.st==='warn'){const y=FLOOR+v.z;c.fillStyle=v.f%20<10?'#e0435e66':'#e0435e2e';c.fillRect(0,y-27,VIEW,54);c.fillStyle='#fff8ea';for(let i=0;i<6;i++){const X=VIEW*(i+.5)/6,d=v.dir;poly(c,[[X-16*d,y-11],[X+10*d,y],[X-16*d,y+11]],'#fff8ea99',null)}}
  const p=G.paw;if(p){const y=FLOOR+p.z,w=L.pawReach(),x0=p.side>0?VIEW-w:0,ex=p.side>0?VIEW-90:90,open=mid(p.f/14,0,1)*mid((L.PAW_IN+46-p.f)/12,0,1);c.fillStyle=p.f%20<10&&p.f<L.PAW_IN?'#e0435e66':'#e0435e2e';c.fillRect(x0,y-27,w,54);
    // If you stare into the abyss... (Nietzsche, Beyond Good and Evil, 146)
    for(const k of[-1,1]){el(c,ex+k*34,250,25,25*open,'#ffd83d',INK,4);if(open>.4)el(c,ex+k*34-p.side*7,250,7,19*open,INK,null)}}},
items(G,t,add){G.pals.forEach((p,i)=>{const q=palLook(G,p,i,t),[x,y]=at(p.x,p.z,q.y);if(x<-140||x>VIEW+140)return;add(p.z,()=>{shadow(p.x,p.z,p.small?30:42,q.y);cx.save();cx.translate(x,y);const s=near(p.z);cx.scale(s*p.face,s);friend(cx,p.k,q.st,t+i*.37);cx.restore()})});
  // How soon he can call them again: a ring around his feet, and it glows when they are ready
  if(G.pals.length&&!G.think&&!G.over&&!(G.boss&&['ask','told','shaky','open','end'].includes(G.boss.st))){const k=G.cat,[x,y]=at(k.x,k.z),q=1-G.wait/L.CALL_WAIT;add(-.8,()=>{el(cx,x,y+1,46,15,q>=1?'#ffe07a55':null,'#1c163355',5);cx.beginPath();cx.ellipse(x,y+1,46,15,0,-Math.PI/2,-Math.PI/2+TAU*q);cx.strokeStyle=q>=1?'#ffe07a':'#ffe07a99';cx.lineWidth=q>=1?6:4;cx.stroke()})}
  for(const o of G.falls){const[x,y]=at(o.x,o.z),k=Math.min(1,o.f/L.FALL),down=o.f>=L.FALL,h=down?0:o.f<26?0:0,u=mid((o.f-24)/(L.FALL-24),0,1);if(!down)add(-1,()=>{el(cx,x,y,56,21,'#e0435e44','#e0435e',4);el(cx,x,y,56*k,21*k,'#1d121877',null)});
    // It slides over the edge first, and then it falls
    add(o.z+.4,()=>{const top=TOP+60,Y=down?y-10:top+(y-10-top)*u*u-(o.f<24?46:0)+Math.min(o.f,24)/24*(o.f<24?46:0),fade=down?mid((L.FALL+34-o.f)/16,0,1):1;cx.globalAlpha=fade;at0(cx,x+(o.f<24?(24-o.f)*1.4:0),Y,down?.5:u*u*2.4+(o.f<24?-.12:0),1.25,THING[o.k]);cx.globalAlpha=1;if(o.f<34)at0(cx,x+58+(o.f<24?(24-o.f)*1.4:(o.f-24)*3),TOP+4,-1.12,1,c=>armOfIvy(c,60,0))})}
  const p=G.paw;if(p){const k=L.pawOut(p),[,y]=at(0,p.z);if(k>0)add(p.z+.3,()=>{cx.save();cx.translate(p.side>0?VIEW:0,y-22);cx.scale(p.side,1);el(cx,-L.pawReach()*k*.5,24,L.pawReach()*k*.5,13,'#1c163355',null);armOfIvy(cx,L.pawReach()*k);cx.restore()})}
  const v=G.vac;if(!['dock','off','warn'].includes(v.st)&&(v.st!=='friend'||G.pals.some(p=>p.k==='epicurus')))add(v.z-.2,()=>{const[x,y]=at(v.x,v.z);shadow(v.x,v.z,74);cx.save();cx.translate(x,y);cx.scale((v.st==='friend'?.8:1.05)*(v.dir||1),v.st==='friend'?.8:1.05);vacuum(cx,t,v.st);cx.restore()});
  if(G.boss)bossItems(G,t,add)},
over(c,G,t){const k=G.cat,[x,y]=at(k.x,k.z,k.y),s=G.boss?.18:.3+sofaAt(G.cam)*.28,g=c.createRadialGradient(x,y-50,210,x,y-50,VIEW*.72);g.addColorStop(0,'#10133a00');g.addColorStop(1,`rgba(16,19,58,${s})`);c.fillStyle=g;c.fillRect(-20,TOP-20,VIEW+40,EDGE-TOP+40);
  // Dot calls out of the carrier when the fight with Ivy starts
  if(G.boss&&!G.love&&!G.think&&!G.hallo){G.hallo=1;later=[[G.t+20,'finRoomy'],[G.t+190,'finLure']]}
  if(mode==='play'&&later.length&&later[0][0]<=G.t&&!(typeof later[0][1]==='string'&&talking())){const q=later.shift()[1];typeof q==='string'?speak(q):q()}if(!line||G.think||G.over)return;const old=G.t-line.at;if(old>line.left||old<0){line=null;return}
  const m=mouthOf(G,line.who),ask=G.boss?.st==='ask',a=mid(Math.min(old/6,(line.left-old)/12),0,1);card(c,line.s,ask?m[0]+200:m[0],m[1]-(ask?20:0),Math.max(230,(ask?270:250)/scale()),{fit:1,to:m,alpha:a})},
talking:()=>talking()||later.some(q=>typeof q[1]==='string'),shouts:SAYS,hear,barkWho:'playdough',
barks:['Everything is so big.','Be brave. Be brave. Be brave.'],
// Playdough's own small remarks. In this level they are used in place of Dot's, see dress()
foeBarks:{pagain:['All right. Once more.'],plow:['I’m running out of brave.'],pidle:['Dot would say he’s thinking.','What would Dot do? Nap. No.'],pouch:['Ow! My good ear!','I’m small, not invisible!'],pgo:['That worked? That worked!','This way, everybody!'],pmilk:['Milk! It’s a whole pond.'],prush:['More of them?'],pspider:['Eight legs, and I came up to its knee.'],psnake:['Please be a shoelace. Please be a shoelace.'],pbig:['That is a very big spider.'],pfluff:['A bunny! No. Dust.']},
talks:[
[{who:'Ivy',v:'finJob',s:'Prince had one job. Keep Dot busy. I have to do everything myself.',art:(c,t)=>{c.fillStyle='#39476f';c.fillRect(-280,-140,560,290);pageAt(c,0,122,1.1,c=>CAST.ivy.draw(c,t))}},
 {who:'Ivy',v:'finCoupon',s:'One coupon for the groomer. One cat. And it won’t be me.',art:(c,t)=>{c.fillStyle='#39476f';c.fillRect(-280,-140,560,290);pageAt(c,-128,122,1.1,c=>CAST.ivy.draw(c,t));at0(c,118,-14,.05+wave(t,1.6,.03),1.12,c=>coupon(c,t))}},
 // His town, behind her
 {who:'Ivy',v:'finChance',s:'Maybe Prince didn’t pull it off. But with Dot gone tonight, his city stands no chance against me.',art:(c,t)=>{c.fillStyle='#39476f';c.fillRect(-280,-140,560,290);el(c,-196,-92,24,24,'#fff3c4',null);el(c,-186,-97,20,20,'#39476f',null);curve(c,'M-280 84Q-140 52 0 78T280 70V160H-280Z','#2f4a52',INK,4);at0(c,-128,100,0,1,c=>{rr(c,-62,-70,124,70,4,'#a4493d',INK,5);poly(c,[[-78,-66],[0,-122],[78,-66]],'#6a3a34',INK,5);for(const x of[-30,30])rr(c,x-13,-52,26,24,3,'#ffdf94',INK,3.5);curve(c,'M-10 0V-22Q0-34 10-22V0Z','#3a2433',INK,3.5)});pageAt(c,148,124,1.24,c=>{c.scale(-1,1);ivyFight(c,'wind',t)})}},
 {who:'Ivy',v:'finTasty',s:'It will be so quiet in there. And so tasty.',art:(c,t)=>{c.fillStyle='#39476f';c.fillRect(-280,-140,560,290);pageAt(c,-240,112,.86,c=>carrier(c,t,{eye:{look:.6,up:.2}}));pageAt(c,136,120,1.1,c=>{c.scale(-1,1);ivyFight(c,'wind',t)})}},
 {who:'Playdough',v:'finGo',s:'I never wanted to lead. But somebody has to go and get Dot.',art:(c,t)=>{c.fillStyle='#4c7280';c.fillRect(-280,-140,560,290);c.fillStyle='#aab3cf';c.fillRect(-280,-40,560,146);c.fillStyle='#7f5a50';c.fillRect(-280,104,560,50);curve(c,'M-190 104V20Q-186-34-130-34T-70 20V104Z','#1d1528',INK,5);rr(c,150,-150,64,254,3,'#8a5a40',INK,5);el(c,182,98,60,22,'#c6dd55',INK,5);pageAt(c,-20,112,.62,c=>hero(c,poseOf({st:'idle',f:0},t),t,'idle'));for(const x of[-146,-122])el(c,x,40,3,4,'#ffe79a',null)}}],
[{who:'Ivy',v:'finRun',s:'Look at you all. You could have run away.',art:(c,t)=>{nightPic(c);pageAt(c,-20,106,1.3,c=>ivyFight(c,'idle',t))}},
 {who:'Playdough',v:'finThought',s:'We thought about it. Then we thought about Dot.',art:(c,t)=>{crowdPic(c,t);pageAt(c,30,118,1.05,c=>hero(c,poseOf({st:'idle',f:0},t),t,'idle'))}},
 {who:'Ivy',v:'finAfraid',s:'I’m a cat. You’re supposed to be afraid of me.',art:(c,t)=>{nightPic(c);pageAt(c,-60,108,1.42,c=>ivyFight(c,'wind',t));pageAt(c,222,106,.42,c=>{c.scale(-1,1);hero(c,poseOf({st:'idle',f:0},t),t,'idle')})}},
 {who:'Playdough',v:'finLove',s:'We are. We came anyway, to save Dot. He’s our teacher, and we love him.',art:(c,t)=>{crowdPic(c,t);pageAt(c,30,118,1.05,c=>hero(c,{...poseOf({st:'idle',f:0},t),aF:[-.5,34]},t,'idle'));heart(c,96,-70+wave(t,2.4,4),1.5)}}],
[{who:'Polkadot',v:'finCame',s:'You came. All of you.',art:(c,t)=>{nightPic(c);pageAt(c,0,116,1.12,c=>sitCat(c,polkadot({eye:{iris:'#b5e0a4',w:15,h:17.5,pupil:.76,pupilH:.84,up:-.2}}),t))}},
 {who:'Playdough',v:'finMissed',s:'Of course we came. You missed class.',art:(c,t)=>{crowdPic(c,t);pageAt(c,30,118,1.05,c=>hero(c,{...poseOf({st:'idle',f:0},t),happy:1},t,'idle'))}},
 {who:'Polkadot',v:'finWho',s:'Who taught it?',art:(c,t)=>{nightPic(c);pageAt(c,0,116,1.12,c=>sitCat(c,polkadot(),t))}},
 {who:'Playdough',v:'finMe',s:'I did. It was awful. Please come back.',art:(c,t)=>{nightPic(c);pageAt(c,-126,104,1.35,c=>rr(c,-54,-98,108,66,4,'#2f6b57',INK,5));c.fillStyle='#fff8ea';c.font='800 21px Grandstander,sans-serif';c.textAlign='center';c.fillText('PLATO =',-126,12);c.fillText('CHEESE?',-126,38);pageAt(c,56,114,1.15,c=>hero(c,{...poseOf({st:'idle',f:0},t),aF:[-2.6,30]},t,'idle'))}}]]};
const nightPic=c=>{c.fillStyle='#4c7280';c.fillRect(-280,-140,560,290);c.fillStyle='#7f5a50';c.fillRect(-280,96,560,60)};
const crowdPic=(c,t)=>{nightPic(c);[['royal',-196,.8],['epicurus',178,.8],['carpenter',-112,.82],['chef',108,.82]].forEach(([k,x,z],i)=>pageAt(c,x,104,z,c=>{if(x>0)c.scale(-1,1);friend(c,k,'idle',t+i)}));[['mouse',-150],['hamster',-60],['chestnut',222]].forEach(([k,x],i)=>pageAt(c,x,124,.9,c=>{if(x>0)c.scale(-1,1);friend(c,k,'idle',t+i)}))};
// ---------- Dust bunnies ----------
const fluffy=(c,f,t,walk,r,ears)=>{const h=walk?Math.abs(wave(t,8,9)):0,wind=f.st==='wind';c.save();c.translate(0,-r-h);if(ears)for(const k of[-1,1])at0(c,k*r*.36-4,-r*.7,k*.2+wave(t+k,3,.07)-(walk?.2:0),1,c=>el(c,0,-r*.5,r*.2,r*.58,'#a9a3ba',INK,3));const p=[];for(let i=0;i<22;i++){const a=i*TAU/22,q=r*(i%2?1.02:.86)+wave(t+i*2,3,1.3);p.push([Math.cos(a)*q*1.08,Math.sin(a)*q])}poly(c,p,'#b7b2c6',INK,3.4);for(const[x,y,a]of[[-.4,-.3,.4],[.1,.5,2],[-.5,.35,1]])curve(c,`M${x*r} ${y*r}q${r*.2} ${-r*.2} ${r*.34} ${a}`,null,'#8d87a3',3);
  if(f.st==='hurt'||f.st==='fall'||f.st==='flee')curve(c,`M${r*.1} ${-r*.3}l${r*.24} ${r*.2}l${-r*.24} ${r*.2}M${r*.75} ${-r*.3}l${-r*.2} ${r*.2}l${r*.2} ${r*.2}`,null,INK,3);else bugEyes(c,r*.36,-r*.12,r*.2);if(wind){el(c,r*.44,r*.38,r*.2,r*.16,'#5a4a68',INK,2.6)}c.restore()};
FOE_ART.fluff=(c,f,t,walk)=>fluffy(c,f,t,walk,25,1);FOE_ART.mote=(c,f,t,walk)=>fluffy(c,f,t,walk,19,1);

// ---------- The page itself is about somebody else today ----------
if(HERE&&document.getElementById('count')){const q=s=>document.querySelector(s),horn='<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><path d="M6 19h9L36 8v32L15 29H6Z"/><path d="M14 30l3 11h6l-3-9" /><path d="M41 18q4 6 0 12" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/></svg>';
  q('#hud .me b').textContent='Playdough';q('#count').innerHTML='Friends <b id="pals">0</b><span id="caught" hidden></span>'+q('#scrap').outerHTML;const b=q('[data-k=net]');b.innerHTML=horn;b.setAttribute('aria-label','Call everybody');q('#moves .net').innerHTML=horn+'Everybody!';for(const d of document.querySelectorAll('#keys dd'))if(/^Net/.test(d.textContent))d.textContent='Call everybody, once you have friends'}
// Once everything has loaded, Playdough's remarks take the place of Dot's, and so do their recordings
let dressed=0,shownPals=-1;function dress(G){const n=1+G.pals.filter(p=>p.st==='with').length;if(n!==shownPals){shownPals=n;document.getElementById('pals').textContent=n-1}if(dressed)return;dressed=1;
  const mine=SCENES.finale.foeBarks;for(const k in BARKS)if(k!=='finale'&&!mine[k])delete BARKS[k];
  for(const p in mine){const k=p.slice(1);BARKS[k]=mine[p];for(let i=0;i<9;i++){delete DOT_BARKS[k+i];if(DOT_BARKS[p+i])DOT_BARKS[k+i]=DOT_BARKS[p+i]}}}
SCENES.finale.kit={hero,friend,carrier,coupon,backwards,ivySad,acorn};
})();
