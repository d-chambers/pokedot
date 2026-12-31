// 6. Dot about town: walk through the city as Dot, with a crowd of rodents who carry whatever he tosses them at
"use strict";{
const V=205,SITE=[['burrow',180,235,6,'Burrow'],['workshop',470,210,7,'Workshop'],['school',780,262,7,'School']],BAG=[70,500],HOLE=[930,480];
const NEED={wood:1,plank:3,metal:2,sack:5},VAL={wood:1,plank:3,metal:2,sack:0};
const START=[['wood',330,340],['wood',560,330],['plank',420,470],['plank',700,430],['metal',860,340],['metal',250,440],['plank',610,490],['wood',820,480],['wood',120,390],['sack',620,400]];
const mine=(S,o)=>S.pals.filter(p=>p.on===o),pack=S=>S.pals.filter(p=>!p.on&&!p.fly&&p.join),covered=(S,i)=>i===2&&!S.moved;
const target=S=>S.items.filter(o=>!o.thief&&mine(S,o).length<(o.k==='sack'?6:NEED[o.k]+1)).map(o=>[far(o.x,o.y,S.x,S.y),o]).filter(a=>a[0]<150).sort((a,b)=>a[0]-b[0])[0]?.[1];
const goal=(S,o)=>{if(o.k==='sack')return BAG;const s=S.sites.map((q,i)=>[far(q.x,q.y,o.x,o.y),q,i]).filter(a=>a[1].got<a[1].need&&!covered(S,a[2])).sort((a,b)=>a[0]-b[0])[0];return s?[s[1].x,s[1].y+34,s[1]]:null};
const toss=S=>{const o=target(S),p=pack(S).sort((a,b)=>far(a.x,a.y,S.x,S.y)-far(b.x,b.y,S.x,S.y))[0];if(!p){tellS(S,'Nobody is with you. Whistle!');return}if(!o){tellS(S,'Walk up to something they can carry.');return}p.on=o;p.fly=.0001;p.fx=S.x;p.fy=S.y-50;S.throw=.25;ping(S,'boing')};
const call=S=>{S.ring=.6;ping(S,'whistle');for(const p of S.pals)if(far(p.x,p.y,S.x,S.y)<270){p.join=1;if(!p.fly)p.on=null}};
MOCK.town={n:'Dot About Town',like:'Walk around with a crowd of helpers',verb:'Lead',asks:'Should you be Dot in the city too, or look down on it from above?',
how:['Hold a finger on the floor and Dot walks there. Or use the arrow keys.','Toss (J or space) throws a rodent at the nearest thing. The number shows how many it takes.','They carry it to a building by themselves. Whistle (K) to call them back.','Bessie is sitting on the school. She’d follow a sack of seeds.','A giant ant sneaks in to steal things. Walk into it!'],
make:r=>({r,t:0,x:480,y:380,dir:1,go:null,keys:{},items:START.map(([k,x,y])=>({k,x,y})),sites:SITE.map(([k,x,y,need,n])=>({k,x,y,need,n,got:0})),pals:Array.from({length:8},(_,i)=>({i,k:['mouse','rat','mouse','hamster'][i%4],x:440+i*12,y:420+i%3*14,join:1,on:null,fly:0,dir:1})),hen:{x:780,y:284,dir:1},moved:false,thief:null,next:16}),
status:S=>`${S.sites.filter(s=>s.got>=s.need).length} of 3 built`,
buttons:S=>[['toss','Toss',true],['call','Whistle']],
press(S,k){k==='toss'?toss(S):call(S)},key(S,k,down){S.keys[k]=down;if(down&&(k==='j'||k===' '))toss(S);if(down&&k==='k')call(S)},
down(S,x,y){S.go=[x,y]},move(S,x,y){if(S.go)S.go=[x,y]},up(S){S.go=null},
step(S,dt){S.t+=dt;S.throw=Math.max(0,(S.throw||0)-dt);S.ring=Math.max(0,(S.ring||0)-dt);const K=S.keys;let dx=(K.arrowright||K.d?1:0)-(K.arrowleft||K.a?1:0),dy=(K.arrowdown||K.s?1:0)-(K.arrowup||K.w?1:0);S.walk=false;
  if(!dx&&!dy&&S.go&&far(S.x,S.y,...S.go)>8){dx=S.go[0]-S.x;dy=S.go[1]-S.y}const l=Math.hypot(dx,dy);if(l){S.x=Math.max(30,Math.min(930,S.x+dx/l*V*dt));S.y=Math.max(150,Math.min(520,S.y+dy/l*V*dt));if(Math.abs(dx)>1e-3)S.dir=dx>0?1:-1;S.walk=true}
  const mob=pack(S);for(const p of S.pals){
    if(p.fly){p.fly+=dt*3;const o=p.on;if(p.fly>=1){p.fly=0;p.x=o.x;p.y=o.y;ping(S,'pop')}else{p.x=p.fx+(o.x-p.fx)*p.fly;p.y=p.fy+(o.y-p.fy)*p.fly-Math.sin(p.fly*Math.PI)*70}continue}
    if(p.on){const m=mine(S,p.on),i=m.indexOf(p),a=i/m.length*TAU;p.x=p.on.x+Math.cos(a)*(p.on.k==='wood'?0:26);p.y=p.on.y+6+Math.sin(a)*10;p.dir=p.on.dir||1;p.move=p.on.move;continue}
    if(!p.join){p.move=false;if(far(p.x,p.y,S.x,S.y)<70)p.join=1;continue}
    const i=mob.indexOf(p),X=S.x-S.dir*(38+(i%3)*22),Y=S.y+(i%4-1.5)*15;p.move=far(p.x,p.y,X,Y)>8;if(p.move)toward(p,X,Y,(far(p.x,p.y,X,Y)>120?270:190)*dt)}
  for(const o of S.items){if(o.thief)continue;const m=mine(S,o).filter(p=>!p.fly),ready=m.length>=NEED[o.k],g=ready&&goal(S,o);o.move=!!g;if(ready&&!g){for(const p of m){p.on=null;p.join=far(p.x,p.y,S.x,S.y)<200?1:0}tellS(S,'Bessie is on the last spot! Try the seeds.','bad')}if(!g)continue;
    if(toward(o,g[0],g[1],(52+14*(m.length-NEED[o.k]))*dt)){o.gone=1;for(const p of mine(S,o)){p.on=null;p.fly=0;p.join=far(p.x,p.y,S.x,S.y)<200?1:0}if(o.k==='sack'){S.moved=true;tellS(S,'Bessie smells seeds! The school is free.','good')}else{const s=g[2];s.got=Math.min(s.need,s.got+VAL[o.k]);if(s.got>=s.need)tellS(S,`The ${s.n} is finished!`,'good');else ping(S,'good')}}}
  if(S.moved)toward(S.hen,BAG[0]+30,BAG[1]-4,75*dt);
  S.items=S.items.filter(o=>!o.gone);if(S.items.filter(o=>o.k!=='sack').length<4){const k=['wood','wood','metal','plank'][Math.floor(S.r()*4)];S.items.push({k,x:220+S.r()*560,y:330+S.r()*170})}
  if(!S.thief&&(S.next-=dt)<=0){const o=S.items.filter(o=>o.k!=='sack'&&!mine(S,o).length).sort((a,b)=>far(a.x,a.y,...HOLE)-far(b.x,b.y,...HOLE))[0];if(o){S.thief={x:HOLE[0],y:HOLE[1],o,dir:-1};tellS(S,'An ant is stealing! Walk into it!','bad')}S.next=16}
  const h=S.thief;if(h){if(far(h.x,h.y,S.x,S.y)<44){if(h.has){h.o.thief=0}S.thief=null;S.stars=[h.x,h.y,.6];S.bonk=(S.bonk||0)+1;tellS(S,'Bonk! It ran off.','hit')}else if(!h.has){if(mine(S,h.o).length||h.o.gone)S.thief=null;else if(toward(h,h.o.x,h.o.y,95*dt)){h.has=1;h.o.thief=1}}else{const end=toward(h,...HOLE,62*dt);h.o.x=h.x;h.o.y=h.y+1;if(end){h.o.gone=1;S.thief=null;S.items=S.items.filter(o=>!o.gone);tellS(S,'It got away with that.')}}}
  if(S.stars&&(S.stars[2]-=dt)<=0)S.stars=null;
  if(S.sites.every(s=>s.got>=s.need))S.over={won:1,text:`All three are built, in ${Math.round(S.t)} seconds.`}},
draw(c,S,t){coopFloor(c,104);el(c,HOLE[0]+16,HOLE[1]-6,30,34,'#2b1d33',null);const all=[];
  S.sites.forEach((s,i)=>all.push([s.y,()=>{const k=s.got/s.need;put(c,s.x,s.y,1.7,c=>poly(c,[[0,-22],[44,0],[0,22],[-44,0]],'#c08f4a',INK,2));if(k>0){c.save();c.beginPath();c.rect(s.x-110,s.y+44-170*Math.max(.3,k),220,200);c.clip();c.globalAlpha=k<1?.7:1;bld(c,s.k,s.x,s.y,1.35,t,k>=1);c.restore()}if(k<1&&!covered(S,i)){meter(c,s.x,s.y+50,90,k,'#ffc933');txt(c,`${s.n} ${s.got}/${s.need}`,s.x,s.y+72,15,INK,'center','#dcab62')}}]));
  const T=target(S);for(const o of S.items)all.push([o.y,()=>{if(o===T&&pack(S).length)el(c,o.x,o.y,38,15,null,'#fff8ea',4);if(o.k==='plank')put(c,o.x,o.y-(o.move?12:0),1.25,c=>{rr(c,-40,-16,80,13,4,'#c98d4c',INK,3);curve(c,'M-28-10H-6M8-10H28',null,'#8a5a30',2)});else thing(c,o.k,o.x,o.y-(o.move?12:0),o.k==='sack'?1.35:1.1);const n=mine(S,o).length;if(!o.thief&&!o.move){el(c,o.x,o.y-(o.k==='sack'?82:40),19,14,'#fff8ea',INK,2.6);txt(c,`${n}/${NEED[o.k]}`,o.x,o.y-(o.k==='sack'?81:39),14)}}]);
  for(const p of S.pals)all.push([p.y+(p.on?.5:0),()=>rod(c,p.k,p.x,p.y,.46,{t:t+p.i,walk:p.move},p.dir)]);
  all.push([S.y,()=>dotAt(c,S.x,S.y,.86,t,{...(S.walk?strut(t):{}),...(S.throw?{aF:[-1.2,42]}:{})},S.dir)]);{const h=S.hen;all.push([h.y,()=>henAt(c,h.x,h.y,1,t,h.dir)])}
  if(S.thief){const h=S.thief;all.push([h.y,()=>{shade0(c,h.x,h.y,34);put(c,h.x,h.y,1.5,c=>BUGS.ant(c,t,1),h.has?1:h.dir)}])}
  all.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]());if(S.ring)el(c,S.x,S.y-20,270*(1-S.ring/.6),130*(1-S.ring/.6),null,'#fff8eacc',5);if(S.stars)star(c,S.stars[0],S.stars[1]-30,26,'#ffe07a')}};
MOCK.town.helpers={target,pack,mine,goal,NEED};
}
