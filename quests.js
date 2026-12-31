// Who gives which missions, in story order. Finish all of somebody's missions and they point Dot to the next person.
// who = a name in CAST. next = where to find the next person, said once everything is done (leave '' while undecided).
// A mission has: id (kept in the save), n and d for its button, page = its level ('' until it is built), soon = said when it is not built,
// say = what the giver calls after Dot. Grandpa's lines are recorded in voice-grandpa.js, so change both together.
"use strict";
const QUEST_GIVERS=[
{who:'millie',missions:[{id:'coop',n:'The chicken coop',d:'Clear out the mice',page:'coop.html'}],next:'Grandpa needs a hand too. He’s waiting by the signpost!'},
{who:'grandpa',hello:'I hear you catch rodents now. Well, I got two jobs for you, if you’re up for them.',half:'Nice work, Dot! One down, one to go.',next:'',
 missions:[{id:'crawl',n:'The crawl space',d:'Something is squeaking under the apartment',page:'coop.html?level=crawl',say:'Something’s squeaking under the apartment. Take a look, would you? And mind your head.'},
 {id:'shop',n:'Grandpa’s Shop',d:'Sawdust, tools and tougher rodents',page:'coop.html?level=shop',say:'My shop is full of critters. And that darn chisel got my thumb again!'}]},
// Millie again. Not recorded, so her words are only on the screen
{who:'millie',hello:'Dot, somebody has to check on Royal. Mice keep running in and out of his pen!',next:'',missions:[{id:'royal',n:'Royal’s pen',d:'A rabbit, a hole, and a lot of tunnels',page:'coop.html?level=royal',say:'He’s a very big rabbit. Be nice!'}]}
];
// The first person with something left to do. If nobody has, the last one, with nothing left
const giverNow=done=>QUEST_GIVERS.find(g=>g.missions.some(m=>!done.includes(m.id)))||QUEST_GIVERS.at(-1);
// Which of those lines it is: hello, half or done
function giverLine(g,done){const left=g.missions.filter(m=>!done.includes(m.id)).length;return !left?'done':left<g.missions.length?'half':'hello'}
function giverSays(g,done){const k=giverLine(g,done);return k==='done'?g.next||'That’s everything I’ve got, Dot. Somebody else is sure to need you soon.':g[k]}
