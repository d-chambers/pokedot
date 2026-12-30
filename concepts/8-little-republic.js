// 8. The little republic: Night Watch, plus a school. Rodents guard, fetch or study, books unlock buildings, and Mayor Playdough asks Dot for advice
"use strict";{
const N7=MOCK.watch,{tonight,place,W,H,px,py,cell,at,LIB,TAKEN,DEF}=N7.helpers,CART=cell(4,0),NEXT=cell(5,0),SIGN=[cell(6,1),cell(7,1),cell(8,1)],SCHOOL=[...LIB,...SIGN],SEATS={school:3,cart:3,gym:1,shop:2,tower:1};
// Buildings on this floor. lv 9 keeps them out of number 7
Object.assign(DEF,{gym:{n:'Gym',cost:5,hp:10,solid:1,lv:9},shop:{n:'Workshop',cost:5,hp:10,solid:1,lv:9},tower:{n:'Watchtower',cost:5,hp:10,solid:1,lv:9},cart:{n:'Cart',cost:0,hp:99,solid:1,lv:9},cart2:{n:'Cart',cost:0,hp:99,solid:1,lv:9}});
const small=(k,s,sign,col)=>(c,t,d)=>{put(c,0,0,s,c=>BART[k](c,{t,lv:1,on:d.who>0}));rr(c,-13,-29,26,18,4,col,INK,2.4);txt(c,sign,0,-19,13,'#fff8ea')};
Object.assign(DEFENSE,{gym:small('school',.72,'G','#e0435e'),shop:small('workshop',.74,'W','#7d55c7'),
tower:(c,t,d)=>{for(const x of[-18,18])curve(c,`M${x} 0L${x*.7} -52`,null,INK,8);for(const x of[-18,18])curve(c,`M${x} 0L${x*.7} -52`,null,'#c98d4c',4);curve(c,'M-15-14L13-40M15-14L-13-40',null,INK,3);if(d.who)put(c,0,-52,.5,c=>drawRodent(c,'mouse',{t}));rr(c,-24,-60,48,15,4,'#e9b877',INK,3);poly(c,[[-28,-82],[0,-102],[28,-82]],'#4f7f9f',INK,3)},
cart2:()=>{},cart:(c,t,d)=>{c.translate(36,0);if(d.away){txt(c,'Fetching',0,-16,17,'#fff8ea','center',INK);return}rr(c,-40,-40,80,26,5,'#c98d4c',INK,3.4);for(const x of[-24,24]){el(c,x,-9,11,11,'#7a4a2a',INK,3);el(c,x,-9,3,3,'#ffe07a',null)}thing(c,'metal',-14,-38,.9);thing(c,'wood',14,-36,.7)}});
// what each book gives the city, and what Dot says about it
const BOOK={
aristotle:{n:'Aristotle',b:'Ethics',pages:2,k:'gym',gives:'the Gym. Guards who train there hit harder.',says:'We are what we do every day. So a good guard is one who keeps practicing.'},
smith:{n:'Adam Smith',b:'The Wealth of Nations',pages:2,k:'shop',gives:'the Workshop. One rodent makes 2 scrap every night, but two who share the work make 6.',says:'Two mice who share the work make more than two mice who don’t. And neither of them has to be a cat.'},
plato:{n:'Plato',b:'The Republic',pages:3,k:'tower',gives:'the Watchtower. It shows what is really coming, and throws acorns.',says:'Most of us only ever see the shadows. Somebody has to climb up and look.'}};
const DAYS=5,row=(t,k,h,n,gap=1.2)=>Array.from({length:n},(_,i)=>[t+i*gap,k,h]);
const WAVES=[[...row(0,'ant',0,4)],[...row(0,'ant',2,5),...row(5,'spider',0,2,3)],[...row(0,'ant',1,5),...row(3,'centi',3,2,5),...row(9,'spider',1,2,2)],[...row(0,'spider',2,4,2),...row(4,'big',0,1),...row(8,'ant',2,6)],[...row(0,'ant',0,6),...row(3,'centi',3,3,4),...row(8,'big',2,2,5),...row(12,'spider',1,4,2)]].map(n=>n.sort((a,b)=>a[0]-b[0]));
const TOUGH=[1,1.1,1.3,1.5,1.8],PAWS=[3,2,2,1,0];
// What Dot brings home after each night
const HOME=[{mice:2,scrap:5,book:'plato'},{mice:2,scrap:6},{mice:2,scrap:6},{mice:2,scrap:8}];
const say=s=>`<p>“${s}”</p>`,p=s=>`<p>${s}</p>`,face=()=>typeof shot==='function'?`<img alt="Mayor Playdough" src="${shot('mayor',190,226,c=>{c.translate(95,218);mayorPic(c,0)})}">`:'',dotPic=()=>typeof shot==='function'?`<img alt="Dot" src="${shot('dotreads',150,150,c=>{c.translate(75,146);c.scale(1.05,1.05);drawFighter(c,{lean:0,bob:0,lF:.35,lB:-.35,aF:[-.7,27],aB:[-.3,25],tail:0})})}">`:'';
// The questions. Each answer changes the city, and none of them is called right
const ASK={
pile:{h:'Playdough has a question',b:'Um, Dot? Everybody takes a little extra from the scrap pile. Just a little! But now it’s nearly gone. What would you do?',a:[
['rule','Make a rule','One rodent has to count the pile all day. But you get 4 more scrap every morning.',S=>{S.mice?S.mice--:S.debt=1}],
['split','Split it up','Now that everybody owns a bit, each rodent on the cart brings home 2 more scrap.'],
['trust','Trust them','Most mornings there are 5 more scrap. But some mornings, somebody was very hungry.']]},
ant:{h:'Somebody is at the door',b:'Dot, there’s an ant outside. It isn’t attacking. It just asked if we have any food left. What would you do?',a:[
['in','Let it in','The ant moves in and wants to help, so you have one more worker. It eats 1 scrap every morning.',S=>{S.mice++;S.friend=1}],
['feed','Feed it outside','It costs 2 scrap every morning. But the ant tells its friends, and some of them stop coming.',S=>{S.waves=S.waves.map(w=>w.filter((b,i)=>b[1]!=='ant'||i%3))}],
['no','Send it away','The guards stay on their toes. From now on they can take more hits.']]}};
const jobs=S=>({school:S.school,cart:S.map[CART].who||0}),has=(S,k)=>Object.values(S.map).find(d=>d.k===k),unread=S=>S.found.filter(b=>!S.read.includes(b)),free=(S,k)=>!DEF[k].cost||k==='wall'||k==='cans'||!has(S,k);
const full=(S,k)=>DEF[k].hp+(k==='guard'&&S.said.ant==='no'?5:0)+(k==='wall'&&S.said.own==='shut'?5:0);
const KEEP=['map','mice','scrap','school','found','read','got','said','friend','web','debt'];
const save=S=>{S.kept=JSON.stringify(Object.fromEntries(KEEP.map(k=>[k,S[k]])))};
// Conversations wait in S.q. Each one is [heading, text, buttons, what a press does, what Playdough says aloud (see voice-mayor.js)]
const nextTalk=S=>{const q=S.q.shift();if(q==='list'){list(S);return}S.talk=q?[q[0],q[1],q[2],q[4]]:null;if(q)S.msg='';S.act=q?q[3]:null;if(!q&&S.phase==='dawn')(S.newDay||newDay)(S)};
const talk=(S,h,b,btns,f,aloud)=>S.q.push([h,b,btns,f,aloud]);
// The school reads the unread books in the order of S.found, and starts the next one by itself. S.got = pages read so far, for each book
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0),reading=S=>unread(S)[0],study=(S,n)=>{const done=[];for(let b;n>0&&(b=reading(S));){const k=Math.min(n,BOOK[b].pages-(S.got[b]||0));S.got[b]=(S.got[b]||0)+k;n-=k;if(S.got[b]>=BOOK[b].pages){S.read.push(b);done.push(b)}}return done};
const list=S=>{const u=unread(S);S.talk=['Reading list',p('The school reads from the top, and starts the next book by itself.')+`<ol>${u.map(k=>`<li><b>${BOOK[k].n}, <i>${BOOK[k].b}</i></b> (${S.got[k]||0} of ${BOOK[k].pages} pages)<br>Gives you ${BOOK[k].gives}</li>`).join('')}</ol>`,[['ok','Done',1],...u.slice(1).map(k=>[k,`${BOOK[k].n} first`])]];S.act=k=>{if(!u.includes(k))return;S.found=[k,...S.found.filter(b=>b!==k)];S.q.unshift('list')}};
const question=(S,k)=>{const Q=ASK[k];talk(S,Q.h,face()+say(Q.b),Q.a.map(a=>[a[0],a[1],1]),id=>{const a=Q.a.find(a=>a[0]===id);S.said[k]=id;a[3]?.(S);S.q.unshift([a[1],p((S.words||String)(a[2])),[['ok','OK',1]]])},[k])};
// The day before the last night, Playdough decides something himself. It depends on what Dot told him about the ant
const own=S=>{const kind=S.said.ant!=='no',plan=kind?'in':'shut',do1=k=>{S.said.own=k;if(k==='in')S.web=1};
  talk(S,'Playdough has decided something',face()+say(kind?`A spider came to the door last night. It has a sore leg. You ${S.said.ant==='in'?'let the ant in':'fed the ant'}, so… I’m letting the spider in. It says it can make webs for us.`:'A spider came to the door last night. You sent the ant away, so… I sent the spider away too. And I had them fix up all the hubcaps, so they’re stronger now.')+p(kind?'Webs would slow down every bug.':'Hubcaps would hold for longer.'),[['yes','Good idea, Mayor',1],['no',kind?'No, keep it out':'No, let it in']],k=>do1(k==='yes'?plan:kind?'shut':'in'),[kind?S.said.ant==='in'?'spiderin':'spiderfed':'spiderout'])};
