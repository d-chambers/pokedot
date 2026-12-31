// What is in the game: rodents, places, buildings, items and quests. No code that acts on them.
"use strict";
const SKILLS={green:'Green paw',handy:'Handy',strong:'Strong',clever:'Clever'};
const RANKS=['Beginner','Learner','Skilled','Expert','Master'];
// home = habitat it needs. ease = how readily it is caught. act = how often it picks each battle move.
// look: body colours and shape, read by art.js
const SPECIES={
mouse:{n:'House mouse',home:'burrow',hp:12,atk:3,ease:1.25,nature:'shy',sk:{green:3,handy:2,strong:1,clever:2},act:{bite:5,big:1,guard:2,eat:1,run:2},big:'winds up a flying headbutt',d:'Small, quick and always first to the crumbs.',look:{c:'#b9a8a0',b:'#efe2d6',w:30,h:21,ear:'big',tail:'thin'}},
rat:{n:'Alley rat',home:'burrow',hp:17,atk:4.2,ease:1,nature:'bold',sk:{green:1,handy:3,strong:2,clever:2},act:{bite:6,big:3,guard:1,eat:1},big:'bares its big front teeth',d:'Tough, crafty, and good with tools.',look:{c:'#7d7288',b:'#c9bccb',w:36,h:22,ear:'round',tail:'thin',snout:7}},
hamster:{n:'Hamster',home:'meadow',hp:16,atk:3.4,ease:1.15,nature:'sleepy',sk:{green:2,handy:1,strong:3,clever:1},act:{bite:4,big:2,guard:2,eat:3},big:'rolls up for a cannonball',d:'Never stops running once it finds a wheel.',look:{c:'#e9a55a',b:'#fff3dd',w:30,h:26,ear:'round',tail:'stub',cheek:1}},
gerbil:{n:'Desert gerbil',home:'meadow',hp:15,atk:4,ease:.95,nature:'shy',sk:{green:1,handy:2,strong:2,clever:3},act:{bite:5,big:2,guard:1,eat:1,run:3},big:'coils its long back legs',d:'Knows every shortcut and the price of everything.',look:{c:'#dcb06a',b:'#fff0cf',w:29,h:22,ear:'big',tail:'tuft',eye:1.25}},
squirrel:{n:'Red squirrel',home:'treetop',hp:17,atk:4.3,ease:.95,nature:'bold',sk:{green:2,handy:4,strong:1,clever:2},act:{bite:5,big:3,guard:1,eat:2,run:1},big:'takes aim with an acorn',d:'Can sort a woodpile in its sleep.',look:{c:'#cf6237',b:'#ffe6cc',w:29,h:22,ear:'tufted',tail:'bushy'}},
guinea:{n:'Guinea pig',home:'meadow',hp:22,atk:3.6,ease:1.05,nature:'sleepy',sk:{green:4,handy:1,strong:2,clever:2},act:{bite:4,big:1,guard:3,eat:3},big:'takes a very deep breath to squeal',d:'A gifted cook. Whistles when dinner is ready.',look:{c:'#8f5a3c',b:'#fff1df',w:38,h:26,ear:'flop',tail:'none',patch:'#fff1df'}},
molerat:{n:'Mole rat',home:'burrow',hp:20,atk:5,ease:.9,nature:'bold',sk:{green:1,handy:2,strong:4,clever:2},act:{bite:6,big:3,guard:2},big:'gnashes its digging teeth',d:'Bald, blind-ish and very proud of its tunnels.',look:{c:'#e8a99f',b:'#f6cfc5',w:36,h:19,ear:'none',tail:'thin',teeth:1,eye:.55,wrinkle:1}},
beaver:{n:'Beaver',home:'pond',hp:28,atk:4.8,ease:.8,nature:'bold',sk:{green:1,handy:5,strong:3,clever:2},act:{bite:4,big:4,guard:2},big:'lifts its tail for a mighty slap',d:'Has opinions about your carpentry.',look:{c:'#7a4a2e',b:'#b98459',w:40,h:27,ear:'round',tail:'paddle',teeth:1}},
porcupine:{n:'Porcupine',home:'treetop',hp:24,atk:5.4,ease:.75,nature:'sleepy',sk:{green:2,handy:2,strong:2,clever:4},act:{bite:3,big:3,guard:4},big:'rattles every quill at once',d:'Prickly at first. Reads a great deal.',look:{c:'#5b4a4f',b:'#a08c86',w:37,h:24,ear:'round',tail:'none',quills:1}},
chipmunk:{n:'Chipmunk',home:'treetop',hp:15,atk:3.6,ease:1.05,nature:'bold',sk:{green:3,handy:1,strong:1,clever:3},act:{bite:5,big:1,guard:1,eat:3,run:2},big:'stuffs its cheeks',d:'Can carry a whole breakfast in one cheek.',look:{c:'#d99a4e',b:'#fff0d2',w:30,h:21,ear:'round',tail:'chip',cheek:1,stripes:1}},
muskrat:{n:'Muskrat',home:'pond',hp:24,atk:4.4,ease:.85,nature:'sleepy',sk:{green:3,handy:3,strong:3,clever:1},act:{bite:4,big:2,guard:4},big:'puffs up its wet fur',d:'Hums all night. Nobody knows the song.',look:{c:'#5a4a48',b:'#a58f80',w:41,h:28,ear:'small',tail:'long',snout:6,muzzle:'#a58f80'}},
capybara:{n:'Capybara',home:'pond',hp:38,atk:4.4,ease:.6,nature:'sleepy',sk:{green:4,handy:3,strong:4,clever:5},act:{bite:3,big:2,guard:4,eat:3},big:'slowly, calmly, sits on things',d:'The calmest creature alive. Everyone wants to be its friend.',look:{c:'#a8713f',b:'#cf9c66',w:46,h:29,ear:'small',tail:'none',snout:9,eye:.7}}};
const NAMES='Crumb Nibbles Pickle Turnip Biscuit Widget Clover Bramble Fidget Pudding Moss Teasel Acorn Button Hazel Pepper Sorrel Truffle Bean Tansy Rolo Figgy Sprout Maple Cricket Thimble Barley Juniper Dumpling Waffle Noodle Bracken Peaches Marrow Radish Skipper Tuppence Olive Conker Parsnip'.split(' ');

