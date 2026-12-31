// The cooks in Grandma's Pantry, see rules-pantry.js. They are rodents, so they can all be caught. dev.html shows them.
// They stand up like the bosses, see upright() in bosses.js
"use strict";
// ---------- What they hold. The hand is at 0,0 ----------
const TOOLS={
pin:c=>{rr(c,-18,-3.5,72,7,3.5,'#a8713f');rr(c,-5,-9,46,18,6,'#e8c08a');curve(c,'M2-4H30',null,'#f7dcb4',3)},
pan:c=>{rr(c,-14,-3.5,36,7,3.5,'#8a5232');el(c,38,0,20,18,'#4b4a58');el(c,38,0,13.5,12,'#6a6978',null);curve(c,'M30-6Q36-12 44-9',null,'#9a99a8',2.6)},
knife:c=>{curve(c,'M8-9H46Q60-3 56 6H8Z','#e3eaf0');curve(c,'M12 2H52',null,'#fff',2.4);rr(c,-16,-6,25,11,4,'#4a3b57');for(const x of[-9,0])el(c,x,-.5,1.6,1.6,'#cbbcf0',null)},
ladle:c=>{rr(c,-14,-3,50,6,3,'#b9c4d0');curve(c,'M32-9H56Q56 11 44 11T32-9Z','#b9c4d0');curve(c,'M36-6H52',null,'#e3eaf0',2.6)}};
// ---------- What they wear ----------
// An apron: col = the cloth, trim = its edge and pocket, dots or stripes on it
const apron=(col,trim,print)=>(c,w,sh)=>{const d=`M${-w*.22} ${sh+7}H${w*.66}L${w*.76} -40L${w*1.02} -13Q4 -5 ${-w*.72} -13L${-w*.42} -40Z`;
  curve(c,`M${-w*.22} ${sh+8}L${-w*.1} ${sh-6}M${w*.66} ${sh+8}L${w*.5} ${sh-6}`,null,INK,4.5);curve(c,d,col,INK,2.8);c.save();c.clip(new Path2D(d));
  if(print==='dots')for(let i=0;i<14;i++)el(c,-18+i%5*11+(i/5|0)*4,sh+16+(i/5|0)*17,2.3,2.3,trim,null);if(print==='stripes')for(let x=-24;x<34;x+=10)curve(c,`M${x} ${sh}V0`,null,trim,3.4);curve(c,`M${-w} -14Q4 -5 ${w*1.2} -14`,null,trim,6);c.restore();curve(c,d,null,INK,2.8)};
