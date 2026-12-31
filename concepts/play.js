// The picker, and the page around whichever mock-up is being played
"use strict";
const $=i=>document.getElementById(i),VOTES='rodent-utopia-votes';
const votes=()=>{try{return JSON.parse(localStorage.getItem(VOTES))||{}}catch{return{}}};
let M=null,S=null,id='',held=true,last=0,lag=0,quiet=false,ac=null,out=null,shown='',clock=0;const cv=$('stage'),cx=cv.getContext('2d');
function snd(k){if(quiet)return;try{if(!ac){ac=new AudioContext;out=master(ac)}const t=ac.currentTime+.01;({good:()=>[67,72,76].forEach((n,i)=>pluck(ac,out,t+i*.07,n,.06)),bad:()=>[58,53].forEach((n,i)=>pluck(ac,out,t+i*.12,n,.08)),tap:()=>pluck(ac,out,t,72,.04,.12),pop:()=>pluck(ac,out,t,79,.045,.14),hit:()=>noise(ac,out,t,.09,{v:.12,f:500}),boing:()=>tone(ac,out,t,190,.22,{v:.07,to:520}),whistle:()=>tone(ac,out,t,900,.3,{type:'sine',v:.05,to:1500})})[k]?.()}catch{}}
// Plays recordings one after another
let voice=null;const hush=()=>{voice?.pause();voice=null},aloud=list=>{hush();const c=typeof MAYOR_SAYS==='object'&&!quiet&&!document.hidden&&MAYOR_SAYS[list?.[0]];if(!c)return;const a=voice=new Audio('data:audio/mpeg;base64,'+c.mp3);a.onended=()=>{if(voice===a)aloud(list.slice(1))};a.play().catch(()=>{})};addEventListener('visibilitychange',()=>{if(document.hidden)hush()});
function sheet(h,body,btns,says){held=true;aloud(says);$('sh').textContent=h;$('sb').innerHTML=body;$('sbtn').innerHTML=btns.map(([k,l,m])=>`<button data-s="${k}"${m?' class="main"':''}>${l}</button>`).join('');$('sheet').hidden=false;$('sbtn').firstElementChild.focus({preventScroll:true})}
const howTo=()=>sheet(M.n,`<ul>${M.how.map(h=>`<li>${h}</li>`).join('')}</ul>`,[['go','Play',1]]);
function start(k){id=k;M=MOCK[k];S=M.make(dice(Date.now()|0));shown='';$('pick').hidden=true;$('game').hidden=false;cv.setAttribute('aria-label',M.n);location.hash=k;howTo()}
function leave(){hush();M=null;history.replaceState(null,'',location.pathname);$('game').hidden=true;$('pick').hidden=false;pick()}
function ended(){const o=S.over;snd(o.won?'good':'bad');sheet(o.won?'You did it!':'Not this time',`<p>${o.text}</p><p>Should this be in the game?</p>`,[['Love it','Love it'],['Maybe','Maybe'],['No','No'],['again','Play again',1]])}
$('sbtn').onclick=e=>{const k=e.target.closest('button')?.dataset.s;if(!k)return;hush();if(k==='go'){$('sheet').hidden=true;held=false;snd('tap');return}if(k==='again'){start(id);return}if(S.talk){$('sheet').hidden=true;held=false;snd('tap');M.press(S,k);return}const v=votes();v[id]=k;try{localStorage.setItem(VOTES,JSON.stringify(v))}catch{}leave()};
$('back').onclick=leave;$('again').onclick=()=>start(id);$('ask').onclick=howTo;$('mute').onclick=()=>{quiet=!quiet;if(quiet)hush();speakers(quiet)};speakers(quiet);
// After a mouse click or a tap, the space bar goes back to the game
$('game').addEventListener('click',e=>{if(e.detail&&$('sheet').hidden)document.activeElement?.blur()});
$('acts2').onclick=e=>{const b=e.target.closest('button');if(b&&!held)M.press(S,b.dataset.k)};
// A mock-up can show more than 960 by 540: view=[left,top,width,height], also 16 by 9
const viewOf=m=>m.view||[0,0,960,540],aim=(c,m,k)=>{const[x,y,w]=viewOf(m),z=k*960/w;c.setTransform(z,0,0,z,-x*z,-y*z)};
const spot=e=>{const r=cv.getBoundingClientRect(),[x,y,w,h]=viewOf(M);return[x+(e.clientX-r.left)/r.width*w,y+(e.clientY-r.top)/r.height*h]};
// Only the first finger counts, until it lifts
let finger=null;cv.onpointerdown=e=>{if(held||finger!==null)return;finger=e.pointerId;try{cv.setPointerCapture(e.pointerId)}catch{}M.down(S,...spot(e))};cv.onpointermove=e=>{if(!held&&(finger===null||finger===e.pointerId))M.move(S,...spot(e))};
const lift=off=>e=>{if(finger!==e.pointerId)return;finger=null;if(M)off&&M.cancel?M.cancel(S):M.up(S,...spot(e))};cv.onpointerup=lift(0);cv.onpointercancel=lift(1);
const key=d=>e=>{if(!M?.key||held&&d||e.repeat)return;const k=e.key.toLowerCase();if(/^arrow| /.test(k)&&e.target.tagName!=='BUTTON'||/^arrow/.test(k))e.preventDefault();if(k===' '&&e.target.tagName==='BUTTON')return;M.key(S,k,d)};addEventListener('keydown',key(true));addEventListener('keyup',key(false));addEventListener('blur',()=>{if(S?.keys)S.keys={}});
function fit(c,w){const n=Math.min(1920,Math.round(w*Math.min(devicePixelRatio||1,2)))||960;if(c.width!==n){c.width=n;c.height=Math.round(n*9/16)}return n/960}
// Either a line of words, or boxes: [icon, number, what it is, small words]
let told='';const badge=k=>`<img alt="" src="${shot('badge-'+k,48,40,c=>{if(k==='mouse')put(c,22,37,.66,c=>drawRodent(c,'mouse',{t:0}));else thing(c,k,24,{food:36,book:39,metal:37}[k]||38,{food:1.35,book:1.35,metal:1.45}[k]||1)})}">`;
function showStatus(a){const j=JSON.stringify(a);if(j===told)return;told=j;const e=$('status'),many=Array.isArray(a);e.classList.toggle('boxes',many);if(!many){e.textContent=a;return}e.innerHTML=a.map(([k,n,what,more])=>`<span${what?` title="${what}"`:''}>${k?badge(k):''}<b>${n}</b>${what?`<i class="said"> ${what}</i>`:''}${more?`<small>${more}</small>`:''}</span>`).join('')}
function frame(ms){const now=ms/1000,dt=Math.min(.1,now-last);last=now;requestAnimationFrame(frame);if(!M)return;
  if(!held){clock+=dt;lag+=dt;while(lag>=1/60&&!S.over){lag-=1/60;M.step(S,1/60)}if(S.over)lag=0;if(S.msgT>0&&(S.msgT-=dt)<=0)S.msg=''}
  new Set(S.snd||[]).forEach(snd);S.snd=[];const k=fit(cv,cv.getBoundingClientRect().width);aim(cx,M,k);M.draw(cx,S,clock);
  showStatus(M.status(S));if($('tip').textContent!==(S.msg||''))$('tip').textContent=S.msg||'';
  const b=M.buttons(S),j=JSON.stringify(b);if(j!==shown){shown=j;const f=document.activeElement?.dataset?.k;$('acts2').innerHTML=b.map(([k,l,on,off])=>`<button data-k="${k}"${on?' class="on"':''}${off?' disabled':''}>${l}</button>`).join('');if(f)$('acts2').querySelector(`[data-k="${f}"]`)?.focus({preventScroll:true})}
  if(S.over&&!held)ended();else if(S.talk&&!held)sheet(...S.talk)}
function pick(){const v=votes();$('cards').innerHTML=Object.entries(MOCK).map(([k,m],i)=>`<button class="mock" data-m="${k}"><canvas></canvas><div><b>${i+1}. ${m.n}</b>${m.like}<i>${m.asks}</i>${v[k]?`<em>${v[k]}</em>`:''}</div></button>`).join('');for(const b of $('cards').children){const m=MOCK[b.dataset.m],c=b.querySelector('canvas'),s=fit(c,320),x=c.getContext('2d');aim(x,m,s);m.draw(x,m.make(dice(3)),1)}}
$('cards').onclick=e=>{const b=e.target.closest('.mock');if(b)start(b.dataset.m)};
(document.fonts?.load('800 20px Grandstander')||Promise.resolve()).catch(()=>{}).finally(()=>{pick();const k=location.hash.slice(1);if(Object.hasOwn(MOCK,k))start(k);requestAnimationFrame(frame)});
