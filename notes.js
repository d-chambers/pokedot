// Notes and changed scripts from the Dev page. They are kept in this browser, and Save puts them in a file together with the version of the game
"use strict";
const NOTES_AT='rodent-utopia-notes',isLines=x=>Array.isArray(x)&&x.every(l=>l&&typeof l.k==='string'&&typeof l.who==='string'&&typeof l.s==='string');
// voices: new words for one spoken line {who, at, was: the game's own words, s: the new ones, commit}. Lines in a scene are kept with its script instead
// notes: {text, commit it was written for}. scripts: {lines as changed, was: the game's own at the time, commit}
let jotted={notes:{},scripts:{},voices:{}};const own=(v,ok)=>Object.fromEntries(Object.entries(v&&typeof v==='object'?v:{}).filter(([,x])=>x&&ok(x)));
const NEW_NAMES={Betsy:'Bessie','The Mouse Queen':'The mouse chef','The owl':'Luna','The black cat':'Prince','The raccoon':'Epicurus'};
// Always read before writing: another tab, or a page that the Back button brought back, may hold older notes
function readNotes(){let t;try{t=localStorage.getItem(NOTES_AT)}catch{return}let o=null;
  // Notes and scripts about somebody who has got a new name move along
  try{o=JSON.parse(t,(k,v)=>k==='who'&&NEW_NAMES[v]||v);const n=o?.notes;for(const[a,b]of[['betsy','bessie'],['the-mouse-queen','the-mouse-chef'],['the-owl','luna'],['black','prince'],['the-raccoon','epicurus'],['the-venus-flytrap','venus-flytrap']]){const was='character:'+a,is='character:'+b;if(n?.[was]){n[is]=n[is]?.text?{...n[is],text:n[was].text+'\n'+n[is].text}:n[was];delete n[was]}}}catch{}// These scenes have been made, so they have a name of their own now
  if(!notesLost){for(const key of['notes','scripts'])for(const[a,b]of[['after-royal','royal'],['after-coop','bessie']]){const q=o?.[key],[was,is]=key==='notes'?['scene:'+a,'scene:'+b]:[a,b];if(q?.[was]&&!q[is]){q[is]=q[was];delete q[was]}}jotted={notes:own(o?.notes,x=>typeof x.text==='string'),scripts:own(o?.scripts,x=>isLines(x.lines)&&isLines(x.was)),voices:own(o?.voices,x=>['who','at','was','s'].every(k=>typeof x[k]==='string'))}}}
