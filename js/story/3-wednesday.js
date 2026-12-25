STORY(`
== wed
@day 3 WEDNESDAY
@pov class
@place ASL Class (voices off)
@scene wed_class
@later LATER THAT DAY...
@ep colin wed_colin
@ep alyssa wed_alyssa
@ep colton wed_colton
@scene meanwhile

== wed_class
@bg classroom
@music class
@wear mia sweat
@wear colton base
@wear colin sherpa
$ coffee -= 1
@cast mia:smile colton:neutral colin:tired alyssa:smile
> VOICES OFF. Everything from here on is signed. Everyone is doing their best with the vocabulary they have.
mia smile: [[YESTERDAY]]. What did you do? Remember: no voice, no English, no crying.
colin worried: YESTERDAY. ME. WOMAN SUNGLASSES. [[MONEY]]. MONEY. MONEY MONEY MONEY.
mia think: How much money?
colin panic: MONEY LIKE... HORSE. MANY HORSE. HORSE GO UP.
mia deadpan: I'm going to need a second source.
@if f.union === 'equity'
  colin cringe: GIRLS. TWELVE THOUSAND. THEY OWN ME.
  mia shock: *Own* you?
  colin panic: LITTLE BIT. FINANCIAL.
@elif f.union === 'text'
  colin cringe: GIRLS. TWELVE THOUSAND. ME [[PHONE]]. PHONE. PHONE. THUMB... DEAD.
  mia sad: I'm sorry for your loss.
@else
  colin cringe: GIRLS. TWELVE THOUSAND. TEETH.
  mia shock: Teeth?!
  colin panic: INSURANCE! TEETH *INSURANCE!*
@if f.cline
  > Colin then tries to sign the following sentence, using only his hands and his fear: "{f.cline}"
  mia deadpan: {f.cmia}
  $ f.cline = ''
alyssa smug: YESTERDAY. ME BOAT. MAN, EIGHT. ALL CRY. ME [[HAPPY]].
@if roster.crew === 'start'
  alyssa smirk: ONE MAN, TALL. MINE NOW.
@elif roster.crew === 'bench'
  alyssa smirk: ONE MAN, TALL. HE SIT. SIT GOOD.
@else
  alyssa neutral: ONE MAN, TALL. [[GOODBYE]]. ME KEEP EGG... NO. *HE* KEEP EGG.
mia laugh: And how did you get home?
@if f.ride
  alyssa blush: CAR. FRIEND CAR. DUMPLING.
  mia smug: Which friend?
  alyssa deadpan: DUMPLING.
@else
  alyssa neutral: UNDER CONTROL.
mia: Colton?
@if f.lib === 'sit'
  colton flustered: YESTERDAY. LIBRARY. SIT. SIT. ARM... *SPECIAL.*
@elif f.lib === 'hair'
  colton flustered: YESTERDAY. LIBRARY. BOOK. BOOK. BOOK. HAIR.
  mia think: Hair?
  colton panic: BOOK.
@else
  colton flustered: YESTERDAY. LIBRARY. BOOK. FRIEND. BOOK. FEELING. BOOK!
colin smile: ME TOO LIBRARY! [[SAME]]! GOOD SIT.
~colton love: *Good sit.* I'm getting that on a pillow.
mia think: Colton, isn't that Colin's hoodie in your bag?
colton shock: COLD. LIBRARY... *LAWLESS.*
@quiz HORSE | Horse | Rabbit doing a salute | "I have a small idea"
  @right
    mia happy: [[HORSE]]! Good. After this week, I thought we should all know that one.
  @wrong
    mia deadpan: That's [[HORSE]]. Colin just signed it nine times. *Nine.*
mia smile (point): Fingerspelling drill! One at a time, up front. Spell something you love. Big, clear, slow.
> Colton walks to the front. Twenty people look at his right hand. Colin gives him an encouraging nod.
~colton panic: Something I love. Don't look at him. Something I *love*. Don't LOOK at him.
? colton: Spell something you love. Something SAFE.
- G-E-O-R-G-I-A | The great state of.
  $ love += 9; honest += 1; f.spell = 'Georgia'
  > G. Strong start. Then Colin smiles at him, and the E, the O and the R leave his brain and walk out into the snow.
  > His hand panics, grabs the last A it can find, and throws in a Y for balance.
- G-A-T-O-R-A-D-E | Electrolytes are not emotional.
  $ love += 9; denial += 1; f.spell = 'Gatorade'
  > G. A. Beautiful. Then Colin gives him a thumbs up, and Colton's thumb goes out in solidarity. And then, for some reason, so does his pinky.
- G-A-M-E D-A-Y | The holiest of days.
  $ love += 9; yearn += 1; f.spell = 'game day'
  > G. A. Then his hand cramps, skips four letters, and lands heroically on the last one.
@fx flash
colton shock: [[G-A-Y]].
> Nobody makes a sound. That's partly the voices-off policy.
colton panic: NO. {f.spell.toUpperCase()}. ME SPELL {f.spell.toUpperCase()}. HAND... HAND *SLIP.*
alyssa smirk: HAND SMART.
mia soft: Beautiful handshapes, Colton. Very clear. Every single letter.
colin happy (wave): GOOD JOB! ME LOVE GAME DAY!
~colton love: He clapped for me. In *Deaf applause*. With both hands.
> The door opens. It's a television crew. There are nine of them. One is holding a makeup brush like a weapon.
"Producer": WE'RE LIVE IN FIVE! WHERE'S THE FOREHEAD?
mia angry: [[NO]]. *Voices. Off.*
"Producer": SORRY, WHAT?
? colin: You're live on national television, in a room where nobody is allowed to talk.
- [sign WAIT] | Professional. Calm. Wiggly.
  $ heart += 1; focus += 6; f.crewtv = 'wait'; clout += 1e6
  colin neutral: [[WAIT]].
  > He makes them wait until class is over. Forty million people watch a closed door for thirty-one minutes. It wins an award.
- [sign FAMOUS] | You asked for this. Sort of.
  $ girls += 220000; chaos += 1; focus -= 8; f.crewtv = 'famous'
  colin smug: [[FAMOUS]].
  > It's the first word forty million people learn in ASL. Mia is furious for one second and thrilled for the rest of her life.
- [sign HELP] | Hide behind Colton. He is large.
  $ bond += 2; f.crewtv = 'help'; love += 6
  colin panic: [[HELP]].
  > Colton steps in front of him. He doesn't sign anything. He just stands there, six foot something, like a door with a hat on.
  ~colton love: He's *behind* me. He's holding on to my *hoodie*. I will die in this doorway.
> Alyssa's laptop pings. It is an attachment. It is forty-seven slides.
"MIT Man": Hello Alyssa. I'm on the 2:41 train. Please review "Us: A Feasibility Study" before I arrive.
? alyssa: Forty-seven slides. He's bringing a clicker.
- Open it. Right now. In class | It mirrors to the projector.
  $ f.deck = 'proj'; focus -= 6
  > Slide one fills the entire wall. It says WHY ME? with a pie chart. The pie chart is all one color.
  mia love: Oh, we're *watching* this.
  > The class votes to go through all forty-seven. There is Deaf applause after slide thirty.
- Send it to Colin for notes | He knows slides now.
  $ f.deck = 'colin'; spark += 2
  > Four minutes later it comes back covered in comments.
  > "Slide 6: she hates being called 'optimal.' Slide 12: say something about how funny she is. Slide 31: wrong. She'd pick the window seat."
  ~alyssa blush: ...I *would* pick the window seat.
- [sign BREAK-UP] at the laptop | You haven't met him yet.
  $ f.deck = 'nope'; focus += 2
  alyssa deadpan: [[BREAK-UP]].
  mia shock: You haven't *met* him yet!
  alyssa smug: PRACTICE.
> Mia holds her cup upside down. One drop falls out. She watches it go.
mia sad: [[COFFEE]]. FINISH.
? colton: Mia needs coffee. Colin is already standing up. "Want to come with me?" he signs.
- Go with him | Two coffees and a walk in the snow.
  $ coffee += 2; love += 7; bond += 1; honest += 1
  > It takes them twenty-five minutes to walk two blocks. They don't talk. They keep signing [[SAME]] at things. Same dog. Same tree. Same cold.
  ~colton love: That was a date. That was not a date. That was the best date of my life.
  mia love: You're both late, and I forgive you. Give me the cup.
- Sprint. Alone. Get back first | Impress him with speed.
  $ coffee += 2; love += 6; denial += 1
  @fx shake
  > He's back in four minutes flat. He slid the last part. There's a dent in the hallway.
  colin sparkle: DUDE. *FAST.*
  ~colton love: I'm going to throw up, but in a *good* way.
- Freeze completely | Your legs have stopped taking requests.
  $ love += 6; yearn += 1
  > Colton stands there so long that Colin thinks he's doing a statue bit, and joins him. Nobody gets coffee.
  mia dead: I'm so happy for you both. I can taste *colors*.
mia smile: [[TOMORROW]]: dress rehearsal. And you may use your voices again. I'm sorry to say I missed them.

== wed_colin
@bg stage
@place The Keynote
@music tense
@wear colin ceo
@cast colin:panic
> Four hours later, Colin is wearing a black turtleneck in front of nine thousand people. He doesn't own a turtleneck. It was waiting for him.
$ money += 2100000000; girls += 940000
@fx money
@news {APP()} valued at $2.1 billion. "It's the forehead," say analysts.
> The prompter is broken. It just says HI COLIN :) and will not stop.
? colin: Nine thousand people are waiting. Announce something.
- "It's the same app, but now it's round." | Nobody has ever said no to round.
  $ money += 900000000; chaos += 1; f.key = 'round'
  colin smirk: It's the same app. But now... it's *round*.
  > A man in the third row faints. The stock goes up while he is still falling.
- Teach nine thousand people a sign | Mia would want this.
  $ heart += 2; f.key = 'sign'; money += 200000000
  colin smile: Everybody put your hands up. Thumb, index, pinky. That's [[ILY]].
  > Nine thousand hands go up at the same time. For a second, it's completely quiet, and Colin forgets to be scared.
- "One more thing." Then leave | Do not say what the thing is.
  $ girls += 300000; money += 500000000; f.key = 'thing'
  colin smug: One more thing.
  > He walks off. There is no thing. The internet spends the night in a full *panic*.
@bg studio
@place Up Too Late, 11:30 p.m.
@music fancy
@cast host:happy colin:worried
host happy: Welcome back! Our guest was a normal student on Monday. Colin, what's changed?
colin think: My phone's warm all the time now. Like a little animal.
host laugh: Ha! And you've got, what, a million girlfriends?
@if f.fans === 'names'
  colin smile: They're not girlfriends. That's Kaitlin, Katelyn, Caitlin, K8lynn, Steve...
@else
  colin worried: They have a *union*. I'm legally not allowed to rank them.
@cast host:sparkle colin:shock ingrid:love
host sparkle: Well, make room on the couch, because here's one more! Princess Ingrid of Snorvania!
ingrid love: Colin. In my country, we have a prophecy. "A boy will come, in a sweater. He will look concerned."
colin concerned: That could be a lot of people.
ingrid shock: *There is the look!*
? colin: The princess is offering you half of Snorvania. It has two lakes.
- "I'd love to see the lakes." | You're only human.
  $ girls += 1; money += 400000000; f.ing = 'yes'; chaos += 1
  colin smirk: I could look at a lake.
  ingrid love: Take the big one. Take *both!*
  > He now owns two lakes. He doesn't know what you're supposed to do with them. He texts Crew Guy for advice.
- Teach her [[FRIEND]] | Gently.
  $ heart += 1; f.ing = 'friend'
  colin soft: This is [[FRIEND]]. You hook the fingers, and then you flip it.
  ingrid cry: No one has ever hooked my *finger*. I'm a *princess*. People just bow.
- Ask if Snorvania is a real country | Somebody has to.
  $ f.ing = 'real'; chaos += 1
  ingrid worried: Of course it's real. It's between Norway and... don't you worry about that.
  host panic: WE'LL BE RIGHT BACK.
host smile: Last question. A million girls, one princess. Is there anybody you actually think about?
> The audience goes quiet. The band goes quiet. Somewhere across campus, two different people turn the volume up.
? colin: Is there anybody you actually think about?
- "There's a girl in my ASL class." | Her laugh starts before the joke ends.
  $ spark += 3; f.tv = 'alyssa'; heart += 1
  colin soft: There's this girl in my ASL class. She laughs before I finish the joke. Like she already knows where it's going and wants to meet me there.
  host soft: What's her name?
  colin blush: She'd kill me. She has a whole *roster*.
- "My friend Colton." | He asked how you were doing.
  $ bond += 3; f.tv = 'colton'; heart += 1
  colin smile: My friend Colton. Everybody keeps asking me what I'm worth, and he asked me how I was.
  host cry: That's the nicest thing anyone's said on this couch. We had a *bishop* on Tuesday.
- "My teacher. She's out of coffee." | A public service announcement.
  $ coffee += 3; f.tv = 'mia'; clout += 1e6
  colin neutral: My ASL teacher, Mia. If anyone's watching, she's *out of coffee*.
  > By midnight there are nine espresso trucks outside the building. One of them has a *harp*.
@chaos

== wed_alyssa
@bg station
@place Union Station, 5:27 p.m.
@music class
@wear alyssa out
@cast alyssa:neutral mit:sparkle
mit sparkle: Alyssa! Kelvin Watts. I'm four minutes early, because I leaned forward the whole way.
@if f.deck === 'colin'
  mit think: I received very detailed feedback on my slides from someone named "C." He seems to know you extremely well.
  alyssa flustered: He's just my... reviewer.
@elif f.deck === 'proj'
  mit shock: I heard your whole class watched it! Did they like slide thirty?
  alyssa smile: They gave it a standing ovation. In ASL. It looked like a car wash.
@else
  mit neutral: I sensed some hesitation, so I built a backup deck. It's called "Us: Addressing Your Concerns."
> He opens his coat. Inside the coat is a small robot. The robot is holding a rose.
"Small Robot": HELLO. ALYSSA. YOU. ARE. STATISTICALLY. VERY. GOOD.
? alyssa: You are being flirted with by hardware.
- Flirt back with the robot | It has better timing.
  $ f.mit = 'robot'
  alyssa wink: Hey, handsome. You come here often?
  "Small Robot": NO. I AM. NINE. DAYS. OLD.
  mit worried: It has never made that sound before. I think it's *blushing*. It doesn't have a face.
- Ask him something that isn't in the slides | Off script. Dangerous.
  $ f.mit = 'ask'
  alyssa smile: What did you want to be when you were little?
  > He clicks the clicker. Nothing happens. He clicks it again. He puts it in his pocket.
  mit soft: A lighthouse keeper. I liked the idea of just being... useful, to boats.
  ~alyssa shock: Oh no. That's actually adorable.
- Give him notes, like a judge | Your time is valuable.
  $ f.mit = 'judge'
  alyssa deadpan: Slide nine was strong. Slide fourteen, you used the word "synergy." I felt that in my *teeth*.
  mit shock: Nobody's ever graded me before. I just get hundreds.
  mit love: Do slide twenty.
> They get pizza. He calculates the exact angle to hold the slice. It works. It annoys her how well it works.
mit blush: So. I have a return ticket at 9:10. Is it a round trip or a one-way?
? alyssa: He's smart, he's sweet, and he's eighty-eight miles away. What's the call?
- "I'll take you on the road." | Follow through with it.
  $ roster.mit = 'start'
  alyssa smirk: You're my away-game guy. Bring the robot.
  "Small Robot": WE. ARE. SO. BACK.
- "Long-distance bench." | Remote work.
  $ roster.mit = 'bench'
  mit happy: Asynchronous! I *thrive* asynchronously!
- "You're a great guy. Not my guy." | Cut, with care.
  $ roster.mit = 'cut'
  mit sad: That was on slide forty-six. "Possible Outcomes." I'd put it at eleven percent.
  alyssa soft: Go be a lighthouse.
  mit cry: That's the best feedback I've *ever* gotten.
@roster
@bg cactus
@place The Cactus Room, 11:40 p.m.
@music night
@wear alyssa pjs
@cast alyssa:tired
> Home. Pajamas. Santa hat, for morale. The common room TV is playing *Up Too Late*, and Colin is on it, in a turtleneck.
@if f.tv === 'alyssa'
  "Colin, on TV": There's this girl in my ASL class. She laughs before I finish the joke.
  alyssa shock: Which girl? *WHICH GIRL?*
  > The entire common room turns to look at her.
  ? alyssa: Everyone is looking at you. So is the cactus.
  - "There are a lot of girls in that class." | There are four.
    $ spark += 1
    > Nobody says anything. The neon cactus flickers. Even the cactus knows.
  - Laugh, before he finishes the next joke | Like you always do.
    $ spark += 2
    > She does it without thinking. He says half a joke, and she's already laughing. And then she hears herself.
    ~alyssa flustered: Oh. *Oh no.*
  - Turn the TV off | Turn it back on. Volume up.
    $ spark += 1
    ~alyssa blush: I'm just checking that the TV *works*.
@elif f.tv === 'colton'
  "Colin, on TV": My friend Colton. He asked me how I was.
  alyssa soft: Aw. That's... he's actually really thoughtful, isn't he.
  $ spark += 1
  > From somewhere upstairs comes the sound of a very tall person falling off a bed.
@else
  "Colin, on TV": My ASL teacher, Mia. She's *out of coffee*.
  alyssa laugh: He went on national television for *Mia's coffee*.
  $ spark += 1
  ~alyssa soft: That's the funniest, nicest thing I've ever seen. That's so annoying.
> She has {active().length} active {active().length === 1 ? 'man' : 'men'} on the roster, and she's up at midnight watching a different one on TV.
@wear alyssa base

== wed_colton
@bg cafe
@place The Café, 7 p.m.
@music romance
@wear colton shirt
@cast colton:worried brooke:smile
> Colton has a plan. The plan is a date. With a woman. As a *control group*.
brooke smile: Hi! I'm Brooke. You're really tall!
colton smile: Thanks! Colin says I'm built like a nice door.
brooke: Who's Colin?
colton happy: Oh, he's nobody. He's a guy. He's in my ASL class. He's really funny, he does this thing with his face...
> Forty-five minutes pass.
colton love: ...and *that's* why he only eats the top half of the bagel first. So anyway, what do you do?
brooke soft: Colton. Can I tell you something? I've been keeping a little tally. On this napkin.
> She turns the napkin around. There are a lot of lines on it.
brooke: You've said "Colin" *forty-one times*. You've said "Brooke" zero.
? colton: The napkin does not lie.
- "He's just a really good friend!" | Forty-two.
  $ love += 9; denial += 1
  colton panic: Guys can have friends! I'd say the same about any friend! Like... uh...
  > He tries to think of another friend's name. He knows many people. Not one of them will come to the phone.
  brooke soft: What color are his eyes?
  colton: Gray in the morning. Bluer if he's wearing the green sweater. There's a little bit of...
  > He stops.
- Count the lines yourself | Slowly.
  $ love += 9; yearn += 1
  > He counts them. It takes a while. About halfway through, his face changes.
  colton worried: This one here's bigger than the others.
  brooke soft: That was when you talked about him falling asleep. You sort of sighed.
- "...Oh." | Just that.
  $ love += 10; honest += 2
  colton shock: Oh.
  brooke soft: Yeah.
  colton: *Oh.*
  brooke: Take your time, babe.
@music night
> The café is very quiet. Outside, it's started to snow again.
~colton soft: The quiz. The hoodie. The ceiling. It wasn't the ceiling.
~colton cry: It was never the *ceiling*.
? colton: You could say it. Nobody here knows you. It's just Brooke and a napkin.
- Say it out loud | "I think I'm gay."
  $ love += 10; honest += 2; f.said = 1
  colton worried: I think I'm gay.
  > The ceiling does not fall in. The espresso machine keeps going. A man asks for oat milk.
  colton shock: Huh. That's it? I thought there'd be... weather.
  brooke happy: There's weather! Look, it's *snowing!*
- Sign it | You've already practiced. In front of everyone.
  $ love += 10; honest += 2; f.said = 1
  colton worried: [[G-A-Y]].
  brooke think: I don't know sign language.
  colton soft: It says... that one wasn't an accident.
  brooke cry: Oh, I *love* that.
- "I think I'm Colin." | Close enough.
  $ love += 10; honest += 1; yearn += 1; f.said = 1
  colton panic: I think I'm Colin.
  brooke laugh: You're Colin?
  colton flustered: No! I'm *gay!* For *COLIN!* ...I said that really loudly, didn't I.
  > The café gives him a round of applause. A barista writes COLIN on his cup, with a heart.
brooke smile: So are you going to tell him?
colton panic: Absolutely not. He's worth two billion dollars and he has a *princess*.
@if f.tv === 'colton'
  @bg dorm
  @cast colton:tired
  @place Colton's Dorm
  > That night, he turns on *Up Too Late*, because he hates himself.
  "Colin, on TV": My friend Colton. Everybody keeps asking me what I'm worth, and he asked me how I was.
  @fx hearts
  $ love += 12
  colton shock: He said my name. On *television*.
  > Colton falls off the bed. It's a tall bed. It takes a while.
@elif f.tv === 'alyssa'
  @bg dorm
  @cast colton:tired
  @place Colton's Dorm
  > That night, he turns on *Up Too Late*, because he hates himself.
  "Colin, on TV": There's this girl in my ASL class.
  $ love += 8; yearn += 1
  colton sad: Oh.
  colton soft: He looks really happy, though. Look at his *face*. I'd do anything for that face.
  > You'd think that would make it hurt less. It mostly makes it *bigger*.
@else
  @bg dorm
  @cast colton:tired
  @place Colton's Dorm
  > That night, he turns on *Up Too Late*, because he hates himself.
  "Colin, on TV": My ASL teacher, Mia. She's out of coffee.
  $ love += 8
  colton love: He could've said *anything*, and he used it to get Mia a coffee.
  ~colton dead: I'm never going to recover from this man.
`);
