import assert from 'node:assert/strict';import vm from 'node:vm';import {readFileSync,readdirSync} from 'node:fs';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8').replace('"use strict";','');
// Every level that has a file of its own. LEVEL=ted loads only that one
export const RULES=readdirSync(new URL('..',import.meta.url)).filter(f=>/^rules-.*\.js$/.test(f)&&(!process.env.LEVEL||f===`rules-${process.env.LEVEL}.js`)).sort();
const src=read('fight.js')+read('levels.js')+RULES.map(read).join('\n');
export const G=vm.runInNewContext(src+';({newFight,afterLoss,stepFight,under,steamAt,WAVES,STAGES,FOES,DIZZY,HP,THINK_TIME,DEPTH,VIEW,LEVEL,setView,resizeFight,doorsIn,doorsOpen,roomOf,camIn,FLY,KIT,scrapOf,MISS})',{Math});
export const seeded=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// A bot that plays like a person: walks up, swipes, nets the dizzy ones, and dodges as well as `skill` allows
export function play(seed,{skill=.6,net=true,max=60*480,level='coop',mode,view=960,deep=130}={}){G.setView(view,deep);const g=G.newFight(seeded(seed),mode?{mode}:null,level),r=seeded(seed+999);let hits=0;
  while(!g.over&&g.t<max){const c=g.cat,I={},go=(x,z)=>{if(x>c.x+8)I.right=1;else if(x<c.x-8)I.left=1;if(z>c.z+6)I.down=1;else if(z<c.z-6)I.up=1};
    const dizzy=net&&g.foes.filter(f=>f.st==='dizzy').sort((a,b)=>Math.abs(a.x-c.x)-Math.abs(b.x-c.x))[0],foe=g.foes.filter(f=>!['dizzy','caught','flee'].includes(f.st)&&!G.under(f)).sort((a,b)=>Math.abs(a.x-c.x)-Math.abs(b.x-c.x))[0],threat=g.foes.find(f=>(f.st==='wind'||f.st==='lunge')&&Math.abs(f.x-c.x)<(G.FOES[f.k].roll?330:150)&&Math.abs(f.z-c.z)<40);
    const boss=g.L.waves[g.wave]?.boss===1&&g.locked&&g.love<3,pile=boss&&g.sacks.find(s=>s.st==='spilt'),sack=boss&&!pile&&g.sacks.find(s=>s.st==='full'&&s.y===0);
    const hen=g.hen&&!g.hen.eat&&!g.hen.happy&&g.hen.f>25&&Math.abs(g.hen.z-c.z)<36;
    // The other two bosses: keep out of the way of a paw or a chisel, and go for the flashlight or a stuck Carpenter
    const b=g.boss,bell=b?.bells?.find(q=>q.roll?Math.sign(q.roll)===Math.sign(c.x-q.x)&&Math.abs(q.x-c.x)<200&&Math.abs(q.z-c.z)<34:q.f<G.FLY&&Math.abs(q.tx-c.x)<80&&Math.abs(q.z-c.z)<36),danger=b&&(bell?bell:b.k==='royal'&&g.love===1&&['wind','charge'].includes(b.st)&&Math.abs(b.z-c.z)<36?b:b.paw&&!b.paw.down&&Math.abs(b.paw.x-c.x)<90&&Math.abs(b.paw.z-c.z)<44?b.paw:b.st==='wind'&&Math.abs(b.z-c.z)<40&&Math.abs(b.x-c.x)<190?b:null),goal=b&&(b.lamp?.st==='on'&&b.st==='lurk'?b.lamp:b.st==='stuck'?b:null);
    // hint: {avoid:{x,z}} is something to step away from, {hit:{x,z}} something to swipe, {go:{x,z}} somewhere to be, {jump:1} jumps, and {net:1} presses the net button
    const hint=g.L.hint?.(g)||{};if(hint.jump&&r()<skill+.2)I.jump=1;if(hint.net&&r()<skill*.05)I.net=1;
    if(hint.avoid&&(g.wave+Math.floor(g.t/90))%10<skill*10+1)go(c.x+(Math.sign(c.x-hint.avoid.x)||1)*(hint.avoid.side?40:0),hint.avoid.z>deep/2?0:deep);
    else if(hint.go&&!threat)go(hint.go.x,hint.go.z);
    else if(hint.hit&&!threat){const q=hint.hit,n=Math.abs(q.x-c.x)<84&&Math.abs(q.z-c.z)<20;if(!n||Math.sign(q.x-c.x)!==c.face)go(q.x,q.z);else if(g.t%9===0)I.swipe=1}
    else if(danger&&(g.wave+Math.floor(g.t/90))%10<skill*10+1)go(c.x,danger.z>deep/2?0:deep);
    else if(goal&&!threat){const n=Math.abs(goal.x-c.x)<84&&Math.abs(goal.z-c.z)<20;if(!n||Math.sign(goal.x-c.x)!==c.face)go(goal.x,goal.z);else if(g.t%9===0)I.swipe=1}
    else if(hen)go(c.x,g.hen.z>deep/2?0:deep);
    else if(threat&&(threat.id*7+Math.floor(g.t/90))%10<skill*10)go(c.x,threat.z>deep/2?0:deep);
    else{const t=dizzy||foe;if(!t&&pile){if(!g.hen)go(pile.x,pile.z)}else if(!t&&sack){if(Math.abs(sack.x-c.x)<76&&Math.abs(sack.z-c.z)<16){if(Math.abs(sack.x-c.x)>28&&Math.sign(sack.x-c.x)!==c.face)go(sack.x,sack.z);else if(g.t%9===0)I.swipe=1}else go(sack.x,sack.z)}else if(!t){const way=G.doorsOpen(g)&&G.doorsIn(g).find(d=>d.on);if(way){if(Math.abs(way.x-c.x)>20)go(way.x,c.z);else if(way.floor)go(way.x,way.z*deep/130);else I.up=1}else if(!g.locked||!g.foes.length&&!b)I.right=1}else{const near=Math.abs(t.x-c.x)<76&&Math.abs(t.z-c.z)<16;if(near){if(Math.abs(t.x-c.x)>8&&Math.sign(t.x-c.x)!==c.face)go(t.x,t.z);else if(g.t%9===0)I[t===dizzy?'net':r()<.12?'pounce':'swipe']=1}else go(t.x,t.z)}}
    G.stepFight(g,I);for(const e of g.ev)if(e.k==='ouch')hits++;g.ev.length=0;
    assert.ok(Number.isFinite(c.x+c.y+c.z)&&c.x>=g.cam&&c.x<=g.cam+view&&g.foes.every(f=>Number.isFinite(f.x+f.y+f.z))&&(!b||b.lamp||Number.isFinite(b.x+b.z)))}
  return{over:g.over,wave:g.wave,love:g.love,caught:g.caught.length,tools:g.tools.length,sec:g.t/60,hp:g.cat.hp,hits}}
export const many=o=>Array.from({length:60},(_,i)=>play(i*31+1,o));
