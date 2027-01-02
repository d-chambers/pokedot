// How Rodent Town looks. LOOK.fit works out where the floor lies on the screen, LOOK.draw paints one moment of it.
// Held sideways, the barn door is on the right. Held upright, the same floor is turned, and the door is at the bottom.
"use strict";
const LOOK=(()=>{
const T=TOWN.T,{L,D}=TOWN,put=(c,x,y,s,f,dir=1)=>{c.save();c.translate(x,y);c.scale(s*dir,s);f(c);c.restore()},glide=k=>k*k*(3-2*k),part=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
function txt(c,s,x,y,size=16,col=INK,halo,al='center'){c.font=`800 ${size}px Grandstander,Figtree,sans-serif`;c.textAlign=al;c.textBaseline='middle';if(halo){c.strokeStyle=halo;c.lineWidth=size*.28;c.lineJoin='round';c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)}
const shadow=(c,x,y,r)=>el(c,x,y,r,r*.28,'#2b1d3338',null);
// ---------- Moving pictures ----------
// Drawing a rodent line by line takes a phone a while, and there are dozens of them. So every pose is only drawn once, and then stamped, as often as it is needed.
// key: what it is. P: after how many seconds it starts again, and n: how many pictures that is. box: left, top, width and height around its feet. Only on the big canvas, and in the size it has there
let reels={},reelSize=0;const DPR=c=>{const m=c.getTransform();return Math.hypot(m.a,m.b)},onStage=c=>c.canvas.id==='stage',sheet=(s,[x,y,w,h])=>{const v=document.createElement('canvas');v.width=Math.ceil(w*s);v.height=Math.ceil(h*s);const g=v.getContext('2d');g.setTransform(s,0,0,s,-x*s,-y*s);return[v,g]};
function film(c,key,P,n,box,t,f,lit){if(!onStage(c)){f(c,t);return}const s=Math.max(.25,Math.ceil(DPR(c)*5)/5),i=still.matches?0:Math.floor((t%P+P)%P/P*n)%n,id=`${key}|${s}|${still.matches?'still':i}`;let v=reels[id];if(!v){const[q,g]=sheet(s,box);reelSize+=q.width*q.height*4;// Never more than 64 MB of them
    if(reelSize>64e6){reels={};reelSize=q.width*q.height*4}f(g,i/n*P);v=reels[id]=q}
  c.drawImage(v,box[0],box[1],v.width/s,v.height/s);if(lit){c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=lit;c.drawImage(v,box[0],box[1],v.width/s,v.height/s);c.restore()}}
// Somebody who is only here once: drawn again twelve times a second, not sixty
const lives={};function live(c,key,box,t,f){if(!onStage(c)){f(c);return}const s=Math.ceil(DPR(c)*5)/5,now=Math.floor(t*12+key.length*.37);let q=lives[key];if(!q||q.s!==s){const[v,g]=sheet(s,box);q=lives[key]={v,g,s}}if(q.at!==now){q.at=now;q.g.clearRect(...box);q.g.save();f(q.g);q.g.restore()}c.drawImage(q.v,box[0],box[1],q.v.width/s,q.v.height/s)}
// ---------- Hats: a nightcap, and cat ears for whoever works a slingshot ----------
HATS.night=c=>{curve(c,'M-14 3C-13-13 4-24 17-15C21-12 26-5 28 4C21 0 18-4 13-3Q14 0 14 4Z','#7fa7d8');for(const[a,b,x,y]of[[-6,-11,-3,3],[4,-16,6,2]])curve(c,`M${a} ${b}L${x} ${y}`,null,'#fff8ea',3);curve(c,'M-15 4Q0-2 15 4',null,INK,8);curve(c,'M-15 4Q0-2 15 4',null,'#fff8ea',4);el(c,28,6,4.4,4.4,'#fff8ea',INK,2.2)};
HATS.cat=c=>{curve(c,'M-15 4C-13-9 13-9 15 4',null,INK,7);curve(c,'M-15 4C-13-9 13-9 15 4',null,'#3a3145',3.4);for(const k of[-1,1]){poly(c,[[k*4,-4],[k*13,-23],[k*17,0]],'#3a3145',INK,2.8);poly(c,[[k*8,-5],[k*12.5,-16],[k*14.5,-3]],'#8a7390',null)}};
if(!BUGS.silver)BUGS.silver=(c,t,go)=>{const w=go?wave(t,14,3):0;for(const y of[-9,0,9])curve(c,`M-34-12Q-50 ${-12+y*.6} -62 ${-12+y+w}`,null,INK,3);for(const y of[-6,5])curve(c,`M36-13Q50 ${-14+y*1.4} 60 ${-16+y*2-w}`,null,INK,2.6);for(let i=0;i<4;i++)curve(c,`M${-14+i*13}-6l${i%2?3+w:-3-w} 8`,null,INK,3);curve(c,'M-38-12C-22-28 24-32 40-14C28 0-18 0-38-12Z','#c9d3de');for(const x of[-18,-4,10])curve(c,`M${x}-23Q${x+5}-13 ${x}-3`,null,'#8e9bab',2.4);el(c,29,-16,3,3.4,INK,null)};
// ---------- Little things ----------
const THINGS={
// A cog, a bent nail and a bottle cap
scrap:c=>{c.scale(.82,.82);curve(c,'M-15-3L-5-22L-1-20',null,INK,7);curve(c,'M-15-3L-5-22L-1-20',null,'#c9ced8',3);for(let i=0;i<8;i++){const a=i*TAU/8;rr(c,4+Math.cos(a)*10-3,-9+Math.sin(a)*10-3,6,6,1,'#8fa3b8',INK,2.2)}el(c,4,-9,10,10,'#a9bccf',INK,2.4);el(c,4,-9,3.6,3.6,'#5b6675',INK,2);el(c,-8,-1,6.5,4,'#d9744f',INK,2.2)},
food:c=>{for(const[x,y]of[[-9,-5],[9,-5],[0,-14],[0,-3]])el(c,x,y,8,5.5,'#ffd75e',INK,2.4,.5)},
book:c=>{rr(c,-10,-26,20,26,3,'#3f7fb0',INK,2.6);curve(c,'M-5-19H5M-5-13H5',null,'#fff8ea',2.6)},
note:c=>{curve(c,'M0 0V-20L12-24V-5',null,INK,3.4);el(c,-4,0,5,4,'#ffe07a',INK,2.4);el(c,8,-4,5,4,'#ffe07a',INK,2.4)},
egg:c=>el(c,0,-15,15,18,'#fff4e0',INK,3),
acorn:c=>{el(c,0,-6,7,8,'#c98d4c',INK,2.6);curve(c,'M-9-9C-8-18 8-18 9-9Z','#7a4a2a',INK,2.6)},
hoe:c=>{curve(c,'M-4 2L10-34',null,INK,6);curve(c,'M-4 2L10-34',null,'#c98d4c',3);poly(c,[[-10,-2],[4,-2],[0,8],[-12,7]],'#b9c4d0',INK,2.4)}};
const thing=(c,k,x,y,s=1)=>put(c,x,y,s,THINGS[k]);
const cap=(c,x,y)=>{el(c,x,y-14,12,15,'#b9c4d0',INK,3);el(c,x,y-14,5.4,7,'#e3eaf0',INK,2.2)};
const stick=(c,x,y,i=0)=>{curve(c,`M${x} ${y}l${i%2?2:-2}-30`,null,INK,10);curve(c,`M${x} ${y}l${i%2?2:-2}-30`,null,i%2?'#c98d4c':'#a9683f',5)};
const JUNK={
// A spoon on a frame, and somebody who pulls it back
cata(c,o){const k=o.wait>0?Math.max(0,1-o.wait/T.cata.rest):1,a=k<.12?.9:.9-1.75*Math.min(1,(k-.12)*1.5);put(c,-30,3,.62,c=>mate(c,{k:'rat'},{t:o.t||0,hat:'cat'}));rr(c,-22,-13,54,11,4,'#8a5232',INK,3.4);for(const x of[-13,23])el(c,x,-1,8,8,'#c98d4c',INK,3);curve(c,'M4-10L10-34L18-10',null,INK,9);curve(c,'M4-10L10-34L18-10',null,'#a9683f',4.4);c.save();c.translate(10,-27);c.rotate(a);curve(c,'M0 8V-25',null,INK,8);curve(c,'M0 8V-25',null,'#c98d4c',4);el(c,0,-29,10,7,'#b9c4d0',INK,3);if(k>.45)for(const[x,y]of[[-5,-32],[5,-32],[0,-38]])put(c,x,y,.55,THINGS.acorn);c.restore()},
fence:c=>{curve(c,'M-36-14H36',null,INK,8);curve(c,'M-36-14H36',null,'#dba866',3.6);for(let i=0;i<5;i++)stick(c,-32+i*16,4,i)},
// A forked stick with a rubber band, and a mouse who means it. o.wait: seconds until the next acorn
sling(c,o){const k=o.wait>0?Math.max(0,1-o.wait/T.sling.rest):1,pull=-6-16*k,ready=k>.35;put(c,-25,3,.62,c=>mate(c,{k:'mouse'},{t:o.t||0,hat:'cat'}));curve(c,'M12 4V-16',null,INK,12);curve(c,'M12 4V-16C12-26 2-28 1-40M12-16C12-26 22-28 23-40',null,INK,12);curve(c,'M12 4V-16C12-26 2-28 1-40M12-16C12-26 22-28 23-40',null,'#a9683f',6.4);curve(c,`M1-38L${pull}-24L23-38`,null,INK,5.4);curve(c,`M1-38L${pull}-24L23-38`,null,'#e0435e',2.8);if(ready)put(c,pull-1,-19,.8,THINGS.acorn);el(c,pull+1,-20,4.4,4,'#f3b3ac',INK,2.2)},
spring(c,o){const h=o.on>0?16:o.wait>0?20+16*(1-Math.min(1,o.wait/6)):36;rr(c,-34,-5,68,8,3,'#8a5232',INK,3);for(const x of[-18,18])for(let i=0;i<3;i++){el(c,x,-6-i*h/3.2,11,4,null,INK,5.4);el(c,x,-6-i*h/3.2,11,4,null,'#cfd8e2',2.4)}curve(c,`M-38 ${-h-2}Q0 ${-h+(o.on>0?9:3)} 38 ${-h-2}V${-h-14}Q0 ${-h-(o.on>0?3:12)} -38 ${-h-14}Z`,'#f3d9b1',INK,3.2);for(const x of[-22,0,22])curve(c,`M${x} ${-h-15}v11`,null,'#e58c9a',4)},
hose:c=>{for(const r of[24,15])el(c,-6,-16,r,r*.7,null,INK,10);for(const r of[24,15])el(c,-6,-16,r,r*.7,null,'#4f9a58',5.4);curve(c,'M12-14C22-16 24-8 34-9',null,INK,12);curve(c,'M12-14C22-16 24-8 34-9',null,'#ffc933',6.4)},
horn(c,o){const s=o.song>0?wave(o.t,16,.045):0;c.scale(1+s,1-s);rr(c,-26,-20,52,20,4,'#c98d4c',INK,3.4);el(c,0,-21,23,7,'#2b1d33',INK,2.6);el(c,0,-21,7,2.6,'#e0435e',null);curve(c,'M-12-22C-20-46-6-54 8-52L36-74C46-64 46-40 38-32L10-44C2-44-4-38-4-24Z','#ffc933',INK,3.4);el(c,37,-53,8,21,'#e9a020',INK,3.2,.05)},
caps:c=>{for(let i=0;i<4;i++)cap(c,-33+i*22,4)}};
// Three rows of vegetables. They grow while the town sleeps
const garden=(c,t=0)=>{rr(c,-36,-22,72,36,7,'#8a5b3a',INK,3.2);for(let r=0;r<3;r++){const y=-13+r*11;curve(c,`M-30 ${y+3}H30`,null,'#6d4429',5);for(let i=0;i<4;i++){const x=-24+i*16,w=wave(t+i+r,1.6,1.2);if(r===1){el(c,x,y-2,6.4,5.4,'#8fce5d',INK,2.2);curve(c,`M${x-3} ${y-3}q3-3 6 0`,null,'#dff3b0',1.6)}else{poly(c,[[x-3.6,y-3],[x+3.6,y-3],[x,y+5]],'#ff9a3c',INK,2);curve(c,`M${x} ${y-3}l${-4+w}-7M${x} ${y-3}l${w}-9M${x} ${y-3}l${4+w}-7`,null,INK,4);curve(c,`M${x} ${y-3}l${-4+w}-7M${x} ${y-3}l${w}-9M${x} ${y-3}l${4+w}-7`,null,'#6cb24a',2)}}}};
// ---------- Where the floor lies. All in real screen pixels ----------
const V={w:0,h:0,dpr:1,tall:false,z:1,kx:1,ky:1,ox:0,oy:0,band:0,night:0};
let old={};const keepPics={};
function fit(w,h,dpr,safe={l:0,r:0,b:0,t:0}){const tall=h>w*1.05,same=V.w===w&&V.h===h;Object.assign(V,{w,h,dpr,tall,safe});
  if(tall){V.band=Math.max(104,Math.min(170,h*.15))+safe.t;V.side=10;V.grass=Math.max(92,h*.12)+safe.b;V.kx=(h-V.band-V.grass-18)/L;V.ky=(w-V.side*2)/D;V.ox=V.side;V.oy=V.band+18}
  else{V.band=Math.max(64,Math.min(150,h*.2));V.side=Math.max(24,safe.l+16);V.grass=Math.max(58,w*.066)+safe.r;V.kx=(w-V.side-V.grass)/L;V.ky=(h-V.band-16-safe.b)/D;V.ox=V.side;V.oy=V.band+8}
  V.z=Math.min(V.kx*(tall?1.2:1.04),V.ky*(tall?1:1.02))*(Math.min(w,h)<480?1.06:1);for(const k in keepPics)delete keepPics[k];for(const k in lives)delete lives[k];reels={};reelSize=0;if(!same)old={}}
const at=(x,y)=>V.tall?[V.ox+y*V.ky,V.oy+x*V.kx]:[V.ox+x*V.kx,V.oy+y*V.ky],from=(X,Y)=>V.tall?[(Y-V.oy)/V.kx,(X-V.ox)/V.ky]:[(X-V.ox)/V.kx,(Y-V.oy)/V.ky];
// How far a distance on the floor reaches on the screen, sideways and up
const span=r=>V.tall?[r*V.ky,r*V.kx]:[r*V.kx,r*V.ky];
// A picture that never changes is drawn once and kept. ax, ay = how far left of and above its foot it reaches
function pic(c,key,x,y,ax,ay,w,h,f){let p=keepPics[key];if(!p){const q=V.z*V.dpr;p=keepPics[key]=document.createElement('canvas');p.width=Math.ceil(w*q);p.height=Math.ceil(h*q);const g=p.getContext('2d');g.scale(q,q);g.translate(ax,ay);f(g)}c.drawImage(p,x-ax*V.z,y-ay*V.z,w*V.z,h*V.z)}
// ---------- The coop itself, by day and by night ----------
// The lawn outside, seen through the barn door
const lawnAt=()=>V.tall?V.oy+L*V.kx+4:V.ox+L*V.kx+4;
function lawn(c,band,night){const e=lawnAt(),w=V.w,h=V.h,g=night?'#3f6b45':'#7fb547',dk=night?'#315639':'#5f9a35',lt=night?'#4c7d50':'#94c95a',tuft=(x,y,s,a,b)=>{curve(c,`M${x-9*s} ${y}Q${x-9*s} ${y-9*s} ${x-13*s} ${y-14*s}Q${x-4*s} ${y-11*s} ${x-3*s} ${y-5*s}Q${x-2*s} ${y-14*s} ${x+2*s} ${y-20*s}Q${x+4*s} ${y-12*s} ${x+3*s} ${y-5*s}Q${x+6*s} ${y-11*s} ${x+14*s} ${y-13*s}Q${x+9*s} ${y-8*s} ${x+9*s} ${y}Z`,a,b,2.4)};
  c.fillStyle=g;if(V.tall)c.fillRect(-6,e,w+12,h-e+6);else c.fillRect(e,band,w-e+6,h-band+6);
  for(let i=0;i<9;i++){const u=(i*61.8+20)%100/100,v=(i*37.7+30)%100/100;el(c,V.tall?u*w:e+30+v*(w-e),V.tall?e+34+v*(h-e):band+u*(h-band),V.tall?46:26,V.tall?12:17,lt,null)}
  const long=V.tall?w:h-band,n=Math.ceil(long/46);for(let i=0;i<=n;i++){const q=i*46+(i*29)%17,s=.8+(i*37)%10/22;V.tall?tuft(q,e+11,s,g,INK):q>24&&tuft(e+13+(i*13)%7,band+q,s,g,INK)}
  for(let i=0;i<16;i++){const u=(i*61.8)%100/100,v=(i*37.7)%100/100,x=V.tall?u*w:e+34+v*Math.max(10,w-e-40),y=V.tall?e+30+v*(h-e-30):band+24+u*(h-band);curve(c,`M${x} ${y}q-1-5-4-8m4 8q0-6 1-10m-1 10q2-5 6-7`,null,dk,2)}
  for(let i=0;i<5;i++){const u=(i*47.3+12)%100/100,v=(i*31.9+40)%100/100,x=V.tall?u*w:e+26+v*Math.max(10,w-e-40),y=V.tall?e+34+v*(h-e-44):band+30+u*(h-band-50);for(let k=0;k<5;k++)el(c,x+Math.cos(k*1.257)*3.4,y+Math.sin(k*1.257)*3.4,2.4,2.4,night?'#9fb0c0':'#fff8ea',null);el(c,x,y,2,2,'#ffc933',null)}}
// The wall with the barn door in it. Both halves are slid open. u goes along the wall, v from the coop outwards
function doorWall(c,band,night){const tall=V.tall,e=lawnAt()-9,wide=(tall?V.h:V.w)-e+8,a=tall?-8:band,z=tall?V.w+8:V.h+8,[p,q]=TOWN.DOOR.map(y=>at(L,y)[tall?0:1]),wood=night?'#6f4540':'#a5653f',dark=night?'#553230':'#7e4a2f',leaf=night?'#8a3f48':'#c4504a',trim=night?'#b3a59a':'#fff1d8';
  c.save();if(tall)c.transform(1,0,0,1,0,e);else c.transform(0,1,1,0,e,0);
  for(const[u0,u1]of[[a,p],[q,z]]){c.fillStyle=wood;c.fillRect(u0,0,u1-u0,wide);for(let v=22;v<wide;v+=24)curve(c,`M${u0} ${v}H${u1}`,null,dark,2.2);curve(c,`M${u0} 0H${u1}`,null,INK,3.4);
    const x0=u0===a?Math.max(u0+(tall?12:6),p-(q-p)/2):u0+5,x1=u0===a?u1-5:Math.min(u1-(tall?20:14),q+(q-p)/2),h=Math.min(wide-16,56),y=10;rr(c,x0,y,x1-x0,h,3,leaf,INK,3);curve(c,`M${x0+5} ${y+5}L${x1-5} ${y+h-5}M${x0+5} ${y+h-5}L${x1-5} ${y+5}`,null,trim,4.5);rr(c,x0+4,y+4,x1-x0-8,h-8,2,null,trim,4.5)}
  // The two posts, and the sill between them
  curve(c,`M${p} 5H${q}`,null,INK,9);curve(c,`M${p} 5H${q}`,null,night?'#8a684f':'#d9a765',4);for(const u of[p,q])rr(c,u-6,-4,12,wide+8,2,night?'#7d5140':'#c98d4c',INK,3);c.restore()}
const panes=()=>{const n=3,h=V.tall?V.band*.42:V.band*.84,w=h*1.12,o=[];if(V.tall)for(let i=0;i<n;i++)o.push([V.w*(i+.5)/n,V.band-h*.5-10,w,h]);else for(let i=0;i<n;i++)o.push([V.w*.5+(i-(n-1)/2)*(w*1.42),V.band*.48,w,h]);return o};
function room(c,night){const{w,h,band}=V,wood=night?'#6f4540':'#a5653f',dark=night?'#553230':'#7e4a2f',gap=Math.max(26,48*V.z);c.fillStyle=wood;c.fillRect(0,0,w,band);for(let x=gap;x<w;x+=gap)curve(c,`M${x} 0V${band}`,null,dark,2.4);
  c.fillStyle=night?'#a77f55':'#dcab62';c.fillRect(0,band,w,h);for(let i=0;i<110;i++){const x=(i*137.5)%w,y=band+12+(i*89.3)%(h-band);curve(c,`M${x} ${y}l${(8+i%9)*V.z} ${(i%3*4-4)*V.z}`,null,night?i%2?'#b78f61':'#8f6841':i%2?'#f0cb86':'#c08f4a',2.6*V.z)}
  if(!V.tall){c.fillStyle=wood;c.fillRect(0,band,V.side-9,h);curve(c,`M${V.side-9} ${band}V${h}`,null,INK,3);if(V.side>30)curve(c,`M${(V.side-9)/2} ${band}V${h}`,null,dark,2.4)}
  for(const[x,y,a,b]of panes()){if(!night){c.save();c.globalAlpha=.22;const q=V.tall?70:band*1.1;curve(c,`M${x-a/2} ${band+2}H${x+a/2}L${x+a*.2} ${band+q}H${x-a}Z`,'#fff6c9',null);c.restore()}}
  curve(c,`M0 ${band}H${w}`,null,INK,3.4);lawn(c,band,night);doorWall(c,band,night);
  if(night){const g=c.createRadialGradient(w*.45,h*.58,60,w*.45,h*.58,Math.max(w,h)*.62);g.addColorStop(0,'#1d153000');g.addColorStop(1,'#1d153088');c.fillStyle=g;c.fillRect(0,band,w,h-band)}}
// The windows. The moon goes from the first to the last while the night lasts. Now and then somebody looks in
function windows(c,S,t,o){const P=panes(),night=o.dark,n=S.nights;P.forEach(([x,y,w,h],i)=>{rr(c,x-w/2-6,y-h/2-5,w+12,h+10,5,'#8a5232',INK,3);c.save();c.beginPath();c.rect(x-w/2,y-h/2,w,h);c.clip();const sky=c.createLinearGradient(0,y-h/2,0,y+h/2);sky.addColorStop(0,night>.5?'#1f2760':'#8fd0ee');sky.addColorStop(1,night>.5?'#3a4590':'#dff3ef');c.fillStyle=sky;c.fillRect(x-w/2,y-h/2,w,h);
    if(night>.5){for(let k=0;k<6;k++)el(c,x-w/2+(k*31+i*17)%72/72*w,y-h/2+4+(k*13+i*7)%36/60*h,1.4,1.4,'#fff8ea',null);const a=P[0][0]-w*.3,b=P.at(-1)[0]+w*.3,m=a+(b-a)*o.clock,my=y-h*.12-Math.sin(o.clock*Math.PI)*h*.14;el(c,m,my,h*.17,h*.17,'#fff1b8',null);el(c,m+h*.08,my-h*.05,h*.145,h*.145,'#27306b',null)}
    else for(const[a,b,z]of[[0,20,11],[13,16,13],[27,21,10]]){const q=(i*37+t*3)%130-22;el(c,x-w/2+(q+a)*w/86,y-h/2+b*h/58,z*w/86,z*.75*w/86,'#fff',null)}
    el(c,x-w*.24,y+h*.52,w*.56,h*.28,night>.5?'#31533c':'#7fb547',null);el(c,x+w*.4,y+h*.55,w*.46,h*.24,night>.5?'#284633':'#6aa13c',null);
    // By day Dot looks in, a different window every time
    if(night<.3&&!S.party){const u=t/15,k=u%1,up=still.matches?1:glide(Math.min(1,part(k,.02,.1),1-part(k,.86,.94)));if(dotAt(t)===i&&up>0)put(c,x+w*.06,y+h*(.62+.75*(1-up)),h/190,c=>sitCat(c,polkadot({eye:{iris:'#b5e0a4',w:13.5,h:15.5,pupil:.55,pupilH:.76,up:-.2,look:wave(t,.7,.5),lid:t%4.3<.13||o.purr>t?.98:0}}),t))}
    // A black cat who is not Dot. Tap the window, and he is suddenly not there. In the end it is Ivy, and she is only visiting
    if(S.party&&i===P.length-1)put(c,x,y+h*.62,h/250,c=>{c.translate(0,20);CAST.ivy.draw(c,t)});
    else if(night>.5&&n>2&&!S.done.includes('garden')&&i===o.eyes)put(c,x,y+h/2,h/58,c=>{curve(c,'M-22 0C-24-20-20-26-19-40L-8-29H8L19-40C20-26 24-20 22 0Z','#171022',null);if(still.matches||t%5.3>.18)for(const k of[-8,8]){el(c,k,-18,4.8,4.2,'#ffd83d',null);el(c,k,-18,1.3,3.6,'#171022',null)}});
    c.restore();for(const[q,b]of[[INK,6],['#8a5232',3]])curve(c,`M${x} ${y-h/2}V${y+h/2}M${x-w/2} ${y}H${x+w/2}`,null,q,b*Math.min(1,h/56));rr(c,x-w/2,y-h/2,w,h,2,null,INK,2.6);rr(c,x-w/2-9,y+h/2+3,w+18,7,3,'#a9683f',INK,2.6)})
  for(const[p,x,y,s]of portraits(S))put(c,x,y,s,c=>{curve(c,'M-9-34L0-44L9-34',null,INK,2.4);rr(c,-15,-34,30,34,3,'#ffc933',INK,3);rr(c,-10.5,-29.5,21,25,2,'#cfe6ef',INK,2);c.save();c.beginPath();c.rect(-10,-29,20,24);c.clip();put(c,-5,-3,.42,c=>drawRodent(c,p.k,{}));c.restore()})}
// Everybody who was carried off has a small portrait on the wall, next to the windows, or between them on an upright phone. [who, x, y, size]
function portraits(S){if(V.tall)return S.gone.slice(-4).map((p,i)=>[p,V.w*[.29,.375,.625,.71][i],V.band-14,.72]);const s=Math.max(.8,V.band/115),P=panes()[2],x0=P[0]+P[2]/2+30*s,room=V.w-(V.safe.r+168)-x0,n=Math.max(1,Math.min(6,Math.floor(room/(34*s))+1));return S.gone.slice(-n).map((p,i)=>[p,x0+i*34*s,V.band-13*s,s])}
const portraitAt=(S,X,Y)=>portraits(S).find(([,x,y,s])=>Math.abs(X-x)<Math.max(17*s,18)&&Y>y-46*s&&Y<y+8)?.[0];
// ---------- Buildings and the people who came with them ----------
const glow=(c,x,y,r,a)=>{if(a<=0)return;let p=keepPics.glow;if(!p){p=keepPics.glow=document.createElement('canvas');p.width=p.height=128;const g=p.getContext('2d'),q=g.createRadialGradient(64,64,4,64,64,64);q.addColorStop(0,'#ffd97a99');q.addColorStop(1,'#ffd97a00');g.fillStyle=q;g.fillRect(0,0,128,128)}c.globalAlpha=a;c.drawImage(p,x-r,y-r*.72,r*2,r*1.44);c.globalAlpha=1};
const bart=(c,k,s,x,y,o={})=>pic(c,k+s,x,y,84*s+8,150*s,168*s+16,210*s,c=>{c.scale(s,s);BART[k](c,{t:0,lv:1,...o})});
const pile=(c,x,y,n)=>{const z=V.z;n=Math.min(n,45);let row=0,i=0,wide=9;while(i<n&&wide>0){for(let q=0;q<wide&&i<n;q++,i++)el(c,x+(q-(wide-1)/2)*10*z+(row%2)*2,y-row*7.4*z,6.6*z,4.7*z,'#ffd75e',INK,1.7*z,.5);row++;wide-=2-(row%2)}};
// A straw beehive on a stool, a cheese cellar with a hill on top, a bell between two posts, and two things that are only nice
const bee=(c,x,y,s,t)=>put(c,x,y,s,c=>{const w=still.matches?0:wave(t,40,.5);el(c,-2,-9,5,3.4,'#eaf7ff',INK,1.6,-.7+w);el(c,4,-9,5,3.4,'#eaf7ff',INK,1.6,.7-w);el(c,0,-3,8,5.6,'#ffc933',INK,2);curve(c,'M-2-8V2M3-8V2',null,INK,2.2)});
const hive=(c,t=0)=>{for(const x of[-15,15])curve(c,`M${x} 2V-12`,null,INK,7);rr(c,-25,-16,50,8,3,'#a9683f',INK,3);for(const[y,w]of[[-21,23],[-32,24],[-43,20],[-53,13]]){rr(c,-w,y-7,w*2,13,6.5,'#f0b93a',INK,3);curve(c,`M${-w+7} ${y-2}H${w-10}`,null,'#ffe28a',2.4)}el(c,0,-27,6.5,6.5,'#4d2d22',INK,2.4);for(let i=0;i<3;i++){const a=(still.matches?0:t*1.3)+i*2.1;bee(c,Math.cos(a)*34,-36+Math.sin(a*1.7)*17,.72,t+i)}};
// The scrappers' den: a tin roof over a hole in the ground, and what they found last night
const scrapDen=c=>{curve(c,'M-40 8C-40-22-22-36 0-36S40-22 40 8Z','#a9683f',INK,3.4);curve(c,'M-20 8V-8C-20-26 20-26 20-8V8Z','#3a2433',INK,3);poly(c,[[-46,-20],[-4,-46],[46,-26],[42,-16],[-2,-34],[-42,-10]],'#a9bccf',INK,3.4);for(const x of[-24,-8,12,28])curve(c,`M${x} ${x<0?-29:-35}l3 9`,null,'#6f8398',2.2);for(const[x,y,z]of[[32,8,.8],[46,9,.62],[39,-3,.6]])thing(c,'scrap',x,y,z);curve(c,'M-36 8V-6',null,INK,6);curve(c,'M-36 8V-6',null,'#c98d4c',3);rr(c,-50,-18,28,14,2,'#e8c98a',INK,2.6);curve(c,'M-45-11h18m-5-4l5 4l-5 4',null,INK,2.2)};
const cellar=c=>{curve(c,'M-46 6C-44-34-20-50 2-50S44-34 46 6Z','#7fb547',INK,3.4);for(const[x,y]of[[-26,-26],[22,-34],[33,-14]])curve(c,`M${x} ${y}q-1-5-4-7m4 7q1-5 4-6`,null,'#4f8a2f',2.2);curve(c,'M-19 6V-17C-19-36 21-36 21-17V6Z','#8a5232',INK,3.4);curve(c,'M-9-28V5M1-30V5M11-28V5',null,'#6a3c24',2.4);el(c,14,-10,2.6,2.6,'#ffc933',INK,1.8);poly(c,[[-44,8],[-22,8],[-22,-6]],'#ffd75e',INK,2.8);el(c,-28,3,2.6,2.2,'#e0a020',null);el(c,-34,5.4,1.8,1.4,'#e0a020',null)};
const belfry=(c,sway=0)=>{for(const x of[-18,18]){curve(c,`M${x} 4V-60`,null,INK,10);curve(c,`M${x} 4V-60`,null,'#a06d40',5)}curve(c,'M-20-12H20',null,INK,7);curve(c,'M-20-12H20',null,'#c98d4c',3);c.save();c.translate(0,-58);c.rotate(sway);el(c,0,29,4.4,4.4,'#8a5232',INK,2.2);curve(c,'M-14 25C-9 20-11 3 0 3S9 20 14 25Z','#ffc933',INK,3);curve(c,'M-5 19C-4 12-4 9-2 8',null,'#fff1b8',2.6);c.restore();poly(c,[[-31,-56],[0,-82],[31,-56]],'#d9415d',INK,3.4)};
// The Gear Shop: a striped roof, and a net and a boot over the counter
const gearShop=c=>{rr(c,-40,-58,80,62,4,'#6a4a3a',INK,3.4);for(const x of[-40,40])rr(c,x-4,-60,8,64,2,'#a06d40',INK,3);for(let i=0;i<6;i++)curve(c,`M${-48+i*16} -76H${-32+i*16}V-58Q${-40+i*16} -49 ${-48+i*16} -58Z`,i%2?'#fff8ea':'#3f9f8f',INK,2.6);put(c,-14,-80,.4,c=>GEARPIC.net(c,1));put(c,17,-78,.5,c=>GEARPIC.boots(c,1))};
// What is for sale there. lv = 1, or 2 for the better one
const GEARPIC={
net:(c,lv)=>{c.save();c.rotate(-.75);c.scale(.8+lv*.1,.8+lv*.1);c.translate(-28,6);curve(c,'M50-3C45-34 62-52 79-50C97-48 107-26 102-3Q76-14 50-3Z','#ffffffaa',INK,2.4);for(const q of['M56-10L90-46','M73-10L101-34','M55-32L76-10','M82-50L100-22'])curve(c,q,null,'#8fa3b5',2);curve(c,'M-30 0H50',null,INK,10);curve(c,'M-30 0H50',null,'#c98d4c',5.5);el(c,76,0,27,8,null,INK,9);el(c,76,0,27,8,null,lv>1?'#e0435e':'#ffc933',4.5);c.restore()},
collar:(c,lv)=>{const col=lv>1?'#ffc933':'#7fb2e5';el(c,0,0,30,15,null,INK,16);el(c,0,0,30,15,null,col,10);for(const[x,y]of[[-24,10],[-9,15],[9,15],[24,10]])el(c,x,y,3,3,lv>1?'#e0435e':'#ffc933',INK,1.4)},
boots:(c,lv)=>{const col=lv>1?'#ffc933':'#e0435e';for(const x of[-17,13]){for(let i=0;i<3;i++)curve(c,`M${x-9} ${20-i*4.5}h20`,null,INK,3);curve(c,`M${x-9} 8V-20H${x+6}V-5Q${x+19}-4 ${x+18} 8Z`,col,INK,3.4);curve(c,`M${x-9}-13h15`,null,'#fff8ea',3)}},
lunch:(c,lv)=>{curve(c,'M-11-16V-25H11V-16',null,INK,8);curve(c,'M-11-16V-25H11V-16',null,'#c9d3dc',3);rr(c,-30,-17,60,38,6,lv>1?'#ffc933':'#8fd14f',INK,3.4);curve(c,'M-30-3H30',null,INK,3);rr(c,-6,-7,12,9,2,'#c9d3dc',INK,2.4);put(c,15,14,.8,c=>{el(c,0,-4,8,5,'#fff8ea',null);poly(c,[[6,-4],[13,-9],[13,1]],'#fff8ea',null)})},
wraps:(c,lv)=>{const col=lv>1?'#e0435e':'#7fb2e5';for(const x of[-17,17]){rr(c,x-9,0,18,21,5,'#3a3145',INK,3);el(c,x,-6,15,14,col,INK,3.4);curve(c,`M${x-12}-10l23 7M${x-12}-2l21 7`,null,'#fff8ea',3);rr(c,x-11,7,22,7,3,col,INK,2.6)}}};
const bloom=(c,t=0)=>{el(c,0,-4,27,11,'#8a5b3a',INK,3);BART.flowers(c,{t})};
// What somebody dreams of, as a small picture
const wishPic=(c,k,x,y,s)=>{if(['school','kitchen','market','fountain'].includes(k))put(c,x,y+{school:11,kitchen:10,market:9,fountain:8}[k]*s,({fountain:.52}[k]||.25)*s,c=>BART[k](c,{t:0,lv:1}));else if(k==='gym')put(c,x,y+12*s,.24*s,c=>BART.wheel(c,{t:0}));else if(k==='pond'){el(c,x,y+2*s,15*s,8*s,'#5cb8cf',INK,2*s);put(c,x,y+4*s,.42*s,c=>{el(c,0,0,13,8,'#ffc933',INK,4);el(c,11,-12,8,8,'#ffc933',INK,4);poly(c,[[17,-13],[27,-10],[17,-7]],'#ff9a3c',INK,3)})}else if(k==='den')put(c,x-4*s,y,.36*s,gamepad);else if(k==='perch')put(c,x,y,.85*s,c=>{rr(c,-14,-9,28,19,2,'#fffdf6',INK,2.6);curve(c,'M-13-8L0 3L13-8',null,INK,2.2);el(c,0,2,3,3,'#e0435e',null)});else put(c,x,y+{hive:14,cellar:9,bell:15,bloom:6,garden:4,statue:16,spring:7,hose:9,horn:13}[k]*s,({garden:.38,statue:.32,bloom:.55,cellar:.36,hive:.42,bell:.38,spring:.4,hose:.5,horn:.38}[k])*s,{hive,cellar,bell:belfry,bloom,garden,statue}[k]||(c=>JUNK[k](c,{t:0,wait:0})))};
// Dot, in gold. He says he didn't ask for it
function statue(c){const g='#ffc933',d='#e0a020';rr(c,-26,-20,52,20,4,'#b9b2c4',INK,3.4);rr(c,-21,-28,42,10,3,'#d9d3e2',INK,3);curve(c,'M14-34C34-36 32-58 24-62',null,INK,11);curve(c,'M14-34C34-36 32-58 24-62',null,g,5.5);curve(c,'M-17-28C-20-52-10-66 0-66S20-52 17-28Z',g,INK,3.6);poly(c,[[-17,-82],[-17,-102],[-5,-92]],g,INK,3.4);poly(c,[[17,-82],[17,-102],[5,-92]],g,INK,3.4);el(c,0,-78,19,16,g,INK,3.6);for(const k of[-1,1]){curve(c,`M${k*4}-80q${k*4}-5 ${k*8} 0`,null,INK,2.6);curve(c,`M${k*13}-73l${k*14}-3M${k*13}-70l${k*13} 3`,null,INK,1.8)}curve(c,'M-3-74h6l-3 3.4z',d,INK,1.6);curve(c,'M-8-31V-44M8-31V-44',null,d,3);curve(c,'M-10-58q5 5 0 14',null,'#fff1b8',3)}
// Somebody is asleep in there
const zzz=(c,x,y,t,z)=>{for(let i=0;i<3;i++){const k=still.matches?.3+i*.2:(t*.35+i/3)%1;c.globalAlpha=Math.min(1,(1-k)*2);txt(c,'z',x+(k*16+wave(t+i,2,3))*z,y-k*40*z,(12+k*7)*z,'#fff8ea',INK)}c.globalAlpha=1};
function building(c,S,b,x,y,t,o){const z=V.z,night=o.dark,broke=b.hp<=0;if(T[b.k].wall){const n=5,w=T.caps.wall-10,tough=Math.max(T[b.k].hp,night>.5?TOWN.full(S,b):0),post=b.k==='fence'?stick:cap;for(let i=0;i<n;i++){const q=(i/(n-1)*2-1)*w*V.ky,[u,v]=V.tall?[x+q,y]:[x,y+q],k=Math.ceil(b.hp/tough*n-.001);if(i<n-1&&k>i+1)curve(c,V.tall?`M${u} ${v-12*z}h${w*2*V.ky/(n-1)}`:`M${u} ${v-12*z}v${w*2*V.ky/(n-1)}`,null,INK,(b.k==='fence'?8:4.6)*z);if(b.k==='fence'&&i<n-1&&k>i+1)curve(c,V.tall?`M${u} ${v-12*z}h${w*2*V.ky/(n-1)}`:`M${u} ${v-12*z}v${w*2*V.ky/(n-1)}`,null,'#dba866',3.6*z);const bong=b.bong>0?wave(t,40,.18)*b.bong:0;if(k>i)put(c,u,v,z,c=>{c.scale(1+bong,1-bong);if(b.k==='fence'&&!V.tall){c.translate((i-2)*5,0);c.scale(1,.62)}post(c,0,3,i)});else if(b.k==='fence'){curve(c,`M${u-8*z} ${v}l${15*z}${i%2?'-4':' 3'}`,null,INK,9*z);curve(c,`M${u-8*z} ${v}l${15*z}${i%2?'-4':' 3'}`,null,'#c98d4c',4.4*z)}else el(c,u,v,11*z,4*z,'#8a8f98',INK,2)}return}
  if(!T[b.k].flat&&b.k!=='hen')el(c,x,y+4*z,T[b.k].r*1.16*z,T[b.k].r*.54*z,'#2b1d3322',null);
  const pop=b.pop>0?1+Math.sin(b.pop*9)*b.pop*.16:1;c.save();c.translate(x,y);c.scale(pop,2-pop);c.translate(-x,-y);if(broke)c.globalAlpha=.55;
  const sc=(s,f,dx=0,dy=0,dir=1)=>put(c,x+dx*z,y+dy*z,s*z,f,dir),BOX=[-190,-330,380,360],who=(f,s,dx,dy,dir=1)=>{shadow(c,x+dx*z,y+dy*z,70*s*z);sc(s,c=>live(c,'who'+b.k+b.id,BOX,t,c=>f(c,'idle',t)),dx,dy,dir)},
    // Whoever has nothing to do at night goes inside
    sleeper=(f,s,dx,dy,dir,u,v)=>{if(night<.5)who(f,s,dx,dy,dir);else zzz(c,x+u*z,y+v*z,t+b.id,z)};
  if(b.k==='house'){glow(c,x,y,92*z,night);for(let f=b.floors||0;f>0;f--)put(c,x,y-(f*30-4)*z,(.78-f*.1)*z,c=>loft(c,night>.4));bart(c,'burrow',.72,x,y+8*z);if(night>.4){el(c,x+13*z,y-9*z,8*z,9*z,'#ffe79a',INK,2*z);curve(c,`M${x+13*z} ${y-17*z}v16`,null,INK,1.6*z);if(!broke&&TOWN.living(S,b).some(p=>p.st==='stand'&&!p.duty))zzz(c,x+26*z,y-40*z,t+b.id*.5,z)}}
  else if(b.k==='garden')sc(1,c=>live(c,'garden',[-60,-60,120,90],t,c=>garden(c,t)));
  else if(b.k==='sling'){shadow(c,x-6*z,y+3*z,32*z);const q=b.aim&&at(...b.aim);if(q&&Math.abs(q[0]-x)>6)b.face=q[0]>x?1:-1;sc(1.05,c=>JUNK.sling(c,{...b,t:t+b.id}),0,0,b.face||1)}
  else if(b.k==='cata'){shadow(c,x-6*z,y+3*z,36*z);const q=b.aim&&at(...b.aim);if(q&&Math.abs(q[0]-x)>6)b.face=q[0]>x?1:-1;sc(1.1,c=>JUNK.cata(c,{...b,t:t+b.id}),0,0,b.face||1)}
  else if(b.k==='statue')sc(1,statue);
  else if(b.k==='hive')sc(.95,c=>hive(c,night>.5&&S.quiet?0:t+b.id));
  else if(b.k==='cellar')sc(.95,cellar);
  else if(b.k==='scrappers')sc(.95,scrapDen);
  else if(b.k==='bell')sc(1,c=>belfry(c,b.ring>0?wave(t,13,.5)*Math.min(1,b.ring):0));
  else if(b.k==='market'){glow(c,x,y,80*z,night);bart(c,'market',.62,x,y+4*z)}
  else if(b.k==='gear'){glow(c,x,y,80*z,night);pic(c,'gear',x,y,64,104,128,130,gearShop);if(night<.5)for(const[u,d]of[[-25,1],[25,-1]])sc(.44,c=>{c.beginPath();c.rect(-60,-70,120,54);c.clip();drawRodent(c,'rat',{t:t+u})},u,-10,d);pic(c,'counter',x,y,50,30,100,44,c=>{rr(c,-42,-21,84,24,4,'#b9793f',INK,3.4);curve(c,'M-42-9H42',null,'#8a5232',2.6)})}
  else if(b.k==='fountain')sc(1.05,c=>live(c,'fountain',[-90,-130,180,180],t,c=>BART.fountain(c,{t})));
  else if(b.k==='bloom')sc(1,c=>bloom(c,t));
  else if(b.k==='heap'){const n=o.food??S.food;pic(c,'crate',x,y,50,60,100,80,c=>{rr(c,-40,-26,80,38,4,'#b9793f',INK,3.4);curve(c,'M-40-13H40M-40 0H40',null,'#8a5232',2.6);poly(c,[[-46,-27],[46,-27],[40,-36],[-40,-36]],'#d9a563',INK,3)});pile(c,x,y-31*z,n);if(n>45)txt(c,n,x,y-7*z,17*z,'#fff8ea',INK)}
  else if(b.k==='school'){glow(c,x,y,120*z,night);bart(c,'school',.96,x,y+6*z);sc(.96,c=>{const p=P3(-.04,-.04,80);poly(c,[[p[0],p[1]-42],[p[0]+19,p[1]-36+wave(t,4,2)],[p[0],p[1]-29]],'#ffc933',INK,2)},0,6);const n=o.books??TOWN.unread(S).length;pic(c,'books',x-63*z,y+30*z,40,70,80,76,c=>{rr(c,-34,-62,68,62,4,'#8a5232',INK,3.4);for(const k of[-56,-29])rr(c,-28,k,56,22,1,'#4d2d22',null);rr(c,-38,-67,76,8,3,'#b9793f',INK,3)});
    for(let i=0;i<Math.min(16,n);i++){const k=i%8,b=y+30*z-(i>7?34:7)*z,H=(15+k*7%5)*z;rr(c,x+(-90.5+k*7)*z,b-H,6.2*z,H,1,['#3f7fb0','#d9415d','#5f9e45','#8d6bd1','#ffc933'][(i*3+(i>7))%5],INK,1.3)}sleeper(mayor,.52,66,34,1,40,-52)}
  else if(b.k==='gym'){sc(.62,c=>live(c,'wheel',[-130,-210,260,250],t,c=>BART.wheel(c,{t,on:!night||o.busy})),8,4);who((c,st,t)=>CAST.royal.draw(c,t),.3,-34+(b.whack>0?Math.sin(b.whack*Math.PI*2)*46:0),20)}
  else if(b.k==='shop'){const q=S.scrap;for(const[i,[u,v]]of[[-46,24],[-31,27],[-39,14],[-54,30],[-24,32],[-45,35]].entries())if(q>i*7)sc(.74,THINGS.scrap,u,v);bart(c,'workshop',.74,x,y+4*z);sleeper(carpenter,.56,46,30,-1,28,-40)}
  // Chestnut moved back into his feeder, which is the watchtower now
  else if(b.k==='tower'){curve(c,`M${x} ${y+4*z}V${y-60*z}`,null,INK,15*z);curve(c,`M${x} ${y+4*z}V${y-60*z}`,null,'#a06d40',9*z);curve(c,`M${x-11*z} ${y-8*z}h${22*z}M${x-11*z} ${y-24*z}h${22*z}M${x-11*z} ${y-40*z}h${22*z}`,null,INK,3.4*z);sc(.4,c=>live(c,'feeder',[-200,-300,400,360],t,c=>feeder(c,'idle',t)),0,-48)}
  else if(b.k==='perch'){curve(c,`M${x} ${y+4*z}V${y-34*z}`,null,INK,13*z);curve(c,`M${x} ${y+4*z}V${y-34*z}`,null,'#8a5232',7.4*z);rr(c,x-22*z,y-40*z,44*z,8*z,3*z,'#a9683f',INK,2.8*z);sc(.38*(b.hoot>0?1+Math.sin(Math.min(1,b.hoot)*Math.PI)*.22:1),c=>live(c,'owl',BOX,t,c=>owl(c,'idle',t)),0,-39);sc(.85,c=>{rr(c,8,-26,24,18,4,'#d9415d',INK,2.8);curve(c,'M12-18H28',null,INK,2.4);curve(c,'M32-24V-36H40V-29H32',null,INK,2.4)},4,4)}
  else if(b.k==='kitchen'){glow(c,x,y,90*z,night);bart(c,'kitchen',.68,x-6*z,y);if(!still.matches)smoke(c,x-30*z,y-64*z,t);who((c,st,t)=>mouseChef(c,b.whack>0?'hit':'walk',t),.44,38,20,1)}
  else if(b.k==='pond'){const[a,q]=span(145);if(night>.3){c.save();c.setLineDash([3,12]);el(c,x,y,a,q,null,'#9fdcf044',3);c.restore()}el(c,x,y,62*z,32*z,'#cbb26e',INK,3*z);el(c,x,y-1*z,55*z,27*z,'#5cb8cf',INK,2.4*z);for(let i=0;i<3;i++)curve(c,`M${x+(-40+i*30)*z} ${y+(12-i*9+wave(t,1.5,1.5))*z}q${7*z}-${5*z} ${14*z} 0`,null,'#c4ecf2',2.4*z);sc(.36,c=>live(c,'arlow',[-230,-300,460,340],t,c=>capybara(c,'idle',t)),-4,8);el(c,x-6*z,y+11*z,44*z,8*z,'#5cb8cfcc',null);for(const[u,v]of[[-46,10],[42,-10]]){el(c,x+u*z,y+v*z,9*z,4.4*z,'#6cb24a',INK,2*z)}}
  else if(b.k==='den'){sc(1,c=>{rr(c,16,-42,46,36,5,'#4a4450',INK,3.4);rr(c,21,-37,30,26,4,'#7ed8c3',INK,2.4);const g=Math.floor(t*3)%3;rr(c,25+g*6,-20,7,7,1,'#ffc933',null);rr(c,38-g*4,-32,6,6,1,'#e0435e',null);el(c,56,-31,2,2,'#ffc933',null);el(c,56,-23,2,2,'#e0435e',null);curve(c,'M30-42L22-54M46-42L54-54',null,INK,2.8)});who(raccoon,.46,-26,14)}
  else if(b.k==='goose')who((c,st,t)=>goose(c,b.honk>0?'hit':night>.5?'idle':'walk',b.honk>0?t:t*.6),.42,0,8,1);
  else if(b.k==='hen'){shadow(c,x,y+16*z,46*z);if(S.egg&&S.phase==='night'){glow(c,x+38*z,y+6*z,46*z,.9);sc(.8,THINGS.egg,38,18+wave(t,5,2))}put(c,x,y+18*z,.62*z*(b.bawk>0?1+b.bawk*.14:1),c=>live(c,'bessie',[-170,-230,340,270],t,c=>CAST.bessie.draw(c,t,true)),-1)}
  else if(b.k==='nest'){for(let i=0;i<3;i++)rr(c,x+(-51+i*34)*z,y-34*z,33*z,46*z,5*z,'#7a4a2a',INK,3*z);const w=TOWN.asleep(S);let n=0;for(const e of w)n+=e[1];for(let i=0;i<3;i++){const px=x+(-34.5+i*34)*z;el(c,px,y+4*z,14*z,7*z,'#f1d264',INK,2*z);if(w[i]&&!(o.held&&o.held.fresh&&o.held.k===w[i][0]&&w[i][1]<2)){c.save();c.beginPath();c.rect(px-15.5*z,y-32*z,31*z,38*z);c.clip();put(c,px-7*z,y+4*z,.56*z,c=>drawRodent(c,w[i][0],{t:t+i,sleep:1}));c.restore()}}if(n>3)txt(c,'+'+(n-3),x+36*z,y-42*z,14*z,'#fff8ea',INK)}
  else if(b.k==='hose'){shadow(c,x,y+2*z,26*z);sc(1,JUNK.hose)}
  else if(b.k==='horn'){shadow(c,x,y+2*z,30*z);sc(1,c=>JUNK.horn(c,{song:b.song,t}))}
  else if(b.k==='spring')sc(1.12,c=>JUNK.spring(c,b),0,6);
  c.restore();if(broke)for(let i=0;i<3;i++)star(c,x+Math.cos(t*2+i*2.1)*26*z,y-52*z+Math.sin(t*2+i*2.1)*6*z,6*z,'#ffe07a')}
// In peace: a big bowl outside the door, and everybody who used to steal
function bowl(c,S,t){let[x,y]=at(L+36,210);const z=V.z*1.15,eat=i=>still.matches?0:Math.max(0,wave(t+i*.7,7,.1));if(V.tall)y=Math.min(y,V.h-V.safe.b-34*z);for(const[i,[k,u,v,d]]of[['ant',-46,2,1],['silver',46,0,-1],['spider',-30,-20,1],['ant',32,-19,-1]].entries()){const q=V.tall?[u,v]:[v*.9+(i%2?7:-7),u];put(c,x+q[0]*z,y+q[1]*z,BSIZE[k]*z*.8,c=>{c.rotate(eat(i));crawl(c,k,t*.4+i,false)},d)}
  el(c,x,y+5*z,26*z,9*z,'#2b1d3338',null);for(const[u,v]of[[-10,-8],[9,-8],[0,-13],[-1,-7]])el(c,x+u*z,y+v*z,8*z,5.5*z,'#ffd75e',INK,2*z,.5);curve(c,`M${x-24*z} ${y-7*z}H${x+24*z}L${x+17*z} ${y+7*z}H${x-17*z}Z`,'#e0435e',INK,3*z)}
const wetStrip=(c,b)=>{const p=[];const wide=TOWN.puddle(b)/250;for(const[u,v]of[[0,-22],[60,-31],[150,-27],[245,-31],[256,0],[245,30],[150,26],[60,32],[0,24]])p.push(at(Math.min(L,b.x+u*wide),b.y+v));let d=`M${p[0]}`;for(let i=1;i<=p.length;i++){const a=p[i-1],q=p[i%p.length];d+=`Q${a} ${(a[0]+q[0])/2} ${(a[1]+q[1])/2}`}curve(c,d+'Z','#7cc4e8aa','#cfeefc',2.6*V.z);for(const[u,v]of[[60,-10],[130,12],[195,-6]]){const[a,q]=at(b.x+u,b.y+v);curve(c,`M${a} ${q}h${26*V.z}`,null,'#ffffffbb',2.6*V.z)}};
// ---------- Rodents, bugs and Dot ----------
const KSIZE={mouse:.95,muskrat:1.05,beaver:1.05};
function mate(c,p,o){if(!o.dizzy){const w=!!o.walk;film(c,`${p.k}|${o.hat||''}|${w?1:o.sleep?2:0}`,w?.7392:2.618,w?14:16,[-125,-140,220,160],o.t||0,(c,t)=>mate1(c,p,{...o,t}))}else mate1(c,p,o)}
function mate1(c,p,o){const k=p.k,Q=SPECIES[k].look,r=Q.h*.76,by=-Q.h-4,hx=Q.w*.66,hy=by-Q.h*.42;c.save();const q=KSIZE[k]||1;c.scale(q,q);const hat=o.hat;drawRodent(c,k,{t:o.t,walk:o.walk,sleep:o.sleep,dizzy:o.dizzy});
  if(hat&&!(hat==='night'&&o.dizzy))put(c,hx-r*.05,hy-r*.82,r/18*1.28,HATS[hat]);
  c.restore()}
const HAT={heap:'straw',scrappers:'cap',school:'grad',gym:'band',shop:'cap',kitchen:'chef',den:'bow',tower:'cap',garden:'straw'};
// Which way somebody faces is worked out from how they move on the screen, so it is right however the phone is held
function facing(id,x,y,was){const o=old[id]||(old[id]={x,y,d:was}),dx=x-o.x;if(Math.abs(dx)>.35)o.d=dx>0?1:-1;o.walk=Math.abs(dx)+Math.abs(y-o.y)>.12;o.x=x;o.y=y;return o}
// At night they sleep inside their house
function rodent(c,S,p,t){const night=S.phase==='night';if(night&&(p.st==='stand'&&!p.duty||p.duty?.k==='scrappers'&&p.x>TOWN.L+8))return;const [x,y]=at(p.x,p.y),z=V.z*.68,f=facing('p'+p.n,x,y,1),walking=p.st==='walk'||p.st==='back'||f.walk;let up=0;if(p.held)up=26;if(p.cheer>0)up+=Math.abs(Math.sin(p.cheer*9))*16*Math.min(1,p.cheer*2);
  shadow(c,x,y,30*z);c.save();c.translate(x,y-up*z);if(p.held)c.rotate(wave(t,7,.12));c.scale(z*f.d*(p.held?1.18:1),z*(p.held?1.18:1));
  mate(c,p,{t:t+p.n,walk:walking||p.held,hat:night?p.duty?'cat':'night':p.st==='work'&&p.go&&HAT[p.go.at]||''});
  // A book or a hoe, held in a front paw
  if(!night&&p.st==='work'){const at=p.go?.at,y=wave(t+p.n,7,4),hold=(x,y)=>{limb(c,`M14-12Q${x*.6} ${y+7} ${x} ${y}`,5,SPECIES[p.k].look.c);el(c,x,y,4.6,4.2,'#f3b3ac',INK,2.4)};
    if(at==='school'){thing(c,'book',45,3,.8);hold(38,-6)}else if(at==='heap'||at==='garden'){put(c,50,1+y,.9,THINGS.hoe);hold(50,-7+y)}}
  c.restore()}
// How long the steps of each bug take until they are the same again, and how many pictures that needs
const STEPS={ant:[1.2566,24],silver:[1.2566,24],spider:[.4189,8],centi:[.6981,14],big:[.4189,8],snake:[.7854,12]},ROOM={ant:[-45,-52,90,62],silver:[-72,-50,144,62],spider:[-62,-62,124,74],centi:[-92,-62,190,76],big:[-110,-104,220,118],snake:[-125,-95,240,112]};
const crawl=(c,k,t,go,lit=0)=>film(c,'bug-'+k+go,...go?STEPS[k]:k==='snake'||k==='centi'?[Math.PI,24]:[2.0944,16],ROOM[k],t,(c,t)=>BUGS[k](c,t,go),lit);
const BSIZE={ant:.62,silver:.56,spider:.66,centi:.62,big:.78,snake:.95};
function bug(c,S,f,t){const[x,y]=at(f.x,f.y),z=V.z*BSIZE[f.k]*1.08,o=facing('b'+f.id,x,y,V.tall?(f.id%2?1:-1):-1);let up=0,rot=0;if(f.fly){const k=Math.min(1,f.fly.t/f.fly.d);up=Math.sin(k*Math.PI)*70*(f.fly.up||0)*V.z;rot=f.fly.up>.6?k*TAU*(o.d):wave(t,20,.2);if(BUGHEAVY[f.k]){up*=.35;rot=wave(t,18,.12)}}
  if(f.climb)up+=20*V.z;if(f.has&&!f.reads&&f.has!=='pal'){glow(c,x,y-14*z,54*V.z,1)}shadow(c,x,y+2,32*z);const dance=f.dance&&!o.walk;c.save();c.translate(x,y-up);if(rot){c.translate(0,-16*z);c.rotate(rot);c.translate(0,16*z)}if(dance){c.rotate(wave(t+f.id*.4,9,.24));c.translate(0,-Math.abs(wave(t+f.id*.3,9,7))*z)}c.scale(z*(dance&&Math.floor(t*2+f.id)%2?-o.d:o.d),z);crawl(c,f.k,t+f.id*.37,!!o.walk&&!(f.stun>0),f.flash>0?.7:0);c.restore();
  if(f.has==='food')thing(c,'food',x,y-(22*BSIZE[f.k]/.62)*V.z-up+wave(t,12,1.5),.85*V.z);if(f.has==='book')put(c,x+(f.reads?16*o.d:0)*V.z,y-(f.reads?4:20)*V.z-up,.85*V.z,c=>{if(f.reads)c.rotate(.2*o.d);THINGS.book(c)});
  if(f.plays>0&&S.things.some(n=>n.k==='den'&&Math.hypot(n.x+44-f.x,n.y+26-f.y)<6))put(c,x-13*V.z,y-9*V.z,.42*V.z,gamepad);
  const tired=f.nerve/f.full;if(f.stun>.1&&!f.fly||f.st==='flee')for(let i=0;i<3;i++)star(c,x+Math.cos(t*5+i*2.1)*17*V.z,y-(34*BSIZE[f.k]/.6)*V.z+Math.sin(t*5+i*2.1)*5*V.z,5.4*V.z,'#ffe07a');
  // A bandage instead of a health bar
  else if(tired<.6&&f.st!=='flee')put(c,x-8*V.z*o.d,y-(24*BSIZE[f.k]/.62)*V.z,.8*V.z,c=>{c.rotate(-.5);rr(c,-9,-4,18,8,3,'#f6d3ad',INK,2);rr(c,-3,-4,6,8,0,'#fff1dd',null)})}
const BUGHEAVY={centi:1,big:1,snake:1};
// ---------- What the bugs are after, shown by day ----------
// Where a gang will walk: the same steps it will take at night
const roads={};function road(S,g){const key=[S.ver,g.k,Math.round(g.y),S.food>0,TOWN.unread(S).length>0].join();if(roads[g.t+g.k]?.key===key)return roads[g.t+g.k].p;const f={k:g.k,x:L,y:g.y,stun:0},p=[[L+20,g.y]];TOWN.walls(S);let to=null;for(const w of TOWN.BUG[g.k].want){to=w==='pal'?S.nights>1&&S.folk.length>TOWN.BEDS&&S.folk.map(q=>TOWN.post(S,q)).sort((a,b)=>TOWN.far(a,f)-TOWN.far(b,f))[0]:TOWN.goals[w](S,f);if(to)break}
  if(to)for(let i=0;i<130;i++){const q=TOWN.steer(S,f,to),d=Math.hypot(q.x-f.x,q.y-f.y)||1;f.x+=(q.x-f.x)/d*Math.min(14,d);f.y+=(q.y-f.y)/d*Math.min(14,d);p.push([f.x,f.y]);if(Math.hypot(to.x-f.x,to.y-f.y)<(T[to.k]?.r||0)+26||q.chew)break}roads[g.t+g.k]={key,p};return p}
const TINT={food:'#fff0a8',book:'#a9dcff',pal:'#ffb3c8',thing:'#ffc48a'};
function prints(c,p,col,t,a=.75){let l=0,n=0;const gap=30*V.z;for(let i=1;i<p.length;i++){const[x,y]=at(...p[i-1]),[X,Y]=at(...p[i]),d=Math.hypot(X-x,Y-y)||1,r=Math.atan2(Y-y,X-x);while(l<d){const k=l/d,lit=still.matches?0:Math.max(0,1-Math.abs((n*.09-t*.55)%1+(((n*.09-t*.55)%1)<0?1:0)-.5)*5);c.save();c.globalAlpha=a*(.6+lit*.4);c.translate(x+(X-x)*k,y+(Y-y)*k);c.rotate(r);const s=n%2?1:-1;el(c,0,s*5*V.z,5.6*V.z,3.4*V.z,col,'#5b3a22aa',1.6*V.z);c.restore();l+=gap/2;n++}l-=d}}
const wishAt=p=>{const[x,y]=at(p.x,p.y),s=Math.max(.95,V.z*1.1);return[Math.max(22*s,Math.min(V.w-22*s,x)),y-62*V.z-10*s,s]};
// Whoever is building something sees their way too. By day the first gangs wait in the grass, and think about what they want. With Chestnut on watch, all of them do, and you see their way
function waiting(c,S,t,o){const seen=TOWN.one(S,'tower')||o.plan,n=TOWN.one(S,'tower')?99:3,by={};S.plan.forEach((g,i)=>{const key=g.k;(by[key]=by[key]||{k:g.k,n:0,ys:[],g:[]}).n+=g.n;by[key].ys.push(g.y);by[key].g.push(g)});
  if(seen)for(const k in by)for(const g of by[k].g.slice(0,2))prints(c,road(S,g),TINT[TOWN.BUG[k].want.find(w=>w!=='book'||TOWN.unread(S).length)||'food'],t);
  const spots=S.plan.slice(0,n).filter((g,i,a)=>!a.some((q,j)=>j<i&&Math.abs(q.y-g.y)<44)).slice(0,V.tall?5:6);for(const[i,g]of spots.entries()){let[x,y]=at(L+34,g.y);if(!V.tall)y=Math.min(y,V.h-104);// not under the moon button
    if(V.tall)for(let q=0;q<Math.min(3,g.n);q++)put(c,x+(q-1)*13*V.z,y+(q%2)*8*V.z,BSIZE[g.k]*V.z*.86,c=>crawl(c,g.k,t*.5+q+i,false),i%2?1:-1);else for(let q=0;q<Math.min(3,g.n);q++)put(c,x+(q%2)*11*V.z,y+(q-1)*12*V.z,BSIZE[g.k]*V.z*.86,c=>crawl(c,g.k,t*.5+q+i,false),-1);
    const want=TOWN.BUG[g.k].want.find(w=>w!=='book'||TOWN.unread(S).length>0),[bx,by1]=V.tall?[x+Math.sin(i)*4,y-44*V.z]:[x-54*V.z,y-14*V.z],s=V.z;if(o.busy)continue;el(c,V.tall?x:x-26*s,V.tall?y-20*s:y-2*s,4*s,3.4*s,'#fffdf6',INK,2*s);rr(c,bx-19*s,by1-17*s,38*s,34*s,14*s,'#fffdf6',INK,2.6*s);if(want==='food'||want==='book')thing(c,want,bx,by1+(want==='food'?9:13)*s,.95*s);else if(want==='pal')put(c,bx-3*s,by1+10*s,.4*s,c=>drawRodent(c,'mouse',{t}));else put(c,bx,by1+9*s,.22*s,c=>BART.burrow(c,{t:0,lv:1}))}}
// Two yellow eyes in the grass, three seconds before a gang comes
function eyesIn(c,S,t){const seen=new Set;for(const q of S.queue||[]){if(q.at>S.nt+3)break;const g=S.plan[q.g];if(!g||seen.has(g))continue;seen.add(g);const[x,y]=at(L+30,g.y),k=1-(q.at-S.nt)/3,s=V.z*(1+.35*k),b=still.matches||(t*1.7+g.y)%1>.12;glow(c,x,y,60*V.z,.5+.5*k);for(let i=0;i<Math.min(3,1+g.n/3);i++)for(const d of[-5,5])el(c,x+(d+(i%2)*14-6)*s,y+(i-1)*17*s,3.7*s,b?4.8*s:.8*s,'#ffd83d',INK,2)}}
// ---------- Things that fly off: puffs, stars, words. o.fx = [{k,x,y,t,d,...}] with x and y on the floor ----------
const FX={
puff:(c,f,k,x,y,z)=>{c.globalAlpha=1-k;for(let i=0;i<9;i++){const a=i*TAU/9;el(c,x+Math.cos(a)*(20+k*46)*z*f.s,y+Math.sin(a)*(9+k*20)*z*f.s,10*(1-k*.6)*z*f.s,8*(1-k*.6)*z*f.s,'#fff3d6',INK,2*z)}},
pow:(c,f,k,x,y,z)=>{const s=(k<.2?.6+k*3:1.2)*z*(1+Math.min(5,f.n)*.1);c.globalAlpha=k>.6?(1-k)/.4:1;star(c,x,y-70*z,44*s,'#ffe07a',INK,4*z);txt(c,f.n>2?f.n+'!':'POW',x,y-69*z,(f.n>2?28:18)*s,INK)},
word:(c,f,k,x,y,z)=>{c.globalAlpha=k>.7?(1-k)/.3:1;txt(c,f.s,x,y-(46+k*34)*z,(f.z||19)*z,f.col||'#fff8ea',INK)},
ring:(c,f,k,x,y)=>{const[a,b]=span(f.r*(.3+.7*glide(Math.min(1,k*1.6))));c.globalAlpha=(1-k)*.9;el(c,x,y,a,b,'#fff1b833','#fff1b8',4)},
ears:(c,f,k,x,y,z)=>{for(let i=0;i<8;i++){const a=i*TAU/8+1,r=(16+k*52)*z;c.globalAlpha=1-k*k;star(c,x+Math.cos(a)*r,y-34*z+Math.sin(a)*r*.7,(8-k*4)*z,i%2?'#ffc933':'#7ed8c3',INK,2)}},
heart:(c,f,k,x,y,z)=>{c.globalAlpha=1-k*k;heart(c,x+wave(k*9,1,6)*z,y-(50+k*46)*z,(.7+.3*k)*z*1.3)},
home:(c,f,k,x,y,z)=>{const[X,Y]=at(f.X,f.Y),q=glide(k);thing(c,f.i,x+(X-x)*q,y+(Y-y)*q-Math.sin(k*Math.PI)*70*z,1.1*z)},
notes:(c,f,k,x,y,z)=>{c.globalAlpha=1-k;put(c,x+(30+k*60)*z,y-(50+Math.sin(k*9)*12+k*24)*z,.9*z,THINGS.note)},
tap:(c,f,k,x,y,z)=>{c.globalAlpha=1-k;el(c,x,y,(10+k*22)*z,(10+k*22)*z*.6,null,f.col||'#fff8ea',3)},
slam:(c,f,k,x,y,z)=>{for(const q of[0,.22]){const r=Math.max(0,k-q)*150*z;c.globalAlpha=Math.max(0,1-k-q);el(c,x,y,r,r*.4,null,'#fff8ea',5*z)}},
zoom:(c,f,k,x,y,z)=>{c.globalAlpha=1-k;for(let i=0;i<3;i++)curve(c,`M${x-(20+i*9)*z} ${y-(6+i*9)*z}h${-34*z}`,null,'#fff8ea',4*z)}};
const tag=(c,s,x,y,z,col='#fff8ea')=>{c.font=`800 ${15*z}px Grandstander,Figtree,sans-serif`;const w=c.measureText(s).width+16*z;x=Math.max(w/2+4,Math.min(V.w-w/2-4,x));rr(c,x-w/2,y-11*z,w,22*z,9*z,col,INK,2.6*z);txt(c,s,x,y+1,15*z)};
const paw=(c,x,y,s,col)=>{el(c,x,y+2*s,5*s,4.2*s,col,null);for(const[a,b]of[[-5,-2],[-1.9,-5],[1.9,-5],[5,-2]])el(c,x+a*s,y+b*s,1.9*s,2.2*s,col,null)};
const finger=(c,x,y,s=1,down=1)=>put(c,x,y,s,c=>{if(down){el(c,0,0,17,17,'#ffffff44','#fff',2.5)}curve(c,'M-4 44L-14 26C-19 17-10 15-6 21L-5 22V-2C-5-9 5-9 5-2V14C6 10 13 11 13 16C15 13 21 15 20 20C25 20 25 24 24 29L20 44Z','#ffe3c4',INK,3)});
// ---------- One picture. o: dark 0 to 1, fx, aim (where a finger is held), held, over, named, hint, eyes, clock, food and books as shown ----------
function draw(c,S,t,o){const{w,h,dpr,z}=V,night=S.phase==='night';c.setTransform(dpr,0,0,dpr,0,0);if(o.shake)c.translate(Math.sin(t*90)*o.shake,Math.cos(t*77)*o.shake);
  for(const k of['day','night'])if(!keepPics['room'+k]){const p=keepPics['room'+k]=document.createElement('canvas');p.width=w*dpr;p.height=h*dpr;const g=p.getContext('2d');g.scale(dpr,dpr);room(g,k==='night')}
  if(o.dark<1)c.drawImage(keepPics.roomday,0,0,w,h);if(o.dark>0){c.globalAlpha=o.dark;c.drawImage(keepPics.roomnight,0,0,w,h);c.globalAlpha=1}windows(c,S,t,o);
  if(S.party){const n=14;for(let i=0;i<=n;i++){const x=w*i/n,y=V.band-6+Math.sin((i%5)/5*Math.PI)*14;poly(c,[[x-7,y],[x+7,y],[x,y+14]],['#ffc933','#7ed8c3','#ff9fb8','#8d6bd1'][i%4],INK,2)}}
  for(const b of S.things)if(b.k==='hose'&&b.hp>0)wetStrip(c,b);
  const calm=TOWN.peace(S);if(calm)bowl(c,S,t);else if(!night&&o.dark<.5&&!o.calm)waiting(c,S,t,o);if(night)eyesIn(c,S,t);
  // The way out for somebody who is being carried
  const thief=night&&S.foes.find(f=>f.has==='pal');if(thief){const p=[];for(let x=thief.x+30;x<L+20;x+=20)p.push([x,thief.y]);prints(c,p,'#ff8fa6',t*2,.95)}
  // How far it reaches, while it is being put down, or after a tap
  const ring=(b,X,Y)=>{const r=b.k==='spring'?50:T[b.k].reach;if(r){const[x,y]=at(X,Y),[a,q]=span(r);el(c,x,y,a,q,'#fff1b830','#fff1b8',3)}};if(o.held?.b){const h=o.held;ring(h.b,h.x,h.y);if(h.b.k==='hose')wetStrip(c,{...h.b,x:h.x,y:h.y})}else if(o.ring)ring(o.ring,o.ring.x,o.ring.y);
  // The place where it will stand
  if(o.held?.b){const b=o.held.b,[x,y]=at(o.held.x,o.held.y),r=T[b.k].r*1.16,[a,q]=!T[b.k].wall?[r*z,r*.62*z]:V.tall?[T.caps.wall*V.ky,20*z]:[20*z,T.caps.wall*V.ky];for(const[u,v]of[[o.held.x,o.held.y],...o.held.more||[]]){const[x,y]=at(u,v);el(c,x,y,a+4,q+4,o.held.bad?'#e0435e66':'#a8ef7488',INK,3)}}
  const a=[];const add=(y,f)=>a.push([y,f]);
  for(const b of S.things){if(o.held?.b===b)continue;const[x,y]=at(b.x,b.y);add(y+(T[b.k].flat?-60:T[b.k].wall&&!V.tall?30:8)*z,()=>building(c,S,b,x,y,t,o));}
  // How many help where, by day. At night, how much is left of whatever was chewed on
  for(const b of S.things){if(o.held?.b===b)continue;const[x,y]=at(b.x,b.y),team=night||calm?[]:TOWN.teamOf(S,b);if(team.length)add(y+40*z,()=>{const r=Math.max(10,11*z),X=x+24*z,Y=y-40*z;el(c,X,Y,r,r,'#fff8ea',INK,2.4);txt(c,team.length,X,Y+r*.08,r*1.25,INK)});
    if(night&&T[b.k].hp&&b.hp>0&&b.hp<TOWN.full(S,b))add(y+60*z,()=>{const q=b.hp/TOWN.full(S,b),w=Math.max(34,40*z),Y=y-52*z;rr(c,x-w/2,Y,w,9,4,INK,null);rr(c,x-w/2+2,Y+2,(w-4)*q,5,2,q>.5?'#8ed16f':q>.25?'#ffc933':'#ff6b6b',null)})}
  // An empty place at the door for whoever was carried off last
  if(S.gone.length&&!night){const p=S.gone.at(-1),hs=TOWN.all(S,'house').find(b=>TOWN.living(S,b).length<TOWN.roomIn(S,b));if(hs){const[x,y]=at(Math.min(L-60,hs.x+44),Math.min(D-14,hs.y+50));add(y,()=>{shadow(c,x,y,15*z);put(c,x,y,.9*z,c=>{for(const q of[-9,9])curve(c,`M${q} 0V-14`,null,INK,4);rr(c,-13,-19,26,7,2,'#d9a563',INK,2.6);curve(c,'M-10-19V-42H10V-19',null,INK,4);rr(c,-11,-43,22,9,3,'#d9a563',INK,2.6);el(c,0,-23,5,3.4,'#fff',INK,1.6)});})}}
  for(const p of S.folk){if(o.held?.p===p||p.st==='taken'||p.up&&!p.duty&&p.st!=='back')continue;const[,y]=at(p.x,p.y);add(y,()=>rodent(c,S,p,t))}
  for(const f of S.foes||[]){if(f.st==='gone')continue;const[x,y]=at(f.x,f.y);add(y+4,()=>{bug(c,S,f,t);if(f.has==='pal'&&f.pal){put(c,x-4*z,y-24*z*(f.k==='big'?1.7:1),z*.62,c=>{c.rotate(wave(t,14,.14));mate(c,f.pal,{t,walk:1,hat:'night'})})}})}
  for(const b of S.balls||[]){const[x,y]=at(b.x,b.y);add(y,()=>{if(b.k==='bee'){for(const[u,v]of[[0,0],[-15,-9],[-13,9]])bee(c,x+u*z,y+(v-20+wave(t+u,14,4))*z,1.5*z,t+u);return}if(b.k==='acorn'){put(c,x,y-(14+(b.high-14)*Math.max(0,1-b.t*2.6))*z,.9*z,c=>{c.rotate(t*18);c.translate(0,6);THINGS.acorn(c)});return}shadow(c,x,y,22*z);put(c,x,y,1.05*z,c=>{c.translate(0,-15);c.rotate(b.t*11);c.translate(0,15);THINGS.egg(c)})})}
  a.sort((p,q)=>p[0]-q[0]);for(const q of a)q[1]();
  if(o.held){const h1=o.held;if(h1.b)for(const[u,v]of[[h1.x,h1.y],...h1.more||[]]){const[x,y]=at(u,v);building(c,S,h1.b,x,y-10*z,t,{...o,dark:0})}else{const p=h1.p,[x,y]=[h1.X,h1.Y-30];shadow(c,x,y+30,24*z);put(c,x,y+8,z*1.1,c=>{c.rotate(wave(t,7,.12));mate(c,p,{t:t*3,walk:1})})}}
  for(const f of o.fx||[]){const k=(t-f.t)/f.d;if(k<0||k>1)continue;const[x,y]=at(f.x,f.y);c.save();FX[f.k](c,f,k,x,y,z);c.restore()}
  // A wish in a thought bubble. The place it is about shines while somebody is carried
  if(calm&&!night&&!o.held?.b)for(const p of TOWN.wishes(S)){const to=o.held?.p===p&&TOWN.all(S,p.want)||[];for(const b of to){const[x,y]=at(b.x,b.y),r=(T[b.k].r+18+wave(t,5,4))*z;el(c,x,y,r,r*.62,null,'#ffe07a',5*z)}if(o.held?.p===p)continue;const[x,y,s]=wishAt(p);el(c,x,y+25*s,4*s,3.4*s,'#fffdf6',INK,2*s);rr(c,x-20*s,y-19*s,40*s,38*s,15*s,'#fffdf6',INK,2.8*s);wishPic(c,p.want,x,y,s)}
  // Names: only whoever was tapped, whoever is new, and whoever is in trouble
  if(night){for(const f of S.foes)if(f.grab||f.has==='pal'){const p=f.pal||S.folk.find(p=>TOWN.far(p,f)<30);if(!p)continue;const[x,y]=at(f.x,f.y),q=1+Math.max(0,wave(t,9,.1));tag(c,'Help!',x,y-78*z,Math.max(1,z)*q,'#ffb3c8')}
    if(thief){const g=c.createRadialGradient(w/2,h/2,Math.min(w,h)*.42,w/2,h/2,Math.max(w,h)*.62);g.addColorStop(0,'#e0435e00');g.addColorStop(1,'#e0435e'+(still.matches?'55':Math.round(70+wave(t,6,26)).toString(16)));c.fillStyle=g;c.fillRect(0,0,w,h)}}
  if(o.hint){const q=o.hint;if(q.from){const k=glide(part(t%2.4,.3,1.7)),A=q.from,B=q.to;finger(c,A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k,1,k>0&&k<1)}else{const[x,y]=q.at;c.globalAlpha=.9;el(c,x,y,24+wave(t,7,6),(24+wave(t,7,6))*.7,null,'#ffe07a',4);c.globalAlpha=1;finger(c,x+2,y+4+Math.max(0,wave(t,7,7)),1,Math.sin(t*7)<0)}}}
// One more floor of a house: a dome with two round windows and a window box
const loft=(c,lit)=>{curve(c,'M-52 14C-50-34-20-46 2-45C34-43 52-22 52 14Z','#8fc95a');curve(c,'M-38-6C-32-28-12-34 2-34',null,'#b7e283',5);for(const x of[-21,19]){el(c,x,-10,10,11,lit?'#ffe79a':'#cfeefc',INK,3);curve(c,`M${x}-21V1M${x-10}-10H${x+10}`,null,INK,2)}for(const x of[-28,-21,-14,12,19,26])el(c,x,4,3.4,3.4,x%2?'#ff9fb8':'#ffc933',null)};
// Small pictures for the cards and the top bar
const NICE={scrappers:scrapDen,hive,cellar,bell:belfry,bloom},// One of everything that can be built, in a box of 68 by 54
stand=(c,k,o={t:0,wait:0})=>{if(k==='floor'){put(c,34,20,.42,c=>loft(c));put(c,34,42,.4,c=>BART.burrow(c,{t:0,lv:1}))}else if(k==='bread')put(c,34,30,1,c=>{poly(c,[[-27,8],[-25,-6],[-12,-14],[12,-14],[25,-6],[27,8],[20,15],[-20,15]],'#d9924a',INK,3.5);for(const x of[-13,0,13])poly(c,[[x-4,-8],[x+1,-9],[x+4,2],[x-1,3]],'#ffe0a8')});else if(k==='house')put(c,34,40,.44,c=>BART.burrow(c,{t:0,lv:1}));else if(k==='garden')put(c,34,32,.8,c=>garden(c,o.t));else if(k==='statue')put(c,34,51,.47,statue);else if(k==='market')put(c,33,42,.36,c=>BART.market(c,{t:0,lv:1}));else if(k==='fountain')put(c,34,40,.78,c=>BART.fountain(c,{t:0}));else if(NICE[k])put(c,34,{scrappers:43,hive:51,cellar:46,bell:52,bloom:38}[k],{scrappers:.68,hive:.72,cellar:.72,bell:.58,bloom:.98}[k],c=>NICE[k](c,k==='bell'?o.ring?Math.sin(o.t*12)*.35:0:o.t||0));else put(c,k==='hose'?30:33,46,{spring:.76,hose:.86,horn:.62,caps:.68,sling:.86,cata:.78,fence:.78}[k],c=>JUNK[k](c,o))},
card=k=>shot('town-'+k,68,54,c=>stand(c,k)),
mug=k=>shot('town-m-'+k,76,60,c=>put(c,30,55,.95,c=>mate(c,{k},{t:1}))),
badge=k=>shot('town-b-'+k,48,40,c=>{if(k==='ant'){put(c,24,30,.5,c=>BUGS.ant(c,0,0));return}if(k==='mouse')put(c,20,35,.62,c=>drawRodent(c,'mouse',{t:0}));else if(k==='heart')heart(c,24,20,1.35);else if(k==='dot')put(c,24,52,.34,c=>catHead(c,0,-60,{}));else if(k==='cat')put(c,20,35,.62,c=>mate(c,{k:'mouse'},{t:0,hat:'cat'}));else thing(c,k,k==='scrap'?25:24,{food:36,book:39,scrap:36}[k],1.35)}),
face=k=>shot('town-f-'+k,64,64,c=>{const f={dot:[1,c=>catHead(c,32,38,{s:.5})],mayor:[1,c=>put(c,30,142,1.12,c=>mayor(c,'idle',0))],carpenter:[1,c=>put(c,26,112,.98,c=>carpenter(c,'idle',0))],royal:[1,c=>put(c,32,102,.52,c=>CAST.royal.draw(c,0))],buck:[1,c=>put(c,32,104,.5,c=>CAST.buck.draw(c,0))],chestnut:[1,c=>put(c,32,88,.42,c=>feeder(c,'idle',0))],luna:[1,c=>put(c,32,90,.5,c=>owl(c,'idle',0))],chef:[1,c=>put(c,30,122,.9,c=>mouseChef(c,'walk',0))],arlow:[1,c=>put(c,16,70,.42,c=>capybara(c,'idle',0))],epicurus:[1,c=>put(c,28,112,.86,c=>raccoon(c,'idle',0))],goose:[1,c=>put(c,18,96,.5,c=>goose(c,'idle',0))]}[k];f?.[1](c)});
// For the Gear Shop: what is for sale, and Dot with everything he has
const wares=(k,lv)=>shot('town-g-'+k+lv,76,60,c=>put(c,38,{net:40,collar:28,boots:32,lunch:32,wraps:28}[k],k==='net'?.56:.95,c=>GEARPIC[k](c,lv)));
const drill=k=>shot('town-d-'+k,76,60,c=>{if(k==='fast'){for(let i=0;i<3;i++)curve(c,`M${6+i*3} ${20+i*11}h${18-i*3}`,null,INK,4);poly(c,[[44,4],[26,34],[39,34],[32,56],[58,24],[44,24],[54,4]],'#ffc933',INK,4)}else{rr(c,16,26,44,8,3,'#dfe7ee',INK,3.5);for(const x of[8,56])rr(c,x,12,12,36,4,'#e0435e',INK,4);for(const x of[2,68])rr(c,x,20,6,20,3,'#b53049',INK,3)}});
const loveHeartPic=c=>curve(c,'M38 54C2 32 10 4 27 8Q35 10 38 18Q41 10 49 8C66 4 74 32 38 54Z','#e0435e',INK,4);
const fang=k=>shot('town-t-'+k,76,60,c=>{if(k==='claws')for(let i=0;i<3;i++)poly(c,[[16+i*16,8],[28+i*16,12],[14+i*16,52]],'#ffc933',INK,3.5);else if(k==='mask'){curve(c,'M8 22Q38 10 68 22L64 42Q50 46 38 36Q26 46 12 42Z','#e0435e',INK,3.5);for(const x of[25,51])el(c,x,30,7,5.5,'#fff8ea',INK,2.4);curve(c,'M8 26L0 36M68 26l8 10',null,INK,4)}else if(k==='lives'){loveHeartPic(c);c.fillStyle='#fff8ea';c.font='800 24px Grandstander,sans-serif';c.textAlign='center';c.fillText('9',38,37)}else{curve(c,'M38 8C54 8 58 24 60 42H16C18 24 22 8 38 8Z','#ffc933',INK,4);rr(c,12,40,52,8,4,'#ffdf80',INK,3.5);el(c,38,52,6,5,'#e0435e',INK,3);curve(c,'M28 32q1-12 7-15',null,'#fff8ea',3)}});
const model=g=>shot('town-dot-'+Object.values(g).join('')+Object.keys(g),170,216,c=>{const was=worn;worn=g;put(c,76,208,1.08,c=>{const p=stanceOf({st:'idle',f:0,vx:0,vy:0,y:0},1);p.tail=3;if(g.net){p.net=-1.25;p.aF=[.45,34]}else if(g.tiger==='bell')p.aF=p.aB=[1.5,27];drawFighter(c,p)});worn=was});
// In which window Dot is, by day
const dotAt=t=>Math.floor(t/15)%3;
return{put,thing,wares,drill,fang,model,V,fit,at,from,span,draw,panes,dotAt,portraitAt,wishAt,card,stand,mug,badge,face,mate,forget:()=>{old={}}}})();
