// 5. One day at a time: hand out the jobs, send Dot on a trip, and see how the day went
"use strict";{
const DAYS=6,RAID=18,JOB={food:['Forage','3 food each','#f7cf6b'],wood:['Chop','2 wood each','#e9b877'],metal:['Scrap','1 metal each','#a9c0d6'],build:['Build','2 rodents needed','#f3b28f'],school:['School','A day here: +1 at every job','#a9dcb0'],gym:['Gym','+1 defense each, for good','#e8a5bd']},KEYS=Object.keys(JOB);
const BEST={food:'mouse',wood:'rat',metal:'rat',gym:'hamster'},PLAN={wall:{n:'Hubcap wall',w:5,m:1,d:'+5 defense'},beds:{n:'Burrow',w:5,m:0,d:'3 more beds'},net:{n:'Bigger net',w:3,m:2,d:'Dot brings 1 more home'},alarm:{n:'Can alarm',w:0,m:3,d:'+4 defense'}};
const TRIP={crawl:['Crawl space','2 rodents'],shop:['Grandpa’s Shop','3 wood, 3 metal'],feeders:['Bird feeders','8 food']},box5=i=>[300+i%3*216,112+(i/3|0)*166,206,156];
const crew=(S,j)=>S.who.filter(w=>w.job===j),seat5=(S,w)=>{if(w.job){const[x,y]=box5(KEYS.indexOf(w.job)),i=crew(S,w.job).indexOf(w);return[x+46+i%4*42,y+100+(i/4|0)*42]}const i=S.who.filter(o=>!o.job).indexOf(w);return[48+i%4*64,292+(i/4|0)*56]};
const mk=(S,k)=>({k,i:S.id++,job:'',smart:0,x:-30,y:300});
MOCK.days={n:'One Day at a Time',like:'Plan the day, then see what happens',verb:'Plan',asks:'Should the city move on only when Dot goes on a trip, so you play it in turns?',
how:['Drag every rodent to a job.','Everybody eats 1 food a day. Hungry rodents don’t work.','Then choose where Dot goes. That ends the day.','Bessie sits on one job each day, so nobody can work there. You can see where she’ll sit.','Bugs attack on the sixth night. Have 18 defense by then.'],
make:r=>{const S={r,t:0,day:1,food:6,wood:4,metal:1,def:0,beds:6,net:0,id:0,plan:'wall',hen:'school',report:null,hold:null};S.who=['mouse','mouse','rat','hamster'].map(k=>mk(S,k));return S},
status:S=>`Day ${Math.min(DAYS,S.day)} of ${DAYS}`,
buttons:S=>S.report?[['ok',S.day>DAYS?'Night falls…':'Next day',true]]:Object.entries(TRIP).map(([k,[n,d]])=>[k,`${n} <small>Brings ${d}</small>`]),
press(S,k){if(k==='ok'){if(S.day>DAYS){S.over=S.def>=RAID?{won:1,text:`${S.def} defense against ${RAID}. The bugs ran for it! ${S.who.length} rodents live here now.`}:{won:0,text:`${S.def} defense against ${RAID}. The bugs got the books. You needed ${RAID-S.def} more.`}}S.report=null;return}if(TRIP[k]&&!S.report)night(S,k)},
down(S,x,y){if(S.report)return;const w=[...S.who].reverse().find(w=>far(x,y,w.x,w.y-14)<30);if(w){S.hold=w;return}const[a,b,W,H]=box5(3);if(x>a&&x<a+W&&y>b&&y<b+74){const P=Object.keys(PLAN);S.plan=P[(P.indexOf(S.plan)+1)%P.length];ping(S,'tap')}},
move(S,x,y){if(S.hold){S.hold.x=x;S.hold.y=y+12}},
up(S,x,y){const w=S.hold;if(!w)return;S.hold=null;const i=KEYS.findIndex((_,i)=>{const[a,b,W,H]=box5(i);return x>a&&x<a+W&&y>b&&y<b+H});w.job='';if(i<0)return;const j=KEYS[i];if(j===S.hen){tellS(S,'Bessie is sitting on that today.','bad');return}if(crew(S,j).length>=4){tellS(S,'Four is enough there.');return}w.job=j;ping(S,'tap')},
step(S,dt){S.t+=dt;for(const w of S.who)if(w!==S.hold){const[x,y]=seat5(S,w);w.x+=(x-w.x)*Math.min(1,dt*10);w.y+=(y-w.y)*Math.min(1,dt*10)}},
draw(c,S,t){coopFloor(c,96);[['food',S.food],['wood',S.wood],['metal',S.metal]].forEach(([k,n],i)=>{card(c,14+i*92,112,86,42);thing(c,k,38+i*92,143,.72);txt(c,String(n),76+i*92,134,20)});
  card(c,14,162,270,62,S.def>=RAID?'#b5e0a4':'#fff8ea');txt(c,`Defense ${S.def} of ${RAID}`,149,182,18);meter(c,149,200,230,S.def/RAID,'#7d9be0');txt(c,`${S.who.length} rodents, ${S.beds} beds`,149,244,16,INK,'center','#dcab62');
  KEYS.forEach((j,i)=>{const[x,y,W,H]=box5(i),J=JOB[j],shut=S.hen===j;card(c,x,y,W,H,J[2],3.4);txt(c,J[0],x+W/2,y+20,20);if(j==='build'){const P=PLAN[S.plan];rr(c,x+8,y+34,W-16,38,8,'#fff8ea',INK,2.4);txt(c,`${P.n}: ${P.d}`,x+W/2,y+45,12.5);txt(c,`${[P.w&&P.w+' wood',P.m&&P.m+' metal'].filter(Boolean).join(', ')} (tap to change)`,x+W/2,y+61,12)}else{txt(c,J[1],x+W/2,y+42,13.5);if(BEST[j])txt(c,`Best: ${BEST[j]}, +1`,x+W/2,y+60,13)}
    if(shut){rr(c,x,y,W,H,12,'#2b1d3366',null);henAt(c,x+W/2,y+H-8,.74,t);txt(c,`${J[0]}: closed`,x+W/2,y+H-18,17,INK,'center','#fff8ea')}});
  for(const w of S.who)rod(c,w.k,w.x,w.y,.52,{t:t+w.i,walk:w===S.hold,hat:w.smart?'grad':''});
  if(S.report){c.fillStyle='#2b1d33aa';c.fillRect(0,0,960,540);card(c,240,96,480,330,'#fff8ea',4);txt(c,`How day ${S.day-1} went`,480,128,26);dotAt(c,192,420,1.1,t,{happy:1,aF:[-1.1,34]});S.report.forEach((s,i)=>txt(c,s,268,170+i*30,16.5,INK,'left'))}}};
function night(S,trip){const R=[];let n=Math.min(S.food,S.who.length);S.food-=n;const fed=new Set([...S.who].sort((a,b)=>(b.job?1:0)-(a.job?1:0)).slice(0,n)),hungry=S.who.length-n;if(hungry)R.push(`${hungry} went hungry and stayed in bed.`);
  const work=j=>crew(S,j).filter(w=>fed.has(w)),sum=(j,b)=>work(j).reduce((a,w)=>a+b+w.smart+(BEST[j]===w.k?1:0),0),f=sum('food',3),w=sum('wood',2),m=sum('metal',1),g=sum('gym',1),P=PLAN[S.plan],B=work('build').length;
  if(f||w||m)R.push(`Found ${[[f,'food'],[w,'wood'],[m,'metal']].filter(a=>a[0]).map(a=>a.join(' ')).join(', ')}.`);
  if(B>=2&&S.wood>=P.w&&S.metal>=P.m){S.wood-=P.w;S.metal-=P.m;if(S.plan==='wall')S.def+=5;if(S.plan==='alarm')S.def+=4;if(S.plan==='beds')S.beds+=3;if(S.plan==='net')S.net++;R.push(`Built: ${P.n}! ${P.d}.`)}else if(crew(S,'build').length)R.push(B<2?'Nothing got built: it takes 2 builders.':`Not enough for the ${P.n}. Nothing got built.`);
  S.food+=f;S.wood+=w;S.metal+=m;if(g){S.def+=g;R.push(`The gym added ${g} defense.`)}for(const p of work('school')){p.smart=1}if(work('school').length)R.push(`${work('school').length} learned to read. “Cheese! It says cheese!”`);
  if(trip==='shop'){S.wood+=3;S.metal+=3;R.push('Dot came home with 3 wood and 3 metal.')}if(trip==='feeders'){S.food+=8;R.push('Dot came home with 8 food.')}
  if(trip==='crawl'){const want=2+S.net,k=Math.min(want,S.beds-S.who.length),NEW=['mouse','rat','hamster'];for(let i=0;i<k;i++)S.who.push(mk(S,NEW[Math.floor(S.r()*3)]));R.push(k?`Dot brought ${k} new rodent${k>1?'s':''} home.`:'No free beds, so Dot let them go.');if(k&&k<want)R.push(`${want-k} had no bed, and left.`)}
  S.day++;const o=KEYS.filter(k=>k!==S.hen);S.hen=o[Math.floor(S.r()*o.length)];for(const w of S.who)if(w.job===S.hen||w.job==='school')w.job='';if(S.day<=DAYS)R.push(`Bessie is on her way to the ${JOB[S.hen][0]} spot.`);S.report=R;ping(S,'good')}
MOCK.days.helpers={box5,KEYS,crew,PLAN,RAID,DAYS};
}
