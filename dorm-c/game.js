
"use strict";
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const CHAPTERS=[
{t:"The Score",place:"STREET · DUSK",cls:"",scenes:[
{x:"JUDE, 17, wanted one big score.\nHe is behind the wheel of a stolen car. His best friend Marcus is beside him. Rico's crew is across the lot with the money Jude means to take. The plan was simple, which is how Jude knows it is already going wrong.",c:[
{t:"Call it off",s:"Heart +1 · Respect -1",e:{heart:1,respect:-1},r:"Jude calls it off. Marcus laughs, grabs the wheel, and stomps Jude's foot down on the gas."},
{t:"Go anyway, fast",s:"Respect +2 · Heat +2",e:{respect:2,heat:2},r:"Jude goes. Tires scream across the lot, straight at Rico's crew."},
{t:"Change the plan mid-run",s:"Heat +3 · Favors +1",e:{heat:3,favors:1},r:"Jude cuts through the parked cars instead. The new plan lasts four seconds."}]},
{x:"Then it goes wrong all at once. A horn. A shout. Rico's little brother steps into the street, chasing a ball, right where the car is headed.\nMarcus is yelling Jude's name. Jude has one second.",c:[
{t:"Swerve for the curb",s:"Heart +1 · Heat +2",e:{heart:1,heat:2},r:"Jude swerves. It is not enough. The car clips Rico's brother and slams into a pole. Marcus does not get up."},
{t:"Freeze",s:"Heat +4",e:{heat:4},r:"Jude freezes. The crash decides for him: Rico's brother down in the street, Marcus dead beside him."},
{t:"Run from the wreck",s:"Heat +5 · Heart -1",e:{heat:5,heart:-1},r:"Jude runs, leaving Marcus dead and Rico's brother breathing in the street. They find Jude before morning."}]},
{x:"Sirens. A courtroom that smells like old paper.\nMarcus is dead. Rico's brother is alive in a hospital, badly hurt. The judge gives Jude ninety days at Harborview Youth Center, Dorm C — if he can stay clean.",c:[
{t:"Look at Rico's family",s:"Heart +2",e:{heart:2},r:"Jude looks. He will remember that row of faces."},
{t:"Stare at the floor",s:"Respect +1",e:{respect:1},r:"Jude stares at the floor while the sentence lands."},
{t:"Promise his sister he'll be home",s:"Heart +1 · Letters +1",e:{heart:1,letters:1},r:"His sister is not in the courtroom. He promises anyway."}]}]},
{t:"Intake",place:"HARBORVIEW · INTAKE",cls:"inside",scenes:[
{x:"MR. ALVAREZ: \"Ninety days, Jude. The door at the end is real. So is every door before it.\"\nA guard empties Jude's pockets onto a tray and issues him a kit instead: soap, snacks, a little phone credit. Everything Jude owns now fits in one hand.",c:[
{t:"Answer straight",s:"Heart +1 · Alvarez trust +1",e:{heart:1,alvarez:1},r:"Alvarez nods once, like he is filing Jude under 'possible.'"},
{t:"Smirk",s:"Respect +1 · Heat +2",e:{respect:1,heat:2},r:"The guard writes something down. Alvarez sees it."},
{t:"Ask about phone time",s:"Phone +1 · Heat +1",e:{phone:1,heat:1},r:"'Earn it,' Alvarez says. Not unkindly."}]},
{x:"Dorm C. Rows of bunks. Every kid looks up, measures Jude, and looks away — except one skinny kid with glasses, fixing a radio strap, who keeps watching. Jude will learn his name soon: Wires.",c:[
{t:"Pick the empty bunk quietly",s:"Heat -1",e:{heat:-1},r:"Nobody bothers Jude that first night. Nobody helps him either."},
{t:"Nod to the watcher",s:"Respect +1",e:{respect:1},r:"The watcher nods back. A door, maybe."},
{t:"Claim the bunk by the window",s:"Respect +2 · Heat +1",e:{respect:2,heat:1},r:"The window bunk was spoken for. Dinner will say so."}]},
{x:"First dinner. A tray, a table with one open seat, and a test Jude can feel coming. The table belongs to Brick's crew — and the kid whose window bunk Jude may have claimed is watching.",c:[
{t:"Sit and eat, eyes open",s:"Respect +1",e:{respect:1},r:"Jude eats. The table lets him."},
{t:"Trade dessert for information",s:"Favors +1",e:{favors:1},r:"Dessert buys a name: Brick. And a warning."},
{t:"Eat standing, alone",s:"Respect -2",e:{respect:-2},r:"Alone reads as weak in Dorm C. The dorm takes note."}]},{x:"Lights-out, first night. Two bunks down, a kid is crying into his pillow, trying to do it quiet. Somebody laughs in the dark.",c:[
{t:"Tell the laugh to shut up",s:"Respect +1 · Heart +1",e:{respect:1,heart:1},r:"The laugh dies. The crying slows. Jude stares at the ceiling."},
{t:"Slide him your spare blanket",s:"Heart +2",e:{heart:2},r:"No words. In the morning the blanket is folded on Jude's bunk."},
{t:"Pretend to sleep",s:"Heat -1 · Heart -1",e:{heat:-1,heart:-1},r:"Jude pretends. He hears every second of it."}]}]},
{t:"Barn Boss",place:"DORM C · NIGHT",cls:"inside",scenes:[
{x:"BRICK runs Dorm C. Nobody voted for him. Everybody does what he says anyway.\nHis enforcer takes Jude's soap. Slowly. In front of everyone.",c:[
{t:"Let it go — for now",s:"Soap -1 · Respect -1 · Heart +1",e:{soap:-1,respect:-1,heart:1},r:"Jude lets the soap go. Brick notices the restraint — and the calculation."},
{t:"Take it back with a joke",s:"Respect +2 · Heat +1",e:{respect:2,heat:1},r:"The dorm laughs. Brick smiles like a man repricing Jude."},
{t:"Swing first",s:"Soap -1 · Respect +2 · Heat +5",e:{soap:-1,respect:2,heat:5},r:"Jude swings. The soap is gone either way. It costs him, and it buys him a reputation."}]},
{x:"Yard time. Brick offers Jude a place: run messages, eat better, owe him.",c:[
{t:"Refuse clean",s:"Heart +1 · Respect -1",e:{heart:1,respect:-1},r:"Brick shrugs. 'Offer stands.'"},
{t:"Take one job only",s:"Snacks +3 · Heart -1",e:{snacks:3,heart:-1},r:"One job. Jude tells himself that like it is a fence. Brick hears a door opening."},
{t:"Join the crew",s:"Respect +3 · Heat +2 · Heart -1",e:{respect:3,heat:2,heart:-1},r:"Jude eats better that night. He owes for it."}]},
{x:"Lights-out. From Brick's end of the dorm, someone whispers Jude's name like a warning, or an invitation.",c:[
{t:"Sleep with one eye open",s:"Heat -1",e:{heat:-1},r:"Morning comes. So does work detail, and Wires."},
{t:"Ask Wires who it was",s:"Wires trust +1",e:{wires:1},r:"Wires knows. Wires always knows."},
{t:"Answer out loud",s:"Respect +2 · Heat +2",e:{respect:2,heat:2},r:"The dorm goes quiet. Then, somewhere, a laugh."}]},{x:"Next day, yard ball. Brick's enforcer fouls Jude hard — no call, all audience. The ball rolls to Jude's feet. Everybody waits to see what kind of game this is.",c:[
{t:"Check the ball back, calm",s:"Respect +2 · Heart +1",e:{respect:2,heart:1},r:"Jude checks it back like nothing happened. The yard respects it more than a swing."},
{t:"Foul him back, harder",s:"Respect +2 · Heat +3",e:{respect:2,heat:3},r:"The foul echoes off the fence. Staff start walking over."},
{t:"Walk off the court",s:"Respect -2 · Heart +1",e:{respect:-2,heart:1},r:"Jude walks. The game goes on without him, which is the point they make."}]}]},
{t:"Wires",place:"WORK DETAIL",cls:"",scenes:[
{x:"WIRES can fix anything except his own release date.\n\"Radio's dead. Guard rotation's posted. Both facts are useful, if you're me.\"",c:[
{t:"Trade batteries for lessons",s:"Batteries -1 · Wires +2",e:{batteries:-1,wires:2},r:"Wires teaches Jude how the dorm really runs."},
{t:"Share snacks, no angle",s:"Snacks -1 · Heart +1 · Wires +1",e:{snacks:-1,heart:1,wires:1},r:"Wires stares. 'No angle?' He eats anyway."},
{t:"Ask what the fence costs",s:"Heat +1 · Plan +1",e:{heat:1,plan:1},r:"Wires goes quiet. 'More than you got. Yet.'"}]},
{x:"Work detail: laundry, kitchen, or yard crew. Each pays in a different currency.",c:[
{t:"Kitchen — earn snacks",s:"Snacks +4 · Heat +1",e:{snacks:4,heat:1},r:"Kitchen work is hot, loud, and pays in snacks."},
{t:"Laundry — earn soap and quiet",s:"Soap +2 · Heat -1",e:{soap:2,heat:-1},r:"Laundry is quiet. Jude can hear himself think."},
{t:"Yard — learn the fence line",s:"Plan +1 · Heat +2",e:{plan:1,heat:2},r:"Jude memorizes the fence line like a song."}]},
{x:"Wires shows Jude a letter from Wires' sister, folded to nothing.\n\"Family's the only mail that matters in here.\"",c:[
{t:"Write to Jude's sister",s:"Letters +1 · Heart +2",e:{letters:1,heart:2},r:"Jude writes. The letter says less than he means."},
{t:"Ask Wires about his sister",s:"Wires +2 · Heart +1",e:{wires:2,heart:1},r:"Wires talks until lights-out. Something settles between them."},
{t:"Change the subject",s:"Respect +1",e:{respect:1},r:"Wires lets it go. The letter stays folded away."}]},{x:"Visit day. Names get called, kids straighten their shirts. Wires sits by the window pretending he is not listening for his.",c:[
{t:"Sit with him until it ends",s:"Wires +2 · Heart +2",e:{wires:2,heart:2},r:"They watch other people's families until the room empties. Wires says thanks like it costs him."},
{t:"Share your snack, no comment",s:"Snacks -1 · Wires +2 · Heart +1",e:{snacks:-1,wires:2,heart:1},r:"Wires eats half and pockets half. For later, he says."},
{t:"Go earn instead",s:"Snacks +2 · Wires -1",e:{snacks:2,wires:-1},r:"Jude earns. Wires notices the empty chair next to him too."}]}]},
{t:"The Ladder",place:"DORM C · THE RANKS",cls:"inside",scenes:[
{x:"Dorm C has ranks, even if nobody writes them down.\nNew kid. Bunk kid. A name people know. A name people check with first. Brick sits at the top and watches who climbs.",c:[
{t:"Take the kitchen job nobody wants",s:"Snacks +3 · Respect +1",e:{snacks:3,respect:1},r:"Nobody wants the job. Everybody notices who took it."},
{t:"Run messages for Brick",s:"Respect +2 · Heat +1 · Favors +1",e:{respect:2,heat:1,favors:1},r:"Messages run. Favors accumulate. So does Heat."},
{t:"Keep your head down and watch",s:"Heart +1 · Heat -1",e:{heart:1,heat:-1},r:"Jude watches and learns who matters here."}]},
{x:"Brick's enforcer tests Jude in the cafeteria line — a shoulder, a stare, an audience.",c:[
{t:"Hold your place, calm",s:"Respect +2 · Heart +1",e:{respect:2,heart:1},r:"Jude holds. The line moves around him, not through him."},
{t:"Give up the spot, keep the peace",s:"Respect -1 · Heart +1",e:{respect:-1,heart:1},r:"Jude gives the spot. Peace, at a price the dorm can see."},
{t:"Shove back",s:"Respect +2 · Heat +4",e:{respect:2,heat:4},r:"The shove echoes. Staff write names down."}]},
{x:"Days pass. Kids start checking Jude's face before they answer Brick.\nBRICK: \"Careful. This dorm is mine.\"",c:[
{t:"\"I'm just trying to get home.\"",s:"Heart +2 · Respect +1",e:{heart:2,respect:1},r:"Brick studies him. 'Then keep your head down.'"},
{t:"\"Then watch your step.\"",s:"Respect +3 · Heat +2",e:{respect:3,heat:2},r:"The table goes silent. Brick grins, dangerous."},
{t:"Share snacks with the table",s:"Snacks -2 · Respect +2 · Heart +1",e:{snacks:-2,respect:2,heart:1},r:"Snacks move around the table. So does Jude's name."}]},
{x:"Mr. Alvarez sees it too. \"Being somebody in here feels good, Jude. Outside, it means nothing. Remember that.\"\nPhone time earned. A bunk people respect. Time passing.",c:[
{t:"Use rank to protect Wires",s:"Wires +2 · Heart +1 · Respect +1",e:{wires:2,heart:1,respect:1},r:"Wires breathes easier. Rank, spent on someone else."},
{t:"Use rank to earn favors",s:"Favors +3 · Heat +1",e:{favors:3,heat:1},r:"Favors stack up. Alvarez watches from the door."},
{t:"Ask Alvarez about early release",s:"Alvarez +2 · Heart +1",e:{alvarez:2,heart:1},r:"Alvarez tells him the truth: possible, not promised."}]},{x:"Shower line. A younger kid drops his soap and the line starts the slow clap — the dorm's favorite cruelty. Jude is two spots back — and the line looks at him, rank or no rank, to see what he does.",c:[
{t:"Kill the clap with a look",s:"Respect +2 · Heart +2",e:{respect:2,heart:2},r:"The clap dies one pair of hands at a time. Rank, used right."},
{t:"Hand him your soap",s:"Soap -1 · Heart +2 · Respect +1",e:{soap:-1,heart:2,respect:1},r:"The kid takes it like it might be a trick. It is not."},
{t:"Let it run",s:"Respect +1 · Heart -2",e:{respect:1,heart:-2},r:"Jude lets it run. Brick would approve. That sits wrong all day."}]}]},
{t:"The News",place:"DORM C · PHONE TIME",cls:"inside",scenes:[
{x:"A rumor moves through the yard before lunch:\nRico found Jude's sister — himself or through his people, nobody agrees. She's alive. That's all anyone knows.",c:[
{t:"Spend phone time to confirm",s:"Phone -1 · Heart +1",e:{phone:-1,heart:1},r:"The phone call confirms it. Jude's hands shake after."},
{t:"Spend a favor to confirm",s:"Favors -1 · Respect +1",e:{favors:-1,respect:1},r:"The favor buys the truth, fast and ugly."},
{t:"Believe it and start moving",s:"Heat +3 · Plan +1",e:{heat:3,plan:1},r:"Jude does not wait for proof. Wires gets it for him."}]},
{x:"The truth, confirmed: beat up and in the hospital, alive — and Rico made sure Jude would hear.\nWIRES: \"That's why I'm telling you quiet.\"\nJUDE: \"Get me a map of the fence.\"",c:[
{t:"Go quiet and plan",s:"Plan +2 · Heart +1",e:{plan:2,heart:1},r:"Quiet. Wires spreads the fence map from memory."},
{t:"Rage where staff can see",s:"Heat +4 · Respect +1",e:{heat:4,respect:1},r:"Staff see. Wires pulls Jude down before it costs more."},
{t:"Tell Mr. Alvarez",s:"Alvarez +2 · Heart +2 · Heat +1",e:{alvarez:2,heart:2,heat:1},r:"Alvarez makes calls for his sister that night — police check-ins, a changed lock. Jude plans anyway. Calls are not the same as seeing her."}]},
{x:"Planning the escape. Jude and Wires need pieces, and every piece costs something.",c:[
{t:"Buy the guard rotation",s:"Favors -1 · Plan +2",e:{favors:-1,plan:2},r:"The rotation is Jude's now, down to the minute."},
{t:"Give Wires batteries for the tool",s:"Batteries -1 · Plan +2 · Wires +1",e:{batteries:-1,plan:2,wires:1},r:"Wires builds in the dark, smiling at the pieces."},
{t:"Buy a distraction with snacks",s:"Snacks -3 · Plan +2",e:{snacks:-3,plan:2},r:"Snacks buy noise at exactly the right hour."},
{t:"Rush it tonight, plan or not",s:"Plan -1 · Heat +2",e:{plan:-1,heat:2},r:"Tonight, ready or not. Wires swears and follows."}]}]},
{t:"The Escape",place:"THE FENCE · NIGHT",cls:"night",scenes:[
{x:"Lights-out. The fence. The woods beyond it.\nWires is already a shadow. Jude's sister is on the other side of all of this.",c:[
{t:"Follow the plan, slow",s:"Heat +1",e:{heat:1},r:"The plan holds — until a guard turns early."},
{t:"Run the open stretch",s:"Heat +3 · Respect +1",e:{heat:3,respect:1},r:"Jude runs. A light swings toward Wires."},
{t:"Wait for the guard to pass",s:"Heat -1",e:{heat:-1},r:"They wait. The guard passes — then stops, listening."}]},
{x:"A light. A shout. Wires is caught in the open, and the fence is right there.",c:[
{t:"Go back for Wires",s:"Heart +3 · Heat +3 · Wires +3",e:{heart:3,heat:3,wires:3},r:"Jude drags Wires into the trees. Wires' ankle folds under him. \"Go,\" Wires says. \"She's your sister. I'll limp back and take the heat.\""},
{t:"Draw the guards off",s:"Heart +2 · Heat +4",e:{heart:2,heat:4},r:"Jude makes noise until Wires slips past and cuts back toward the dorm, then runs alone."},
{t:"Run and leave him",s:"Heat +2 · Heart -3 · Wires -4",e:{heat:2,heart:-3,wires:-4},r:"Jude runs. Wires' shouting gets smaller behind him."}]},
{x:"Jude reaches the hospital alone — Wires is back inside or caught by now, and either way he bought Jude this minute. A quiet room. A monitor beeping slow. His sister in the bed, alive, staring like he's a ghost.\n\"You came,\" she says. \"Jude, you can't be here.\"",c:[
{t:"Sit by the bed and hold her hand",s:"Heart +3",e:{heart:3},r:"One minute. It is the whole reason he came."},
{t:"\"Rico pays for this.\"",s:"Respect +1 · Heart -1",e:{respect:1,heart:-1},r:"She grabs his sleeve. \"Don't. That's how this started.\""},
{t:"Ask her to say she never saw him",s:"Heart -1 · Heat +1",e:{heart:-1,heat:1},r:"She shakes her head, crying. \"They'll look here first.\""}]},
{x:"A nurse passes. Then Mr. Alvarez is standing in the hospital doorway, slow, hands where Jude can see them.\n\"I figured the hospital,\" he says. His sister watches from the bed. \"Get in, Jude. I want to show you something first.\"",c:[
{t:"Get in the car",s:"Heart +2 · Alvarez +1",e:{heart:2,alvarez:1},r:"Jude goes with him. His sister watches from the bed until the door closes."},
{t:"Run for the trees",s:"Heat +5",e:{heat:5},r:"Jude runs. Alvarez does not chase — the guards at the road do. They bring him back to the car."},
{t:"\"Promise she stays safe.\"",s:"Heart +2 · Alvarez +2",e:{heart:2,alvarez:2},r:"\"I'll make the calls myself,\" Alvarez says. Jude gets in."}]},
{x:"Alvarez drives past the big jail — the adult prison. Concrete walls. Guard towers. Searchlights moving slow over the yard.\n\"That's where the fence leads, Jude,\" he says. \"Not home. There. You get one second chance. It costs seven extra days.\"",c:[
{t:"\"I want to go home. The real way.\"",s:"Heart +2 · Days +7 added",e:{heart:2,days:7},r:"Alvarez nods and drives him back to Harborview. Seven days added. A second chance."},
{t:"Say nothing. Watch the towers.",s:"Respect +1 · Days +7 added",e:{respect:1,days:7},r:"Jude watches the searchlights until they are gone. Seven days added. A second chance."},
{t:"\"Why are you helping me?\"",s:"Alvarez +2 · Heart +1 · Days +7",e:{alvarez:2,heart:1,days:7},r:"\"Because somebody showed me this place once,\" Alvarez says. Seven days added. A second chance."}]}]},
{t:"Rico Arrives",place:"DORM C · INTAKE DOOR",cls:"inside",scenes:[
{x:"Weeks later. Rico was sentenced for the attack on Jude's sister — his hands or his orders, the court did not care — and placed in Dorm C. Mr. Alvarez fought the placement and lost.\nThe intake door opens. Rico walks in carrying a bag, a grievance, and Jude's sister's name.",c:[
{t:"Meet his eyes, say nothing",s:"Respect +2 · Heart +1",e:{respect:2,heart:1},r:"Rico smiles like Jude just confirmed something."},
{t:"Look away",s:"Respect -2",e:{respect:-2},r:"Rico's smile widens. The dorm sees that too."},
{t:"Step toward him",s:"Heat +4 · Respect +1",e:{heat:4,respect:1},r:"Staff step in before Jude reaches him. Barely."}]},
{x:"Rico doesn't throw the first punch. He makes sure everybody is watching.\n\"Ask Jude about his sister. Ask him what he did about it.\"",c:[
{t:"Tell the dorm the truth",s:"Heart +2 · Respect +1",e:{heart:2,respect:1},r:"The truth lands. Rico loses his audience, a little."},
{t:"Let Brick handle the room",s:"Favors -1 · Respect +1",e:{favors:-1,respect:1},r:"Brick shuts the room down. Jude owes him now."},
{t:"Take the bait",s:"Heat +5 · Respect +2",e:{heat:5,respect:2},r:"The bait works. Staff haul Jude off, Heat climbing."}]},
{x:"Mr. Alvarez, quiet: \"He wants you to ruin your own release. Don't let him.\"",c:[
{t:"Ask Alvarez for help staying clean",s:"Alvarez +2 · Heart +1 · Heat -2",e:{alvarez:2,heart:1,heat:-2},r:"Alvarez counts the days left with him, one by one."},
{t:"Promise Wires you'll hold",s:"Wires +2 · Heart +1",e:{wires:2,heart:1},r:"Wires nods. 'Then we hold.'"},
{t:"Say nothing. Plan instead.",s:"Heat +2 · Plan +1",e:{heat:2,plan:1},r:"Jude says nothing. He is already thinking about the fence."}]},{x:"Dominoes in the day room. Rico slides into the fourth chair like he was invited. The table goes quiet. Brick watches from his bunk and does not intervene — this one is Jude's. Rico is not here for the game and everybody knows it.",c:[
{t:"Play the hand, steady",s:"Respect +2 · Heart +1",e:{respect:2,heart:1},r:"Jude plays steady and wins the hand. Rico applauds, slow, smiling."},
{t:"Stand and leave the table",s:"Respect -1 · Heat -1 · Heart +1",e:{respect:-1,heat:-1,heart:1},r:"Jude leaves. Rico takes his chair and his audience."},
{t:"Slam the domino down",s:"Respect +1 · Heat +3",e:{respect:1,heat:3},r:"The slam cracks through the room. Staff look up. Rico just grins."}]}]},
{t:"The Hearing",place:"HARBORVIEW · HEARING WEEK",cls:"inside",scenes:[
{x:"One week left, if Jude stays clean.\nRico knows it too. In the cafeteria he sits down across from Jude, smiling, and waits for Jude to be the one who ruins it.",c:[
{t:"Eat. Breathe. Say nothing.",s:"Heart +2 · Respect +1",e:{heart:2,respect:1},r:"Rico gets bored first. Jude keeps his last week."},
{t:"\"You don't get my last week.\"",s:"Respect +2 · Heart +1",e:{respect:2,heart:1},r:"Rico laughs — but he leaves the table."},
{t:"Flip the tray",s:"Heat +5 · Respect +1",e:{heat:5,respect:1},r:"The tray flips. Alvarez hears about it within the hour."}]},
{x:"Mr. Alvarez helps Jude prepare for the early-release hearing.\n\"They'll ask what changed. Don't perform it. Just tell the truth.\"",c:[
{t:"Practice talking about the crash",s:"Heart +2 · Alvarez +1",e:{heart:2,alvarez:1},r:"The words come hard. Then they come true."},
{t:"Practice talking about his sister",s:"Heart +2 · Letters +1",e:{heart:2,letters:1},r:"Jude practices. Alvarez listens like it matters."},
{t:"Ask what happens if they say no",s:"Alvarez +1 · Heat -1",e:{alvarez:1,heat:-1},r:"'Then we serve the days,' Alvarez says. 'Clean.'"}]},
{x:"The hearing. A folder, a stamp, Mr. Alvarez's signature — Alvarez vouched that the escape bought Jude's sister safety, and the board lets the early release earn back the added week.\nRelease is set — tomorrow. One night left in Dorm C. Jude just has to get through it.",c:[
{t:"Thank Alvarez",s:"Heart +1 · Alvarez +1",e:{heart:1,alvarez:1},r:"Alvarez waves it off. 'One night. Get through it.'"},
{t:"Write his sister: tomorrow",s:"Letters +1 · Heart +2",e:{letters:1,heart:2},r:"Alvarez will hand it to her himself tomorrow, when Jude walks out. One night left."},
{t:"Tell Wires first",s:"Wires +2 · Heart +1",e:{wires:2,heart:1},r:"Wires grins like Jude just beat the fence itself."}]},{x:"Last dinner. Somebody's dessert lands on Jude's tray — a going-away gift, dorm style. Across the room, Rico watches to see who Jude gives it to.",c:[
{t:"Give it to Wires",s:"Wires +2 · Heart +2",e:{wires:2,heart:2},r:"Wires eats it slow, like a ceremony. Rico looks away first."},
{t:"Split it with the table",s:"Respect +2 · Heart +1",e:{respect:2,heart:1},r:"The table splits it four ways. A name people will keep."},
{t:"Eat it alone, eyes on Rico",s:"Respect +1 · Heart -1",e:{respect:1,heart:-1},r:"Jude eats every bite staring Rico down. It tastes like nothing."}]}]},
{t:"The Open Door",place:"DORM C · FINAL NIGHT",cls:"night",scenes:[
{x:"Final night. Lights-out.\nRico comes for Jude in the dark between the bunks.",c:[
{t:"Meet him standing",s:"Respect +2",e:{respect:2},r:"Jude is already on his feet when Rico reaches him."},
{t:"Call his name first",s:"Heart +1 · Respect +1",e:{heart:1,respect:1},r:"\"Rico.\" He stops, surprised Jude is awake. Then he comes anyway."},
{t:"Back toward the door",s:"Heat -1",e:{heat:-1},r:"Jude backs up until the bunks stop him. Nowhere left."}]},
{x:"It is fast and ugly. A shove. A swing. Rico has something in his hand and Jude sees it too late to be scared of it.",c:[
{t:"Grab his wrist",s:"Respect +2 · Heat +1",e:{respect:2,heat:1},r:"Jude catches the wrist. They crash into the bunks together."},
{t:"Take the hit, stay up",s:"Heart +1 · Respect +2",e:{heart:1,respect:2},r:"The hit lands. Jude stays on his feet. The dorm wakes up around them."},
{t:"Swing back hard",s:"Respect +2 · Heat +2",e:{respect:2,heat:2},r:"Jude swings. Rico stumbles. The weapon skids across the floor."}]},
{x:"Then it is over. Rico is down on the mat, breathing hard. His weapon is in Jude's hand now.\nBehind them, bunks scrape across the dorm door — the block barricading it, the way the block does. Staff are coming. The whole dorm is watching.",c:[
{t:"HELP HIM UP",s:"Ending: THE BETRAYAL",e:{ending:"THE BETRAYAL"}},
{t:"KILL — finish Rico",s:"Ending: BARN BOSS",e:{ending:"BARN BOSS"}},
{t:"STAY — put it down, show mercy",s:"Ending: THE MAT · needs Heart 8+",e:{ending:"THE MAT"}}]}]}
];
const EVENTS=[
{x:"Shakedown in Dorm C. Anything not hidden is gone.",e:{snacks:-2,heat:1},from:1},
{x:"A letter from Jude's sister. Short. Brave. It helps.",e:{heart:1,letters:1},from:3},
{x:"Flu going around the dorm. Wires is coughing.",e:{wires:-1},from:3},
{x:"Visit day. Mr. Alvarez leaves a book on Jude's bunk.",e:{alvarez:1,heart:1},from:1},
{x:"New guard on rotation. He watches the fence line.",e:{heat:1},from:3},
{x:"Yard trade goes Jude's way for once.",e:{snacks:2,favors:1},from:2},
{x:"A rumor: Rico has been asking questions.",e:{respect:-1,heat:1},from:5},
{x:"Quiet day. Jude counts ceiling tiles and thinks about home.",e:{heat:-1},from:1}];
// Scenes that follow each other within the same day/night: no day tick,
// no random event, no snack drain between them. Key = "chapter-scene" left.
const SAME_DAY={"0-0":1,"0-1":1,"1-0":1,"1-1":1,"1-2":1,"2-1":1,"5-0":1,"5-1":1,"6-0":1,"6-1":1,"6-2":1,"6-3":1,"7-1":1,"8-2":1};
function canAfford(c){
 if(!c.e)return true;
 return ["snacks","favors","phone","batteries","soap","letters"].every(k=>!(c.e[k]<0)||S[k]>=-c.e[k]);
}
function missingFor(c){
 const names={snacks:"snacks",favors:"favors",phone:"phone time",batteries:"batteries",soap:"soap",letters:"letters"};
 return ["snacks","favors","phone","batteries","soap","letters"].filter(k=>c.e&&c.e[k]<-S[k]).map(k=>"need "+(-c.e[k])+" "+names[k]).join(", ");
}
let S=null,tab="play",checkpoint=null,history=[];
function fresh(bg){
 const base={bg:bg,day:1,daysLeft:90,chapter:0,scene:0,attempts:{},respect:2,heat:2,heart:2,plan:0,
 snacks:2,favors:1,phone:1,batteries:1,soap:1,letters:0,wires:2,alvarez:1,pace:"Normal",ration:"Fair",
 journal:["Before Harborview — Jude wanted one big score."],log:"",ending:null,started:true};
 if(bg==="Street Runner"){base.respect+=2;base.heat+=2}
 if(bg==="Quiet Kid"){base.heat-=1;base.respect-=1;base.heart+=1}
 if(bg==="Hustler"){base.snacks+=2;base.favors+=1;base.heat+=1}
 return base;
}
function save(){try{localStorage.setItem("dormc-v2",JSON.stringify({S:S,checkpoint:checkpoint,history:history.slice(-30)}));
 $("save").textContent=S?("SAVED · CH "+(Math.min(S.chapter+1,10))+" · DAY "+S.day):"AUTO-SAVE READY"}catch(e){$("save").textContent="SAVE UNAVAILABLE"}}
