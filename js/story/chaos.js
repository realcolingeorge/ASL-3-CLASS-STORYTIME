/* Colin's random events. Any scene called chaos_something is added to the wheel automatically.
   f.cline = what Colin reports in class the next day. f.cmia = Mia's answer. */
STORY(`
== chaos_horse
@bg quad.dusk
@music chaos
@cast colin:shock horse:neutral
> There's a horse. It's wearing a medal. There's a note.
"The Note": Dear Colin. I am investing. I do not believe in banks. This is Series A.
colin worried: Is "Series A" the type of investment, or is it the *name of the horse?*
> The horse nods.
? colin: You own a horse now.
- Ride it everywhere | You've never ridden a horse. The horse can tell.
  $ girls += 4000; chaos += 1; f.horse = 1; f.cline = 'I was paid in horse. I rode him here. He is in the hallway.'; f.cmia = 'He is doing better than some of you. He came prepared.'
  @fx horse
  > Colin rides backwards for the first mile. Nine girls see it and assume it was on purpose. A trend is born.
- Ask Colton to watch him | He seems good with animals.
  $ bond += 2; love += 5; chaos += 1; f.horse = 1; f.cline = 'I was paid in horse. Colton is horse-sitting.'; f.cmia = 'That explains the carrots. And the singing.'
  @cast colton:love horse:love
  > Colton says yes before Colin finishes the sentence. He now co-parents a horse with Colin.
  ~colton love: We have a *son*.
- Take the horse public | List him on the stock exchange.
  $ money += 5000000; chaos += 1; f.horse = 1; f.cline = 'I was paid in horse, and the horse went public.'; f.cmia = 'I bought four shares. I regret nothing.'
  > HORSE opens at $12 and closes at $900. The horse rings the bell. With his *face*.

== chaos_lookalike
@bg quad.day
@music chaos
@cast colin:shock fan3:happy
fan3 happy: Attention everyone! The Colin Lookalike Contest is about to begin!
> There are four hundred people on the lawn in green sweaters. All of them look concerned.
? colin: Nobody's noticed that you're the real one.
- Enter the contest | It's free money.
  $ chaos += 1; money += 500; f.cline = 'I entered a contest to look like me, and I got third.'; f.cmia = 'Who won?'; girls += 3000
  > He gets third place. The judges say his "concern felt a little forced." The winner's a girl named Denise.
  colin concerned: ...That's fair. Denise is *really* good.
- Judge it | Somebody has to be fair.
  $ girls += 6000; heart += 1; f.cline = 'I judged four hundred versions of myself, and I told all of them they were enough.'; f.cmia = 'Did that help you, too?'
  colin soft: Honestly? You all look tired. Go to bed. You're *doing great*.
  > Four hundred Colins burst into tears. It's recorded by satellites.
- Swap places with Denise for the afternoon | She has the face for it.
  $ chaos += 2; money += 2000000; f.cline = 'A girl named Denise was me for four hours. She closed two deals.'; f.cmia = 'Is this Denise? Am I talking to Denise right now?'
  > Denise raises two million dollars, breaks up with a duchess, and returns the sweater *folded*.

== chaos_king
@bg quad.dusk
@music fancy
@cast colin:worried
> A man in a sash comes running across the lawn. He's holding a very small crown and a very large fruit basket.
"Man in Sash": Your Majesty! There was a typo on the ballot! You've been elected King of Little Bupkis!
colin shock: Where's Little Bupkis?
"Man in Sash": It's an island. It's eleven people and a goat. The goat came in second.
? colin: You're a king. You have eleven subjects. What's your first decree?
- Make ASL the official language | Mia's going to lose it.
  $ heart += 1; focus += 6; chaos += 1; f.cline = 'I am king of an island now, and I made ASL the official language.'; f.cmia = 'I have to sit down. I have never loved a monarchy before.'
  > All eleven people learn it in a day. So does the goat. The goat only knows [[NO]].
- Step down, and give the crown to the goat | It's what the people wanted.
  $ chaos += 1; girls += 2500; f.cline = 'I was a king for nine minutes, and then I gave it to a goat.'; f.cmia = 'A peaceful transfer of power. I am moved.'
  > The goat lowers taxes. The goat *has* no taxes. Historians call it a golden age.
- Knight everybody you know | With a pool noodle.
  $ bond += 1; spark += 1; chaos += 1; love += 5; f.cline = 'I am a king. Alyssa is a duchess, and Colton is a knight.'; f.cmia = 'And what am I? ...The Archduchess of Espresso. I accept.'
  @cast colin:happy colton:love
  colin happy: I dub thee *Sir Colton*.
  ~colton love: I knelt. He touched my shoulder with a noodle. I'm his *knight*.

== chaos_coin
@bg dorm
@music tense
@cast colin:shock
@news Mystery coin "$COLIN" up 90,000 percent. Its creator is unknown. Its logo is his forehead.
colin panic: I didn't make a coin! Who made a *coin?!*
> There's a small cough. It's the pigeon from the grilled cheese cart. It's standing on a laptop.
? colin: You could stop this. Or not.
- Tell everyone it's worthless | Honesty in crypto. Unheard of.
  $ heart += 1; money += 8000000; f.cline = 'Somebody made a coin of me. I told everyone that it was worthless, and it doubled.'; f.cmia = 'I had eleven dollars in that. I am a homeowner now.'
  colin concerned: Please do not buy this. It's *nothing*. It's a picture of my *head*.
  > It doubles. "He's so *humble*," writes the market.
- Hire the pigeon | Clearly he's got something.
  $ chaos += 2; money += 14000000; f.cline = 'A pigeon made a coin of me, so now he is my CFO.'; f.cmia = 'Is he here? ...Is he on my *desk?*'
  > The pigeon takes a corner office. He's ruthless. He's never been wrong. He *hates* bread.
- Put it all into fries | Diversify.
  $ money += 3000000; chaos += 1; spark += 1; f.cline = 'I sold a coin of my own head, and bought the fry cart.'; f.cmia = 'So the fries are... yours? All of the fries?'
  > Colin now owns the good fry cart. He tells them to always save the *not burnt* ones. He doesn't say who for.

== chaos_band
@bg party
@music fancy
@cast colin:shock
"Manager": There you are! You're on in five! The other four are already warmed up!
colin shock: The other four *what?*
> He's in a boy band. It's called SIGN HERE. There's a poster. He's on the poster. He's *never seen this poster*.
? colin: Every boy band has types. Which one are you?
- The sensitive one | You're already making the face.
  $ girls += 50000; f.cline = 'I am in a boy band now. I am the sensitive one.'; f.cmia = 'Yes. I would have guessed that one.'
  colin concerned (mic): *Girl... did you back up your files...*
  > Nine people faint. One of them's the *drummer*.
- The bad boy | You jaywalked once.
  $ girls += 70000; chaos += 1; f.cline = 'I am in a boy band now. I am the bad boy.'; f.cmia = 'You asked me for permission to use the *stapler*.'
  colin smirk (mic): I don't always use my *turn signal*.
  > The scream can be heard in *Rhode Island*.
- The one who doesn't know the dance | It's called "being honest."
  $ girls += 90000; chaos += 1; f.cline = 'I am in a boy band now. I do not know the dance. Nobody has noticed.'; f.cmia = 'I saw the video. That was not a dance? I *learned* that.'
  > He signs [[DANCE]] over and over because it's the only move he knows. By midnight it's the biggest dance in the world.

== chaos_museum
@bg stage
@music fancy
@cast colin:concerned
> The university art gallery has a new exhibit. There's one piece in it. It's his bathroom mirror selfie, nine feet tall.
"Curator": We call it *Boy, Concerned.* Look at the soap dispenser. It represents *God*.
colin worried: It represents soap.
"Curator": *(writing this down, crying)*
? colin: They want you to say a few words to the art world.
- "I was just checking my hair." | The truth.
  $ clout += 5e5; girls += 8000; f.cline = 'My selfie is in a museum. The soap is God.'; f.cmia = 'I went. I stood in front of it for an hour. I called my dad.'
  > The critics call it "the bravest sentence of the century."
- Take another one, right there | A selfie of the selfie.
  $ money += 6000000; chaos += 1; f.cline = 'I took a selfie with my selfie, and it sold for six million dollars.'; f.cmia = 'I have a picture of you asleep in October. How much is *that* worth?'
  > It sells before he puts the phone down. It's called *Boy, Concerned About Boy, Concerned.*
- Ask who the guy at the front is | He's been there since noon.
  $ bond += 1; love += 8; f.cline = 'My selfie is in a museum. Colton has a season pass.'; f.cmia = 'We carpool.'
  @cast colton:flustered colin:smile
  colton flustered: Oh! Hey! I didn't... I love *art*. I'm always in here. Loving the... *art*.
  "Curator": Sir, you've been licking the *gift shop postcard*.
  colton panic: It was a *STAMP!*

== chaos_collin
@bg quad.day
@music chaos
@cast colin:shock collin:smile
collin smile: Hi! Collin. Two Ls.
> He's got the same face. Same hair. The sweater's orange. He has a mustache, and a much better attitude.
colin shock: Are you... me?
collin happy: No, I'm in the *forestry school*. Everybody's been handing me money all day.
? colin: There is another one.
- Hire him as your body double | He can go to the meetings.
  $ money += 7000000; chaos += 1; f.cline = 'There is another me. Two Ls. He goes to my meetings.'; f.cmia = 'I like him. He *practices*.'
  > He's better at it. Two Ls closes every deal by asking people about their *trees*.
- Introduce him to Colton | They'd get along. You don't know why.
  $ bond += 1; love += 6; f.cline = 'I met a guy who looks exactly like me, and introduced him to Colton.'; f.cmia = 'And how did *that* go? Colton? ...Colton, blink.'
  @cast colton:shock collin:smile
  colton shock: There's... *two*...
  collin smile: I also like bagels!
  colton blush: He's great. He's really great.
  ~colton soft: He's no *Colin*, though.
- Sign [[WRONG]] and back away slowly | This is how horror movies start.
  $ chaos += 1; girls += 5000; f.cline = 'There is another me. I backed away slowly.'; f.cmia = 'He is in my ten a.m. section. He is *delightful*.'
  collin soft: [[WRONG]]! Ha! I know that one! I take ASL on *Wednesdays!*
  > It gets worse. He's *nice*.

== chaos_cologne
@bg studio
@music fancy
@cast colin:concerned vivienne:smirk
vivienne smirk: The fragrance is ready.
colin worried: What fragrance?
vivienne: *Eau de Colin.* It has notes of cable knit, dining hall, and unsaved work.
? colin: She sprays it. It smells exactly like you.
- Fix the recipe | It needs more bagel.
  $ money += 9000000; f.cline = 'I have a cologne now. It has bagel in it.'; f.cmia = 'So *that* is what the hallway smells like. I thought I was having a stroke of *joy*.'
  > It sells out in nine minutes. Dogs begin to follow entire *neighborhoods*.
- Cancel it. This is too far | You have limits. Good to know.
  $ heart += 1; girls += 9000; f.cline = 'They made a cologne of me, and I canceled it.'; f.cmia = 'Colton is crying. Why is Colton *crying?*'
  > That makes it rare. Bottles are now worth more than *cars*. Somebody named C. has fourteen of them.
- Check who bought the first case | Fourteen bottles. One address.
  $ bond += 1; love += 8; chaos += 1; f.cline = 'I have a cologne now, and Colton bought fourteen bottles.'; f.cmia = 'For *what?* ...No. Do not tell me. Let me have this.'
  @cast colton:panic colin:smile
  colton panic: They're *gifts!* For my... fourteen... *grandmothers!*
  colin happy: That's so thoughtful! They're going to smell like *me!*
  ~colton dead: ...Yeah.
`);
