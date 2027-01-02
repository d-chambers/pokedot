// Every line in the game that has a recording, and who says it. Only the Dev page uses this. The words come from the game's own files where they can
"use strict";
// The script of the opening: who, the words, and which recording of voice.js it is, if any. The game has them in intro.js
const INTRO_SCRIPT=[
['Polkadot','Mrow?'],
['Millie','Polkadot! You have been staring at that thing all morning.',0],
['Millie','You are getting so fat and lazy. You need to find a job!',1],
['Polkadot','Mrow?!'],
['Polkadot','(But I already have a job. I am a philosopher. I think deep thoughts, and you feed me.)',6],
['Millie','I’m turning the chicken coop into my art studio.',2],
['Millie','It’s full of mice and spiders. Go clear it out!',3],
['Ivy','Purrrrr...'],
['Ivy','(Mice? How nice for you.)',4],
['Ivy','(I love mice! So tasty!)',5],
['Polkadot','Mrow.'],
['Polkadot','(All right. If Sisyphus can find meaning in tedious manual labor, maybe I can too.)',7],
['Polkadot','(But I doubt he had to do it before his nap.)',8],
['Polkadot','Most cats eat mice...',9],
['Polkadot','Yuck!',10],
['Polkadot','Thomas More said that first we make thieves, and then punish them.',11],
['Polkadot','We say rodents are thieves, and pests. But we haven’t given them any other path.',12],
['Polkadot','Millie thinks I need a job. Maybe that’s all they need, too.',13],
['Polkadot','Plus, a little education and society, and we could build a real Utopia!',14],
['Polkadot','But I will have to catch and teach them first.',15]];
// What the bosses shout in the middle of a fight
const SHOUTS={eek2:['playdough','Not again!'],eek3:['playdough','Oh no!'],ow1:['carpenter','Ow!'],ow2:['carpenter','Ouch! Hey!'],stuck:['carpenter','Aw, nuts! It’s stuck!'],form:['royal','Nice form, bro!'],puff:['royal','Phew! Good set.'],water:['royal','Water break!'],heavy:['royal','Watch this, bro. New personal best!'],help:['royal','Uh... bro? A little help?'],
jar:['the-mouse-chef','Who has been in my cookie jar?'],order:['the-mouse-chef','Order up! More mice to the kitchen!'],cooks:['the-mouse-chef','Too many cooks? There is no such thing!'],soup:['the-mouse-chef','Soup’s on!'],hat:['the-mouse-chef','Hey! Watch the hat!'],hungry:['the-mouse-chef','All right, all right, you win! Are you hungry? You look hungry.']};
// The words of concepts/voice-mayor.js
const MAYOR_WORDS={pile:'Um, Dot? Everybody takes a little extra from the scrap pile. Just a little! But now it’s nearly gone. What would you do?',ant:'Dot, there’s an ant outside. It isn’t attacking. It just asked if we have any food left. What would you do?',spiderin:'A spider came to the door last night. It has a sore leg. You let the ant in, so... I’m letting the spider in. It says it can make webs for us.',spiderfed:'A spider came to the door last night. It has a sore leg. You fed the ant, so... I’m letting the spider in. It says it can make webs for us.',spiderout:'A spider came to the door last night. You sent the ant away, so... I sent the spider away too. And I had them fix up all the hubcaps, so they’re stronger now.',help:'I’ve been watching how you do it. If you like, I could give everybody a job. You can still change it!',bed:'Stay in bed tonight, Dot. I think... I think we can do this one ourselves.',lost:'It’s all right, Dot. We remember most of it.',did:'We did it, Dot. All by ourselves!',rule:'We kept the rule.',split:'We shared the work.',trust:'We trusted each other.',read:'And the spider wants to know if it can learn to read.',none:'And they didn’t get a single book.',few:'We lost a few books, but we remember what’s in them.'};
// The names in the scripts, and which character that is
for(const k in SCENES)Object.assign(SHOUTS,SCENES[k].shouts);
const SPEAKER_OF={Luna:'luna',Epicurus:'epicurus',Prince:'prince',Arlow:'the-capybara','The TV':'the-tv',Chestnut:'the-stuck-squirrel','The mouse chef':'the-mouse-chef','The goose':'the-goose',Poppy:'poppy',Grandpa:'grandpa',Grandma:'grandma',Polkadot:'polkadot',Millie:'millie',Ivy:'ivy','???':'playdough',Playdough:'playdough',Carpenter:'carpenter',Ellie:'ellie',Royal:'royal','Cousin Buck':'buck',Possum:'the-leader','The other possum':'the-muscle'};
for(const k in SCENES)Object.assign(BARKS,SCENES[k].barks&&{[k]:SCENES[k].barks},SCENES[k].foeBarks);
const BARK_WHEN={again:'After a nap',caught:'Catching somebody',flee:'A bug runs away',ouch:'Getting hurt',milk:'Drinking milk',low:'Low on health',woke:'It woke up',nobug:'Netting a bug',rush:'More arrive',go:'A fight is won',crate:'Breaking a crate',tool:'Finding a tool',glue:'Stuck in glue',idle:'Standing still',stash:'Finding Grandma’s secret snacks'};
// who = the character, s = the words, at = where in the game, v = the recording, or nothing if there is none yet
const ALL_LINES=(()=>{const L=[],add=(who,s,at,v)=>L.push({who,s,at,v});
for(const[who,s,i]of INTRO_SCRIPT)if(i!==undefined)add(SPEAKER_OF[who],s,'The opening',SPOKEN[i]);
add('millie',QUEST_GIVERS[0].done,'The signpost',MILLIE_SAYS.done);for(const k in DOT_SAYS)add('polkadot',QUEST_GIVERS.at(-1)[k]||QUEST_GIVERS.flatMap(g=>g.missions).find(m=>m.id===k).dot,'The signpost',DOT_SAYS[k]);
for(const k in ELLIE_SAYS)add('ellie',QUEST_GIVERS[2][k]||QUEST_GIVERS[2].missions.find(m=>m.id===k)?.say||giverSays(QUEST_GIVERS[2],['royal']),'The signpost',ELLIE_SAYS[k]);
for(const k in GRANDMA_SAYS)add('grandma',QUEST_GIVERS[3][k]||QUEST_GIVERS[3].missions.find(m=>m.id===k)?.say||QUEST_GIVERS[3].done,'The signpost',GRANDMA_SAYS[k]);
for(const k in LUNA_SAYS){const g=QUEST_GIVERS.find(g=>g.letter&&k.startsWith(g.missions[0].id)),reads=k.endsWith('letter');add('luna',reads?readOut(g):g.hello,reads?'Reading a letter':'Bringing a letter',LUNA_SAYS[k])}
for(const k in GRANDPA)add('grandpa',QUEST_GIVERS[1][k]||QUEST_GIVERS[1].missions.find(m=>m.id===k)?.say||giverSays(QUEST_GIVERS[1],['crawl','shop']),'The signpost',GRANDPA[k]);
for(const k in STAGES){const name=SCENES[k]?.n||'The chicken coop',talks=SCENES[k]?.talks||THOUGHTS.map(a=>a.map(s=>({s})));talks.forEach((talk,n)=>talk.forEach((p,i)=>add(p.who?SPEAKER_OF[p.who]:'polkadot',p.s,name,p.v?BOSS_SAYS[p.v]:DOT_THINKS[k+n+i])))}
for(const k in SHOUTS)add(...SHOUTS[k],'In the fight',BOSS_SAYS[k]);
for(const k in STORY)for(const l of STORY[k].lines)if(!l.sound)add(SPEAKER_OF[l.who],l.s,'Scene: '+STORY[k].n,TOLD[l.k]);
const BARK_WHO={};for(const k in SCENES)if(SCENES[k].barkWho)for(const b of[k,...Object.keys(SCENES[k].foeBarks||{})])BARK_WHO[b]=SCENES[k].barkWho;
for(const k in BARKS)BARKS[k].forEach((s,i)=>add(BARK_WHO[k]||'polkadot',s,STAGES[k]?'Starting a level':BARK_WHEN[k]||'Meeting a new animal',DOT_BARKS[k+i]));
for(const k in TOWN_SAYS)add(SPEAKER_OF[TOWN_SAYS[k][0]],TOWN_SAYS[k][1],'Rodent Town',VOICE_TOWN[k]);
for(const k in MAYOR_SAYS)add('playdough',MAYOR_WORDS[k],'City mock-up 8',MAYOR_SAYS[k]);
return L})();
