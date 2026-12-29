// 2. Up to the rafters: the coop cut open like a dollhouse, built one room at a time
"use strict";{
const X0=344,W=148,H=104,Y0=528,ROOMS={
burrow:{n:'Burrow',w:6,m:0,d:'Beds for 3',col:'#c9a2d8'},wood:{n:'Woodshop',w:4,m:0,d:'Makes wood',col:'#e9b877',best:'rat'},kitchen:{n:'Kitchen',w:5,m:0,d:'Makes food',col:'#f7cf6b',best:'mouse'},
scrap:{n:'Scrap room',w:6,m:0,d:'Makes metal',col:'#a9c0d6',best:'hamster'},school:{n:'School',w:8,m:4,d:'Pupils work twice as fast',col:'#a9dcb0'},light:{n:'Great Lantern',w:14,m:10,d:'Top floor only',col:'#ffe07a'}};
const MAKES={wood:'wood',kitchen:'food',scrap:'metal'},ARRIVE=['hamster','squirrel','mouse','rat','mouse','squirrel','hamster','rat','mouse'],at=(x,y)=>[X0+x*W,Y0-(y+1)*H];
const beds=S=>S.rooms.filter(r=>r.k==='burrow'&&r.done>=1).length*3,room=(S,x,y)=>S.rooms.find(r=>r.x===x&&r.y===y),inside=(S,r)=>S.who.filter(w=>w.in===r);
const slot=(x,y)=>{const a=Math.floor((x-X0)/W),b=Math.floor((Y0-y)/H);return a>=0&&a<4&&b>=0&&b<4?[a,b]:null},open=(S,x,y)=>!room(S,x,y)&&(!y||room(S,x,y-1)?.done>=1);
const swap=r=>r.k!=='burrow'&&r.k!=='light';
const seat=(S,w)=>{if(w.in){const[a,b]=at(w.in.x,w.in.y),i=inside(S,w.in).indexOf(w);return[a+42+i*62,b+H-9]}const i=S.who.filter(o=>!o.in).indexOf(w);return[44+i%6*51,410+(i/6|0)*46]};
MOCK.rafters={n:'Up to the Rafters',like:'A dollhouse you fill with rooms',verb:'Build upward',asks:'Should the city be one tall building? And do special rodents feel special?',
how:['Tap an empty space to choose a room. Rooms stack on top of other rooms. Tap a workroom to swap it for something else.','Drag a rodent into a room to build it, and then to work there.','The top two floors need a squirrel to build them.','Goal: light the Great Lantern on the top floor.'],
make:r=>{const b={k:'burrow',x:0,y:0,done:1};return{r,t:0,wood:10,food:6,metal:0,rooms:[b],who:['mouse','rat','mouse'].map((k,i)=>({k,i,in:null,p:0,x:60+i*72,y:410,smart:0})),sel:null,hold:null,next:9,n:0}},
status:S=>`${S.who.length} of ${beds(S)} beds used`,
buttons:S=>S.sel?Object.entries(ROOMS).filter(([k])=>k==='light'?S.sel[1]===3:1).map(([k,R])=>[k,`${R.n} <small>${R.w} wood${R.m?`, ${R.m} metal`:''}</small>`,false,S.wood<R.w||S.metal<R.m]):[],
press(S,k){const R=ROOMS[k];const old=S.sel&&room(S,...S.sel);if(!S.sel||!(old?swap(old)&&old.k!==k:open(S,...S.sel))||S.wood<R.w||S.metal<R.m)return;S.wood-=R.w;S.metal-=R.m;if(old){for(const w of inside(S,old)){w.in=null;w.p=0}old.k=k;old.done=0}else S.rooms.push({k,x:S.sel[0],y:S.sel[1],done:0});const up=S.sel[1]>1;S.sel=null;tellS(S,up?'Drag a squirrel in to build it.':'Drag a rodent in to build it.','good')},
down(S,x,y){const w=[...S.who].reverse().find(w=>far(x,y,w.x,w.y-16)<34);if(w){S.hold=w;S.sel=null;return}const s=slot(x,y);S.sel=null;const r=s&&room(S,...s);if(r&&swap(r))S.sel=s;if(s&&!r){if(open(S,...s))S.sel=s;else tellS(S,'It needs a finished room underneath.')}},
move(S,x,y){if(S.hold){S.hold.x=x;S.hold.y=y+14}},
up(S,x,y){const w=S.hold;if(!w)return;S.hold=null;const s=slot(x,y),r=s&&room(S,...s);if(!r){w.in=null;return}if(r===w.in)return;
  if(r.k==='burrow'&&r.done>=1||r.k==='light'&&r.done>=1){w.in=null;return}if(inside(S,r).length>=2){tellS(S,'Two is a crowd. This room is full.');return}
  if(r.done<1&&r.y>1&&w.k!=='squirrel'&&!inside(S,r).some(o=>o.k==='squirrel')){tellS(S,'Too high! Only a squirrel can start up here.','bad');return}w.in=r;w.p=0;ping(S,'tap')},
step(S,dt){S.t+=dt;
  for(const w of S.who){if(w!==S.hold){const[x,y]=seat(S,w);w.x+=(x-w.x)*Math.min(1,dt*9);w.y+=(y-w.y)*Math.min(1,dt*9)}else continue;
    const r=w.in,q=w.smart?2:1;if(!r){if((w.p+=dt/6)>=1){w.p=0;S.wood++}continue}
    if(r.done<1){const high=r.y>1&&!inside(S,r).some(o=>o.k==='squirrel');if(!high)r.done+=dt*q/(r.k==='light'?14:6);if(r.done>=1){r.done=1;tellS(S,`${ROOMS[r.k].n} finished!`,'good');for(const o of inside(S,r))if(!MAKES[r.k]&&r.k!=='school')o.in=null;if(r.k==='light')S.over={won:1,text:`The Great Lantern is lit! It took ${Math.round(S.t)} seconds and ${S.rooms.length} rooms.`}}continue}
    if(r.k==='school'){if(w.smart){w.in=null;continue}if((w.p+=dt/9)>=1){w.p=0;w.smart=1;w.in=null;tellS(S,'“I read a whole book!”','good')}continue}
    if((w.p+=dt*q*(w.k===ROOMS[r.k].best?2:1)/4.2)>=1){w.p=0;S[MAKES[r.k]]++;(S.pop=S.pop||[]).push([w.x,w.y-40,MAKES[r.k],0])}}
  S.pop=(S.pop||[]).filter(p=>(p[3]+=dt)<.9);
  if((S.next-=dt)<=0){S.next=9;if(S.who.length<Math.min(18,beds(S))&&S.food>=4){S.food-=4;const k=ARRIVE[S.n++%ARRIVE.length];S.who.push({k,i:S.who.length,in:null,p:0,x:-40,y:410,smart:0});tellS(S,k==='squirrel'?'A squirrel moved in! They can build up high.':`A ${k} moved in!`,'good')}}},
draw(c,S,t){coopFloor(c,430);c.fillStyle='#8a5236';c.fillRect(0,0,960,96);poly(c,[[X0-26,Y0-4*H+2],[X0+2*W,18],[X0+4*W+26,Y0-4*H+2]],'#5b4660',INK,5);
  for(let y=0;y<4;y++)for(let x=0;x<4;x++){const[a,b]=at(x,y),r=room(S,x,y),sel=S.sel&&S.sel[0]===x&&S.sel[1]===y;if(!r){rr(c,a+3,b+3,W-6,H-6,6,sel?'#ffc933':open(S,x,y)?'#fff8ea66':'#2b1d3344',INK,sel?4:1.5);if(open(S,x,y))txt(c,'+',a+W/2,b+H/2,34);continue}
    const R=ROOMS[r.k];rr(c,a+2,b+2,W-4,H-4,6,r.done<1?'#e6d3b8':R.col,INK,4);c.save();c.globalAlpha=r.done<1?.35:1;
    if(r.k==='burrow')for(const i of[0,1,2]){rr(c,a+14+i*42,b+66,36,20,6,'#fff',INK,2.4);el(c,a+24+i*42,b+66,8,5,'#a9d6ea',INK,2)}
    else if(r.k==='light'){el(c,a+W/2,b+56,46+wave(t,4,3),40,'#fff3b888',null);put(c,a+W/2,b+78,1.5,c=>{rr(c,-14,-34,28,34,5,'#fffbd6',INK,3);curve(c,'M-18-34L0-48L18-34Z','#e0435e')})}
    else if(r.k==='school'){rr(c,a+24,b+34,98,34,4,'#3f6b52',INK,3);txt(c,'A B Cheese',a+73,b+52,15,'#fff')}
    else for(const i of[0,1,2])thing(c,MAKES[r.k],a+34+i*40,b+62,.85);c.restore();
    if(sel)rr(c,a+4,b+4,W-8,H-8,5,null,'#e0435e',5);txt(c,R.n,a+W/2,b+18,15);if(r.done<1){meter(c,a+W/2,b+30,96,r.done,'#ffc933');if(r.y>1&&!inside(S,r).some(o=>o.k==='squirrel'))txt(c,'Needs a squirrel',a+W/2,b+52,14,'#a4283f')}}
  ['wood','food','metal'].forEach((k,i)=>{card(c,18+i*98,112,90,42);thing(c,k,44+i*98,143,.75);txt(c,String(S[k]),84+i*98,134,20)});
  card(c,18,166,286,118);if(S.sel){txt(c,room(S,...S.sel)?'Swap it for what?':'What goes here?',160,188,18);txt(c,'Choose a room below.',160,222,15)}else{txt(c,'Who is good at what',160,186,17);[['mouse','cooks'],['rat','wood'],['hamster','scrap'],['squirrel','climbs']].forEach(([k,s],i)=>{const x=54+i*71;put(c,x,236,.52,c=>drawRodent(c,k,{t}));txt(c,s,x,262,14)})}
  txt(c,S.who.length>=18?'The coop is full!':beds(S)<=S.who.length?'No free beds: build a Burrow':S.food<4?'4 food brings a new rodent':`New rodent in ${Math.ceil(S.next)} s`,160,308,16,INK,'center','#dcab62');
  for(const w of S.who){rod(c,w.k,w.x,w.y,.58,{t:t+w.i,walk:w.in&&w.in.done<1,hat:w.smart?'grad':''});if(w.in&&w.p>0)meter(c,w.x,w.y+1,40,w.p)}
  for(const p of S.pop||[])thing(c,p[2],p[0],p[1]-p[3]*30,.7)}};
MOCK.rafters.helpers={at,room,open,inside,beds,ROOMS};
}
