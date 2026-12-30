import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import{readFileSync}from'node:fs';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8'),load=(files,out)=>vm.runInNewContext(files.map(read).join('\n').replaceAll('"use strict";','')+`;(${out})`),STORY=load(['story.js'],'STORY'),TOLD=load(['voice-between.js'],'TOLD');
const lines=Object.values(STORY).flatMap(s=>s.lines);
test('every line has its own name, and somebody to say it',()=>{assert.equal(new Set(lines.map(l=>l.k)).size,lines.length);for(const l of lines)assert.ok(l.who&&l.s&&l.cam.length===3,l.k)});
test('every line is recorded, except the possum whose voice is still to come',()=>{for(const l of lines)if(l.who==='The other possum')assert.ok(!TOLD[l.k]);else{const v=TOLD[l.k];assert.ok(v?.mp3.length>2000,l.k);assert.ok(v.d>.4&&v.d<8,l.k);assert.ok(Math.abs(v.mouth.length/20-v.d)<.15,l.k)}for(const k in TOLD)assert.ok(lines.some(l=>l.k===k),k)});
test('a level leads to a scene that exists',()=>{const all=[...read('scenes.js').matchAll(/after:'(\w+)'/g)].map(m=>m[1]);assert.deepEqual(all,['playdough','carpenter']);for(const a of all)assert.ok(STORY[a],a)});
