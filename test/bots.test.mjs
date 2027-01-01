import test from 'node:test';import assert from 'node:assert/strict';import{many}from'./bot.mjs';
const won=a=>a.filter(r=>r.over==='won').length,avg=(a,k)=>Math.round(a.reduce((x,r)=>x+r[k],0)/a.length*10)/10;
if(process.env.SHOW)for(const s of[0,.4,.75]){const b=many({skill:s});console.log(s,'won',won(b)+'/60','sec',avg(b,'sec'),'hp',avg(b,'hp'),'hits',avg(b,'hits'),'caught',avg(b,'caught'),'lost at',b.filter(r=>r.over!=='won').map(r=>r.over+r.wave).join())}
// The first level is there to learn. Whether a beginner can lose it was measured with slower players, see docs
test('careless play gets through the first level, but not without being hit',()=>{const a=many({skill:0});assert.ok(won(a)>=30,won(a));assert.ok(avg(a,'hits')>=5,avg(a,'hits'))});
test('a careful player clears the level, makes friends with Bessie, and it takes a few minutes',()=>{const a=many({skill:.75});assert.ok(won(a)>=54,won(a));assert.ok(a.filter(r=>r.over==='won').every(r=>r.love===3&&r.caught>=11&&r.caught<=20));assert.ok(avg(a,'sec')>150)});
