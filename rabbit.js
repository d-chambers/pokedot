// Royal's body: elbows, knees, and poses that flow into each other. How he looks is ROYAL in bosses.js.
// A pose says where everything is, in the same units as the other bosses: he stands on y=0 and faces right.
// x, y: how far his hips move (y is down). lean, head: which way he tilts. f, b: front and back hand. F, B: front and back foot. ear: how far the ears swing back
// up: the elbows point out and down instead of back, for hands above the shoulders
"use strict";
const HIP=[0,-30],SHOULDER=-70;
const hopStep=(t,speed,far,high)=>{const a=wave(t,speed),b=still.matches?.4:Math.cos(t*speed);return{F:[15+a*far,-Math.max(0,b)*high],B:[-15-a*far,-Math.max(0,-b)*high],swing:a,bob:-Math.abs(b)*high*.35}};
const RABBIT_POSES={
idle:t=>{const w=wave(t,1.3),b=wave(t,2.6);return{x:w*3,y:1+b*.9,lean:-.03+w*.025,head:.02-w*.05,f:[40+w*2,-25+b*2],b:[-40+w*2,-24+b*2],F:[18,0],B:[-17,0],ear:b*.05}},
walk:t=>{const s=hopStep(t,8,15,11);return{x:0,y:2+s.bob,lean:.09,head:-.04+s.swing*.03,f:[44-s.swing*19,-29-Math.abs(s.swing)*4+s.swing*5],b:[-26+s.swing*17,-27],F:s.F,B:s.B,ear:.12+s.swing*.06}},
// Runs with his head down
charge:t=>{const s=hopStep(t,15,24,17);return{x:4,y:5+s.bob,lean:.42,head:-.22,f:[62-s.swing*20,-28+s.swing*12],b:[-8+s.swing*24,-32-s.swing*7],F:s.F,B:s.B,ear:.55+s.swing*.06}},
// Scrapes the floor with one foot before he runs
paw:t=>{const s=wave(t,9);return{x:-6,y:7,lean:.32,head:-.22,f:[62,-36],b:[-36,-38],F:[20,0],B:[-22+s*9,-Math.max(0,s)*5],ear:.16}},
wind:t=>({x:-7,y:4,lean:-.2,head:.1,f:[56,-88+wave(t,14,1.5)],b:[-52,-52],F:[25,-6],B:[-19,0],ear:-.12,up:1}),
hit:()=>({x:9,y:5,lean:.32,head:-.14,f:[94,-66],b:[-36,-62],F:[29,0],B:[-25,-3],ear:-.35}),
// Out of breath, with his hands on his knees
puff:t=>{const b=wave(t,5.4);return{x:-8,y:6+b*1.5,lean:.3+b*.035,head:.16+b*.05,f:[32,-20],b:[-10,-19],F:[22,0],B:[-18,0],ear:.2+b*.07}},
hurt:t=>({x:-8,y:2,lean:-.32,head:-.2,f:[46,-76+wave(t,17,4)],b:[-66,-70-wave(t,17,4)],F:[25,-5],B:[-15,0],ear:-.3,up:1}),
end:t=>{const w=wave(t,2.2);return{x:0,y:16,lean:w*.05,head:.08+w*.08,f:[31,-14],b:[-37,-4],F:[46,-3],B:[32,-2],ear:w*.09,sit:1}},
// The barbell goes up and comes down again. k = how far it is down, from 0 to 1
press:(t,k=.5-wave(t,3.4,.5))=>({x:0,y:1+k*7,lean:-.03,head:-.05-k*.05,f:[48,-124+k*50],b:[-48,-124+k*50],F:[20,0],B:[-20,0],ear:k*.1,up:1,bar:-124+k*50}),
flex:t=>{const p=Math.max(0,wave(t,4.6));return{x:wave(t,2.3,2),y:3-p*2.5,lean:-.05,head:wave(t,2.3,.09),f:[48-p*6,-99-p*3],b:[-49+p*6,-98-p*3],F:[21,0],B:[-21,0],ear:-p*.08,up:1}},
// Both hands on his head: he cannot believe it
wow:t=>({x:-2,y:2+wave(t,3,1),lean:-.09,head:wave(t,3,.05),f:[38,-106],b:[-36,-106],F:[20,0],B:[-18,0],ear:-.18+wave(t,3,.04),up:1}),
ask:t=>{const w=wave(t,2.8);return{x:3,y:2,lean:.1,head:.09+w*.04,f:[66+w*3,-52-w*4],b:[-44-w*2,-34-w*4],F:[20,0],B:[-17,0],ear:.04+w*.05}},
point:t=>{const w=wave(t,5);return{x:5,y:2,lean:.14,head:-.03,f:[80+w*3,-60],b:[-38,-28],F:[24,0],B:[-18,0],ear:.05}},
drink:t=>{const g=wave(t,6);return{x:-2,y:1,lean:-.14,head:-.24+g*.02,f:[35,-88+g],b:[-44,-26],F:[18,0],B:[-17,0],ear:.22}},
// On his back under the bar. In his own picture the ceiling is to the right. k = how far it is up
bench:(t,k=0)=>({x:0,y:0,lean:0,head:-.1+wave(t,19,.03),f:[58+k*24,-66],b:[48+k*24,-78],F:[-28+wave(t,8,4),2],B:[-25-wave(t,8,4),-12],ear:-.1})};
const FACE_OF={wind:'wind',hit:'hit',hurt:'hurt',end:'end',charge:'wind',paw:'wind',wow:'hit',bench:'hurt',puff:'puff'},EASE_RATE={hit:15,hurt:12.5,charge:12};
// Whatever is different when the pose changes fades away with a little spring, so nothing ever jumps. was = an object that remembers him from one picture to the next
function easeInto(P,name,t,was){const flat=[P.x,P.y,P.lean,P.head,P.ear,...P.f,...P.b,...P.F,...P.B,P.up||0,name==='bench'||P.bar!==undefined?1:0];if(!was||still.matches)return flat;
  if(!was.now||t<was.at||t-was.at>.4){was.off=null}else if(was.name!==name){was.off=was.now.map((v,i)=>v-flat[i]);was.from=was.at}
  let v=flat;if(was.off){const k=t-was.from,r=EASE_RATE[name]||8.5,m=Math.exp(-r*k)*(Math.cos(r*.8*k)+1.25*Math.sin(r*.8*k));v=flat.map((q,i)=>q+was.off[i]*m);if(k>1)was.off=null}
  was.now=v;was.at=t;was.name=name;return v}