// The places Polkadot explores, in order. Beating a boss opens the next.
const PLACES={
cellar:{n:'The Old Pantry',floors:2,lv:[1,3],w:{mouse:5,rat:3,hamster:3},boss:{s:'rat',name:'Big Gouda',lv:5,say:'Every cheese in this cellar is MY cheese.'},d:'Dusty shelves and stolen cheese.',pal:{floor:'#6b5463',floor2:'#735b6a',wall:'#a87a5b',top:'#3d2a3b',line:'#4f3b4a',deco:'jar',light:'#ffcf87'}},
garden:{n:'The Root Garden',floors:3,lv:[3,6],w:{squirrel:4,gerbil:3,guinea:4,mouse:1,hamster:1},boss:{s:'squirrel',name:'The Acorn Baron',lv:8,say:'Nobody counts my acorns but me!'},d:'Tunnels under an overgrown orchard.',pal:{floor:'#5a6345',floor2:'#626c4b',wall:'#8d7b45',top:'#2c3526',line:'#454d35',deco:'root',light:'#eaf59a'}},
sewer:{n:'The Drowned Sewer',floors:3,lv:[6,10],w:{rat:3,beaver:3,molerat:4,capybara:.7},boss:{s:'beaver',name:'Madam Timber',lv:12,say:'You are standing in my dam, darling.'},d:'Wet stone, echoes and something large.',pal:{floor:'#466873',floor2:'#4c717c',wall:'#6f9b98',top:'#1f3341',line:'#35525d',deco:'puddle',light:'#a9f0e4'}},
keep:{n:'The Clockwork Keep',floors:4,lv:[10,15],w:{porcupine:4,molerat:2,capybara:1.5,gerbil:2,squirrel:2},boss:{s:'rat',name:'The Rat King',lv:18,say:'A utopia? Without a KING?'},d:'Gears turn, and nobody winds them.',pal:{floor:'#5b557c',floor2:'#645e87',wall:'#b08c54',top:'#28233f',line:'#443f63',deco:'gear',light:'#ffd9a8'}}};

