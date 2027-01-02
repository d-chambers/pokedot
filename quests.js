// Who gives which missions, in story order. Finish all of somebody's missions and they point Dot to the next person.
// who = a name in CAST, or luna. with = who stands next to the one who talks. next = where to find the next person, said once everything is done ('' while undecided).
// letter = what it says in the letter that Luna brings. alone = nobody sends Dot there: it starts at home.
// A mission has: id (kept in the save), n and d for its button and its sign, page = its level, say = what the giver calls after Dot. dot = what Dot thinks instead, on his way.
// Grandpa's, Ellie's, Grandma's and Luna's lines are recorded in voice-NAME.js, so change both together. A recording is called hello, half, done, or the mission's id.
"use strict";
const lv=id=>'coop.html?level='+id;
const QUEST_GIVERS=[
{who:'millie',missions:[{id:'coop',n:'The chicken coop',d:'Clear out the mice and the spiders',page:'coop.html'}],next:'Grandpa needs a hand too. He’s waiting by the signpost!'},
{who:'grandpa',hello:'I hear you catch rodents now. Well, I got two jobs for you, if you’re up for them.',half:'Nice work, Dot! One down, one to go.',next:'',
 missions:[{id:'crawl',n:'The crawl space',d:'Something is squeaking under the apartment',page:lv('crawl'),say:'Something’s squeaking under the apartment. Take a look, would you? And mind your head.'},
 {id:'shop',n:'Grandpa’s Shop',d:'Sawdust, tools and tougher rodents',page:lv('shop'),say:'My shop is full of critters. And that darn chisel got my thumb again!'}]},
{who:'ellie',with:'ada',hello:'Polkadot! Mice keep running in and out of Royal’s pen. I think it’s magic!',half:'It worked! You really are magic! But we still need you, Polkadot.',next:'That’s all we have for you, Dot! Go and see Grandma. She might have some jobs. She’s always trying to give Grandpa jobs!',
 missions:[{id:'royal',n:'Royal’s pen',d:'A rabbit, a hole, and a lot of tunnels',page:lv('royal'),say:'Take your wand! Oh. You have a net. That works too.'},
 {id:'ted',n:'Ted’s trailer',d:'Bumps in the night, and a lot of junk',page:lv('ted'),say:'Something goes bump in Ted’s trailer. I think it’s a ghost! A nice one, maybe.'},
 {id:'feeders',n:'The bird feeders',d:'The seeds keep disappearing',page:lv('feeders'),say:'The bird seeds keep disappearing. That’s a vanishing spell! Or somebody is hungry.'}]},
{who:'grandma',hello:'Dot! Look at you, skin and bones. Eat something. Then I have three little jobs.',half:'Back already? Sit down, eat up, and then off you go again.',next:'All done! You’ve earned a second dinner. Oh, and there’s an owl with your mail.',
 missions:[{id:'sheshed',n:'The She Shed',d:'Somebody in there keeps asking who',page:lv('sheshed'),say:'Something in my She Shed keeps asking “who?” It’s MY shed. That’s who!'},
 {id:'pantry',n:'Grandma’s pantry',d:'The cookies do not add up',page:lv('pantry'),say:'I saw a mouse in the pantry! I told Grandpa to take care of it, and he said he would. Eventually. Can you go handle that mouse?'},
 {id:'basement',n:'The basement',d:'Nothing is down there, and it ate the lettuce',page:lv('basement'),say:'Grandpa says there’s nothing in the basement. Well, nothing just ate all my lettuce and tomatoes.'}]},
// Prince writes these, and nobody says so. They get a little more pleased with themselves each time
{who:'luna',letter:'Most noble Polkadot! Word of your whiskers has crossed the street. Scoundrels have seized the park, and only YOU can save it. Please, take your time.',hello:'Mail for Dot! There’s no name on it. Now, whoooo could it be from?',
 missions:[{id:'park',n:'The park',d:'Scoundrels, says the letter',page:lv('park')}]},
{who:'luna',letter:'Magnificent Polkadot! You came back! How... wonderful. Now the duck pond weeps for a hero of your generous size. The goose is a darling. Do turn your back.',hello:'Another letter, Dot. This one looks very pleased with itself.',
 missions:[{id:'pond',n:'The duck pond',d:'The goose is a darling, says the letter',page:lv('pond')}]},
{who:'luna',letter:'Incomparable Polkadot! One last triumph awaits you, in the garden across the street. Come alone. Come tired. It is a brilliant plan. Garden! I meant garden.',hello:'This one didn’t come far. But an owl never tells whoooo.',
 missions:[{id:'garden',n:'Poppy’s garden',d:'Come alone, says the letter',dot:'(It’s a trap, of course. But I must meet whoever has such lovely handwriting.)',page:lv('garden')}]},
// Ivy did this. Dot thinks the first line, and the second one after the door has closed
{alone:true,hello:'(The carrier is open, and somebody left a trail of snacks. How thoughtful.)',half:'(Ah.)',
 missions:[{id:'finale',n:'The cat carrier',d:'Why is the cat carrier open?',page:lv('finale')}]}
];
for(const g of QUEST_GIVERS)if(g.next!==undefined)g.done=g.next||'That’s everything I’ve got, Dot. Somebody else is sure to need you soon. Go check with Ellie and Ada, but don’t let them put you up to mischief!';
// Every mission, in story order, and how many of them are finished
const STORY_ORDER=QUEST_GIVERS.flatMap(g=>g.missions),stageOf=done=>STORY_ORDER.filter(m=>done.includes(m.id)).length;
// The first person with something left to do. If nobody has, the last one, with nothing left
const giverNow=done=>QUEST_GIVERS.find(g=>g.missions.some(m=>!done.includes(m.id)))||QUEST_GIVERS.at(-1);
const giverName=g=>[g.who,g.with].filter(Boolean).map(k=>k==='luna'?'Luna':CAST[k].n).join(' and ');
// Which of those lines it is: hello, half or done
function giverLine(g,done){const left=g.missions.filter(m=>!done.includes(m.id)).length;return !left?'done':left<g.missions.length?'half':'hello'}
const giverSays=(g,done)=>g[giverLine(g,done)]||'';
// The signs at the fork: one new mission at a time, in story order, because the town builds on that order. A finished one stays, with a check mark, until the one after the next needs its place.
function signsOf(g,done){const two=[],open=g.missions.find(m=>!done.includes(m.id));g.missions.forEach((m,i)=>{if(done.includes(m.id))two[i%2]=m});if(open)two[g.missions.indexOf(open)%2]=open;return two}
// What Luna reads to Dot: the letter, and who it says it is from
const readOut=g=>g.letter+' A friend.';