// Where the elbow or knee goes, between a and b. side = which way it bends
function bendAt([ax,ay],[bx,by],p,q,side){let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||1;const m=Math.min(d,p+q-.5);dx/=d;dy/=d;const u=(p*p-q*q+m*m)/(2*m),h=Math.sqrt(Math.max(0,p*p-u*u))*side;return{mid:[ax+dx*u-dy*h,ay+dy*u+dx*h],end:[ax+dx*m,ay+dy*m]}}
// o: k = how far along the pose is, hand = what the front hand holds, bare = no gloves, bar = draw the barbell, was = see easeInto
function buffRabbit(c,name,t=0,o={}){
  const L=ROYAL,P=RABBIT_POSES[name](t,o.k),[x,y,lean,head,ear,fx,fy,bx,by,Fx,Fy,Bx,By,up,reach]=easeInto(P,name,t,o.was),{fur,skin,w,r}=L,dark=shade(fur,-.2),hip=[HIP[0]+x,HIP[1]+y];
  const turn=([a,b])=>{const X=a-HIP[0],Y=b-HIP[1],s=Math.sin(lean),q=Math.cos(lean);return[hip[0]+X*q-Y*s,hip[1]+X*s+Y*q]};
  const leg=(from,foot,col)=>{const j=bendAt([hip[0]+from,hip[1]+4],[foot[0]-2,Math.min(-6,foot[1]-6)],P.sit?20:15,P.sit?20:15,-1);limb(c,`M${hip[0]+from} ${hip[1]+4}L${j.mid}L${j.end}`,17,col);el(c,j.end[0]+6,j.end[1]+1,P.sit?9:14,P.sit?12:7,skin)};
  const arm=(sx,to,col,front)=>{const s=turn([sx,SHOULDER+5]),long=[25+reach*8,25+reach*7],side=front?1:1-2*Math.max(0,Math.min(1,up)),j=bendAt(s,to,...long,side),[mx,my]=j.mid,[hx,hy]=j.end,a=Math.atan2(my-s[1],mx-s[0]),z=Math.atan2(hy-my,hx-mx);
    limb(c,`M${s}L${j.mid}L${j.end}`,14,col);
    // The muscle, on the upper arm
    at0(c,s[0]+(mx-s[0])*.5,s[1]+(my-s[1])*.5,a,1,c=>{el(c,0,0,long[0]*.56,12.5,col);el(c,0,0,long[0]*.56-1.5,11,col,null);curve(c,`M${-long[0]*.24} -5q${long[0]*.24} -5 ${long[0]*.5} 0`,null,L.buff,3)});curve(c,`M${s}L${j.mid}L${j.end}`,null,col,13);
    at0(c,hx,hy,z,1,c=>{const own=front&&o.hand;if(own)at0(c,4,0,-z,1,own);if(o.bare){el(c,3,0,8,8,skin);return}rr(c,-7,-8,8,16,3,'#fff',INK,2.4);el(c,9,0,13,12,'#e0435e');el(c,5,-9,7,5,'#e0435e',INK,2.6,-.3);curve(c,'M12-6q5 3 4 8',null,'#f58aa0',3)})};
  at0(c,hip[0]-27,hip[1]+5+wave(t,3,1),0,1,c=>el(c,0,0,10,10,skin));
  leg(-13,[Bx,By],dark);arm(-w*.74,[bx,by],dark);leg(12,[Fx,Fy],fur);
  // The body. His chest fills and empties
  c.save();c.translate(...hip);c.rotate(lean);const air=name==='puff'?1+wave(t,5.4,.045):1+wave(t,2.6,.014);c.scale(air,1);c.translate(-HIP[0],-HIP[1]);const sh=SHOULDER;
  const body=`M${-w*.42} ${sh-7}C${-w*1.02} ${sh-5} ${-w*1.04} ${sh+13} ${-w*.86} ${sh+25}Q${-w*.66} ${sh+38} ${-w*.68} -20Q${-w*.6} -11 0 -10Q${w*.6} -11 ${w*.68} -20Q${w*.66} ${sh+38} ${w*.9} ${sh+25}C${w*1.16} ${sh+10} ${w*1.04} ${sh-6} ${w*.46} ${sh-7}Z`;
  curve(c,body,fur);c.save();c.clip(new Path2D(body));el(c,w*.28,-36,w*.72,30,L.belly,null);c.restore();curve(c,body,null);L.over(c,w,sh);c.restore();
  // The bar is behind his face
  if(o.bar)at0(c,1+x,P.bar+(fy-P.f[1]),wave(t,3,.02),1,c=>barbell(c));
  c.save();c.translate(...turn([2,SHOULDER-22]));c.rotate(lean*.45+head);const face=FACE_OF[name]||'idle';
  headOf(c,{...L,ear:(c,ex,ey,k)=>{c.save();c.translate(ex*.75,ey+5);c.rotate(-ear*(ex>0?.8:1.1));c.translate(-ex*.75,-ey-5);L.ear(c,ex,ey,k);c.restore()}},face==='puff'?'hit':o.happy?'happy':face,t,face==='puff'?'sleep':0);c.restore();
  arm(w*.72,[fx,fy],fur,1)}