const newDay=S=>{S.phase='day';S.books=5;S.foes=[];S.trail=[];S.drag='';S.ver++;Object.assign(S.dot,{st:'nap',t:0});S.map[CART].away=0;for(const i in S.map){const d=S.map[i];d.hp=full(S,d.k);d.cool=0}save(S)};
const lostNight=S=>{S.phase='dawn';S.tries++;talk(S,'They took every book!',face()+say('It’s all right, Dot. We remember most of it.')+p('This night starts again, just as it was. Dot found 4 more scrap to help.'),[['ok','Try again',1]],()=>{Object.assign(S,JSON.parse(S.kept));S.scrap+=4;S.q=[]},['lost']);nextTalk(S)};
const finale=S=>{const a=S.said;talk(S,'The last morning',face()+say(`We did it, Dot. All by ourselves! ${{rule:'We kept the rule.',split:'We shared the work.',trust:'We trusted each other.'}[a.pile]||''} ${a.own==='in'?'And the spider wants to know if it can learn to read.':S.books>4?'And they didn’t get a single book.':'We lost a few books, but we remember what’s in them.'}`),[['ok','Look at them',1]],()=>{S.over={won:1,text:`Dot thinks: “I was going to build them a Utopia. Turns out they just needed the books.”</p><p>${S.read.length} of 3 books read, ${S.lost} ${S.lost===1?'rodent':'rodents'} lost, ${S.tries?`${S.tries} ${S.tries===1?'night':'nights'} tried again`:'and no night tried twice'}.`}},['did',...a.pile?[a.pile]:[],a.own==='in'?'read':S.books>4?'none':'few']);nextTalk(S);};
function dawn(S){S.shots=[];S.drag='';S.trail=(S.steps.some(p=>p.got)?S.steps.filter(p=>p.got):S.steps).map(p=>p.path);if(!S.books){lostNight(S);return}
  S.phase='dawn';const out=[];let gone=0;for(const i in S.map)if(S.map[i].k==='guard'&&S.map[i].hp<=0){delete S.map[i];gone++}S.lost+=gone;S.ver++;
  const cart=S.map[CART].who||0,shop=has(S,'shop')?.who||0,got=3+cart*(S.said.pile==='split'?5:3)+[0,2,6][shop],first=reading(S),pages=first?Math.min(S.school,S.books):0,old=sum(S.got),done=study(S,pages),turned=sum(S.got)-old;S.scrap+=got;
  out.push(`${S.books} of 5 books are safe.`,cart?`${cart} on the cart${shop?' and '+shop+' in the workshop':''}: ${got} scrap.`:shop?`The workshop helped: ${got} scrap.`:`${got} scrap.`);
  if(S.said.pile==='rule'){S.scrap+=4;out.push('The counting mouse saved 4 more.')}if(S.said.pile==='trust'){const ok=S.r()<.7;if(ok)S.scrap+=5;out.push(ok?'Nobody took too much, so there are 5 more.':'Somebody ate the extra scrap. Nobody will say who.')}
  const eat=S.said.ant==='in'?1:S.said.ant==='feed'?2:0;if(eat){S.scrap=Math.max(0,S.scrap-eat);out.push(`The ant had breakfast: ${eat} scrap.`)}
  if(S.school&&first)out.push(`The school read ${turned} ${turned===1?'page':'pages'}${reading(S)?`, and is now on ${BOOK[reading(S)].n}`:''}.`+(pages<S.school?' There weren’t enough books for everybody.':''));
  if(gone)out.push(`<b>${gone===1?'One guard was':gone+' guards were'} carried off.</b>`);
  const last=S.night>=DAYS-1,go=last?'OK':'Go on an adventure';
  talk(S,`Night ${S.night+1} is over`,`<ul>${out.map(o=>`<li>${o}</li>`).join('')}</ul>`,[['ok',done.length?'OK':go,1]]);done.forEach((k,i)=>talk(S,`They finished ${BOOK[k].n}!`,dotPic()+say(BOOK[k].says)+(last?'':p(`You can now build ${BOOK[k].gives}`)),[['ok',i<done.length-1?'OK':go,1]]));
  if(last){finale(S);return}
  const G=HOME[S.night];S.night++;S.mice+=G.mice;S.scrap+=G.scrap;if(S.debt&&S.mice){S.mice--;S.debt=0}if(G.book)S.found.push(G.book);
  talk(S,'Dot is back',dotPic()+p('In the real game, you would play a dungeon now.')+p(`You came home with ${G.mice} rodents, ${G.scrap} scrap${G.book?` and a book: <b>${BOOK[G.book].n}, <i>${BOOK[G.book].b}</i></b>`:''}.`)+(G.book?p('It went to the end of the reading list. Tap the sign above the school to change the order.'):''),[['ok','OK',1]],()=>{const k={1:'pile',3:'ant'}[S.night];if(k)question(S,k);if(S.night===4)own(S);if(S.night===2)talk(S,'Playdough can help',face()+say('I’ve been watching how you do it. If you like, I could give everybody a job. You can still change it!'),[['ok','Thank you, Mayor',1]],null,['help']);if(S.night===4)talk(S,'The last night',face()+say('Stay in bed tonight, Dot. I think… I think we can do this one ourselves.')+p('Dot won’t pounce tonight.'),[['ok','Good luck, Mayor',1]],null,['bed'])});nextTalk(S)}
