// The small things Dot says while he plays. Their recordings are in voice-barks.js, named after the list and the place in it, so change both together.
// Nothing here touches the page: barkStep picks a line, and arena.js says it and shows it
"use strict";
const BARKS={
coop:['Mmm. It smells like feathers in here.','Knock knock. Anybody need a job?'],
crawl:['Nobody ever dusts down here.','Good thing I can see in the dark.'],
shop:['Sawdust. I love sawdust. It’s like sand, but fancier.','Nobody touch the saw.'],
royal:['One concrete slab, and a hole. Very minimalist.','Something down there smells like carrots.'],
again:['Where was I?','That nap was exactly what I needed.'],
caught:['Off to school with you!','You’ll thank me later.','Welcome to Utopia!','You look like a baker to me.','Mind your tail.','Don’t worry, there’s cheese.'],
flee:['And stay out!','Go on, tell your friends.','Bugs. No manners at all.','Yuck. I am not eating that.'],
ouch:['Hey! Watch the whiskers!','How rude!','I just washed that!','Ow. I’m telling Millie.'],
milk:['Ah. That’s the good stuff.','Milk! Perfect timing.','Mmm. Still cold.'],
low:['I could really use some milk.','Maybe a tiny nap...'],
woke:['Hey! Class isn’t over!','No, no, back to sleep.'],
nobug:['Not in my net!','No bugs. I have standards.'],
rush:['More of you?','One at a time, please!','Oh good, you brought friends.'],
go:['Onward!','All quiet. I don’t trust it.','That went rather well.'],
crate:['Sorry, Grandpa!','I meant to do that.'],
tool:['Grandpa’s been looking for this!','This will come in handy.'],
glue:['Eww. Sticky paws.','Who left glue on the floor?'],
idle:['I’m not napping. I’m thinking.','I could nap right here.','Any time now.','Is it dinner yet?'],
hamster:['Look at those cheeks!'],gerbil:['That one is mostly legs.'],guinea:['Hello, potato.'],spider:['Eight legs, and not one shoe.'],centi:['Imagine buying socks for that.'],big:['That’s not a spider. That’s a dog!'],snake:['That is one very long worm.'],
// These four need something else than the rest, so he says what
beetle:['A beetle! Armor in front. Pounce on it, or sneak behind it!'],stink:['A stinkbug. Don’t stay close to that one for long.'],queen:['The ant queen! She keeps calling more ants. Stop her first!'],mantis:['A mantis! Wait until its arms are down. Then strike!']
};
// How often a list is used when its moment comes. The rest are always used. Lists in FIRST matter more, so they wait less
const OFTEN={caught:.65,flee:.4,ouch:.6,rush:.6,go:.7,crate:.4},FIRST=['coop','crawl','shop','royal','again','low','tool','hamster','gerbil','guinea','spider','centi','big','snake','beetle','stink','queen','mantis'],GAP=460,SOON=170,WORN=30;
// known = the animals he has already met, in any level: he introduces each kind only once in a game
const newBarks=(known=[])=>({t:0,at:-999,still:0,hello:0,low:0,seen:Object.fromEntries(known.map(k=>[k,1])),last:{}});
// ev = what just happened, busy = somebody else is talking. Gives {id,s} or null
function barkStep(B,G,level,ev,busy,rand){B.t++;const c=G.cat;B.still=c.st==='idle'&&Math.abs(c.vx)<.2&&!G.think?B.still+1:0;if(c.hp>50)B.low=0;if(B.t<=60||G.think||G.over||c.hp<=0||busy)return null;
  const want=[];if(!B.hello)want.push(B.again?'again':level);if(c.hp<=WORN&&!B.low)want.push('low');
  for(const f of G.foes)if(BARKS[f.k]&&!B.seen[f.k]&&f.st==='come'&&f.x>G.cam+50&&f.x<G.cam+VIEW-50)want.push(f.k);
  // The remarks about bugs are not for ducks and other animals that are no bugs (no, see fight.js)
  for(const e of ev)if(BARKS[e.k]&&!(['flee','nobug'].includes(e.k)&&e.s&&FOES[e.s]?.no)&&(e.k!=='crate'||level==='shop')&&rand()<(OFTEN[e.k]??1))want.push(e.k);
  if(B.still>600)want.push('idle');
  const k=want.find(k=>FIRST.includes(k))||want[0];if(!k||B.t-B.at<(k===level||FIRST.includes(k)||!OFTEN[k]&&G.foes.some(f=>f.k===k)?SOON:GAP))return null;
  if(k===level||k==='again')B.hello=1;if(k==='low')B.low=1;if(k==='idle')B.still=-600;B.seen[k]=1;B.at=B.t;
  const L=BARKS[k];let i=Math.floor(rand()*L.length);if(L.length>1&&i===B.last[k])i=(i+1)%L.length;B.last[k]=i;return{id:k+i,s:L[i],k}}
