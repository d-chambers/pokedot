// How the She Shed looks and sounds. The rules are in rules-sheshed.js, and scenes.js says what every part is for.
"use strict";
(()=>{
const RULES=STAGES.sheshed,{GROW,LOCK,SWOOP,LAND,RIDE,GLOW,GLIDE,PERCH}=RULES.times,WOOL=['#e0435e','#4b9bc4','#ffc933','#8d6bd1','#5fae7a','#ff9fb8','#f08a3c'],FACE='Grandstander,sans-serif';
const words=(c,s,x,y,size,col,line)=>{c.font=`800 ${size}px ${FACE}`;c.textAlign='center';c.lineJoin='round';if(line){c.strokeStyle=line;c.lineWidth=6;c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)};
// ---------- Things ----------
function ball(c,x,y,r,i=0,turn=0){at0(c,x,y,turn,r/20,c=>{const q=WOOL[i%7];el(c,0,0,20,20,q);curve(c,'M-17-8Q0 2 12-15M-19 2Q2 9 18-6M-12 14Q4 13 16 7M-7-18Q-14 0-4 18',null,shade(q,.45),2.6);el(c,0,0,20,20,null)})}
// Cross stitch in a frame. A thin grid over the letters makes them look stitched
function stitch(c,x,y,rows,o={}){const size=o.size||22,w=o.w||Math.max(...rows.map(r=>r.length))*size*.66+44,h=o.h||rows.length*(size+5)+44,col=o.col||'#c93f63';at0(c,x,y,o.rot||0,1,c=>{rr(c,-w/2,-h/2,w,h,5,o.frame||'#c98d4c',INK,4);rr(c,-w/2+8,-h/2+8,w-16,h-16,2,'#fff8ea',INK,2);
    for(let i=0;i<w/14-2;i++)for(const s of[-1,1]){const X=-w/2+18+i*14,Y=s*(h/2-14);curve(c,`M${X-2.5} ${Y-2.5}l5 5m0-5l-5 5`,null,WOOL[i%2?4:0],1.8)}
    rows.forEach((r,i)=>words(c,r,0,(i-(rows.length-1)/2)*(size+5)+size*.36,size,Array.isArray(col)?col[i%col.length]:col));
    c.strokeStyle='#fff8ea99';c.lineWidth=.9;c.beginPath();for(let X=-w/2+12;X<w/2-10;X+=4){c.moveTo(X,-h/2+20);c.lineTo(X,h/2-20)}c.stroke();
    // The needle is still in the one that she never finished
    if(o.needle){curve(c,`M${w/2-38} ${h/2-34}q10 26 18 20t4 40`,null,'#c93f63',2.4);curve(c,`M${w/2-16} ${h/2+28}l5 24`,null,INK,5);curve(c,`M${w/2-16} ${h/2+28}l5 24`,null,'#dfe7ee',2)}})}
const pot=(c,x,y,k=1,bloom=0)=>at0(c,x,y,0,k,c=>{if(bloom){curve(c,'M0-26V-56M0-34Q-14-44-18-52M0-38Q14-46 18-56',null,'#4f8f3a',4);if(bloom>1)flower(c,0,-54,['','','#ff7aa2','#ffc933','#b48cf0'][bloom]||'#fff',2.6)}curve(c,'M-17-24L-12 0H12L17-24Z','#d0764c');rr(c,-20,-31,40,10,3,'#e08a5c')});
function hanging(c,x,len,t,i){at0(c,x,0,wave(t+i,1.1,.035),1,c=>{curve(c,`M0 0V${len-34}M0 ${len-34}L-20 ${len}M0 ${len-34}L20 ${len}`,null,INK,2.6);for(const[a,b,r]of[[-22,8,.7],[22,10,-.7],[-30,28,.9],[30,32,-.9],[-12,34,.4],[12,40,-.4]])curve(c,`M0 ${len}Q${a} ${len+b*.2} ${a*1.1} ${len+b+16}`,null,'#4f8f3a',4),el(c,a*1.1,len+b+16,7,10,'#76b84a',INK,2,r);curve(c,`M-22 ${len-4}L-15 ${len+20}H15L22 ${len-4}Z`,'#fff8ea');curve(c,`M-18 ${len+6}H18`,null,'#4b9bc4',4)})}
const basket=(c,x,y,k=1)=>at0(c,x,y,0,k,c=>{for(const[a,b,r,i]of[[-24,-42,15,1],[24,-42,16,3],[0,-49,18,5]])ball(c,a,b,r,i);curve(c,'M-44-40Q-38 0-28 2H28Q38 0 44-40Q0-26-44-40Z','#d9a05c');curve(c,'M-40-26Q0-12 40-26M-35-12Q0 2 35-12M-20-34L-15 1M0-31V2M20-34L15 1',null,'#8c5a34',2.6)});
const gnome=(c,x,y,k,back,i)=>at0(c,x,y,0,k,c=>{curve(c,'M-20 0Q-24-30 0-34Q24-30 20 0Z',WOOL[(i+1)%7]);if(!back){el(c,0,-36,14,13,'#ffd2b4');curve(c,'M-15-34Q-12 0 0-4Q12 0 15-34Q0-22-15-34Z','#fff');for(const e of[-5,5])el(c,e,-39,2.2,2.6,INK,null);el(c,0,-34,4,3.4,'#f0a58c',INK,1.6)}curve(c,'M-18-40Q-6-52 2-84Q12-56 18-40Q0-48-18-40Z',WOOL[i%7])});
// A dressmaker's dummy. In the dark they look like a crowd
const dummy=(c,x,y,k,col,hat)=>at0(c,x,y,0,k,c=>{curve(c,'M0-60V-6M-22 0Q0-14 22 0',null,INK,10);curve(c,'M0-60V-6M-22 0Q0-14 22 0',null,'#8c5a34',4.5);curve(c,'M-22-150Q0-140 22-150Q32-120 18-106Q30-74 26-58H-26Q-30-74-18-106Q-32-120-22-150Z',col);curve(c,'M0-144V-60M-18-106Q0-98 18-106',null,INK+'66',2);rr(c,-6,-164,12,18,4,'#8c5a34');if(hat)at0(c,2,-166,.06,2.1,c=>HATS.straw(c))});
function window1(c,x,t,night){rr(c,x-78,62,156,126,8,night?'#3a4a86':'#bfe6f2',INK,5);c.save();c.beginPath();c.rect(x-75,65,150,120);c.clip();if(night){el(c,x+26,102,24,24,'#fff4c4',null);el(c,x+36,95,20,20,'#3a4a86',null);for(const[a,b]of[[-52,88],[-20,112],[-46,150],[56,150]])star(c,x+a,b,5+wave(t+a,2,1),'#ffe9a3',null)}else{curve(c,`M${x-80} 164Q${x-20} 136 ${x+80} 156V190H${x-80}Z`,'#93c353',null);for(let i=0;i<7;i++)flower(c,x-64+i*21,172+i%2*7,WOOL[(i*3)%7],1.7);el(c,x+46,88,15,15,'#ffe07a',null);
      // A butterfly goes past now and then
      const k=(t*.09+x*.01)%1.4,w=Math.abs(wave(t,11,7))+3,bx=x-90+k*180,by=126+Math.sin(k*13)*18;for(const s of[-1,1])el(c,bx+s*w*.6,by,w,9,'#ff9fb8',INK,2,s*.4)}c.restore();curve(c,`M${x} 64V186M${x-76} 122H${x+76}`,null,'#fff8ea',7);rr(c,x-78,62,156,126,8,null,INK,5);
  if(!night){for(const s of[-1,1]){curve(c,`M${x+s*88} 52Q${x+s*92} 120 ${x+s*74} 200Q${x+s*48} 130 ${x+s*20} 54Z`,'#ff9fb8');curve(c,`M${x+s*72} 60Q${x+s*76} 120 ${x+s*70} 178`,null,'#d9708c',3)}rr(c,x-98,46,196,12,5,'#c98d4c')}}
const bulbs=(c,cam,t,y=30)=>{for(let i=Math.floor(cam/220)-1;i<=(cam+VIEW)/220+1;i++){const x=i*220-cam;curve(c,`M${x} ${y}Q${x+110} ${y+40} ${x+220} ${y}`,null,INK,3);for(let k=1;k<6;k++){const X=x+k*36.6,Y=y+40*4*(k/6)*(1-k/6)*.5+9;el(c,X,Y,6,8,WOOL[(i*5+k+70)%7],INK,2);el(c,X-1.6,Y-2,1.8,2.4,'#fff',null)}}};
// ---------- Upstairs ----------
function upstairs(c,cam,t){c.fillStyle='#efd9c3';c.fillRect(0,0,VIEW,FLOOR);for(let i=Math.floor(cam/58);i<=(cam+VIEW)/58+1;i++){const x=i*58-cam;c.fillStyle=['#f3dfcb','#ecd3bb','#f0dac5'][Math.floor(hash(i)*3)];c.fillRect(x,0,56,FLOOR);c.fillStyle='#d5b698';c.fillRect(x+56,0,2,FLOOR)}
  // Mint boards along the bottom
  c.fillStyle='#a9d3bd';c.fillRect(0,262,VIEW,FLOOR-262);for(let i=Math.floor(cam/58);i<=(cam+VIEW)/58+1;i++)curve(c,`M${i*58-cam} 270V${FLOOR-10}`,null,'#8dbba3',3);rr(c,-10,254,VIEW+20,13,2,'#fff8ea',INK,3.5);
  placed([330,1090,1828,2420],cam,240,x=>{window1(c,x,t);beam(c,'#fff3c433',x,186,60,150,60)});
  // Garden tools, each on its own nail. The smallest hook is for the smallest helper
  placed([600],cam,220,x=>{rr(c,x-118,76,236,146,6,'#e6c79a',INK,4.5);const tool=(X,f)=>at0(c,x+X,96,wave(t+X,1.3,.03),1,c=>{el(c,0,-4,3,3,INK,null);f(c)});
    tool(-88,c=>{rr(c,-4,0,8,48,3,'#c47a3c');curve(c,'M-15 48H15L11 86Q0 100-11 86Z','#b9c4ce')});tool(-42,c=>{rr(c,-4,0,8,56,3,'#e0435e');curve(c,'M-15 58H15M-15 58V82M-5 58V86M5 58V86M15 58V82',null,INK,7);curve(c,'M-15 58H15M-15 58V82M-5 58V86M5 58V86M15 58V82',null,'#b9c4ce',3)});
    tool(8,c=>{for(const s of[-1,1]){curve(c,`M0 44Q${s*18} 66 ${s*10} 92`,null,INK,10);curve(c,`M0 44Q${s*18} 66 ${s*10} 92`,null,'#5fae7a',5)}poly(c,[[-7,46],[0,2],[7,46]],'#dfe7ee')});tool(56,c=>{for(const s of[-9,9]){curve(c,`M${s} 4V40Q${s+10} 36 ${s+7} 24M${s} 40Q${s-5} 58 ${s-6} 62`,null,INK,14);curve(c,`M${s} 4V40Q${s+10} 36 ${s+7} 24M${s} 40Q${s-5} 58 ${s-6} 62`,null,'#ffc933',8)}});
    tool(96,c=>{rr(c,-2,0,4,14,1,'#c47a3c',INK,2);curve(c,'M-5 14H5L3 26H-3Z','#b9c4ce',INK,2)})});
  placed([850],cam,120,x=>{
    // The clock. Somebody is looking out of the little door
    curve(c,`M${x} 196V${236+wave(t,3,2)}`,null,INK,4);at0(c,x,196,wave(t,3,.28),1,c=>{curve(c,'M0 0V40',null,INK,4);el(c,0,46,10,10,'#ffc933')});poly(c,[[x-62,110],[x,58],[x+62,110]],'#a5533f',INK,4.5);rr(c,x-48,108,96,92,5,'#c98d4c',INK,4.5);el(c,x,162,28,28,'#fff8ea');for(let i=0;i<12;i++)el(c,x+Math.sin(i*TAU/12)*22,162-Math.cos(i*TAU/12)*22,1.8,1.8,INK,null);curve(c,`M${x} 162V146M${x} 162L${x+12} 168`,null,INK,3.5);const k=t%9;rr(c,x-17,88,34,28,4,'#4a2c26',INK,3);if(k<5)for(const s of[-7,7]){el(c,x+s,102,6,k%2.6<.15?1:6.4,'#ffb52e',INK,2);if(k%2.6>.15)el(c,x+s+(k<2.5?-2:2),102,2.6,3,INK,null)}});
  // Wool, sorted by nobody
  placed([1400],cam,240,x=>{rr(c,x-130,66,260,186,6,'#c98d4c',INK,5);for(let r=0;r<3;r++)for(let k=0;k<4;k++){const X=x-120+k*62,Y=75+r*58;rr(c,X,Y,54,50,3,'#7c4a2e',INK,3);const n=(r*4+k);if(n===6){el(c,X+27,Y+34,22,15,'#b9a69a');curve(c,`M${X+12} ${Y+30}q6 5 11 0`,null,INK,2.6);el(c,X+13,Y+20,6,6,'#f2a9a6');words(c,'z',X+40+wave(t,2,2),Y+16,15,'#fff8ea')}else{ball(c,X+16,Y+36,12,n);ball(c,X+38,Y+36,12,n+3);if(n%3)ball(c,X+27,Y+18,12,n+5)}}});
  // Her sewing machine, and a scarf that got out of hand
  placed([2060],cam,300,x=>{rr(c,x-120,FLOOR-104,240,15,4,'#c98d4c',INK,4.5);for(const k of[-104,90])rr(c,x+k,FLOOR-90,15,86,3,'#a8683c',INK,4);curve(c,`M${x-66} ${FLOOR-105}V${FLOOR-152}Q${x-66} ${FLOOR-166} ${x-50} ${FLOOR-166}H${x+18}Q${x+34} ${FLOOR-166} ${x+34} ${FLOOR-150}V${FLOOR-105}H${x+10}V${FLOOR-138}H${x-44}V${FLOOR-105}Z`,'#3f6f8f');el(c,x+40,FLOOR-146,9,15,'#ffc933');curve(c,`M${x-55} ${FLOOR-124}V${FLOOR-106}`,null,'#dfe7ee',4);
    for(let i=0;i<9;i++){const Y=FLOOR-98+i*13;curve(c,`M${x-98} ${Y}h44v13h-44Z`,WOOL[i%2?2:0],INK,2.6)}for(let i=0;i<7;i++)curve(c,`M${x-98+i*7} ${FLOOR+19}v9`,null,INK,2.6)});
  placed([160,1640],cam,240,x=>{rr(c,x-112,FLOOR-88,224,14,4,'#e3b277',INK,4.5);for(const k of[-98,84])rr(c,x+k,FLOOR-75,14,71,3,'#c98d4c',INK,4);[2,1,3,4].forEach((b,i)=>pot(c,x-78+i*50,FLOOR-88,1,b));for(let i=0;i<3;i++)pot(c,x-56+i*7,FLOOR-8-i*13,1.1);
    curve(c,`M${x+20} ${FLOOR-46}h52v40h-52ZM${x+72} ${FLOOR-20}l30-24`,'#7fb2e5');curve(c,`M${x+24} ${FLOOR-46}q22-26 44 0`,null,INK,5);el(c,x+103,FLOOR-46,6,9,'#7fb2e5',INK,3,-.7)});
  placed([1240],cam,120,x=>dummy(c,x,FLOOR-2,1.08,'#8a78cf',1));placed([2230],cam,120,x=>gnome(c,x,FLOOR+2,1.15,0,0));
  // What the walls have to say
  placed([100],cam,170,x=>stitch(c,x,162,['HOME IS','WHERE THE','YARN IS'],{size:20}));placed([1622],cam,170,x=>stitch(c,x,138,['A ROLLING','YARN GATHERS','MICE'],{size:20,col:['#3f7fb0','#3f7fb0','#c93f63']}));placed([2060],cam,180,x=>stitch(c,x,122,['PATIENCE','IS A VIRT'],{size:21,w:206,needle:1,col:'#7d55c7'}));placed([2690],cam,190,x=>stitch(c,x,140,['DOWN IS EASY.','UP IS ANOTHER','STORY.'],{size:19,col:['#c93f63','#3f7fb0','#3f7fb0']}));
  for(const[p,l]of[[230,60],[470,84],[960,66],[1740,40],[2560,70]])placed([p],cam,90,x=>hanging(c,x,l+26,t,p));bulbs(c,cam,t);
  // Pale boards, and a rug here and there
  c.fillStyle='#d9ab74';c.fillRect(0,FLOOR-8,VIEW,EDGE-FLOOR+8);c.fillStyle='#0000001c';c.fillRect(0,FLOOR-8,VIEW,11);c.strokeStyle='#bd8c56';c.lineWidth=2.4;for(let i=Math.floor(cam/110)-2;i<=(cam+VIEW)/110+2;i++)floorLine(c,i*110-cam);
  placed([420,1300,2050],cam,330,x=>{const y=FLOOR+78,X=VIEW/2+(x-VIEW/2)*1.09;for(const[r,q]of[[1,'#e98aa0'],[.82,'#fff1d6'],[.64,'#7fc0b4'],[.46,'#fff1d6'],[.28,'#ffc933']])el(c,X,y,230*r,46*r,q,r===1?'#b9607a':null,4)})}
// ---------- Downstairs ----------
function downstairs(c,cam,t,o={}){c.fillStyle='#4a4570';c.fillRect(0,0,VIEW,FLOOR);for(let r=0;r<5;r++)for(let i=Math.floor((cam-r%2*46)/92);i<=(cam+VIEW)/92;i++){const x=i*92+r%2*46-cam,y=62+r*61;c.fillStyle=['#544f7e','#4d4876','#5a5586'][Math.floor(hash(i*3+r)*3)];c.beginPath();c.roundRect(x+2,y+2,88,57,8);c.fill()}
  placed([3900,4640,5300,6170,6660,7420],cam,220,x=>{window1(c,x,t,1);beam(c,'#a9b8ff1c',x,186,62,120,50)});
  // The end of the slide
  placed([3360],cam,200,x=>{curve(c,`M${x-120} 40Q${x-108} 250 ${x+34} ${FLOOR+6}H${x-36}Q${x-176} 260 ${x-190} 40Z`,'#ffc933',INK,5);curve(c,`M${x-150} 40Q${x-138} 256 ${x-4} ${FLOOR-6}`,null,'#fff0a8',7);stitch(c,x+92,150,['THAT WAS','THE FUN PART'],{size:18})});
  placed([3560,4180,4700,5560,6060],cam,100,x=>basket(c,x,FLOOR+4,1.05));
  placed([4450,5880],cam,260,x=>{for(const y of[FLOOR-150,FLOOR-84]){rr(c,x-120,y,240,12,3,'#8a5a3c',INK,4);for(let i=0;i<5;i++){const X=x-96+i*48;if((i+y)%3===0)pot(c,X,y,.9);else{rr(c,X-16,y-38,32,38,6,'#a9d3bdcc',INK,3);el(c,X,y-10,11,7,WOOL[(i+y)%7],null);rr(c,X-14,y-44,28,9,3,'#c3ccd6',INK,2.6)}}}for(const k of[-114,102])rr(c,x+k,FLOOR-168,12,164,2,'#8a5a3c',INK,4)});
  // Garden gnomes on their winter holiday. One of them does not want to look
  placed([5080,7230],cam,240,x=>{for(let i=0;i<4;i++)gnome(c,x-84+i*56,FLOOR+2,1.1,i===2,i+1)});
  placed([3740,5710],cam,200,x=>{dummy(c,x-46,FLOOR-2,1.02,'#7fc0b4');dummy(c,x+38,FLOOR,1.12,'#c98a9a',1)});
  placed([4080,6290],cam,120,x=>{rr(c,x-52,FLOOR-66,104,68,4,'#c49a6c',INK,4);curve(c,`M${x-52} ${FLOOR-52}H${x+52}`,null,'#8a6238',4);words(c,x+cam<5000?'XMAS':'MORE',x,FLOOR-28,21,INK);words(c,x+cam<5000?'LIGHTS':'YARN',x,FLOOR-9,19,INK)});
  placed([4050],cam,170,x=>stitch(c,x-10,196,['LAMPS ON,','OWL GONE'],{size:22}));placed([4900],cam,170,x=>stitch(c,x+10,140,['NET NOW,','NAP LATER'],{size:22,col:'#3f7fb0'}));placed([5480],cam,190,x=>stitch(c,x,150,['BUTTONS','NEVER BLINK'],{size:21,col:'#7d55c7'}));placed([6400],cam,190,x=>stitch(c,x-60,122,['OWL BE','WATCHING YOU'],{size:19}));
  if(!o.bare)for(const x of[6520,6800,7080])placed([x],cam,130,x=>{curve(c,`M${x-66} 40V${FLOOR-PERCH}M${x+66} 40V${FLOOR-PERCH}`,null,INK,5);rr(c,x-78,FLOOR-PERCH-4,156,13,6,'#a8683c',INK,4)});
  c.fillStyle='#6b4a38';c.fillRect(0,0,VIEW,42);curve(c,`M0 42H${VIEW}`,null,INK,5);for(let i=Math.floor(cam/210);i<=(cam+VIEW)/210+1;i++)rr(c,i*210-cam-18,-6,36,62,3,'#83604a',INK,4);
  c.fillStyle='#69577d';c.fillRect(0,FLOOR-6,VIEW,EDGE-FLOOR+6);c.fillStyle='#00000030';c.fillRect(0,FLOOR-6,VIEW,13);c.strokeStyle='#584869';c.lineWidth=2.6;for(let i=Math.floor(cam/130)-2;i<=(cam+VIEW)/130+2;i++)floorLine(c,i*130-cam);curve(c,`M0 ${FLOOR+58}H${VIEW}`,null,'#584869',2.6);
  for(let i=Math.floor(cam/150)-1;i<=(cam+VIEW)/150+1;i++){const z=20+hash(i+40)*(EDGE-420),x=scatter(cam,i*150+hash(i)*90,z);at0(c,x,FLOOR+z,hash(i+7)*3,.8,feather)}}
const feather=c=>{curve(c,'M-15 0Q0-10 17 0Q0 8-15 0Z','#b98a5c',INK,2.4);curve(c,'M-21 0H10',null,INK,1.8)};
const shed=(c,cam,room,t,o)=>room?downstairs(c,cam,t,o):upstairs(c,cam,t);
// ---------- Lamps ----------
// Each one stands on an egg timer
function lamp(c,k,t){const on=k>0,low=k>0&&k<.16,q=on;if(q){c.save();c.globalAlpha=low?.45:1;const g=c.createRadialGradient(0,-104,8,0,-104,96);g.addColorStop(0,'#ffe79aaa');g.addColorStop(1,'#ffe79a00');c.fillStyle=g;c.fillRect(-96,-200,192,192);c.restore()}
  curve(c,'M0-90V-14',null,INK,10);curve(c,'M0-90V-14',null,'#c98d4c',4.5);el(c,0,-6,24,9,'#c98d4c');el(c,0,-22,16,16,'#fff8ea');if(on){c.beginPath();c.moveTo(0,-22);c.arc(0,-22,12.5,-Math.PI/2,-Math.PI/2+TAU*k);c.closePath();c.fillStyle=low?'#e0435e':'#5fae7a';c.fill()}curve(c,`M0-22L${Math.sin(k*TAU)*11} ${-22-Math.cos(k*TAU)*11}`,null,INK,3);
  curve(c,'M-20-124H20L38-82H-38Z',q?'#ffe07a':'#c496b4',INK,4);for(let i=0;i<8;i++)curve(c,`M${-35+i*10}-81v9`,null,q?'#e0435e':'#6b4a6a',4);curve(c,'M-8-122L-16-84M8-122L16-84',null,q?'#fff6c4':'#c09ab6',3)}
// ---------- Luna ----------
// Loops of yarn around her, n = how many balls
const loops=(c,n)=>{for(let i=0;i<n*3;i++){const y=-26-i*9.5,w=38+Math.sin(i*.45)*12;curve(c,`M${-w} ${y+(i%2?6:-4)}Q0 ${y+13} ${w} ${y+(i%2?-4:6)}`,null,INK,8);curve(c,`M${-w} ${y+(i%2?6:-4)}Q0 ${y+13} ${w} ${y+(i%2?-4:6)}`,null,WOOL[Math.floor(i/3)%7],4.6)}};
const wings='M0-20C10-20 16-10 18-6C40-22 78-20 104 4C84 0 78 12 70 8C62 18 50 12 44 14C34 22 24 14 18 16C12 30-12 30-18 16C-24 14-34 22-44 14C-50 12-62 18-70 8C-78 12-84 0-104 4C-78-20-40-22-18-6C-16-10-10-20 0-20Z';
// Her shadow, with the ring that says where she will land
function owlShadow(c,x,y,k,rz,col,flap){el(c,x,y,62,rz,col+'33',col,3.5);c.save();c.translate(x,y);c.scale(.35+k*.5,(.35+k*.5)*rz/27*.9);c.rotate(flap*.06);curve(c,wings,'#120a24dd',null);c.restore()}
const stare=(c,x,y,t,s=1,look=0)=>{const shut=t%3.1<.16;for(const k of[-1,1]){el(c,x+k*17*s,y,14*s,shut?1.5:14*s,'#ffb52e',INK,2.5);if(!shut){el(c,x+k*17*s+look*4*s,y,7*s,8.5*s,INK,null);el(c,x+k*17*s+look*4*s+2,y-4*s,2.2*s,2.2*s,'#fff',null)}}};
const button=(c,x,y,s,col)=>{el(c,x,y,13*s,13*s,col,INK,2.5);el(c,x,y,8.6*s,8.6*s,null,shade(col,-.3),1.6);for(const a of[-3,3])for(const b of[-3,3])el(c,x+a*s,y+b*s,1.7*s,1.7*s,INK,null)};
const cushion=(c,i)=>{curve(c,'M-44-4C-58-40-50-92-46-124L-20-104Q0-110 20-104L46-124C50-92 58-40 44-4Q0 8-44-4Z',WOOL[[3,4,1][i]]);curve(c,'M-34-10Q0 0 34-10M-30-60Q0-44 30-60M0-54V-6',null,'#fff8ea99',2.6);for(const k of[-1,1])button(c,k*17,-82,1,['#ffe07a','#ffd98a','#ffe9a3'][i]);poly(c,[[-7,-68],[7,-68],[0,-56]],'#f0b93a',INK,2.4)};
// The dark, with holes in it where there is light. A small picture is enough, because it is soft
let night=null;function darkness(c,G,t,how){const s=.25,w=Math.ceil(VIEW*s),h=Math.ceil((EDGE-TOP)*s);night=night||document.createElement('canvas');if(night.width!==w||night.height!==h){night.width=w;night.height=h}const q=night.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.clearRect(0,0,w,h);q.fillStyle=`rgba(16,11,38,${how})`;q.fillRect(0,0,w,h);q.globalCompositeOperation='destination-out';q.setTransform(s,0,0,s,0,-TOP*s);
  const hole=(x,y,rx,ry,a)=>{q.save();q.translate(x,y);q.scale(1,ry/rx);const g=q.createRadialGradient(0,0,rx*.35,0,0,rx);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.beginPath();q.arc(0,0,rx,0,TAU);q.fill();q.restore()},k=G.cat;
  {const[x,y]=at(k.x,k.z,k.y);hole(x,y-50,210,190,.86)}
  for(const l of G.lamps)if(l.on>0){const[x,y]=at(l.x,l.z),dim=l.on<l.burn*.16?.6:1;hole(x,y,GLOW[0]*1.35,GLOW[1]*DEPTH/130*1.5,dim);hole(x,y-150,200,210,.95*dim)}
  const moon=(x,z,a)=>{const[X,Y]=at(x,z);hole(X,Y,150,74*DEPTH/130,a)},o=G.owl,b=G.boss;if(o.st!=='away'&&!o.held)moon(o.x,o.z,.6);if(b?.sh)moon(b.sh.x,b.sh.z,.6);if(b&&!['stalk','hide','line'].includes(b.st)){const[x,y]=at(b.x,b.z);hole(x,y-70,190,180,.9)}if(b)for(const f of b.quills)moon(f.x,f.z,.4);
  if(G.prey&&G.prey.f>40){const[x,y]=at(G.prey.x,4);hole(x,y-40,150,130,.75)}
  c.drawImage(night,0,TOP,w/s,h/s)}
// Luna in the air. down goes from 0, high up, to 1, on the floor
const flying=(c,x,y,k,dir,st,t,held)=>{c.save();c.translate(x,y);c.scale(k*dir,k);if(held)at0(c,-4,st==='walk'?-12:6,.2,1,c=>drawRodent(c,held,{t:t*2,walk:true}));owl(c,st,t);c.restore()};
function swooping(c,o,t){const[x,y]=at(o.x,o.z),down=Math.min(1,o.f/LAND),up=Math.max(0,(o.f-LAND)/(SWOOP-LAND)),h=(1-down)**2*430+up*up*520+(o.miss?up*60:0);flying(c,x-o.side*((1-down)*150-up*330),y-h+18,1.05,o.side,o.f<LAND+7&&!o.miss?'hit':'walk',t*1.6)}
// A rodent on its way to a basket: carried, dropped, and gone
function preyShow(c,p,t,add){const[x0,y0]=at(p.x0,p.z0),[x,y]=at(p.x,4),f=p.f,go=smoothly(Math.min(1,f/44)),bx=x0+(x-x0)*go,by=y0+(y-150-y0)*go;
  if(f<78)add(1e3,()=>{if(f<44)flying(c,bx,by,1,x<x0?-1:1,'walk',t*1.6,p.k);else{const q=Math.min(1,(f-44)/32);flying(c,x+q*170,y-150-q*q*430,1,1,'walk',t*1.6);at0(c,x,y-162+q*q*118,q*7,1,c=>drawRodent(c,p.k,{t,dizzy:1}))}});
  if(f>=76)add(4.2,()=>{const out=Math.max(0,(f-168)/52);if(!out){const peek=Math.min(1,Math.max(0,(f-92)/14)),squash=f<90?Math.sin((f-76)/14*3.14)*.16:0;c.save();c.beginPath();c.rect(x-90,y-260,180,240);c.clip();at0(c,x-10,y-44+(1-peek)*46,0,1,c=>drawRodent(c,p.k,{t}));c.restore();at0(c,x,y,0,1,c=>{c.scale(1+squash,1-squash);basket(c,0,0,1.05)});if(peek)ball(c,x+10,y-108,8,2)}else{const s=x>VIEW/2?-1:1;basket(c,x,y,1.05);c.save();c.globalAlpha=Math.min(1,(1-out)*4);c.translate(x+s*out*260,y+10-Math.sin(Math.min(1,out*3)*3.14)*64);c.scale(s,1);drawRodent(c,p.k,{t:t*1.7,walk:true});c.restore();c.globalAlpha=1}})}
const smoothly=k=>k*k*(3-2*k);
// ---------- The slide ----------
// Its path: down, over a bump, once around, and down into the dark
const PATH=(()=>{const p=[];let x=0,y=0;const to=(dx,f,n)=>{const x0=x,y0=y;for(let i=1;i<=n;i++)p.push([x=x0+dx*i/n,y=y0+f(i/n)])};p.push([0,0]);to(520,k=>k*k*230,40);to(300,k=>40*k-Math.sin(k*3.14)*70,30);to(360,k=>k*k*150,30);{const cx0=x,cy=y-120;for(let i=1;i<=60;i++){const a=i/60*TAU;p.push([cx0+Math.sin(a)*120+i*1.4,cy+Math.cos(a)*120])}x=cx0+84;y=cy+120}to(420,k=>k*120+Math.sin(k*9.42)*26,40);to(900,k=>k*k*560,60);// The corners get rounded off
  for(let n=0;n<14;n++)for(let i=1;i<p.length-1;i++)for(const j of[0,1])p[i][j]=(p[i-1][j]+p[i][j]*2+p[i+1][j])/4;let d=0;return p.map((q,i)=>{if(i)d+=Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1]);return[...q,d]})})();
