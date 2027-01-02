// The credits: the rodents carry everybody's name past the coop, while Dot naps through most of it. After the last scene, and on the Dev page
// card = the words are on the signs, so the box below stays away (a screen reader still gets them). top = the big words, signs = who carries what
"use strict";
(()=>{
// ---------- The march. One note is an eighth, a phrase is 16 of them ----------
const E8=.22,BAR=16*E8,TUNE={
a:[[[0,67],[1,64],[2,60],[3,64],[4,67],[6,72],[8,71],[9,69],[10,67],[11,65],[12,64],[14,67]],[48,55,48,55,53,57,48,55]],
b:[[[0,69],[1,69],[2,72],[3,69],[4,67],[6,64],[8,65],[9,64],[10,62],[11,64],[12,67],[14,71]],[53,57,48,55,50,53,55,43]],
z:[[[0,67],[1,69],[2,71],[3,72],[4,74],[6,71],[8,72],[10,67],[12,72],[12,76],[12,79]],[48,55,43,50,48,55,48,48]]};
const march=s=>(g,t)=>[...s].forEach((k,p)=>{const[high,low]=TUNE[k],at=t+p*BAR;for(const[w,n]of high)pluck(ac,g,at+w*E8,n,.075);low.forEach((n,i)=>{bass(ac,g,at+i*2*E8,n,.11,.3);shaker(ac,g,at+(i*2+1)*E8,.03)})});
// Two voices from the kitchen drawer
const noises={a:march('a'),b:march('b'),ab:march('ab'),za:march('za'),robots:(g,t)=>{march('b')(g,t);[0,.14,.28,1.9,2.04].forEach((w,i)=>tone(ac,g,t+.9+w,[880,1175,990,740,1320][i],.1,{type:'square',v:.018}))}};

// ---------- The parade ----------
const text=(c,s,x,y,z,col,line=z*.24)=>{c.font=`800 ${z}px Grandstander,sans-serif`;c.textAlign='center';c.lineJoin='round';if(line){c.strokeStyle=INK;c.lineWidth=line;c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)};
function robot(c,t,col){const b=Math.abs(wave(t,6,3));for(const x of[-15,15])el(c,x,-7,9,8,'#4b4460',INK,4);c.save();c.translate(0,-b);rr(c,-27,-52,54,42,8,col,INK,4.5);curve(c,'M0-90V-104',null,INK,5);el(c,0,-107,6,6,t%1<.5?'#ffc933':'#ff7f6a',INK,3.5);rr(c,-24,-90,48,37,10,'#e9eef5',INK,4.5);for(const x of[-10,10])el(c,x,-73,4.5,t%3.7<.13?1:6.5,INK,null);curve(c,'M-8-62Q0-56 8-62',null,INK,3);c.restore()}
// [who, hat, words, x, how big the words are, its color]
function carrier(c,[who,hat,s,x,z,col],t,walk,party){const y=party?402:438,hop=party&&!still.matches?Math.abs(wave(t+x,5.2,12)):0;el(c,x,y+2,38,7,'#2b1d3344',null);c.save();c.translate(x,y-hop);
  if(s){c.save();c.rotate(wave(t+x,walk?9:2.2,walk?.05:.025));curve(c,'M0-30V-120',null,INK,12);curve(c,'M0-30V-120',null,'#b9793f',5);c.font=`800 ${z}px Grandstander,sans-serif`;const w=Math.max(84,c.measureText(s).width+34),h=z*1.55;rr(c,-w/2,-118-h,w,h,8,col,INK,5);text(c,s,0,-118-h/2+z*.33,z,'#3a2440',0);c.restore()}
  if(who==='robot'||who==='robot2')robot(c,t,who==='robot'?'#e08a5f':'#7fb2e5');else{c.scale(1.25,1.25);drawRodent(c,who,{t:t+x,walk,hat})}c.restore()}
const A='#ffd98a',B='#a9dcb0',C='#a9d6ea',P='#ffb9c9',V='#d9c2f2',row=(names,who)=>names.map((n,i)=>[who[i][0],who[i][1],n,88+i*146,32,[A,B,C,P,V][i]]);
const LINES=[
{k:'cr0',s:'Polkadot’s Rodent Utopia. The credits.',sound:'a',d:BAR,hold:.001,title:1,signs:[['mouse','cap','Credits',480,40,A]]},
{k:'cr1',s:'Executive producer: Ada.',sound:'b',d:BAR,hold:.001,top:'Executive producer',signs:[['hamster','crown','Ada',480,72,P]]},
{k:'cr2',s:'Creative consultant: Ellie.',sound:'a',d:BAR,hold:.001,top:'Creative consultant',signs:[['mouse','grad','Ellie',480,72,B]]},
{k:'cr3',s:'AI whisperer: Derrick.',sound:'robots',d:BAR,hold:.001,top:'AI whisperer',signs:[['gerbil','lamp','Derrick',480,66,C],['robot','','',326,0,'']],hush:1},
{k:'cr3b',s:'Patient patron: Amy.',sound:'a',d:BAR,hold:.001,top:'Patient patron',signs:[['hamster','chef','Amy',480,72,V]]},
{k:'cr4',s:'Voice actors: Derrick, Ellie, Amy, Cindy, Allen.',sound:'ab',d:BAR*2,hold:.001,top:'Voice actors',signs:row(['Derrick','Ellie','Amy','Cindy','Allen'],[['rat','cap'],['mouse','bow'],['hamster','straw'],['gerbil','bow'],['chipmunk','lamp']])},
{k:'cr5',s:'Voice actors: Millie, Erin, Macey, Eleanor, Evan.',sound:'ab',d:BAR*2,hold:.001,top:'Voice actors',signs:row(['Millie','Erin','Macey','Eleanor','Evan'],[['hamster','bow'],['rat','straw'],['mouse','chef'],['chipmunk','bow'],['gerbil','cap']])},
{k:'cr6',who:'Polkadot',s:'I did all my own naps.',under:'a',hold:3.59,top:'Starring Polkadot, as himself',signs:[],star:1},
{k:'cr7',s:'Made with the help of Claude Code and Codex.',sound:'robots',d:BAR,hold:.001,top:'Made with the help of',signs:[['robot','','Claude Code',300,46,A],['robot2','','Codex',640,46,C]]},
{k:'cr8',who:'Polkadot',s:'No rodents were harmed in the making of this game. They all got jobs.',under:'za',hold:2.62,top:'Thank you for playing!',signs:[['hamster','chef','',150,0,''],['mouse','cap','',270,0,''],['robot','','',380,0,''],['rat','straw','',490,0,''],['gerbil','lamp','',600,0,''],['chipmunk','crown','',700,0,'']],party:1,star:1}
].map(l=>({who:'Credits',cam:[480,270,1],card:!!l.sound,...l}));
// Dot asleep: curled up on his side, chin on his paws and his tail around everything
function curled(c,t){const up=1+wave(t,1.5,.022);c.save();c.scale(1,up);
  curve(c,'M-84-16C-104-66-52-104 8-102C76-100 112-58 98-20C90 2 44 4 0 4C-44 4-76 6-84-16Z',COAT,INK,5);
  // His hip, and the fur along his back
  curve(c,'M28-14C18-58 56-76 82-56',null,'#57496a',4);for(const[x,y]of[[-8,-90],[14,-91],[36,-87]])curve(c,`M${x} ${y}q7 4 5 11`,null,'#57496a',3);c.restore();
  // The tail comes around the front, and its tip lies next to his nose
  curve(c,'M90-22C86 4 34 4-10-3',null,INK,30);curve(c,'M90-22C86 4 34 4-10-3',null,COAT,21);curve(c,'M84-10C66 2 32 1 2-4',null,'#57496a',3);
  for(const[x,y]of[[-88,-5],[-62,-2]])el(c,x,y,18,10,DOT,INK,4.5);
  at0(c,-56,-36+wave(t,1.5,1.2),-.16,1,c=>{for(const k of[-1,1]){poly(c,[[k*39,-12],[k*34,-53],[k*8,-31]],COAT,INK,4.5);poly(c,[[k*31,-22],[k*30,-41],[k*17,-29]],'#6d5a70',null)}
    el(c,0,0,45,34,COAT,INK,4.5);curve(c,'M-15 21Q-16 7 0 7Q16 7 15 21Q0 31-15 21Z',DOT,null);
    for(const k of[-1,1]){curve(c,`M${k*11}-3Q${k*20} 7 ${k*30}-3`,null,DOT,3.6);for(const y of[0,7])curve(c,`M${k*22} ${12+y*.5}L${k*58} ${8+y*1.6}`,null,'#ffffff',2)}
    poly(c,[[-5,8],[5,8],[0,13]],'#75647f',INK,2);curve(c,'M-8 17Q-4 21 0 16Q4 21 8 17',null,INK,2.6)})}
const PAST=1500,WALK=1.5;
function day(c,t){const g=c.createLinearGradient(0,0,0,400);g.addColorStop(0,'#8fd0ec');g.addColorStop(1,'#e6f6ee');c.fillStyle=g;flood(c);el(c,76,84,42,42,'#fff0a8',null);
  for(const[x,y,z]of[[250,52,.7],[800,196,.9],[-130,150,1],[1100,110,.9]])for(const[a,b,r]of[[-34,6,20],[0,-6,28],[32,5,21]])el(c,x+wave(t,.12,14)+a*z,y+b*z,r*z,r*.75*z,'#fff',null);
  drawYard(c);drawCoop(c,150,400,{t,lit:1});
  // Butterflies
  for(let i=0;i<5;i++){const flap=still.matches?1:.35+.65*Math.abs(Math.sin(t*9+i));at0(c,[330,620,930,-90,1090][i]+wave(t+i*3,.5,40),[250,330,290,300,330][i]+wave(t+i,1.3,16),.2,1,c=>{for(const k of[-1,1]){el(c,k*6*flap,-3,6.5*flap,7,['#ffb9c9','#ffc933','#d9c2f2'][i%3],INK,2);el(c,k*5*flap,5,4.5*flap,5,['#ffb9c9','#ffc933','#d9c2f2'][i%3],INK,2)}curve(c,'M0-7V8',null,INK,3)})}}
function draw(c,b,i,k,t,talk){const was=LINES[i-1],go=still.matches?1:smooth(part(k,0,WALK)),walking=go<1;day(c,t);
  if(walking&&was)for(const s of was.signs){c.save();c.translate(PAST*go,0);carrier(c,s,t,true);c.restore()}
  c.save();c.translate(-PAST*(1-go),0);for(const s of b.signs)carrier(c,s,t,walking,b.party);c.restore();
  // Dot only wakes up for his own part
  const solo=b.star&&!b.party,X=solo?500:b.party?850:862,Y=solo?446:b.party?424:510,z=solo?1.5:b.party?.95:1,up=b.star;el(c,X,Y+4,(up?88:108)*z,12,'#2b1d3344',null);if(solo){c.fillStyle='#fff8d066';c.beginPath();c.moveTo(X-50,-40);c.lineTo(X+50,-40);c.lineTo(X+190,520);c.lineTo(X-190,520);c.fill()}
  c.save();c.translate(X,Y-talk*3);c.scale(z,z);if(up)sitCat(c,polkadot({happy:1}),t);else curled(c,t);c.restore();
  if(!up)for(let n=0;n<3;n++){const q=still.matches?(n+1)/4:(t*.22+n/3)%1;c.globalAlpha=Math.sin(q*Math.PI);text(c,'z',X-26+q*34,412-q*84,18+q*20,'#fff8ea')}c.globalAlpha=1;
  if(b.hush&&go===1)heart(c,326,292+wave(t,2.4,5),1);
  if(b.party&&!still.matches)for(let n=0;n<34;n++){const q=(t*.16+n*.137)%1;at0(c,(n*173)%1400-220+wave(t+n,1.3,16),q*560-10,t*2+n,1,c=>rr(c,-5,-3,10,6,1,[A,B,C,P,V][n%5],null))}
  const show=b.title?1:still.matches?1:part(k,.35,.8);c.globalAlpha=show;if(b.title){text(c,'Polkadot’s',480,92,66,'#fff8ea');text(c,'Rodent Utopia',480,160,66,'#ffc933')}else text(c,b.top,480,104,b.top.length>24?44:56,b.party?'#ffc933':'#fff8ea');c.globalAlpha=1}
STORY.credits={n:'Credits',next:'index.html?home',pic:'polkadot',noises,lines:LINES,draw};
})();