// Things Polkadot carries. price = in the shop. use: where it works
const ITEMS={
basket:{n:'Basket',price:9,d:'Throw it to catch a tired rodent.',use:'battle'},
gold:{n:'Golden basket',price:60,d:'Catches far better than a plain one.',use:'battle'},
milk:{n:'Milk',price:14,d:'Gives back 40% of health.',use:'both'},
treat:{n:'Treat',price:12,d:'Calms a rodent, so a basket works better.',use:'battle'},
yarn:{n:'Ball of yarn',price:20,d:'Tangles a rodent up. It loses its turn and is dizzy.',use:'battle'},
catnip:{n:'Catnip',price:26,d:'Double damage for three turns.',use:'battle'},
map:{n:'Floor map',price:18,d:'Shows the whole floor.',use:'crawl'}};
const GEAR={
collar:{n:'Lucky collar',price:120,d:'10% better catching.'},
claws:{n:'Steel claw tips',price:160,d:'A quarter more damage.'},
boots:{n:'Quiet booties',price:140,d:'Rodents notice you half as far away.'},
lantern:{n:'Bright lantern',price:110,d:'See two squares further.'},
charm:{n:'Whisker charm',price:130,d:'Mousetraps show up, and do no harm.'},
cloak:{n:'Patchwork cloak',price:260,d:'A fifth less harm from every bite.'}};
const STUFF={coins:'Coins',cheese:'Cheese',wood:'Wood',stone:'Stone'};

// size 2 buildings fill 2×2 squares. beds and slots grow by one step for each building level.
// makes: one of these every `sec` seconds for a worker of skill 3 or so, using `uses`
const BUILD={
burrow:{n:'Burrow',t:'home',size:2,lv:0,cost:{coins:30,wood:4},beds:2,d:'A snug mound for mice, rats and mole rats.'},
meadow:{n:'Meadow hutch',t:'home',size:2,lv:0,cost:{coins:40,wood:6},beds:2,d:'Straw and sunshine for hamsters, gerbils and guinea pigs.'},
treetop:{n:'Treetop house',t:'home',size:2,lv:1,cost:{coins:80,wood:16},beds:2,d:'High branches for squirrels and porcupines.'},
pond:{n:'Pond lodge',t:'home',size:2,lv:2,cost:{coins:140,wood:20,stone:14},beds:2,d:'Cool water for beavers and capybaras.'},
farm:{n:'Cheese farm',t:'work',size:2,lv:0,cost:{coins:35,wood:4},skill:'green',makes:'cheese',sec:11,hat:'straw',job:'Farmer',d:'Cheese grows on vines here. Do not ask.'},
sawmill:{n:'Sawmill',t:'work',size:2,lv:0,cost:{coins:40},skill:'handy',makes:'wood',sec:14,hat:'cap',job:'Carpenter',d:'Turns logs into tidy planks.'},
workshop:{n:'Basket workshop',t:'work',size:2,lv:1,cost:{coins:70,wood:14},skill:'handy',makes:'basket',uses:{wood:2},sec:38,hat:'cap',job:'Basket maker',d:'Weaves baskets for Polkadot out of wood.'},
quarry:{n:'Quarry',t:'work',size:2,lv:1,cost:{coins:70,wood:12},skill:'strong',makes:'stone',sec:17,hat:'lamp',job:'Miner',d:'Digs up stone for bigger buildings.'},
school:{n:'School',t:'school',size:2,lv:1,cost:{coins:80,wood:18},hat:'grad',job:'Pupil',d:'Rodents train a skill here. Each lesson takes 2 cheese.'},
kitchen:{n:'Kitchen',t:'work',size:2,lv:1,cost:{coins:80,wood:12},skill:'green',makes:'treat',uses:{cheese:3},sec:42,hat:'chef',job:'Cook',d:'Bakes cheese into treats that calm wild rodents.'},
market:{n:'Market',t:'work',size:2,lv:2,cost:{coins:120,wood:20,stone:8},skill:'clever',makes:'coins',uses:{cheese:1},per:4,sec:13,hat:'bow',job:'Shopkeeper',d:'Sells cheese for coins.'},
dairy:{n:'Dairy',t:'work',size:2,lv:2,cost:{coins:130,wood:16,stone:14},skill:'clever',makes:'milk',uses:{cheese:3},sec:48,hat:'bow',job:'Milk keeper',d:'Bottles milk to heal Polkadot.'},
wheel:{n:'Great wheel',t:'power',size:2,lv:3,cost:{coins:260,wood:30,stone:40},skill:'strong',hat:'band',job:'Runner',d:'Each runner makes the whole city work faster.'},
monument:{n:'The Great Cheese',t:'wonder',size:2,lv:4,once:1,cost:{coins:1200,wood:120,stone:120,cheese:200},d:'The heart of a true utopia. The Rat King must be beaten first.'},
path:{n:'Path',t:'path',size:1,lv:0,cost:{coins:2},d:'Workplaces that touch a path work 15% faster.'},
flowers:{n:'Flowers',t:'deco',size:1,lv:0,joy:2,cost:{coins:8},d:'Joy +2.'},
lamp:{n:'Acorn lamp',t:'deco',size:1,lv:1,joy:3,cost:{coins:18,wood:2},d:'Joy +3.'},
mushroom:{n:'Mushroom table',t:'deco',size:1,lv:2,joy:4,cost:{coins:30,wood:4},d:'Joy +4.'},
fountain:{n:'Fountain',t:'deco',size:1,lv:3,joy:7,cost:{coins:90,stone:14},d:'Joy +7.'},
statue:{n:'Polkadot statue',t:'deco',size:1,lv:3,joy:9,cost:{coins:150,stone:24},d:'Joy +9. He says it was not his idea.'}};
const LEVELS=[[0,'Camp'],[24,'Hamlet'],[50,'Village'],[88,'Town'],[135,'City'],[Infinity,'Utopia']];
const CITY=12;

