// What has been done so far, kept in this browser. seen: the opening was watched or skipped. done: ids of finished missions. rodents: the kinds caught. town: Rodent Town. tools: found in Grandpa's Shop. level: easy, medium or hard, for the whole game. special: what Dot can do with a full bar of energy, chosen before a level. loot: where scrap was found in each level, see G.got in fight.js.
// n: goes up with every save, so the newest list of rodents wins. g: goes up with every new game, so an older game never mixes into it
// Some browsers keep a separate store for every local file, or none at all, so links between pages carry it too
"use strict";
// game: the one this page was opened in. If a new one is started in another tab, a mission left open here adds nothing to it
const SAVE='rodent-utopia';let latest=null,game;
// A list of names with a number each
const counts=(o,most)=>Object.fromEntries(Object.entries(o&&typeof o==='object'&&!Array.isArray(o)?o:{}).filter(([k,v])=>/^[a-z]{1,12}$/.test(k)&&Number.isFinite(v)&&v>0).map(([k,v])=>[k,Math.min(most,Math.round(v))]));
// Where scrap was found: the places of crates, and the names of combos
const finds=o=>Object.fromEntries(Object.entries(o&&typeof o==='object'&&!Array.isArray(o)?o:{}).filter(([k,v])=>/^[a-z]{1,12}$/.test(k)&&Array.isArray(v)).map(([k,v])=>[k,[...new Set(v.filter(w=>Number.isInteger(w)&&w>0&&w<2e4||['spin','slide','leap'].includes(w)))].slice(0,15)]));
// Rodent Town. gear: what Dot has from the Gear Shop, and how often it was bought. learned and style: what Royal has taught him, and which of it he uses. ideas: the answers to the big questions. mused: when the last one was asked. fewer and twice: the night with fewer bugs, and the one with two eggs. paid: how much of the scrap found in each level has arrived here. folk: everybody who has a name, as [kind, number of the name, how much they have learned, which of the things is their house, or -1]. things: [what, x, y, and for everybody who helps there, the number of that name plus one]. gone: who was carried off, [kind, name]
// Null until somebody has been there. Anything odd in it is left out, so a broken town never breaks the game
function tidyTown(t){if(!t||typeof t!=='object'||!Array.isArray(t.folk)||!Array.isArray(t.things))return null;const n=(v,b=9999)=>Number.isFinite(v)?Math.max(0,Math.min(b,Math.round(v))):0,words=a=>[...new Set((Array.isArray(a)?a:[]).filter(k=>typeof k==='string'))],rows=(a,ok)=>(Array.isArray(a)?a:[]).filter(r=>Array.isArray(r)&&ok(r)),kind=r=>Object.hasOwn(SPECIES,r[0]);
  return{r:n(t.r,1e9),nights:n(t.nights),tries:n(t.tries),food:n(t.food),scrap:n(t.scrap??t.food),read:Array.isArray(t.read)?words(t.read):undefined,robbed:words(t.robbed),line:words(t.line),pages:counts(t.pages,9),best:n(t.best),safe:n(t.safe),granted:n(t.granted,99),seen:words(t.seen),told:words(t.told),things:rows(t.things,r=>typeof r[0]==='string').slice(0,90).map(r=>[r[0],n(r[1],1000),n(r[2],420),...r.slice(3,6).map(v=>n(v)).filter(Boolean)]),folk:rows(t.folk,kind).slice(0,120).map(r=>[r[0],n(r[1]),n(r[2],7),Number.isInteger(r[3])?r[3]:-1]),costs:rows(t.costs,r=>r.length===3&&r.every(v=>Number.isInteger(v)&&v>=0&&v<1000)),gone:rows(t.gone,kind).slice(0,99).map(r=>[r[0],n(r[1])]),gear:counts(t.gear,2),tiger:words(t.tiger).filter(k=>['claws','mask','bell','lives'].includes(k)),wears:['claws','mask','bell','lives'].includes(t.wears)?t.wears:'',learned:words(t.learned).filter(k=>['fast','strong'].includes(k)),style:['fast','strong'].includes(t.style)?t.style:'',paid:counts(t.paid,99),ideas:Object.fromEntries(Object.entries(t.ideas&&typeof t.ideas==='object'&&!Array.isArray(t.ideas)?t.ideas:{}).filter(([k,v])=>/^[a-z]{1,12}$/.test(k)&&['a','b'].includes(v))),mused:n(t.mused),fewer:Number.isInteger(t.fewer)?t.fewer:-1,twice:Number.isInteger(t.twice)?t.twice:-1}}