const paperHat=(c,r)=>at0(c,-1,-r*.84,-.1,1.15,c=>{curve(c,'M-17 3L-13-13H14L18 3Q0 8-17 3Z','#fff',INK,2.6);curve(c,'M-15-3Q0 2 16-3',null,'#e0435e',3)});
const kerchief=col=>(c,r)=>{curve(c,`M${-r*1.02} ${-r*.2}C${-r} ${-r*1.35} ${r*.55} ${-r*1.4} ${r*.82} ${-r*.42}Q0 ${-r*.72} ${-r*1.02} ${-r*.2}Z`,col);poly(c,[[-r*.98,-r*.3],[-r*1.6,-r*.5],[-r*1.45,r*.12]],col);for(const[x,y]of[[-.4,-.75],[.1,-.95],[.45,-.7]])el(c,r*x,r*y,2.2,2.2,'#fff',null)};
const potHat=(c,r)=>at0(c,0,-r*.62,-.1,1,c=>{rr(c,-27,-27,54,30,6,'#8e9bab');rr(c,-31,-2,62,7,3,'#b9c4d0');for(const k of[-1,1])curve(c,`M${k*28}-20q${k*13} 3 0 10`,null,INK,4);curve(c,'M-18-20V-8',null,'#dfe6ec',5)});
// ---------- Things to roll, 28 in radius ----------
const FOODS={
tomato:c=>{el(c,0,0,29,27,'#e0432f');curve(c,'M-17-8Q-14-18-4-20',null,'#ff9d85',5);poly(c,[[0,-18],[-5,-27],[-16,-24],[-9,-31],[-12,-39],[-1,-33],[8,-40],[8,-31],[18,-27],[6,-26]],'#5f9a3f',INK,2.6)},
cabbage:c=>{el(c,0,0,29,28,'#8cc05c');curve(c,'M-25-12C-8-26 14-22 27-6C12-6-4 2-10 26C-22 18-30 4-25-12Z','#a9d678',INK,2.6);curve(c,'M-20-6C-6-12 10-12 24-6M-16 4Q-8-4 0-8',null,'#e6f5cf',2.6)},
cheese:c=>{el(c,0,0,28,28,'#ffc933');el(c,0,0,21,21,'#ffdf80',null);for(const[x,y,r]of[[-9,-7,5],[9,-3,6.5],[-3,11,4.5],[11,12,3]])el(c,x,y,r,r,'#eda823',INK,2)}};
const splat=(c,x,y,k=1)=>at0(c,x,y,0,k,c=>{curve(c,'M-22 0C-34-12-14-14-14-22C-8-32 0-18 8-24C20-30 14-14 26-10C38-2 20 4 22 12C14 22 6 10-2 16C-16 22-12 8-22 0Z','#e0432f',INK,2.6);for(const[x,y]of[[-6,-6],[6,-8],[8,4],[-6,6]])el(c,x,y,2.4,1.7,'#ffdf80',null)});
// ---------- The cooks ----------
const cookFrom=(k,o)=>{const l=SPECIES[k].look;return{fur:l.c,belly:l.b,w:25,r:23,sn:5,...o}};
const COOKS={
pin:cookFrom('mouse',{item:TOOLS.pin,hat:paperHat,high:2,tail:thinTail('#efe2d6'),over:apron('#ffd3dc','#e0637c','dots'),dropped:c=>at0(c,-66,-9,0,.8,TOOLS.pin)}),
pan:cookFrom('mouse',{fur:'#d8c3a5',item:TOOLS.pan,hat:kerchief('#4f9bb5'),tail:thinTail('#efe2d6'),over:apron('#fff4dc','#4f9bb5','stripes'),dropped:c=>at0(c,-66,-7,0,.8,TOOLS.pan)}),
knife:cookFrom('rat',{w:27,sn:9,item:TOOLS.knife,hat:kerchief('#e0435e'),tail:thinTail('#c9bccb'),over:apron('#fff','#8e9bab','stripes'),dropped:c=>at0(c,-66,-6,0,.8,TOOLS.knife)}),
pot:cookFrom('molerat',{w:28,sn:7,item:TOOLS.ladle,hat:potHat,high:2.2,es:5.5,ear:()=>{},tail:thinTail('#f6cfc5'),over:apron('#9ccf8a','#4f8a45'),dropped:c=>at0(c,-66,-6,0,.8,TOOLS.ladle)}),
roll:cookFrom('hamster',{w:29,r:25,hat:paperHat,high:2,ear:(c,x,y,k)=>{el(c,x,y+3,10*k,10*k,'#e9a55a');el(c,x+1,y+4,5*k,5*k,'#f2a9a6',null)},over:apron('#fff','#e0432f','dots'),pose:{wind:{x:-10,aF:1.35,aB:1.25,len:1,lenB:1.1,lean:-.2},hit:{x:12,aF:1.5,aB:1.3,len:1.3,lenB:1.4,lean:.38}}})};
const cook=k=>(c,st,t)=>upright(c,COOKS[k],st,t);
// The hamster: push = running behind the food, hit = has let go of it, and it rolls on by itself
const roller=(c,st,t,food='tomato')=>{const push=st==='walk'||st==='push',go=still.matches?0:t;const P=upright(c,COOKS.roll,push?'push':st,t);
  if(st==='end'){splat(c,64,-8,1);return}if(st==='hurt'){splat(c,8,-104,.8);return}
  // He pulls it back first. Once he has let go it rolls out of the picture
  const k=st!=='hit'?0:P.age>=9?go*1.1%1:Math.min(1,P.age/.55),{x}=glide(c,'food'+food,st==='hit'?'hit':st,t,{x:st==='hit'?52:st==='wind'?44:66},10,.3),X=x+k*120,a=push?go*5:(X-66)/28;if(k>=1)return;c.save();c.globalAlpha*=Math.min(1,(1-k)*4);shade0k(c,X);at0(c,X,-28,a,1,FOODS[food]);c.restore()};
const shade0k=(c,x)=>el(c,x,1,26,5,'#2b1d3322',null);
// [name for links, what it is called, what it does, how it is drawn, its poses]
const KITCHEN=[
['pin','Rolling pin mouse','Comes in a crowd, and bonks with a rolling pin.',cook('pin'),{hit:'Bonk'}],
['pan','Frying pan mouse','Hides behind a frying pan. Hit it from behind, or right after it swings.',cook('pan'),{idle:'Behind the pan',hit:'Clang'}],
['knife','Rat with a kitchen knife','Quick and proud. Chops three times, then has to catch its breath.',cook('knife'),{hit:'Chop'}],
['pot','Mole rat in a pot','The pot is its helmet, so it takes more hits.',cook('pot'),{hit:'Swing the ladle'}],
['roll','Tomato hamster','Rolls tomatoes, cabbages and cheese wheels at Dot. Jump over them, or swipe them back!',roller,{walk:'Roll a tomato',hit:'Let it go',hurt:'Splat!'}]];
