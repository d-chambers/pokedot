// What the game says again when a boss fight has gone nowhere for a while must fit the round that is being played
import test from 'node:test';import assert from 'node:assert/strict';import{readFileSync}from'node:fs';
const goal=id=>new Function('LOVE','ALL_DEAD','FOES','return '+readFileSync(new URL(`../look-${id}.js`,import.meta.url),'utf8').match(/goal:(G=>.*?),?\n/)[1].replace(/,(tips|won|talks|wall|intro|barks):.*$/,''))(3,'','');
test('every boss says something else in each round',()=>{for(const id of['ted','feeders','sheshed','basement','park','pond','garden']){const g=goal(id),said=[0,1,2].map(love=>g({love,boss:{round:love+1},foes:[]}));assert.ok(said.every(s=>s&&s.length<80),id+': '+said);assert.equal(new Set(said).size,3,id)}});