const GIVERS={clear:[['Farmer Dill','They ate my boots. Both of them.'],['The innkeeper','My guests keep finding whiskers in the soup.'],['Old Marrow','I hear scratching. It is not my husband.'],['The postmistress','Somebody has been chewing the airmail.']],
catch:[['Professor Thistle','I need to see one up close. For science.'],['A small child','I drew one! Now I want to see if I got the ears right.'],['The clockmaker','Exactly the right size to fix my clock.']],
give:[['The baker','Festival tomorrow, empty shelves today.'],['The carpenter','I promised a barn by Friday. It is Friday.'],['The mason','My wall has a hole in it. Several.']]};
// The main goals, in order. done(S) is checked by rules.js against the counters in S.n
const GOALS=[
{id:'catch',n:'Catch a rodent in the Old Pantry',tip:'Wear it down first, then throw a basket.',done:S=>S.n.caught>0,pay:{coins:30}},
{id:'work',n:'Give a rodent a job',tip:'Click a workplace in the city, then choose a worker.',done:S=>S.rats.some(r=>r.work),pay:{wood:10}},
{id:'collect',n:'Collect 8 cheese from the farm',tip:'Click the bubble over the farm when it is ready.',done:S=>S.n.cheese>=8,pay:{coins:30,basket:2}},
{id:'home',n:'Build two more buildings',tip:'New species need their own kind of home.',done:S=>S.n.built>=2,pay:{coins:40}},
{id:'gouda',n:'Beat Big Gouda, at the bottom of the Old Pantry',tip:'Dodge when he bares his teeth. He will be dizzy.',done:S=>S.beaten.includes('cellar'),pay:{coins:80,gold:1}},
{id:'hamlet',n:'Grow the camp into a Hamlet',tip:'Rodents in homes, buildings, skills and joy all count.',done:S=>S.lv>=1,pay:{coins:60,wood:10}},
{id:'lesson',n:'Finish a lesson at the school',tip:'Skilled rodents work faster, and a level helps a partner.',done:S=>S.n.lessons>0,pay:{treat:3}},
{id:'baron',n:'Beat the Acorn Baron, in the Root Garden',tip:'Take a rodent along as a partner.',done:S=>S.beaten.includes('garden'),pay:{coins:140,gold:1}},
{id:'eight',n:'House ten rodents',tip:'Upgrade homes to fit more beds.',done:S=>S.rats.filter(r=>r.home).length>=10,pay:{coins:120,stone:15}},
{id:'timber',n:'Beat Madam Timber, in the Drowned Sewer',tip:'Yarn and catnip help in a hard fight.',done:S=>S.beaten.includes('sewer'),pay:{coins:220,gold:2}},
{id:'master',n:'Train a Master, with a skill of 9 or more',tip:'Lessons and daily work both raise skills.',done:S=>S.rats.some(r=>Object.values(r.sk).some(v=>v>=9)),pay:{coins:200,stone:30}},
{id:'king',n:'Beat the Rat King, in the Clockwork Keep',tip:'Bring milk. Bring all the milk.',done:S=>S.beaten.includes('keep'),pay:{coins:400}},
{id:'utopia',n:'Build the Great Cheese',tip:'You need a City to build it.',done:S=>S.city.some(b=>b.k==='monument'),pay:{}}];
