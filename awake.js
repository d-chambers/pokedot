// Keeps the screen of a phone on while somebody plays or watches. The browser lets go whenever the page is hidden, so it is asked again after that.
// Ten minutes without a touch or a key, and the phone may sleep: nobody is playing anymore
"use strict";
(()=>{const REST=10*60e3;let lock=null,asking=false,timer=0;
const sleep=()=>{const l=lock;lock=null;l?.release?.().catch(()=>{})};
async function stay(){clearTimeout(timer);timer=setTimeout(sleep,REST);if(lock||asking||document.hidden||!navigator.wakeLock)return;asking=true;
  // A phone that is saving its battery says no. Then the next touch asks again
  try{const l=await navigator.wakeLock.request('screen');lock=l;l.addEventListener('release',()=>{if(lock===l)lock=null})}catch{}asking=false}
// Some phones only allow it after a touch
for(const k of['pointerdown','pointerup','keydown'])addEventListener(k,stay,{passive:true,capture:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)stay()});stay()})();
