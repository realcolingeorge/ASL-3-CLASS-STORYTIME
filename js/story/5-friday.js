STORY(`
== fri
@day 5 FRIDAY
@pov class
@place The Last ASL Class
$ coffee -= 1
@if coffee <= 0
  @scene fri_nocoffee
@scene fri_class
@scene fri_show
@scene fri_colton
@scene fri_alyssa
@scene fri_colin

== fri_nocoffee
@bg classroom.party
@music tense
@wear mia base
@wear colton base
@wear colin base
@cast mia:dead
> Something's wrong. The room is decorated. There are snacks. But Mia is standing perfectly still.
mia dead: Good... what's the word. Mor. Ning.
@cast mia:dead colton:shock alyssa:panic colin:panic
alyssa panic: Her cup's empty. Nobody brought her a coffee. *Nobody brought her a COFFEE?!*
colton panic: Class starts in four minutes!
? all: Four minutes. One teacher. Zero coffee.
- RUN | All three of you. Now.
  $ coffee += 2; focus += 5
  @fx shake
  > They run. Colton clears the snowbanks. Alyssa clears the line. Colin buys the cup, the lid, and the sleeve, separately, in a panic.
  @cast mia:dead colton:tired alyssa:tired colin:tired
  > They put it in her hand. Nothing happens. Then, slowly, one eyebrow goes up.
  mia happy: [[COFFEE]]. Oh, there's *color* in the world. Good morning, everyone.
- "She'll be fine. She's awesome." | Is she, though? Without it?
  @scene end_decaf
  @ending decaf

== fri_class
@bg classroom.party
@music class
@wear mia base
@wear colton base
@wear colin base
@wear alyssa base
@cast mia:happy colton:soft colin:smile alyssa:smile
mia happy: Last day! There are snacks, there's a tree, and nobody's allowed to be sad until 11:15.
mia soft: One last time. [[YESTERDAY]]. What did you do?
@if f.strike === 'jump'
  colin cringe: Yesterday I jumped out of a plane and landed on the library.
  mia deadpan: That was *you?* I was *in* there.
@elif f.strike === 'ski'
  colin cringe: Yesterday I bought two million jet skis.
  mia dead: Why?
  colin worried: Because someone asked me how I was feeling.
@else
  colin soft: Yesterday I was supposed to be in Switzerland. I came back.
  mia soft: What was in Switzerland?
  colin smile: Not you guys.
@scene recap_chaos
@if f.crisis === 'tryout'
  alyssa smug: Yesterday I made five men run sprints in a café. They all want to do it again.
@elif f.crisis === 'intro'
  alyssa smile: Yesterday everybody met everybody. They cried for an hour. They go bowling now.
@else
  alyssa cringe: Yesterday I climbed out of a window, and then climbed back in, because I got jealous of how much fun they were having.
mia think: And after that?
alyssa blush: And after that I had fries.
colin blush: Same.
mia love: *Same.* Interesting. Very interesting. I'm writing that down with my eyes.
@if told === 'mia'
  mia soft: Colton? You don't have to share.
  colton smile: It's okay. Yesterday I told somebody a [[SECRET]], and nothing bad happened.
  mia cry: I have something in *both* eyes.
@elif told === 'alyssa'
  colton smile: Yesterday I told a friend something big, and she made me a scouting report.
  alyssa cry: First round. *Anywhere.*
@else
  colton smile: Yesterday I told a dog something big. I might tell some people next.
  mia soft: Whenever you're ready. We're not going anywhere until 11:15.
colin smile: Hey, you got your hat back. I left it on your doorknob.
colton love: I know. It smells like *fries*.
$ love += 5
@quiz PROUD | Proud | Heartburn | An elevator, but in your sweater
  @right
    mia cry: [[PROUD]]. That's the last one I had to teach you. I'm fine. I'm *fine.*
  @wrong
    mia laugh: [[PROUD]]! It's [[PROUD]]! I'm trying to have a *moment!*
mia sparkle: Alright. Group one. A Day in Our Life. The floor's yours.

== fri_show
@bg classroom.party
@music romance
@cast alyssa:neutral colin:worried colton:worried
> The lights go down. Three people stand in the tape court, in squares one, two and three. Square four is empty.
> They haven't really rehearsed. It turns out they've been rehearsing all week.
alyssa smile: Every day, we wake up. [[TIRED]].
colin smile: Every day, somebody needs [[COFFEE]].
> In the front row, Mia lifts her cup.
colton smile: Every day, we sit in the same three chairs. [[FRIEND]].
alyssa smirk: We [[GOSSIP]].
colin cringe: We get a little too [[FAMOUS]].
alyssa soft: We mess up. [[SORRY]]. [[AGAIN]].
colin soft: And then somebody asks how you are. And you [[HAPPY]].
> It's working. All the hands are going the right way. Mia isn't breathing.
> That leaves one line. The last one. It's Colton's.

== fri_colton
@pov colton
@bg classroom.party
@music romance
@cast colton:worried colin:soft
> One true sign, from the heart. Everyone's watching his hands. He's watching Colin.
~colton soft: On Monday I couldn't look at him for two minutes. Now I kind of can't look anywhere else.
? colton: What's the last line?
- [need honest >= 4] [fate honest >= 4 ? 3 : 0] Tell him the truth | In front of everybody. For real. (Needs a week of being honest.)
  $ f.confess = 1; love += 20; honest += 2
  > He points to himself. His hand's shaking a little. Then he crosses both fists over his heart.
  colton soft: Me. [[LOVE]].
  > And he points at Colin.
  @fx hearts
  colton worried: [[TRUE]].
  @cast colton:worried colin:shock
  > The radiator clicks. Somebody drops a cookie.
  colin shock: ...Oh.
- Sign FRIEND, and mean something bigger | He'll know. Or he won't. That's okay too.
  $ love += 16; yearn += 2; f.last = 'friend'
  colton soft: [[FRIEND]].
  > He hooks his fingers together and holds them there. A little too long. Exactly long enough.
  colin soft: [[FRIEND]].
  ~colton love: It's a real word. It holds a lot. It can hold this, too.
- Sign THANK YOU, to all of them | Even the ceiling.
  $ love += 16; honest += 1; f.last = 'thanks'
  colton cry: [[THANK-YOU]].
  > To Mia. To Alyssa. To Colin. And, very quickly, to the light fixture.
  colin cry: Dude. I'm *crying*. You're making me *cry*, dude.
  ~colton love: He's a pretty crier. *Of course* he is.
- [if f.lights === 'bagel'] Panic and sign BAGEL | It isn't a real sign. You made it up last night.
  $ love += 16; denial += 2; f.last = 'bagel'
  colton panic: [[SWEETHEART]]! ...Which means *bagel!* As we all *know!*
  mia think: That's not what that...
  mia soft: You know what? Yes. Bagel. Beautiful.
  colin happy: [[SWEETHEART]]! Best bagel!
- [if f.lights !== 'bagel'] Sign SWEETHEART, very fast, and hope nobody saw | Forty people saw.
  $ love += 16; denial += 2; f.last = 'fast'
  colton panic: [[SWEETHEART]].
  mia soft: Colton, sweetheart, what was that? It was very quick.
  colton flustered: Nothing! It's a *stretch!* For my *thumbs!*
  colin happy: [[SWEETHEART]]! Great stretch!
  ~colton love: He did it back. He thinks it's a stretch, and he did it *back*.
> The room explodes into [[APPLAUSE]]. Forty hands in the air, all twisting at once. It's the loudest quiet thing in the world.
@pov class

== fri_alyssa
@bg classroom.party
@music chaos
@cast mia:shock alyssa:shock
@fx shake
> And then the door flies open.
@cast squash:sparkle crew:happy alyssa:shock mit:smile barry:sparkle
"All of them": *ALYSSA!*
mia angry: This is a FINAL EXAM!
> It's the entire roster, past and present. They're wearing matching jackets. The jackets say THE BENCH. Matcha Guy is holding the door open, for *equality*.
squash worried: We talked about it. As a team. We love being a team.
mit smile: But the season ends today, and we'd like to know the final standings.
crew worried: PLEASE. MY BEDTIME IS IN NINE HOURS.
@pov alyssa
@cast alyssa:think colin:soft
> She looks at the men. She looks at the clipboard. She looks, for some reason, to her left, at the seat that's been saved for her all semester.
@if spark >= 5
  > Colin has gone completely pink. He's holding a napkin with one fry in it. He saved her the good one.
@else
  > Colin gives her a small, supportive thumbs up. He'd be happy for her either way. That's sort of the problem.
? alyssa: FINAL ROSTER DECISION. The whole season comes down to this.
- [best] [fate mode === 'colton' ? (f.confess ? 0 : 2) : (spark >= 4 ? 3 : 1)] Sign Colin | Funny. Kind. Saves you a seat. Brought fries. HELLO?
  $ f.final = 'colin'; spark += 5
  @fx hearts
  alyssa smile: Gentlemen, it's been a great season. But I'm signing a free agent.
  > She turns around, right there in the tape court.
  alyssa blush: Colin. [[WANT]]. You. On my team.
  colin shock: Me? I didn't even try out.
  alyssa love: You've been trying out since *September*, you absolute *bagel*.
  @cast alyssa:love squash:cry crew:cry mit:smile barry:cry
  > The Bench weeps. They're so happy. It turns out they'd all been rooting for this. Kelvin has a *chart*.
- [if roster.squash !== 'cut'] Squash Guy | He'll bring the wall to Thanksgiving. (There is a better option.)
  $ f.final = 'squash'
  alyssa smile: Harrison. You explained squash to me for forty minutes, and I'd let you do it again.
  @cast alyssa:smile squash:cry
  squash cry: I'm going to tell the wall. The wall is going to *freak*.
- [if roster.crew !== 'cut'] Crew Guy | You will never sleep past 4:45 again. (There is a better option.)
  $ f.final = 'crew'
  alyssa smile: Thatcher. You've got really good swing.
  @cast alyssa:smile crew:cry
  crew cry: YOU SAID THE NICE THING. YOU SAID MY NICE THING BACK TO ME.
- [if roster.mit !== 'cut'] MIT Man | 88 miles. 47 slides. One robot. (There is a better option.)
  $ f.final = 'mit'
  alyssa smile: Kelvin. I read slide forty-seven. It just said "please." Okay.
  @cast alyssa:smile mit:cry
  "Small Robot": WE. ARE. GETTING. MARRIED.
- [if roster.matcha !== 'cut'] Matcha Guy | He's on page nine now. (There is a better option.)
  $ f.final = 'matcha'
  alyssa smile: Jasper. You finished the chapter.
  @cast alyssa:smile matcha:cry
  matcha cry: She was right about *everything*, Alyssa. The *whole book*.
- [if roster.barry !== 'cut'] A Cappella Guy | He'll announce it. In twelve parts. (There is a better option.)
  $ f.final = 'barry'
  alyssa smile: Barry. Whisper something.
  @cast alyssa:smile barry:cry
  barry cry: *(very, very quietly)* doo wop.
- [if active().length >= 2] All of them. Run it back | {active().length} men. One dynasty.
  $ f.final = 'all'
  alyssa smug: Nobody breaks up a championship team. *Run it back.*
  @cast squash:sparkle crew:sparkle alyssa:smug mit:sparkle barry:sparkle
  "The Bench": *RUN IT BACK! RUN IT BACK! RUN IT BACK!*
- None of them | You love you. Honestly? Great pick.
  $ f.final = 'none'
  alyssa soft: You're all lovely. And you're all cut. I'm signing myself.
  @cast squash:shock crew:shock alyssa:smug mit:love barry:shock
  mit love: Slide one of the backup deck was "She Might Pick Herself." I'm so *proud*.
- [fate mode === 'colton' && f.confess ? 8 : 1] "Ask me after the final." | You're in the middle of something.
  $ f.final = 'later'
  alyssa smile: Guys. I love the jackets. But I'm in the middle of a final with my two best friends. Sit down and *watch*.
  > They sit down. In size order. They're so good at sitting.
@pov class

== fri_colin
@bg classroom.party
@music tense
@cast colin:shock mia:shock
> Then the windows start to rattle.
@fx shake
$ money += 1400000000000
@news Colin becomes the world's first trillionaire. He is currently in ASL class.
> There's a helicopter outside. Vivienne Vault is hanging out of the side of it, still wearing sunglasses.
"Vivienne Vault": COLIN! Four trillion dollars! For all of it! But you have to get in *RIGHT NOW!*
> Under the other window, two million Colinettes start to sing. In harmony. Barry is visibly shaken.
@if chaos >= 4
  > And coming up the stairs, in a very neat line, are eleven people from the United States Senate.
  "A Senator": Son, we have some questions about the *horse*. And the *lakes*. And the *everything*.
@pov colin
@cast colin:worried
> Everyone's looking at him. He's still standing in his square. There's tape under his shoes.
@if f.final === 'colin'
  > To his left is Alyssa. She isn't saying anything. She's got one eyebrow up. She already knows the punchline.
@if f.confess
  > To his right is Colton, who just told the truth in front of forty people, and is still standing there. He isn't asking for anything.
~colin soft: On Monday, I had forty-three dollars and an idea.
? colin: So. What do you actually want?
- [if f.final === 'colin'] [best] [fate mode === 'colton' && f.confess && bond >= 4 ? 0 : 5] Alyssa | Obviously. Obviously. Since the cookie. Since before the cookie.
  $ f.end = 'power'
  @scene end_power
  @ending power
- [if f.confess] [need bond >= 4] [best f.final !== 'colin'] [fate bond < 4 ? 0 : mode === 'alyssa' ? (f.final === 'later' ? 4 : 0) : 8] Colton | He asked how you were. (Needs a real friendship.)
  $ f.end = 'same'
  @scene end_same
  @ending same
- [fate f.final === 'colin' ? 0 : 1] Stay. Finish the final | You're in square two. You have friends in one and three.
  colin smile: [[NO]].
  "Vivienne Vault": *WHAT DOES THAT MEAN?!*
  mia sparkle: IT MEANS HE'S IN *CLASS!*
  @if f.confess && f.final !== 'later' && f.final !== 'colin'
    @cast colin:soft colton:worried
    colin soft: Hey. What you signed. Nobody's ever said anything that brave to me. Can we get a bagel, and you tell me all of it?
    colton love: *All* of it? That's going to be a lot of bagels.
    colin smile: I've got time. I just turned down a helicopter.
    $ love += 10
  @if f.final === 'all'
    @scene end_dynasty
    @ending dynasty
  @elif f.final === 'none'
    @scene end_freeagent
    @ending freeagent
  @elif f.final !== 'later' && f.final !== 'colin'
    @scene end_franchise
    @ending franchise
  @else
    @scene end_foursquare
    @ending foursquare
- [fate 0] Four. Trillion. Dollars | Get in the helicopter.
  @scene end_moon
  @ending moon
- [fate 0] The Colinettes | Out the window. Into the crowd. Into the arms of labor.
  @scene end_union
  @ending union
- [need chaos >= 4] [fate 0] RUN | (Needs a truly chaotic week.)
  @scene end_senate
  @ending senate

== end_decaf
@bg classroom.party
@music tense
@cast mia:dead
mia dead: Today we will learn the sign for... for...
> She looks at her own hands as if they were left there by somebody else.
@fx shake
> At 10:06, Mia puts her head down on the desk. At 10:07, the projector turns itself off out of respect.
@bg black
@cast
> Without her, everything goes. Colin's app crashes, and then so does the economy. The horse gets loose. Barry starts to sing, and there's no one left who's strong enough to stop him.
@bg classroom
@cast colton:sad colin:sad alyssa:sad
alyssa cry: She only ever asked us for *one thing*.
colin cry: I had three hundred billion dollars. A coffee's *four*.
colton cry: Colin's crying. He looks so beautiful, and I can't even *enjoy* it.
$ love += 8
@cast mia:tired
> Three weeks later, somebody holds an espresso under her nose.
mia tired: ...What year is it?
mia deadpan: Did you practice?

== end_power
@bg classroom.party
@music ending
@wear colin base
@cast colin:soft alyssa:blush
> He looks at the helicopter. He looks at four trillion dollars. Then he looks to his left.
colin smile: Sorry! I've got plans!
"Vivienne Vault": WITH *WHO?!*
colin soft: Alyssa. I had this whole speech. Actually, I've had it since the cookie. But I think I can just say it in ASL.
colin love: Me. You. [[SWEETHEART]].
alyssa love: You practiced that.
@if f.lights === 'bagel'
  colin blush: Yeah. Although until about four minutes ago, I thought it meant *bagel*.
@elif f.lights === 'again'
  colin blush: I had a really good teacher. He kept making me do it slower.
@else
  colin blush: I had a really good teacher. He told me it looked good on people.
> Somewhere to the right, Colton makes a small sound.
@fx hearts
alyssa smug: Fine. One year, fully guaranteed, with a team option.
colin smile: What's the team option?
alyssa love: Forever.
> They kiss. Mia throws an entire bowl of popcorn into the air. The Bench does the wave.
@later SIX YEARS LATER
@bg chapel
@wear colin tux
@wear alyssa gown
@wear colton tux
@cast colin:cry mia:happy alyssa:love
mia happy: Voices off, everybody. We're doing this one in ASL.
alyssa love: [[LOVE]]. You. [[TOMORROW]]. And after that.
colin cry: You. Me. Dumplings. Forever. [[MARRY]].
mia cry: By the power vested in me by a website and six shots of espresso... *kiss!*
@fx confetti
@cast colton:cry colin:happy alyssa:laugh
colton cry: Hi. I'm the best man. I've known Colin for years. He's the best person I've ever met. I'd do anything for him. I'd do *anything*.
colton cry: ...Okay, my date's telling me to wrap it up.
@if S.seen.includes('chaos_collin')
  @cast colton:blush collin:smile
  collin smile: Hi! Collin. Two Ls. We've met.
@else
  @cast colton:blush collin:smile
  collin smile: Hi! Collin. Two Ls. No relation. We get that a *lot*.
colton blush: He's wonderful. We're really happy. He makes his own bagels.
@cast colton:love
~colton love: And I'm over it. I'm completely over it. He just looks... *so* good in that tux.
$ love += 25
> He is, scientifically, more in love than ever. He's made his peace with it. He got a really nice Collin out of it.

== end_same
@bg classroom.party
@music ending
@cast colin:soft colton:worried
> Colin doesn't look at the helicopter. He doesn't look at the crowd. He's looking at Colton's hands. They're still over his heart.
colton panic: You don't have to say anything. You can get in the helicopter. It's a really nice helicopter...
colin soft: Hey. Colton. Eye contact.
@fx hearts
> Two full minutes. That was the assignment, on Monday. Neither one of them blinks.
colin smile: Everybody's been trying to give me stuff all week. You gave me your hat.
colin blush: And I kept thinking about what you'd say about everything. All of it. The horse. The princess. I'd see something and think, "I have to tell Colton."
colin soft: I thought that was just what having a best friend was. And then we were standing under those lights, and I practiced that sign with you, and I didn't want to stop.
colton shock: ...
> Colin puts out his thumb and his pinky. He points one at Colton and one at himself. Back and forth.
colin love: [[SAME]].
@fx ily
> Forty people do [[APPLAUSE]] at once. The Colinettes scream so loud that the helicopter leaves.
@if f.final === 'colin'
  alyssa shock: Wait. I just tried to *sign* him.
  alyssa laugh: ...Honestly? Great trade. I'd have made it too. *Look* at them.
@else
  alyssa cry: I called it. Tuesday. *I CALLED IT ON TUESDAY.*
fan1 cry: He's *HAPPY!* STRIKE'S OVER! *EVERYBODY GET ON YOUR JET SKIS!*
mia cry: A plus. A plus. Everyone gets an A plus. I need another *tissue*. I need another *coffee*.
@later ONE YEAR LATER
@bg quad.dusk
@wear colton base
@wear colin sherpa
@cast colton:love colin:smile
> It's snowing again. Two guys on a bench are sharing one everything bagel. One of them only eats the top half.
colton soft: I still can't believe you sold a trillion-dollar company for *one dollar*.
colin smile: And a grilled cheese. I negotiated.
colin think: Do you still get nervous around me?
? colton: Do you?
- "Every single day." | True.
  $ love += 40
  colin love: Good. [[SAME]].
- "No. That's all gone." | Your ears are red.
  $ love += 40
  colin smirk: You just put your glove on your *foot*.
- [sign LOVE] | On purpose. Again. Always.
  $ love += 40
  colin love: [[LOVE]]. You've gotten *really* good at that one.
> For the record, his heart rate has not gone down since Monday. His doctor has stopped asking.

== end_foursquare
@bg classroom.party
@music ending
@cast colton:smile colin:happy alyssa:smile
> The helicopter leaves. The crowd goes home. And for a minute, it's just three people standing on some tape.
@if f.final === 'colin'
  colin soft: I do want to say yes. I think I want to say it when I'm not a *trillionaire*. When I'm just some guy.
  alyssa smile: Take your time. I'm not going anywhere. I've got you on a very long lease.
@if f.confess
  colin soft: And, Colton. That was the bravest thing I've ever seen anybody do. I love you, man. I don't know exactly what shape it is yet.
  colton cry: Any shape's good. I'll take *any* shape.
  $ love += 10
colin smile: So... are we still doing the final?
mia angry: You are ABSOLUTELY still doing the final! You left out the *ending!*
> They look at each other. Nobody planned one. They all put up the same hand at the same time.
alyssa happy: [[ILY]].
colin happy: [[ILY]].
colton love: [[ILY]].
@fx ily
mia cry: That's it. That's the whole class. That's *all it was ever for*.
> She steps into square four. She has the ball under one arm and a coffee in the other hand.
mia smug (ball): Alright. Winner gets an A. *Serve.*
@fx confetti
@later THE FIRST DAY OF ASL 2
@bg classroom
@cast mia:happy colton:love colin:smile alyssa:smug
> January. Same room. Same tape. Same three chairs.
mia deadpan: Oh, good. It's *you*.
colton happy: You sat next to me again!
colin smile: I said I would.
$ love += 15
~colton love: ASL 2 is *sixteen weeks* long.

== end_dynasty
@bg classroom.party
@music ending
@wear alyssa gm
@cast squash:happy crew:happy alyssa:smug mit:happy barry:happy
alyssa smug: Bring it in, everybody. Hands in the middle. "Alyssa" on three.
@fx confetti
> That was the start of it.
@later ONE SEASON LATER
@bg stage
@cast alyssa:smug host:sparkle
host sparkle: Alyssa! You've gone undefeated in a league that, as far as we can tell, only you are in!
alyssa smirk: We take it one date at a time, Jim.
host: What's the secret?
alyssa smile: Communication. Rest days. And everybody knows about everybody. You can't have a locker room with *secrets*.
> In the front row, {list(active().map(MAN))} are crying in matching jackets. The robot is holding the trophy.
@cast alyssa:soft colin:smile colton:smile
> Backstage, there are two people waiting for her with a bag of dumplings.
colin happy: You were *amazing*. I saved you a seat on the bus.
colton happy: He saved it for *three hours*. He fought a *man*. It was incredible. *He* was incredible.
$ love += 15
@if spark >= 6
  ~alyssa think: Huh. Contract talks open again in the spring.
  ~alyssa smug: I might have some cap space.
@else
  alyssa love: [[ILY]], you idiots.

== end_freeagent
@bg classroom.party
@music ending
@cast alyssa:soft
> She hands the clipboard to Kelvin. She turns off her phone. It makes a little noise she's never heard before. It's *silence*.
alyssa happy: Wow. It's so *quiet* in here. Is it always like this?
@cast alyssa:smug mia:love
mia love: You know what I do on Friday nights? Whatever I *want*.
alyssa sparkle: Teach me.
@later THAT NIGHT
@bg cactus
@wear alyssa pjs
@wear mia sweat
@cast alyssa:happy mia:happy
> Two women. One cactus. Forty dumplings.
alyssa laugh: ...and he goes, "Asking is violence. But I'm asking."
mia laugh: *NO.* The one with the *tote bag?*
> There's a knock. It's Colin and Colton, with a movie, four blankets, and one horse.
@cast alyssa:laugh mia:laugh colin:smile colton:love
colin worried: We heard there was a party for people with no plans.
colton love: He said we should come. He said *"we."*
$ love += 14
alyssa happy: Get in here. Nobody's allowed to fall in love until morning.
~colton dead: Uh oh.
> For the record: Alyssa has not signed anyone since. She's the most sought-after free agent in the history of the sport. She's *thriving*.
alyssa smug: Me. [[LOVE]]. *Me.*

== end_franchise
@bg classroom.party
@music ending
@if f.final === 'squash'
  @cast alyssa:smile squash:love
  squash love: I got you something. It's a ball. You have to hit it a lot before it warms up.
  alyssa smile: Harrison, that might be the most honest thing you've ever said about yourself.
  @later TWO YEARS LATER
  @bg court
  @cast alyssa:smug squash:happy
  > They play every Sunday. She's never lost. Harrison Boast the Fifth will not be made to play squash. He'll be *allowed* to.
@elif f.final === 'crew'
  @cast alyssa:smile crew:love
  crew love: I'm going to stay up until *SEVEN* TONIGHT. FOR YOU.
  @later TWO YEARS LATER
  @bg river
  @cast alyssa:angry crew:love
  alyssa angry: ROW LIKE THE BRUNCH PLACE STOPS SEATING AT *ELEVEN!*
  > They win gold at the Olympics. She's four seconds into the interview before he falls asleep on the podium.
@elif f.final === 'mit'
  @cast alyssa:smile mit:love
  mit love: I'm moving to New Haven. I already moved. I moved on *Wednesday*, as a contingency.
  @later TWO YEARS LATER
  @bg river
  @cast alyssa:smile mit:soft
  > He quit engineering and bought a lighthouse. The robot runs the gift shop. Alyssa gets the window seat, every single night.
@elif f.final === 'matcha'
  @cast alyssa:smile matcha:love
  matcha love: I'd like to take *your* last name. And also your first name, for a while, just to understand.
  @later TWO YEARS LATER
  @bg cafe
  @cast alyssa:smug matcha:soft
  > He's read eleven books now. All the way through. He shaved the mustache. It grew back overnight. They've accepted it.
@else
  @cast alyssa:smile barry:love
  barry love: *(whispering)* I love you.
  > It's the first thing he's ever said at that volume. A window *un*-cracks.
  @later TWO YEARS LATER
  @bg party
  @cast alyssa:smile barry:sparkle
  > He wakes her up every morning with a song. By year two, he's learned to do it in ASL. She sleeps in now. It's perfect.
@bg quad.dusk
@place The Quad
@cast colin:soft colton:soft
> Across campus, a boy in a green sweater looks at an empty seat on the bus, and then moves his backpack onto it.
colin soft: She looks really happy.
colton soft: Yeah. You okay?
colin smile: Yeah. Want to get a bagel?
$ love += 18
~colton love: I have wanted to get a bagel since *MONDAY*.
@bg black
@cast
> She's happy. She really is. It's just that sometimes she'll hear half of a joke, and start laughing, and look to her left.
> (The game isn't saying anything. The game is just *standing here*.)

== end_moon
@bg party
@music ending
@wear colin gold
@cast colin:smirk vivienne:happy
> He gets in the helicopter. It has a hot tub. The hot tub has a smaller helicopter in it.
vivienne happy: What do you want to buy first?
colin think: What's the biggest thing you can see from here?
@later EIGHT MONTHS LATER
@bg moon
@wear colin space
@wear colton space
@fx money
@cast colin:neutral
@news Colin buys the Moon. Tides "under review."
colin neutral: So that's Earth.
> It's so quiet up here. He's got {cash(money)} and nobody to split a cookie with.
colin sad: It's kind of small, huh.
@cast colin:shock colton:happy
colton happy: Hey, boss! Perimeter's secure! It's all perimeter! There's nobody else on the *moon!*
colin smile: Colton? I never hired security.
colton blush: I know. I just sort of... came.
$ love += 30
@fx hearts
~colton love: One-sixth gravity, and I'm falling *faster*. How's that even *possible?*
@if f.final === 'colin'
  @phone Alyssa 🌍 (1.3 second delay)
    alyssa: there's a hole in my roster shaped like an idiot in a sweater
    colin: is it too late to come home
    alyssa: i saved you a seat
    alyssa: bring my fries
@else
  @phone ASL besties 🤟 (1.3 second delay)
    alyssa: we can see your flag from the quad
    alyssa: you spelled MOON wrong
    mia: Is there coffee up there?
    colin: there's a whole shop. it's in a dome. it's yours
    mia: I'll be there [[TOMORROW]].
colin soft: Hey, Colton? You want to practice?
colton love: [[SAME]].
> Two people in space suits, signing in total silence, a quarter of a million miles from the nearest pop quiz. Voices off. *Obviously.*

== end_union
@bg classroom.party
@music ending
@cast colin:sparkle
colin sparkle: Tell the helicopter I'm already *spoken for!*
@fx hearts
> He goes out the window. It's a second-floor window. It doesn't matter. Two million Colinettes catch him.
@bg party
@wear colin gold
@cast fan1:love colin:happy fan2:cry fan3:happy
fan1 love: HE PICKED US! HE PICKED *ALL OF US!*
fan2 cry: This is the greatest day in the history of organized *labor!*
colin worried: So how does this work? There's two million of you.
fan3 smirk: There's a spreadsheet. Everybody gets eleven seconds a year.
colin think: ...That's actually really manageable.
@later ONE YEAR LATER
> Colinettes Local 203 now runs three hospitals, a railroad, and most of Connecticut. Every contract's signed in ASL. Mia teaches forty thousand people at a time, in a stadium. There's a *coffee river*.
@bg stage
@cast colin:soft fan2:smile colton:love
fan2 smile: All in favor of re-electing Colin as our boyfriend?
> Two million hands go up and twist. [[APPLAUSE]].
fan2 think: And who's this?
colton blush: Member number two million and one. I've got my card and everything.
$ love += 30
~colton love: Eleven seconds a year. I'm going to make eye contact for *all of them*.
@if f.final === 'colin'
  @cast alyssa:smirk colin:shock
  alyssa smirk: I'm not in the union.
  alyssa smug: I'm *management*.
  colin love: ...I'd like to open negotiations.

== end_senate
@bg classroom.party
@music chaos
@cast colin:panic
colin panic: [[SORRY]]! [[GOODBYE]]!
@fx shake
> He runs. He gets on the horse. (There's always been a horse. If you didn't meet the horse this week, it met you.)
@cast colin:panic horse:happy
> They make it eleven blocks, two lakes and one small nation.
@later THREE WEEKS LATER. WASHINGTON, D.C.
@bg senate
@music tense
@wear colin jump
@wear colton security
@cast senator:angry colin:worried colton:deadpan
senator angry (point): Son, did you or did you not become a trillionaire in *five days?*
colin worried: [[YES]].
"The Senate": *(gasping)*
colton deadpan: He says yes. He says it with a lot of dignity, and really nice forearms.
senator think: Is that... part of the translation?
colton blush: It's *context*.
senator angry: Where did the MONEY go?
colin sad: [[COFFEE]]. [[HORSE]]. [[FRIEND]].
colton cry: He says he spent it on the people he loves. Also a horse.
> A senator from Ohio starts to cry. He met his fiancée on the app. (Everybody in Ohio did.)
@cast senator:cry alyssa:smug mia:happy colin:shock
alyssa smug: Hi. I'm his agent. Here's my offer: he pays it all back, he keeps the forty-three dollars, and he finishes his *final*.
mia deadpan: He still owes me four minutes of ASL.
senator cry: *(signing, badly)* [[THANK-YOU]].
@fx horse
> He serves his sentence: two hundred hours of community service, teaching ASL to the United States Senate. Voices off. It's the most they've ever gotten done.
@cast colin:smile colton:love
colin smile: You learned an entire extra year of ASL so you could interpret for me?
colton love: It took me *nine days*. I didn't sleep. I'd do it again.
$ love += 30
colin soft: You're a really good friend, Colton.
~colton love: Friend. [[FRIEND]]. I'm going to live inside that word like it's a *house*.
`);
