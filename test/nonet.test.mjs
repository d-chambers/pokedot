import test from 'node:test';import assert from 'node:assert/strict';import{many}from'./bot.mjs';
test('without the net nobody gets through',()=>assert.ok(many({net:false}).every(r=>r.over!=='won'&&r.caught===0)));