function migrate(d){
 // Old 9-chapter save -> 10-chapter build (The Ladder inserted before The News)
 const shift=o=>{if(o&&o.chapter>=4)o.chapter+=1;return o};
 if(d&&d.S){d.S=shift(d.S);d.checkpoint=shift(d.checkpoint);
  if(d.S.chapter>=CHAPTERS.length)d.S.chapter=CHAPTERS.length-1;
  const maxScene=CHAPTERS[d.S.chapter].scenes.length-1;
  if(d.S.scene>maxScene)d.S.scene=maxScene;}
 return d;
}
function load(){
 try{
  let d=JSON.parse(localStorage.getItem("dormc-v2"));
  if(!d||!d.S){const old=JSON.parse(localStorage.getItem("dormc-v1"));if(old&&old.S)d=migrate(old)}
  if(d&&d.S){S=d.S;checkpoint=d.checkpoint;history=d.history||[]}
 }catch(e){}
}
function pushHistory(){
 if(!S)return;
 history.push(JSON.parse(JSON.stringify({S:S,checkpoint:checkpoint})));
 if(history.length>30)history.shift();
}
function goBack(){
 if(!history.length){if(S)S.log="Nothing to go back to yet.";render();return}
 const prev=history.pop();S=prev.S;checkpoint=prev.checkpoint;
 S.log="Back where you were — Chapter "+(S.chapter+1)+", Day "+S.day+".";
 save();render();
}
function chapterStart(){
 if(!checkpoint)return;
 pushHistory();S=JSON.parse(JSON.stringify(checkpoint));
 S.log="Back to the start of Chapter "+(S.chapter+1)+".";
 save();render();
}
function exportSave(){
 if(!S)return;
 const code=btoa(unescape(encodeURIComponent(JSON.stringify({S:S,checkpoint:checkpoint,history:history}))));
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(code);
 prompt("Your save code (copied if your browser allowed it). Paste it anywhere to return to exactly here:",code);
}
function importSave(){
 const code=prompt("Paste a save code to go back to that exact spot:");
 if(!code)return;
 try{
  const d=JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
  if(d&&d.S){S=d.S;checkpoint=d.checkpoint;history=d.history||[];
   S.log="Back where you were — Chapter "+(S.chapter+1)+", Day "+S.day+".";save();render();}
 }catch(e){alert("That code did not read. Check it and try again.")}
}
function snap(){checkpoint=JSON.parse(JSON.stringify(S))}
function apply(e){
 if(!e)return;
 for(const k in e){
  if(k==="ending"){finish(e.ending);return}
  if(k==="days"){S.daysLeft=clamp(S.daysLeft+e[k],0,180);continue}
  if(S[k]!==undefined)S[k]+=e[k];
 }
 S.heat=clamp(S.heat,0,12);S.respect=clamp(S.respect,-5,15);S.heart=clamp(S.heart,0,15);
 ["snacks","favors","phone","batteries","soap","letters"].forEach(k=>S[k]=clamp(S[k],0,6));
 S.wires=clamp(S.wires,-5,10);S.alvarez=clamp(S.alvarez,-5,10);S.plan=clamp(S.plan,0,10);
}
function loseCheck(){
 if(S.ending)return false;
 let cause=null;
 if(S.heat>=10)cause="TRANSFERRED — Heat hit 10/10.";
 else if(S.respect<=-3)cause="TARGETED — Respect hit the floor.";
 else if(S.wires<=-3&&S.chapter>=3)cause="ALONE — Wires' trust is broken.";
 if(!cause)return false;
 S.attempts[S.chapter]=(S.attempts[S.chapter]||1)+1;
 S.journal.push("Chapter "+(S.chapter+1)+" — "+cause+" The chapter begins again.");
 const att=S.attempts[S.chapter],jr=S.journal;
 S=JSON.parse(JSON.stringify(checkpoint));S.attempts=Object.assign({},S.attempts);S.attempts[S.chapter]=att;S.journal=jr;
 S.log=cause+" The chapter begins again.";
 S.lose=cause.indexOf("TRANSFERRED")===0?"transferred":cause.indexOf("TARGETED")===0?"targeted":"alone";
 if(att>=3){
  if(cause.indexOf("TARGETED")===0){S.respect+=2;S.snacks+=3;S.log+=" Quiet assist: Respect +2, Snacks +3 — the block gives Jude room to breathe."}
  else if(cause.indexOf("ALONE")===0){S.wires+=3;S.log+=" Quiet assist: Wires trust +3 — he is not done with Jude yet."}
  else{S.heat=Math.max(0,S.heat-3);S.log+=" Quiet assist: Heat -3."}
 }
 save();render();return true;
}
function travel(){
 S.day++;S.daysLeft=Math.max(0,S.daysLeft-1);
 const pool=EVENTS.filter(ev=>S.chapter>=(ev.from||0));
 const ev=pool[Math.floor(Math.random()*pool.length)];
 apply(ev.e);
 // Travel and random events can hurt, but never lose the chapter by
 // themselves — losing is always a choice Jude made (blueprint rule).
 if(S.heat>=10)S.heat=9;
 if(S.respect<=-3)S.respect=-2;
 if(S.wires<=-3)S.wires=-2;
 S.log=(S.log||"")+"Day "+S.day+": "+ev.x;
 S.journal.push("Day "+S.day+" — "+ev.x);
}
function choose(i){
 const ch=CHAPTERS[S.chapter],sc=ch.scenes[S.scene],c=sc.c[i];
 if(!canAfford(c)){S.log="Jude cannot pay for that — "+missingFor(c)+".";save();render();return}
 pushHistory();
 S.log=c.r?c.r+" ":"";apply(c.e);
 if(S.chapter===6&&S.scene===0){
  if(S.plan>=4){S.heat=Math.max(0,S.heat-2);S.log+=" The plan is clean — patrols where Wires said they would be."}
  else if(S.plan<=1){S.heat+=2;S.log+=" The plan is thin, and it shows."}
 }
 if(S.ending){save();render();return}
 if(loseCheck())return;
 S.scene++;
 if(S.scene>=ch.scenes.length){
  S.journal.push("Chapter "+(S.chapter+1)+" beaten: "+ch.t+".");
  S.chapter++;S.scene=0;S.heat=Math.max(0,S.heat-2);
  const anchors=[90,88,80,70,55,40,38,25,7,1];
  if(anchors[S.chapter]!==undefined&&S.daysLeft>anchors[S.chapter]){
   S.day+=S.daysLeft-anchors[S.chapter];S.daysLeft=anchors[S.chapter];
   S.journal.push("Time passes. "+S.daysLeft+" days left.");
  }
  if(S.chapter>=CHAPTERS.length){finish("THE MAT");save();render();return}
  snap();S.outcome=(S.log||"").trim();S.cut=null;S.log="";
 }else if(!SAME_DAY[S.chapter+"-"+(S.scene-1)])travel();
 if(loseCheck())return;
 save();render();
}
function finish(end){
 if(end==="THE MAT"&&S.heart<8){S.log="Mercy with no Heart behind it is not believed. The dorm decides for Jude — BARN BOSS.";end="BARN BOSS"}
 S.ending=end;
 S.journal.push("Ending reached: "+end+".");
}
function score(){return Math.max(0,(90-S.daysLeft)*2+S.heart*10+S.respect*5+S.snacks+S.favors*3-Object.values(S.attempts).reduce((a,b)=>a+b,0)*4)}

