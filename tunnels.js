// How Royal's pen, his tunnels and his gym look and sound. The rules are STAGES.royal in levels.js, and scenes.js says what every part of a scene is for
"use strict";
// ---------- Things ----------
const yarn=(c,x,y,r)=>{el(c,x,y,r,r,'#e0435e');for(const k of[-.5,0,.5])curve(c,`M${x-r*.85} ${y+k*r}Q${x} ${y+(k-.6)*r} ${x+r*.85} ${y+k*r}`,null,'#ff9fb8',2.4);el(c,x,y,r,r,null)};
const dumbbell=(c,k=1)=>{rr(c,-15*k,-4*k,30*k,8*k,3,'#c3ccd6');for(const s of[-1,1]){rr(c,(s*19-6)*k,-14*k,12*k,28*k,4*k,'#4a4560');rr(c,(s*28-4)*k,-9*k,8*k,18*k,3*k,'#5d5780')}};
const plateOf=(c,r,col='#4a4560')=>{el(c,0,0,r,r,col);el(c,0,0,r*.68,r*.68,null,'#7a7398',3);el(c,0,0,r*.2,r*.2,'#c3ccd6',INK,2.5);curve(c,`M${-r*.5} ${-r*.45}Q${-r*.2} ${-r*.8} ${r*.2} ${-r*.76}`,null,'#8f88b0',3)};
const barbell=(c,w=104)=>{rr(c,-w,-4,w*2,8,3,'#c3ccd6');for(const s of[-1,1]){rr(c,s*(w-16)-7,-34,14,68,5,'#4a4560');rr(c,s*(w-32)-6,-26,12,52,5,'#e0435e')}};
const carrot=(c,x,y,rot=0,k=1)=>at0(c,x,y,rot,k,c=>{curve(c,'M-9-10Q0-16 9-10Q7 16 0 34Q-7 16-9-10Z','#ff8a3d',INK,3);curve(c,'M-5 0h6M1 10h4',null,'#c95f1f',2);curve(c,'M0-13Q-12-20-13-32M0-13Q0-26 2-36M0-13Q10-20 14-30',null,'#5f9a3f',4.5)});
const board=(c,x,y,w,text,col='#e6b87a',size=22)=>{rr(c,x-w/2,y-19,w,38,6,col,INK,4.5);c.fillStyle=INK;c.font=`800 ${size}px Grandstander,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y+2);c.textBaseline='alphabetic'};
const poster=(c,x,y,a,b,rot=0,col='#fff4dc')=>at0(c,x,y,rot,1,c=>{rr(c,-62,-44,124,88,4,col,INK,4);c.fillStyle='#7d55c7';c.font='800 21px Grandstander,sans-serif';c.textAlign='center';c.fillText(a,0,-4);c.fillText(b,0,22);dumbbellSmall(c)});
const dumbbellSmall=c=>at0(c,0,-28,0,.5,c=>dumbbell(c));
const trophy=(c,x,y,k=1)=>at0(c,x,y,0,k,c=>{for(const s of[-1,1])curve(c,`M${s*17}-44q${s*18} 4 ${-s*2} 22`,null,INK,5);curve(c,'M-19-50H19Q18-18 0-16Q-18-18-19-50Z','#ffc933');rr(c,-4,-17,8,10,1,'#eda823');rr(c,-15,-8,30,8,2,'#7c4a2e');curve(c,'M-11-43Q-10-30-5-25',null,'#fff0a8',4)});
const lantern=(c,x,y,t)=>{const g=c.createRadialGradient(x,y,6,x,y,150);g.addColorStop(0,'#ffdf9466');g.addColorStop(1,'#ffdf9400');c.fillStyle=g;c.fillRect(x-150,y-150,300,300);curve(c,`M${x} ${y-80}V${y-18}`,null,INK,3.5);rr(c,x-13,y-18,26,32,7,'#ffe07a',INK,3.5);rr(c,x-15,y-23,30,8,3,'#8b98a6',INK,3)};
const pawMark=(c,x,y,k=1)=>{el(c,x,y,13*k,7*k,'#4a342a',null);for(const d of[-11,-1,9])el(c,x+d*k+4,y-9*k,4.2*k,3*k,'#4a342a',null)};
// ---------- The rooms ----------
const PEN=0,GYM=4,CARROTS=5,NAPS=6,CUPS=7;
const DIRT=[,['#7a5a45','#6d4f3d','#8a6750'],['#755248','#68463e','#875f52'],['#6b4f55','#5e444a','#7d5d63'],['#7c5b52','#6f5048','#8d6a5e'],['#8a6340','#7c5737','#9a7148'],['#5b5078','#50466b','#6a5e88'],['#7d5a3e','#6f4f36','#8f694a']];
function penWall(c,cam,t){const g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#8ccbe8');g.addColorStop(1,'#e4f4ee');c.fillStyle=g;c.fillRect(0,0,VIEW,FLOOR);
  placed([200,900,1600],cam*.6,200,x=>{for(const[a,b,r]of[[-34,6,20],[0,-6,28],[32,5,21]])el(c,x+a,80+b,r,r*.75,'#fff',null)});
  // The neighbour's white fence, grass, and then the wire of the pen
  for(let i=Math.floor(cam*.8/70);i<=(cam*.8+VIEW)/70+1;i++)rr(c,i*70-cam*.8,150,66,150,2,'#f3f5f4','#c9d2d4',3);c.fillStyle='#93c353';c.fillRect(0,284,VIEW,90);for(let i=Math.floor(cam/40);i<=(cam+VIEW)/40;i++){const x=i*40-cam+hash(i)*20;curve(c,`M${x} ${312+hash(i+3)*34}q3-13 7 0q4-9 7 1`,null,'#6f9f3c',3)}
  c.strokeStyle='#8b98a699';c.lineWidth=2.6;c.beginPath();for(let x=-(cam%26)-300;x<VIEW+26;x+=26){c.moveTo(x,96);c.lineTo(x+262,FLOOR-8);c.moveTo(x+262,96);c.lineTo(x,FLOOR-8)}c.stroke();for(const y of[96,FLOOR-10])curve(c,`M0 ${y}H${VIEW}`,null,INK,9),curve(c,`M0 ${y}H${VIEW}`,null,'#a9b6c2',4);for(let i=Math.floor(cam/360);i<=(cam+VIEW)/360+1;i++)rr(c,i*360-cam-9,78,18,FLOOR-84,6,'#a9b6c2',INK,4);
  // A concrete pad, and that is all
  c.fillStyle='#b9bcc2';c.fillRect(0,FLOOR-6,VIEW,EDGE-FLOOR+6);c.fillStyle='#0000001c';c.fillRect(0,FLOOR-6,VIEW,12);c.strokeStyle='#999da6';c.lineWidth=2.5;for(let i=Math.floor(cam/330)-1;i<=(cam+VIEW)/330+2;i++)floorLine(c,i*330-cam);
  for(let i=Math.floor(cam/64)-1;i<=(cam+VIEW)/64+1;i++){const z=hash(i+40)*(EDGE-380),x=scatter(cam,i*64+hash(i)*50,z),y=FLOOR+8+z;hash(i)>.55?curve(c,`M${x} ${y}l15-5m-7 8l16 2`,null,'#e2c46f',3):el(c,x,y,4,2,'#9a9ea8',null)}
  // His bed, the heating lamp and the food bowl
  placed([1130],cam,260,x=>{rr(c,x-110,FLOOR-126,220,122,6,'#c98d4c',INK,5);poly(c,[[x-128,FLOOR-122],[x-100,FLOOR-162],[x+100,FLOOR-162],[x+128,FLOOR-122]],'#a5533f',INK,5);c.beginPath();c.moveTo(x-52,FLOOR-5);c.lineTo(x-52,FLOOR-60);c.arc(x,FLOOR-60,52,Math.PI,0);c.lineTo(x+52,FLOOR-5);c.closePath();c.fillStyle='#3a2a2c';c.fill();c.strokeStyle=INK;c.lineWidth=4.5;c.stroke();curve(c,`M${x-50} ${FLOOR-5}Q${x-30} ${FLOOR-34} ${x} ${FLOOR-26}T${x+50} ${FLOOR-5}Z`,'#ffd98a',INK,3);board(c,x,FLOOR-140,104,'ROYAL','#fff4dc',20)});
  placed([640],cam,260,x=>{curve(c,`M${x} 96V150`,null,INK,5);const g=c.createLinearGradient(0,180,0,EDGE);g.addColorStop(0,'#ff8a3d88');g.addColorStop(1,'#ff8a3d00');c.fillStyle=g;c.beginPath();c.moveTo(x-34,184);c.lineTo(x+34,184);c.lineTo(x+150,EDGE);c.lineTo(x-150,EDGE);c.fill();el(c,x,186,26,13,'#ffdf94',INK,3);curve(c,`M${x-44} 186Q${x-40} 146 ${x} 144Q${x+40} 146 ${x+44} 186Z`,'#e0435e')});
  placed([400],cam,160,x=>{curve(c,`M${x-46} ${FLOOR-26}H${x+46}L${x+36} ${FLOOR+4}H${x-36}Z`,'#7fb2e5');el(c,x,FLOOR-26,46,10,'#5b3b2b');for(let i=0;i<9;i++)el(c,x-32+i*8,FLOOR-29-i%2*4,6,4.4,'#b98a4f',INK,1.6);c.fillStyle='#fff8ea';c.font='800 15px Grandstander,sans-serif';c.textAlign='center';c.fillText('FOOD',x,FLOOR-4)})}
const claw=(c,x,y)=>{for(const k of[0,11,22])curve(c,`M${x+k} ${y}l-9 34`,null,'#00000033',4)};
function holeIn(c,x,d,been){c.save();c.translate(x,FLOOR-2);curve(c,'M-74 2C-86-70-62-150 0-152C62-150 86-70 74 2Z','#00000030',null);curve(c,'M-60 2C-68-62-48-128 0-130C48-128 68-62 60 2Z','#1d1420',INK,6);curve(c,'M-46 0C-50-54-34-108 0-110',null,'#3a2a38',5);for(const[a,b]of[[-68,-6],[66,-8],[-72,-40],[72,-52],[-54,-116],[50,-122]])el(c,a,b,11,8,'#8a6a56',INK,3);
  if(been){curve(c,'M4 0C-10-22 22-34 4-60Q-4-76 10-92',null,INK,7);curve(c,'M4 0C-10-22 22-34 4-60Q-4-76 10-92',null,'#ff9fb8',3.5);yarn(c,26,-9,13)}c.restore();
  if(d.n)board(c,x,FLOOR-157,Math.max(112,d.n.length*15+22),d.n)}
function tunnelWall(c,cam,room,been,t){const[base,deep,lite]=DIRT[room],[lo,hi]=STAGES.royal.rooms[room];c.fillStyle=base;c.fillRect(0,0,VIEW,FLOOR);
  for(let i=Math.floor(cam/120)-1;i<=(cam+VIEW)/120+1;i++){const x=i*120-cam;for(let r=0;r<3;r++){const h=hash(i*5+r),y=84+r*92+h*50;h>.6?el(c,x+h*90,y,26+h*20,12+h*8,deep,null):h>.3?el(c,x+h*90,y,9+h*9,7+h*6,lite,null):curve(c,`M${x} ${y}q26-12 54 0t50 2`,null,deep,5)}if(hash(i+31)>.82)claw(c,x+40,150+hash(i)*90)}
  if(room<GYM){
    // Roots, carrots that grow down through the ceiling, forgotten bones and lanterns
    for(let i=Math.floor((cam-60)/170);i<=(cam+VIEW+60)/170;i++){const x=i*170-cam+hash(i)*80,h=hash(i+17);h>.52?carrot(c,x,58+h*14,wave(t+i,1.4,.05),1.15):curve(c,`M${x} 34q14 30-4 56t8 44M${x+4} 72q18 8 22 26`,null,'#4a342a',6)}
    placed([lo+330,lo+1010,lo+1640],cam,170,x=>lantern(c,x,132,t));placed([lo+720],cam,120,x=>poster(c,x,196,...[,['WARM','UP!'],['ONE MORE','REP!'],['NO PAIN','NO GRAIN']][room],-.05));
    placed([lo+1180],cam,90,x=>at0(c,x,FLOOR-34,-.4,1,c=>{curve(c,'M-26 0H26',null,INK,17);for(const s of[-1,1])for(const k of[-1,1])el(c,s*29,k*6,8,7,'#fff4dc',INK,3.5);curve(c,'M-26 0H26',null,'#fff4dc',10)}))}
  if(room===GYM){
    // Boards on the wall, mirrors, racks of weights and what Royal believes in
    for(let i=Math.floor(cam/90)-1;i<=(cam+VIEW)/90+1;i++)rr(c,i*90-cam,220,88,FLOOR-226,2,i%2?'#a8683c':'#b17142','#7c4a2e',3);curve(c,`M0 220H${VIEW}`,null,INK,5);
    placed([lo+420,lo+1610],cam,300,x=>{rr(c,x-150,64,300,134,6,'#bfe3f0',INK,7);curve(c,`M${x-118} 180L${x-60} 80M${x+30} 180L${x+90} 80M${x+56} 180L${x+112} 86`,null,'#ffffff99',9)});
    placed([lo+1000],cam,340,x=>{curve(c,`M${x-250} 74Q${x} 110 ${x+250} 74L${x+242} 132Q${x} 168 ${x-242} 132Z`,'#7d55c7',INK,5);c.fillStyle='#ffe07a';c.font='800 34px Grandstander,sans-serif';c.textAlign='center';c.fillText('EVERY DAY IS LEG DAY',x,135)});
    placed([lo+640,lo+1330],cam,200,x=>{for(const y of[FLOOR-96,FLOOR-44]){rr(c,x-112,y,224,11,3,'#5d5780',INK,4);for(let i=0;i<3;i++)at0(c,x-72+i*72,y-14,0,.86,c=>dumbbell(c))}for(const k of[-104,92])rr(c,x+k,FLOOR-112,12,108,2,'#5d5780',INK,4)});
    placed([lo+180,lo+1840],cam,120,x=>{curve(c,`M${x} 0V130`,null,INK,5);at0(c,x,130,wave(t,1.3,.03),1,c=>{rr(c,-32,0,64,150,24,'#e0435e');rr(c,-31,44,62,14,0,'#ff9fb8',null)})})}
  if(room===CARROTS){for(let r=0;r<2;r++){const y=196+r*96;placed([lo+230,lo+770],cam,300,x=>{rr(c,x-190,y,380,13,3,'#a8683c',INK,4.5);for(let i=0;i<9;i++)carrot(c,x-160+i*40,y-32,.1*(i%3-1),.94)})}placed([lo+500],cam,120,x=>at0(c,x,132,0,1,c=>{rr(c,-40,-34,80,66,5,'#dfe7ee');c.fillStyle=INK;c.font='800 17px Grandstander,sans-serif';c.textAlign='center';for(const[s,y]of[['CHEAT',-8],['DAY',14]])c.fillText(s,0,y)}))}
  if(room===NAPS){placed([lo+240,lo+760],cam,260,x=>{for(const s of[-1,1])curve(c,`M${x+s*150} 90V${FLOOR-10}`,null,INK,12);curve(c,`M${x-150} 178Q${x} 300 ${x+150} 178Q${x} 256 ${x-150} 178Z`,'#ff9fb8')});placed([lo+500],cam,120,x=>{el(c,x,110,34,34,'#ffe07a',INK,4);el(c,x+15,102,27,27,DIRT[NAPS][0],null)});for(let i=0;i<9;i++)star(c,lo+80+i*105-cam,64+hash(i)*70,6,'#ffe9a3',null)}
  if(room===CUPS){for(const[y,n]of[[186,7],[286,6]])placed([lo+500],cam,460,x=>{rr(c,x-390,y,780,13,3,'#a8683c',INK,4.5);for(let i=0;i<n;i++){const X=x-330+i*660/(n-1);if(Math.abs(X-x)>86||y<200)trophy(c,X,y,1.05+hash(i)*.35)}});placed([lo+500],cam,240,x=>board(c,x,82,330,'STRONGEST RABBIT: ROYAL','#fff4dc',20))}
  // The ceiling hangs down unevenly
  c.fillStyle='#2f2125';c.beginPath();c.moveTo(-10,-60);for(let i=Math.floor(cam/60)-1;i<=(cam+VIEW)/60+2;i++)c.lineTo(i*60-cam,28+hash(i+90)*22);c.lineTo(VIEW+80,-60);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=5;c.stroke();
  for(const d of STAGES.royal.doors)if(!d.floor&&d.x>=lo&&d.x<=hi&&d.x-cam>-140&&d.x-cam<VIEW+140)holeIn(c,d.x-cam,d,been.includes(d.x));
  // The floor
  c.fillStyle=room===GYM?'#6d6690':deep;c.fillRect(0,FLOOR-6,VIEW,EDGE-FLOOR+6);c.fillStyle='#00000030';c.fillRect(0,FLOOR-6,VIEW,13);
  if(room===GYM){c.strokeStyle='#5d5780';c.lineWidth=3;for(let i=Math.floor(cam/150)-2;i<=(cam+VIEW)/150+2;i++)floorLine(c,i*150-cam);curve(c,`M0 ${FLOOR+62}H${VIEW}`,null,'#5d5780',3)}
  else for(let i=Math.floor(cam/54)-1;i<=(cam+VIEW)/54+1;i++){const z=hash(i+70)*(EDGE-380),x=scatter(cam,i*54+hash(i)*40,z),y=FLOOR+10+z;hash(i+5)>.45?el(c,x,y,5+hash(i)*7,3+hash(i)*3,lite,null):curve(c,`M${x} ${y}q12-7 24 0`,null,'#4a342a55',3)}
  // Big prints, all the way to his front door
  if(room===3)for(let i=0;i<15;i++){const x=8230+i*68,k=i/14;pawMark(c,x-cam,FLOOR+62-k*k*52+(i%2?13:-7),1.25)}}
// Solid earth on both sides of a room, for when the picture is wider than that
function earth(c,cam,room){const[lo,hi]=STAGES.royal.rooms[room],[a,b]=[lo-cam,hi-cam];c.fillStyle='#2f2125';c.strokeStyle=INK;c.lineWidth=6;for(const[x,s]of[[a,-1],[b,1]]){if(s<0?x<=0:x>=VIEW)continue;c.beginPath();const far=s<0?-60:VIEW+60;c.moveTo(far,TOP-60);for(let i=0;i<=8;i++)c.lineTo(x-s*(hash(i+lo)*22),TOP-60+i*(EDGE-TOP+120)/8);c.lineTo(far,EDGE+60);c.closePath();c.fill();c.stroke()}}
const royalWall=(c,cam,room,been=[],t=0)=>{room===PEN?penWall(c,cam,t):tunnelWall(c,cam,room,been,t);earth(c,cam,room)};
// ---------- Royal at work ----------
STANCE.press={aF:2.95,aB:3.3,held:0,lean:0};STANCE.puff={aF:.5,aB:.15,held:0,lean:.24};
const LIFTER={...ROYAL,arm:66,item:undefined,off:undefined},THROWER={...ROYAL,item:c=>at0(c,0,0,1.57,.8,c=>dumbbell(c))};
const drink=c=>{rr(c,-9,-26,20,32,5,'#7fd0e8');rr(c,-7,-33,16,8,3,'#fff')};
const sweat=(c,t,x=0,y=-150)=>{for(let i=0;i<4;i++){const k=(t*1.1+i*.27)%1,s=i%2?1:-1;c.globalAlpha=1-k;at0(c,x+s*(26+k*30),y-10+k*k*46-k*30,0,.8,c=>curve(c,'M0-9Q9 3 0 7Q-9 3 0-9Z','#7fd0e8',INK,2.4));c.globalAlpha=1}};
// On the bench, with the bar on his chest. push goes from 0 to 1 while Dot helps
function pinned(c,t,push=0){const shake=still.matches?0:wave(t,26,1.6),up=push*34;for(const x of[-54,52])curve(c,`M${x}-24V0`,null,INK,9);rr(c,-96,-36,176,15,6,'#e0435e');
  at0(c,48,-40,-Math.PI/2,1,c=>upright(c,LIFTER,push>.55?'press':'hurt',t));
  at0(c,-14+shake,-104-up,.05,1,c=>{at0(c,34,-16,0,1,c=>plateOf(c,33,'#3a3550'));curve(c,'M34-16L-26 12',null,INK,13);curve(c,'M34-16L-26 12',null,'#c3ccd6',7);at0(c,-26,12,0,1,c=>plateOf(c,40))});sweat(c,t,-60,-96)}
function royalAct(c,b,t){const st=b.st;if(b.pin){pinned(c,t,b.lift/SPOT);return}
  if(st==='lift'){if(b.up===undefined){upright(c,LIFTER,'walk',t);return}const k=(b.f%80)/80,down=still.matches?0:Math.max(0,Math.cos(k*TAU))*24;upright(c,{...LIFTER,arm:66-down*.8},'press',t);at0(c,2,-128+down,wave(t,3,.03),1,c=>barbell(c));sweat(c,t);return}
  if(st==='water'){upright(c,{...ROYAL,item:drink,off:undefined},'idle',t);return}
  if(st==='stuck'){upright(c,ROYAL,'puff',t*1.6);sweat(c,t);return}
  if(st==='wind'||st==='hit'){upright(c,G.love?ROYAL:st==='wind'?THROWER:{...ROYAL,item:undefined},st,t);return}
  if(st==='charge'){zoom(c,-46,-92);upright(c,ROYAL,'push',t*1.5);return}
  upright(c,ROYAL,st==='hurt'?'hurt':st==='end'?'idle':'walk',t)}
// ---------- The level ----------
const dotAnd=(c,t,x,o={},dir=1,k=.78)=>pageDot(c,t,x,94,k,o,dir);
SCENES.royal={after:'royal',n:'Royal’s Rabbit House',blurb:'Only a concrete pen, a heating lamp and a food bowl. And a hole...',alt:'Polkadot in Royal’s tunnels',crate:'#c9a274',
wall:(c,cam)=>royalWall(c,cam,G.room,G.been,G.t/60),
tips:t=>['These two are after Royal’s food!','A gerbil! It jumps a long way.','A guinea pig. Slow, but very strong.','','A hamster with a sweatband! Step aside when it curls up.','They look stronger down here. Somebody has been training them.',''],
goal:G=>G.love>=LOVE?'Catch any that are left!':G.boss?'Dodge until he’s out of breath, then swipe!':'',
won:G=>['Royal is beaten!',`Dot caught ${G.caught.length} rodents, and one very big rabbit wants to come along.`],
back(){},
// What to do in each room once it is empty, and what is in the side rooms
forks:['The hole! Walk into it.','Pick a hole and push up to go in. Why is everybody running away from that one?','Something is thumping. Which hole is the dust falling from?','Somebody with very big feet lives down here. Follow the prints.'],
rooms:['','','','','So this is Royal’s gym!','Royal’s secret snacks! The way out is the same hole.','Shhh! They’re fast asleep. Your net is very quiet...','Royal won all of these. Nobody else took part.'],
items(G,t,add){const open=doorsOpen(G);for(const d of doorsIn(G)){const X=d.x-G.cam;if(X<-120||X>VIEW+120)continue;
    if(d.floor){const[x,y]=at(d.x,d.z*DEPTH/130);add(-2,()=>{el(cx,x,y,74,25,'#8a6a56',INK,4.5);el(cx,x,y,56,17,'#1d1420',INK,4);for(const[a,b,r]of[[-70,8,11],[-52,17,8],[66,10,12],[44,20,8],[74,-6,8]])el(cx,x+a,y+b,r,r*.65,'#a98468',INK,3)})}
    if(open)add(200,()=>{const y=(d.floor?FLOOR+d.z*DEPTH/130-44:FLOOR-52)+wave(t,4,5);poly(cx,d.floor?[[X-14,y],[X+14,y],[X,y+18]]:[[X-14,y+18],[X+14,y+18],[X,y]],'#ffc933',INK,3.5)})
    // Leg day scares everybody, and Royal's weights shake the ceiling over his stairs
    if(d.n==='LEG DAY')for(let i=0;i<2;i++){const k=(t*.42+i*.5)%1;if(!still.matches&&k<.8)add(6+i*9,()=>{cx.save();cx.globalAlpha=Math.min(1,k*8,(.8-k)*6);cx.translate(X-k*420,FLOOR+8+i*9);cx.scale(-.8,.8);drawRodent(cx,i?'gerbil':'mouse',{t:t*1.5+i,walk:true,hat:i?'band':''});cx.restore()})}
    if(d.n==='STAIRS')add(-1,()=>{for(let i=0;i<10;i++){const k=(t*.55+hash(i))%1;el(cx,X-60+hash(i+4)*120,40+k*k*320,3+hash(i)*4,3+hash(i)*3,`rgba(222,190,160,${.9-k*.8})`,null)}})}
  for(const f of G.foes)if(f.st==='nap')add(f.z+.2,()=>{const[x,y]=at(f.x,f.z);cx.font='800 24px Grandstander,sans-serif';cx.fillStyle='#fff8ea';cx.textAlign='center';for(let i=0;i<3;i++){const k=(t*.5+i/3)%1;cx.globalAlpha=1-k;cx.fillText('z',x+38+k*26,y-56-k*48)}cx.globalAlpha=1});
  const b=G.boss;if(!b)return;
  if(G.love===1&&(b.st==='wind'||b.st==='charge')){const y=FLOOR+b.z;add(-1,()=>{cx.fillStyle=b.st==='wind'&&b.f%16<8?'#e0435e55':'#e0435e2e';cx.fillRect(0,y-24,VIEW,48)})}
  for(const q of b.bells){if(q.roll){const[x,y]=at(q.x,q.z);add(q.z,()=>{el(cx,x,y,30,8,'#2b1d3340',null);at0(cx,x,y-29,still.matches?0:q.f*.19*Math.sign(q.roll),1,c=>plateOf(c,29,'#e0435e'))});continue}
    const k=Math.min(1,q.f/FLY),[x,y]=at(q.x+(q.tx-q.x)*k,q.z0+(q.z-q.z0)*k),[X,Y]=at(q.tx,q.z);if(k<1)add(-1,()=>{el(cx,X,Y,58,21,'#e0435e44','#e0435e',3);el(cx,X,Y,58*k,21*k,'#1d121855',null)});
    add(k<1?q.z+.3:q.z-.1,()=>{cx.globalAlpha=mid((FLY+40-q.f)/14,0,1);at0(cx,x,y-14-Math.sin(k*Math.PI)*170-(1-k)*70,k<1&&!still.matches?q.f*.3:.1,1.2,c=>dumbbell(c));cx.globalAlpha=1})}
  add(b.z,()=>{const[x,y]=at(b.x,b.z),k=1.45*near(b.z),sh=b.shake>0&&!still.matches?Math.sin(b.f*2.4)*3:0;shadow(b.x,b.z,b.pin?92:48);cx.save();cx.translate(x+sh,y);cx.scale(k*(b.pin?1:b.face),k);royalAct(cx,b,t);cx.restore();const top=y-(b.pin?165:190)*k;
    if(b.st==='wind'&&!b.quick)alarm(x,top+8);
    if(b.pin){rr(cx,x-60,top,120,16,7,'#fff8ea',INK,3.5);if(b.lift>3)rr(cx,x-57,top+3,114*Math.min(1,b.lift/SPOT),10,5,'#5f9a3f',null)}
    if(b.st==='stuck'){const m=top-30+wave(t,6,6);poly(cx,[[x-15,m],[x+15,m],[x,m+20]],'#b5e0a4',INK,4)}})},
// A little darker underground, away from Dot
over(c,G,t){if(G.room===PEN||G.room===GYM)return;const[x,y]=at(G.cat.x,G.cat.z,G.cat.y),g=c.createRadialGradient(x,y-50,200,x,y-50,720);g.addColorStop(0,'#150f2400');g.addColorStop(1,'#150f2470');c.fillStyle=g;c.fillRect(-20,TOP-20,VIEW+40,EDGE-TOP+40)},
talks:[
[{s:'Tunnels! In an old story, Theseus got lost in a maze just like this one.',art:(c,t)=>{rr(c,-46,-96,232,186,14,'#a98468',INK,5);curve(c,'M-46 58H-10M-10 58V-62H40M-10 0H36V34M80-96V-30H120M150-62V22H76V-0M36 62H150V90M-10-30H20M112 58V22',null,INK,8);yarn(c,150,-76,9);dotAnd(c,t,-170,{aF:[-.5,38]})}},
 {s:'He found his way out with a ball of yarn. Luckily, I never leave home without mine.',art:(c,t)=>{dotAnd(c,t,-90,{happy:1,aF:[-.6,40]},1,.9);yarn(c,60+wave(t,2,6),62,34);curve(c,`M${88+wave(t,2,6)} 82q40 18 70 0t60 6`,null,INK,7);curve(c,`M${88+wave(t,2,6)} 82q40 18 70 0t60 6`,null,'#e0435e',3.5)}},
 {s:'So if there’s yarn in a hole, I’ve already been that way.',art:(c,t)=>{for(const[x,b]of[[10,1],[170,0]])pageAt(c,x,98,1,c=>{c.translate(0,2-FLOOR);holeIn(c,0,{},b)});dotAnd(c,t,-150,{aF:[-.1,44],lean:.15},1,.72)}}],
[{who:'Royal',v:'hey',s:'Ninety-eight, ninety-nine, one hundred! Oh, hey, bro!',art:(c,t)=>{pageAt(c,0,116,1.05,c=>{const d=Math.max(0,wave(t,4,20));upright(c,{...LIFTER,arm:66-d*.8},'press',t);at0(c,2,-128+d,0,1,c=>barbell(c))})}},
 {s:'I don’t want to fight you. I only came for the rodents.',art:(c,t)=>{dotAnd(c,t,-110,{lean:-.1,aF:[-.2,34],aB:[-.6,34]},1,.9);pageAt(c,120,70,1.3,c=>{c.scale(-1,1);drawRodent(c,'gerbil',{t,hat:'band'})})}},
 {who:'Royal',v:'comeat',s:'Come at me, bro! This will be a good workout.',art:(c,t)=>pageAt(c,-10,118,1.2,c=>upright(c,ROYAL,t%1.6<.8?'idle':'wind',t))},
 {s:'He has to rest after every set. That’s when I swipe!',art:(c,t)=>{pageAt(c,96,104,1,c=>{c.scale(-1,1);upright(c,ROYAL,'puff',t*1.6);sweat(c,t)});dotAnd(c,t,-120,{lean:.2,aF:[-.1,44]},1,.76);star(c,-10,30,20,'#ffe07a')}}],
[{who:'Royal',v:'spot',s:'You spotted me, bro! Nobody ever spots me.',art:(c,t)=>pageAt(c,-6,118,1.18,c=>{upright(c,ROYAL,'idle',t);heart(c,70,-120+wave(t,2.4,4),1.2)})},
 {s:'You were turning purple.',art:(c,t)=>dotAnd(c,t,0,{happy:1,aF:[-.4,34]},1,1)}]],
hear:{fork:e=>{tell(scene.forks[e.n]||'',600);[660,880].forEach((f,i)=>beep(f,f,.12,'square',.04,i*.12))},hole:()=>beep(320,90,.4,'sine',.09),room:e=>tell(e.d.n==='SHORTCUT'?'That was a very long shortcut.':scene.rooms[e.n]||'',300),
 // Louder and louder, the closer he is
 thump:()=>{const k=G.room;if(!k||k>3)return;if(k>1)shakeT=Math.max(shakeT,k*2);beep(70,34,.16,'triangle',.05*k)},
 throw:()=>beep(260,620,.22,'triangle',.06),clang:e=>{shakeT=8;burst(e,6,'#c3ccd6');beep(900,300,.12,'square',.05);beep(90,40,.16,'triangle',.14)},wham:e=>{shakeT=12;burst(e,10,'#ffe07a',{star:1});beep(140,40,.25,'square',.09)},plate:e=>beep(1100,700,.16,'square',.04),
 block:e=>{pop(e,'BLOCKED!','#cdbcf0');beep(300,240,.08,'square',.05)},free:()=>beep(200,500,.12,'square',.04),
 puff:e=>{if(!G.puffed){G.puffed=1;bossSay('puff')}pop(e,'PHEW!','#b5e0a4',1);tell('He’s out of breath. Swipe!',170)},rep:e=>{pop(e,e.n+'!','#ffc933',1);beep(420+e.n*110,420+e.n*110,.1,'square',.05)},
 set:e=>{if(e.n===1)bossSay('form');tell(e.n===1?'“Nice form, bro!” Now he’s going to charge. Get out of the red lane!':'',320)},water:()=>{bossSay('water');tell('Water break! There’s milk for you, too.',240)},
 heavy:()=>{bossSay('heavy');tell('That looks very heavy. Jump over the plates!',300)},pinned:e=>{bossSay('help');shakeT=14;beep(110,40,.4,'triangle',.18);tell('He’s stuck! Don’t hit him. Stand next to him and help him lift it!',1e9)},tug:e=>{pop(e,'HEAVE!','#b5e0a4');beep(240,420,.12,'triangle',.07)},
 roll:()=>beep(160,420,.5,'sawtooth',.035)}};