// Send one free rodent to a place. When it is full, everybody comes back
const work=(S,o,key,max,name)=>{if((o[key]||0)>=max||!S.mice&&o[key]){S.mice+=o[key];o[key]=0;ping(S,'tap');return false}if(!S.mice){tellS(S,`Nobody is free for the ${name}. Tap a guard to call them back.`);return false}S.mice--;o[key]=(o[key]||0)+1;ping(S,'pop');return true};
// Playdough gives everybody without a job something to do
const plan=S=>{const spots=[[5,2],[9,3],[9,2],[5,3],[7,4],[5,1],[9,4],[5,4],[9,1],[8,4],[6,4]].map(a=>cell(...a)).concat(Array.from({length:W*H},(_,i)=>i).filter(i=>!TAKEN.has(i)&&!SCHOOL.includes(i)).sort((a,b)=>far(px(a),py(a),480,244)-far(px(b),py(b),480,244))),guard=()=>{const i=spots.find(i=>!S.map[i]);if(i===undefined)return false;S.map[i]={k:'guard',hp:full(S,'guard'),cool:0};S.mice--;S.ver++;return true},sit=(o,k,max)=>{if((o[k]||0)>=max)return false;o[k]=(o[k]||0)+1;S.mice--;return true},guards=()=>Object.values(S.map).filter(d=>d.k==='guard').length;
  while(S.mice>0){const w=Object.values(S.map).find(d=>['gym','shop','tower'].includes(d.k)&&(d.who||0)<SEATS[d.k]);if(guards()<S.night+2&&guard()||w&&sit(w,'who',9)||(reading(S)&&sit(S,'school',2))||sit(S.map[CART],'who',1)||guard())continue;break}ping(S,'good');tellS(S,'Playdough gave everybody a job. Change anything you like.')};
