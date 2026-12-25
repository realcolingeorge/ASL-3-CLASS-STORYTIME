STORY(`
== tue
@day 2 TUESDAY
@pov class
@place ASL Class
@scene tue_class
@later LATER THAT DAY...
@ep colton tue_colton
@ep alyssa tue_alyssa
@ep colin tue_colin
@scene meanwhile

== recap_chaos
@if f.cline
  colin neutral: Also, {f.cline}
  mia deadpan: {f.cmia}
  $ f.cline = ''

== tue_class
@bg classroom
@music class
@wear colin base
$ coffee -= 1
@cast mia:smile colton:tired colin:tired alyssa:smile
> There are eleven girls outside the classroom window. It is a second-floor window.
mia deadpan: We are going to ignore that. [[YESTERDAY]], what did you do? Colin first, because of the *window*.
@if app === 'coffee'
  colin worried: Yesterday I made an app, and now a hundred thousand strangers want to buy you coffee.
  mia love: I have received *sixty-one* lattes. I have not slept. I can see sounds.
@elif app === 'hands'
  colin worried: Yesterday I made an app, and now a guy in Ohio is engaged.
  mia sparkle: My inbox is full of people asking how to sign "you up." I sent them the sign for [[TIRED]].
@else
  colin worried: Yesterday I made an app, and now my disappointed face is on six million phones.
  mia deadpan: I opened Instagram at midnight, and you looked at me like that. I went straight to bed. Thank you. Never do it again.
@if f.fans === 'names'
  colin tired: Also I met six hundred girls. By name. My jaw hurts.
@elif f.fans === 'speech'
  colin cringe: Also I stood on a table and told everyone to stay hydrated. It's on shirts now.
  colton blush: I bought one. For the... hydration.
@else
  colin cringe: Also I hid in a bathroom and accidentally posted a selfie. Six million likes.
  colton flustered: Six million and *one*. I mean. What? Nothing.
@scene recap_chaos
mia smile: Alyssa? Yesterday?
@if roster.squash === 'start'
  alyssa smug: Yesterday I learned about squash. I also signed a new starter.
  @if f.sq === 'beat'
    alyssa: I beat him eleven to two, and he thanked me.
  colin think: Signed him to what?
@elif roster.squash === 'bench'
  alyssa smile: Yesterday I learned about squash. He's on the bench. He's *thrilled* about the bench.
@else
  alyssa smirk: Yesterday I learned about squash, and then I taught him the sign for [[DONT-WANT]].
  mia shock: A man on the street signed that to me this morning! He was *beaming*!
@if f.snow
  alyssa neutral: And then I sat in the snow with... I sat in the snow.
  mia think: With who?
  alyssa deadpan: The snow.
@if f.phone === 'jail'
  mia happy: And your phone behaved beautifully in Phone Jail. It has requested a lawyer.
mia: Colton. Yesterday?
? colton: Mia is looking at you. *Colin* is looking at you.
- "I slept." | A lie. Look at your eyes.
  $ love += 4; denial += 1
  colton tired: Yesterday I slept. Great. Eight hours. In a row. Like a person.
  colin worried: You texted me nine thumbs up at two in the morning.
  ~colton panic: He *remembers* the *number*.
- "I took a quiz." | Do not elaborate.
  $ love += 5; honest += 1
  colton worried: Yesterday I took a quiz.
  mia smile: For which class?
  colton: ...Life.
  alyssa smirk: What did you get?
  colton flustered: *A NAME. I MEAN A GRADE.*
- Sign [[SAME]] and hope for the best | Nobody knows what it's the same as.
  $ love += 5; yearn += 1
  colton neutral: [[SAME]].
  mia think: Same as who?
  > Colton points at Colin. Colton does not know why he pointed at Colin. Colton's finger has gone rogue.
  colin happy: Ha! We're the same!
mia happy: Wonderful. Everyone up! It's time for the most important tradition in Deaf education.
mia sparkle (ball): *Four square.*
> The tape court on the classroom floor has seen things. Friendships. Betrayals. One small fire.
mia smug (ball): You know the rules. If you miss, you sign a confession. If you don't know the sign, you learn it. That's how vocabulary works.
@quiz GOSSIP | Gossip | Two birds arguing | Applying lip gloss to yourself twice
  @right
    mia happy: [[GOSSIP]]! Correct. And that's all I hear about this group in the hallway.
  @wrong
    mia laugh: That's [[GOSSIP]]. Which I'm going to do about your answer.
> The ball goes around. Alyssa is ruthless. Colin is distracted. And then Colin serves, and he is smiling, and the ball is coming straight at Colton.
@fx shake
? colton: The ball. The smile. The ball. The SMILE.
- Catch it | You are an athlete. Be one.
  $ love += 7; yearn += 1; f.ball = 'catch'
  > He catches it. One hand. The room goes quiet.
  colin sparkle: Dude. That was *sick*.
  ~colton love: I'm going to frame this hand.
- Let it bounce and lose on purpose | So he can win. That's normal.
  $ love += 7; honest += 1; bond += 1; f.ball = 'lose'
  colton smile: Oh no. I missed. You win. You're so good at this.
  colin happy: I've never won *anything* physical before!
  ~colton love: I would lose to him every day until I die.
- Take it directly to the face | You weren't looking at the ball.
  $ love += 8; denial += 1; bond += 1; f.ball = 'face'
  @fx flash
  > The ball hits Colton in the face at a speed usually reserved for airbags.
  colin panic: Oh my God, are you okay?! Let me see. Hold still.
  > Colin is holding his face. With both hands. To check for *damage*.
  ~colton love: There is so much damage.
mia smile: Colton, that's a confession! Sign one true thing.
? colton: One true thing, in front of everyone.
- [sign AWKWARD] | He is not wrong.
  $ love += 3; denial += 1
  colton cringe: [[AWKWARD]].
  mia happy: So true. So brave. Look at that form.
- [sign HAPPY] | A little too honest.
  $ love += 4; honest += 1
  colton blush: [[HAPPY]]. I'm... happy. Here. In this class. Generally.
  alyssa think: Huh.
  ~alyssa smirk: *Huh.*
- [sign TIRED] | Extremely true.
  $ love += 3; yearn += 1
  colton tired: [[TIRED]].
  colin worried: You should nap, man. You can use my shoulder if you need it. It's basically just standing here.
  ~colton dead: I have passed away.
> Colin's phone rings. The caller ID says MONEY.
? colin: The investor is calling. In class. During *four square*.
- Sign [[PHONE]] and ask permission | Respect the voices-off policy.
  $ heart += 1; focus += 5; f.vc = 'ask'
  colin worried: [[PHONE]]? [[PLEASE]]?
  mia soft: You asked in ASL, with the eyebrows and everything. Two minutes. In the hall. I'm proud of you.
- Answer it and keep playing | One hand for the ball. One for capitalism.
  $ chaos += 1; focus -= 8; money += 60000; f.vc = 'play'
  colin smirk (phone): Hi, Vivienne. Can't talk. I'm in square three.
  "Vivienne Vault": I don't know what that means, and I am adding sixty thousand dollars.
- Hand the phone to Mia | Let the professional handle it.
  $ f.vc = 'mia'; money += 900000; coffee += 1; heart += 1
  mia neutral (phone): This is his teacher. He's in the middle of something. ...No. ...No. ...Double it. ...And a machine for my office. Not pods.
  mia smug: She'll see you at four. Stand up straight.
  colin shock: What did you *do*?
  mia: I have taught teenagers to conjugate with their *eyebrows*. That woman never had a chance.
> Alyssa has not missed a single ball. She has, however, noticed a very large blond person looking in through the window. He isn't on a ladder. He's just that tall.
"Crew Guy": HEY. DO YOU LIKE BOATS.
mia dead: That's a *second-floor window*.
alyssa smirk: Do I like boats?
? alyssa: He's asking you to come to practice. On the river. In December.
- Sign [[ROW]] at him through the glass | He'll cry. Crew guys love this.
  $ f.crewin = 'row'; focus += 3
  alyssa wink: [[ROW]].
  > Crew Guy puts his hand on the glass. He is overcome. No one has ever met him where he is before.
- "Only if I'm in charge" | They have a job for that.
  $ f.crewin = 'boss'
  "Crew Guy": WE HAVE A SEAT WHERE A SMALL PERSON YELLS AT US.
  alyssa sparkle: I have been training for this my *whole life*.
- Shrug and ask Colin what he thinks | Just curious. No reason.
  $ f.crewin = 'colin'; spark += 1
  alyssa neutral: Colin. Boats: yes or no?
  colin think: I mean, he seems nice. He's very... window-sized.
  colin smile: Take my jacket, though. It's freezing down there.
  ~alyssa flustered: That wasn't the question. Why was that the best *answer*?
> Mia looks into her cup. There is only a brown ring in there now, like the inside of a tree.
? alyssa: You walked in with a fresh large coffee. Mia is looking at it the way sailors look at land.
- Give it to her | Queens support queens.
  $ coffee += 2; f.cof2 = 1
  alyssa soft: Here. You need this more than I do.
  mia cry: You are getting an A in *friendship*. It isn't a real grade. I'm going to talk to the dean.
- Split it with her | Half each. Diplomacy.
  $ coffee += 1
  mia happy: Half a coffee is still a *relationship*.
- Take a long sip while maintaining eye contact | Chaos.
  $ focus -= 5
  mia shock: In front of me?
  mia angry: In front of my *whiteboard*?
mia smile: Alright, out. [[TOMORROW]] is voices-off day! No talking at all. If you make a sound, you owe me a [[COFFEE]].

== tue_colton
@bg stacks
@place Library, Level 6
@music night
@wear colton shirt
@cast colton:think
> When Colton has a problem, he goes to the library. He even puts on a real shirt for it. He respects the building.
colton neutral: Okay. There's got to be a book. There's a book for everything.
@if f.ball === 'face'
  > His nose is still a little red from the ball. He has decided never to wash it.
? colton: Which section?
- Medical | It could be a virus.
  $ love += 5; denial += 1
  colton worried: "Symptoms: warm face. Fast heartbeat. Trouble speaking when he... when *one* is nearby."
  colton shock: It just says "crush." It's a *medical textbook* and it says "crush."
- Poetry | Dangerous. Unlicensed.
  $ love += 7; yearn += 1
  colton soft: "Shall I compare thee to a summer's day..."
  ~colton love: I'd compare thee to a bagel. A good one. An everything bagel. Oh no, I'm *better* than Shakespeare.
- The Arabic dictionary | Eleven words for love, minimum.
  $ love += 6; honest += 1
  colton think: This one's the first stage, when you're just sort of leaning toward somebody. This one's the one where you can't sleep.
  colton shock: This one is where you *wander around*. I'm wandering around *right now*.
> He pulls the book off the shelf. On the other side of the gap, looking right at him, is a pair of gray-blue eyes.
@fx hearts
@cast colton:shock colin:smile
colin happy: Oh, hey! I'm hiding from about nine thousand people.
~colton panic: The books *delivered* him.
colin think: Nice shirt. You look like you own a vineyard.
~colton love: I'm going to buy a vineyard.
> Colin slides down to the floor with his back against the shelf. He pats the spot next to him.
colin tired: Can I tell you something weird? Everybody wants to talk to me today, and nobody's asked me a question.
? colton: He's leaning on the shelf. The shelf is touching your shoulder. You're practically holding hands, by furniture.
- Ask him a real question | "How are you, actually?"
  $ love += 8; honest += 1; bond += 2; f.lib = 'ask'
  colton soft: So how are you? Like, actually?
  colin shock: Oh. I'm... kind of scared? And really hungry. And I miss when it was just the three of us being bad at ASL.
  colin soft: Thanks, man. You're the only one who asked.
  ~colton love: I would like to ask him a question every day. Forever. Legally, if possible.
- Say nothing. Just sit there | The strong, silent type. Also, your voice is broken.
  $ love += 8; yearn += 1; bond += 1; f.lib = 'sit'
  > They sit there for twenty minutes. Colin falls asleep. On Colton's shoulder.
  > Colton doesn't move for two hours. He misses dinner. He misses a class. He loses all feeling in his arm and gains all the other kinds.
  ~colton love: This arm is *his* now.
- Ask how he gets his hair to do that | Purely technical.
  $ love += 7; denial += 1; bond += 1; f.lib = 'hair'
  colin laugh: My hair? I just sort of wake up and it's angry.
  colin: You can touch it if you want. It's weirdly soft.
  > He touches it for one second. He feels all of recorded history move through his hand.
  ~colton dead: Yep. That's hair. I've felt hair now. I'm *fine*.
> When Colin gets up, he leaves his gray hoodie on the floor.
? colton: The hoodie is just sitting there. It's still warm.
- Run after him and give it back | Be a gentleman.
  $ love += 5; honest += 1; bond += 1; f.hoodie = 'back'
  colton smile: Hey! You forgot this!
  colin smile: Oh, keep it. It's cold, and you came in here in a *vineyard shirt*.
  > So he has it either way. The universe is not even pretending to be neutral.
- Keep it "for safekeeping" | It could get lost.
  $ love += 6; yearn += 1; f.hoodie = 'keep'
  colton neutral: I'll hold on to it. For security. Lost and found is a *lawless* place.
  > He sleeps in it.
- Smell it, once, for science | No one is watching. Everyone is watching.
  $ love += 7; denial += 1; f.hoodie = 'smell'
  > It smells like bagels and laundry and a little bit like winning.
  "A Librarian": Sir.
  colton panic: I'm a *researcher*.
@wear colton hoodie2
@cast colton:love
~colton soft: It's fine. It's a hoodie. Guys wear hoodies. This is a guy, in a hoodie, crying in the Arabic section.

== tue_alyssa
@bg river
@place The Boathouse, 5 p.m.
@music fancy
@cast alyssa:neutral crew:happy
@if f.crewin === 'row'
  crew love: You did the *sign*. I told the boat. The boat cried.
@elif f.crewin === 'boss'
  crew sparkle: I told the guys you want to yell at us. We're *so* excited.
@else
  > Alyssa is wearing Colin's jacket. It comes down to her knees. It has half a granola bar and a USB stick in the pocket.
  crew think: Whose jacket is that?
  alyssa neutral: Nobody's. A friend's. *Focus on your boat.*
crew happy: I'm Thatcher Rowe. I wake up at 4:45.
alyssa think: Why?
crew: I don't know.
> They put Alyssa in the front of the boat and strap a microphone to her head. Eight enormous men look at her like baby birds.
crew worried: You just have to motivate us.
? alyssa: How do you motivate eight men in a boat?
- Pure fear | "ROW LIKE I'M LEAVING YOU."
  $ f.cox = 'fear'
  @fx shake
  alyssa angry: ROW LIKE I'M LEAVING YOU ON *READ!*
  > The boat leaves the water for a moment. Coaches will study the tape for decades.
  crew cry: I've never felt so *seen* and so *threatened*.
- Compliments | They've never had one.
  $ f.cox = 'nice'
  alyssa sparkle: Seat three, your posture is *gorgeous!* Seat six, you seem like a good brother!
  > All eight rowers begin to cry. The boat speeds up. It turns out it runs on tears.
- Gossip | Read them your group chat.
  $ f.cox = 'gossip'
  alyssa smirk: So he says "I'm not ready for a relationship," and THEN, get this... STROKE... he soft-launches a girl named *Bree!*
  crew shock: NO. *HARDER, BOYS! SHE HAS TO FINISH THE STORY!*
  > They set a course record. They still ask about Bree.
> Afterward, on the dock, Crew Guy hands her a towel and a hard-boiled egg.
crew blush: You were amazing. You have really good swing.
alyssa: What does that mean?
crew: It's the nicest thing I know how to say.
crew love: Do you want to go out sometime? I'm free from 6:15 to 6:40. Then it's bed.
? alyssa: Six feet, five inches. One facial expression. What's the verdict?
- "Twenty-five minutes is my favorite length of date." | Follow through with it.
  $ roster.crew = 'start'
  alyssa happy: In and out. Efficient. You're on the team.
  crew sparkle: I love *teams!*
- "I'll put you on the bench." | He is used to sitting.
  $ roster.crew = 'bench'
  crew happy: I'm *so* good at sitting. It's basically the whole sport.
- "It's not you, it's 4:45 a.m." | A clean cut.
  $ roster.crew = 'cut'
  crew sad: That's what my last girlfriend said. And my doctor.
  alyssa soft: Keep the egg.
@roster
@bg river
@music romance
@cast alyssa:tired
> The boathouse shuttle stopped running an hour ago. It is very dark, and she is holding a towel.
@phone Colin
  colin: hey did you eat
  colin: also are you stuck at the river
  alyssa: how did you know that
  colin: you're wearing my jacket. the usb stick has a tracker on it bc i lose everything
  colin: that sounded creepy. i'm not tracking YOU. i'm tracking homework
  colin: anyway i'm outside
> He is outside. In the SUV with no tracks. He's sitting in the back seat with a paper bag, looking extremely uncomfortable about having a driver.
@cast alyssa:shock colin:smile
colin soft: I got dumplings. You said "dumplings" in your sleep during the vocab video.
~alyssa shock: He remembers what I say when I'm *asleep*?
? alyssa: He came to get you. With dumplings.
- Get in and tell him everything | Including Bree.
  $ spark += 2; f.ride = 1
  > She tells him about the boat, and the crying, and the egg. He laughs so hard that he has to put his dumpling down.
  ~alyssa blush: The crew guy laughed too. But he laughed four seconds late. Every time.
- "I had it under control." | You did not.
  $ spark += 1
  colin happy: I know. I just figured you'd want to have it under control *and* have dumplings.
  ~alyssa think: That's... annoyingly the perfect thing to say.
- Fall asleep on the ride home | It was a long boat.
  $ spark += 2; f.ride = 1
  > She wakes up outside her door. He told the driver to go around the block until she was done.
  > The meter says they went around the block *thirty-one times*.
~alyssa neutral: Still not on the roster. I'm just saying. If there *were* an opening.

== tue_colin
@bg cafe
@place The Café, 4 p.m.
@music fancy
@cast vivienne:neutral colin:worried
> Vivienne Vault is wearing sunglasses. It is overcast. They are indoors.
@if f.vc === 'mia'
  vivienne worried: Before we begin. The woman on the phone. Is she... coming?
  colin smile: No, she has office hours.
  vivienne: *Good.*
@elif f.vc === 'play'
  vivienne smirk: You put me on hold to play with a *ball*. No one has ever put me on hold. I'm in love with your company.
@else
  vivienne smirk: You called me back exactly when you said you would. It was unsettling. I've never seen it before.
vivienne: I would like to give you twelve million dollars. What does {APP()} do?
@if app === 'coffee'
  colin think: It brings one woman coffee.
  vivienne love: *One user.* No growth. No plan. It's the purest thing I've ever seen.
@elif app === 'hands'
  colin think: It's a dating app where nobody can text "wyd."
  vivienne love: You have cured an entire *generation*.
@else
  colin concerned: It's my face. Being disappointed.
  > Vivienne lowers her sunglasses. She looks at the face. Her lip trembles.
  vivienne worried: I'm going to call my *sister*.
$ money += 12000000
@fx money
> She slides a check across the table. It is long enough that it has to be folded.
@cast vivienne:neutral colin:shock fan2:smirk
> Someone clears their throat. She has a clipboard.
fan2 neutral: Hi. Colinettes Local 203. We've unionized.
colin shock: You've *what?*
fan2 smirk: There are twelve thousand of us now. We have demands. One: dental. Two: a group photo. Three: you have to text back.
? colin: Twelve thousand girls. One pen.
- Sign everything | Labor rights are human rights.
  $ girls += 11400; heart += 1; money -= 800000; f.union = 'yes'
  colin happy: Dental for everybody!
  fan2 shock: You didn't even *negotiate*. We had a whole puppet show prepared.
  > The Colinettes become the first fan club in America with a pension.
- Offer them equity | They're basically the company already.
  $ girls += 19000; money += 3000000; f.union = 'equity'
  colin smirk: Forget dental. You each own a piece of me.
  fan2 love: A *legal* piece?
  colin worried: A *financial* piece. Please write down "financial."
- Reply to all twelve thousand texts, personally | "haha" x 12,000
  $ girls += 30000; chaos += 1; f.union = 'text'
  > It takes six hours. His thumbs will never be the same. He means every single "haha."
  > Forty-one of them get engaged to him by accident.
vivienne smirk: Magnificent. By tomorrow you'll be giving a keynote. I've already rented the smoke.
@chaos
@bg quad.night
@place Cross Campus, late
@music night
@cast colin:tired
> It is past midnight. Colin is walking home alone, except for the forty girls walking behind him, who believe they are being subtle.
colin think: Twelve million dollars. I should feel different.
> He buys a grilled cheese from the cart. It tastes exactly like it did when he had forty-three dollars.
> He's about to text somebody about it. He has {n(girls)} girls in his phone.
@if spark >= 3
  > He texts Alyssa a photo of the sandwich. She replies in four seconds: "put it in your sweater like last time."
@elif bond >= 3
  > He texts Colton a photo of the sandwich. Colton replies with nine thumbs up. It helps.
@else
  > He doesn't text anyone. He gives the last bite to a pigeon. The pigeon follows him home. It has *also* joined the union.
`);
