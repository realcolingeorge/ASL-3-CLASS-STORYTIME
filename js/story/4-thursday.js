STORY(`
== thu
@day 4 THURSDAY
@pov class
@place ASL Class
@scene thu_class
@later LATER THAT DAY...
@ep colin thu_colin
@ep colton thu_colton
@ep alyssa thu_alyssa
@scene meanwhile

== thu_class
@bg classroom
@music class
@wear mia coach
@wear colton base
@wear colin base
$ coffee -= 1
@cast mia:smile colton:soft colin:tired alyssa:neutral
mia happy: Voices are back on! [[YESTERDAY]]. And before anyone starts: yes, we all watched it.
colin cringe: You all watched it?
mia smug: I made popcorn. My *mother* made popcorn.
@if f.tv === 'alyssa'
  mia think: "There's this girl in my ASL class." Colin, there are eleven girls in this class.
  colin panic: Yep! Could be any of them! Great group!
  > Everyone looks at Alyssa. Alyssa looks at a chair as if it said something.
@elif f.tv === 'colton'
  mia soft: "He asked me how I was." I cried on my dog.
  colton flustered: It was just a question! People ask questions! That's what they're *for!*
  $ love += 5
@else
  mia cry: You went on national television. For my *cup*.
  colin smile: Are the trucks still there?
  mia love: The one with the harp *lives* with me now.
@if f.key === 'round'
  colin neutral: Also, the app is round now.
  mia think: What does that mean?
  colin worried: Nobody's asked me that. Please don't ask me that.
@elif f.key === 'sign'
  colin smile: Also, nine thousand people know [[ILY]] now.
  mia love: I saw. I'm going to be normal about it. I had it *framed*.
@else
  colin worried: Also, I said "one more thing" and left, and there wasn't a thing. The government called.
@scene recap_chaos
mia: Alyssa? How was the train station?
@if roster.mit === 'start'
  alyssa smug: Yesterday I signed a player from Boston. He comes with a robot.
@elif roster.mit === 'bench'
  alyssa smile: Yesterday I benched a man in a *different state*.
@else
  alyssa soft: Yesterday I told a boy he should be a lighthouse, and I think it changed his life.
@if f.deck === 'proj'
  mia sparkle: I still think about slide thirty.
colton neutral: Yesterday I went on a date.
colin happy: No way! With who?
colton think: ...Brenda? Beth. *Brooke!* Brooke. She was great.
colin: Are you going to see her again?
colton soft: No. I think I figured something out, though.
~colton love: He's so *interested*. He leaned forward. He leaned forward for *me*.
$ love += 4
@quiz JEALOUS | Jealous | Checking for spinach | Quietly plotting
  @right
    mia happy: [[JEALOUS]]! Yes. Pinky at the corner of the mouth. Some of you have been *making the face* all week.
  @wrong
    mia laugh: That's [[JEALOUS]]. Though "quietly plotting" is also what I'd call it.
mia smile (point): Dress rehearsal. Group one, you're up. What do you have?
colin worried: We have... a beginning.
alyssa: We have a *vibe*.
colton: We have matching bagels.
mia dead: It's due [[TOMORROW]].
> They run it once. It's called A Day in Our Life. It's four minutes long. For three of those minutes, Colin and Colton are both facing the wrong way.
mia think: The middle is good. The bagels are *great*. But it needs a last line. One true sign, from the heart, to finish. Colton, you're last.
colton panic: What should I sign?
mia soft: That's the assignment. I can't give you that one.
> Mia's eyes drop to her cup. The cup is doing that thing again.
? colin: You're worth more than most countries, and Mia is out of coffee.
- Buy the café | The whole café. And the building.
  $ coffee += 3; money -= 9000000; chaos += 1; f.thucof = 'buy'
  colin neutral (phone): Hi. I'd like one coffee, and also the *building*.
  mia shock: You can't just...
  > A man in an apron walks in and hands Mia a set of keys.
  mia love: I own an *espresso machine*. I'm a *landlord*.
- Go get her one yourself | Same as anybody would.
  $ coffee += 2; heart += 2; f.thucof = 'self'
  > He walks there. He waits in line. He gets his name spelled wrong on the cup.
  colin happy: "Colon." It says *COLON!* That's how I know I'm still me!
  mia soft: Thank you, Colon.
- Send a Colinette | You have eleven of them right there at the window.
  $ coffee += 1; girls += 5000; f.thucof = 'fan'
  > All eleven go. There is a scuffle. Mia gets one coffee and ten apologies.
> The classroom door opens a crack. Someone is humming. Then eleven more people are humming.
@cast mia:shock barry:sparkle alyssa:shock
barry sparkle (mic): *A-LYS-SAAAA!* I'm Barry Tone! I saw you across the dining hall, and I arranged it for *twelve voices!*
mia angry: This is an *ASL class*.
barry shock (mic): Oh no. It's very quiet in here. This is my *nightmare*.
> Her phone buzzes at the same moment. It's a photo of a matcha, a tote bag and a feather.
"Matcha Guy": no pressure but i'm reading poems at the café at 5. they're about power. i'm giving mine up
? alyssa: A cappella at five. Poetry at five. Also at the café, also at five: every man you've ever texted back.
- Say yes to both | Efficient. Reckless. Iconic.
  $ f.thu = 'both'; focus -= 4
  alyssa smirk: Five o'clock works. For everyone. Same place.
  mia shock: Alyssa, that's a *traffic accident*.
  alyssa smug: It's a *tryout*.
- Ask Colin to come along as backup | In case you need an exit.
  $ f.thu = 'colin'; spark += 2
  alyssa neutral: If I text you a dumpling, come and get me.
  colin smile: One dumpling. Got it. I'll be in the bushes.
  colin blush: Not in a weird way. In a *supportive* bushes way.
- Teach Barry the sign for [[NO]] | A gift, really.
  $ f.thu = 'no'; focus += 4
  alyssa smile: [[NO]].
  barry love: What does it mean?
  alyssa: It's a duck. He's closing his mouth.
  > Barry turns to the group. Twelve men do the duck. They hum the duck. They'll be at the café at five, *as the duck*.
@cast mia:smile colton:worried
> Everybody packs up. Colton doesn't move. He's been holding one sentence in his mouth since last night, and it's getting heavy.
? colton: You want to tell somebody. Who?
- Mia | She knows everything already. But she'd like to be told.
  $ told = 'mia'; honest += 2; love += 3
  colton worried: Mia? Are you busy after this?
  mia soft: For you, no. For everyone else, very.
- Alyssa | She'll know what to do. She has a clipboard.
  $ told = 'alyssa'; honest += 2; love += 3
  > He catches her sleeve at the door.
  colton worried: Hey. Do you have a second? It's a... roster question.
  @cast alyssa:shock colton:flustered
  alyssa sparkle: I have been waiting *four days* for you to ask me that.
- The campus bulldog | He's a very good listener. He's also a dog.
  $ told = 'stan'; honest += 1; yearn += 1; love += 3
  ~colton think: Handsome Stan won't judge me. Handsome Stan ate a *candle*.

== thu_colin
@bg jet
@place 41,000 feet
@music fancy
@wear colin ceo
@cast vivienne:smirk colin:concerned
$ money += 312000000000; girls += 1200000
@fx money
@news Colin is now worth $314 billion. He has a final tomorrow.
colin worried: Where are we going?
vivienne smirk: Switzerland. You're going to sit on a panel about panels.
colin panic: I've got a rehearsal. My final is [[TOMORROW]].
vivienne laugh: Darling. You're worth three hundred billion dollars. You don't have *finals*. Finals have *you*.
> There's a knock. On a plane.
@cast vivienne:neutral colin:shock fan2:angry fan1:sad
fan2 neutral: Colinettes Local 203. We're on strike.
colin shock: How did you get on the *plane?*
fan2 smirk: Kaitlin's a pilot.
colin worried: Is it the dental? I thought the dental was good.
fan1 cry: The dental's *amazing*. It's not that. You looked sad on TV.
fan2 soft: We had a vote. Two million to six. We're striking until you're *happy*.
? colin: Two million girls just asked if you're okay. In writing. With signatures.
- "Honestly? I just want to be in class." | True.
  $ heart += 3; f.strike = 'class'
  colin soft: I want to go back. I want to be bad at signing, with my friends, in that weird room with tape on the floor.
  fan1 love: Then what are we doing in *Switzerland?*
  fan2 sparkle: KAITLIN! *TURN IT AROUND!*
- "Money can't buy happiness, but have you tried it?" | Deflect. With jet skis.
  $ girls += 400000; chaos += 1; money -= 40000000; f.strike = 'ski'
  colin smug: Two million jet skis. One each.
  fan2 worried: That's a really sweet way of not answering the question.
  > The Great Jet Ski Traffic Jam of Lake Geneva lasts nine days. The plane turns around because it can't find anywhere to land.
- Ask for a parachute | An exit strategy.
  $ chaos += 2; f.strike = 'jump'
  @fx shake
  colin panic: I have a FINAL!
  > He lands on the roof of the library. He says it was "about a four out of ten."
@if f.strike === 'class'
  vivienne worried: If you miss that panel, you'll lose eleven billion dollars.
  colin smile: It's okay. I had forty-three on Monday, and I was *fine*.
  $ money -= 11000000000
@chaos
@bg quad.night
@place Back on campus, 9:15 p.m.
@music night
@wear colin sherpa
@cast colin:tired
> Campus. Snow. He's wearing his own jacket again. For the first time in four days, nobody's chasing him.
> There are {n(girls)} names in his phone. He wants to call exactly one of them.
? colin: Who do you call?
- Alyssa | She picks up on the first ring. She always does.
  $ spark += 3; heart += 1; f.call = 'alyssa'
  colin soft (phone): Hey. Are you still up?
  "Alyssa": Did you just jump out of a plane?
  colin smile (phone): Which would you find more impressive?
  > She laughs before he finishes the question. He stands in the snow with his eyes closed, listening to it.
- Colton | He'll say something normal.
  $ bond += 3; heart += 1; love += 5; f.call = 'colton'
  colin tired (phone): Hey man. Can you just tell me something really normal?
  "Colton": I, uh. I had soup.
  colin soft (phone): That's perfect. Keep going.
  > Colton talks about soup for eleven minutes. It's the best part of Colin's week.
- Mia | It's a homework question. Kind of.
  $ heart += 2; coffee += 1; f.call = 'mia'
  colin worried (phone): Hi. Sorry, I know it's late. How do you sign "I think I went too far"?
  "Mia": You point at yourself, and then you come back to class.
  colin soft (phone): ...That's not a real sign.
  "Mia": It's the only one you need. Bring me a scone.

== thu_colton
@if told === 'mia'
  @bg classroom
  @place Mia's Classroom, after hours
  @music night
  @cast mia:soft colton:worried
  > Everybody's gone. Mia pulls two chairs into the middle of the tape court. Square one. Square two.
  mia: Would it be easier to say it, or sign it?
  colton worried: Sign it, I think.
  mia smile: Good. My favorite.
  colton: [[SECRET]]. Me. [[G-A-Y]]. On purpose this time.
  > Mia puts her coffee down. Nobody has ever seen her do that before.
  mia cry: [[PROUD]]. I'm so proud of you.
  colton cry: Is it weird that I figured it out in the middle of a spelling test?
  mia laugh: Colton, that's the best use of fingerspelling I have ever *seen*.
  ? colton: She's waiting. There's a second half to the secret, and she obviously knows it.
  - "It's Colin." | Just his name.
    $ love += 7; honest += 1
    mia deadpan: No.
    mia deadpan: Really.
    mia laugh: I have been pairing you two up since *October*.
  - "It's somebody in this class." | There are twenty people in this class.
    $ love += 7; denial += 1
    mia smug: Is it the one whose hoodie you're *wearing?*
    colton panic: This is a *coincidence hoodie*.
  - Sign [[SWEETHEART]] and point at his empty chair | Oh, buddy.
    $ love += 8; yearn += 1
    mia love: That chair has no idea how lucky it is.
  mia soft: You still need a last line for the final. One true thing.
  colton worried: I'm scared it'll wreck everything.
  mia smile: It might make it weird for a day. I've seen this group. You've been weird since *September*.
@elif told === 'alyssa'
  @bg cactus
  @place The Cactus Room
  @music night
  @cast alyssa:neutral colton:worried
  > Alyssa sits down in the big red chair like a judge. She has a clipboard. She has clearly had this clipboard ready.
  alyssa soft: Okay. Say whatever you want. Nothing leaves this cactus.
  colton worried: I'm gay.
  alyssa love: Colton! I'm so happy you told me!
  colton shock: You're not surprised?
  alyssa: You fingerspelled it in front of the entire class.
  colton: That was *Gatorade!* ...Kind of.
  ? colton: She's waiting for a name. She has already written a name on the clipboard.
  - "It's Colin." | She turns the clipboard around. It says COLIN.
    $ love += 7; honest += 1
    alyssa soft: Yeah, honey. We know. The *light fixture* knows.
  - "Guess." | You're enjoying this a little.
    $ love += 7; yearn += 1
    alyssa smug: He's funny. He's confused. He owns a horse, probably.
    colton blush: He has really good *hands*.
  - "What if you like somebody who might like somebody else?" | Look at her face very carefully.
    $ love += 8; honest += 1
    > Neither of them says anything for a while. The cactus buzzes.
    alyssa soft: Then I think you tell the truth anyway, and you both stay friends. No matter what. Deal?
    colton cry: Deal.
  alyssa smile: Listen to me. As a general manager. You have a great arm, great hair, and an incredible heart. You'd go first round *anywhere*.
  colton cry: That's the nicest scouting report I've ever gotten.
@else
  @bg quad.night
  @place Old Campus
  @music night
  @cast colton:worried stan:neutral
  > Handsome Stan, the campus bulldog, is sitting in the snow by himself. He seems to have been expecting someone.
  colton worried: Hey, Stan. Can you keep a secret?
  > Stan breathes. It sounds like a coffee maker finishing.
  colton: I'm gay.
  > Stan puts one paw on Colton's shoe.
  colton cry: *Thank you, Stan.*
  ? colton: Stan is tilting his head. He'd like to know who.
  - "It's Colin." | Stan already knew. Dogs know.
    $ love += 7; honest += 1
    stan happy: *(One bark. A deep one. It means "obviously.")*
  - Sign [[DOG]] and hope he understands | He does not know ASL. He does know snaps.
    $ love += 7; denial += 1
    stan love: *(He's coming closer. He believes there are snacks.)*
    colton soft: There are no snacks, Stan. Only feelings.
  - Show him the hoodie | He smells it. He sits down respectfully.
    $ love += 8; yearn += 1
    stan soft: *(He's leaning on the hoodie. He would also die for the hoodie.)*
  colton soft: You're right. I should probably tell a person, too.
  > Stan eats a pinecone.
@later 9:40 P.M.
@bg lights
@place The Green
@music romance
@wear colton base
@wear colin sherpa
@cast colton:shock colin:soft
@if f.call === 'colton'
  colin smile: Hey. So the soup call helped. Can I have the in-person version?
@else
  colin smile: Hey! I was hoping you'd be awake. I needed to talk to somebody who knew me on Monday.
@fx hearts
~colton love: He was *hoping*. He was hoping, and it was about *me*.
> They walk. The whole tree is lit up. It's snowing in that slow way it only does in movies and on people who are in love.
colin: Can I run something by you? For the final. I keep mixing up two signs. Is this one [[FRIEND]]?
colton smile: That's it. Yeah.
colin think: Okay, and then what's *this* one?
colin soft: [[SWEETHEART]].
@fx flash
~colton dead: Colton's soul has left the building. Please leave a message.
? colton: He's standing under the lights, signing SWEETHEART at you, by accident.
- "It means sweetheart." | Say it. To his face. Outdoors.
  $ love += 12; honest += 2; f.lights = 'say'
  colton blush: That one's... sweetheart.
  colin blush: Oh. Ha. Well.
  colin smile: It looks good on you, though. The sign, I mean. When you do it.
  > It is eleven degrees outside. Colton is *warm*.
- "Do it again. Your thumbs are off." | They weren't off.
  $ love += 12; yearn += 2; f.lights = 'again'
  colin think: Like this?
  colton soft: Slower.
  > He makes Colin do it nine times. For *accuracy*.
- "It means bagel." | Panic. Pure panic.
  $ love += 12; denial += 2; f.lights = 'bagel'
  colton panic: Bagel! That's the sign for bagel.
  colin sparkle: That's SO much better than I thought! You're my best bagel, dude!
  ~colton cry: I'm his best *bagel*.
> Colin is shivering. Colton takes his hat off and puts it on Colin's head before he's decided to.
colin soft: You sure? This is your Dawgs hat. You don't let *anybody* wear this hat.
colton soft: It's cold.
$ bond += 2
colin smile: Hey, Colton? If all of this stuff goes away tomorrow... you'd still sit next to me, right?
? colton: He's asking you a real question.
- "In every class. Forever." | Too much? No.
  $ love += 9; honest += 1; bond += 1
  colin soft: Good. That's the only thing I was actually worried about.
- [[SAME]] | You and him. Back and forth.
  $ love += 9; yearn += 1; bond += 1
  > You, me, you, me. Colin does it back. For a second, their hands are moving at exactly the same time.
- "Sure, man. You save me from the ceiling." | He'll never understand that sentence.
  $ love += 9; denial += 1; bond += 1
  colin laugh: I have no idea what that means, and I love it.
  ~colton love: He said *love*.
> Colton walks home with no hat and snow in his hair. He signs one word to himself the whole way there, over and over, to get it right for [[TOMORROW]].

== thu_alyssa
@bg cafe
@place The Café, 5 p.m.
@music chaos
@cast alyssa:neutral matcha:soft
matcha soft: Alyssa. I'm Jasper. I don't really believe in *introductions*. They're a kind of cage.
alyssa deadpan: Then how did you get in here?
matcha: This is a book about women. By a woman. I'm on page four. It's changed how I hold it.
> He turns the book so she can see the cover better. He does this six times.
@cast alyssa:shock matcha:worried barry:sparkle
barry sparkle (mic): *DOO WOP! DOO WOP!* ALYSSA! It's in B flat!
> And then the door opens.
@if roster.squash !== 'cut'
  squash happy: Hey! They told me there was a wall in here I could look at!
@if roster.crew !== 'cut'
  crew happy: I'M HERE. I CAN STAY UNTIL 6:40.
@if roster.mit !== 'cut'
  mit smile: Hello! I took the 2:41. The robot's parking.
@if active().length === 0
  > You cut everyone else, but they came anyway. They heard there'd be *closure*.
  @cast alyssa:shock squash:sad crew:sad mit:worried
@fx shake
> For four full seconds, the only sound in the café is milk steaming.
squash shock: Wait. Who are *you* guys?
? alyssa: Every man you've ever texted back is in one room. They're beginning to do math.
- Run it like a tryout | You brought a whistle. Of course you brought a whistle.
  $ f.crisis = 'tryout'
  alyssa angry: LINE UP! Sprints to the pastry case and back! *MOVE!*
  > They do it. They *love* it. Jasper has to sit down after one. Barry narrates it in four-part harmony.
  squash love: This is the best date I've ever been on, and there are *five* of us.
- Introduce them to each other | Honesty. Bold strategy.
  $ f.crisis = 'intro'
  alyssa soft: Everybody, this is everybody. I'm seeing all of you, and none of you, and I should've said so sooner.
  mit think: That's the clearest status report I've ever received.
  crew cry: SHE'S SO *HONEST*. I LOVE YOU GUYS.
  > They hug. All of them. It takes a while to untangle the tote bag.
- Climb out of the bathroom window | You've measured it before.
  $ f.crisis = 'window'
  > She's halfway out when she hears it: laughter. All of them. She looks back through the window.
  > Crew Guy is teaching Matcha Guy to row. Barry is humming the soundtrack. The robot's holding a tiny oar.
  alyssa shock: They're... *friends?* I was gone for ninety seconds!
> By six o'clock, they have a group chat. It's called THE BENCH. She is not in it.
barry blush: So, Alyssa. Do I have a future in this organization?
? alyssa: Barry Tone. Twelve voices. Zero volume control.
- "Welcome to the team. Bring a mute button." | Follow through with it.
  $ roster.barry = 'start'
  barry sparkle: *SHE SAID YEEEEES!*
  > He holds the note for forty seconds. A window cracks.
- "Bench. Hum quietly." | Background vocals only.
  $ roster.barry = 'bench'
  barry soft: *(hums, gratefully, in the key of patience)*
- "I need somebody who can whisper." | A clean cut.
  $ roster.barry = 'cut'
  barry cry: I've *heard* of whispering. I always thought it was a *myth*.
matcha soft: And me? I'd never ask. Asking is violence. But I'm asking.
? alyssa: Jasper. One tote bag. Four pages.
- "What happens on page five?" | If he knows, he's in.
  $ roster.matcha = pick('start', 'bench')
  matcha shock: Page five? She... there's a...
  > He opens it. He reads page five, right there, out loud. It's really good. He starts to cry real tears.
  matcha cry: Has this been here the *whole time?*
  alyssa smile: Okay. You're on the team.
- "Bench. Finish the chapter." | Homework.
  $ roster.matcha = 'bench'
  matcha soft: Growth is a bench, when you think about it.
  alyssa deadpan: Don't.
- "Your mustache is doing all the work." | A clean cut.
  $ roster.matcha = 'cut'
  matcha worried: That's the most honest thing a woman's ever said to me. I'm going to journal about it. In *public*.
@roster
@later 11:30 P.M.
@bg cactus
@place The Cactus Room
@music romance
@wear alyssa pjs
@wear colin sherpa
@cast alyssa:tired
> Pajamas. Santa hat. Red chair. Five men in one day, and she's somehow never been so tired of being looked at.
> There's a knock. It isn't a serenade. It isn't a slideshow. It's just a knock.
@cast alyssa:shock colin:soft
@if f.thu === 'colin'
  colin worried: You texted me a dumpling six hours ago. I was over the *ocean*. I came as fast as I could.
@elif f.call === 'alyssa'
  colin smile: You said you were still up, and you sounded hungry. So.
@else
  colin smile: Hey. I saw the light on. And the cactus.
colin smile (fries): I got fries. The good ones, from the cart. I ate the burnt ones already, because you hate those.
> He sits down on the floor next to her chair. He doesn't ask her for anything. He just holds the fries where she can reach them.
alyssa think: You're worth three hundred billion dollars, and you brought me *fries*.
colin think: I thought about buying you a building. But you didn't say you wanted a building. You said you wanted fries. On Monday.
~alyssa shock: He listens. He just... *listens*. No diagram. No deck. No harmony.
colin concerned: Can I ask you something? As a business guy.
colin blush: How does a person get *on* the roster?
? alyssa: The neon cactus has never been brighter. The game would like you to know there are no wrong answers. (There are some wrong answers.)
- [best] "You just ask." | Look at him. LOOK at him.
  $ spark += 5; f.cactus = 'ask'
  @fx hearts
  colin soft: Okay. Then I'm asking.
  alyssa blush: I have to take it to the committee.
  colin: Who's on the committee?
  alyssa soft: Me. And the cactus.
  > The cactus votes yes. It's *very* bright about it.
- "There's a waiting list. Sixty names." | It's four names.
  $ spark += 2; f.cactus = 'list'
  colin smile: That's okay. I'm good at waiting. I once waited in line for an hour and got *Colon*.
  ~alyssa blush: Why is he funny? Who *allowed* that?
- "You couldn't afford it." | He's the richest man alive.
  $ spark += 2; f.cactus = 'rich'
  colin laugh: Probably not. I had forty-three dollars when I started wanting to ask.
  ~alyssa shock: That was *Monday*. He's been wanting to ask since *MONDAY?*
> They finish the fries. He falls asleep against the side of the chair with his hat over his eyes. She puts the Santa hat on top of it.
> Her phone buzzes. It buzzes again. It's five different men. For the first time all week, she doesn't look.
@wear alyssa base
`);