const dots=(c,x,y,n,max)=>{for(let i=0;i<max;i++)el(c,x+(i-(max-1)/2)*15,y,6,6,i<n?'#8fd14f':'#fff8ea',INK,2.4)};
MOCK.republic={n:'The Little Republic',like:'Night Watch, with a school and a mayor',verb:'Teach',asks:'Do you like teaching them, until they don’t need you anymore?',
how:['Tap the school, the cart or a building to send a rodent there. When it’s full, a tap calls them back.','Rodents at the school read books, which give you new buildings. Tap the sign above it to choose what comes first. The cart fetches scrap, but those rodents are away all night.','Put guards and hubcaps on the floor. A guard who is beaten is gone for good!','At night the bugs come for the books. Tap a spot and Dot pounces on it.'],
make:r=>{const S={...N7.make(r),scrap:8,mice:5,waves:WAVES,tough:TOUGH,dawn,sel:'guard',school:0,found:['aristotle','smith'],read:[],got:{},said:{},friend:0,web:0,lost:0,tries:0,debt:0,q:[],talk:null,blind:1,paws:0};S.map={[CART]:{k:'cart',hp:99,cool:0,who:0},[NEXT]:{k:'cart2',hp:99,cool:0}};save(S);list(S);return S},
status:S=>`${S.phase==='night'?'Night':'Day'} ${Math.min(DAYS,S.night+1)} of ${DAYS} · `+(S.phase==='night'?`${S.books} books safe`:`${S.scrap} scrap · ${S.mice} free ${S.mice===1?'rodent':'rodents'}`),
buttons(S){if(S.phase==='night')return[['fast','Faster',!!S.fast]];if(S.phase!=='day')return[];return[...['guard','wall','cans',...S.read.map(b=>BOOK[b].k)].filter(k=>free(S,k)).map(k=>[k,`${DEF[k].n} <small>${DEF[k].mouse?'1 rodent':DEF[k].cost+' scrap'}</small>`,S.sel===k]),...(S.night>1&&S.mice?[['ask','Ask Playdough']]:[]),['night','Night falls',true]]},
press(S,k){if(S.talk){const f=S.act;S.talk=S.act=null;f?.(k);nextTalk(S);return}if(S.phase==='night'){if(k==='fast')S.fast=!S.fast;return}if(S.phase!=='day')return;
  if(k==='ask'){if(S.night>1&&S.mice)plan(S)}else if(k==='night'){save(S);Object.assign(S,{phase:'night',nt:0,next:0,foes:[],steps:[],trail:[],tape:[],tick:0,drag:'',books:5,paws:PAWS[S.night],power:has(S,'gym')?.who?3:2,slow:S.web?.8:1});
    S.map[CART].away=S.map[CART].who;for(const i in S.map)S.map[i].hp=full(S,S.map[i].k);Object.assign(S.dot,{st:S.paws?'nap':'done',t:0,x:S.paws?px(cell(7,2)):px(cell(12,3)),y:S.paws?py(cell(7,2))-30:py(cell(12,3)),dir:S.paws?1:-1});tellS(S,S.paws?'Shhh. Tap a spot to send Dot.':'Dot is only watching tonight.','bad')}
  else if(k==='guard'||k==='wall'||k==='cans'||S.read.some(b=>BOOK[b].k===k)){S.sel=k;S.drag=''}},
down(S,x,y){if(S.phase==='night'){if(S.paws&&S.dot.st==='nap'&&at(x,y)>=0){S.paws--;Object.assign(S.dot,{st:'go',tx:x,ty:y})}return}if(S.phase!=='day')return;const i=at(x,y),d=S.map[i];S.lastCell=i;
  if(SIGN.includes(i)&&reading(S)){list(S);return}if(SCHOOL.includes(i)){work(S,S,'school',SEATS.school,'school');return}if(i===CART||i===NEXT){work(S,S.map[CART],'who',SEATS.cart,'cart');return}
  if(d&&SEATS[d.k]){if((d.who||0)<SEATS[d.k]&&S.mice)work(S,d,'who',SEATS[d.k],DEF[d.k].n);else{S.mice+=d.who||0;place(S,i,true)}return}
  if(!d&&!free(S,S.sel)){tellS(S,`There is already a ${DEF[S.sel].n.toLowerCase()}. Tap it to move it.`);return}
  S.drag=S.sel;place(S,i,true);const n=S.map[i];if(n&&!d){n.hp=full(S,n.k);if(SEATS[n.k]){S.sel='guard';if(S.mice)work(S,n,'who',SEATS[n.k],DEF[n.k].n);else tellS(S,'Built! It still needs a rodent to work there.')}}},
move(S,x,y){if(!SCHOOL.includes(at(x,y)))N7.move(S,x,y)},up(S){S.drag=''},
step(S,dt){S.t+=dt;if(S.phase==='night')for(let n=S.fast?3:1;n--&&S.phase==='night';)tonight(S,dt)},
draw(c,S,t){S.blind=!has(S,'tower')?.who;N7.draw(c,S,t);const x=px(cell(7,2)),day=S.phase==='day';if(!day&&S.phase!=='night')return;
  if(S.web){put(c,400,284,.42,c=>BUGS.spider(c,t,0));curve(c,'M372 200L400 226M372 226L400 200M386 196V230M369 213H403M377 204Q386 209 395 204Q391 213 395 222Q386 217 377 222Q381 213 377 204',null,'#fff8ea',2)}if(S.friend)put(c,566,300,.5,c=>BUGS.ant(c,t,0),-1);
  put(c,x,302,.62,c=>mayor(c,'idle',t));
  if(day){const b=reading(S);card(c,x-76,143,152,46);txt(c,b?`${BOOK[b].n} ${S.got[b]||0}/${BOOK[b].pages}`:'All read!',x-(b?10:0),158,15);if(b)for(const y of[-5,0,5])curve(c,`M${x+56} ${157+y}h11`,null,INK,2.4);dots(c,x,176,S.school,SEATS.school);dots(c,px(CART)+26,py(CART)+20,S.map[CART].who||0,3);for(const i in S.map){const d=S.map[i];if(SEATS[d.k]&&d.k!=='cart')dots(c,px(i),py(i)+20,d.who||0,SEATS[d.k])}
    for(let i=0;i<Math.min(8,S.mice);i++)rod(c,i%3===2?'hamster':'mouse',px(cell(11,2))+i%4*27-8,py(cell(11,2))+4+Math.floor(i/4)*26,.5,{t:t+i},-1)}},
helpers:{talk,nextTalk,question,own,finale,study,reading,list,sum,say,p,face,dotPic,small,dots,BOOK,CART,WAVES,cell,px,py,DEF,has,free,jobs}};
}