const LONG=PATH.at(-1)[2],along=d=>{const i=Math.max(1,PATH.findIndex(p=>p[2]>=d)),a=PATH[i-1],b=PATH[i],k=(d-a[2])/(b[2]-a[2]||1);return{x:a[0]+(b[0]-a[0])*k,y:a[1]+(b[1]-a[1])*k,r:Math.atan2(b[1]-a[1],b[0]-a[0])}};
function rideShow(c,G,t){const f=still.matches?RIDE*.3:G.ride.f,k=f/RIDE,d=mid((k*.55+k*k*.42)*LONG,1,LONG-30),me=along(d),cam=along(mid(d+60,1,LONG-20)),z=1.12,X=mid(G.cat.x-G.cam,VIEW*.35,VIEW*.74),Y=TOP+(EDGE-TOP)*.62,dark=smoothly(mid((k-.45)/.4,0,1));
  const mix=(a,b)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*dark))})`;c.fillStyle=mix([243,216,190],[46,38,80]);c.fillRect(0,TOP,VIEW,EDGE-TOP);
  c.save();c.translate(X,Y);c.scale(z,z);c.translate(-me.x,-cam.y*.6-me.y*.4);const L=cam.x-VIEW,R=cam.x+VIEW,A=cam.y-520,B=cam.y+520;
  // Inside the wall: boards, beams and things that fell down there
  for(let i=Math.floor(L/90);i<=R/90;i++)curve(c,`M${i*90} ${A}V${B}`,null,mix([222,188,156],[62,52,102]),5);for(let i=Math.floor(A/260);i<=B/260;i++)rr(c,L,i*260,R-L,24,2,mix([201,141,76],[88,62,84]),INK,4);
  // What the signs say. Grandpa built this
  for(const[x,y,rows,o]of[[330,-90,['BUILT BY','GRANDPA.','SORRY.'],{size:24}],[760,40,['HOLD ON TO','YOUR HAT'],{size:22,col:'#3f7fb0'}],[1310,60,['WHY IS THERE','A LOOP?'],{size:22,col:'#7d55c7'}],[1760,360,['ALMOST','THERE'],{size:24}]])if(x>L-200&&x<R+200)stitch(c,x,y,rows,o);
  const line=(from,to,w,col)=>{c.beginPath();PATH.forEach((p,i)=>{if(p[2]<from||p[2]>to)return;c.lineTo(p[0],p[1])});c.strokeStyle=col;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke()};
  for(let i=1;i<PATH.length;i+=11){const p=PATH[i];if(i<100||i>162)curve(c,`M${p[0]} ${p[1]+16}V${p[1]+900}`,null,INK,11),curve(c,`M${p[0]} ${p[1]+16}V${p[1]+900}`,null,mix([176,116,66],[82,58,82]),5)}
  c.save();c.translate(0,11);line(0,LONG,30,INK);line(0,LONG,20,'#ffc933');line(0,LONG,6,'#fff0a8');c.restore();
  // Dot, and a mouse on a button who got on behind him and is enjoying it more
  const rider=(q,g)=>{c.save();c.translate(q.x,q.y);c.rotate(q.r);g(c);c.restore()},hands=wave(t,16,.14);
  rider(along(mid(d-120-Math.sin(k*3)*26,1,LONG)),c=>{at0(c,0,-3,0,1,c=>{el(c,0,0,27,7,'#4b9bc4');el(c,0,-2,20,4,'#8cc7ea',null)});at0(c,0,-6,-.12,.92,c=>tinyMouse(c,'wind',t))});
  rider(me,c=>{for(let i=0;i<4;i++)curve(c,`M${-58-i*14} ${-20-i*26}h${-60-(i*37+f*9)%50}`,null,'#ffffffb0',5);c.translate(6,16);drawFighter(c,{lean:-.42,bob:0,lF:1.45,lB:1.2,aF:[-.72+hands,42],aB:[-2.45+hands,40],tail:20+wave(t,13,9),happy:k<.42||k>.62,hurt:k>=.42&&k<=.62})});
  c.restore();
  if(dark>0){const g=c.createRadialGradient(X,Y,130,X,Y,VIEW*.62);g.addColorStop(0,'#100b2600');g.addColorStop(1,`rgba(16,11,38,${dark*.9})`);c.fillStyle=g;c.fillRect(0,TOP,VIEW,EDGE-TOP)}}
// ---------- The fight with her ----------
function lunaShow(c,G,t,add){const b=G.boss,st=b.st,[x,y]=at(b.x,b.z),k=1.12*near(b.z),sh=b.shake>0&&!still.matches?Math.sin(b.f*2.4)*3:0,rz=27*DEPTH/130;
  if(b.sh){const s=b.sh,[X,Y]=at(s.x,s.z);if(s.f<GROW+LAND+8)add(-1,()=>owlShadow(c,X,Y,Math.min(1,s.f/GROW),rz,'#e0435e',wave(t,6)));if(s.f>GROW)add(s.z+60,()=>swooping(c,{x:s.x,z:s.z,f:s.f-GROW,side:s.x>b.x?1:-1},t))}
  for(const q of b.quills){const[X,Y]=at(q.x,q.z),h=Math.max(0,1-q.f/54);if(q.f<54)add(-1,()=>el(c,X,Y,34,17*DEPTH/130,'#e0435e33','#e0435e',3));add(q.z+.2,()=>{c.globalAlpha=mid((100-q.f)/16,0,1);at0(c,X+(h?wave(t+q.x,7,10)*h:0),Y-14-h*330,h?1.57+wave(t,7,.5)*h:1.75,1.5,feather);c.globalAlpha=1})}
  if(st==='line'||st==='glide')add(-1,()=>{c.fillStyle=st==='line'&&b.f%16<8?'#e0435e55':'#e0435e2e';c.fillRect(0,y-rz,VIEW,rz*2)});
  const body=(pose,n,o={})=>add(b.z,()=>{shadow(b.x,b.z,60,o.h||0);c.save();c.translate(x+sh,y-(o.h||0));c.scale(k*(o.dir||1),k);if(o.rot)c.rotate(o.rot);owl(c,pose,t);if(n)loops(c,n);c.restore();if(o.arrow){const m=y-215*k+wave(t,6,6);poly(c,[[x-15,m],[x+15,m],[x,m+20]],'#b5e0a4',INK,4)}});
  if(st==='dazed'){const h=Math.max(0,1-b.f/16)**2*b.from;body(b.f<16?'hit':'hurt',0,{h,arrow:b.f>=16})}
  if(st==='hurt')body('hurt',0,{rot:Math.sin(Math.min(1,b.f/30)*3.14)*-.25});
  if(st==='glide')add(b.z,()=>{shadow(b.x,b.z,70,40);const Y=y-6+wave(t,5,6);
    // The first yarn is still hanging on her feet
    for(let i=0;i<b.wraps;i++){const d=`M${x-b.dir*20} ${Y-30+i*8}q${-b.dir*60} ${20+wave(t+i,9,12)} ${-b.dir*110} ${4+i*14}t${-b.dir*90} ${wave(t+i,8,16)}`;curve(c,d,null,INK,8);curve(c,d,null,WOOL[i],4.4)}flying(c,x,Y,k*.98,b.dir,'hit',t)});
  if(st==='snag')body('hurt',b.wraps,{rot:b.f<30?Math.sin(b.f/30*3.14)*.5:wave(t,14,.05)});if(st==='end')body('end',3)}
SCENES.sheshed={shed,stitch,loops,lamp,ball,basket,feather,cushion,after:'luna',n:'The She Shed',blurb:'Grandma’s shed is full of yarn, and her yarn is full of rodents. There’s a slide, too!',alt:'Polkadot in Grandma’s She Shed',crate:'#d0764c',
wall:(c,cam)=>shed(c,cam,G.room,G.t/60),
tips:t=>['Swipe a ball of yarn. It rolls right over everybody!','A thimble helmet! Yarn knocks those off, too.','','','Dizzy ones don’t stay put for long down here. Net them quickly!','She’s blowing out the lamps now. Swipe her just as she lands!',''],
goal:G=>G.love>=LOVE?'Catch any that are left!':G.boss?['When her shadow is near a lamp, swipe the lamp!','Which eyes are real? Swipe that lamp!','Roll yarn at her when she flies in!'][G.love]:'Remember: she stays out of the light.',
won:G=>['The She Shed is clear!',`Dot caught ${G.caught.length} rodents${G.lost?`, and Luna dropped ${G.lost} in the yarn`:''}. Now somebody has to untangle an owl.`],
back(c,G,t){if(G.room!==1)return;const b=G.boss;for(const[i,X]of[6520,6800,7080].entries()){const x=X-G.cam;if(x<-150||x>VIEW+150)continue;const y=FLOOR-PERCH,here=b?.st==='hide'&&b.at===i,fell=b?.fell?.[0]===i?b.fell[1]:0;
    if(here){c.save();c.translate(x,y+(b.f<20?(1-b.f/20)*-160:0));c.scale(.72,.72);owl(c,b.f<20?'walk':'idle',t);c.restore();continue}
    if(fell){const q=Math.min(1,fell/16);c.globalAlpha=mid((70-fell)/14,0,1);at0(c,x+q*30,y+q*q*150,q*1.5,.72,c=>cushion(c,i));c.globalAlpha=1;continue}
    at0(c,x,y,0,.72,c=>cushion(c,i))}},
items(G,t,add){const c=cx,rz=27*DEPTH/130,d=RULES.doors[0],X=d.x-G.cam,o=G.owl;
  // The top of the slide
  if(G.room===0&&X>-200&&X<VIEW+200){const Y=FLOOR+d.z*DEPTH/130,open=doorsOpen(G);
    // A lid keeps everybody out of it until the room is quiet
    if(!open&&!G.ride)add(-2,()=>{el(c,X,Y,82,27,'#e0435e',INK,5);el(c,X,Y-3,68,20,'#a9d3bd',INK,4);words(c,'SLIDE',X+6,Y+4,16,INK)});else add(-2,()=>{el(c,X,Y,82,27,'#e0435e',INK,5);el(c,X,Y,66,19,'#241a35',INK,4);curve(c,`M${X-34} ${Y-14}Q${X+24} ${Y-8} ${X+42} ${Y+13}L${X-8} ${Y+17}Q${X-24} ${Y+2} ${X-54} ${Y-6}Z`,'#ffc933',INK,3.5)});for(const s of[-1,1])add(d.z*DEPTH/130+s*16,()=>{const y=Y+s*17;curve(c,`M${X-84} ${y}V${y-58}Q${X-84} ${y-74} ${X-66} ${y-70}Q${X-30} ${y-58} ${X-18} ${y-8}`,null,INK,13);curve(c,`M${X-84} ${y}V${y-58}Q${X-84} ${y-74} ${X-66} ${y-70}Q${X-30} ${y-58} ${X-18} ${y-8}`,null,'#4b9bc4',7)});
    if(open&&!G.ride)add(300,()=>{const y=Y-52+wave(t,4,6);poly(c,[[X-16,y],[X+16,y],[X,y+21]],'#ffc933',INK,4)})}
  for(const l of G.lamps){const[x,y]=at(l.x,l.z);if(x<-120||x>VIEW+120||G.room!==1)continue;add(l.z,()=>{el(c,x,y,28,9,'#2b1d3344',null);at0(c,x,y,l.dead?.16:0,near(l.z),c=>lamp(c,l.on/l.burn,t));if(l.dead&&!still.matches)for(let i=0;i<2;i++){const k=(t*.5+i/2)%1;c.globalAlpha=.5*(1-k);el(c,x+10+wave(t+i,2,6),y-120-k*50,5+k*8,5+k*6,'#cfc8dd',null);c.globalAlpha=1}
      const b=G.boss;if(b&&!l.on&&!l.dead&&!G.over&&(b.st==='hide'||b.sh?.f>30&&Math.abs(b.sh.x-l.x)<GLOW[0]*.9)){const m=y-152+wave(t,5,5);poly(c,[[x-14,m],[x+14,m],[x,m+18]],'#ffc933',INK,3.5)}})}
  for(const y of G.yarns){const[x,Y]=at(y.x,y.z);if(x<-600||x>VIEW+600)continue;if(y.vx)add(-1.5,()=>{const x0=y.from-G.cam,n=Math.max(1,Math.round(Math.abs(x-x0)/46));let q=`M${x0} ${Y}`;for(let i=0;i<n;i++)q+=`q${(x-x0)/n/2} ${i%2?12:-12} ${(x-x0)/n} 0`;curve(c,q,null,INK,6);curve(c,q,null,WOOL[y.i%7],3)});
    add(y.z,()=>{shadow(y.x,y.z,y.r,y.y);ball(c,x,Y-y.r-y.y+3,y.r,y.i,still.matches?0:(y.x-y.from)/y.r);const b=G.boss;if(b&&G.love===2&&!y.vx&&!y.y&&b.st!=='snag'){const m=Y-y.r*2-28+wave(t,5,5);poly(c,[[x-13,m],[x+13,m],[x,m+17]],'#ffc933',INK,3.5)}})}
  if(o.st!=='away'&&!o.held){const[x,y]=at(o.x,o.z),f=o.st==='hunt'?o.f/(GROW+(o.foe?25:0)):1;if(o.st==='hunt'||o.f<LAND+8)add(-1,()=>owlShadow(c,x,y,f,rz,o.foe||o.lamp?'#ffb52e':'#e0435e',wave(t,6)));if(o.st==='hunt'&&o.f>LOCK)add(999,()=>{if(!o.foe||t%.3<.2)alarm(x,y-86)})}
  if(G.boss)lunaShow(c,G,t,add)},
over(c,G,t){if(G.ride){rideShow(c,G,t);return}if(G.room!==1)return;const b=G.boss,o=G.owl;
  darkness(c,G,t,b?(G.love>=2?.38:b.st==='hide'?.84:.7):.64);
  // Only eyes, for whoever is far from the light
  const EYES={ant:[17,19],spider:[14,22],centi:[76,20],big:[25,44],snake:[65,60]},k=G.cat;for(const f of G.foes){if(under(f)||out(f)||f.st==='dizzy'||Math.abs(f.x-k.x)<200||RULES.lit(G,f.x,f.z))continue;const[a,e]=at(f.x,f.z,f.y),s=FOES[f.k].size,[ex,ey]=f.k==='centi'&&f.st==='wind'?[35,40]:EYES[f.k]||[28,32];for(const d of[-5,5])el(c,a+f.face*(ex+d)*s,e-ey*s,3.4,(t+f.off)%3<.12?.6:4,'#ffe79a',null)}
  // She watches from high up while her shadow grows
  const high=(x,f,n)=>{if(f<n){c.globalAlpha=Math.min(1,f/20);stare(c,x+wave(t,1.7,24),TOP+118+wave(t,2.3,6)-f*.1,t+.5,.95);c.globalAlpha=1}};if(o.st==='hunt')high(o.x-G.cam,o.f,1e3);if(b?.sh)high(b.sh.x-G.cam,b.sh.f,GROW);
  if(o.st==='swoop'&&!o.held)swooping(c,o,t);if(G.prey){const L=[];preyShow(c,G.prey,t,(z,f)=>L.push([z,f]));L.forEach(q=>q[1]())}
  if(!b)return;
  // Round 2: three pairs of eyes on the perches, and only hers are real
  if(b.st==='hide'&&!G.over)for(const[i,l]of b.lamps.entries()){if(l.on>0||b.fell?.[0]===i)continue;const x=l.x-G.cam,y=FLOOR-PERCH;if(b.at===i){if(b.f>=20)stare(c,x,y-94,b.f/60+1,1.02,mid((k.x-l.x)/200,-1,1))}else for(const s of[-1,1])button(c,x+s*12.5,y-59,.78,'#ffd98a')}
  if(b.st==='line'){const x=b.dir>0?44:VIEW-44,y=FLOOR+b.z-74;stare(c,x,y,1,1,b.dir);alarm(x+b.dir*4,y-28)}},
talks:[
[{s:'It’s dark. And whoever is up there makes no sound at all.',art:(c,t)=>{c.save();c.beginPath();c.ellipse(0,0,236,106,0,0,TAU);c.clip();c.fillStyle='#2f2850';c.fillRect(-260,-130,520,260);stare(c,60,-46+wave(t,2,4),t,1.3,-.6);c.restore();dotAt(c,t,-90,{lean:-.1})}},
 {s:'When a shadow grows on the floor, move! Or swipe a lamp!',art:(c,t)=>{const g=c.createLinearGradient(0,-40,0,96);g.addColorStop(0,'#ffe07a');g.addColorStop(1,'#ffe07a22');poly(c,[[42,-20],[118,-20],[190,94],[-30,94]],g,null);at0(c,80,94,0,1.05,c=>lamp(c,.8,t));at0(c,-150,84,0,1,c=>owlShadow(c,0,0,.8+wave(t,3,.15),25,'#e0435e',0));dotAt(c,t,0,{aF:[-.1,44],lean:.2},.7);star(c,60,20,16,'#ffc933')}},
 {s:'And if I leave a dizzy mouse lying around, she’ll take it!',art:(c,t)=>{at0(c,90,84,0,1,c=>{owlShadow(c,0,0,.7+wave(t,3,.2),25,'#ffb52e',0);drawRodent(c,'mouse',{t,dizzy:1})});dotAt(c,t,-110,{net:-1.9+Math.abs(wave(t,3,1.6)),aF:[-.7,34],aB:[-.6,38]})}}],
[{who:'Luna',v:'lunatable',s:'Hoo. You’re standing on my dinner table.',art:(c,t)=>at0(c,0,120,0,1.22,c=>owl(c,'idle',t))},
 {s:'I’m a philosopher. I only came for the rodents.',art:(c,t)=>{dotAt(c,t,-30,{aF:[.3,34],aB:[-.4,30],net:-1.35},1);at0(c,120,94,0,1.3,c=>{c.scale(-1,1);drawRodent(c,'mouse',{t})})}},
 {who:'Luna',v:'lunaso',s:'What a coincidence. So did I.',art:(c,t)=>at0(c,0,220,0,2.1,c=>owl(c,t%4<2.4?'idle':'wind',t))},
 {s:'Her eyes are made for the dark. First her shadow, then the lamp. Surprise!',art:(c,t)=>{at0(c,-20,94,0,1.05,c=>lamp(c,t%1.6<1?.9:0,t));at0(c,110,90,0,.9,c=>owl(c,t%1.6<1?'hurt':'wind',t));dotAt(c,t,-130,{aF:[-.1,44],lean:.2},.74)}}],
[{who:'Luna',v:'lunanest',s:'Oh my stars! I’m not stuck. I’m nesting.',art:(c,t)=>at0(c,0,116,0,1.2,c=>{owl(c,'end',t);loops(c,3)})},
 {s:'In yarn?',art:(c,t)=>{dotAt(c,t,-60,{happy:1,aF:[-.2,40]},1);ball(c,70,66,30,0,wave(t,2,.3));ball(c,120,78,18,1);ball(c,104,40,16,2)}},
 {who:'Luna',v:'lunawing',s:'...Could you get my left wing?',art:(c,t)=>at0(c,-10,200,0,2,c=>{owl(c,'idle',t);loops(c,3)})}]],
barks:['Yarn. So much yarn. Stay calm, Dot.','It smells like roses and string in here.'],
foeBarks:{ride:['Wheeeeeee!'],snatch:['Hey! I was teaching that one!','Too slow, Dot. Too slow.'],yarn:['I have trained for this all my life.','Strike!']},
shouts:{lunawait:['luna','I can wait.'],lunabright:['luna','Ugh. Bright.'],lunapillow:['luna','That was a cushion.'],lunahow:['luna','How did you know?'],lunaenough:['luna','Enough lamps.'],lunayarn:['luna','I dislike yarn.'],lunafoot:['luna','That was my good foot.']},
hear:{fork:()=>{tell('Grandma has a slide! Hop in.',600);[660,880].forEach((f,i)=>beep(f,f,.12,'square',.04,i*.12))},
 // He has to say something about this, whatever he said just before
 ride:()=>{hush();remark=null;barks.at=-999;for(let i=0;i<9;i++)beep(300+i*70,(i%3===1?900:620)+i*30,.42,'sine',.05,i*.42);beep(160,60,3.8,'triangle',.05)},room:()=>{tell('There’s no way back up. And who turned off the lights?',260)},
 yarn:e=>{beep(260,520,.16,'triangle',.08);burst(e,5,'#ff9fb8')},boing:()=>beep(200,420,.12,'sine',.06),plump:()=>beep(160,90,.1,'triangle',.08),
 lampon:e=>{burst(e,8,'#ffe07a',{star:1});[880,1320].forEach((f,i)=>beep(f,f,.07,'square',.035,i*.05))},lampoff:()=>beep(700,160,.16,'triangle',.05),snuff:e=>{pop(e,'POOF!','#cfc8dd');beep(500,90,.24,'sawtooth',.035);tell('She blew out the lamp!',160)},
 // No sound for her wings: owls really fly almost silently. Only a low note, so that the shadow is not missed
 hunt:e=>{beep(82,66,.7,'sine',.12);if(e.who==='foe')tell('Her shadow is over your rodent. Net it, quick!',150);else if(e.who==='cat'&&(G.scares=(G.scares||0)+1)<4)tell('A shadow! Step away, or swipe a lamp.',150)},
 shy:e=>{pop(e,'...','#cfc8dd');if(!G.shied){G.shied=1;tell('She won’t come into the light.',200)}},swoop:()=>beep(420,140,.3,'sine',.03),swat:e=>{pop(e,'HOO!','#ffb52e',1);burst(e,10,'#b98a5c');beep(300,480,.16,'triangle',.08);tell('Nice timing! That surprised her.',200)},
 snatch:e=>{pop(e,'SQUEAK!','#ffb3c0',1);squeal();if(e.n<3)tell('Luna got it! ...Oh. She dropped it in the yarn. It ran away.',330)},plop:e=>{burst(e,12,'#ff9fb8');beep(180,420,.16,'sine',.09);beep(420,300,.1,'sine',.06,.15)},
 wait:()=>{bossSay('lunawait');tell('She waits until it is dark. Let her shadow come first, then swipe the lamp.',300)},dazzle:e=>{shakeT=10;burst(e,16,'#fff0a8',{star:1});pop(e,e.n?'FOUND YOU!':'FLASH!','#ffe07a',1);bossSay(e.n?'lunahow':'lunabright');[1200,900,600].forEach((f,i)=>beep(f,f*.7,.1,'square',.045,i*.06));tell('She can’t see a thing. Swipe her!',170)},
 pillow:e=>{pop(e,'FLUMP!','#cdbcf0',1);bossSay('lunapillow');beep(200,80,.2,'triangle',.1);tell('Those were buttons. Buttons never blink!',150)},feathers:e=>burst(e,9,'#b98a5c'),half:()=>tell('Got her! Do that once more.',240),early:e=>{pop(e,'Too soon!','#ffe07a');tell('Wait for her shadow. Then swipe the lamp.',200)},quill:()=>beep(1500,900,.05,'triangle',.05),fly:()=>beep(180,420,.24,'sine',.05),
 round:e=>{pop(e,'HOO!','#ffb52e',1);if(e.n===2)bossSay('lunaenough');shakeT=12},next:e=>tell(e.n===1?'She’s up there with two cushions. Which eyes are real? Swipe that lamp!':'The lamps are broken! But there’s plenty of yarn. Roll it at her when she flies in.',e.n===1?200:420),
 line:()=>beep(90,70,.8,'sine',.13),wrap:e=>{shakeT=10;burst(e,14,'#ff9fb8');pop(e,['','TANGLED!','MORE TANGLED!','ALL WRAPPED UP!'][e.n],'#ffb3c0',1);if(e.n<3)bossSay(e.n===1?'lunayarn':'lunafoot');beep(300,900,.2,'triangle',.08);tell(['','Got her foot! Two more.','Nearly! One more ball of yarn.',''][e.n],260)},
 roll:()=>beep(160,420,.5,'sawtooth',.035)}};
function dotAt(c,t,x,o={},k=.8){pageDot(c,t,x,96,k,o)}
})();
