// Ellie and Ada, who give quests together. First names only: nothing else about them belongs in the game
"use strict";
const plait=(c,pts,col,w=8)=>{for(const[i,[x,y,a]]of pts.entries())el(c,x,y,w,w*.68,col,INK,2.6,a+(i%2?.5:-.5))};
const broom=c=>{c.save();c.translate(-86,2);c.rotate(-.06);c.scale(.9,.9);thick(c,'M0 0V-128',6,'#b97a4a');curve(c,'M-7-126C-30-150-34-186-27-216L-17-208L-9-222L0-210L10-223L17-208L28-215C34-186 30-150 7-126Z','#c99a5b');curve(c,'M-5-134Q-18-164-17-200M0-134V-202M5-134Q18-164 17-200',null,'#8b5f34',2.6);rr(c,-10,-138,20,9,3,'#e0435e');c.restore()};
// A tiny black heart for the hoodie
function tinyHeart(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);curve(c,'M0 9C-20-6-9-19 0-8C9-19 20-6 0 9Z',INK,null);c.restore()}
function girl(c,t,o){const E=o.ellie,hy=-152+wave(t,2.2,1.2),skin='#ffdcc4',hair='#ecc987',dk='#b98f4f',top=E?'#2f7fd0':'#f4eadb',sleeve=E?'#2d3a66':top,legs=E?'#2f2f42':'#6f7fa8';
  c.save();c.scale(o.h,o.h);
  // Loose hair and the ends of the braids, behind her
  curve(c,`M-41 ${hy+4}C-50 ${hy-54} 50 ${hy-54} 41 ${hy+4}Q36 ${hy+30} 0 ${hy+30}Q-36 ${hy+30} -41 ${hy+4}Z`,hair);if(!E)for(const k of[-1,1])plait(c,[[k*37,hy+22,k*.9],[k*38,hy+32,k*.9],[k*37,hy+42,k*.9]],hair,7);
  for(const k of[-1,1]){thick(c,`M${k*12}-54V-14`,14,legs);curve(c,`M${k*13-11} 0Q${k*13-12+k*2}-15 ${k*13+k*3}-14Q${k*13+12+k*4}-13 ${k*13+12+k*4} 0Z`,E?'#e0435e':'#fff')}
  if(E)thick(c,'M-23-108Q-42-86-36-62',12,sleeve),el(c,-36,-56,7,7.5,skin);
  // Sweatshirt or hoodie
  const B='M-27-110Q-22-119-11-119H11Q22-119 27-110L31-54Q0-46-31-54Z';curve(c,B,top);c.save();c.clip(new Path2D(B));
  if(!E)for(const[x,y]of[[-21,-101],[-9,-93],[-22,-82],[-10,-72],[-23,-62],[10,-99],[22,-91],[11,-80],[23,-72],[10,-61]])tinyHeart(c,x,y,.27);
  c.restore();curve(c,E?'M-30-59Q0-51 30-59':'M-30-60Q0-52 30-60',null,E?'#2d3a66':'#d8c9b2',5);curve(c,B,null);
  if(E){curve(c,'M-15-119Q0-104 15-119',null,INK,10);curve(c,'M-15-119Q0-104 15-119',null,'#2d3a66',5);
    // A made-up wizard school crest: four colors, a star and a ribbon
    const Q='M-14-100Q0-105 14-100V-83Q12-71 0-65Q-12-71-14-83Z';c.save();c.clip(new Path2D(Q));for(const[x,y,k]of[[-15,-106,'#c8453b'],[0,-106,'#3f9a63'],[-15,-85,'#f0b93a'],[0,-85,'#3a5fb5']])rr(c,x,y,15,21,0,k,null);c.restore();curve(c,'M0-103V-66M-14-85H14',null,'#ffe9a3',2);curve(c,Q,null,INK,5);curve(c,Q,null,'#ffc933',2.4);star(c,0,-85,6.5,'#fff7c9',INK,1.6);curve(c,'M-18-69Q0-55 18-69L15-61Q0-49-15-61Z','#ffc933',INK,2)}
  else{curve(c,'M0-112V-55',null,INK,4.6);curve(c,'M0-112V-55',null,'#cfd4da',1.8);curve(c,'M-25-113Q-14-126 0-110Q14-126 25-113Q12-99 0-105Q-12-99-25-113Z',shade(top,-.07))}
  // Head
  for(const k of[-1,1])el(c,k*37,hy+7,6.5,8.5,skin);curve(c,`M-37 ${hy}C-37 ${hy-44} 37 ${hy-44} 37 ${hy}C37 ${hy+24} 20 ${hy+38} 0 ${hy+38}C-20 ${hy+38} -37 ${hy+24} -37 ${hy}Z`,skin);for(const k of[-1,1])el(c,k*24,hy+17,7.5,4.8,'#f2807a5c',null);
  for(const k of[-1,1]){eye(c,k*14.5,hy+3,8,E?10:11.5,{iris:'#fff',pupil:.64,look:E?0:-.12});if(E)el(c,k*14.5,hy+3,4.6,6.6,null,'#6f9cc0',1.7);curve(c,`M${k*7} ${hy-12}Q${k*15} ${hy-18} ${k*24} ${hy-11}`,null,dk,3.6)}
  curve(c,`M-3 ${hy+14}q3 3 6 0`,null,shade(skin,-.3),2.6);if(E){curve(c,`M-14 ${hy+20}Q0 ${hy+38} 14 ${hy+20}Q0 ${hy+23} -14 ${hy+20}Z`,'#fff',INK,2.6)}else curve(c,`M-8 ${hy+24}Q0 ${hy+29} 9 ${hy+23}`,null,INK,3);
  // Hair parted in the middle, with a braid along each side
  curve(c,`M-41 ${hy+6}C-50 ${hy-60} 50 ${hy-60} 41 ${hy+6}Q34 ${hy-3} 28 ${hy-13}Q13 ${hy-16} 0 ${hy-28}Q-13 ${hy-16} -28 ${hy-13}Q-34 ${hy-3} -41 ${hy+6}Z`,hair);curve(c,`M0 ${hy-28}V${hy-43}`,null,dk,2.4);for(const k of[-1,1])curve(c,`M${k*6} ${hy-26}Q${k*16} ${hy-20} ${k*25} ${hy-17}`,null,dk,2);
  for(const k of[-1,1])plait(c,[[k*10,hy-37,k*.3],[k*20,hy-32,k*.6],[k*29,hy-25,k*.9],[k*36,hy-15,k*1.1],[k*39,hy-4,k*1.4]],hair,6.4);
  if(E){plait(c,[[36,hy+18,1.2],[37,hy+29,1.2],[35,hy+40,1.4],[32,hy+51,1.5],[30,hy+62,1.5]],hair,8);curve(c,`M23 ${hy+72}Q29 ${hy+90} 27 ${hy+94}Q38 ${hy+86} 36 ${hy+72}Z`,hair,INK,2.6);rr(c,22,hy+67,15,7,3,'#ff6fa3',INK,2.4);
    // The wand
    thick(c,'M25-107Q46-88 58-104',12,sleeve);c.save();c.translate(61,-110);c.rotate(-.95+wave(t,2.4,.1));rr(c,-9,-3,20,6,3,'#7a4a2e',INK,2.4);curve(c,'M11-2.2L46-1V1L11 2.2Z','#a5693f',INK,2.4);star(c,58,0,11+wave(t,5,2),'#ffe07a');for(const[x,y,q]of[[74,-14,0],[50,-19,2],[76,13,4]])star(c,x,y,4+wave(t+q,4,1.6),'#fff7c9',INK,1.4);c.restore();el(c,61,-110,7.5,7.5,skin)}
  else{for(const k of[-1,1]){thick(c,`M${k*24}-107Q${k*46}-80 ${k*11}-79`,12,sleeve);for(const[x,y]of[[31,-96],[33,-84],[22,-79]])tinyHeart(c,k*x,y,.23)}for(const k of[-1,1])el(c,k*5.5,-82,7,8.5,skin,INK,2.8,k*.25);curve(c,'M-7-85h5m-5 5h5M3-85h5m-5 5h5',null,INK,1.7)}
  c.restore()}
Object.assign(CAST,{
ellie:{n:'Ellie',role:'Gives quests with Ada',feel:'Loves wizards. Quite sure that Dot is a magical cat, and that every quest needs a wand.',look:'Blonde braids with a pink hair tie, a blue sweatshirt with a wizard school crest and navy sleeves, a wand, and a broom that is ready to fly.',bg:'#c3c0ea',draw:(c,t,alone)=>{if(!alone)broom(c);girl(c,t,{h:1,ellie:1})}},
ada:{n:'Ada',role:'Gives quests with Ellie',feel:'Quiet, kind and very observant. Notices the one thing that everybody else missed.',look:'A bit shorter than Ellie, with two blonde braids across the top of her head, big brown eyes, and a cream hoodie covered in little black hearts.',bg:'#f3c9b4',draw:(c,t)=>girl(c,t,{h:.86})}});
