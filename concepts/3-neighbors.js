// 3. Good neighbors: a quiet puzzle about who lives next to whom
"use strict";{
const N=6,OX=560,OY=150,Z=1.26,TURNS=18,KIND={burrow:'Burrow',school:'School',farm:'Cheese farm',pond:'Pond',sawmill:'Sawmill',workshop:'Workshop',treetop:'Treetop house'};
const LIKE={'burrow school':3,'burrow farm':1,'burrow pond':2,'burrow workshop':-2,'burrow sawmill':-2,'farm pond':3,'sawmill workshop':3,'sawmill treetop':2,'school workshop':-3,'school sawmill':-2,'school treetop':2,'pond treetop':1,'pond workshop':-1,'burrow burrow':1};
const pair=(a,b)=>LIKE[[a,b].sort().join(' ')]||0,xy=(x,y)=>[OX+(x-y)*44*Z,OY+(x+y)*22*Z],DECK=['burrow','burrow','school','farm','pond','sawmill','workshop','treetop'];
const near4=(x,y)=>[[x+1,y],[x-1,y],[x,y+1],[x,y-1]].filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N);
const worth=(S,k,x,y)=>near4(x,y).reduce((n,[a,b])=>n+(S.map[b*N+a]?pair(k,S.map[b*N+a]):0)+(S.eggs.has(b*N+a)?1:0),1)+(S.eggs.has(y*N+x)?2:0);
const can=(S,x,y)=>x>=0&&y>=0&&x<N&&y<N&&!S.map[y*N+x]&&!(S.hen[0]===x&&S.hen[1]===y),pick=S=>{let k;do k=DECK[Math.floor(S.r()*DECK.length)];while(S.hand.includes(k));return k};
const cell=(x,y)=>{const a=(x-OX)/(44*Z),b=(y-OY)/(22*Z);return[Math.round((a+b)/2),Math.round((b-a)/2)]};
MOCK.neighbors={n:'Good Neighbors',like:'A cozy puzzle with no clock',verb:'Place',asks:'Should the city be calm, with no hurry at all, between the noisy fights?',
how:['Choose one of three buildings, then tap a square. The numbers show the points.','Schools love burrows. Farms love ponds. Nobody can sleep beside a sawmill.','Bessie hops to a new square every third turn, and leaves an egg. Build on it or beside it for more points.','You have 18 buildings. There is no clock.'],
make:r=>{const S={r,t:0,map:Array(N*N).fill(''),eggs:new Set,hen:[3,2],score:0,turn:0,sel:0,pops:[]};S.map[1*N+1]='burrow';S.hand=[];for(let i=0;i<3;i++)S.hand.push(pick(S));return S},
status:S=>`${TURNS-S.turn} left to build`,
buttons:S=>S.hand.map((k,i)=>[String(i),KIND[k],S.sel===i]),
press(S,i){S.sel=+i;ping(S,'tap')},move(S,x,y){S.over0=cell(x,y)},up(){},
down(S,x,y){const[a,b]=cell(x,y);if(!can(S,a,b)){if(S.hen[0]===a&&S.hen[1]===b)tellS(S,'Bessie is sitting there. You can’t argue with Bessie.');return}const k=S.hand[S.sel],p=worth(S,k,a,b);S.map[b*N+a]=k;S.eggs.delete(b*N+a);S.score+=p;S.turn++;S.pops.push([...xy(a,b),p,0]);ping(S,p>3?'good':p<0?'bad':'pop');S.hand[S.sel]=pick(S);
  if(S.turn%3===0){const e=[];for(let i=0;i<N*N;i++)if(!S.map[i]&&!S.eggs.has(i)&&i!==S.hen[1]*N+S.hen[0])e.push(i);S.eggs.add(S.hen[1]*N+S.hen[0]);if(e.length){const i=e[Math.floor(S.r()*e.length)];S.from=S.hen;S.hen=[i%N,i/N|0];S.hop=0}}
  if(S.turn>=TURNS){const s=S.score,n=s>=92?3:s>=72?2:s>=48?1:0;S.over={won:n>0,text:`${s} points: ${['the neighbors are grumpy','one star','two stars','three stars! Everybody loves it here'][n]}.${n<3?` The next star is at ${[48,72,92][n]}.`:''}`}}},
step(S,dt){S.t+=dt;if(S.hop!==undefined&&(S.hop+=dt*1.6)>=1)S.hop=undefined;S.pops=S.pops.filter(p=>(p[3]+=dt)<1.3)},
draw(c,S,t){c.fillStyle='#dcab62';c.fillRect(0,0,960,540);curve(c,'M0 0H960V96Q480 60 0 96Z','#a5653f');const k=S.hand[S.sel];
  const all=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const[X,Y]=xy(x,y),b=S.map[y*N+x],hov=S.over0&&S.over0[0]===x&&S.over0[1]===y&&can(S,x,y);put(c,X,Y,Z,c=>poly(c,[[0,-22],[44,0],[0,22],[-44,0]],hov?'#ffe07a':(x+y)%2?'#a3cf5f':'#95c353','#6f9e3c',2));
    all.push([x+y,()=>{if(S.eggs.has(y*N+x))thing(c,'egg',X-22,Y+8,.6);if(b)bld(c,b,X,Y,.86*Z*.72,t,1);else if(can(S,x,y)){const p=worth(S,k,x,y);txt(c,p>0?'+'+p:String(p),X,Y,p>3?21:16,p<0?'#a4283f':p>3?'#1f5b2a':'#3d5a22','center',p>3?'#fff8ea':'')}}])}
  {let[X,Y]=xy(...S.hen),u=0;if(S.hop!==undefined){const[A,B]=xy(...S.from);X=A+(X-A)*S.hop;Y=B+(Y-B)*S.hop;u=Math.sin(S.hop*Math.PI)*60}all.push([S.hop!==undefined?99:S.hen[0]+S.hen[1]+.1,()=>henAt(c,X,Y+10-u,.62,t)])}
  all.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]());for(const p of S.pops)txt(c,p[2]>0?'+'+p[2]:String(p[2]),p[0],p[1]-50-p[3]*30,30,p[2]<0?'#a4283f':INK,'center','#fff8ea');
  card(c,18,112,180,66);txt(c,'Points',62,146,17);txt(c,String(S.score),146,146,34);
  const L=Object.keys(KIND).map(o=>[o,pair(k,o)]).filter(o=>o[1]).sort((a,b)=>b[1]-a[1]);card(c,18,190,180,46+L.length*27);txt(c,KIND[k]+' next to',108,212,16);L.forEach(([o,p],i)=>{txt(c,KIND[o],32,242+i*27,15,INK,'left');txt(c,p>0?'+'+p:String(p),182,242+i*27,17,p<0?'#a4283f':'#1f5b2a','right')})}};
MOCK.neighbors.helpers={worth,can,N,xy};
}
