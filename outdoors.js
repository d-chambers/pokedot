// Places outside, shared by the opening and the main screen. The picture is 960 by 540, and a wider screen shows more on both sides.
"use strict";
// SIDE: how much more. Everything is still placed from 0 to 960, so backgrounds have to go on past that, to FAR on each side
let SIDE=0;const FAR=320;
// Fits the drawing to the screen, and gives how many dots one step in the picture is
function fitStage(cv){const r=cv.getBoundingClientRect();if(r.width&&r.height)SIDE=Math.min(FAR,Math.max(0,(540*r.width/r.height-960)/2));const w=Math.min(1920,Math.round(r.width*Math.min(devicePixelRatio||1,2)))||960,h=Math.round(w*540/(960+SIDE*2));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}return w/(960+SIDE*2)}
const wholeStage=(c,ink)=>c.setTransform(ink,0,0,ink,SIDE*ink,0),flood=(c,y=0,h=540)=>c.fillRect(-FAR,y,960+FAR*2,h);
// S: the colors of the season, from map.js
function drawYard(c,S={hill:'#7fae48',grass:'#93c353'}){curve(c,'M-320 366Q-160 408 0 380Q240 330 480 366T960 350Q1120 336 1280 362V540H-320Z',S.hill,INK,4);curve(c,'M-320 428Q-160 454 0 440Q300 410 620 436T960 424Q1120 412 1280 434V540H-320Z',S.grass,INK,4);for(let x=-320;x<1280;x+=62){if(x>560&&x<900)continue;rr(c,x,372,16,64,4,'#fff4e0',INK,3)}}
// The chicken coop, standing on y. o: t, eyes = mice peep out, lit = somebody lives here now, studio = Millie's hopeful sign, and what its second line says
function drawCoop(c,x,y,o={}){c.save();c.translate(x,y);rr(c,-118,-150,236,140,4,'#a4493d',INK,5);for(let i=-88;i<118;i+=30)curve(c,`M${i}-148V-12`,null,'#7c3228',3);poly(c,[[-146,-142],[-30,-226],[30,-226],[146,-142]],'#5b4660',INK,5);rr(c,-30,-88,60,78,30,o.lit?'#6b4326':'#2b1a1c',INK,5);if(o.lit)el(c,0,-42,20,28,'#ffcf6b88',null);
  curve(c,'M-24-10L-66 34H-22L24-10Z','#c98d4c');for(let i=1;i<4;i++)curve(c,`M${-28-i*10} ${-10+i*11}h42`,null,INK,3);rr(c,56,-112,40,36,4,'#ffdf94',INK,4);curve(c,'M76-112V-76',null,INK,3);for(const i of[-104,96])rr(c,i,-14,14,26,2,'#7a5a3c',INK,3);
  if(o.lit){rr(c,-96,-112,40,36,4,'#ffdf94',INK,4);curve(c,'M-76-112V-76',null,INK,3);curve(c,'M-140-140Q-70-112 0-136T140-140',null,INK,3);for(let i=0;i<9;i++){const u=-126+i*31.5;poly(c,[[u-8,-134+Math.sin(i*1.2)*5],[u+8,-134+Math.sin(i*1.2)*5],[u,-116+Math.sin(i*1.2)*5]],['#ffc933','#7ed8c3','#ff9fb8'][i%3],INK,2)}}
  if(o.studio){c.save();c.translate(0,-184);c.rotate(-.05);if(o.studio!==true)c.scale(1.2,1.2);rr(c,-78,-20,156,36,5,'#fff8ea',INK,4);c.fillStyle='#e0435e';c.font='800 19px Grandstander,sans-serif';c.textAlign='center';c.fillText(o.city||'ART STUDIO',0,-1,144);c.fillStyle=INK;c.font='800 11px Grandstander,sans-serif';c.fillText(o.studio===true?'opening soon!':o.studio,0,11);c.restore()}
  // Somebody small is watching from the doorway
  if(o.eyes)for(const[a,b]of[[-12,-52],[8,-34]])if(((o.t||0)+a)%2.3>.15)for(const d of[-4,4])el(c,a+d,b,2.6,3,'#ffe79a',null);c.restore()}
// Royal's pen: wire, a small house, a heating lamp and a hole. It stands on y=0, about 260 wide
function rabbitPen(c,t){rr(c,-136,-14,272,24,4,'#b9bcc2',INK,4);rr(c,-104,-84,92,74,4,'#c98d4c',INK,4);poly(c,[[-116,-82],[-98,-110],[-18,-110],[0,-82]],'#a5533f',INK,4);curve(c,'M-84-10V-38A26 26 0 0 1-32-38V-10Z','#3a2a2c',INK,3.5);
  curve(c,'M52-10L30-86H74L96-10Z','#ff8a3d44',null);curve(c,'M52-128V-100',null,INK,4);curve(c,'M28-82Q30-102 52-102T76-82Z','#e0435e',INK,3.5);el(c,56,-4,34,8,'#1d1420',INK,3.5);const up=Math.max(0,wave(t,.9,1));for(const k of[-7,7])el(c,56+k,-8-up*13,4.6,13*up+.5,'#7d6152',INK,2.6);
  c.strokeStyle='#8b98a6bb';c.lineWidth=2;c.beginPath();for(let x=-136;x<136;x+=16){c.moveTo(x,-128);c.lineTo(Math.min(136,x+124),-128+Math.min(124,136-x));c.moveTo(-x,-128);c.lineTo(Math.max(-136,-x-124),-128+Math.min(124,136-x))}c.stroke();curve(c,'M-136-128H136',null,INK,6);for(const x of[-136,0,136])rr(c,x-5,-138,10,146,4,'#a9b6c2',INK,3.5)}
