// How Ted's Place looks and sounds: a junkyard as the sun goes down. The rules are in rules-ted.js, and scenes.js says what every part of a scene is for.
"use strict";
(()=>{
const now=()=>typeof G==='undefined'||!G?0:G.t/60,RUBBER='#3a3540',W=(s,x,y,size,c,col=INK,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.fillStyle=col;c.font=`800 ${size}px Grandstander,sans-serif`;c.textAlign='center';c.fillText(s,0,0);c.restore()};
const tireFace=(c,r,hole=.5)=>{el(c,0,0,r,r,RUBBER,INK,4);for(let i=0;i<14;i++){const a=i*TAU/14;curve(c,`M${Math.cos(a)*r*.84} ${Math.sin(a)*r*.84}L${Math.cos(a)*r*.98} ${Math.sin(a)*r*.98}`,null,'#6d6577',3)}el(c,0,0,r*.74,r*.74,null,'#57505f',3);el(c,0,0,r*hole,r*hole,'#2b2230',INK,3.5)};
const flatTire=(c,y,w=43)=>{curve(c,`M${-w} ${y-11}V${y+7}Q0 ${y+27} ${w} ${y+7}V${y-11}Z`,RUBBER,INK,4);for(let i=-3;i<4;i++)curve(c,`M${i*12} ${y+5}v8`,null,'#6d6577',3);el(c,0,y-11,w,14,'#4a4452',INK,4);el(c,0,y-11,w*.5,6,'#1f1825',INK,3)};

// ---------- What stands in the yard. All of it stands on 0,0 ----------
const JUNK=[c=>hubcap(c),c=>{el(c,0,0,30,30,RUBBER);el(c,0,0,15,15,'#6d6577',INK,3)},c=>{rr(c,-15,-20,30,40,4,'#c3ccd6');rr(c,-15,-9,30,18,0,'#e0435e',null);rr(c,-15,-20,30,40,4,null)},c=>{for(const[w,k]of[[6,INK],[2.6,'#cfd8e2']])for(let i=0;i<5;i++)el(c,0,16-i*9,20,6,null,k,w)},c=>{rr(c,-48,-7,96,14,3,'#b9793f');curve(c,'M-38 0H34',null,'#8c5a34',2)},c=>{for(const[w,k]of[[10,INK],[5,'#4f9a58']])for(const r of[24,15])el(c,0,0,r,r*.8,null,k,w)},c=>{rr(c,-26,-22,52,44,6,'#8fb0c8');el(c,0,0,14,14,'#dfe7ee',INK,3)}];
const heap=[...Array(40)].map((_,i)=>{const row=Math.floor(i/10),w=158-row*33;return{x:-w+(i%10+.2+hash(i*3+1)*.7)/10*w*2,y:-6-row*42-hash(i*3+2)*22,r:hash(i*3+3)*1.6-.8,k:i%7}}).sort((a,b)=>a.y-b.y);
const pile=c=>{curve(c,'M-196 6C-170-70-120-120-70-182C-40-216 30-222 64-180C116-120 172-76 198 6Z','#7d7288');for(const q of heap)at0(c,q.x,q.y,q.r,.95,JUNK[q.k])};
const tarp=(c,t)=>{curve(c,'M-214 10C-186-76-128-134-78-196C-40-234 38-236 74-192C124-130 186-84 214 10Q170-8 140 12T60 10T-20 12T-100 8T-214 10Z','#4b7fb5',INK,5);curve(c,'M-120-116Q-70-60-96-8M0-214Q14-110-8-4M104-150Q86-80 118-8',null,'#3a6796',4);rr(c,-62,-92,124,40,5,'#fff4dc',INK,4);W('NOT A PRESENT',0,-66,15,c)};
// An old car on bricks. Something lives in it
const car=(col,inside)=>(c,t)=>{for(const x of[-92,88])for(let i=0;i<2;i++)rr(c,x-24,-14-i*14,48,14,2,'#c0705a',INK,3);curve(c,'M-168-34C-176-78-150-88-112-90L-74-140Q-70-146-60-146H44Q54-146 60-138L92-92C140-90 168-80 166-34Z',col,INK,5);curve(c,'M-94-92L-64-132H-12V-92ZM2-92V-132H40L70-92Z','#39324f',INK,4);c.save();c.beginPath();c.moveTo(-94,-93);c.lineTo(-64,-131);c.lineTo(-12,-131);c.lineTo(-12,-93);c.clip();inside?.(c,t);c.restore();curve(c,'M-5-92V-40M-168-62H166',null,INK,3);for(const x of[-92,88])el(c,x,-34,30,26,'#2b2230',INK,4);el(c,154,-70,9,10,'#fff6c4',INK,3);for(const[x,y]of[[-140,-50],[30,-52],[124,-46]])el(c,x,y,13,6,'#a8683c99',null)};
// While he throws a hubcap over the fence, he is not in his window
const outside=()=>typeof G!=='undefined'&&G?.buck?.f<100;
const wavingBuck=(c,t,s=.6)=>{c.save();c.scale(s,s);CAST.buck.draw(c,t);c.restore()};
const tvs=(c,t)=>{const tv=(x,y,w,h,col,on)=>{rr(c,x,y,w,h,8,col,INK,4.5);rr(c,x+8,y+8,w-34,h-18,7,on?'#cfe6ea':'#39324f',INK,3);if(on)for(let i=0;i<26;i++){const k=Math.floor(t*9)*7+i;el(c,x+13+hash(k)*(w-45),y+13+hash(k+40)*(h-29),4,2,hash(k+9)>.5?'#6f8791':'#fff',null)}for(const j of[14,28])el(c,x+w-13,y+j,4,4,'#ffc933',INK,2)};tv(-66,-66,126,64,'#a8683c');tv(-46,-126,100,58,'#8fb0c8',1);tv(-30,-172,72,44,'#e0435e');curve(c,'M4-174L-16-212M8-174L30-208',null,INK,4);el(c,-16,-212,4,4,'#c3ccd6',INK,2);el(c,30,-208,4,4,'#c3ccd6',INK,2)};
// Bathtub, with a flamingo who thinks this is a spa
const tub=(c,t)=>{const y=wave(t,1.6,3);curve(c,`M30 ${-56+y}Q22 ${-96+y} 44 ${-112+y}`,null,INK,14);curve(c,`M30 ${-56+y}Q22 ${-96+y} 44 ${-112+y}`,null,'#ff9fb8',8);el(c,0,-58+y,40,22,'#ff9fb8');el(c,-8,-60+y,20,11,'#f27a9a',null);el(c,47,-116+y,13,11,'#ff9fb8');poly(c,[[57,-120+y],[76,-111+y],[57,-108+y]],'#ffc933');rr(c,36,-122+y,26,9,4,INK,null);curve(c,'M-92-60C-90 2-64-8-40-8H48C78-8 92-10 94-62Z','#fff8ea',INK,5);rr(c,-100,-68,200,14,7,'#fff8ea',INK,4);for(const x of[-56,52])el(c,x,-3,11,7,'#c3ccd6',INK,3);for(let i=0;i<6;i++)el(c,-78+i*28,-72+wave(t+i,2,2),8+i%3*3,8+i%2*3,'#ffffffdd','#a9cfe0',2)};
const fridge=(c,t)=>{rr(c,-52,-178,92,176,10,'#b5e0c8',INK,5);curve(c,'M-52-118H40',null,INK,4);rr(c,24,-162,7,30,3,'#c3ccd6',INK,2.5);rr(c,24,-104,7,40,3,'#c3ccd6',INK,2.5);rr(c,-36,-100,48,42,3,'#fffdf6',INK,2.5);W('FREE',-12,-82,13,c);W('cheese',-12,-67,12,c);curve(c,'M-18-52q-6 10 2 16',null,INK,2);rr(c,56,-84,86,82,8,'#fff8ea',INK,5);el(c,99,-40,29,29,'#8fb0c8',INK,4);at0(c,99,-40,t*1.4,1,c=>{curve(c,'M-14-6Q0-20 14-4T-6 14',null,'#e0435e',7)});rr(c,64,-78,70,12,4,'#dfe7ee',INK,2.5);el(c,74,-72,3,3,'#e0435e',null)};
const laundry=(c,t)=>{for(const x of[-150,150]){rr(c,x-6,-176,12,174,3,'#a9795a',INK,4)}curve(c,'M-150-168Q0-140 150-168',null,INK,3);const s=wave(t,1.8,.07);
  at0(c,-70,-153,s,1,c=>{curve(c,'M-26 0H-12V22H12V0H26L30 60L34 124H6L0 76L-6 124H-34L-30 60Z','#5f86b5',INK,4);rr(c,-13,28,26,20,3,'#7fa3cc',INK,3);for(const x of[-19,19])el(c,x,10,3.5,3.5,'#ffc933',INK,2);rr(c,10,84,16,16,2,'#e0435e',INK,2.5)});at0(c,24,-148,-s*1.4,1,c=>curve(c,'M-9 0H9V34Q26 40 22 52H-3Q-9 50-9 40Z','#fff8ea',INK,3.5));at0(c,92,-154,s*1.2,1,c=>{curve(c,'M-34 0H34L30 40Q18 28 14 46H-14Q-18 28-30 40Z','#fff8ea',INK,3.5);for(const[x,y]of[[-16,12],[6,20],[18,8],[-4,34]])loveHeartish(c,x,y)})};
const loveHeartish=(c,x,y)=>{c.save();c.translate(x,y);c.scale(.36,.36);curve(c,'M0 9C-20-6-9-19 0-8C9-19 20-6 0 9Z','#e0435e',null);c.restore()};
const throne=(c,t)=>{const s=wave(t,1.5,.05);at0(c,0,-58,s,1,c=>{curve(c,'M0 0Q-6-50 2-96',null,INK,11);curve(c,'M0 0Q-6-50 2-96',null,'#5f9a3f',6);el(c,-18,-46,16,8,'#5f9a3f',INK,3,.5);for(let i=0;i<12;i++){const a=i*TAU/12;el(c,2+Math.cos(a)*25,-110+Math.sin(a)*25,11,7,'#ffc933',INK,2.4,a)}el(c,2,-110,18,18,'#8c5a34',INK,3);for(const x of[-5,9])el(c,x,-113,2.4,3,INK,null);curve(c,'M-5-104q7 7 14 0',null,INK,2.6)});rr(c,-58,-104,24,56,6,'#fff8ea',INK,4.5);curve(c,'M-46-52H42C42-20 20-18 16-2H-26C-24-18-44-22-46-52Z','#fff8ea',INK,4.5);el(c,-1,-54,44,11,'#8a6a4c',INK,4.5)};
// Ted's boat never touched the water, which is lucky
const boat=(c,t)=>{for(const x of[-70,60])el(c,x,-18,18,18,RUBBER,INK,4);curve(c,'M-130-24H110',null,INK,8);curve(c,'M-160-104H160Q142-34 96-30H-122Q-148-52-160-104Z','#e0435e',INK,5);curve(c,'M-156-86H156',null,'#fff8ea',7);curve(c,'M42-74l16-4l12 9l12-2l2 16l-14 10l-16-3l-13-7Z','#39324f',INK,4);W('UNSINKABLE',-52,-52,22,c,'#fff8ea');rr(c,-70,-150,84,46,8,'#fff8ea',INK,5);rr(c,-58,-140,60,24,5,'#7fb2e5',INK,3);curve(c,'M60-104V-196',null,INK,7);poly(c,[[60,-196],[104+wave(t,3,5),-182],[60,-168]],'#ffc933',INK,3.5)};
const office=c=>{rr(c,-48,-186,96,184,4,'#b9793f',INK,5);for(const x of[-16,16])curve(c,`M${x}-184V-4`,null,'#8c5a34',3);poly(c,[[-62,-182],[0,-222],[62,-182]],'#7d5a48',INK,5);el(c,0,-138,15,15,'#ffe07a',INK,3);el(c,7,-142,12,12,'#b9793f',null);rr(c,-38,-112,76,26,4,'#fff4dc',INK,3.5);W('OFFICE',0,-93,17,c);el(c,34,-70,4,4,'#ffc933',INK,2)};
const board=(...lines)=>c=>{for(const x of[-46,46])rr(c,x-6,-110,12,108,2,'#8b5a37',INK,4);c.save();c.rotate(-.03);rr(c,-82,-162,164,lines.length*25+18,5,'#e3b277',INK,4.5);lines.forEach((s,i)=>W(s,0,-136+i*25,18,c));c.restore()};
const gate=(c,t)=>{for(const x of[-130,130])rr(c,x-11,-226,22,224,4,'#8b5a37',INK,5);at0(c,0,-206,wave(t,1.3,.02)-.03,1,c=>{rr(c,-150,-26,300,56,8,'#e3b277',INK,5);W('TED’S PLACE',0,15,38,c)});at0(c,130,-150,wave(t,2,.1),.9,hubcap)};
const trailer=(c,t)=>{c.save();c.rotate(-.022);for(const x of[-120,96])pageAt(c,x,-10,1,c=>{el(c,0,0,25,25,RUBBER);el(c,0,0,11,11,'#b9c4ce',INK,3)});rr(c,-216,-194,432,172,30,'#e8dcc0',INK,5);c.fillStyle='#7fa9a0';c.fillRect(-213,-108,426,30);curve(c,'M-214-108H214M-214-78H214',null,INK,3);rr(c,-216,-194,432,172,30,null,INK,5);
  // Buck cheers from the window
  rr(c,-186,-174,112,72,6,'#ffe07a',INK,4);c.save();c.beginPath();c.rect(-184,-172,108,68);c.clip();c.translate(-138,-42);if(!outside())wavingBuck(c,t,.58);c.restore();if(!outside()){c.save();c.translate(-106,-104);c.rotate(.25+wave(t,7,.4));curve(c,'M0 0V-30',null,INK,18);curve(c,'M0 0V-30',null,'#fffaf0',12);el(c,0,-34,10,10,'#fffaf0',INK,3);c.restore()}curve(c,'M-190-102H-70',null,INK,7);
  rr(c,98,-166,78,50,6,'#5b6b8c',INK,4);curve(c,'M100-164L174-118M174-164L100-118',null,'#c98d4c',7);rr(c,-28,-168,72,146,6,'#b9793f',INK,4);el(c,32,-92,4,4,'#ffc933',INK,2);at0(c,130,-206,-.5,1.1,c=>{curve(c,'M0 12V26',null,INK,5);hubcap(c)});for(const[x,y]of[[-60,-50],[70,-46],[190,-60]])el(c,x,y,11,5,'#b9793f99',null);rr(c,-20,-20,58,18,2,'#c9d0d8',INK,4);c.restore()};
const YARD=[[190,gate],[560,car('#6fa39a',(c,t)=>{c.translate(-50,-30);if(!outside())wavingBuck(c,t,.56)})],[850,tvs],[1090,tub],[1370,(c,t)=>pageAt(c,0,0,.9,pile)],[1690,fridge],[2010,laundry],[2290,throne],[2590,boat],[2880,tvs],[3170,board('ANTIQUES','(OLD JUNK)')],[3400,(c,t)=>pageAt(c,0,0,1,pile)],[3690,office],[3930,tub],[4240,car('#d99a5a',(c,t)=>{for(const x of[-66,-34])el(c,x,-108,4,(t+x)%4<.15?.8:5,'#ffe79a',null)})],[4760,(c,t)=>pageAt(c,0,0,1.05,c=>trailer(c,t))],[5250,(c,t)=>pageAt(c,0,0,.98,c=>tarp(c,t))],[5560,board('KEEP OUT!','COUSINS','COME ON IN')],[5760,fridge],[6040,laundry]];
const mix=(a,b,k)=>{const f=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),p=f(a),q=f(b);return`rgb(${p.map((v,i)=>Math.round(v+(q[i]-v)*k)).join()})`};
// The further Dot gets, the lower the sun is. At the possums it is where the next scene has it
function yardWall(c,cam){const t=now(),a=cam*.92,u=Math.min(1,cam/4500),g=c.createLinearGradient(0,0,0,340);g.addColorStop(0,mix('#7fb0cf','#5b5a92',u));g.addColorStop(.55,mix('#f3c79a','#e08a7a',u));g.addColorStop(1,mix('#ffe9ae','#ffd08a',u));c.fillStyle=g;c.fillRect(0,TOP-20,VIEW,FLOOR-TOP+20);
  const sy=150+u*148;el(c,VIEW*.7,sy,92,92,'#fff0b844',null);el(c,VIEW*.7,sy,54,54,'#fff0b8',null);
  for(let i=0;i<5;i++){const x=((i*430-cam*.12-t*5)%2150+2150)%2150-200,y=70+hash(i+3)*90;for(const[p,q,r]of[[0,0,34],[34,6,26],[-34,7,24]])el(c,x+p,y+q,r*1.7,r*.42,'#fff4dc55',null)}
  const hill=(k,y,h,w,col,line)=>{const o=cam*k;c.beginPath();c.moveTo(-20,FLOOR);for(let x=-20;x<=VIEW+20;x+=20)c.lineTo(x,y+Math.sin((x+o)/w)*h+Math.sin((x+o)/w*2.3+1)*h*.4);c.lineTo(VIEW+20,FLOOR);c.closePath();fs(c,col,line,4)};
  hill(.15,280,26,190,mix('#a98fb5','#8a6f8e',u),null);hill(.35,326,12,260,mix('#a3ad5f','#8f9a55',u),INK);
  for(let i=Math.floor(a/74);i<=(a+VIEW)/74;i++){const x=i*74-a;rr(c,x,FLOOR-66-hash(i)*9,13,70+hash(i)*9,3,'#a9795a',INK,3)}curve(c,`M0 ${FLOOR-48}H${VIEW}M0 ${FLOOR-24}H${VIEW}`,null,INK,3);
  // Christmas lights. Nobody ever takes them down
  for(let i=Math.floor(a/222);i<=(a+VIEW)/222;i++){const x=i*222-a,y=FLOOR-66;curve(c,`M${x+6} ${y}Q${x+117} ${y+44} ${x+228} ${y}`,null,INK,2.5);for(let j=1;j<6;j++){const k=j/6,X=x+6+222*k,Y=y+88*k*(1-k)+6,on=(Math.floor(t*1.6)+j+i)%3>0||still.matches,col=['#e0435e','#ffc933','#7fb2e5','#8fd08a'][(i*5+j&3)];if(on)el(c,X,Y,11,11,col+'44',null);el(c,X,Y,4.5,6,on?col:'#6d6577',INK,2)}}
  for(const[p,f]of YARD){const x=p-a;if(x>-300&&x<VIEW+300){c.save();c.translate(x,FLOOR-2);f(c,t);c.restore()}}
  // Dry grass, tire tracks and bolts
  c.fillStyle=mix('#cbb873','#b7a566',u);c.fillRect(0,FLOOR-6,VIEW,EDGE-FLOOR+6);curve(c,`M0 ${FLOOR-6}H${VIEW}`,null,INK,4);c.fillStyle='#0000001a';c.fillRect(0,FLOOR-4,VIEW,9);
  for(const y of[FLOOR+34,FLOOR+66]){c.setLineDash([13,9]);c.lineDashOffset=cam*(1+(y-FLOOR)*.0012);curve(c,`M0 ${y}H${VIEW}`,null,'#a08f56',7);c.setLineDash([]);c.lineDashOffset=0}
  for(let i=Math.floor(cam/60)-1;i<=(cam+VIEW)/60+1;i++){const z=hash(i+40)*(EDGE-376),x=scatter(cam,i*60+hash(i)*46,z),y=FLOOR+12+z,h=hash(i+3);h>.25?curve(c,`M${x} ${y}q3-13 6 0q4-10 7 1`,null,h>.6?'#8f9a55':'#97854c',3):h>.12?el(c,x,y,5,3.5,'#8b98a6',INK,2):el(c,x,y,9,4,'#c98d4c',null)}}

// ---------- Hats and animals ----------
// In this level a helmet is a tin can
const thimbleHat=HATS.thimble;HATS.thimble=c=>typeof LV==='undefined'||LV!=='ted'?thimbleHat(c):(c.save(),c.rotate(-.1),curve(c,'M-17 9V-24H17V9Z','#c3ccd6',INK,3),rr(c,-17,-17,34,18,0,'#4f9e8f',null),[-10,0,10].forEach(x=>el(c,x,-8,3.6,5.4,'#fff8ea',null,0,.4)),curve(c,'M-17 9V-24H17V9Z',null,INK,3),el(c,0,-24,17,5,'#dfe7ee',INK,2.6),curve(c,'M15-25l12-9',null,INK,7),curve(c,'M15-25l12-9',null,'#dfe7ee',3),c.restore());
const roach=(c,t,go,flip)=>{const legs=()=>{for(const x of[-18,-4,10])for(const s of[0,7]){const k=go?wave(t+x*.3+s,24,7):flip?wave(t+x,9,3):1;curve(c,`M${x+s} -10L${x+s+k-6} 0`,null,INK,3.2)}};legs();const y=-13;el(c,-6,y,28,11,'#a35a2c',INK,3);curve(c,`M-32 ${y+1}Q-10 ${y-3} 12 ${y-9}M-32 ${y+1}Q-10 ${y+2} 14 ${y+6}`,null,'#7a3f1d',2.4);el(c,-12,y-5,12,2.6,'#d08a55',null);el(c,16,y,9,9,'#8a4823',INK,3);el(c,25,y-1,8,8,'#b86a38',INK,2.8);const w=wave(t,go?13:4,5);curve(c,`M29 ${y-8}Q40 ${y-28} ${58+w} ${y-24}M27 ${y-8}Q30 ${y-30} ${44+w} ${y-36}`,null,INK,2.4)};
FOE_ART.roach=(c,f,t,go)=>{if(f.st==='play'){const near=f.f>110;c.save();c.translate(near&&!still.matches?Math.sin(f.f*1.7)*2:0,-26);c.scale(1,-1);roach(c,t,false,1);c.restore();curve(c,'M22-19l7 7m0-7l-7 7',null,INK,3);curve(c,'M31-10q9 0 8 8q-7 1-9-6Z','#ee6f86',INK,2);return}
  if(f.st==='fall'){c.save();c.translate(0,-22);c.scale(1,-1);roach(c,t,true);c.restore();return}roach(c,t,go);bugEyes(c,27,-16,3.6)};
FOE_ART.tire=(c,f,t,go)=>{const roll=f.st==='lunge'&&!still.matches;c.save();if(roll){c.translate(0,-24);c.rotate(-f.f*.42);c.translate(0,24)}c.translate(0,-35);if(roll)c.rotate(f.f*.26);else if(go)c.rotate(wave(t,5,.16));tireFace(c,36,.6);c.save();c.beginPath();c.arc(0,0,20,0,TAU);c.clip();c.translate(-15,30);c.scale(.95,.95);drawRodent(c,'rat',{t,dizzy:roll});c.restore();el(c,0,0,21.6,21.6,null,INK,3.5);if(!roll){for(const s of[-1,1])el(c,s*15,33,9,5,'#eab3a8',INK,2.6)}c.restore()};

// ---------- The possums ----------
const lane=(z,x0,x1,strong)=>{cx.fillStyle=strong?'#e0435e55':'#e0435e2e';cx.fillRect(x0,FLOOR+z-22,x1-x0,44)},flash=f=>f%16<8;
function possumOn(c,p,t){const who=p.who,go=(st,q=t)=>possumBoss(who)(c,st,q),s=p.st;
  // Falls over like somebody on a stage
  if(s==='dead'||s==='scoot'||s==='end'){if(s==='dead'&&p.f<12){c.rotate(-p.f/12*1.35);go('hurt');return}c.save();if(s==='scoot'){c.translate(wave(t,16,3),0);c.rotate(wave(t,16,.03))}if(p.shake)c.translate(0,-Math.abs(Math.sin(p.shake))*9);else if(s!=='scoot')c.scale(1,1+wave(t,2.4,.025));go('end');
    // One eye open, whenever Dot is not looking
    if(p.unseen>8||s==='scoot'||p.peek){el(c,59,-23,6.5,7,'#fff',INK,2.6);el(c,60+(p.peek?wave(t,3,2):-2),-23,3,4,INK,null)}c.restore();return}
  if(s==='up'){if(p.f<9){go('end');return}c.rotate(-(1-Math.min(1,(p.f-9)/14))*1.2);go('idle');return}
  if(s==='sneak'){c.translate(0,-Math.abs(wave(t,9,5)));c.scale(1.03,.94);go('walk',t*.7);return}
  if(s==='caught'){c.translate(wave(t,42,1.6),0);go('idle',0);for(let i=0;i<3;i++){const k=(t*1.5+i/3)%1;el(c,-18+i*24,-140-k*18+k*k*50,3.5,5,'#c4ecf2',INK,1.8)}return}
  go(s==='run'?'walk':s==='push'?'push':s==='ride'?'idle':s==='walk'?p.going?'walk':'idle':s)}
function drawPossum(p,t){const[x,y]=at(p.x,p.z,p.y),k=1.32*near(p.z),sh=p.shake>0&&!still.matches?Math.sin(p.f*2.4)*3:0;shadow(p.x,p.z,p.st==='dead'?84:56,p.y);cx.save();cx.translate(x+sh,y);cx.scale(k*p.face,k);if(p.y>0){cx.translate(0,-60);cx.rotate(-p.f*.2);cx.translate(0,60)}possumOn(cx,p,t);cx.restore();const top=y-158*k;
  if(p.st==='wind')alarm(x,top+14);if(p.st==='caught'){const m=top-14+wave(t,6,6);poly(cx,[[x-15,m],[x+15,m],[x,m+20]],'#b5e0a4',INK,4)}}
// The leader sits in a tractor tire. It was the muscle's idea
function drawTrain(b,t){const q=b.train,[x,y]=at(q.x,q.z),k=near(q.z),roll=q.st==='roll'||q.st==='crash',spin=still.matches?0:q.st==='roll'?q.f*.16*q.dir:q.st==='crash'?q.f*.3*Math.max(0,1-q.f/50):0;shadow(q.x,q.z,66);cx.save();cx.translate(x+(q.st==='wind'?wave(t,40,2.5):0),y-64*k);cx.scale(k,k);cx.rotate(spin);tireFace(cx,66,.68);
  if(['line','wind','roll'].includes(q.st)){cx.save();cx.beginPath();cx.arc(0,0,43,0,TAU);cx.clip();cx.translate(-3*q.dir,44);cx.scale(q.dir*.66,.66);possumBoss('leader')(cx,roll?'hurt':'idle',t);cx.restore()}cx.restore();if(q.st==='wind')alarm(x,y-150*k)}

// ---------- Hubcaps, stacks and mud ----------
function drawCap(q,t){const[x,y]=at(q.x,q.z,q.y),k=near(q.z),turn=still.matches?0:q.st==='fly'?q.f*.34*Math.sign(q.vx):q.st==='slow'?q.x*.034:q.st==='drop'?q.f*.2:0;shadow(q.x,q.z,24,q.y);
  if(q.tire){at0(cx,x,y-34*k,turn*.8,k,c=>tireFace(c,34,.5));return}
  if(q.st==='fly'){if(!q.mine)el(cx,x,y-30,40,40,'#e0435e44','#e0435e',3);zoom(cx,x-Math.sign(q.vx)*34+(q.vx<0?26:0),y-44,3,14,30)}
  at0(cx,x,y-29*k,turn,1.12*k,hubcap);if(q.st==='still'&&!q.y){cx.save();cx.globalAlpha=.75;curve(cx,`M${x-13} ${y-41}q6-9 15-9`,null,'#fff',4);cx.restore()}}
const drawStack=(s,t)=>{const[x,y]=at(s.x,s.z),k=near(s.z),q=s.shake>0&&!still.matches?Math.sin(s.shake*1.4)*s.shake*.35:0;shadow(s.x,s.z,54);cx.save();cx.translate(x,y);cx.scale(k,k);for(let i=0;i<4;i++){cx.save();cx.translate(q*i*.6+(i%2?3:-2),-10-i*24);flatTire(cx,0);cx.restore()}cx.restore()};
function drawMud([mx,mz,r],i,t){const[x,y]=at(mx,mz);if(x<-r-160||x>VIEW+r+160)return;const h=r*.36*Math.sqrt(DEPTH/130);curve(cx,`M${x-r} ${y}C${x-r} ${y-h*1.2} ${x-r*.3} ${y-h*.8} ${x} ${y-h}S${x+r*1.05} ${y-h*1.1} ${x+r} ${y}S${x+r*.3} ${y+h} ${x} ${y+h}S${x-r} ${y+h*1.2} ${x-r} ${y}Z`,'#7d5a3c','#5d4129',4);el(cx,x-r*.3,y-h*.3,r*.3,h*.14,'#b08a62',null);el(cx,x+r*.35,y+h*.25,r*.2,h*.1,'#b08a62',null);
  // The hose that nobody turned off
  const d=`M${x+r*.9} ${FLOOR-2}C${x+r*1.5} ${FLOOR+24} ${x+r*.4} ${y-h-34} ${x+r*.36} ${y-h*.5-20}`;curve(cx,d,null,INK,12);curve(cx,d,null,'#4f9a58',7);for(let j=0;j<4;j++){const k=(t*1.7+j/4)%1;el(cx,x+r*.36-k*26,y-h*.5-20+k*k*26,3.6,4.6,'#a9d8ee',INK,1.5)}}

// ---------- The pages before and after ----------
const poss=(c,who,x,s,st,t,dir=1)=>pageAt(c,x,108,s,c=>{c.scale(dir,1);possumBoss(who)(c,st,t)});
const buckUp=(c,x,k,f)=>{c.save();c.beginPath();c.rect(x-150,TOP-40,300,FLOOR-TOP+36);c.clip();c.translate(x,FLOOR+10+(1-k)*170);c.scale(.95,.95);CAST.buck.draw(c,f/60);rr(c,-62,-74,124,74,5,'#e3b277',INK,4.5);W('CATCH!',0,-29,28,c);for(const s of[-1,1])el(c,s*62,-52,11,10,'#fffaf0',INK,3);c.restore()};
const ALL_DEAD='Now they’re really dead. Extremely.';
SCENES.ted={after:'buck',n:'Ted’s Place',blurb:'Cousin Buck’s junk keeps going missing. Swipe the hubcaps, and watch where they go!',alt:'Polkadot in the junkyard at Ted’s Place',wall:yardWall,crate:'#c9a274',
tips:t=>['Swipe a hubcap, and it bowls over everybody in its way!','A tin can helmet? A hubcap knocks it right off.','Roaches! They only pretend to be beaten. Hit them again.','A rat in a tire! Step aside when it rolls. Mud is slippery.','Let them charge through the mud. They fall on their faces!','What a crowd! Get them in a line, then swipe a hubcap.',''],
goal:G=>G.love>=LOVE?G.foes.some(f=>f.st==='dizzy')?'Catch any that are left!':ALL_DEAD:G.boss?['Their hubcaps come right at you. Swipe them back!','They only move behind your back. Turn away, then spin round and swipe!','Out of the red lane! Then swipe a hubcap at them.'][G.love]:'Swipe a hubcap at them!',
won:G=>['Ted’s Place is clear!',`Dot caught ${G.caught.length} rodents. Two possums are lying in the yard, and one of them is humming.`],
back(c,G,t){const b=G.buck;if(b&&b.f<100){const k=Math.min(1,b.f/12,(100-b.f)/14);buckUp(c,mid(b.x-G.cam,90,VIEW-90),k,G.t)}},
items(G,t,add){G.mud.forEach((m,i)=>add(-3,()=>drawMud(m,i,t)));for(const s of G.stacks)if(s.x>G.cam-90&&s.x<G.cam+VIEW+90)add(s.z,()=>drawStack(s,t));
  const show=!G.swiped&&G.wave<2||G.boss?.st==='train';for(const q of G.caps)if(q.x>G.cam-70&&q.x<G.cam+VIEW+70)add(q.z,()=>{drawCap(q,t);if(show&&q.st==='still'&&!q.tire){const[x,y]=at(q.x,q.z),m=y-88+wave(t,4,5);poly(cx,[[x-13,m],[x+13,m],[x,m+17]],'#ffc933',INK,3.5)}});
  const b=G.boss;if(!b)return;const tr=b.train;
  if(b.st==='toss')for(const p of b.pals)if(p.st==='wind'){const x=p.x-G.cam;add(-1,()=>p.swat?el(cx,x+p.face*66,FLOOR+p.z,64,23,'#e0435e44','#e0435e',3):lane(p.z,p.face<0?0:x,p.face<0?x:VIEW,flash(p.f)))}
  if(b.st==='quiet')for(const p of b.pals)if(p.st==='wind')add(-1,()=>el(cx,p.x-G.cam+p.face*66,FLOOR+p.z,64,23,'#e0435e44','#e0435e',3));
  if(tr&&(tr.st==='wind'||tr.st==='roll'))add(-1,()=>{const x=tr.x-G.cam;lane(tr.z,tr.dir<0?0:x,tr.dir<0?x:VIEW,tr.st==='wind'&&flash(tr.f))});
  if(tr)add(tr.z+.1,()=>drawTrain(b,t));
  // Beaten for good, they take turns looking whether he is gone
  for(const p of b.pals)if(p.st!=='ride'){p.peek=b.st==='end'&&(t+(p.who==='leader'?0:2))%4<1.6;add(p.z,()=>drawPossum(p,t))}},
over(c,G,t){const g=c.createRadialGradient(VIEW*.6,250,VIEW*.35,VIEW*.6,250,VIEW*.85),u=Math.min(1,G.cam/4500);g.addColorStop(0,'#3a1f4400');g.addColorStop(1,`rgba(58,31,68,${.12+u*.3})`);c.fillStyle=g;c.fillRect(-20,TOP-20,VIEW+40,EDGE-TOP+40);
  for(let i=0;i<14*u;i++){const x=((hash(i)*VIEW*1.3+wave(t+i*3,.5,40)-G.cam*.5)%(VIEW+80)+VIEW+80)%(VIEW+80)-40,y=190+hash(i+20)*230+wave(t+i,1.1,16),k=.5+wave(t+i*2,2.3,.5);el(c,x,y,9,9,`rgba(255,240,140,${k*.3})`,null);el(c,x,y,2.8,2.8,`rgba(255,248,190,${.3+k*.7})`,null)}},
talks:[
// Newton, Principia (1687), the first law of motion
[{s:'Newton said a thing keeps moving until something stops it. So do hubcaps!',art:(c,t)=>{dotAnd(c,t,-150,{lean:.2,aF:[-.1,44]});const x=-40+(t*110)%230;zoom(c,x-26,48,3,14,26);at0(c,x,66,t*8,1.3,hubcap);curve(c,'M-60 98H240',null,'#c9b98a',5)}},
 {s:'Tires send them back. And I can hold up or down to aim.',art:(c,t)=>{dotAnd(c,t,-170,{lean:.2,aF:[-.1,44]},1,.72);for(let i=0;i<4;i++)pageAt(c,170,84-i*24,1,c=>flatTire(c,0));at0(c,20,20,t*6,1.1,hubcap);c.setLineDash([9,9]);curve(c,'M-90 60L112 60L-40-40',null,'#e0435e',5);c.setLineDash([]);poly(c,[[-52,-48],[-30,-44],[-42,-28]],'#e0435e',null)}}],
[{who:'Possum',v:'tedjunk',s:'Hold it, city cat! That junk is ours. We stole it fair and square.',art:(c,t)=>{poss(c,'muscle',-96,1.2,'idle',t);poss(c,'leader',86,1.35,t%3<1.5?'idle':'wind',t,-1)}},
 {s:'Possums play dead when they’re in trouble. They’re very good at it.',art:(c,t)=>{pageAt(c,40,86,1.35,c=>possumBoss('leader')(c,'end',t));dotAnd(c,t,-170,{lean:-.1,aF:[-.2,34]},1,.8)}},
 // Descartes, Meditations on First Philosophy (1641), the first one
 {s:'Descartes said never to fully trust anything that has fooled you once.',art:(c,t)=>{pageAt(c,70,92,1,c=>{rr(c,-54,-150,108,146,6,'#8a4f5e',INK,5);rr(c,-44,-140,88,126,4,null,'#ffd98a',3);W('DESCARTES',0,-92,15,c,'#ffd98a');W('?',0,-38,48,c,'#ffd98a')});dotAnd(c,t,-120,{aF:[-.9,34],lean:.06},1,.9)}}],
[{who:'Possum',v:'tedworld',s:'Goodbye, cruel world. Tell my hubcaps I love them.',art:(c,t)=>pageAt(c,-10,84,1.7,c=>{possumBoss('leader')(c,'end',t);if(t%3<1.2){el(c,59,-23,6.5,7,'#fff',INK,2.6);el(c,60,-23,3,4,INK,null)}})},
 {who:'The other possum',v:'tedbleh',s:'Is it my turn? Oh! Um. Bleh.',art:(c,t)=>pageAt(c,-10,84,1.6,c=>{possumBoss('muscle')(c,'end',t);if(t%2<1.4){el(c,59,-23,6.5,7,'#fff',INK,2.6);el(c,60,-23,3,4,INK,null)}})},
 {s:'I can see you breathing.',art:(c,t)=>{pageAt(c,60,84,1.35,c=>{c.scale(1,1+wave(t,5,.05));possumBoss('leader')(c,'end',t)});dotAnd(c,t,-150,{lean:.2,aF:[-.6,34]},1,.95)}},
 {who:'Possum',v:'tedbreath',s:'That is just the wind.',art:(c,t)=>pageAt(c,-10,84,1.7,c=>{c.scale(1,1+wave(t,5,.05));possumBoss('leader')(c,'end',t);el(c,59,-23,6.5,7,'#fff',INK,2.6);el(c,60+wave(t,3,2),-23,3,4,INK,null)})}]],
barks:['What a lovely pile of absolutely everything.','One cat’s trash. Let’s find out what it’s for.'],
foeBarks:{roach:['Shoes. This is why people wear shoes.'],tire:['Now that is a well-rounded rat.']},
shouts:{tedhowdy:['buck','Howdy, cousin! Go on, give that hubcap a whack!'],tedcatch:['buck','Here ya go, cousin! Catch!'],tedbehind:['buck','Behind you, cousin!'],tedbehind2:['buck','Look out! She’s up again!'],
 tedow:['the-muscle','Ow! That is my own hubcap!'],tedow2:['the-leader','Ow! Watch the curlers!'],teddead:['the-leader','Oh no, we are dead. Go on home now.'],tedfooled:['the-leader','Ha! Fooled you!'],tedhi:['the-muscle','Uh... hi.'],tedshoot:['the-leader','Aw, shoot! He saw me!'],tedpush:['the-leader','Push me! Faster! Get him!'],tedleft:['the-muscle','You said left!']},
hear:{howdy:()=>bossSay('tedhowdy'),
 cap:e=>{G.swiped=1;shakeT=Math.max(shakeT,4);pop(e,e.back?'RIGHT BACK!':'FWING!',e.back?'#b5e0a4':'#dfe7ee');beep(1500,2300,.16,'triangle',.07);beep(700,500,.3,'sine',.05,.05)},
 boing:e=>{pop(e,'BOING!','#c4ecf2');beep(180,460,.16,'triangle',.11)},bowl:e=>{pop(e,e.n===2?'DOUBLE!':e.n===3?'TRIPLE!':'STRIKE!','#ffc933',1);beep(500+e.n*140,900+e.n*140,.14,'square',.05)},
 clank:e=>{burst(e,5,'#dfe7ee');[1400,1100,1250].forEach((f,i)=>beep(f,f*.9,.08,'triangle',.05,i*.07))},toss:()=>{if(!G.tossed){G.tossed=1;bossSay('tedcatch')}tell('Cousin Buck throws you a hubcap!',160)},
 mud:e=>{burst(e,8,'#7d5a3c');beep(300,120,.22,'sine',.07)},slipped:e=>{pop(e,'WHOOPS!','#e3b277',1);burst(e,12,'#7d5a3c');beep(500,120,.3,'triangle',.08)},
 playdead:e=>{beep(700,300,.25,'sine',.05)},getup:e=>{pop(e,'SURPRISE!','#ffc933');beep(300,800,.14,'square',.04)},
 tireoff:e=>{pop(e,'POP!','#c3ccd6',1);beep(200,900,.12,'triangle',.1)},hatoff:e=>{pop(e,'CLONK!','#c3ccd6',1);beep(900,600,.14,'triangle',.08)},roll:()=>beep(130,360,.6,'sawtooth',.035),
 throw:()=>beep(700,1500,.24,'triangle',.06),wham:e=>{shakeT=9;burst(e,8,'#c9b98a');beep(140,40,.22,'triangle',.13)},
 possum:e=>{burst(e,12,'#ffe07a',{star:1});bossSay(e.who==='muscle'?'tedow':'tedow2');if(e.n<2)tell(e.round==='toss'?'Good one! Now they’re both throwing.':'Got her! Once more. Turn your back...',300)},
 fake:()=>{bossSay('teddead');tell('That was easy. Wasn’t it?',240)},fooled:e=>{pop(e,'GOTCHA!','#ff9fb8',1);bossSay('tedfooled');tell('They only move when you look away! Turn your back, then spin round and swipe.',560)},
 behind:e=>{pop(e,'hee hee','#ffe07a');G.told=(G.told||0)+1;if(G.told<5)bossSay(G.told%2?'tedbehind':'tedbehind2');beep(500,760,.1,'sine',.06);beep(500,760,.1,'sine',.06,.14)},
 flop:e=>{burst(e,5,'#c9b98a');beep(160,60,.12,'triangle',.1)},scoot:e=>{pop(e,'scoot, scoot','#dfe7ee');beep(120,170,.5,'sawtooth',.02)},
 gotyou:e=>{pop(e,'UH-OH!','#b5e0a4',1);bossSay(e.who==='muscle'?'tedhi':'tedshoot');tell('Caught her! Swipe!',110);beep(800,300,.2,'square',.05)},
 shh:e=>{pop(e,'Ow! I mean... dead.','#dfe7ee');beep(400,300,.1,'sine',.06)},toobig:e=>pop(e,'Not a rodent!','#c4ecf2'),
 train:()=>{bossSay('tedpush');tell('Get out of the red lane! Or wait until they roll, and swipe a hubcap at them.',560)},
 crash:e=>{shakeT=18;pop(e,'CRASH!','#ff7043',1);burst(e,18,'#ffe07a',{star:1});bossSay('tedleft');[300,220,150].forEach((f,i)=>beep(f,f*.4,.2,'square',.07,i*.07));if(e.n<2)tell('What a crash! One more like that. They’re faster now.',320)}}};
})();
