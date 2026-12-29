// Places outside, shared by the opening and the main screen. The picture is 960 by 540.
"use strict";
function drawYard(c){curve(c,'M0 380Q240 330 480 366T960 350V540H0Z','#7fae48',INK,4);curve(c,'M0 440Q300 410 620 436T960 424V540H0Z','#93c353',INK,4);for(let x=-10;x<970;x+=62){if(x>560&&x<900)continue;rr(c,x,372,16,64,4,'#fff4e0',INK,3)}}
// The chicken coop, standing on y. o: t, eyes = mice peep out, lit = somebody lives here now, studio = Millie's hopeful sign
function drawCoop(c,x,y,o={}){c.save();c.translate(x,y);rr(c,-118,-150,236,140,4,'#a4493d',INK,5);for(let i=-88;i<118;i+=30)curve(c,`M${i}-148V-12`,null,'#7c3228',3);poly(c,[[-146,-142],[-30,-226],[30,-226],[146,-142]],'#5b4660',INK,5);rr(c,-30,-88,60,78,30,o.lit?'#6b4326':'#2b1a1c',INK,5);if(o.lit)el(c,0,-42,20,28,'#ffcf6b88',null);
  curve(c,'M-24-10L-66 34H-22L24-10Z','#c98d4c');for(let i=1;i<4;i++)curve(c,`M${-28-i*10} ${-10+i*11}h42`,null,INK,3);rr(c,56,-112,40,36,4,'#ffdf94',INK,4);curve(c,'M76-112V-76',null,INK,3);for(const i of[-104,96])rr(c,i,-14,14,26,2,'#7a5a3c',INK,3);
  if(o.lit){rr(c,-96,-112,40,36,4,'#ffdf94',INK,4);curve(c,'M-76-112V-76',null,INK,3);curve(c,'M-140-140Q-70-112 0-136T140-140',null,INK,3);for(let i=0;i<9;i++){const u=-126+i*31.5;poly(c,[[u-8,-134+Math.sin(i*1.2)*5],[u+8,-134+Math.sin(i*1.2)*5],[u,-116+Math.sin(i*1.2)*5]],['#ffc933','#7ed8c3','#ff9fb8'][i%3],INK,2)}}
  if(o.studio){c.save();c.translate(0,-184);c.rotate(-.05);rr(c,-78,-20,156,36,5,'#fff8ea',INK,4);c.fillStyle='#e0435e';c.font='800 19px Grandstander,sans-serif';c.textAlign='center';c.fillText('ART STUDIO',0,-1);c.fillStyle=INK;c.font='800 11px Grandstander,sans-serif';c.fillText('opening soon!',0,11);c.restore()}
  // Somebody small is watching from the doorway
  if(o.eyes)for(const[a,b]of[[-12,-52],[8,-34]])if(((o.t||0)+a)%2.3>.15)for(const d of[-4,4])el(c,a+d,b,2.6,3,'#ffe79a',null);c.restore()}
