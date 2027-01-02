// One player for every spoken line. An iPhone lets each new player make a sound only when a finger has just touched the screen, and most lines start by themselves. So there is one player for all of them, and the first touch opens it for good.
// The scenes mix their voices themselves, but this helps them too: older iPhones with the silent switch on only let a page be heard while a player like this one runs
"use strict";
const MOUTH=new Audio();let mouthOpen=false;
{const HUSH=(()=>{const n=800,b=new Uint8Array(44+n).fill(128),v=new DataView(b.buffer),w=(i,s)=>{for(let k=0;k<4;k++)b[i+k]=s.charCodeAt(k)};w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);return'data:audio/wav;base64,'+btoa(String.fromCharCode(...b))})();
const open=()=>{if(mouthOpen||!MOUTH.paused)return;MOUTH.loop=!navigator.audioSession&&/intro|scene/.test(location.pathname);MOUTH.src=HUSH;MOUTH.play().then(()=>{mouthOpen=true},()=>{})};
for(const k of['pointerup','touchend','click','keydown'])addEventListener(k,open,{capture:true,passive:true})}
// Plays a recording. refused: what to do when the phone wants a touch first
function utter(clip,refused){MOUTH.loop=false;MOUTH.onended=null;MOUTH.src='data:audio/mpeg;base64,'+clip.mp3;const src=MOUTH.src;MOUTH.play().then(()=>{mouthOpen=true},e=>{if(e.name==='NotAllowedError'&&MOUTH.src===src)refused?.()});return MOUTH}
