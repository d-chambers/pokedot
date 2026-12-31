// The scenes between the levels: who says what, and how it looks. No code that draws. Played by between.js on scene.html?NAME
// k = the recording in voice-between.js. cam = where the camera looks, and how close. dot and pd = how they stand (see between.js)
"use strict";
const STORY={
playdough:{n:'The right mouse for the job',next:'index.html?home',where:'crawl',lines:[
{k:'p1',who:'Playdough',s:'So... you’re really not going to eat me?',cam:[610,398,2],pd:{at:'behind'}},
{k:'d1',who:'Polkadot',s:'No. I’m a philosopher. I’m building a city for rodents, in the chicken coop.',cam:[470,320,1.25],pd:{at:'behind'},dot:{aF:[-.5,38]}},
{k:'p2',who:'Playdough',s:'A whole city? Who’s in charge of it?',cam:[560,378,1.5],pd:{at:'front'}},
{k:'d2',who:'Polkadot',s:'Nobody, yet. I need a clever mouse to lead it.',cam:[350,348,1.7],pd:{at:'front'},dot:{aF:[-.9,30]}},
{k:'p3',who:'Playdough',s:'Well... good luck finding one.',cam:[640,398,1.9],pd:{at:'leave',st:'walk',dir:1}},
{k:'d3',who:'Polkadot',s:'You scared everybody under this house, with one flashlight.',cam:[560,280,1.05],pd:{at:'leave',dir:-1},dot:{aF:[.25,44]},shadow:'scary'},
{k:'p4',who:'Playdough',s:'Wait. Me? No, no, no. I don’t want to be in charge!',cam:[610,388,2],pd:{at:'front',st:'hurt'}},
{k:'d4',who:'Polkadot',s:'And that is how I know you’re the right mouse for the job.',cam:[345,328,2],pd:{at:'front'},dot:{happy:1,aF:[-.6,36]}},
{k:'p5',who:'Playdough',s:'That doesn’t make any sense.',cam:[600,398,2],pd:{at:'front'}},
{k:'d5',who:'Polkadot',s:'Plato said the best leader is the one who doesn’t want to lead.',cam:[470,300,1.25],pd:{at:'front'},dot:{aF:[-1.2,36]}},
{k:'p6',who:'Playdough',s:'Plato? Did he live in a can, too?',cam:[640,378,1.9],pd:{at:'can'}},
{k:'d6',who:'Polkadot',s:'No. But he did write about a cave.',cam:[350,338,1.8],pd:{at:'can'},dot:{aF:[-.7,30]}},
{k:'p7',who:'Playdough',s:'Would I get a hat?',cam:[650,358,2.3],pd:{at:'can'}},
{k:'d7',who:'Polkadot',s:'You can have a hat.',cam:[500,290,1.2],pd:{at:'can'},dot:{happy:1,aF:[-.9,44]},hat:'flies'},
{k:'p8',who:'Playdough',s:'All right. I’ll try. But only until you find somebody better.',cam:[655,358,2.1],pd:{at:'can',hat:1}},
{k:'d8',who:'Polkadot',s:'That’s just what the right mouse would say.',cam:[540,270,1],pd:{at:'can',hat:1},dot:{happy:1,aF:[-.5,34]},shadow:'mayor',hold:2.2}]},
// After Grandpa's Shop. In the Ethics, Aristotle says that people learn to build by building
carpenter:{n:'Somebody with a chisel',next:'index.html?home',where:'shop',lines:[
{k:'c1',who:'Carpenter',s:'A job? For me? You saw that stool.',cam:[650,370,1.6],rat:{}},
{k:'e1',who:'Polkadot',s:'I did. What else have you made?',cam:[370,340,1.6],rat:{},dot:{aF:[-.4,34]}},
{k:'c2',who:'Carpenter',s:'A table. Well... it was a table.',cam:[540,360,1.25],rat:{dir:1,at:'table'}},
{k:'e2',who:'Polkadot',s:'What happened to it?',cam:[400,350,1.5],rat:{at:'table'},dot:{lean:.16,aF:[.3,34]}},
{k:'c3',who:'Carpenter',s:'Somebody put a cup on it.',cam:[840,390,1.8],rat:{at:'table',sad:1}},
{k:'e3',who:'Polkadot',s:'Aristotle said we learn to build by building.',cam:[450,300,1.15],rat:{},dot:{aF:[-1.1,38]}},
{k:'c4',who:'Carpenter',s:'Yeah? Did his stools fall over, too?',cam:[650,370,1.7],rat:{}},
{k:'e4',who:'Polkadot',s:'I’m sure the first ones did.',cam:[360,330,1.8],rat:{},dot:{happy:1,aF:[-.5,34]}},
{k:'c5',who:'Carpenter',s:'Nobody ever let me build anything. They just throw shoes at me.',cam:[640,380,2],rat:{sad:1}},
{k:'e5',who:'Polkadot',s:'We have a whole city to build. And I don’t even wear shoes.',cam:[470,310,1.2],rat:{},dot:{happy:1,aF:[.2,44]}},
{k:'c6',who:'Carpenter',s:'All right, boss. I’m in!',cam:[650,370,1.8],rat:{st:'wind'}},
{k:'c7',who:'Carpenter',s:'And the first thing I’m building is a chair, just for you. Have a seat!',cam:[540,320,1.1],rat:{point:1}},
{k:'e6',who:'Polkadot',s:'Thank you. I think I’ll stand.',cam:[470,330,1.2],rat:{},dot:{aF:[.7,28]},crash:1.75,hold:1.6},
{k:'e7',who:'Polkadot',s:'And take that with you. Grandpa’s thumb can’t take any more chiseling.',cam:[560,350,1.35],rat:{},dot:{aF:[-.4,42]},crash:-1,hold:2.2}]},
// After Ted's Place. The two possums are only called by what they are
buck:{n:'One cat’s junk',next:'index.html?home',where:'junk',lines:[
{k:'b1',who:'Cousin Buck',s:'You did it, cousin! You whupped ’em both!',cam:[400,350,1.4],buck:1},
{k:'f1',who:'Polkadot',s:'Are they all right? They aren’t moving.',cam:[560,350,1.15],dot:{lean:.2,aF:[.3,40]}},
{k:'b2',who:'Cousin Buck',s:'Aw, don’t you worry. They’re just playin’ possum.',cam:[430,350,1.6],buck:1},
{k:'v1',who:'Possum',s:'We are not playing. We are extremely dead.',cam:[670,430,2],lead:'peek'},
{k:'m1',who:'The other possum',s:'Yeah. Super dead.',cam:[850,430,2],lead:'peek',pal:'peek'},
{k:'f2',who:'Polkadot',s:'Why do you keep stealing from Buck?',cam:[330,330,1.5],lead:'peek',pal:'peek',dot:{aF:[-.2,40]}},
{k:'v2',who:'Possum',s:'Because nobody ever gives a possum anything!',cam:[680,390,1.7],lead:'up',pal:'peek'},
{k:'f3',who:'Polkadot',s:'Did you ever ask?',cam:[300,320,1.8],lead:'up',pal:'up',dot:{aF:[-.7,30]}},
{k:'m2',who:'The other possum',s:'...Huh.',cam:[770,390,1.7],lead:'up',pal:'up'},
{k:'b3',who:'Cousin Buck',s:'Well, shoot! Y’all can have half. I just like the company.',cam:[540,350,1.15],lead:'up',pal:'up',buck:1},
{k:'b4',who:'Cousin Buck',s:'And you, cousin! I got you a thank-you present. Ta-da!',cam:[620,280,1],lead:'up',pal:'up',buck:1,tarp:'off'},
{k:'f4',who:'Polkadot',s:'That is a very big pile of junk.',cam:[700,250,1.15],lead:'up',pal:'up',tarp:'gone'},
{k:'b5',who:'Cousin Buck',s:'Nine hubcaps, a hose, and a real good stick. It’s all yours!',cam:[430,350,1.5],lead:'up',pal:'up',tarp:'gone',buck:1},
{k:'f5',who:'Polkadot',s:'Hmm. One cat’s junk is another mouse’s city wall.',cam:[290,310,1.7],lead:'up',pal:'up',tarp:'gone',dot:{happy:1,aF:[-1,36]}},
{k:'b6',who:'Cousin Buck',s:'Aw, you goin’ already? I got one more thing to show ya!',cam:[540,280,1],lead:'up',pal:'up',tarp:'gone',buck:1,dot:{aF:[.7,28]},hold:2}]}};