function rankName(){
 if(S.respect>=9)return "Brick's Equal";
 if(S.respect>=7)return "Dorm C Name";
 if(S.respect>=5)return "Trusted";
 if(S.respect>=3)return "Yard Known";
 if(S.respect>=1)return "Bunk Kid";
 return "New Kid";
}
function hud(){
 if(!S){$("hud").innerHTML='<span class="chip">Choose a background to begin</span>';return}
 const heatCls=S.heat>=8?'chip warn':'chip';
 $("hud").innerHTML=
 '<span class="chip">DAY <b>'+S.day+'</b> · <b>'+S.daysLeft+'</b> LEFT</span>'+
 '<span class="chip">CH <b>'+(Math.min(S.chapter+1,10))+'/10</b></span>'+
 '<span class="chip">RANK <b>'+rankName()+'</b></span>'+
 '<span class="chip">RESPECT <b>'+S.respect+'</b></span><span class="'+heatCls+'">HEAT <b>'+S.heat+'/10</b></span>'+
 '<span class="chip">HEART <b>'+S.heart+'</b></span><span class="chip">PLAN <b>'+S.plan+'</b></span>'+
 '<span class="chip">SNACKS <b>'+S.snacks+'</b></span><span class="chip">FAVORS <b>'+S.favors+'</b></span>';
}

