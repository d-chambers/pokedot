// The scene after the park. story.js says what every part of a line is for.
// Epicurus really asked a friend for a little pot of cheese, "so that I can have a feast whenever I like" (Diogenes Laertius, book 10, 11).
// He also wrote that good things are easy to get (his letter to Menoeceus, in the same book, 133)
"use strict";
(()=>{
const{parkWall,garden,tv,pixels,sprite,SNACKS,glowAt,epi,cable,CATCH}=SCENES.park.kit;
// The second controller, still as good as new. The letters have the same purple paw print
const pad2=(c,sticker=1)=>{c.save();c.scale(1.05,1.05);curve(c,'M2-9C10-15 34-15 42-9C52-6 54 14 45 15C38 15 36 7 30 7H14C8 7 6 15-1 15C-10 14-8-6 2-9Z','#ff8a3d');curve(c,'M8-6v10M3-1h10',null,'#fff8ea',3.4);el(c,33,-4,3,3,'#6f5bd0',null);el(c,40,1,3,3,'#ffd83d',null);if(sticker)at0(c,22,-1,-.16,1,c=>{rr(c,-13,-8,26,15,3,'#fffaf0',INK,2);c.fillStyle='#e0435e';c.font='800 10px Grandstander,sans-serif';c.textAlign='center';c.fillText('NEW',0,3.4)});c.restore()};
const letter=c=>{rr(c,-17,-23,34,46,2,'#fff4dc',INK,2.8);for(let i=0;i<4;i++)curve(c,`M-10 ${-15+i*6}q5-3 10 0t${i===3?2:10} 0`,null,'#6a5a86',1.7);el(c,5,14,4.6,3.8,'#5d3a8c',null);for(const[x,y]of[[-.8,8.6],[3,6.4],[7.4,6.4],[11,8.8]])el(c,x,y,1.8,2.1,'#5d3a8c',null)};
const SPOT={dot:[300,440],epi:[590,440]};
const paw=(c,D,y0,s,f)=>{const a=D.aF?.[0]??.9,l=D.aF?.[1]??24,q=D.lean??.06,x=8+Math.cos(a)*l,y=-70+Math.sin(a)*l+36;c.save();c.scale(s,s);c.translate(x*Math.cos(q)-y*Math.sin(q),-36+x*Math.sin(q)+y*Math.cos(q)+y0);f(c);c.restore()};
const at2=(c,x,y,f)=>{c.save();c.translate(x,y);f(c);c.restore()};
function backdrop(c,t,x){c.save();c.translate(-SIDE,0);parkWall(c,5000,t,{far:1});c.restore();curve(c,'M-330 40Q-110 120 110 52Q330 124 550 50Q770 122 990 50Q1150 110 1290 44',null,INK,3.5);for(let i=0;i<24;i++){const X=-300+i*68,u=((X+330)%220)/220;el(c,X,54+Math.sin(u*Math.PI)*30,7,9,['#ffc933','#ff9fb8','#7fe0e8'][(i+Math.floor(t*1.6))%3],INK,2.6)}
  glowAt(c,x,300,300,'#7fe0e844');at2(c,x,352,c=>{c.scale(1.45,1.45);garden(c,{lift:1,t})})}
// ---------- Talking ----------
function meet(c,b,was,k,t,talk){backdrop(c,t,850);c.save();c.translate(0,-UP);
  cable(c,'M-330 420Q-60 400 120 418T420 410T760 424');at2(c,86,424,c=>{c.scale(1.25,1.25);tv(c,0,0,110,82,'heart',t);tv(c,-6,-82,84,62,'hiss',t,'#8a5f7a')});
  const D=b.dot||{},E=b.epi||{},W=was.epi||{},[x,y]=SPOT.epi,up=E.st==='end'?0:W.st==='end'?smooth(part(k,.05,.5)):1,st=up<.5?'end':E.st||'idle';
  standing(c,b,t,talk,SPOT.dot);if(D.letter)at2(c,...SPOT.dot,c=>paw(c,D,-wave(t,2.4,1.2),1.75,c=>{c.scale(1.05,1.05);c.rotate(.1);letter(c)}));
  el(c,x,y+4,76,12,'#2b1d3344',null);at2(c,x,y-(b.who==='Epicurus'?talk*4:0)+(1-up)*4,c=>{if(E.sad)c.rotate(.05);epi(c,st,t,-1,1.72)});
  // What he holds out to Dot, in his other hand
  if(E.has==='pad'){const o=smooth(part(k,was.epi?.has==='pad'?-1:.15,.7));at2(c,x-150*o-20,y-146+wave(t,3,2),c=>{c.scale(1.8*o,1.8*o);c.rotate(-.1);c.translate(-22,0);curve(c,'M44 6C62 18 84 14 96 34',null,INK,17);curve(c,'M44 6C62 18 84 14 96 34',null,'#6f6b78',11);el(c,44,6,8,8,'#4a4450');pad2(c)})}
  if(E.has==='letter')at2(c,x-112,y-150+wave(t,2.6,2),c=>{c.scale(2,2);c.rotate(-.08);curve(c,'M12 14Q30 30 42 24',null,INK,15);curve(c,'M12 14Q30 30 42 24',null,'#6f6b78',9);el(c,12,14,7,7,'#4a4450');letter(c)});
  // Snacks, on an upside down crate
  el(c,742,472,70,10,'#2b1d3344',null);rr(c,690,424,104,46,5,'#d9a563',INK,4.5);curve(c,'M692 440H792M726 426V468M760 426V468',null,'#8a6238',3.5);sprite(c,SNACKS[1],718,386,5.4);drawIcon(c,'cheese',762,406,1.15);c.restore()}
// ---------- Playing ----------
function duo(o){return(c,w,h,t)=>{const u=h/20;c.fillStyle='#7ed8a3';c.fillRect(-w/2,h/2-u*3.4,w,u*4);for(let i=0;i<5;i++){c.fillStyle='#4d6fae';c.fillRect(((i*.31-t*.12)%1+1)%1*w*1.3-w*.65,-h*.12+i%3*u*1.6,u*4,u)}
  // Two blocks come along, and whoever does not hop gets bumped
  const run=still.matches?.3:t*.62%1,X=w*(.62-run*1.24),jump=(x,on)=>{const d=(X-x)/u;return on&&Math.abs(d)<5?Math.cos(d/5*1.57)*u*5.4:0};c.fillStyle='#e0435e';c.fillRect(X-u,h/2-u*5.4,u*2,u*2);
  const a=-w*.26,b=w*.02,hit=Math.abs(X-a)<u*2.6;sprite(c,CATCH,b,h/2-u*9.4-jump(b,1),u);sprite(c,['d   d','ddddd','kwkwk','ddddd',' ddd ',' d d '],a,h/2-u*9.4-jump(a,!o.fall)+(hit&&o.fall?u*1.6:0),u);
  const n=o.best?99999:Math.min(99999,o.score);const s=w/62;pixels(c,'EPI 00420',-w*.2,-h*.45,s,'#c7b8ff',null);pixels(c,'DOT '+String(Math.floor(n)).padStart(5,'0'),-w*.2,-h*.45+s*7,s,'#7fe0e8',null);
  if(o.best){pixels(c,'NEW BEST!',0,-h*.08,w/43*(1+wave(t,7,.05)),t%.8<.6?'#ffc933':'#ff9fb8',INK)}}}
function sofa(c,front){if(!front){rr(c,-190,-196,380,170,34,'#d9785a',INK,6);curve(c,'M0-186V-60',null,'#b85f45',5);for(const x of[-96,96])el(c,x,-130,5,5,'#b85f45',null);return}
  rr(c,-176,-66,352,54,16,'#e89a78',INK,6);curve(c,'M0-64V-14',null,'#b85f45',5);for(const s of[-1,1]){rr(c,s*192-27,-112,54,108,20,'#d9785a',INK,6);rr(c,s*150-9,-14,18,16,3,'#5a4038',INK,4)}}
function play(c,b,was,k,t,talk){backdrop(c,t,60);c.save();c.translate(0,-UP);const x=430,y=462,E=b.epi||{},D=b.dot||{},light=.5+wave(t,9,.06)+wave(t,23,.04);
  cable(c,'M560 452Q640 480 740 456');cable(c,'M470 462Q600 500 742 462','#a85a3a');el(c,x,y+4,236,18,'#2b1d3355',null);
  at2(c,x,y,c=>{sofa(c);const mine=b.who==='Polkadot'?talk*3:0,his=b.who==='Epicurus'?talk*4:0;
    at2(c,-104,-28-his,c=>{epi(c,E.st||'idle',t,E.dir||1,1.55)});
    at2(c,92,-22-mine,c=>{c.scale(1.72,1.72);drawFighter(c,{lean:0,bob:wave(t,2.4,1),lF:.3,lB:-.3,aF:[.5,26],aB:[.8,24],tail:0,...D})});
    if(D.eats)at2(c,92,-22-mine,c=>paw(c,D,0,1.72,c=>{c.translate(9,-7);drawIcon(c,'cheese',0,0,.62)}));sofa(c,1);
    // Dot's controller, and where it has been all this time
    if(b.found){const q=smooth(part(k,.2,.6));at2(c,66,-60-q*8,c=>{c.scale(1.5,1.5);c.rotate(.12);pad2(c,1)});if(q>0&&k<2.4)for(let i=0;i<5;i++)curve(c,`M${98+Math.cos(-.5-i*.55)*62} ${-60+Math.sin(-.5-i*.55)*44}l${Math.cos(-.5-i*.55)*20*q} ${Math.sin(-.5-i*.55)*20*q}`,null,'#ffe07a',6)}});
  // The snacks have moved closer
  at2(c,232-32,478,c=>{sprite(c,SNACKS[1],0,-40,5.6)});
  at2(c,800,452,c=>{el(c,0,4,150,14,'#2b1d3355',null);rr(c,-104,-40,208,40,6,'#d9a563',INK,5);tv(c,0,-38,264,192,duo({score:b.score?b.score[0]+(b.score[1]-b.score[0])*smooth(part(k,0,b.d)):0,best:b.best,fall:1}),t,'#6f5bd0')});
  // The light of the screen
  const g=c.createRadialGradient(800,330,60,800,330,620);g.addColorStop(0,`rgba(150,236,244,${light*.5})`);g.addColorStop(1,'rgba(150,236,244,0)');c.globalCompositeOperation='soft-light';c.fillStyle=g;c.fillRect(-FAR,0,960+FAR*2,620);c.globalCompositeOperation='source-over';c.restore();
  const n=c.createRadialGradient(620,300,320,620,300,860);n.addColorStop(0,'#1d174000');n.addColorStop(1,'#1d1740aa');c.fillStyle=n;flood(c)}
// Squares close over the picture and open again, like in an old game
function wipe(c,k){if(k<=0)return;c.fillStyle='#1d1740';for(let i=-6;i<24;i++)for(let j=0;j<10;j++){const q=Math.min(1,Math.max(0,k*1.8-hash(i*7+j*3)*.8)),s=57*q;if(q>0)c.fillRect(i*56+28-s/2,j*56+28-s/2,s,s)}}
function gardenScene(c,b,i,k,t,talk){const was=STORY.epicurus.lines[Math.max(0,i-1)],next=STORY.epicurus.lines[i+1];(b.play?play:meet)(c,b,was,k,t,talk);
  if(!b.play&&next?.play)wipe(c,part(k,b.d,b.d+GAP));if(b.play&&!was.play)wipe(c,1-part(k,.05,.55))}
const mono=(...n)=>(g,t)=>n.forEach((q,i)=>tone(ac,g,t+.1+i*.13,NOTE(q),.12,{type:'square',v:.035}));
STORY.epicurus={n:'Player two',next:'index.html?home',pic:'epicurus',draw:gardenScene,noises:{parkplay:(g,t)=>{mono(60,67,72,67,64,71,76,71,60,67,72,79,76,79,84)(g,t)}},lines:[
{k:'parke1',who:'Epicurus',s:'Good game.',cam:[500,320,1.2],epi:{st:'end'}},
{k:'parkd1',who:'Polkadot',s:'That was a fight.',cam:[350,320,1.6],epi:{st:'end'},dot:{aF:[-.3,34]}},
{k:'parke2',who:'Epicurus',s:'Why are we fighting? I have snacks and a second controller.',cam:[560,330,1.3],epi:{has:'pad'}},
{k:'parkd2',who:'Polkadot',s:'It still has the sticker on it.',cam:[420,320,1.7],epi:{has:'pad'},dot:{lean:.16,aF:[.3,34]}},
{k:'parke3',who:'Epicurus',s:'Nobody ever picked it up.',cam:[570,330,1.7],epi:{has:'pad',sad:1}},
{k:'parkd3',who:'Polkadot',s:'I know a whole city that would.',cam:[350,310,1.6],epi:{has:'pad'},dot:{happy:1,aF:[-.8,38]}},
{k:'parke4',who:'Epicurus',s:'Do they have cheese?',cam:[620,330,1.6],epi:{}},
{k:'parkd4',who:'Polkadot',s:'They’re mice.',cam:[340,305,1.8],epi:{},dot:{aF:[.6,26]}},
{k:'parke5',who:'Epicurus',s:'Say no more. A little cheese and good friends. That is a feast.',cam:[620,340,1.4],epi:{}},
{k:'parke6',who:'Epicurus',s:'Funny. My letter said a monster was coming for my snacks.',cam:[560,330,1.45],epi:{has:'letter'}},
{k:'parkd5',who:'Polkadot',s:'Mine said there was a monster in the park.',cam:[370,310,1.55],epi:{has:'letter'},dot:{aF:[-.25,40],letter:1}},
{k:'parke7',who:'Epicurus',s:'The same paw print! Somebody wanted us both busy tonight.',cam:[430,310,2.05],epi:{has:'letter'},dot:{aF:[-.25,40],letter:1}},
{k:'parkd6',who:'Polkadot',s:'Then let’s be busy. Which button is start?',cam:[480,310,1.15],epi:{has:'pad'},dot:{happy:1,aF:[-.1,44]}},
{k:'parkg1',who:'The game',s:'Bleep! Bloop! Bleep!',sound:'parkplay',d:2.3,cam:[600,320,1.1],play:1,score:[0,900]},
{k:'parke8',who:'Epicurus',s:'How are you doing that? You just beat my high score!',cam:[560,340,1.3],play:1,score:[900,99999],epi:{st:'hurt'},dot:{aF:[-.2,30],eats:1}},
{k:'parkd7',who:'Polkadot',s:'Doing what? I can’t find my controller.',cam:[540,320,1.65],play:1,best:1,dot:{aF:[-.75,20],eats:1}},
{k:'parke9',who:'Epicurus',s:'You’re sitting on it!',cam:[490,350,1.6],play:1,best:1,found:1,dot:{aF:[-.2,30],eats:1}},
{k:'parkd8',who:'Polkadot',s:'Epicurus said that good things are easy to get.',cam:[530,330,1.5],play:1,best:1,found:1,dot:{happy:1,aF:[-1,32],eats:1}},
{k:'parke10',who:'Epicurus',s:'I never said that. One more game?',cam:[600,320,1.08],play:1,best:1,found:1,dot:{happy:1,aF:[-.4,28],eats:1},hold:2.8}]};
})();
