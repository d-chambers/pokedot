// 1. Ant trails: draw a path with a finger, and the rodents follow it like ants
"use strict";{
const NEST=[110,320],GOAL={food:26,wood:18,metal:12,egg:1},DAY=150,WET=[430,330,92,44],SPOTS=[[300,200],[640,250],[520,440],[800,360],[360,470],[720,160]];
const PILES=[['food',330,470],['wood',470,170],['metal',850,455],['egg',850,190]];
const lengths=p=>{const a=[0];for(let i=1;i<p.length;i++)a.push(a[i-1]+far(...p[i-1],...p[i]));return a};
const on=(T,d)=>{const a=T.at;let i=1;while(i<a.length-1&&a[i]<d)i++;const k=Math.max(0,Math.min(1,(d-a[i-1])/(a[i]-a[i-1]||1))),p=T.p[i-1],q=T.p[i];return[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k]};
const free=S=>S.mice.filter(m=>m.to<0);
const lay=(S,i,pts)=>{const P=[NEST,...pts,[PILES[i][1],PILES[i][2]]].filter((p,n,a)=>!n||n===a.length-1||far(...p,...a[n-1])>6),T={p:P,at:lengths(P)},old=S.trail[i];T.len=T.at[T.at.length-1];S.trail[i]=T;for(const m of S.mice)if(m.to===i&&old)m.d*=T.len/old.len;if(!old)for(const m of free(S).slice(0,3)){m.to=i;m.d=-(m.i%3)*24}};
MOCK.trails={n:'Ant Trails',like:'Draw a path, and they march',verb:'Draw',asks:'Is scavenging fun by itself? And should Bessie be a danger you can steer?',
how:['Drag from the burrow to a pile. The path you draw is the path they walk.','Use + and – to send more rodents, or fewer.','The egg takes four. The puddle is slow.','Bessie scatters anyone she steps on. Throw seeds to lead her away.'],
make:r=>({r,t:0,got:{food:0,wood:0,metal:0,egg:0},trail:[],pen:null,bait:null,throwing:false,seeds:3,mice:Array.from({length:12},(_,i)=>({i,k:i%4===3?'rat':'mouse',to:-1,d:0,back:0,load:'',x:NEST[0]-50+i%4*30,y:NEST[1]+40+(i/4|0)*24,dizzy:0,dir:1})),hen:{x:640,y:250,go:SPOTS[2],f:0,dir:1,eat:0}}),
status:S=>`${Math.max(0,Math.ceil(DAY-S.t))} s until dark`,
buttons:S=>[['seeds',S.throwing?'Now tap the floor':`Throw seeds (${S.seeds})`,S.throwing,!S.seeds]],
press(S,id){if(id==='seeds'&&S.seeds)S.throwing=!S.throwing},
down(S,x,y){
  if(S.throwing){if(y<110)return;S.throwing=false;S.seeds--;S.bait=[x,y,9];S.hen.go=[x,y];ping(S,'tap');return}
  for(let i=0;i<4;i++)if(S.trail[i]){const[,X,Y]=PILES[i];if(far(x,y,X-26,Y+36)<23){const m=S.mice.filter(m=>m.to===i).pop();if(m){m.to=-1;m.load='';m.back=0;m.d=0;m.wait=0}ping(S,'tap');return}if(far(x,y,X+26,Y+36)<23){const m=free(S)[0];if(m){m.to=i;m.d=0;m.back=0;ping(S,'tap')}else tellS(S,'Everybody is busy. Take some from another trail with –.');return}}
  if(far(x,y,...NEST)<85)S.pen=[];else tellS(S,'Start your path at the burrow.')},
move(S,x,y){if(S.pen){y=Math.max(112,y);const l=S.pen[S.pen.length-1]||NEST;if(far(x,y,...l)>10)S.pen.push([x,y])}},
up(S,x,y){if(!S.pen)return;const i=PILES.findIndex(p=>far(x,y,p[1],p[2])<62);if(i<0)tellS(S,'Finish your path on a pile.');else{lay(S,i,S.pen);ping(S,'good')}S.pen=null},
step(S,dt){S.t+=dt;const h=S.hen;
  if(S.bait&&far(h.x,h.y,S.bait[0],S.bait[1])<6){h.eat=1;if((S.bait[2]-=dt)<=0){S.bait=null;h.eat=0}}
  else{h.f+=dt;if(toward(h,...h.go,58*dt)&&!S.bait)h.go=SPOTS[Math.floor(S.r()*SPOTS.length)];
    if(h.f>.75){h.f=0;let n=0;for(const m of S.mice)if(m.to>=0&&!m.dizzy&&m.d>30&&far(m.x,m.y,h.x,h.y)<50)n+=hit(S,m);if(n)tellS(S,'Bessie! Everybody scatter!','bad')}}
  const waits=S.mice.filter(m=>m.to===3&&m.wait&&!m.dizzy);if(waits.length>=4)waits.slice(0,4).forEach((m,i)=>{m.wait=0;m.back=1;m.load='egg';m.d-=i*3});
  for(const m of S.mice){if(m.wait&&S.got.egg>=1){m.wait=0;m.back=1}
    if(m.dizzy){if((m.dizzy-=dt)<=0){m.dizzy=0;m.run=1}continue}
    if(m.run){if(toward(m,...NEST,150*dt)){m.run=0;m.d=0}continue}
    if(m.to<0){toward(m,NEST[0]-50+m.i%4*30,NEST[1]+44+(m.i/4|0)*24,120*dt);continue}
    const T=S.trail[m.to],wet=((m.x-WET[0])/WET[2])**2+((m.y-WET[1])/WET[3])**2<1,v=92*(wet?.35:1)*(m.load==='egg'?.55:1)*dt;
    if(m.wait)continue;m.d+=m.back?-v:v;
    if(!m.back&&m.d>=T.len){m.d=T.len;if(m.to===3){if(S.got.egg<1)m.wait=1;else{m.back=1}}else{m.back=1;m.load=PILES[m.to][0]}}
    if(m.back&&m.d<=0){m.back=0;m.d=0;if(m.load){S.got[m.load]+=m.load==='egg'?.25:1;if(m.load!=='egg'||S.got.egg===1)ping(S,'pop');m.load=''}if(m.to===3&&S.got.egg>=1)m.to=-1}
    const[x,y]=on(T,Math.max(0,m.d));m.dir=x>m.x+.05?1:x<m.x-.05?-1:m.dir;m.x=x;m.y=y+(m.i%3-1)*4}
  if(Object.keys(GOAL).every(k=>S.got[k]>=GOAL[k]))S.over={won:1,text:`The whole list, with ${Math.ceil(DAY-S.t)} seconds of daylight left.`};else if(S.t>=DAY)S.over={won:0,text:'It got dark before the list was finished.'}},
draw(c,S,t){coopFloor(c,112);el(c,...WET,'#8ec5dc',INK,3);el(c,WET[0]-20,WET[1]-12,30,8,'#c5e6f1',null);
  S.trail.forEach(T=>{if(!T)return;c.setLineDash([3,13]);curve(c,'M'+T.p.map(p=>p.join(' ')).join('L'),null,'#7a4a2a',8);c.setLineDash([])});
  if(S.pen)curve(c,'M'+[NEST,...S.pen].map(p=>p.join(' ')).join('L'),null,'#fff8ea',7);
  bld(c,'burrow',NEST[0],NEST[1]-8,1.15,t);
  PILES.forEach(([k,x,y],i)=>{if(k==='egg'){if(S.got.egg<.25&&!S.mice.some(m=>m.load==='egg'))thing(c,'egg',x,y+4,1.4)}else for(const[a,b]of[[-20,2],[20,2],[0,-10],[0,8]])thing(c,k,x+a,y+b,1);
    if(S.trail[i]){for(const[d,s]of[[-26,'–'],[26,'+']]){el(c,x+d,y+36,19,19,'#fff8ea',INK,3);txt(c,s,x+d,y+37,24)}txt(c,String(S.mice.filter(m=>m.to===i).length),x,y+37,17,INK,'center','#fff8ea')}});
  if(S.bait)for(let i=0;i<7;i++)el(c,S.bait[0]+(i*23)%50-24,S.bait[1]+(i*17)%22-10,5,3.4,'#ffd75e',INK,1.6);
  const h=S.hen,all=[...S.mice.map(m=>[m.y,()=>{rod(c,m.k,m.x,m.y,.5,{t:t+m.i,walk:!m.dizzy&&!m.wait&&(m.to>=0||m.run),dizzy:m.dizzy>0},m.dir);if(m.load&&(m.load!=='egg'))thing(c,m.load,m.x,m.y-24,.6)}]),[h.y,()=>henAt(c,h.x,h.y-(h.eat?0:Math.abs(Math.sin(h.f*4.2))*10),1.05,t,h.dir)]];
  const e=S.mice.filter(m=>m.load==='egg');if(e.length)all.push([e[0].y+1,()=>thing(c,'egg',e[0].x,e[0].y-4,1.4)]);
  all.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]());
  Object.keys(GOAL).forEach((k,i)=>{const x=14+i*102,ok=S.got[k]>=GOAL[k];card(c,x,66,96,38,ok?'#b5e0a4':'#fff8ea');thing(c,k,x+24,k==='egg'?100:95,k==='egg'?.75:.8);txt(c,ok?'Done':`${Math.floor(S.got[k])}/${GOAL[k]}`,x+66,86,17)})}};
function hit(S,m){const egg=m.load==='egg';for(const o of egg?S.mice.filter(o=>o.load==='egg'):[m]){o.dizzy=2.2;o.load='';o.back=0;o.wait=0}return 1}
}
