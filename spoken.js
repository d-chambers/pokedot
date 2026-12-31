// Every line in the game that has a recording, and who says it. Only the Dev page uses this. The words come from the game's own files where they can
"use strict";
// The words of the recordings in voice.js, in the same order. The game has them in intro.js
const INTRO_WORDS=['Polkadot! You have been staring at that thing all morning.','You are getting so fat and lazy. You need to find a job!','I’m turning the chicken coop into my art studio.','It’s full of mice. Go clear it out!','(Mice? How nice for you.)','(I love mice! So tasty!)',
'(But I already have a job. I am a philosopher. I think deep thoughts, and you feed me.)','(All right. If Sisyphus can find meaning in tedious manual labor, maybe I can too.)','(But I doubt he had to do it before his nap.)','Most cats eat mice...','Yuck!','Thomas More said that first we make thieves, and then punish them.','We say rodents are thieves, and pests. But we haven’t given them any other path.','Millie thinks I need a job. Maybe that’s all they need, too.','Plus, a little education and society, and we could build a real Utopia!','But I will have to catch and teach them first.'];
// What the bosses shout in the middle of a fight
const SHOUTS={eek2:['playdough','Not again!'],eek3:['playdough','Oh no!'],ow1:['carpenter','Ow!'],ow2:['carpenter','Ouch! Hey!'],stuck:['carpenter','Aw, nuts! It’s stuck!']};
// The words of concepts/voice-mayor.js
const MAYOR_WORDS={pile:'Um, Dot? Everybody takes a little extra from the scrap pile. Just a little! But now it’s nearly gone. What would you do?',ant:'Dot, there’s an ant outside. It isn’t attacking. It just asked if we have any food left. What would you do?',spiderin:'A spider came to the door last night. It has a sore leg. You let the ant in, so... I’m letting the spider in. It says it can make webs for us.',spiderfed:'A spider came to the door last night. It has a sore leg. You fed the ant, so... I’m letting the spider in. It says it can make webs for us.',spiderout:'A spider came to the door last night. You sent the ant away, so... I sent the spider away too. And I had them fix up all the hubcaps, so they’re stronger now.',help:'I’ve been watching how you do it. If you like, I could give everybody a job. You can still change it!',bed:'Stay in bed tonight, Dot. I think... I think we can do this one ourselves.',lost:'It’s all right, Dot. We remember most of it.',did:'We did it, Dot. All by ourselves!',rule:'We kept the rule.',split:'We shared the work.',trust:'We trusted each other.',read:'And the spider wants to know if it can learn to read.',none:'And they didn’t get a single book.',few:'We lost a few books, but we remember what’s in them.'};
// The names in the scripts, and which character that is
const SPEAKER_OF={Polkadot:'polkadot',Millie:'millie',Ivy:'ivy','???':'playdough',Playdough:'playdough',Carpenter:'carpenter','Cousin Buck':'buck',Possum:'the-leader','The other possum':'the-muscle'};
const BARK_WHEN={again:'After a nap',caught:'Catching somebody',flee:'A bug runs away',ouch:'Getting hurt',milk:'Drinking milk',low:'Low on health',woke:'It woke up',nobug:'Netting a bug',rush:'More arrive',go:'A fight is won',crate:'Breaking a crate',tool:'Finding a tool',glue:'Stuck in glue',idle:'Standing still'};
// who = the character, s = the words, at = where in the game, v = the recording, or nothing if there is none yet
const ALL_LINES=(()=>{const L=[],add=(who,s,at,v)=>L.push({who,s,at,v});
SPOKEN.forEach((v,i)=>add(SPEAKER_OF[v.who],INTRO_WORDS[i],'The opening',v));
for(const k in GRANDPA)add('grandpa',QUEST_GIVERS[1][k]||QUEST_GIVERS[1].missions.find(m=>m.id===k)?.say||giverSays(QUEST_GIVERS[1],['crawl','shop']),'The signpost',GRANDPA[k]);
for(const k in STAGES){const name=SCENES[k]?.n||'The chicken coop',talks=SCENES[k]?.talks||THOUGHTS.map(a=>a.map(s=>({s})));talks.forEach((talk,n)=>talk.forEach((p,i)=>add(p.who?SPEAKER_OF[p.who]:'polkadot',p.s,name,p.v?BOSS_SAYS[p.v]:DOT_THINKS[k+n+i])))}
for(const k in SHOUTS)add(...SHOUTS[k],'In the fight',BOSS_SAYS[k]);
for(const k in STORY)for(const l of STORY[k].lines)add(SPEAKER_OF[l.who],l.s,'Scene: '+STORY[k].n,TOLD[l.k]);
for(const k in BARKS)BARKS[k].forEach((s,i)=>add('polkadot',s,STAGES[k]?'Starting a level':BARK_WHEN[k]||'Meeting a new animal',DOT_BARKS[k+i]));
for(const k in MAYOR_SAYS)add('playdough',MAYOR_WORDS[k],'City mock-up 8',MAYOR_SAYS[k]);
return L})();
