// After the duck pond. Livy, book 5, chapter 47: one night the Gauls climbed the Capitol so quietly that not even the dogs woke up. The geese, which were sacred to Juno, did, and their noise saved the city.
// story.js says what every part of a line is for. goose: st = how it stands, loud = it honks with all it has, tilt = its head to one side. mail = the letter: comes, is held, or is read
"use strict";
(()=>{
const A=SCENES.pond.art,GOOSE=[668,446],POOL=[484,70,92,30],DUCKLING=[392,450];
const honk=(g,t,{f=330,d=.2,v=.17,up=1.35}={})=>{tone(ac,g,t,f,.07,{type:'sawtooth',v:v*.8,to:f*up,cut:1900});tone(ac,g,t+.05,f*up,d,{type:'sawtooth',v,to:f*.92,attack:.012,cut:1700});tone(ac,g,t+.05,f*up*2.02,d*.8,{type:'square',v:v*.22,to:f*1.8,attack:.012,cut:2600});noise(ac,g,t+.05,d*.7,{v:v*.35,f:1150,q:2.5})},
peep=(g,t)=>[0,.14].forEach(w=>tone(ac,g,t+w,2200,.07,{type:'sine',v:.05,to:3000})),flap=(g,t)=>{for(let i=0;i<5;i++)noise(ac,g,t+i*.13,.1,{v:.09,f:420,q:.8})};
const paw=(c,s=1)=>pageAt(c,0,0,s,c=>{el(c,0,5,9,7.5,INK,null);for(const[x,y]of[[-10,-4],[-4,-10],[4,-10],[10,-4]])el(c,x,y,3.6,4.6,INK,null)});
const letter=(c,x,y,r,s=1)=>at0(c,x,y,r,s,c=>{rr(c,-40,-28,80,56,3,'#fff4d8',INK,4);rr(c,-34,-22,68,44,2,null,'#c9a54a',2);curve(c,'M-38-26L0 4L38-26',null,INK,3);el(c,0,4,19,18,'#8a5cc2',INK,3.4);paw(c,.95)});
function pondScene(c,b,i,k,t,talk){const cam=4680,was=TALE.lines[Math.max(0,i-1)];c.save();c.translate(-SIDE,0);A.pondWall(c,cam-SIDE/.92);A.pondMoves(c,cam-SIDE/.92,t);c.restore();c.save();c.translate(0,-UP);A.pool(c,POOL,0,t);A.lily(c,452,430,30,11,t);
  const g=b.goose||{},q=was.goose||{},noisy=b.who==='The goose'&&k<b.d*.8,loud=g.loud&&noisy,shaken=loud&&!still.matches?wave(t,45,2.4):0;
  // The duckling thinks this is all about it
  const jump=loud?Math.abs(Math.sin(Math.min(k,.9)/.9*Math.PI*2))*16*(1-Math.min(1,k/.9)):0,follow=b.duckling==='flap',[dx,dy]=DUCKLING;el(c,dx,dy+2,17,5,'#2b1d3333',null);pageAt(c,dx,dy-jump-(follow?Math.abs(wave(t,9,9)):0),1.35,c=>{c.scale(b.duckling==='dot'?-1:1,1);A.duckling(c,t,{peep:follow||g.loud&&k>.2&&k<.9})});
  const hand=standing(c,b,t,talk,[300,440]);
  const[x,y]=GOOSE,step=smooth(part(k,0,.6)),X=x+blend(q.x||0,g.x||0,step),moving=(q.x||0)!==(g.x||0)&&k<.6,tilt=blend(q.tilt||0,g.tilt||0,step);el(c,X,y+3,84,13,'#2b1d3344',null);
  pageAt(c,X+shaken,y,1.2,c=>{c.scale(-1,1);c.rotate(-tilt+(noisy&&!loud?-Math.abs(wave(t,9,.035)):0));goose(c,moving?'walk':loud?'wind':g.st||'idle',t)});
  // What a honk looks like
  if(noisy)for(let n=0;n<3;n++){const a=still.matches?(n+1)/3:(t*(loud?2.6:1.6)+n/3)%1,s=loud?1:.5,bx=X-(loud?92:132),by=y-196;c.globalAlpha=(1-a)*(loud?1:.7);at0(c,bx-a*96*s,by+a*8,Math.PI,s,c=>{for(const[w,col]of[[15,INK],[8,'#ffe07a']])curve(c,`M0 ${-20-a*44}Q${16+a*20} 0 0 ${20+a*44}`,null,col,w)});c.globalAlpha=1}
  // The letter sails in on the wind, and he catches it
  if(b.mail){const HAND=[hand[0]+34,hand[1]-26];if(b.mail==='comes'){const u=smooth(part(k,.25,b.d));letter(c,blend(-60-SIDE,486,u),blend(120,262,u)+Math.sin(u*9)*34,Math.sin(u*8)*.6,1)}else if(b.mail==='held'){const u=smooth(part(k,0,.55));letter(c,blend(486,HAND[0],u),blend(262,HAND[1],u),(1-u)*.5+wave(t,2,.04),1);if(u>.8)pawOver(c,hand)}}
  c.restore();const v=c.createRadialGradient(500,290,280,500,290,820);v.addColorStop(0,'#3a2a4400');v.addColorStop(1,'#3a2a4466');c.fillStyle=v;flood(c)}
STORY.goose={n:'The alarm',next:'index.html?home',pic:'the-goose',draw:pondScene,
noises:{pondbrag:(g,t)=>{honk(g,t+.1);honk(g,t+.55,{f:300,d:.14});honk(g,t+.8,{f:300,d:.14});honk(g,t+1.25,{f:360,d:.42,v:.2})},pondask:(g,t)=>honk(g,t+.45,{f:250,d:.32,v:.1,up:1.7}),pondglad:(g,t)=>{flap(g,t+.1);honk(g,t+.1,{f:350,d:.5,v:.22});honk(g,t+.75,{f:380,d:.6,v:.22});peep(g,t+1.3)},pondalarm:(g,t)=>{flap(g,t);for(let i=0;i<4;i++)honk(g,t+.1+i*.42,{f:i%2?330:390,d:.26,v:.22})},pondgrim:(g,t)=>honk(g,t+.5,{f:215,d:.4,v:.12,up:1.15})},
lines:[
{k:'pondd1',who:'Polkadot',s:'The letter said you were a darling.',cam:[400,320,1.35],goose:{},dot:{aF:[-.4,34]}},
{k:'pondg1',who:'The goose',s:'Honk. Honk honk. HONK!',sound:'pondbrag',d:2.1,cam:[620,300,1.35],goose:{loud:1}},
{k:'pondd2',who:'Polkadot',s:'Fourteen joggers? And a horse? You’re wasted on them.',cam:[390,320,1.45],goose:{},dot:{head:-.08,aF:[-.5,40]}},
{k:'pondd3',who:'Polkadot',s:'You know, geese once saved Rome.',cam:[470,300,1.12],goose:{},dot:{aF:[-.55,44]}},
{k:'pondg2',who:'The goose',s:'...Honk?',sound:'pondask',d:1.5,cam:[600,290,1.7],goose:{tilt:.13,x:-26}},
{k:'pondd4',who:'Polkadot',s:'Livy wrote it down. One night, the Gauls climbed up without a sound.',cam:[430,310,1.3],goose:{tilt:.05,x:-26},dot:{lean:.18,aF:[-.2,42],aB:[.2,34]}},
{k:'pondd5',who:'Polkadot',s:'The dogs slept through it. The geese did not.',cam:[360,325,1.65],goose:{x:-26},dot:{aF:[-.6,44]}},
{k:'pondg3',who:'The goose',s:'HONK! HONK!',sound:'pondglad',d:1.9,cam:[560,290,1.2],goose:{loud:1,x:-26},duckling:'flap'},
{k:'pondd6',who:'Polkadot',s:'Just like that! And everybody woke up.',cam:[390,320,1.45],goose:{x:-26},dot:{happy:1,aF:[-.5,42],aB:[-2.2,34]}},
{k:'pondd7',who:'Polkadot',s:'My city needs an alarm. But please, only honk if there is danger.',cam:[480,300,1.12],goose:{},dot:{aF:[-.5,38]}},
{k:'pondg4',who:'The goose',s:'HONK! HONK! HONK! HONK!',sound:'pondalarm',d:2.3,cam:[480,290,1.05],goose:{loud:1},mail:'comes',dot:{hurt:1,lean:-.12,aF:[-.3,38],aB:[-2.3,38]}},
{k:'pondd8',who:'Polkadot',s:'That isn’t danger. That’s the mail.',cam:[380,320,1.7],goose:{},mail:'held',duckling:'dot',dot:{aF:[-.25,46]}},
{k:'pondg5',who:'The goose',s:'...Honk.',sound:'pondgrim',d:1.7,cam:[500,300,1.3],goose:{x:-60,tilt:.07},mail:'held',dot:{aF:[-.25,46]},hold:2.2}]};
})();