const ART=[
[["scene-street-dusk","char-jude"],["scene-street-dusk","char-rico"],["scene-courtroom","char-jude"]],
[["scene-intake-office","char-alvarez"],["scene-dorm-bunks","char-jude-jail"],["scene-cafeteria","char-brick-jail"],["scene-dorm-bunks","char-jude-jail"]],
[["scene-dorm-bunks","char-brick-jail"],["scene-yard-fence","char-brick-jail"],["scene-dorm-bunks","char-wires-jail"],["scene-yard-fence","char-brick-jail"]],
[["scene-corridor","char-wires-jail"],["scene-yard-fence","char-wires-jail"],["scene-visiting-room","icon-sister-letter"],["scene-visiting-room","char-wires-jail"]],
[["scene-corridor","char-brick-jail"],["scene-cafeteria","char-brick-jail"],["scene-yard-fence","char-brick-jail"],["scene-intake-office","char-alvarez"],["scene-corridor","char-jude-jail"]],
[["scene-visiting-room","icon-sister-letter"],["scene-dorm-bunks","char-wires-jail"],["scene-corridor","char-wires-jail"]],
[["scene-fence-night","char-jude-jail"],["scene-fence-night","char-wires-jail"],["scene-sister-hospital",null],["scene-sister-hospital",null],["scene-big-jail","char-alvarez"]],
[["scene-corridor","char-rico-jail"],["scene-cafeteria","char-rico-jail"],["scene-intake-office","char-alvarez"],["scene-cafeteria","char-rico-jail"]],
[["scene-cafeteria","char-rico-jail"],["scene-intake-office","char-alvarez"],["scene-visiting-room","icon-sister-letter"],["scene-cafeteria","char-wires-jail"]],
[["scene-dorm-bunks","char-rico-jail"],["scene-dorm-bunks","char-rico-jail"],["scene-dorm-bunks","char-rico-jail"]]];

