// Playdough's music in the crawl space, made from the notes in sound.js. It plays while his shadow looms, faster each time he loses the flashlight.
// Once everybody can see how small he is, the same tune comes back on a music box.
"use strict";
const CREEP=[[0,64],[3,65],[4,64],[6,63],[8,60],[11,59],[12,60],[14,57],[16,64],[19,65],[20,68],[22,65],[24,64],[27,63],[28,59]],LOW=[33,0,33,34,0,33,0,32];
// One step of the tune, a quarter of a second or less. n = which step, love = how often he has been caught
function creep(a,out,at,n,love,beat){const s=n%32,low=LOW[n%8];if(low){bass(a,out,at,low,.1,beat*1.7);tone(a,out,at,NOTE(low+12),beat*1.2,{type:'sawtooth',v:.022,cut:380})}
  if(n>=16)for(const[k,m]of CREEP)if(k===s){pluck(a,out,at,m,.034,.3);if(love)pluck(a,out,at+beat*.5,m-12,.02,.2)}
  // A heartbeat, and a cold shimmer of notes that do not fit together
  if(n%8===0){for(const[d,v]of[[0,.15],[beat*1.1,.1]])tone(a,out,at+d,62,.16,{type:'sine',v,to:38})}
  if(n%16===0)for(const m of[69,70,75])tone(a,out,at,NOTE(m+(n%32?-1:0)),beat*15,{type:'sine',v:.011,attack:beat*6});
  if(n%32===28)noise(a,out,at,beat*4,{v:.02,f:300,to:1500,q:5,attack:beat*3})}
// The music box plays the tune in a happy key
const BOX=[[0,76],[1,77],[2,76],[3,74],[4,72],[5,71],[6,72],[8,79],[9,77],[10,76],[11,74],[12,72],[14,84]];
const musicBox=(a,out,at)=>{for(const[k,m]of BOX)chime(a,out,at+k*.21,m+12,.04,.9)};
const spooky={kind:'',bus:null,end:null,n:0,at:0,
// Called for every picture. kind: 'shadow', 'mouse' or '' for silence. level: how loud, from 0 to 1
tick(a,kind,love,level){if(!a||a.state!=='running')return;const now=a.currentTime;
  if(kind!==this.kind){if(this.bus){const g=this.bus.gain;g.cancelScheduledValues(now);g.setTargetAtTime(0,now,.012);const b=this.bus;setTimeout(()=>b.disconnect(),500);this.bus=null}
    this.kind=kind;if(kind){this.bus=a.createGain();this.bus.connect(this.end);this.at=now+.12;this.n=0;if(kind==='mouse')musicBox(a,this.bus,now+.35)}}
  if(!this.bus)return;this.bus.gain.setTargetAtTime(level,now,.02);
  if(kind==='shadow'){if(this.at<now-.3)this.at=now+.05;const beat=.25-love*.045;while(this.at<now+.2){creep(a,this.bus,this.at,this.n++,love,beat);this.at+=beat}}}};