// At most this many rodents. When it gets too full, the newest and the rare ones stay, and so does everybody who has a name in the town
const CROWD=120;
function crowd(caught,s){const a=[...caught,...s.rodents],named={};for(const[k]of s.town?.folk||[])named[k]=(named[k]||0)+1;while(a.length>CROWD){const n={};for(const k of a)n[k]=(n[k]||0)+1;const spare=k=>n[k]-(named[k]||0);a.splice(a.lastIndexOf(Object.keys(n).sort((x,y)=>spare(y)-spare(x))[0]),1)}return a}
function tidy(text){let s=null;try{s=JSON.parse(text)}catch{}const list=(a,ok)=>Array.isArray(a)?a.filter(ok):[];const num=v=>Number.isFinite(v)?v:0;return{g:num(s?.g),n:num(s?.n),seen:!!s?.seen,done:list(s?.done,k=>typeof k==='string'),rodents:list(s?.rodents,k=>Object.hasOwn(SPECIES,k)).slice(0,CROWD),town:tidyTown(s?.town),tools:[...new Set(list(s?.tools,k=>typeof k==='string'))],loot:finds(s?.loot),special:['hairball','shadow'].includes(s?.special)?s.special:'',level:['easy','medium','hard'].includes(s?.level)?s.level:'easy'}}
function carried(){try{return tidy(decodeURIComponent(location.hash.split('#save=')[1]||''))}catch{return tidy('')}}
function kept(){let s;try{s=tidy(localStorage.getItem(SAVE))}catch{s=tidy('')}for(const o of[carried(),latest])if(o?.g>s.g)s=o;else if(o?.g===s.g)s={g:s.g,n:Math.max(s.n,o.n),seen:s.seen||o.seen,done:[...new Set([...s.done,...o.done])],rodents:o.n>s.n?o.rodents:s.rodents,town:o.n>s.n?o.town:s.town,tools:[...new Set([...s.tools,...o.tools])],loot:both(s.loot,o.loot),special:(o.n>s.n?o:s).special,level:(o.n>s.n?o:s).level};return s}
// Two lists of finds in one. Playing a level again never pays twice for the same scrap
function both(a,b){const c={...a};for(const k in b)c[k]=[...new Set([...c[k]||[],...b[k]])];return c}
// A mission is won: remember it, and bring the rodents home
function won(id,caught,tools=[],got=[]){const s=kept();store({...s,seen:true,done:[...new Set([...s.done,id])],rodents:crowd(caught,s),tools:[...new Set([...s.tools,...tools])],loot:both(s.loot,got.length?{[id]:got}:{})})}
// The town, after every night and every change. lost: the kinds that were carried off for good, who also leave the list of rodents
// Only the newest town may be written: false if it went on in another tab, or if another game was started, and then nothing is changed
let townAt=0;
function openTown(){const s=kept();townAt=s.town?.r||0;return s}
function keepTown(town,lost=[]){if(DEV)return true;const s=kept();if(s.g!==game||(s.town?.r||0)!==townAt)return false;const rodents=[...s.rodents];for(const k of lost){const i=rodents.lastIndexOf(k);if(i>=0)rodents.splice(i,1)}store({...s,town:{...town,r:++townAt},rodents});return true}
// A tool is kept as soon as it is found, even if the level is lost later
const keepTool=k=>{const s=kept();if(!s.tools.includes(k))store({...s,tools:[...s.tools,k]})};
// Opened from the Dev page: nothing is saved, and the way home leads back there
const DEV=/[?&]dev\b/.test(location.search||'');
function store(s){if(DEV||s.g!==game)return;s.n++;latest=s;try{localStorage.setItem(SAVE,JSON.stringify(s))}catch{}}
// Is there anything to load?
const started=s=>s.seen||s.done.length>0;
function newGame(level='easy'){game=kept().g+1;store({...tidy(''),g:game,level})}
const sawOpening=()=>store({...kept(),seen:true});
const devPage=page=>/^dev\.html|[?&]dev\b/.test(page)?page:page.startsWith('index.html')?'dev.html'+(/scene|intro/.test(location.pathname)?'?tab=scenes':''):page+(page.includes('?')?'&':'?')+'dev';
// A Dev page got here by a link that somebody may have shared, so it never hands on the game that came with it, unless this browser cannot keep one
const canKeep=()=>{try{localStorage.getItem(SAVE);return true}catch{return false}};
const passOn=page=>(DEV?devPage(page.split('#')[0]):page.split('#')[0])+(DEV&&canKeep()?'':started(kept())||kept().g?'#save='+encodeURIComponent(JSON.stringify(kept())):'');
// The speaker button: a tap draws a line through it and turns the sound off. Remembered, so the next page is quiet too
let mute=(()=>{try{return localStorage.getItem(SAVE+'-sound')==='off'}catch{return false}})();
function flipSound(){mute=!mute;try{localStorage.setItem(SAVE+'-sound',mute?'off':'on')}catch{}speakers()}
addEventListener('click',e=>{const a=e.target.closest?.('a[href*=".html"]:not([href^="concepts/"])');if(a)a.href=passOn(a.getAttribute('href'))},true);
game=kept().g;addEventListener('pageshow',e=>{if(e.persisted&&kept().g!==game)location.reload()});
// A save that came along with a link is kept here too, so the front page can load it next time. Once it is safe here it leaves the address, so that sharing the link does not share the game
{const s=kept();if(started(s)||s.g)try{if(!DEV)localStorage.setItem(SAVE,JSON.stringify(s));if(location.hash&&localStorage.getItem(SAVE)===JSON.stringify(s))history.replaceState(null,'',location.pathname+location.search)}catch{}}