const CUTS=[
{art:["scene-street-dusk","char-jude"],label:"CHAPTER 1 · THE SCORE",lines:["Chicago. Dusk.","One big score, and then he is out.","That was the plan."]},
{art:["scene-corridor","char-jude"],label:"CHAPTER 2 · INTAKE",lines:["The bus. The gate. The tray for his pockets.","Ninety days, if he can stay clean.","Dorm C is watching."]},
{art:["scene-dorm-bunks","char-brick"],label:"CHAPTER 3 · BARN BOSS",lines:["Every dorm has a boss.","In Dorm C, his name is Brick.","Jude is about to meet him."]},
{art:["scene-corridor","char-wires"],label:"CHAPTER 4 · WIRES",lines:["Some kids fix radios.","Wires can fix anything with a wire in it.","He has already decided Jude is interesting."]},
{art:["scene-cafeteria","char-brick"],label:"CHAPTER 5 · THE LADDER",lines:["Weeks pass. Trays. Lines. Small tests.","A name people know.","A name people check with first."]},
{art:["scene-visiting-room","icon-sister-letter"],label:"CHAPTER 6 · THE NEWS",lines:["A rumor moves faster than mail.","Rico found a way to reach Jude.","Through his sister."]},
{art:["scene-fence-night","char-jude"],label:"CHAPTER 7 · THE ESCAPE",lines:["Lights-out.","The fence. The woods. Home on the other side.","Wires is already a shadow."]},
{art:["scene-corridor","char-rico"],label:"CHAPTER 8 · RICO ARRIVES",lines:["Second chances have a price.","The intake door opens.","Rico walks into Dorm C."]},
{art:["scene-intake-office","char-alvarez"],label:"CHAPTER 9 · THE HEARING",lines:["One week left, if he stays clean.","A folder. A stamp. A signature.","Rico knows the date too."]},
{art:["scene-dorm-bunks","char-rico"],label:"CHAPTER 10 · THE OPEN DOOR",lines:["Final night.","Rico is coming for him tonight.","Jude decides who he is."]}
];
function continueCut(){S.cut=null;save();render()}
function continueLose(){S.lose=null;save();render()}
function continueOutcome(){S.outcome=null;S.cut=S.chapter;save();render()}
function artBanner(sceneId,charId,label){
 return '<div class="banner"><svg class="sceneart" viewBox="0 0 560 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="scenes.svg#'+sceneId+'"></use></svg>'+
 (charId?'<svg class="charart" viewBox="0 0 120 160" aria-hidden="true"><use href="chars.svg#'+charId+'"></use></svg>':'')+
 '<div class="place">'+label+'</div></div>';
}
function render(){
 hud();
 const tabs=[["play","▶ Play"],["map","Map"],["party","Party"],["tree","Stats Tree"],["supplies","Supplies"],["journal","Journal"]];
 $("tabs").innerHTML=tabs.map(t=>'<button class="tab'+(tab===t[0]?" on":"")+'" onclick="setTab(\''+t[0]+'\')">'+t[1]+'</button>').join("");
 if(!S){
  $("main").innerHTML='<div class="scene">'+artBanner('scene-street-dusk','char-jude','CHICAGO · DUSK · THE SCORE')+
  '<div class="txt">Jude starts with almost nothing. Every item spent is gone — and a choice that costs an item cannot be taken without it.\nHis sister is waiting at the other end of 90 days.</div><div class="choices">'+
  ["Street Runner","Quiet Kid","Hustler"].map(b=>'<button class="choice" onclick="start(\''+b+'\')">'+b+'<small>'+
   (b==="Street Runner"?"Respect +2 · Heat +2":b==="Quiet Kid"?"Heat -1 · Heart +1 · Respect -1":"Snacks +2 · Favors +1 · Heat +1")+'</small></button>').join("")+'</div><div class="choices"><button class="choice" onclick="importSave()">Load a save code<small>Return to exactly where you were last</small></button></div></div>';
  $("panel").innerHTML="";return;
 }
 if(S.outcome){
  const prev=CHAPTERS[S.chapter-1];
  $("main").innerHTML='<div class="scene"><div class="cutlabel">CHAPTER '+(S.chapter)+' BEATEN — '+(prev?prev.t.toUpperCase():"")+'</div>'+
  '<div class="txt" style="text-align:center">'+S.outcome+'</div>'+
  '<div class="choices"><button class="choice" onclick="continueOutcome()">Continue →</button></div></div>';
  $("panel").innerHTML="";return;
 }
 if(S.lose){
  const L={transferred:["scene-lose-transferred","TRANSFERRED","Heat hit 10/10. Staff put Jude on a bus to another facility."],
   targeted:["scene-lose-targeted","TARGETED","Respect hit the floor. The dorm turned on Jude."],
   alone:["scene-lose-alone","ALONE","Wires' trust is broken. Jude is on his own."]}[S.lose];
  $("main").innerHTML='<div class="scene cut">'+artBanner(L[0],null,L[1])+
  '<div class="txt" style="text-align:center">'+L[2]+'\nThe chapter begins again.</div>'+
  '<div class="choices"><button class="choice" onclick="continueLose()">Try the chapter again →</button></div></div>';
  $("panel").innerHTML="";return;
 }
 if(S.cut!==null&&S.cut!==undefined&&CUTS[S.cut]){
  const cut=CUTS[S.cut];
  $("main").innerHTML='<div class="scene cut">'+artBanner(cut.art[0],cut.art[1],cut.label)+
  '<div class="cutlabel">— CUTSCENE —</div><div class="txt" style="text-align:center">'+
  cut.lines.map((l,i)=>'<div class="cutline" style="animation-delay:'+(i*0.45)+'s">'+l+'</div>').join("")+
  '</div><div class="choices"><button class="choice" onclick="continueCut()">Continue →</button></div></div>';
  $("panel").innerHTML="";return;
 }
 if(S.ending){
  const txt={"THE BETRAYAL":"Jude reaches down and helps Rico up. Rico takes the hand — and drives the second blade he kept hidden into Jude. The dorm goes silent. Jude dies on the mat he could have walked away from, one night from home.",
  "BARN BOSS":"Jude finishes Rico on the mat. When the staff finally get in, Brick looks at Jude, looks at the room, and steps aside. The dorm is Jude's now. Maximum Respect, and no release date that matters. The place won.",
  "THE MAT":"Jude drives the weapon into the mat beside Rico's head, drags him to the barricaded door, and calls for staff himself. Mercy with his whole sentence behind it. In the morning he walks out into his sister's arms — protecting her the only way that works: by ending the cycle."}[S.ending];
  $("main").innerHTML='<div class="scene">'+artBanner(S.ending==='THE BETRAYAL'?'scene-dorm-bunks':S.ending==='THE MAT'?'scene-visiting-room':'scene-dorm-bunks',S.ending==='BARN BOSS'?'char-rico':'char-jude','ENDING · '+S.ending)+'<div class="txt">'+txt+
  '\n\nScore: '+score()+' · Days served: '+(90-S.daysLeft)+' · Heart '+S.heart+' · Respect '+S.respect+'</div><div class="choices">'+
  '<button class="choice" onclick="restart()">Play again — try another ending</button></div></div>';
 }else{
  const ch=CHAPTERS[S.chapter],sc=ch.scenes[S.scene];
  const art=(ART[S.chapter]&&ART[S.chapter][S.scene])||["scene-corridor","char-jude"];
  $("main").innerHTML='<div class="scene">'+artBanner(art[0],art[1],'CH '+(S.chapter+1)+' · '+ch.t.toUpperCase()+' — '+((S.chapter===0&&S.scene===2)?'COURTROOM · SENTENCING':ch.place))+
  '<div class="txt">'+sc.x+'</div><div class="log">'+(S.log||"")+'</div><div class="choices">'+
  sc.c.map((c,i)=>canAfford(c)?'<button class="choice" onclick="choose('+i+')">'+c.t+'<small>'+c.s+'</small></button>':'<button class="choice" disabled style="opacity:.45;cursor:not-allowed">'+c.t+'<small>'+c.s+' · '+missingFor(c)+'</small></button>').join("")+'</div></div>'+
  '<div class="panel">'+
  '<button class="ghost" onclick="goBack()">← Back to last choice</button> '+
  '<button class="ghost" onclick="chapterStart()">Chapter start</button> '+
  ((S.chapter===0||S.chapter===6||S.chapter===9)?'':'<button class="ghost" onclick="rest()">Rest a day</button>')+'<br><br>'+
  '<button class="ghost" onclick="exportSave()">Save code</button> '+
  '<button class="ghost" onclick="importSave()">Load code</button> '+
  '<button class="ghost" onclick="restart()">Restart run</button>'+
  '<div class="small" style="margin-top:8px">Progress auto-saves after every choice. Reopen the game and you are back where you were last. Back undoes your last choice; a save code returns you to an exact spot anytime.</div></div>';
 }
 renderPanel();
}
function renderPanel(){
 if(!S||tab==="play"){$("panel").innerHTML="";return}
 let h='<div class="panel">';
 if(tab==="map"){
  h+="<b>The 90 Days</b>"+CHAPTERS.map((c,i)=>'<div class="mapitem '+(i<S.chapter?"done":i===S.chapter?"now":"")+'">'+(i<S.chapter?"✓":i===S.chapter?"▶":"·")+" Chapter "+(i+1)+" — "+c.t+"</div>").join("");
 }else if(tab==="party"){
  const rows=[["Jude","Heart "+S.heart+" · Respect "+S.respect],["Wires","Trust "+S.wires+(S.wires>=4?" · would follow Jude over the fence":"")],
  ["Mr. Alvarez","Trust "+S.alvarez],["Brick","Respect decides his prices"],["Rico",S.chapter>=7?"Inside Dorm C":"Not inside. Yet."],
  ["Jude's sister","At home, off-screen. Letters: "+S.letters]];
  h+="<b>Party</b>"+rows.map(r=>'<div class="row"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>').join("");
 }else if(tab==="tree"){
  const lit=v=>v?" lit":"";
  h+='<b>Stats Tree</b><div class="small">How Jude\'s numbers feed each other. No hidden math.</div><div class="tree">'+
  '<div class="branch"><h3>BLOCK</h3><div class="node'+lit(S.respect>=4)+'">Respect '+S.respect+'</div><div class="node">Favor prices</div><div class="node">Brick\'s attitude</div><div class="node'+lit(S.respect>=8)+'">BARN BOSS reach</div></div>'+
  '<div class="branch"><h3>STAFF</h3><div class="node'+lit(S.heat>=8)+'">Heat '+S.heat+'/10</div><div class="node">Shakedown odds</div><div class="node">Alvarez trust '+S.alvarez+'</div><div class="node">Hearing odds</div></div>'+
  '<div class="branch"><h3>HOME</h3><div class="node'+lit(S.heart>=8)+'">Heart '+S.heart+'</div><div class="node">Sister\'s letters '+S.letters+'</div><div class="node">Wires trust '+S.wires+'</div><div class="node'+lit(S.heart>=8)+'">Mercy believed (8+)</div></div></div>'+
  '<div class="small" style="margin-top:8px">Shared resources: Days Left '+S.daysLeft+' · Snacks '+S.snacks+' · Favors '+S.favors+' · Plan '+S.plan+'</div>';
 }else if(tab==="supplies"){
  const rows=[["Snacks",S.snacks,"Trade them, share them, or buy help with them"],
  ["Favors",S.favors,"Kids owe Jude. Spend to get things done"],
  ["Phone time",S.phone,"Call his sister. Confirm news"],
  ["Batteries",S.batteries,"Wires needs them to build things"],
  ["Soap",S.soap,"Dorm money. Everybody needs it"],
  ["Letters",S.letters,"From his sister. Proof he has a home"]];
  h+="<b>Supplies</b><div class=\"small\">Nothing drains on its own. Items only move when Jude chooses. Max 6 of each.</div>"+
  rows.map(r=>'<div class="row"><span>'+r[0]+' <span class="small">'+r[2]+'</span></span><b>'+r[1]+' / 6</b></div>').join("")+
  '<div class="small" style="margin:8px 0 4px">YARD TRADE</div><div class="seg">'+
  '<button '+(S.favors>=1&&S.snacks<6?'':'disabled style="opacity:.45" ')+'onclick="trade(\'snacks\')">1 favor → 3 snacks</button>'+
  '<button '+(S.snacks>=2&&S.batteries<6?'':'disabled style="opacity:.45" ')+'onclick="trade(\'batteries\')">2 snacks → 1 battery</button>'+
  '<button '+(S.snacks>=2&&S.phone<6?'':'disabled style="opacity:.45" ')+'onclick="trade(\'phone\')">2 snacks → phone time</button>'+
  '<button '+(S.soap>=1&&S.favors<6?'':'disabled style="opacity:.45" ')+'onclick="trade(\'favors\')">1 soap → 1 favor</button></div>'+
  '<div class="small">Earn more from work detail, kitchen jobs, and choices. Spend them where the story asks.</div>';
 }else if(tab==="journal"){
  h+="<b>Journal</b>"+S.journal.slice(-14).map(j=>'<div class="row"><span>'+j+'</span></div>').join("");
 }
 $("panel").innerHTML=h+"</div>";
}
function setTab(t){tab=t;render()}
function start(bg){S=fresh(bg);S.cut=null;snap();save();render()}
function restart(){S=null;checkpoint=null;history=[];try{localStorage.removeItem("dormc-v2");localStorage.removeItem("dormc-v1")}catch(e){}render()}
function setPace(p){S.pace=p;save();render()}
function setRation(r){S.ration=r;save();render()}
function rest(){pushHistory();S.day++;S.daysLeft=Math.max(0,S.daysLeft-1);S.heat=Math.max(0,S.heat-2);S.log="Jude rests. Heat cools. The days still pass.";S.journal.push("Day "+S.day+" — rested.");if(!loseCheck()){save();render()}}
function trade(k){
 pushHistory();
 if(k==="snacks"&&S.favors>=1){S.favors--;S.snacks+=3}
 else if(k==="batteries"&&S.snacks>=2){S.snacks-=2;S.batteries++}
 else if(k==="phone"&&S.snacks>=2){S.snacks-=2;S.phone++}
 else if(k==="favors"&&S.soap>=1){S.soap--;S.favors++}
 else{S.log="Not enough to trade."}
 save();render();
}
load();render();
