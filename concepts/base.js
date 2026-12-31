// Shared by the city mock-ups: small drawing helpers and a seeded dice. Each mock-up adds itself to MOCK.
// make(rand) starts one, step(S,dt) runs it, draw(c,S,t) shows it, down/move/up take taps in a 960 by 540 picture (or in its own view),
// buttons(S) lists [id,label,chosen,off] and press(S,id) uses them. S.over={won,text} ends it, S.msg is a short message.
"use strict";
const MOCK={};
const dice=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const far=(a,b,x,y)=>Math.hypot(a-x,b-y);
const tellS=(S,m,snd)=>{S.msg=m;S.msgT=3.2;if(snd)(S.snd=S.snd||[]).push(snd)};
const ping=(S,k)=>{(S.snd=S.snd||[]).push(k)};
const toward=(o,x,y,d)=>{const l=far(o.x,o.y,x,y);if(l<=d){o.x=x;o.y=y;return true}o.x+=(x-o.x)/l*d;o.y+=(y-o.y)/l*d;if(Math.abs(x-o.x)>2)o.dir=x>o.x?1:-1;return false};
const put=(c,x,y,s,f,dir=1)=>{c.save();c.translate(x,y);c.scale(s*dir,s);f(c);c.restore()};
const shade0=(c,x,y,r)=>el(c,x,y,r,r*.28,'#2b1d3338',null);
const rod=(c,k,x,y,s,o={},dir=1)=>{shade0(c,x,y,30*s);put(c,x,y,s,c=>drawRodent(c,k,o),dir)};
const henAt=(c,x,y,s,t,dir=1)=>{shade0(c,x,y,70*s);put(c,x,y,s,c=>CAST.bessie.draw(c,t,true),-dir)};
const dotAt=(c,x,y,s,t,o={},dir=1)=>{shade0(c,x,y,36*s);put(c,x,y,s,c=>drawFighter(c,{lean:0,bob:wave(t,3,1.5),lF:.35,lB:-.35,aF:[-.7,27],aB:[-.3,25],tail:wave(t,3,6),...o}),dir)};
const strut=t=>{const w=Math.sin(t*12);return{lean:.12,bob:Math.abs(w)*3,lF:w*.75,lB:-w*.75,aF:[.5-w*.7,25],aB:[.5+w*.7,25]}};
const bld=(c,k,x,y,s,t,on)=>put(c,x,y,s*(BUILD[k].size>1?.55:1),c=>BART[k](c,{t,lv:1,on}));
function txt(c,s,x,y,size=16,col=INK,al='center',halo){c.font=`800 ${size}px Grandstander,Figtree,sans-serif`;c.textAlign=al;c.textBaseline='middle';if(halo){c.strokeStyle=halo;c.lineWidth=5;c.lineJoin='round';c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)}
const card=(c,x,y,w,h,col='#fff8ea',lw=3)=>rr(c,x,y,w,h,12,col,INK,lw);
const meter=(c,x,y,w,k,col='#8fd14f')=>{rr(c,x-w/2,y,w,9,4,'#6b3b3b',INK,2);if(k>0)rr(c,x-w/2+1.5,y+1.5,(w-3)*Math.min(1,k),6,3,col,null)};
function coopFloor(c,top=96){c.fillStyle='#a5653f';c.fillRect(0,0,960,top);for(let x=0;x<960;x+=60)curve(c,`M${x} 0V${top}`,null,'#7e4a2f',3);c.fillStyle='#dcab62';c.fillRect(0,top,960,540-top);curve(c,`M0 ${top}H960`,null,INK,4);for(let i=0;i<70;i++){const x=(i*137)%960,y=top+14+(i*89)%(520-top);curve(c,`M${x} ${y}l${10+i%9} ${i%3*4-4}`,null,i%2?'#f0cb86':'#c08f4a',3)}}
// Little things to carry
const THING={
food:c=>{for(const[x,y]of[[-9,-5],[9,-5],[0,-14],[0,-3]])el(c,x,y,8,5.5,'#ffd75e',INK,2.4,.5)},
wood:c=>{for(const y of[-4,-13])rr(c,-22,y-5,44,10,4,'#c98d4c',INK,2.6)},
metal:c=>{el(c,0,-8,15,11,'#b9c4d0',INK,2.8);el(c,0,-10,9,6,'#e3eaf0',INK,2)},
egg:c=>el(c,0,-19,16,20,'#fff4e0',INK,3),
book:c=>{rr(c,-10,-26,20,26,3,'#3f7fb0',INK,2.6);curve(c,'M-5-19H5M-5-13H5',null,'#fff8ea',2.6)},
sack:c=>{curve(c,'M-20 0C-30-22-16-34-8-36L-12-46H12L8-36C18-34 30-22 20 0Z','#e6c48b');txt(c,'SEEDS',0,-15,11)},
};
const thing=(c,k,x,y,s=1)=>put(c,x,y,s,THING[k]);
// Mouse guards wear this
HATS.pot=c=>{curve(c,'M-16 3C-15-19 15-19 16 3Z','#c3ccd6');curve(c,'M-20 3H20',null,INK,7);curve(c,'M-20 3H20',null,'#e3eaf0',3);el(c,0,-15,3.4,3.4,'#e0435e',INK,2)};
// Junkyard defenses, about 90 wide, standing on y=0
const DEFENSE={
guard:(c,t,d)=>{const j=d.jab?26:0;put(c,0,0,1,c=>drawRodent(c,'mouse',{t,hat:'pot'}));curve(c,`M${6+j}-16H${58+j}`,null,INK,7);curve(c,`M${6+j}-16H${58+j}`,null,'#e9c98f',3.4)},
wall:c=>{for(const x of[-14,14]){el(c,x,-24,20,24,'#b9c4d0',INK,3.4);el(c,x,-24,9,11,'#e3eaf0',INK,2.6)}},
cans:(c,t,d)=>{curve(c,'M-36-30Q0-14 36-30',null,'#fff8ea',3);for(const x of[-22,0,22])rr(c,x-7,-22+(d.cool>5?wave(t+x,22,3):0),14,18,3,x?'#e0435e':'#b9c4d0',INK,2.6)},
spring:(c,t,d)=>{const h=d.cool>0?16:38;for(let i=0;i<4;i++)el(c,0,-4-i*h/4,22,6,null,INK,6);for(let i=0;i<4;i++)el(c,0,-4-i*h/4,22,6,null,'#cfd8e2',2.6);rr(c,-28,-h-8,56,9,4,'#e9b877',INK,3)},
hose:c=>{for(const r of[22,14])el(c,-8,-16,r,r*.7,null,INK,9);for(const r of[22,14])el(c,-8,-16,r,r*.7,null,'#4f9a58',5);curve(c,'M8-22L26-34',null,INK,11);curve(c,'M8-22L26-34',null,'#ffc933',6)},
scare:c=>{curve(c,'M0 0V-60M-30-44H30',null,INK,9);curve(c,'M0 0V-60M-30-44H30',null,'#c98d4c',5);curve(c,'M-15-50H15V-12H-15Z','#4b7fb5');el(c,0,-66,13,13,'#f0d59a');for(const x of[-5,5])el(c,x,-67,2,2.4,INK,null);put(c,0,-76,.8,HATS.straw)}};
