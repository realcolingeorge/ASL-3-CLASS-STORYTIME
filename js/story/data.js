/* Names, blurbs, scouting reports and endings. Easy to edit. */
var DATA = {
  days: ['', 'Five classes left. Nobody has started the final.', 'Four classes left. Somebody has started a company.', 'Voices off. Feelings on.', 'Dress rehearsal. Emotionally, too.', 'The last ASL class ever. No pressure.'],
  blurb: {
    alyssa: 'General Manager. A new man every day. Start, bench or cut. The answer may be closer than you think.',
    colin: 'Has $43 and an idea. By Friday: fame, fortune, a horse, and far too many girls.',
    colton: 'Totally normal guy with totally normal feelings about his friend Colin. Totally.'
  },
  chaos: { chaos_horse: 'PAID IN HORSE', chaos_lookalike: 'COLIN LOOKALIKE CONTEST', chaos_king: 'ACCIDENTAL MONARCHY', chaos_coin: 'SOMEONE MADE A COLIN COIN', chaos_band: 'YOU ARE IN A BOY BAND NOW', chaos_museum: 'YOUR SELFIE IS IN A MUSEUM', chaos_collin: 'THERE IS ANOTHER ONE', chaos_cologne: 'EAU DE COLIN' },
  scout: {
    squash: { name: 'Squash Guy', pos: 'Harrison Boast IV · Left wall', bars: [['Cardio', 96], ['Listening', 12], ['Trust fund', 99]], note: 'Will explain squash. Cannot be stopped from explaining squash.' },
    crew: { name: 'Crew Guy', pos: 'Thatcher Rowe · Seat 5', bars: [['Shoulders', 100], ['Bedtime', 98], ['Vocabulary', 21]], note: 'Awake since 4:45. Says "swing" as a compliment.' },
    mit: { name: 'MIT Man', pos: 'Kelvin Watts · Away games only', bars: [['Brain', 100], ['Slides', 97], ['Distance (mi)', 88]], note: 'Took a train for this. Brought a clicker.' },
    matcha: { name: 'Matcha Guy', pos: 'Jasper · Tote bag', bars: [['Vibes', 90], ['Pages read', 4], ['Mustache', 77]], note: 'Carries a feminist book. Always the same page.' },
    barry: { name: 'A Cappella Guy', pos: 'Barry Tone · Baritone', bars: [['Lungs', 100], ['Indoor voice', 0], ['Snapping', 93]], note: 'Comes with eleven friends. They hum.' },
    colin: { name: 'Colin', pos: 'Free agent · Sits right next to you', bars: [['Funny', 97], ['Saves you a seat', 100], ['Obvious', 100]], note: 'Scouts are baffled that no team has signed him.' }
  },
  endings: {
    power: { star: 1, title: 'The Power Couple', rain: 'hearts', sub: 'Alyssa signs Colin to a lifetime contract. Analysts call it the best move in franchise history, and also "extremely obvious."', hint: 'The game has been recommending this one. Loudly.' },
    same: { star: 1, title: 'Same Same', rain: 'ily', sub: 'Colton said the true thing. Colin signed it right back.', hint: 'Colton tells the truth, and Colin has been a good friend all week.' },
    foursquare: { title: 'Four Square', rain: 'confetti', sub: 'Nobody gets the guy. Everybody gets an A. All three sign up for ASL 2.', hint: 'Stay. Finish the final. Let it just be the three of you.' },
    dynasty: { title: 'The Dynasty', rain: 'confetti', sub: 'Alyssa keeps the roster together and wins a championship nobody else knew was being played.', hint: 'Why choose?' },
    franchise: { title: 'The Franchise Player', rain: 'hearts', sub: 'Alyssa commits to one man. It is not Colin. The game respects this. The game has questions.', hint: 'Commit to a man who is not Colin.' },
    freeagent: { title: 'Free Agent', rain: 'confetti', sub: 'Alyssa cuts everybody, turns her phone off, and has the best Friday of her life.', hint: 'What if the ideal roster size is zero?' },
    moon: { title: 'One Small Step for Colin', rain: 'money', sub: 'Colin buys the moon. It is quiet up there. Colton handles security.', hint: 'Take the money at the worst possible moment.' },
    union: { title: 'Solidarity Forever', rain: 'hearts', sub: 'Colin belongs to the people now. Specifically, Colinettes Local 203.', hint: 'Go to the girls. All of them.' },
    senate: { title: 'The People v. Colin', rain: 'horse', sub: 'Colin testifies before the Senate, entirely in ASL. Colton interprets. It goes great and also terribly.', hint: 'Collect a lot of chaos, then run.' },
    decaf: { title: 'Decaf', rain: 'coffee', sub: 'Mia ran out of coffee. The rest is in the incident report.', hint: "Let Mia's cup run dry." }
  },
  report: function (S) {
    var q = S.f.quizzes ? Math.round(100 * (S.f.quiz || 0) / S.f.quizzes) : 0;
    var grade = S.focus >= 75 ? 'A' : S.focus >= 60 ? 'A−' : S.focus >= 45 ? 'B+' : S.focus >= 30 ? 'B' : 'See me';
    return [
      ['Class grade', grade], ['Pop quizzes', q + '% correct'],
      ['Colton, down bad', Math.round(S.love) + '% (out of 100)'],
      ["Colin's net worth", S.cash(S.money)], ['Colinettes', S.n(S.girls)],
      ["Alyssa's active roster", S.active().length ? S.list(S.active().map(S.MAN)) : 'Empty, on purpose'],
      ["Mia's coffee", S.coffee >= 4 ? 'Vibrating (good)' : S.coffee >= 2 ? 'Sufficient' : S.coffee === 1 ? 'Alarming' : 'NONE'],
      ['Mia is', 'Awesome (unchanged)']
    ];
  }
};
