// A wide phone shows more of the level, so more of it is the arena. It has to stay winnable, and careless play has to stay risky
import test from 'node:test';import assert from 'node:assert/strict';import{play,G,seeded}from'./bot.mjs';
// Out of 120 games a careful bot won 97% of them in the coop at 960, and 85 to 88% on a wide screen. The other levels hardly change
const runs=(o,n=24)=>Array.from({length:n},(_,i)=>play(i*31+1,o)),won=a=>a.filter(r=>r.over==='won').length;
for(const level of['coop','crawl','shop'])for(const view of[1300,1740])test(`${level} is as fair on a screen ${view} wide`,()=>{const good=won(runs({skill:.75,level,view})),bad=won(runs({skill:0,level,view}));assert.ok(good>=(level==='coop'?18:21)&&bad<24,`${good} and ${bad} of 24`)});
test('turning the phone in the middle of a fight moves the picture, and not Dot or Betsy',()=>{G.setView(1700);const g=G.newFight(seeded(3),{wave:6},'coop');for(let i=0;i<900&&!(g.hen?.f>130);i++){g.think=null;g.cat.safe=99;G.stepFight(g,{right:g.t<200})}assert.ok(g.hen);
  for(const v of[960,1700,1200]){const x=g.cat.x,h=g.hen.x;G.resizeFight(g,v);g.cat.safe=99;G.stepFight(g,{});assert.ok(Math.abs(g.cat.x-x)<9,`${v}: Dot moved from ${x} to ${g.cat.x}`);assert.ok(Math.abs(g.hen.x-h)<40,`${v}: Betsy moved from ${h} to ${g.hen.x}`);assert.ok(g.cam>=0&&g.cam+v<=g.L.length+1)}G.setView(960)});
