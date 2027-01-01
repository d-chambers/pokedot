// How the garden with the bird feeders looks and sounds. scenes.js says what every part is for, and the rules are in rules-feeders.js.
"use strict";
(()=>{
const FUR='#cf6237',CREAM='#ffe6cc',WOOD='#b97a4a';
const words=(c,s,x,y,size,col=INK,rot=0)=>at0(c,x,y,rot,1,c=>{c.fillStyle=col;c.font=`800 ${size}px Grandstander,sans-serif`;c.textAlign='center';c.fillText(s,0,0)});
const seedHeap=(c,k=1)=>{curve(c,`M${-40*k} 3Q${-26*k} ${-10*k} ${-10*k} ${-17*k}Q0 ${-23*k} ${12*k} ${-16*k}Q${28*k} ${-9*k} ${40*k} 3Q0 ${11*k} ${-40*k} 3Z`,'#e8c04e');for(let i=0;i<17;i++){const a=i*2.4,r=Math.sqrt(i)*8.6*k;el(c,Math.cos(a)*r,-5*k+Math.sin(a)*r*.36-(1-i/17)*9*k,4.6*k,3*k,i%3===1?'#5b4a4f':'#f6dc7c',INK,1.5,a)}};
const acorn=(c,k=1)=>{c.save();c.scale(k,k);curve(c,'M-9-2Q-9 11 0 14Q9 11 9-2Z','#c98a3e',INK,3);curve(c,'M-5 1Q-5 7-2 10',null,'#f0c078',2.4);curve(c,'M-12-1Q-12-11 0-12Q12-11 12-1Q0 4-12-1Z','#7d4d31',INK,3);curve(c,'M0-12Q0-16 3-18',null,INK,3.5);c.restore()};
const leaf=(c,x,y,r,k=1,col='#6fae45')=>at0(c,x,y,r,k,c=>{curve(c,'M0 0Q-13-4-9-12Q-17-19-7-24Q-8-34 0-38Q8-34 7-24Q17-19 9-12Q13-4 0 0Z',col,INK,2.6);curve(c,'M0 4V-27',null,'#4c8332',2)});

// ---------- The birds ----------
// They never say anything. mood: look = turn the head to where Dot is, away = he got hurt, so they politely look elsewhere, duck = something flew past
const BIRDS={cardinal:['#d9384f','#a92c46','#ff9d3c'],jay:['#4f8fce','#dcecf8','#3a3540'],chick:['#8c929e','#f6f1e6','#3a3540'],robin:['#7a665c','#e2703a','#f2b53a'],finch:['#f2c230','#fff0a8','#e88a3a'],crow:['#3a3540','#4d4658','#6d6577'],dove:['#b9aeb4','#e6d8d8','#8a6a70']};
function bird(c,k,t,dir=1,mood=''){const[col,belly,beak]=BIRDS[k],duck=mood==='duck'?7:0,hop=mood==='hop'?Math.abs(wave(t,9,7)):0,nod=wave(t,1.7,1),turn=mood==='away'?-dir:dir,big=k==='crow'?1.25:k==='dove'?1.12:1;c.save();c.scale(big,big);
  for(const x of[-4,5])curve(c,`M${x}-8V0M${x-3} 0h7`,null,'#8a5a33',2.6);c.translate(0,duck-hop);
  c.save();c.scale(dir,1);curve(c,'M-12-20L-35-10L-32-4L-10-12Z',belly===BIRDS.jay[1]?'#2f6cab':shade(col,-.18),INK,2.6);el(c,0,-20,18,15,col,INK,3);el(c,6,-16,10,9.5,belly,null);curve(c,'M-15-24Q-4-31 3-20Q-3-10-14-13Z',shade(col,-.2),INK,2.4);c.restore();
  c.save();c.translate(dir*8,-37+nod+duck*.6);c.scale(turn,1);if(k==='cardinal'||k==='jay')poly(c,[[-9,-4],[-13,-24],[4,-10]],col,INK,2.6);el(c,0,0,12.5,11.5,col,INK,3);if(k==='cardinal')el(c,9,1,5,7,'#3a2530',null);if(k==='chick'){curve(c,'M-12-2Q-9-13 1-12Q11-11 12-3Z','#3a3540',null);curve(c,'M2 11Q10 9 11 5L3 5Z','#3a3540',null)}if(k==='jay')curve(c,'M-6 9Q3 13 10 6',null,INK,2.4);
  poly(c,[[11,-3],[21,1],[11,5]],beak,INK,2.2);
  // Half-closed eyes. It takes a lot to impress them
  el(c,4,-3,4,4,'#fff',INK,2);el(c,5.4,-2.4,1.9,2.2,INK,null);if((t*.31+k.length*.17)%1>.04){c.fillStyle=k==='chick'?'#3a3540':col;c.fillRect(-1,-8,10,4.2)}else el(c,4,-3,5.4,5.4,col,null);curve(c,'M-.5-4H8.6',null,INK,2.2);c.restore();c.restore()}

// ---------- Things in the garden ----------
// A feeder on y=0, about 110 wide: roof, seeds and tray. full = there are still seeds in it
function box(c,full=1,roof='#5fa08a'){rr(c,-34,-50,68,42,3,'#cfe6e8',INK,3.5);if(full)curve(c,'M-32-10V-30Q-14-38 2-32Q18-38 32-29V-10Z','#f1d264',INK,2);else{curve(c,'M-26-14l5 3m14-2l6 2m12-4l5 4',null,'#d9a93c',4)}for(const k of[-1,1])rr(c,k*36-4,-54,8,46,2,WOOD,INK,3);rr(c,-52,-11,104,11,4,WOOD,INK,3.5);poly(c,[[-58,-50],[0,-84],[58,-50]],roof,INK,4);curve(c,'M-34-55L0-75L34-55',null,shade(roof,.35),3.5)}
function washing(c,t){for(const x of[-150,150])rr(c,x-5,-212,10,212,3,'#a9795a',INK,3.5);curve(c,'M-150-200Q0-178 150-200',null,INK,3);const s=n=>wave(t+n*.7,1.6,.07),on=(x,n,f)=>at0(c,x,-190-Math.abs(x)*.05,s(n),1,c=>{f(c);for(const q of[-9,9])rr(c,q-2.5,-6,5,12,1,'#ffe07a',INK,2)});
  // A tiny jumper for a bird, long johns, and a sock where somebody keeps their savings
  on(-104,0,c=>{curve(c,'M-20 0L-34 24L-23 31L-17 22V46H17V22L23 31L34 24L20 0Q0 10-20 0Z','#e0435e',INK,3.5);curve(c,'M-16 28H16M-16 36H16',null,'#ffd0d8',4)});
  on(-18,1,c=>{curve(c,'M-24 0H24L27 74H8L0 26L-8 74H-27Z','#fff8ea',INK,3.5);for(const[x,y]of[[-13,16],[12,30],[-15,48],[17,56]])loveHeart(c,x,y,.34,1)});
  on(62,2,c=>{curve(c,'M-10 0H12V34Q13 48 30 52Q34 68 14 68Q-10 68-12 40Z','#7fb2e5',INK,3.5);curve(c,'M-10 8H12M-11 18H12',null,'#fff',4);for(const[x,y]of[[0,-3],[7,-6],[-6,-1]])el(c,x,y,4,3,'#f1d264',INK,1.6)})}
function gnome(c,t){curve(c,'M-26 0V-34Q0-54 26-34V0Z','#4f8fce',INK,4);rr(c,-27,-16,54,8,1,'#7a4a2e',INK,3);for(const x of[-12,12])el(c,x,0,13,7,'#5b3b2b',INK,3);el(c,0,-54,19,17,'#f2c6a5',INK,3.5);curve(c,'M-20-52Q-18-14 0-16Q18-14 20-52Q0-42-20-52Z','#fffdf6',INK,3.5);poly(c,[[-24,-60],[2,-116],[24,-60]],'#e0435e',INK,4);
  // He watches the birds, and one bird watches him
  for(const k of[-8,8])rr(c,k-7,-66,14,18,4,'#3a3540',INK,3);for(const k of[-8,8])el(c,k,-50,6,4,'#bfe3f0',INK,2.4);limb(c,'M-22-34Q-30-52-14-56',7,'#4f8fce');limb(c,'M22-34Q30-52 14-56',7,'#4f8fce');at0(c,2,-114,0,.8,c=>bird(c,'chick',t,-1,'look'))}
function birdbath(c,t){rr(c,-10,-66,20,62,4,'#c3ccd4',INK,4);rr(c,-28,-8,56,10,4,'#aeb8c2',INK,4);at0(c,-10,-74,0,.95,c=>bird(c,'robin',t,1,'hop'));curve(c,'M-58-86H58Q44-60 0-60Q-44-60-58-86Z','#dfe7ee',INK,4);el(c,0,-86,58,9,'#8fd3e8',INK,3.5);
  // With a shower cap and a rubber duck
  curve(c,`M24-88Q22-101 34-100Q36-112 46-108Q54-103 47-96Q54-88 42-86H28Z`,'#ffd23f',INK,2.8);el(c,45,-104,1.7,1.9,INK,null);poly(c,[[51,-105],[59,-102],[51,-99]],'#ff8a3d',INK,2);for(let i=0;i<3;i++){const k=(t*.6+i/3)%1;el(c,-20+i*9+k*7*(i-1),-94-k*44,4+k*3,4+k*3,'#ffffffaa','#8fd3e8',2)}}
// Somebody has found the way in
function proof(c){rr(c,-6,-190,12,190,3,'#8c8f9a',INK,4);at0(c,0,-168,0,1.25,c=>{rr(c,-46,-78,92,84,6,'#8fb0c8',INK,3.6);for(const[x,y]of[[-38,-70],[38,-70],[-38,-2],[38,-2]])el(c,x,y,3,3,'#dfe7ee',INK,2);curve(c,'M-34-2V-20Q-34-30-26-32L-37-39Q-40-51-27-54L-26-66L-17-57Q-6-54-7-42Q-3-36-3-28Q4-22 6-10C22-14 26-28 17-42C8-58 20-72 32-64C44-54 42-14 26-2Z','#2b1d33',INK,3)});rr(c,-84,-146,168,30,5,'#fffdf6',INK,3.6);words(c,'SQUIRREL-PROOF',0,-124,18,'#a92c46')}
function flats(c,t){rr(c,-7,-126,14,126,3,'#a9795a',INK,4);rr(c,-50,-226,100,104,4,'#f3a55c',INK,4);poly(c,[[-62,-224],[0,-264],[62,-224]],'#7d55c7',INK,4);for(const[x,y,w]of[[-25,-198,1],[25,-198,0],[-25,-152,0],[25,-152,2]]){el(c,x,y,13,13,'#2b1d33',INK,3);rr(c,x-7,y+15,14,4,2,'#7a4a2e',INK,2);if(w===1)for(const d of[-4,5])el(c,x+d,y,2.8,(t%3.1)<.14?.4:3.2,'#ffe79a',null)}
  // The one on the lower right is at home and has company
  at0(c,28,-137,0,.62,c=>bird(c,'finch',t,-1));rr(c,-36,-122,72,18,3,'#fffdf6',INK,3);words(c,'NO VACANCY',0,-108,11)}
function scarecrow(c,t){rr(c,-6,-182,12,182,3,'#a9795a',INK,4);at0(c,0,-122,0,1,c=>{rr(c,-88,-6,176,11,4,'#a9795a',INK,3.5);curve(c,'M-66-14H66L62 16H30L36 64H-36L-30 16H-62Z','#5f8a6b',INK,4);curve(c,'M-58 0H58M0-12V62',null,'#4a7056',5);for(const k of[-1,1])for(const q of[-6,3,12])curve(c,`M${k*66} ${q-2}l${k*15} ${q*.8}`,null,'#e2b84a',4)});el(c,0,-156,24,24,'#ecd3a4',INK,4);for(const x of[-8,8])curve(c,`M${x-4} ${-164}l8 8m0-8l-8 8`,null,INK,3);curve(c,'M-10-146Q0-152 10-146',null,INK,3);el(c,0,-176,38,8,'#e9c25c',INK,4);curve(c,'M-20-178C-18-204 18-204 20-178Z','#f5d67c',INK,4);
  // It does not scare anybody
  at0(c,-58,-136,0,.95,c=>bird(c,'crow',t,1));at0(c,58,-136,0,.95,c=>bird(c,'crow',t+2,-1));at0(c,3,-196,0,.9,c=>bird(c,'finch',t+1,1))}
// Painted by Ellie and Ada
function sign(c){for(const x of[-52,52])rr(c,x-5,-60,10,60,2,'#a9795a',INK,3.5);at0(c,0,-104,-.03,1,c=>{rr(c,-82,-50,164,100,6,'#fffdf6',INK,4.5);words(c,'BIRDS ONLY!',0,-22,23,'#4f8fce');at0(c,-34,34,0,.8,c=>{curve(c,'M-20-8Q-22-30 0-30Q22-30 20-10Q0 0-20-8Z',null,'#e0435e',5);curve(c,'M20-20l12 4l-11 6M-6 0v8M6 0v8',null,'#e0435e',4);el(c,8,-19,2.6,2.6,'#e0435e',null)});at0(c,38,14,0,1,c=>{curve(c,'M-12 16Q-14-8 0-8Q12-6 10 16ZM-14 14Q-32 4-22-14',null,'#c98a3e',4.5);curve(c,'M-24-18L22 22M22-18L-24 22',null,'#e0435e',5)})})}
const sunflower=(c,x,h,t)=>at0(c,x,FLOOR-4,wave(t+x*.01,1.3,.03),1,c=>{curve(c,`M0 0Q-5 ${-h*.5} 0 ${-h}`,null,INK,9);curve(c,`M0 0Q-5 ${-h*.5} 0 ${-h}`,null,'#5c9a3d',5);for(const s of[-1,1])el(c,s*15,-h*.42-s*7,15,7,'#6fae45',INK,3,s*-.5);for(let i=0;i<11;i++){const a=i*TAU/11;el(c,Math.cos(a)*19,-h+Math.sin(a)*19,9.5,6,'#ffc933',INK,2.6,a)}el(c,0,-h,14,14,'#7a4a2e',INK,3)});
function gardenWall(c,cam,t,o={}){const a=cam*.92,g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#7cc6e8');g.addColorStop(1,'#eaf6e2');c.fillStyle=g;c.fillRect(0,0,VIEW,FLOOR);
  const cloud=still.matches?0:t*5;placed([0,420,900,1330,1800,2300,2750],((cam*.2+cloud)%900+900)%900,180,x=>{for(const[p,q,r]of[[-44,8,24],[-8,-6,33],[36,6,25]])el(c,x+p,104+q+x%7,r,r*.68,'#ffffffdd',null)});
  // Far away: hills of trees, and Millie's neighbours
  const b=cam*.45;for(let i=Math.floor((b-90)/92);i<=(b+VIEW+90)/92;i++){const x=i*92-b+hash(i)*30,r=54+hash(i+3)*34;el(c,x,226,r,r*.95,['#9cca78','#8abf6d','#aad487'][Math.floor(hash(i+7)*3)],null)}
  placed([380,1130,1900,2560],b,150,x=>{rr(c,x-50,146,100,90,2,'#fbeed8','#7d6a6a',3);poly(c,[[x-64,148],[x,100],[x+64,148]],'#c9705a','#7d6a6a',3);rr(c,x-13,166,26,24,2,'#9fd0e0','#7d6a6a',2.6)});
  // The fence
  for(let i=Math.floor(a/46);i<=(a+VIEW)/46+1;i++){const x=i*46-a,h=hash(i+21)*5;poly(c,[[x+1,FLOOR-8],[x+1,206+h],[x+23,190+h],[x+45,206+h],[x+45,FLOOR-8]],['#f7e9cb','#f2e1bd','#fbf0d8'][Math.floor(hash(i)*3)],'#9b7d62',3)}
  for(const y of[232,308]){c.fillStyle='#e6d0a4';c.fillRect(0,y,VIEW,13);curve(c,`M0 ${y}H${VIEW}M0 ${y+13}H${VIEW}`,null,'#9b7d62',2.6)}
  // The birds sit on it, and look at whatever Dot is doing
  const kinds=Object.keys(BIRDS);for(let i=Math.floor((a-60)/115);i<=(a+VIEW+60)/115;i++){if(hash(i+50)<.3)continue;const n=Math.floor((i*115+hash(i)*50)/46),x=n*46+23-a,k=kinds[Math.floor(hash(i+9)*7)];at0(c,x,192+hash(n+21)*5,0,1.12,c=>bird(c,k,t+i,(o.x??0)<x?-1:1,o.mood))}
  // The lawn, freshly mown, down to the front
  c.fillStyle='#8fc750';c.fillRect(0,FLOOR-14,VIEW,EDGE-FLOOR+14);c.fillStyle='#9ed45f';for(let i=Math.floor(cam/280)-2;i<=(cam+VIEW)/280+2;i++){const p=x=>VIEW/2+(x-VIEW/2)*(1+(EDGE-FLOOR+14)*.0012),x=i*280-cam;c.beginPath();c.moveTo(x,FLOOR-14);c.lineTo(x+140,FLOOR-14);c.lineTo(p(x+140),EDGE);c.lineTo(p(x),EDGE);c.fill()}
  curve(c,`M0 ${FLOOR-14}H${VIEW}`,null,'#5f8f38',4);c.fillStyle='#3c6a2a26';c.fillRect(0,FLOOR-12,VIEW,14);
  const on=(list,room,f)=>placed(list,a,room,x=>{el(c,x,FLOOR-3,room*.42,8,'#2b4a1d33',null);c.save();c.translate(x,FLOOR-5);f(c,t);c.restore()});
  on([2170,3580],220,washing);on([420,2720,4165],120,birdbath);on([880,3220],100,gnome);on([1180,4010],140,proof);on([1560,3820],110,flats);on([1870,2990],150,scarecrow);on([210,2460,4330],140,sign);
  placed([610,660,1020,1390,1430,2580,3080,3390,3430,4480,4900],a,60,(x,p)=>sunflower(c,x,92+hash(p)*50,t));
  for(let i=Math.floor(cam/58)-1;i<=(cam+VIEW)/58+1;i++){const z=hash(i+70)*(EDGE-380),x=scatter(cam,i*58+hash(i)*40,z),y=FLOOR+8+z,h=hash(i+5);h>.8?flower(c,x,y,['#fff','#ffb3c7','#ffe07a'][i%3]||'#fff',1.5):curve(c,`M${x} ${y}q2-12 6 0q4-10 7 1`,null,h>.4?'#6fa53c':'#7fb646',3)}
  // Two butterflies
  if(!still.matches)for(const n of[0,1]){const x=((n*760+t*34)%(VIEW+200))-100,y=250+Math.sin(t*1.7+n*2)*42,w=Math.abs(Math.sin(t*11+n));for(const s of[-1,1])el(c,x+s*6*w,y-2,7*w+.6,8,n?'#ffb3c7':'#fff',INK,2.2);curve(c,`M${x} ${y-7}V${y+6}`,null,INK,3)}}

// ---------- Squirrels and chipmunks in a fight ----------
const show=(f,t,walk)=>({t,walk,dizzy:['dizzy','hurt','fall','caught'].includes(f.st)});
FOE_ART.chipmunk=(c,f,t,walk)=>{const eat=f.job==='eat',k=f.full?1:eat?mid(f.n/95,0,1):0,chew=eat||f.full?Math.abs(wave(t,17,1.6)):0;if(eat)c.rotate(.13);drawRodent(c,'chipmunk',show(f,t,walk));if(!k)return;
  // Both cheeks, full of breakfast
  const r=5+k*11,x=24+k*3,y=-24+k*3;el(c,x+9,y-3,r*.8,r*.8+chew,'#f7c48d',INK,2.6);el(c,x-1,y,r,r+chew,'#f7c48d',INK,3);curve(c,`M${x-r*.5} ${y-r*.35}q${r*.3} ${-r*.4} ${r*.7} ${-r*.3}`,null,'#fff0d2',3);if(k>.7)for(const q of[0,1])el(c,x+r+3+q*4,y-1+q*4,3.4,2.4,'#f1d264',INK,1.5,.5)};
FOE_ART.squirrel=(c,f,t,walk)=>{const climbs=f.perch&&f.y>2&&f.st==='come'&&f.y<165;c.save();if(climbs){c.translate(0,-20);c.rotate(-1.15);c.translate(0,20)}drawRodent(c,'squirrel',show(f,t,walk||climbs));
  // The acorn goes up, and then it is gone
  if(f.st==='wind'){const q=Math.min(1,f.f/14);const x=-6-q*4,y=-30-q*12;limb(c,`M4-22Q-6 ${-20-q*6} ${x} ${y}`,6,FUR);at0(c,x-2,y-10-q*2,-.2+wave(t,15,.1),1,c=>acorn(c));el(c,x,y,5,4.5,'#ffe6cc')}c.restore()};

// ---------- Chestnut ----------
// Standing on his own feet, for afterwards. Look at bosses.js for how upright() draws
const CHESTNUT={fur:FUR,belly:CREAM,w:29,r:27,sn:5,arm:26,es:9,limb:9,high:1.9,skin:CREAM,nose:INK,eye:{lid:0,pupil:.66,brow:0},
  tail:(c,t)=>{const s=wave(t,2.4,5);curve(c,`M-14-18C-60-6-82-52-66-88C-58-118 ${-24+s}-128 ${-22+s}-104C-42-104-46-84-36-68C-28-54-20-44-8-38Z`,FUR,INK,4);curve(c,`M-28-30C-54-36-62-68-50-94`,null,'#eb9468',7)},
  ear:(c,x,y,k)=>poly(c,[[x-9*k,y+12],[x-3,y-20*k],[x+10*k,y+10]],FUR),face:(c,r)=>el(c,-r*.05,r*.5,9,8,'#e58a5a',null)};
const CHEEKS={...CHESTNUT,over:(c,w,sh)=>{for(const[x,k]of[[25,.85],[2,1]])el(c,x,sh-16,14*k,13*k,'#e58a5a',INK,3)}};
const chestnut=(c,st,t,full)=>upright(c,full?CHEEKS:CHESTNUT,st,t);
// His feeder without him in it
function house(c){rr(c,-57,-158,114,126,4,'#7d4d31');curve(c,'M-55-34V-50Q-34-62-8-54Q22-64 55-48V-34Z','#f1d264',INK,2);rr(c,-76,-36,152,13,4,WOOD);curve(c,'M-66-30H40',null,'#dca270',3);for(const k of[-1,1])rr(c,k*62-6,-160,12,126,3,WOOD);poly(c,[[-92,-146],[0,-202],[92,-146]],'#d9415d');curve(c,'M-60-152L0-189L60-152',null,'#ef8093',4);curve(c,'M-92-146H92',null,INK,9);curve(c,'M-90-146H90',null,'#a92c46',4)}
// The piece of the branch that came down with him
const twig=c=>{curve(c,'M-74-196Q-10-222 66-206M20-214L42-238',null,INK,21);curve(c,'M-74-196Q-10-222 66-206M20-214L42-238',null,'#8b5a37',14);el(c,68,-206,6,9,'#e4b27a',INK,3);leaf(c,42,-236,.5,.9);leaf(c,40,-236,-.7,.8,'#85c25a');leaf(c,-66,-198,-.9,.8)};

// ---------- The oak he hangs from ----------
function oak(c,x,Y,broken,sag){const X=x+330;el(c,X+10,FLOOR+2,120,16,'#2b4a1d44',null);
  curve(c,`M${X-46} ${FLOOR+4}Q${X-20} 250 ${X-34} ${TOP-40}H${X+74}Q${X+50} 250 ${X+84} ${FLOOR+4}Q${X+20} ${FLOOR-12} ${X-46} ${FLOOR+4}Z`,'#8b5a37',INK,5);curve(c,`M${X-6} 300Q${X+4} 220 ${X-6} 130M${X+34} 330Q${X+24} 250 ${X+34} 180`,null,'#6f4427',5);
  // An owl hole, with somebody in it
  el(c,X+16,236,19,24,'#2b1d33',INK,4);for(const d of[-6,7])el(c,X+16+d,234,4,5,'#ffe79a',null);
  const end=broken?x+150:x-74,d=`M${X-14} ${Y+44}Q${x+200} ${Y-4+sag*.4} ${end} ${Y-8+(broken?6:sag)}`;curve(c,d,null,INK,34);curve(c,d,null,'#8b5a37',25);if(broken)poly(c,[[end-4,Y-12],[end-24,Y-10],[end-9,Y-2],[end-28,Y+4],[end-6,Y+9]],'#e4b27a',INK,3.5);
  for(const[p,q,r]of[[250,-26,64],[330,-52,86],[410,-22,70],...(broken?[]:[[-66,-30,34],[-24,-40,38],[160,-40,44]])]){el(c,x+p,Y+q,r,r*.62,'#5f9e45',INK,4)}for(const[p,q,r]of[[240,-38,34],[330,-66,48],[404,-34,38],...(broken?[]:[[-30,-48,22],[154,-50,26]])])el(c,x+p,Y+q,r,r*.5,'#85c25a',null)}

// ---------- The pages Dot thinks ----------
const inTree=(c,t,st,k=.9,x=0,y=100)=>pageAt(c,x,y,k,c=>feeder(c,st,t)),flip=(c,x,y,s,f)=>pageAt(c,x,y,s,c=>{c.scale(-1,1);f(c)});
const TALKS=[
[{s:'Those two really don’t like each other.',art:(c,t)=>{pageAt(c,-110,92,1.7,c=>drawRodent(c,'chipmunk',{t,walk:1}));flip(c,120,92,1.7,c=>drawRodent(c,'squirrel',{t,walk:1}));at0(c,4,-30+wave(t,6,4),0,1.5,c=>{curve(c,'M-20-20L20 20M20-20L-20 20',null,INK,15);curve(c,'M-20-20L20 20M20-20L-20 20',null,'#e0435e',8)})}},
 {s:'An acorn hits whoever is in the way. Let’s make that somebody else!',art:(c,t)=>{const k=(t*.6)%1;flip(c,190,70,1.35,c=>drawRodent(c,'squirrel',{t}));pageAt(c,-12,92,1.5,c=>drawRodent(c,'chipmunk',{t,dizzy:k>.6}));pageDot(c,t,-170,92,.72,{happy:1,aF:[-.4,34]});if(k<.6)at0(c,160-k*230,-8+k*42,t*9,1.4,c=>acorn(c));else star(c,24,20,24,'#ffe07a')}}],
[{who:'Chestnut',v:'chestHalt',s:'Halt! Who goes there? These are my seeds. All of them!',art:(c,t)=>inTree(c,t,'wind',1.02,-10,112)},
 {s:'This is a bird feeder, and you’re not a bird. Are you stuck?',art:(c,t)=>{inTree(c,t,'idle',.82,110,100);pageDot(c,t,-130,96,.86,{lean:.14,aF:[-.3,40]})}},
 {who:'Chestnut',v:'chestGuard',s:'Stuck? No! I am guarding it. From the inside.',art:(c,t)=>inTree(c,t,'walk',1.02,-10,112)}],
[{who:'Chestnut',v:'chestYours',s:'All right, you win. The garden is yours.',art:(c,t)=>inTree(c,t,'end',1.02,-10,112)},
 {s:'And the seeds?',art:(c,t)=>pageDot(c,t,0,96,1,{lean:.12,aF:[-.3,36]})},
 {who:'Chestnut',v:'chestWhat',s:'What seeds?',art:(c,t)=>pageAt(c,-10,190,1.7,c=>feeder(c,'idle',t))}]];

const mooded=(G,m,n=70)=>{G.mood=m;G.moodT=G.t+n};
SCENES.feeders={after:'chestnut',n:'The bird feeders',blurb:'Squirrels and chipmunks are stealing the birds’ seeds, and fighting over them. Save what you can!',alt:'Polkadot in a sunny garden full of bird feeders',crate:'#c9a274',
chestnut,house,twig,bird,leaf,acorn,seedHeap,gardenWall,
wall:(c,cam)=>gardenWall(c,cam,G.t/60,{x:G.cat.x-G.cam,mood:G.t<(G.moodT||0)?G.mood:''}),
tips:()=>['Acorns! Swipe one, and it flies back.','Chipmunks! Bop them before they run off with the seeds.','','He’s up there? Swipe the pole!','Something is hiding in the grass. Save the seeds!','Two of them, up high! Swipe the poles.',''],
goal:G=>G.love>=LOVE?'Catch any that are left!':G.boss?['When his cheeks are empty, push him!','Swipe the big nuts back at him!','Get a pole between you and him, then swipe!'][G.love]:'',
won:G=>['The birds have their feeders back!',`Dot caught ${G.caught.length} rodents${G.lost?`, and ${G.lost===1?'only one pile':G.lost+' piles'} of seeds got away.`:' and saved every single seed.'} One of the birds almost looked impressed.`],
talks:TALKS,
back(c,G){const b=G.boss;if(!b)return;const Y=at(0,DEPTH/2)[1]-352;oak(c,b.home-G.cam,Y,!!(b.loose||G.love>1&&b.f>63),G.love>0?(1+Math.min(1,G.love===2?b.f/64:0))*5:0)},
items(G,t,add){
  for(const s of G.seeds){const[x,y]=at(s.x,s.z);if(x<-60||x>VIEW+60)continue;const eater=G.foes.find(f=>f.job==='eat'&&f.pile===s),k=(eater?1-eater.n/120:1)*Math.min(1,.4+s.f/20);add(s.z-3,()=>pageAt(cx,x,y,1.05,c=>seedHeap(c,k)))}
  for(const p of G.poles){const[x,y]=at(p.x,p.z);if(x<-120||x>VIEW+120)continue;const k=p.shake>0&&!still.matches?Math.sin(p.shake*.55)*p.shake*.004:0;add(p.z,()=>{el(cx,x,y,30,8,'#2b4a1d55',null);at0(cx,x,y,k,1,c=>{rr(c,-6,-94,12,96,3,'#a9795a',INK,4);curve(c,'M-1-86V-6',null,'#c99a74',3);for(const[a,r]of[[-13,-.7],[13,.6],[-4,-.2]])curve(c,`M${a} 2q${r*8}-12 ${r*16}-15`,null,'#5f8f38',4);c.translate(0,-90);box(c,!p.spilt)});
      // Somebody is up there: a small arrow at the part that can be reached
      if(G.foes.some(f=>f.perch===p&&f.y>100)&&!G.over){const m=y-44+wave(t,5,3),s=G.cat.x<p.x?-1:1;poly(cx,[[x+s*50,m-15],[x+s*50,m+15],[x+s*25,m]],'#ffc933',INK,3.5)}})}
  // Where an acorn is going
  for(const f of G.foes)if(f.k==='squirrel'&&f.st==='wind'&&f.aim){const[a,b]=at(f.x+f.face*18,f.z,f.y+70),[x,y]=at(f.aim.x,f.aim.z,34);add(DEPTH+2,()=>{cx.setLineDash([2,14]);cx.lineDashOffset=-f.f;curve(cx,`M${a} ${b}L${x} ${y}`,null,f.f>=30?'#e0435e':'#e0435e99',5);cx.setLineDash([])})}
  for(const n of G.nuts){const[x,y]=at(n.x,n.z,n.y);add(n.z+.2,()=>{shadow(n.x,n.z,n.seed?6:n.big?22:13,n.y);cx.globalAlpha=n.done?1-n.done/24:1;if(n.seed)el(cx,x,y,7.5,4.8,n.s>.5?'#f1d264':'#5b4a4f',INK,2.2,Math.atan2(n.vy,-n.vx));else{if(n.from==='dot'&&!n.done)for(const q of[1,2,3])el(cx,x-n.vx*q*1.3,y+n.vy*q*1.3,(n.big?18:11)-q*3,(n.big?16:10)-q*3,'#ffe07a88',null);at0(cx,x,y,still.matches?0:n.f*.28*Math.sign(n.vx),n.big?2.3:1.35,c=>acorn(c))}cx.globalAlpha=1})}
  const b=G.boss;if(!b)return;
  // Round 1 and the small seeds: his spray follows Dot along the floor
  const sprays=G.love<2&&(b.st==='wind'||b.st==='hit')&&!(G.love&&b.big);if(sprays){const y=FLOOR+b.aim,x0=b.x-G.cam,w=b.face>0?VIEW-x0:x0;add(-1,()=>{cx.fillStyle=b.st==='wind'&&b.f%16<8?'#e0435e55':'#e0435e2e';cx.fillRect(b.face>0?x0+50:0,y-19,w-50,38)})}
  if(G.love===1&&b.big&&b.st==='wind'){const[x,y]=at(b.aimX,b.aim);add(-1,()=>{el(cx,x,y,50,18,'#e0435e44','#e0435e',3);el(cx,x,y,50*Math.min(1,b.f/48),18*Math.min(1,b.f/48),'#1d121844',null)})}
  if(b.loose&&G.love===2&&b.st==='wind'){const[x,y]=at(b.x,b.z);add(-1,()=>{for(let i=1;i<8;i++){const q=i*74-20+(b.f*3%74),X=x+b.vx*q,Y=y+b.vz*q;if(Y<FLOOR||Y>FLOOR+DEPTH)break;at0(cx,X,Y,Math.atan2(b.vz,b.vx),1,c=>poly(c,[[-14,-13],[12,0],[-14,13],[-6,0]],b.f>=34?'#e0435e':'#e0435e99',null))}})}
  add(b.z,()=>{const roped=G.love<2||!b.loose,k=1.06*near(b.z),sh=b.shake>0&&!still.matches?Math.sin(b.f*2.4)*3:0,[x,y]=at(b.x,b.z,b.y),snapped=G.love>1&&b.f>=64;shadow(b.x,b.z,78,b.y);cx.save();
    const pose=b.st==='stuck'?(G.love>1?'hurt':'idle'):b.st==='hit'&&G.love===1&&b.big?'hurt':b.st==='hit'&&G.love>1?'walk':b.st==='walk'&&G.love>1&&!b.moving?'idle':b.st==='hurt'&&G.love===2&&b.loose?'walk':b.st;
    if(roped&&!snapped){const[X]=at(b.home,b.z),Y=FLOOR+b.z-352,r=352-b.lift;cx.translate(X+sh,Y);cx.rotate(-b.a);if(r>212*k){curve(cx,`M0-6V${r-218*k}`,null,INK,9);curve(cx,`M0-6V${r-218*k}`,null,'#d9b98a',4.5)}
      // The rope went round the branch
      if(G.love===1&&b.lift>60)for(const q of[-8,0,8])curve(cx,`M${q}-20V12`,null,INK,8),curve(cx,`M${q}-20V12`,null,'#d9b98a',4);cx.translate(0,r)}
    else{const run=b.loose&&(b.st==='hit'||b.st==='walk'&&b.moving),hop=run&&!still.matches?Math.abs(Math.sin(b.f*(b.st==='hit'?.5:.3)))*11:0,dizzy=b.st==='stuck'?wave(t,5,.1)-.12:0;cx.translate(x+sh,y-hop);cx.rotate((run?(b.st==='hit'?b.vx*.16:b.face*.06)+Math.sin(b.f*.5)*.05:0)+dizzy)}
    // Dot is behind him: he turns see-through, so that nobody loses the cat
    if(Math.abs(G.cat.x-b.x)<70*k&&G.cat.z<b.z)cx.globalAlpha=.55;
    cx.scale(k*b.face,k);if(b.st==='wind'&&b.loose&&!still.matches)cx.translate(0,-Math.abs(Math.sin(b.f*.45))*8);feeder(cx,pose,t);if(b.loose)twig(cx);
    // A face that shows his cheeks are empty
    if(b.st==='stuck'&&!G.love)for(const q of[-1,1])curve(cx,`M${q*36}-162l${q*11}-9M${q*46}-150h${q*14}`,null,'#fffaf0',4);cx.restore();
    const top=Math.max(TOP+92,y-218*k);if(b.st==='wind')alarm(x+b.face*(b.loose?104:112)*k,top+48);
    if(b.st==='stuck'){const s=G.cat.x<b.x?-1:1,m=x+s*(82+wave(t,7,6)),h=y-84*k;if(m>20&&m<VIEW-20)poly(cx,[[m,h-17],[m,h+17],[m-s*25,h]],'#ffc933',INK,4)}
    if(b.st==='stuck'&&G.love>1)dizzyStars(cx,x,top+4,40,t)})},
over(c,G,t){for(const b of G.bowls)if(b.bird&&!b.gone){const[x,y]=at(b.x,b.z);at0(c,x+46,y,0,1.1,c=>bird(c,'chick',t,-1))}},
hear:{toss:()=>beep(320,760,.16,'triangle',.05),firstnut:()=>{HEAR.toss();tell('Here comes a big nut. Swipe it back!',260)},bat:e=>{burst(e,8,'#ffe07a',{star:1});pop(e,'RETURN!','#ffc933');mooded(G,'duck',40);beep(520,1500,.14,'square',.06)},
 clonk:e=>{burst(e,7,'#c98a3e');if(e.mine)pop(e,'BONK!','#ff7043',1);beep(e.mine?900:620,240,.1,'square',.06);mooded(G,'duck',30)},tick:()=>beep(1400,900,.03,'square',.015),
 munch:()=>beep(260+Math.random()*90,150,.05,'square',.022),drop:e=>{burst(e,12,'#f1d264');pop(e,'Pfffft!','#f1d264');beep(520,140,.22,'sawtooth',.04)},
 stolen:()=>{tell('It got away with the seeds! It’s coming back for more.',200);[500,420,330].forEach((f,i)=>beep(f,f*.9,.1,'triangle',.06,i*.09))},
 pole:e=>{burst(e,9,'#f1d264');shakeT=Math.max(shakeT,5);[180,150,170].forEach((f,i)=>beep(f,f*.7,.09,'triangle',.1,i*.06))},
 thanks:e=>{if(!e.quiet)tell('No seeds were stolen! A bird has brought you some milk. It says nothing.',260);[1800,2300,1900,2600].forEach((f,i)=>beep(f,f*1.2,.06,'sine',.05,i*.09))},
 ouch:e=>{pop(e,'MROW!','#ff9fb8');shakeT=10;mooded(G,'away',110);beep(620,170,.24,'sawtooth',.06)},
 cheeks:()=>{if(!G.told){G.told=1;bossSay('chestMine')}tell('His cheeks are full! Get out of the red.',150);beep(180,420,.6,'triangle',.05)},spray:()=>beep(900+Math.random()*500,500,.05,'square',.02),
 empty:e=>{pop(e,'EMPTY!','#b5e0a4',1);tell('Nothing left in his cheeks. Push him!',220);beep(500,200,.2,'triangle',.07)},mine:e=>{pop(e,'MINE!','#ffd0a8');beep(300,240,.08,'square',.05)},
 push:e=>{shakeT=8;tell(e.n===1?'He’s swinging back! Push him again!':'Once more, as hard as you can!',200);beep(240,700,.25,'triangle',.07)},
 loop:()=>{bossSay('chestWhoa');shakeT=12;mooded(G,'duck',90);beep(200,1200,.7,'sine',.07);beep(1200,260,.6,'sine',.07,.7);tell('',0)},
 high:()=>tell('Now he’s too high up! But those big nuts can go back to him.',360),nutted:e=>{burst(e,12,'#ffe07a',{star:1});shakeT=9;pop(e,'OOF!','#ff7043',1);tell(e.n===1?'Right on the nose! Two more.':'One more!',220);beep(200,60,.16,'square',.08)},
 creak:()=>{bossSay('chestCreak');shakeT=6;tell('Crrrrreak...',120);[90,110,84,130].forEach((f,i)=>beep(f,f*1.5,.22,'sawtooth',.045,i*.22))},snap:()=>{shakeT=14;beep(1200,80,.14,'square',.1);mooded(G,'hop',120)},
 slam:e=>{shakeT=16;burst(e,16,'#f1d264');beep(130,30,.35,'triangle',.18)},legs:()=>{bossSay('chestLegs');tell('It has legs! Get a pole between you and him.',420)},dash:()=>beep(160,420,.4,'sawtooth',.045),
 crash:e=>{if(!G.crashed){G.crashed=1;bossSay('chestPole')}burst(e,14,'#ffe07a',{star:1});shakeT=14;pop(e,'BOINNNG!','#ffc933',1);tell('Now! Swipe him while he sees stars.',220);[300,240,270,220].forEach((f,i)=>beep(f,f*.8,.12,'triangle',.1,i*.08))},
 trip:e=>{pop(e,'WHOOPS!','#b5e0a4',1);tell('He fell over his own feet. Swipe!',200);beep(400,90,.3,'triangle',.1)},shell:e=>{shakeT=12;burst(e,16,'#d9a563');pop(e,'CRACK!','#ff7043',1);if(e.n===1)tell('The feeder is coming apart. Once more!',240)}},
barks:['Grass. My second favorite floor.','Why are all those birds staring at me?'],foeBarks:{squirrel:['Hey! No throwing food!'],chipmunk:['Don’t talk with your mouth full.']},
shouts:{chestMine:['the-stuck-squirrel','Mine! All mine!'],chestWhoa:['the-stuck-squirrel','Whoa! Whoa! Whoaaaa!'],chestCreak:['the-stuck-squirrel','Uh-oh. What was that?'],chestLegs:['the-stuck-squirrel','Ha! My house has legs!'],chestPole:['the-stuck-squirrel','Who put that there?']}};
})();
