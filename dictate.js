// Speaking instead of typing, on the Dev page. The browser turns the words into text, and Chrome and Safari may send the sound to Google or Apple for that
"use strict";
const Hears=globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition;
const MIC='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>';
// Puts a mic inside a text box. A browser that cannot do it just gets the box
const withMic=(box,name)=>Hears?`<span class="talk">${box}<button class="mic" type="button" data-mic aria-pressed="false" aria-label="Speak: ${name.replace(/&/g,'&amp;').replace(/"/g,'&quot;')}" title="Speak instead of typing">${MIC}</button></span>`:box;
const MIC_TROUBLE={'not-allowed':'The microphone is blocked. Allow it for this page in your browser’s settings.','service-not-allowed':'This browser does not allow speaking here. The microphone key on your keyboard may still work.','audio-capture':'No microphone was found.',network:'Turning speech into words needs the internet.','language-not-supported':'This browser cannot turn English speech into words.'};
let hearing=null;
// At once, and whatever was not turned into words yet is dropped
function stopHearing(){const h=hearing;if(!h)return;hearing=null;h.button.setAttribute('aria-pressed','false');try{h.ear.abort()}catch{}h.done?.()}
// The normal way to stop: it waits a moment for the last words
function finishHearing(){const h=hearing;if(!h)return Promise.resolve();if(!h.ending){h.button.setAttribute('aria-pressed','false');h.ending=new Promise(ok=>h.done=ok);setTimeout(()=>{if(hearing===h)stopHearing()},1500);try{h.ear.stop()}catch{stopHearing()}}return h.ending}
// One sentence at a time, and then it listens again, because phones repeat words if they listen without a break. It stops by itself when nobody says anything
function startHearing(box,button,tell){stopHearing();const me=hearing={box,button,ear:null};button.setAttribute('aria-pressed','true');tell('Listening. Tap the mic again to stop.');
  const listen=()=>{const ear=me.ear=new Hears,old=box.value,before=old.trimEnd();let heard=false;ear.continuous=false;ear.interimResults=true;ear.lang=/^en\b/.test(navigator.language)?navigator.language:'en-US';
    ear.onresult=e=>{if(hearing!==me)return;const words=Array.from(e.results,r=>r[0].transcript.trim()).filter(Boolean).join(' ');if(!words&&!heard)return;heard=!!words;box.value=words?before+(before?' ':'')+words:old;box.dispatchEvent(new Event('input',{bubbles:true}))};
    ear.onerror=e=>{if(hearing!==me)return;if(MIC_TROUBLE[e.error])tell(MIC_TROUBLE[e.error]);stopHearing()};
    ear.onend=()=>{if(hearing!==me)return;if(!heard||me.ending){stopHearing();return}try{listen()}catch{stopHearing()}};
    ear.start()};
  try{listen()}catch{stopHearing();tell('The microphone did not start. Try again.')}}
