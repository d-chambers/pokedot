// The scene after Grandma's Pantry: the chef sits down. story.js says what every part of a line is for.
// Diogenes Laertius, Lives of Eminent Philosophers, book 2, on Socrates: he used to say that other people lived to eat, but he ate to live.
// chef: at = on her feet, or behind the table (sit). st = how she stands, mood = other eyes. pals: who has come to the table. eat = Dot has a bite, late = a slice of the pie is gone. thief = the jar has fallen over, and everybody looks at her
"use strict";
(()=>{
const TABLE=[585,440],SPOT={stand:[760,440],table:[694,398]};
// A round table with a checked cloth, as high as Dot's middle
function table(c,t,b,gone){el(c,0,4,150,15,'#2b1d3344',null);rr(c,-16,-40,32,42,4,'#a8683c',INK,5);const cloth='M-146-66C-140-40-150-30-140-14Q-120-24-104-10Q-84-22-66-8Q-46-20-26-6Q-4-18 16-6Q38-20 58-8Q80-22 98-10Q120-24 140-14C150-30 140-40 146-66Z';curve(c,cloth,'#fff8ea',INK,5);c.save();c.clip(new Path2D(cloth));for(let i=0;i<13;i++)curve(c,`M${-150+i*25}-70L${-156+i*26} 0`,null,'#e0435e55',9);curve(c,'M-150-36H150',null,'#e0435e55',9);c.restore();el(c,0,-66,146,24,'#fff8ea',INK,5);el(c,0,-66,128,18,null,'#e0435e88',4);
  // The pie, less of it every time, and the plates
  pageAt(c,-22,-64,.8,c=>SCENES.pantry.pie(c,t,gone));for(const[x,y]of[[-94,-62],[92,-60]]){el(c,x,y,28,8,'#fff',INK,3);el(c,x,y-1,17,4.5,'#e6eef2',null)}if(b.eat||gone){pageAt(c,-94,-64,.34,c=>curve(c,'M-40 0L34-26L44 0Z','#e6a955',INK,7))}if(b.chef.bite)pageAt(c,92,-62,.34,c=>curve(c,'M-40 0L34-26L44 0Z','#e6a955',INK,7))}
// The rodents come in one after another, with their hats on: [cook, x, y, size, looking left or right]
const GUESTS=[['pin',446,410,.62,1],['roll',498,402,.72,1],['pot',566,398,.78,1],['pin',884,452,.66,-1],['knife',940,440,.84,-1]];
const chefLook={...CHEF,item:null};
function chefScene(c,b,i,k,t,talk){const was=TALE.lines[Math.max(0,i-1)],C=b.chef,W=was.chef,go=C.at===W.at?1:smooth(part(k,.05,.8)),[x0,y0]=SPOT[W.at||'stand'],[x1,y1]=SPOT[C.at||'stand'],moving=(C.at||'')!==(W.at||'')&&k<.8,x=blend(x0,x1,go),y=blend(y0,y1,go),mine=b.who==='The mouse chef'?talk:0;
  c.save();c.translate(-SIDE,0);SCENES.pantry.wall(c,2180-SIDE,t);c.restore();c.save();c.translate(0,-UP);
  // The jar has been put back on its feet, for now
  if(!b.thief&&!was.thief||b.thief==='jar'){el(c,896,414,54,9,'#2b1d3333',null);pageAt(c,896,412,.86,jar)}else pageAt(c,896,414,.86,SCENES.pantry.emptyJar);
  const guests=back=>GUESTS.forEach(([n,X,Y,s,dir],q)=>{if((Y<430)!==back||!b.pals)return;const h=was.pals||i===0?1:smooth(part(k,.2+q*.18,1+q*.18)),from=X<700?200:1120,gx=blend(from,X,h),walk=h>0&&h<1,look=b.thief?Math.sign(x-gx)||1:dir;if(h<=0)return;el(c,gx,Y+2,28*s,6,'#2b1d3333',null);pageAt(c,gx,Y-(b.cheer&&!still.matches?Math.abs(Math.sin(t*6+q))*12:0),s,c=>{c.scale(walk?(X<700?1:-1):look,1);upright(c,COOKS[n],walk?'walk':b.cheer?'cheer':'idle',t+q*.6)})});
  guests(true);
  // Sitting down she is behind the table. Her eyes give her away
  const chef=()=>{el(c,x,y+3,40,8,'#2b1d3344',null);pageAt(c,x,y-mine*3+(C.at==='table'?go*10:0),1.24,c=>{c.scale(C.dir||-1,1);if(C.shy)c.rotate(wave(t,3,.03));upright(c,C.ladle===0?chefLook:CHEF,moving?'walk':C.st||'idle',t)});
    if(C.shy)sweat(c,t,x,y-190);if(C.crumb)pageAt(c,x-38,y-104,.7,c=>SCENES.pantry.crumbs(c,5))};
  const seated=C.at==='table'&&go>.5;if(seated)chef();pageAt(c,...TABLE,1,c=>table(c,t,b,b.late||was.late));if(!seated)chef();
  standing(c,b,t,talk,[340,446]);guests(false);
  if(b.cheer)for(let n=0;n<3;n++){const q=(t*.4+n/3)%1;c.globalAlpha=Math.min(1,(1-q)*2);heart(c,640+n*46+wave(t+n*2,2,7),236-q*70,.9+n*.1);c.globalAlpha=1}
  c.restore();const g=c.createRadialGradient(560,300,280,560,300,820);g.addColorStop(0,'#ffcf7a18');g.addColorStop(1,'#4a241f70');c.fillStyle=g;flood(c)}
STORY.chef={n:'The perfect crust',next:'index.html?home',pic:'the-mouse-chef',draw:chefScene,
noises:{},
lines:[
{k:'pantry1',who:'The mouse chef',s:'Eat! But don’t look at the crust. The crust is not perfect.',cam:[610,320,1.35],chef:{st:'wind'}},
{k:'pantry2',who:'Polkadot',s:'It’s wonderful. Aren’t you having any?',cam:[430,330,1.5],chef:{},eat:1,dot:{happy:1,aF:[-.2,40]}},
{k:'pantry3',who:'The mouse chef',s:'Me? I never sit down. I cook, and other people eat.',cam:[740,320,1.6],chef:{},late:1},
{k:'pantry4',who:'Polkadot',s:'Socrates said that other people lived to eat, but he ate to live.',cam:[450,310,1.3],chef:{},late:1,dot:{aF:[-.3,42]}},
{k:'pantry5',who:'The mouse chef',s:'Hmf! Then nobody ever baked him a pie.',cam:[740,320,1.7],chef:{st:'wind'},late:1},
{k:'pantry6',who:'Polkadot',s:'Did you ever find out who took your cookies?',cam:[560,310,1.15],chef:{},late:1,pals:1,dot:{aF:[-.4,36]}},
{k:'pantry7',who:'The mouse chef',s:'Never! I only eat one from each batch, to check. Twelve batches.',cam:[760,320,1.55],chef:{dir:1},late:1,pals:1},
{k:'pantry8',who:'Polkadot',s:'And how many cookies are missing?',cam:[370,320,1.75],chef:{dir:1},late:1,pals:1,dot:{aF:[-.2,34]}},
{k:'pantry9',who:'The mouse chef',s:'Twelve. ...Oh.',cam:[760,320,1.9],chef:{st:'hurt',shy:1,crumb:1},late:1,pals:1,thief:1,hold:1.2},
{k:'pantrysent',who:'Polkadot',s:'Grandma sent me here to get rid of all the rodents.',cam:[400,320,1.55],chef:{shy:1},late:1,pals:1,thief:1,dot:{aF:[.1,36]}},
{k:'pantryall',who:'The mouse chef',s:'All of us? Even the cook?',cam:[740,320,1.65],chef:{shy:1,st:'hurt'},late:1,pals:1,thief:1},
{k:'pantryupset',who:'Polkadot',s:'If you stay, Grandma will be very upset. But you could come with me, and be my cook.',cam:[480,310,1.25],chef:{shy:1},late:1,pals:1,thief:1,dot:{happy:1,aF:[-.3,42]}},
{k:'pantryown',who:'The mouse chef',s:'Your cook? With my own kitchen?',cam:[740,320,1.6],chef:{},late:1,pals:1,thief:1},
{k:'pantry10',who:'Polkadot',s:'And a whole city to feed. But the cook has to sit down, too.',cam:[540,310,1.12],chef:{},late:1,pals:1,thief:1,dot:{aF:[-.1,44]}},
{k:'pantry11',who:'The mouse chef',s:'Sit? Me? Well... for one minute.',cam:[650,320,1.4],chef:{at:'table'},late:1,pals:1,thief:1},
{k:'pantry12',who:'The mouse chef',s:'Mmm! Who made this pie? The crust is PERFECT!',cam:[640,320,1.6],chef:{at:'table',bite:1,st:'cheer',ladle:0},late:1,pals:1,thief:1,cheer:1},
{k:'pantry13',who:'Polkadot',s:'You did.',cam:[500,310,1.15],chef:{at:'table',bite:1,ladle:0},late:1,pals:1,thief:1,dot:{happy:1,aF:[-.5,34]},hold:2.4}]};
})();
