// What has been done so far, kept in this browser. seen: the opening was watched or skipped. done: ids of finished missions. rodents: the kinds caught. tools: found in Grandpa's Shop.
// n: goes up with every save, so the newest list of rodents wins. g: goes up with every new game, so an older game never mixes into it
// Some browsers keep a separate store for every local file, or none at all, so links between pages carry it too
"use strict";
// game: the one this page was opened in. If a new one is started in another tab, a mission left open here adds nothing to it
const SAVE='rodent-utopia';let latest=null,game;
function tidy(text){let s=null;try{s=JSON.parse(text)}catch{}const list=(a,ok)=>Array.isArray(a)?a.filter(ok):[];const num=v=>Number.isFinite(v)?v:0;return{g:num(s?.g),n:num(s?.n),seen:!!s?.seen,done:list(s?.done,k=>typeof k==='string'),rodents:list(s?.rodents,k=>SPECIES[k]).slice(0,40),tools:[...new Set(list(s?.tools,k=>typeof k==='string'))]}}
function carried(){try{return tidy(decodeURIComponent(location.hash.split('#save=')[1]||''))}catch{return tidy('')}}
function kept(){let s;try{s=tidy(localStorage.getItem(SAVE))}catch{s=tidy('')}for(const o of[carried(),latest])if(o?.g>s.g)s=o;else if(o?.g===s.g)s={g:s.g,n:Math.max(s.n,o.n),seen:s.seen||o.seen,done:[...new Set([...s.done,...o.done])],rodents:o.n>s.n?o.rodents:s.rodents,tools:[...new Set([...s.tools,...o.tools])]};return s}
// A mission is won: remember it, and bring the rodents home
function won(id,caught,tools=[]){const s=kept();store({...s,seen:true,done:[...new Set([...s.done,id])],rodents:[...caught,...s.rodents].slice(0,40),tools:[...new Set([...s.tools,...tools])]})}
// A tool is kept as soon as it is found, even if the level is lost later
const keepTool=k=>{const s=kept();if(!s.tools.includes(k))store({...s,tools:[...s.tools,k]})};
// Opened from the Dev page: nothing is saved, and the way home leads back there
const DEV=/[?&]dev\b/.test(location.search||'');
function store(s){if(DEV||s.g!==game)return;s.n++;latest=s;try{localStorage.setItem(SAVE,JSON.stringify(s))}catch{}}
// Is there anything to load?
const started=s=>s.seen||s.done.length>0;
function newGame(){game=kept().g+1;store({...tidy(''),g:game})}
const sawOpening=()=>store({...kept(),seen:true});
const devPage=page=>/^dev\.html|[?&]dev\b/.test(page)?page:page.startsWith('index.html')?'dev.html'+(/scene|intro/.test(location.pathname)?'?tab=scenes':''):page+(page.includes('?')?'&':'?')+'dev';
// A Dev page got here by a link that somebody may have shared, so it never hands on the game that came with it, unless this browser cannot keep one
const canKeep=()=>{try{localStorage.getItem(SAVE);return true}catch{return false}};
const passOn=page=>(DEV?devPage(page.split('#')[0]):page.split('#')[0])+(DEV&&canKeep()?'':started(kept())||kept().g?'#save='+encodeURIComponent(JSON.stringify(kept())):'');
// The speaker button: a tap draws a line through it and turns the sound off. Remembered, so the next page is quiet too
let mute=(()=>{try{return localStorage.getItem(SAVE+'-sound')==='off'}catch{return false}})();
const SPEAKER='<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" fill="currentColor"/><path class="waves" d="M15.5 9.2q2 2.8 0 5.6M18.4 6.8q3.8 5.2 0 10.4"/><path class="slash" d="M4 3.5 20.5 20.5"/></svg>';
const speakers=(off=mute)=>{for(const b of document.querySelectorAll('.sound')){if(!b.firstChild)b.innerHTML=SPEAKER;b.setAttribute('aria-label','Sound off');b.title=off?'Turn the sound on':'Turn the sound off';b.setAttribute('aria-pressed',off)}};
function flipSound(){mute=!mute;try{localStorage.setItem(SAVE+'-sound',mute?'off':'on')}catch{}speakers()}
addEventListener('click',e=>{const a=e.target.closest?.('a[href*=".html"]:not([href^="concepts/"])');if(a)a.href=passOn(a.getAttribute('href'))},true);
game=kept().g;addEventListener('pageshow',e=>{if(e.persisted)game=kept().g});
// A save that came along with a link is kept here too, so the front page can load it next time. Once it is safe here it leaves the address, so that sharing the link does not share the game
{const s=kept();if(started(s)||s.g)try{if(!DEV)localStorage.setItem(SAVE,JSON.stringify(s));if(location.hash&&localStorage.getItem(SAVE)===JSON.stringify(s))history.replaceState(null,'',location.pathname+location.search)}catch{}}