// Millie's place, drawn after a real house: white boards, a dark green roof, a red door on the porch, and big spruces beside it.
// It stands on y=0, about 250 wide. The hatch to the crawl space is under the gable, and somebody in there is blinking
function spruce(c,x,h){rr(c,x-6,-16,12,18,2,'#6b4a35',INK,3.5);for(let i=0;i<4;i++){const y=-12-i*h*.21,w=h*(.3-i*.055),d=h*.34;curve(c,`M${x} ${y-d}L${x+w} ${y}Q${x+w*.6} ${y+7} ${x+w*.34} ${y}Q${x} ${y+9} ${x-w*.34} ${y}Q${x-w*.6} ${y+7} ${x-w} ${y}Z`,i%2?'#3f6b46':'#356040',INK,4)}}
function millieHouse(c,t){const wall='#f6f3ec',board='#d9d4c8',trim='#fffdf6',green='#4d6350',pane=(x,y,w,h)=>{rr(c,x,y,w,h,2,'#f3e2b4',INK,3.2);curve(c,`M${x+w/2} ${y}V${y+h}M${x} ${y+h*.45}H${x+w}`,null,trim,3)};
  spruce(c,-150,176);spruce(c,-112,142);
  // The long part, and the porch under its roof
  rr(c,-96,-64,140,62,1,wall,INK,4.5);for(let y=-52;y<-4;y+=10)curve(c,`M-93 ${y}H40`,null,board,2);pane(-74,-50,50,27);rr(c,2,-52,23,48,2,'#a93a40',INK,3.5);el(c,20,-27,1.9,1.9,'#ffc933',null);for(const y of[-44,-26])rr(c,7,y,8,12,1.5,'#8f2f36',null);
  poly(c,[[-112,-60],[-90,-122],[74,-122],[60,-60]],green,INK,4.5);curve(c,'M-103-76H62M-97-92H66M-92-107H70',null,'#5f7862',2.5);
  for(const x of[-98,-36])rr(c,x,-60,7,56,1,trim,INK,3);rr(c,-104,-7,140,9,2,'#cfc9be',INK,3.5);
  // The gable, with its round green vent
  poly(c,[[34,0],[34,-62],[78,-112],[122,-62],[122,0]],wall,INK,4.5);for(let y=-62;y<-4;y+=10)curve(c,`M37 ${y}H119`,null,board,2);for(const y of[-82,-72]){const w=(y+112)*.86;curve(c,`M${78-w} ${y}H${78+w}`,null,board,2)}
  curve(c,'M24-54L78-116L132-54',null,INK,13);curve(c,'M24-54L78-116L132-54',null,trim,6.5);el(c,78,-84,8,8,green,INK,3);pane(58,-60,40,27);
  // The crawl space
  rr(c,53,-25,50,27,3,'#1d1218',INK,4);for(const d of[-6,6])el(c,78+d,-12,3,3.5,(t%3.4)<.15?'#1d1218':'#ffe79a',null);
  for(const x of[42,112,122])el(c,x,-3,10,8,'#6f9a45',INK,3)}
// Inside the coop, once it has been cleared
function coopRoom(c){c.fillStyle='#a8663f';flood(c,0,360);for(let x=-FAR+20;x<960+FAR;x+=60)curve(c,`M${x} 0V360`,null,'#8a4f30',4);c.fillStyle='#d9a964';flood(c,360,180);curve(c,'M-320 360H1280',null,INK,5);rr(c,-330,60,1620,22,2,'#7c4a2e',INK,4);
  for(let i=-2;i<7;i++){const x=70+i*170;rr(c,x,190,140,110,6,'#7c4a2e',INK,5);rr(c,x+12,202,116,86,4,'#4a2c26',INK,3);curve(c,`M${x+12} 288Q${x+24} 252 ${x+70} 260T${x+128} 288Z`,'#ffd98a',INK,3)}
  curve(c,'M-440 84Q-210 150 20 84Q250 150 480 88T940 84Q1170 150 1400 84',null,INK,3);for(let i=-5;i<17;i++){const x=60+i*76,y=92+Math.abs(Math.sin((x-20)/460*Math.PI))*24;el(c,x,y+9,8,11,['#ffc933','#7ed8c3','#ff9fb8'][(i+6)%3],INK,2.5)}
  for(let i=0;i<64;i++){const x=i*211%1600-FAR,y=374+i*67%160;curve(c,`M${x} ${y}l${14+i%3*6} ${i%2?-5:5}`,null,'#f3cf80',3)}}
