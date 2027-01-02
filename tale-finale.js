// The end of the story, in three places: the apartment at dawn, the party at the coop, and the morning when Millie opens the door.
// story.js says what every part of a line is for. at = where it is, do = what is going on there (see each place), out = Millie is still outside
"use strict";
(()=>{
const K=SCENES.finale.kit,lerp=(a,b,k)=>a+(b-a)*k,spring=k=>k<=0?0:1-Math.exp(-6*k)*Math.cos(9*k);
const shade0=(c,x,y,w)=>el(c,x,y+3,w,w*.16,'#2b1d3344',null);
const put=(c,x,y,s,w,f,dir=1)=>{shade0(c,x,y,w);pageAt(c,x,y,s,c=>{if(dir<0)c.scale(-1,1);f(c)})};
const dough=(c,t,talk,o={})=>K.hero(c,{...poseOf({st:o.walk?'walk':'idle',f:0},t),bob:talk*4,...o.pose},t,o.st||'idle',o);
const pal=(c,k,x,y,s,t,dir=1,st='idle',talk=0)=>put(c,x,y,s,k==='royal'||k==='epicurus'?46*s:32*s,c=>{c.translate(0,-talk*5-(k==='luna'?14:0));K.friend(c,k,st,t)},dir);
// The bow from the groomer. We will not discuss it
const bow=(c,t)=>at0(c,0,-96,wave(t,2,.03),1,c=>{for(const k of[-1,1]){curve(c,`M0 0C${k*14}-26 ${k*46}-30 ${k*44}-4C${k*46} 22 ${k*14} 20 0 0Z`,'#ff9fb8',INK,4);curve(c,`M${k*8} 0Q${k*22}-10 ${k*34}-8`,null,'#e0708f',3)}el(c,0,0,10,11,'#ff7f9f',INK,4)});
// And the haircut. They shaved everything but his mane, his paws and the tip of his tail
const SKIN='#a08c9c',tuft=(c,x,y,r,n,col,q=1)=>{let d='';for(let i=0;i<=n;i++){const a=i*TAU/n,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r*q;if(!i)d=`M${X} ${Y}`;else{const m=a-Math.PI/n;d+=`Q${x+Math.cos(m)*r*1.34} ${y+Math.sin(m)*r*1.34*q} ${X} ${Y}`}}curve(c,d+'Z',col,INK,4)};
const shaved=more=>{const L=polkadot(more);return{...L,w:35,neck:10,skin:SKIN,belly:'#b3a0ae',sock:SKIN,body:null,paw:null,tail:(c,t)=>{curve(c,'M24-12C62-4 74-34 66-62',null,INK,13);curve(c,'M24-12C62-4 74-34 66-62',null,SKIN,7);tuft(c,65,-72,13,8,L.fur)},
  under:(c,hy)=>{// Ribs, a few goose bumps, and the boots
    for(const k of[-1,1]){for(const y of[-62,-52,-42])curve(c,`M${k*31} ${y}q${-k*6} 5 ${-k*11} 3`,null,'#7d6a7a',2.6);el(c,k*32,-5,13,8,DOT,INK,3.4);tuft(c,k*16,-15,11,7,L.fur,.8);curve(c,`M${k*16-11}-9Q${k*16} 7 ${k*16+11}-9Q${k*16}-15 ${k*16-11}-9Z`,DOT,INK,3.4);curve(c,`M${k*16-3}-4v5m7-5v5`,null,INK,2)}
    tuft(c,0,hy+10,55,15,L.fur,.94);curve(c,`M-25 ${hy+38}Q-20 ${hy+62} -8 ${hy+56}Q0 ${hy+74} 8 ${hy+56}Q20 ${hy+62} 25 ${hy+38}Z`,DOT,INK,3)}}};
const GROOMED=true,wideEyes={eye:{iris:'#b5e0a4',w:16,h:18,pupil:.5,pupilH:.6}};
const dot=(c,x,y,s,t,o={})=>put(c,x,y,s,66*s,c=>{c.translate(0,-(o.talk||0)*2);sitCat(c,(o.bow?shaved:polkadot)(o.more||{}),t);if(o.bow)at0(c,0,0,0,1,c=>bow(c,t))});
const ivy=(c,x,y,s,t,talk=0,soft=0)=>put(c,x,y,s,70*s,c=>{c.translate(0,-talk*2);if(soft)sitCat(c,K.ivySad('open'),t);else CAST.ivy.draw(c,t)});

// ---------- The apartment, as the sun comes up ----------
// Ivy wrote it herself. Playdough has turned it around, so now everybody can see whose book it is
const cover=c=>{rr(c,-58,-122,116,122,5,'#6a3f73',INK,5);rr(c,-58,-122,14,122,4,'#4f2d57',INK,4);rr(c,-36,-112,86,102,3,null,'#ffd98a',2.5);c.textAlign='center';c.fillStyle='#ffe07a';c.font='800 17px Grandstander,sans-serif';c.fillText('NOTHING',7,-88);c.fillText('MATTERS',7,-70);c.font='800 15px Grandstander,sans-serif';c.fillStyle='#fff8ea';c.fillText('by Ivy',7,-20);el(c,7,-46,8,7,'#fff8ea',null);for(const[x,y]of[[-5,-55],[2,-60],[12,-60],[19,-55]])el(c,x,y,3.4,4,'#fff8ea',null)};
const SILL=300,EGGS={x:596,y:462};
function apartment(c,b,i,k,t,talk){const was=STORY.ending.lines[Math.max(0,i-1)],G0=b.do==='coupon'||b.do==='in'||b.do==='why',says=n=>b.who===n?talk:0;
  c.fillStyle='#d9c4a8';flood(c,0,400);c.fillStyle='#cfb798';for(let x=-FAR;x<960+FAR;x+=96)c.fillRect(x,0,48,400);
  // The window. The house across the street has a light on
  rr(c,96,54,356,236,6,'#fff8ea',INK,5);c.save();c.beginPath();c.rect(112,70,324,206);c.clip();const g=c.createLinearGradient(0,70,0,276);g.addColorStop(0,'#8b8fd0');g.addColorStop(.55,'#ffb59a');g.addColorStop(1,'#ffe0a0');c.fillStyle=g;c.fillRect(112,70,324,206);el(c,214,238,34,34,'#fff3c4',null);poly(c,[[286,188],[366,130],[446,188]],'#a4493d',INK,4);rr(c,300,186,140,100,0,'#e7b7a0',INK,4);rr(c,344,208,46,42,3,'#ffdf94',INK,3.5);pageAt(c,367,246,.7,c=>bonnet(c));c.restore();curve(c,'M274 70V276',null,INK,13);curve(c,'M274 70V276',null,'#fff8ea',7);
  // Somebody is behind this curtain
  const hide=G0?smooth(part(k+(b.do==='coupon'?0:9),0,.6)):0;
  c.fillStyle='#fff4e0';c.fillRect(-FAR,356,960+FAR*2,44);curve(c,`M${-FAR} 356H${960+FAR}M${-FAR} 400H${960+FAR}`,null,INK,4);c.fillStyle='#d29a5c';flood(c,400,140);for(let x=-FAR;x<960+FAR;x+=130)curve(c,`M${x} 402l-40 140`,null,'#b27c43',3);el(c,520,474,330,48,'#d86b5c',INK,4);el(c,520,474,300,40,null,'#ffd98a',4);beam(c,'#fff0c433',330,400,130,190,120);
  // The front door
  rr(c,772,86,176,316,4,'#fff4e0',INK,5);const open=b.at==='room'&&b.do==='coupon'?smooth(part(k,.1,.7)):G0?1:0;c.fillStyle=open?'#ffe9b8':'#c8683f';c.fillRect(786,100,148,300);{c.save();c.translate(934,0);c.scale(1-open*.82,1);rr(c,-148,100,148,300,2,'#c8683f',INK,4);for(const y of[122,206])rr(c,-128,y,108,70,3,'#b3592f',INK,3);el(c,-130,266,6,6,'#ffc933',INK,3);rr(c,-104,322,60,64,8,'#8f4527',INK,3.5);c.restore()}
  rr(c,72,SILL-12,404,22,5,'#fff8ea',INK,5);pageAt(c,190,SILL-12,.74,['book','read'].includes(b.do)?cover:K.backwards);
  for(const[x,q]of[[70,1],[478,-1]]){curve(c,`M${x-38} 40H${x+38}Q${x+q*18} 180 ${x+30} 392H${x-30}Q${x-q*30} 200 ${x-38} 40Z`,'#e98d72',INK,5);for(const u of[-14,8])curve(c,`M${x+u} 48Q${x+u+q*8} 200 ${x+u} 384`,null,'#c96f56',3)}rr(c,20,32,506,14,7,'#8b5a37',INK,4);
  // Tails stick out from under the curtain
  if(hide>.6)for(let n=0;n<5;n++)curve(c,`M${456+n*11} 396q${10+n*3} ${6+n*3} ${20+n*3} ${2+wave(t+n,4,4)}`,null,INK,8),curve(c,`M${456+n*11} 396q${10+n*3} ${6+n*3} ${20+n*3} ${2+wave(t+n,4,4)}`,null,['#eab3a8','#c98d4c','#4a4453','#eab3a8','#8f7a66'][n],4);
  c.save();c.translate(0,-UP);
  const inside=b.do==='in'?1:0,go=b.do==='go'?smooth(part(k,.3,1.3)):0;
  // The carrier is open now
  pageAt(c,620,462,.92,c=>K.carrier(c,t,{free:1,open:inside?1-smooth(part(k,b.d*.6,b.d)):1,empty:!inside,more:{happy:1}}));
  if(!G0)[['royal',118,.68],['epicurus',204,.72],['chef',276,.66],['carpenter',58,.66]].forEach(([n,x,s],q)=>pal(c,n,x,452+q%2*10,s,t+q));if(!G0)[['mouse',252,.7],['hamster',166,.7],['chestnut',330,.66]].forEach(([n,x,s],q)=>pal(c,n,x,480,s,t+q*.4));
  if(G0)put(c,866,456,1.24,64,c=>CAST.millie.draw(c,t,{talk:says('Millie'),arms:b.do==='coupon'?'point':'hips'}),b.do==='coupon'?-1:1);if(b.do==='coupon')at0(c,722,338+wave(t,2,1.5),-.1,.62,c=>K.coupon(c,t));
  if(!inside)dot(c,lerp(G0?540:410,690,go),G0?474:478,1.04,t,{talk:says('Polkadot')});
  ivy(c,G0?430:548,G0?474:470,1.04,t,says('Ivy'),b.soft);
  c.restore();
  // Playdough stands on the sill, next to a book as big as he is
  if(['book','read'].includes(b.do)){const x=lerp(330,262,b.do==='book'&&was.do!=='book'?smooth(part(k,0,.5)):1);put(c,x,SILL-12,.62,17,c=>dough(c,t,says('Playdough'),{walk:0,pose:b.happy?{happy:1}:{}}),b.do==='read'&&b.who==='Playdough'?1:-1)}
  else if(!G0)put(c,456,462,.62,17,c=>dough(c,t,0));
  const v=c.createRadialGradient(480,260,260,480,260,720);v.addColorStop(0,'#3a1f4400');v.addColorStop(1,'#3a1f4466');c.fillStyle=v;flood(c)}

// ---------- The coop, painted from floor to roof ----------
// Millie, as the rodents see her: very big, very round, and with all their love. They only ever saw her from below
function portrait(c){c.save();c.rotate(-.045);rr(c,-124,-150,248,266,8,'#ffc933',INK,6);rr(c,-106,-132,212,230,4,'#a9d6ea',INK,4);c.save();c.beginPath();c.rect(-104,-130,208,226);c.clip();
  curve(c,'M-70 110Q-62 46 0 48T72 110Z','#4b86b4',INK,5);el(c,8,-104,30,25,'#f7cf62',INK,5);curve(c,'M-78 40C-96-70-50-92 4-90C66-90 92-50 76 42Z','#f7cf62',INK,5);curve(c,'M-56 0C-60-58-30-66 2-64C44-64 58-36 54 2C50 48 22 62-2 62S-52 42-56 0Z','#ffd9bd',INK,5);
  curve(c,'M-58-14Q-20-66 58-22Q26-74-10-70T-58-14Z','#f7cf62',INK,4);el(c,-24,0,12,17,'#fff',INK,4);el(c,24,-6,15,18,'#fff',INK,4);el(c,-22,3,6,9,INK,null);el(c,25,-3,6,9,INK,null);curve(c,'M-40-26l28 3M12-38q14-10 30-2',null,INK,6);for(const k of[-40,40])el(c,k,24,11,7,'#ff9fb8',null);curve(c,'M-26 32Q0 58 30 28Q4 42-26 32Z','#e0435e',INK,4);
  c.restore();rr(c,-106,-132,212,230,4,null,INK,4);for(const[x,y]of[[-114,-140],[114,-140],[114,106],[-114,106]])el(c,x,y,9,9,'#e0435e',INK,4);c.restore()}
function mural(c,t){// A sky, hills, a cheese moon, vegetables and little paw prints, all over the boards
  curve(c,`M${-FAR} 70Q-60 40 200 74T700 66T${960+FAR} 74V190Q700 150 400 196T${-FAR} 180Z`,'#7fc6dd',null);curve(c,`M${-FAR} 250Q-40 170 180 236T560 214T960 226T${960+FAR} 210V360H${-FAR}Z`,'#8fc06a',INK,4);curve(c,`M${-FAR} 312Q100 256 330 312T800 300T${960+FAR} 296V360H${-FAR}Z`,'#c6dd55',INK,4);
  poly(c,[[86,150],[178,112],[190,156]],'#ffd54a',INK,5);for(const[x,y,r]of[[128,142,6],[160,130,7],[166,148,4]])el(c,x,y,r,r,'#e3b13a',INK,3);
  for(const[x,y,s,k]of[[40,316,1,0],[262,296,1.1,1],[742,296,1.1,1],[884,300,1,0],[-60,300,1,1],[1010,296,1,1]])at0(c,x,y,.06*(k?1:-1),s,c=>k?(curve(c,'M-15-26Q0-34 15-26L2 24Q0 28-2 24Z','#ff8a3d',INK,4.5),curve(c,'M-10-28Q-20-52-4-34Q0-60 4-34Q20-52 10-28Z','#5f9e45',INK,4)):(el(c,0,0,24,21,'#e0435e',INK,4.5),curve(c,'M-13-17L0-28L13-17L0-11Z','#5f9e45',INK,4)));
  for(const[x,y,q]of[[224,120,'#ff9fb8'],[790,140,'#ffc933'],[856,196,'#ff9fb8'],[40,220,'#ffc933'],[-50,130,'#ff9fb8'],[1010,150,'#ffc933']]){for(let n=0;n<5;n++)el(c,x+Math.cos(n*1.257)*13,y+Math.sin(n*1.257)*13,9,9,q,INK,3);el(c,x,y,7,7,'#fff8ea',INK,3)}
  for(let n=0;n<26;n++){const x=-FAR+n*63,y=334+n%3*8;for(const[a,b]of[[0,0],[-6,-7],[0,-10],[6,-7]])el(c,x+a,y+b,a||b?2.4:4,a||b?2.4:3.4,['#e0435e','#4b86b4','#7d55c7'][n%3],null)}}
const TALL=462;
// do: party, honk, ask, crooked, soup, and then freeze (Millie looks in), scream, look, glad (she likes her portrait) and end
function coop(c,b,i,k,t,talk){const L=STORY.ending.lines,was=L[Math.max(0,i-1)],says=n=>b.who===n?talk:0,late=b.at==='door',din=b.do==='honk'&&k<b.d*.8&&!still.matches,still2=late&&b.do!=='end',T0=still2?2.2:t;
  coopRoom(c);mural(c,t);c.save();c.translate(din?wave(t,47,2.4):0,-UP+(din?wave(t,39,2):0));
  // The portrait has a cloth over it during the party, because it isn't dry
  pageAt(c,502,198,1.02,portrait);if(!late){curve(c,'M366 40Q500 22 640 44Q650 200 634 322Q600 306 574 326T506 322T438 326T370 316Q356 180 366 40Z','#efe2cb',INK,5);for(const x of[420,500,580])curve(c,`M${x} 50Q${x+8} 180 ${x-4} 300`,null,'#d3c2a4',4);at0(c,500,170,-.05,1,c=>{c.fillStyle=INK;c.textAlign='center';c.font='800 26px Grandstander,sans-serif';c.fillText('WET PAINT',0,0);c.font='800 17px Grandstander,sans-serif';c.fillText('No peeking, Dot!',0,24)})}
  // Carpenter's sign. He made it himself
  curve(c,'M728 46L718 74M866 46L872 96',null,INK,5);at0(c,794,92,.13+(din?0:wave(t,1.3,.008)),1,c=>{rr(c,-92,-27,184,54,7,'#d9a563',INK,5);curve(c,'M-80-9H-52M50 15H82',null,'#b9793f',3);c.textAlign='center';c.font='800 32px Grandstander,sans-serif';c.fillStyle='#5a3040';c.fillText('UTOPIA',0,11);for(const x of[-82,82])el(c,x,-18,3.4,3.4,'#8b8fa3',INK,2)});
  const bop=n=>b.do==='party'&&!still.matches?Math.abs(wave(t*1.02+n*.4,4.7,9)):0,wow=late&&b.do!=='end';
  // At the back
  put(c,806,392-bop(1),1.14,80,c=>CAST.bessie.draw(c,T0,true),-1);put(c,232,386,.86,44,c=>{c.translate(0,-bop(2));goose(c,wow?'hurt':'idle',T0)});put(c,76,404,.84,60,c=>{c.translate(0,-bop(3));capybara(c,'idle',T0)});put(c,664,384,.94,40,c=>{c.translate(0,-bop(5));possumBoss('leader')(c,'idle',T0)},-1);
  rr(c,656,214,120,12,4,'#8b5a37',INK,4);pageAt(c,708,214,.62,c=>K.friend(c,'luna','idle',T0));
  // The table, with the soup. One leg is shorter than the others
  {c.save();c.translate(502,430);c.rotate(.025);for(const x of[-116,-40,44,112])curve(c,`M${x*.9} -46L${x} 8`,null,INK,14),curve(c,`M${x*.9} -46L${x} 8`,null,'#b9793f',7);rr(c,-142,-62,284,18,6,'#e3b277',INK,5);curve(c,'M-44-64V-104H44V-64Q0-50-44-64Z','#5d6b80',INK,5);el(c,0,-104,44,10,'#ff9a5a',INK,4.5);for(let n=0;n<3;n++){const q=((late?0:t)*.4+n/3)%1;c.globalAlpha=.6*(1-q);curve(c,`M${n*20-20} ${-116-q*40}q8-10 0-20t0-20`,null,'#fff8ea',5)}c.globalAlpha=1;for(const x of[-104,86,116]){el(c,x,-66,16,6,'#7fb2e5',INK,3.5)}c.restore()}
  // She stirs
  put(c,436,366-bop(6)-says('The mouse chef')*5,.5,20,c=>upright(c,{...CHEF,pose:{idle:{aF:2.08+wave(T0,3,.07),len:1.35,held:.12+wave(T0,3,.12)}}},'idle',T0));
  // Buck comes in from the right. When Millie looks in, he stands at the back, or she would hide him
  const buck=()=>{if(b.buck||was.buck){const x=late?628:lerp(1060,884,b.do==='buck'?smooth(part(k,0,.8)):1);put(c,x,late?398:TALL-2,late?.8:.94,late?50:64,c=>{c.scale(-1,1);if(b.who==='Cousin Buck')c.rotate(wave(t,5,.02));CAST.buck.draw(c,T0);if(b.do==='honk'||b.do==='horn')horn(c,t,b.do==='honk'&&k<b.d*.8)})}};if(late)buck();
  // In front
  const roy=b.do==='sniff'?232:176;pal(c,'royal',roy,456-bop(7),1.06,T0,1,b.do==='party'?'cheer':'idle',says('Royal'));pal(c,'carpenter',612,456-bop(8),.96,T0,-1,'idle',says('Carpenter'));
  pal(c,'epicurus',52,TALL-2-bop(4),.98,T0);dot(c,312,TALL+4,1.02,T0,{talk:says('Polkadot'),bow:GROOMED,more:wow?wideEyes:b.happy?{happy:1}:{}});
  ivy(c,748,TALL+4,1.02,T0,says('Ivy'),b.soft);put(c,408,TALL+8-bop(9),.72,19,c=>dough(c,T0,says('Playdough'),{pose:b.happy?{happy:1}:{}}),b.who==='Playdough'?-1:1);
  for(const[n,x,s]of[['hamster',470,.95],['mouse',540,.95],['chestnut',662,.8],['gerbil',596,.9],['chipmunk',140,.95]])pal(c,n,x,TALL+16-bop(x),s,T0+x,x>500?-1:1);
  if(!late)buck();
  // Millie, in the light from the door
  if(late){const s=b.do==='scream'&&k<b.d*.85;c.save();c.fillStyle='#fff3c43d';c.beginPath();c.moveTo(1010,60);c.lineTo(790,560);c.lineTo(1120,560);c.fill();c.restore();}
  c.restore();
  if(b.do==='party'||b.do==='honk')for(let n=0;n<4;n++){const q=(t*.35+n/4)%1;c.globalAlpha=1-q;pageAt(c,560+n*70+wave(t+n,2,10),250-q*150,1,c=>{c.rotate(.1);el(c,0,0,8,6,INK,null);el(c,20,-4,8,6,INK,null);curve(c,'M7-2V-32L27-36V-6',null,INK,4.5)})}c.globalAlpha=1}
// Millie stands in the doorway, in front of everything
function lookIn(c,b,k,t,talk){const s=b.do==='scream'&&k<b.d*.85&&!still.matches,x=890+(s?wave(t,60,3):0);put(c,x,488,1.42,70,c=>{c.translate(0,s?-Math.abs(wave(t,20,7)):0);CAST.millie.draw(c,t,{talk:b.do==='scream'?(k<b.d*.85?1:.35):b.do==='freeze'?.3:b.who==='Millie'?talk:0,arms:b.do==='look'?'point':b.do==='scream'?'up':'hips'});
  // She frowns by nature, so a smile has to be painted over it
  const glad=b.do==='end'?1:b.do==='glad'?smooth(part(k,.15,.7)):0;if(glad){const y=-125+wave(t,2.2,1.2);el(c,1,y-1,14,7,'#ffd9bd',null);curve(c,`M-14 ${y-4}Q1 ${y-4+19*glad+(b.who==='Millie'?talk*7:0)} 16 ${y-4}Z`,'#7a2b3c',INK,2.8)}},-1);
  if(b.do==='end'||b.do==='glad'&&k>b.d*.7)heart(c,x-92,250+wave(t,2.4,5),1.3);
  if(b.do==='scream')for(let n=0;n<9;n++){const a=n/9*TAU,q=132+(s?wave(t+n,30,8):0);curve(c,`M${x+Math.cos(a)*q} ${262+Math.sin(a)*q*.86}l${Math.cos(a)*30} ${Math.sin(a)*26}`,null,'#fff8ea',8)}}
// The morning after, from the outside
function outside(c,b,k,t,talk){const g=c.createLinearGradient(0,0,0,360);g.addColorStop(0,'#9fd6ee');g.addColorStop(1,'#fff0c4');c.fillStyle=g;flood(c);el(c,170,120,44,44,'#fff3c4',null);drawYard(c);c.save();c.translate(0,-UP);el(c,600,480,250,22,'#2b1d3344',null);drawCoop2(c,t);
  put(c,360,474,1.24,64,c=>CAST.millie.draw(c,t,{talk,arms:'hips'}));at0(c,430,446,.1,1,c=>{rr(c,-20,-30,44,34,6,'#e0435e',INK,4);for(const[x,q]of[[-10,'#7fb2e5'],[2,'#ffc933'],[14,'#7ed8c3']])curve(c,`M${x}-30L${x+3}-58`,null,INK,8),curve(c,`M${x}-30L${x+3}-58`,null,q,4)});c.restore()}
const drawCoop2=(c,t)=>{c.save();c.translate(610,474);c.scale(1.62,1.62);drawCoop(c,0,0,{t,lit:1,studio:true});c.restore()};

// ---------- What there is to hear ----------
const NOTES=[[0,64],[.22,67],[.44,72],[.66,71],[.88,72],[1.32,67],[1.76,65],[1.98,69],[2.2,74],[2.42,72],[2.64,71],[3.08,72]];
const noises={party:(g,t)=>{for(const[w,n]of NOTES)pluck(ac,g,t+w,n);for(let i=0;i<8;i++){bass(ac,g,t+i*.44,[48,55,53,55][i>>1]);noise(ac,g,t+.22+i*.44,.05,{v:.04,f:5200})}},
creak:(g,t)=>{for(let i=0;i<9;i++)tone(ac,g,t+i*.09,190+i*22+(i%2)*26,.08,{type:'sawtooth',v:.035,cut:1400});chime(ac,g,t+1,79)},
scream:(g,t)=>{for(const[f,v]of[[780,.1],[1175,.05],[1560,.04]]){tone(ac,g,t,f*.7,.14,{type:'sawtooth',v,to:f*1.1,cut:2600});tone(ac,g,t+.13,f*1.1,1.75,{type:'sawtooth',v,to:f*.92,attack:.02,cut:2600})}noise(ac,g,t+.1,1.6,{v:.05,f:2400,q:.8})},
mrow:(g,t)=>meow(ac,g,t+.1,.6,[420,620,560,380])};

// ---------- What is said ----------
// Ivy’s book borrows the abyss that looks back at you from Friedrich Nietzsche (Beyond Good and Evil, 146). Dot quotes John 15:13
const DAWN=[
{k:'fe1',who:'Ivy',s:'Go on, then. Take him. Nothing matters, anyway.',cam:[560,330,1.3],soft:1},
{k:'fe2',who:'Polkadot',s:'If nothing matters, why did you want to eat the rodents so much?',cam:[430,330,1.45],soft:1},
{k:'fe3',who:'Ivy',s:'...That’s a very annoying question.',cam:[560,320,1.7],soft:1,hold:.8},
{k:'fe4',who:'Playdough',s:'Excuse me. I read your book.',cam:[240,250,1.9],do:'book',soft:1},
{k:'fe5',who:'Ivy',s:'You read my book? Nobody has read my book before...',cam:[540,320,1.7],do:'read'},
{k:'fe6',who:'Playdough',s:'It was beautiful. But you say that cats have nine lives because they live more.',cam:[240,250,2],do:'read'},
{k:'fe6b',who:'Playdough',s:'And they live more because they have nine lives. Isn’t that just going in a circle?',cam:[240,250,2],do:'read'},
{k:'fe7',who:'Ivy',s:'Hmmm... Perhaps.',cam:[550,316,1.9],do:'read',soft:1,hold:.7},
{k:'fe8',who:'Playdough',s:'It also says that if you look into a dark hole, it looks back.',cam:[250,250,1.8],do:'read',soft:1},
{k:'fe9',who:'Playdough',s:'I lived in one. And nothing looked at me... except a few spiders.',cam:[250,250,2.1],do:'read',soft:1,hold:1.2}].map(l=>({...l,at:'room'}));
// Dot goes to the groomer by himself. To leave this out, make GROOMED false: then the lines, the bow and the smell are all gone
const GROOMER=[
{k:'fe13',who:'Millie',s:'Kitties! Time for the groomer. But the coupon is only good for one of you.',cam:[700,300,1.2],do:'coupon',soft:1},
{k:'fe14',who:'Polkadot',s:'It’s all right, Ivy. I’ll go.',cam:[500,330,1.5],do:'why',soft:1},
{k:'fe15',who:'Ivy',s:'Why would you do that?',cam:[450,330,1.6],do:'why',soft:1},
{k:'fe16',who:'Polkadot',s:'Jesus said there is no greater love than to lay down your life for your friends.',cam:[510,330,1.6],do:'why',soft:1},
{k:'fe16b',who:'Polkadot',s:'I have nine lives, Ivy. I can spare one life for my friends, and a bath.',cam:[510,330,1.6],do:'why',soft:1,hold:.8},
{k:'fe17',who:'Millie',s:'Aw, Polkadot! You got in all by yourself? Let’s go. We can get a treat after. I’ll buy you a can of that cottage cheese you like.',cam:[760,310,1.3],do:'in',soft:1,hold:.7}].map(l=>({...l,at:'room'}));
const PARTY=[
{k:'fe18',who:'Everybody',s:'(The whole coop is dancing.)',sound:'party',d:3.6,cam:[480,270,1],do:'party',happy:1},
{k:'fe21',who:'The mouse chef',s:'Eat, eat! Nobody goes home hungry!',cam:[460,300,1.6]},
{k:'fe19',who:'Royal',s:'Bro. You smell like lavender.',cam:[260,310,1.5],do:'sniff'},
{k:'fe20',who:'Polkadot',s:'I know. We will not discuss the bow.',cam:[320,320,1.7],do:'sniff'},
{k:'fe22',who:'Cousin Buck',s:'Howdy, cousin! Is this here the party?',cam:[800,300,1.3],do:'buck',buck:1},
{k:'fe23',who:'Polkadot',s:'Buck! You left your trailer! We are glad you came.',cam:[330,310,1.5],buck:1,happy:1},
{k:'fe24',who:'Cousin Buck',s:'Well, shoot... The possums got bored of my hose practice, but I knows yous guys appreciate beauty.',cam:[830,310,1.6],buck:1,do:'horn',hold:.7},
{k:'fe25',who:'Cousin Buck',s:'HOOOOOOOONK!',sound:'hose',d:2.6,cam:[640,290,1.1],buck:1,do:'honk'},
{k:'fe26',who:'Ivy',s:'So this is your utopia. It’s nice, but the sign is crooked.',cam:[700,262,1.17],buck:1},
{k:'fe27',who:'Carpenter',s:'Thanks! I made it myself.',cam:[640,340,1.7],buck:1},
{k:'fe28',who:'Ivy',s:'Hm. It’s not nothing. Who knew rodents could achieve all this?',cam:[740,310,1.7],buck:1,soft:1,hold:.8},
{k:'fe29',who:'Polkadot',s:'Thomas More said that first we make thieves, and then punish them.',cam:[340,310,1.5],buck:1},
{k:'fe30',who:'Playdough',s:'And what do we make?',cam:[400,350,1.9],buck:1},
{k:'fe40',who:'Polkadot',s:'Neighbors.',cam:[340,310,1.5],buck:1,happy:1},
{k:'fe31',who:'The mouse chef',s:'And delicious soup!',cam:[450,310,1.7],buck:1,hold:1.4}].map(l=>({...l,at:'coop'}));
// It may end right after the scream, too: then take away the last three lines, and give the scream a long hold
const DOOR=[
{k:'fe32',who:'Millie',s:'What a beautiful morning! Today I finally get to see the art studio Dot has been working on.',cam:[480,290,1.1],out:1},
{k:'fe33',who:'Millie',s:'...',sound:'creak',d:1.8,cam:[540,280,1.05],do:'freeze',buck:1},
{k:'fe34',who:'Millie',s:'AAAAAAAAAAAAAH!',sound:'scream',d:2.3,cam:[640,280,1.2],do:'scream',buck:1},
{k:'fe39',who:'Millie',s:'There’s mice everywhere! And rabbits, and squirrels, and... and... geese?!',cam:[600,290,1.05],do:'look',buck:1,hold:.7},
{k:'fe36',who:'Millie',s:'...Wait. Is that me?',cam:[660,240,1.15],do:'look',buck:1,hold:.8},
{k:'fe41',who:'Millie',s:'I guess it’s kind of good.',cam:[740,262,1.3],do:'glad',buck:1,hold:1.3},
{k:'fe37',who:'Polkadot',s:'Mrow.',sound:'mrow',d:1,cam:[480,270,1],do:'end',buck:1,happy:1,hold:6.5}].map(l=>({...l,at:'door'}));

STORY.ending={n:'The end',next:'scene.html?credits&home',pic:'ivy',noises,lines:[...DAWN,...(GROOMED?GROOMER:[]),...PARTY.filter(l=>GROOMED||l.do!=='sniff'),...DOOR],
draw(c,b,i,k,t,talk){const L=STORY.ending.lines,was=L[Math.max(0,i-1)],next=L[i+1],place=l=>l&&l.at+(l.out||'');
  if(b.at==='room')apartment(c,b,i,k,t,talk);else if(b.out)outside(c,b,k,t,talk);else{coop(c,b,i,k,t,talk);if(b.at==='door')lookIn(c,b,k,t,talk)}
  // Dark for a moment, between two places
  const dark=Math.max(i&&place(was)!==place(b)?1-part(k,.05,.6):0,next&&place(next)!==place(b)?part(k,b.d+.05,b.d+(b.hold||.4)):0);if(dark>0){c.fillStyle=`rgba(29,20,38,${dark})`;c.fillRect(-FAR*2,-300,2400,1200)}
  if(b.k==='fe37'){const q=smooth(part(k,b.d+.7,b.d+1.7));if(q>0){c.globalAlpha=q;at0(c,196,66,-.05,(.7+.3*spring(k-b.d-.7))*.82,c=>{c.textAlign='center';c.lineJoin='round';const w=(s,y,z,col)=>{c.font=`800 ${z}px Grandstander,sans-serif`;c.strokeStyle=INK;c.lineWidth=14;c.strokeText(s,0,y);c.fillStyle=col;c.fillText(s,0,y)};w('The End',0,74,'#ffc933');w('Polkadot’s Rodent Utopia',42,30,'#fff8ea')});c.globalAlpha=1}}}};
})();
