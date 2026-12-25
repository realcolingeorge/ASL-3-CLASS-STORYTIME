STORY(`
== main
@scene intro
@scene mon
@scene tue
@scene wed
@scene thu
@scene fri

== meanwhile
@if mode !== 'all'
  @bg quad.night
  @place Meanwhile
  @cast
  > Elsewhere on campus, the other two were having a *night*. You will hear about it in class, like everyone else.

== intro
@bg quad.day
@music title
> New Haven, Connecticut. December. It is eleven degrees outside.
> There is one week left of ASL class, and four people are about to make it everybody's problem.
@bg classroom
@music class
@cast mia:smile
> This is Mia. She teaches ASL. She has three goals in life.
mia smile: One: keep this class focused.
mia happy: Two: never, ever run out of [[COFFEE]].
mia smug: Three: be awesome. I finished that one years ago.
@cast mia:smile colton:smile
> This is Colton. Very tall. Dawgs hat. Has never had a complicated feeling in his life.
> Please remember that sentence. It will be extremely funny by Wednesday.
@cast mia:smile colton:smile alyssa:smirk
> This is Alyssa. At any given moment, several men are thinking about her and she is thinking about lunch.
alyssa smug (phone): It's not a dating life. It's a *roster*.
@cast mia:smile colton:smile alyssa:smirk colin:concerned
> And this is Colin. He has forty-three dollars and the expression of a man who can hear his own browser tabs.
colin sparkle: I had an idea in the shower.
mia deadpan: No.
colin: It's an app.
mia deadpan: *No.*
~colton neutral: Colin was in the shower.
~colton shock: Why did I think that *sentence*.

== mon
@day 1 MONDAY
@pov class
@place ASL Class
@scene mon_class
@later LATER THAT DAY...
@ep alyssa mon_alyssa
@ep colin mon_colin
@ep colton mon_colton
@scene meanwhile

== mon_class
@bg classroom
@music class
$ coffee -= 1
@cast mia:smile colton:neutral colin:smile alyssa:neutral
mia happy: Good morning! Circle up. Same as always: [[YESTERDAY]], what did you do? In ASL, please.
alyssa smile (wave): Yesterday I went on two dates and took one nap.
mia: Which was better?
alyssa smug: The nap has been invited back.
colton smile: Yesterday I watched football, and then I watched the *highlights* of the football.
colin think: Yesterday I looked at my laptop until it became today.
mia deadpan: Beautiful. I feel like I was there. Quick warm-up, and then I have news.
@quiz COFFEE | Coffee | Grinding a very small pepper | Two fists having an argument
  @right
    mia sparkle: Yes! [[COFFEE]]. The most important sign in the language. Some would say the only one.
  @wrong
    mia dead: That is [[COFFEE]]. I have been holding a coffee every day for fourteen weeks.
    mia dead: I am holding one *now*.
mia smile (point): News! Friday is our last class. Your final is a group performance called A Day in Our Life. Three people, one story, all in ASL.
mia: Group one is Colton, Colin and Alyssa.
colin: All three of us?
mia deadpan: You sit together, you talk together, you distract everyone together. I am isolating the problem.
> Mia puts everyone in pairs to [[PRACTICE]]. Colton and Colin are paired up, because the universe has a sense of humor.
mia: Remember, eye contact! In ASL you do not look at the hands. You look at the *person*. Two full minutes.
~colton panic: Two. Full. Minutes.
colin smile: Ready, man?
? colton: Where do you look?
- His eyes, like Mia said | Follow the rules. Rules are safe.
  $ love += 9; honest += 1; f.look = 'eyes'
  ~colton blush: They're blue. No. They're gray. They're like if a *lake* had student loans.
  colin think: You okay? You stopped blinking.
  colton flustered: I'm being *respectful* of the *language*.
- His hands. Hands are neutral. | Nobody ever fell for a hand.
  $ love += 9; yearn += 1; f.look = 'hands'
  ~colton blush: He has good hands. That's a normal thing to notice. Carpenters notice hands.
  colin: Eyes up here, buddy.
  ~colton panic: He called me BUDDY.
- The ceiling | You cannot catch feelings from a ceiling.
  $ love += 9; denial += 1; f.look = 'ceiling'
  > Colton looks at the ceiling for two minutes. There is a light fixture. It is warm. It is dependable. It hums when it's nervous.
  ~colton shock: Oh my God, the light fixture is *Colin*.
mia smile: Lovely. Now sign something you two have in common.
colin happy: Easy. [[SAME]]. We both like bagels. Same same.
~colton love: Same same.
> Across the room, Alyssa's phone buzzes. Then it buzzes nine more times. It is moving across the desk under its own power.
"Squash Guy": court 4 tonight?? i can show you my backhand. it's my best hand. (it's the back of it)
mia deadpan: Alyssa. Is that a phone?
? alyssa: Mia is walking over. What's the play?
- Hand it over with dignity | Phone Jail. Honorable.
  $ f.phone = 'jail'; focus += 6
  alyssa neutral: Take it. It knows what it did.
  mia happy: Phone Jail! You get it back tonight. This is the most respected I have felt since September.
  > In Phone Jail, the phone continues to buzz. It sounds like a bee with a trust fund.
- Sign [[PRACTICE]] with a completely straight face | Lie. In ASL.
  $ f.phone = 'practice'; focus -= 4
  alyssa neutral: [[PRACTICE]]. I'm practicing. For the final.
  mia think: With who?
  alyssa smug: My... study group. He plays squash.
  mia deadpan: The grammar was perfect, so I'm letting it go.
- Toss it to Colin | Let him answer it.
  $ f.phone = 'colin'; spark += 1; focus -= 6
  alyssa smirk: Colin. Catch.
  colin happy (phone): On it. "Dear sir. Alyssa will attend. She requires snacks, compliments, and a printed schedule."
  alyssa laugh: *Printed.*
  colin smug: Make him work for it.
> Meanwhile, under his own desk, Colin has a laptop open. He is not taking notes.
? colin: You have one hour, forty-three dollars and an idea. What are you building?
- An app that sends Mia coffee | One button. One woman. Unlimited espresso.
  $ app = 'coffee'; coffee += 2; f.built = 1
  colin sparkle: It's called *Percolate*. It's like a ride-share, except the only destination is Mia.
  > He presses the button. Four minutes later, a stranger walks into class, puts a latte in Mia's hand, and leaves without a word.
  mia shock: Who was... what is... it's *oat milk*.
  mia love: Colin, I should be mad. I want you to know I'm choosing not to be.
- A dating app where you can only sign | No texting. No "wyd." Just hands.
  $ app = 'hands'; f.built = 1; focus += 4
  colin smirk: *HandsUp*. No typing allowed. You want to talk to a girl, you learn ASL first.
  mia think: So thousands of people would have to learn to sign... to flirt.
  mia sparkle: I hate that this is a good idea.
- An app where I'm just disappointed in you | Forty-three dollars of pure judgment.
  $ app = 'selfie'; f.built = 1; focus -= 4
  colin concerned (phone): You open your phone too much, and it shows you this.
  > He shows everyone a bathroom mirror selfie. In it, he looks at you like you just told him you don't back up your files.
  alyssa shock: Oh, I feel *terrible*.
  ~colton love: I would never open my phone again. Or I would open it constantly.
colin sparkle: And... published! Fifteen people will download this, tops.
mia deadpan: Wonderful. Close the laptop. [[FOCUS]].
colin: Closing.
> He did not know it yet, but that was the last quiet moment of his life.

== mon_alyssa
@bg court
@place Squash Court 4
@music fancy
@cast alyssa:neutral squash:smile
@if f.phone === 'jail'
  > With no phone, there was no way to reach her. So Squash Guy waited outside Mia's classroom for five hours. In a headband.
  squash happy: You didn't answer my last thirty-one texts, so I assumed you were playing it cool. Respect.
@elif f.phone === 'colin'
  > Squash Guy hands Alyssa a granola bar and a laminated itinerary.
  squash worried: Your assistant was very firm about the lamination.
  ~alyssa smirk: Colin, you beautiful menace.
@else
  > Alyssa arrives four minutes late, on purpose. She read about it in a magazine she wrote in her head.
  squash smile: You came! I told my racket you'd come.
squash smug: Harrison Boast the Fourth. The first three Harrison Boasts also played squash.
alyssa: What did they do for a living?
squash think: ...No, that was it.
squash sparkle: So squash is like tennis, except you're trapped in a box, and the wall is your dad.
~alyssa deadpan: He's going to explain all of it.
> He explains all of it. There is a diagram. There is a second diagram correcting the first diagram.
? alyssa: Twenty minutes in. He's now on the history of the ball.
- Pick up a racket and destroy him | You've never played. It doesn't matter.
  $ f.sq = 'beat'
  > Alyssa has never held a racket before. She wins eleven to two.
  squash shock: That's... how did... my great-grandfather *died* in this court.
  alyssa smug: And now he has company.
  squash love: I think you just beat the squash out of me. I feel light. I feel *free*.
- Nod beautifully and think about dinner | A classic veteran move.
  $ f.sq = 'nod'
  > Alyssa nods. She has a world-class nod. Men have proposed to that nod.
  ~alyssa think: Pasta. No. Dumplings. No. *Both.*
  squash love: Nobody has ever listened to me this long. My therapist has a *buzzer*.
- Ask if he and the wall are okay | You can tell something happened there.
  $ f.sq = 'wall'
  alyssa soft: Hey. You said the wall is your dad. Do you want to talk about that?
  squash worried: What? No. Ha. It's just a wall.
  squash cry: It gives back *exactly* what you give it. Do you know how rare that is?
  ~alyssa shock: Okay. We are off the diagram.
squash blush (racket): So. I've known you for forty minutes. Where do I stand?
? alyssa: He has very good posture. What do you tell him?
- "You've made the team." | Follow through with it.
  $ roster.squash = 'start'
  alyssa wink: Congratulations. There's no jersey, but there is a group text you're not in.
  squash sparkle: I'm going to tell the *wall*.
- "You're on the bench. The bench is an honor." | Keep him warm.
  $ roster.squash = 'bench'
  alyssa smile: Great energy off the bench. We love a depth piece.
  squash happy: I have never been *depth* before!
- Sign [[DONT-WANT]] and smile | He won't know what it means.
  $ roster.squash = 'cut'
  squash sparkle: Is that sign language? That's so beautiful. What does it mean?
  alyssa soft: It means "safe travels."
  > He signs it to everyone he meets for a week.
> Time to make it official. Every great franchise starts with paperwork.
@roster
@scene mon_floor

== mon_floor
@bg quad.dusk
@place Outside the gym
@music romance
@cast alyssa:tired colin:concerned
> Outside, Colin is sitting on a snowbank with his laptop. His phone is making a sound phones should not make.
alyssa: Why are you on the ground?
colin worried: The app has forty thousand users. I sat down when it hit ten and I haven't found a reason to get up.
colin smile: Oh, here. The dining hall had the good cookies. I got you one before they ran out.
> It's still warm. He was keeping it inside his jacket.
? alyssa: It's a cookie. It's just a cookie.
- Sit down in the snow with him | Your pants will be ruined.
  $ spark += 2; f.snow = 1
  > She sits. They split the cookie. He gives her the half with more chocolate and pretends he didn't.
  alyssa smile: So you're famous now?
  colin soft: Only online. It doesn't count until somebody spells my name wrong on a cup.
  ~alyssa blush: Huh.
- Take the cookie and keep walking | You have a brand.
  $ spark += 1
  alyssa smirk: Thanks. Get off the ground, you look like a lost glove.
  > She makes it half a block before she looks back. He's waving. With the wrong hand, because the right one is holding the laptop.
  ~alyssa think: It's a really good cookie.
- "Did you save one for yourself?" | He didn't.
  $ spark += 2; f.snow = 1
  colin think: I... huh. No. I got one, and I thought of you, and then the thought was over.
  ~alyssa shock: Say something normal. Say something *normal*.
  alyssa flustered: Cool! Great! Bye!
~alyssa neutral: He's not on the roster. He's not even a *prospect*. He's just Colin.
~alyssa think: ...Why did I say "just" like that?

== mon_colin
@bg dining
@place Dining Hall
@music class
@cast colin:tired
> Dinner. Colin sits down with a grilled cheese. His phone has been vibrating so long that it has cooked one side of the sandwich.
@if app === 'coffee'
  @news Coffee app "Percolate" has only one customer. The nation is OBSESSED with her.
  colin shock: Two hundred thousand people are sending Mia coffee. She has one *mouth*.
@elif app === 'hands'
  @news "HandsUp" dating app bans talking. Relationships improve instantly.
  colin shock: Two hundred thousand downloads. A guy in Ohio learned [[WANT]] and [[PLEASE]] and he's already *engaged*.
@else
  @news App shows you a disappointed boy in a bathroom. Screen time falls 60 percent nationwide.
  colin shock: People are *apologizing* to me. In the reviews. Somebody called their mom because of my face.
$ money += 41250; girls += 214
> A shadow falls over the grilled cheese. It has pigtails.
@cast colin:shock fan1:love
fan1 love (phone): Oh my God. It's him. It's the forehead.
colin worried: The what?
fan1 sparkle: I'm the president of the Colinettes. We're your fan club. There are two hundred and fourteen of us. We have a *treasurer*.
colin think: Since when?
fan1: Six-fifteen.
colin: It's six-*thirty*.
? colin: Two hundred and thirteen more girls are waiting in the salad bar line. They are not getting salad.
- Greet every single one by name | It's polite. It will also take four hours.
  $ girls += 380; heart += 1; f.fans = 'names'
  > It takes four hours. He learns all of them. He gets Kaitlin, Katelyn, Caitlin and K8lynn right on the first try.
  fan1 cry: He *asked how I was* and then he *waited for the answer*.
  > By midnight there are five hundred and ninety-four. Several of them are men named Steve.
- Give a speech standing on the table | You have never given a speech.
  $ girls += 900; chaos += 1; f.fans = 'speech'
  colin panic: Hi! I'm Colin! I was *not* prepared for this! Please stay hydrated!
  > It becomes the most quoted speech in school history. By morning, STAY HYDRATED is on nine hundred T-shirts.
  fan1 love: He's a *poet*.
- Hide in the bathroom | A tactical retreat.
  $ girls += 640; f.fans = 'bath'; chaos += 1
  @bg bathroom
  @cast colin:panic
  colin concerned (phone): Okay. Breathe. You're just a guy. In a bathroom. With forty-one thousand dollars.
  > He takes a mirror selfie to check that he's still real. He posts it by accident. It gets six million likes.
  > The comments are mostly the word "concerned" and a great many proposals.
> And then, because it is that kind of week, something else happens.
@chaos
@bg dining
@place Dining Hall, 11:58 p.m.
@cast colin:tired
@phone Unknown Number (caller ID: "MONEY")
  "Unknown": Colin. My name is Vivienne Vault. I invest in people.
  "Unknown": I would like to give you an amount of money that makes you uncomfortable.
  colin: haha who is this
  "Unknown": Look outside.
  > There is a black SUV on the lawn. It was not driven there. There are no tracks.
  "Unknown": Tomorrow. Bring the forehead.

== mon_colton
@bg dorm
@place Colton's Dorm
@music night
@cast colton:tired
> Eleven at night. Colton is lying on his bed, on top of the covers, with his shoes on, like a man in a painting about regret.
@if f.look === 'eyes'
  ~colton think: Everyone has eyes. I've seen eyes. My *dentist* has eyes.
@elif f.look === 'hands'
  ~colton think: He typed something and I watched him type it. I don't know what he typed. I know about the *knuckles*.
@else
  ~colton think: I looked at a ceiling so hard that I got a crush on it. That's not a me problem. That's a ceiling problem.
colton neutral (phone): I'm just going to take a quiz. For science. For *Southern* science.
@bg pink
@cast colton:worried
> **"AM I GAY?"** A scientific quiz in three questions, written by somebody named Brayden.
"The Quiz": Question one. You see your friend across the dining hall. What do you feel?
? colton: What do you feel?
- "Happy, because friendship" | Bulletproof answer.
  $ love += 6; denial += 1
  "The Quiz": And where do you feel it?
  colton blush: ...Kind of my whole... front.
- "Like I left the oven on, but in a good way" | Oddly specific.
  $ love += 7; honest += 1
  "The Quiz": That is the most romantic thing anyone has ever typed into this website.
- "Depends. Which friend?" | Smooth.
  $ love += 7; yearn += 1
  "The Quiz": The one you were thinking of when you asked that.
  colton shock: How is it *doing* that?
"The Quiz": Question two. Think of something manly.
? colton: Something manly. Go.
- Football | Tight ends. Wide receivers. Wait.
  $ love += 6; denial += 1
  ~colton smile: Football. Good. Helmets. Grass. Colin in a jersey, asking me what a down is...
  ~colton panic: He doesn't know what a *down* is. I'd have to *teach* him.
- Chopping wood | Flannel. Axes. Safe.
  $ love += 6; denial += 1
  ~colton smile: Cabin. Snow. I'm chopping the wood. Colin's inside, by the fire. He made soup.
  ~colton shock: Who *invited* him?!
- Power tools | Loud. Dangerous. Emotionless.
  $ love += 6; denial += 1
  ~colton smile: A drill. A really loud drill. Colin's holding the flashlight, and he's doing a bad job, and I'm not even mad...
  ~colton cry: I'm not even *MAD*.
"The Quiz": Final question. Do you want the result?
? colton: ...
- Yes | Rip off the bandage.
  $ honest += 1
- No | It shows you anyway. Brayden is a bad programmer.
  $ denial += 1
@fx hearts
"The Quiz": Your result is: **COLIN**.
colton shock: That's not... it's supposed to say yes or *no*!
$ love += 6
"The Quiz": Ninety-nine percent Colin. One percent bagels.
@bg dorm
@cast colton:flustered
> His phone buzzes. Colton throws it across the room, then sprints after it so it won't land hard.
@phone Colin 🥯
  colin: yo are you up
  colin: weird day. i think i'm famous??
  colin: anyway do you want to practice for the final sometime this week. you're good at this
  > Colton reads "you're good at this" eleven times.
  ? colton: What do you send back?
  - "sure man" | Casual. Bulletproof. Took nineteen minutes to write.
    $ love += 5; denial += 1; bond += 1
    colton: sure man
    colin: 🤟
    > That is the ILY handshape. He probably just means "cool."
  - "i would love to" | Bold. Delete the word love. Do not delete the word love.
    $ love += 6; honest += 1; bond += 1
    colton: i would love to
    colin: haha sick. you're the best dude
    > The BEST. Dude.
  - A thumbs up, by accident, nine times | Your hands were sweating.
    $ love += 6; yearn += 1
    colton: 👍👍👍👍👍👍👍👍👍
    colin: lol i like the enthusiasm
@bg dorm
@cast colton:love
~colton love: He likes the *enthusiasm*.
> Colton did not sleep. Colton will not be sleeping this week.
`);