// notesLost: this browser refused to keep them, so they only live on this page
let notesLost=false;const keepAll=()=>{try{localStorage.setItem(NOTES_AT,JSON.stringify(jotted));notesLost=false}catch{notesLost=true}};
readNotes();
// Two changed versions of one script, put together line by line. Where both changed a line, the newer one counts
const bothScripts=(o,n)=>{if(!o||!n)return n||o;const of=(a,l)=>a.find(q=>q.k===l.k),changed=l=>{const w=of(n.was,l);return!w||w.s!==l.s||w.who!==l.who},lines=o.lines.filter(l=>!of(n.was,l)||of(n.lines,l)).map(l=>{const q=of(n.lines,l);return q&&changed(q)?q:l});n.lines.forEach((l,i)=>{if(!of(lines,l)&&changed(l))lines.splice(i?lines.findIndex(q=>q.k===n.lines[i-1].k)+1||lines.length:0,0,l)});return{...o,lines}};
const bothNotes=(o,n)=>o&&n?{...n,text:o.text+'\n'+n.text}:n||o,merged=(a,b,f)=>Object.fromEntries([...new Set([...Object.keys(a),...Object.keys(b)])].map(k=>[k,f(a[k],b[k])]));
// Forgets everything. Gives back what undoes it
const clearNotes=()=>{readNotes();const was=jotted;jotted={notes:{},scripts:{},voices:{}};keepAll();return()=>{readNotes();jotted={notes:merged(was.notes,jotted.notes,bothNotes),scripts:merged(was.scripts,jotted.scripts,bothScripts),voices:merged(was.voices,jotted.voices,(o,n)=>n||o)};keepAll()}};
const keepNote=(id,text)=>{readNotes();if(text.trim())jotted.notes[id]={text,commit:COMMIT};else delete jotted.notes[id];keepAll()};
// A spoken line is {who,s,at}. Empty, or the same as before, means no change
const voiceId=l=>[l.who,l.at,l.s].join('|'),keepVoice=(l,s)=>{readNotes();const id=voiceId(l);s=s.trim();if(!s||s===l.s)delete jotted.voices[id];else jotted.voices[id]={who:l.who,at:l.at,was:l.s,s,commit:jotted.voices[id]?.commit||COMMIT};keepAll()};
// Without the ones that the game says by now
const newVoices=lines=>Object.values(jotted.voices).filter(v=>{const has=s=>lines.some(l=>l.who===v.who&&l.at===v.at&&l.s===s);return has(v.was)||!has(v.s)});
// what = the thing the notes are about, like level:coop or scene:playdough
const noteBox=(what,name)=>withMic(`<textarea rows="1" data-note="${what}" placeholder="Notes" aria-label="Notes: ${name.replace(/"/g,'')}">${(jotted.notes[what]?.text||'').replace(/&/g,'&amp;').replace(/</g,'&lt;')}</textarea>`,'Notes: '+name);
// A scene is {id,n,lines:[{k,who,s}]}. Its changed script is kept whole, and forgotten once it is the same as the game's again
const plain=a=>a.map(({k,who,s})=>({k,who,s})),sameScript=(a,b)=>JSON.stringify(plain(a))===JSON.stringify(plain(b));
const scriptOf=s=>jotted.scripts[s.id]?.lines||s.lines,wasOf=s=>jotted.scripts[s.id]?.was||s.lines,isEdited=s=>!sameScript(scriptOf(s),wasOf(s))&&!sameScript(scriptOf(s),s.lines);
const keepScript=(s,lines)=>{readNotes();const was=wasOf(s),commit=jotted.scripts[s.id]?.commit||COMMIT;if(!lines||sameScript(lines,was)||sameScript(lines,s.lines))delete jotted.scripts[s.id];else jotted.scripts[s.id]={lines:plain(lines),was:plain(was),commit};keepAll()};
// The file. Each changed script has the new words, and what they were before. writtenFor = the version it was about, if the game has been updated since
function notesFile(nameOf,scenes,when=new Date(),lines=[]){return{game:'Polkadot’s Rodent Utopia',commit:COMMIT,saved:when.toISOString(),
  notes:Object.entries(jotted.notes).map(([id,n])=>({about:id,name:nameOf(id),note:n.text,writtenFor:n.commit})),
  voices:newVoices(lines).map(v=>({who:nameOf('character:'+v.who),where:v.at,words:v.s,wordsBefore:v.was,writtenFor:v.commit})),
  scripts:scenes.filter(isEdited).map(s=>{const now=scriptOf(s),before=wasOf(s),was=k=>before.find(l=>l.k===k);return{scene:s.id,name:s.n,writtenFor:jotted.scripts[s.id].commit,lines:now.map(l=>{const o=was(l.k),n={id:l.k,who:l.who,words:l.s};if(!o)return{...n,new:true};return{...n,...o.s!==l.s?{wordsBefore:o.s}:{},...o.who!==l.who?{whoBefore:o.who}:{}}}),removed:before.filter(o=>!now.some(l=>l.k===o.k)).map(o=>({id:o.k,who:o.who,words:o.s}))}})}}
// Gives false if nothing was saved after all
async function download(f){const name=`rodent-utopia-notes-${f.saved.slice(0,10)}-${f.commit.slice(0,7).replace(/\W/g,'-')}.json`,file=new File([JSON.stringify(f,null,2)],name,{type:'application/json'});
  // A game opened from a phone's home screen cannot download, but it can share
  if(!matchMedia('(display-mode: browser)').matches&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return true}catch(e){if(e.name==='AbortError')return false}}
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return true}
