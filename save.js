// What has been done so far, kept in this browser. seen: the opening was watched or skipped. done: ids of finished missions. rodents: the kinds caught. tools: found in Grandpa's Shop.
// n: goes up with every save, so the newest list of rodents wins
// Some browsers keep a separate store for every local file, or none at all, so links between pages carry it too
"use strict";
const SAVE='rodent-utopia';let latest=null;
function tidy(text){let s=null;try{s=JSON.parse(text)}catch{}const list=(a,ok)=>Array.isArray(a)?a.filter(ok):[];return{n:Number.isFinite(s?.n)?s.n:0,seen:!!s?.seen,done:list(s?.done,k=>typeof k==='string'),rodents:list(s?.rodents,k=>SPECIES[k]).slice(0,40),tools:[...new Set(list(s?.tools,k=>typeof k==='string'))]}}
function carried(){try{return tidy(decodeURIComponent(location.hash.split('#save=')[1]||''))}catch{return tidy('')}}
function kept(){let s;try{s=tidy(localStorage.getItem(SAVE))}catch{s=tidy('')}for(const o of[carried(),latest])if(o)s={n:Math.max(s.n,o.n),seen:s.seen||o.seen,done:[...new Set([...s.done,...o.done])],rodents:o.n>s.n?o.rodents:s.rodents,tools:[...new Set([...s.tools,...o.tools])]};return s}
// A mission is won: remember it, and bring the rodents home
function won(id,caught,tools=[]){const s=kept();store({...s,seen:true,done:[...new Set([...s.done,id])],rodents:[...caught,...s.rodents].slice(0,40),tools:[...new Set([...s.tools,...tools])]})}
// A tool is kept as soon as it is found, even if the level is lost later
const keepTool=k=>{const s=kept();if(!s.tools.includes(k))store({...s,tools:[...s.tools,k]})};
function store(s){s.n++;latest=s;try{localStorage.setItem(SAVE,JSON.stringify(s))}catch{}}
const sawOpening=()=>store({...kept(),seen:true});
const passOn=page=>page.split('#')[0]+(kept().seen||kept().done.length?'#save='+encodeURIComponent(JSON.stringify(kept())):'');
addEventListener('click',e=>{const a=e.target.closest?.('a[href*=".html"]');if(a)a.href=passOn(a.getAttribute('href'))},true);
