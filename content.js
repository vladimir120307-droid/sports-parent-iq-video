/*
 * Sports Parent IQ: all game content in one place.
 *
 * Edit this file to change questions, answers, scores, types or clips.
 * The engine (index.html) never needs to change for new content.
 *
 * Each answer gives 2 points to its `type` and 1 point to its `also` type, if it has one.
 * The result shows the top type, the top three as percentages and one blurred bar for the
 * rest. `iq` moves the Sports Parent IQ, which starts at `baseIQ`. Before the result, the player
 * enters an email or leaves for the KSNN article for their type (`articles` below).
 *
 * A moment with a `clip` plays video and stops on the question frame; the picked
 * answer plays its own `clip` if it has one. A moment with a `still` is an illustrated
 * scene: the art comes alive with camera motion, light and `ambience`. An answer without
 * a clip reacts with a camera move to its `focus` [x%, y%, zoom] of the frame on screen,
 * its `stamp` and its `quip`. A moment with both plays the clip and keeps the still for
 * when the clip can't load. `focus` is in % of the art or clip; set it on the last frame
 * of the clip when there is one, since that's the frame the question sits on. The scene's
 * `ambience` plays under the clip too. A phone taller than 9:16 crops the sides of a clip,
 * so `frame` [x%, y%] says which part to keep in view (50, 50 keeps the middle).
 * Every file is optional: whatever isn't there is skipped, so the game always plays
 * through. Files go in clips/, stills/ and types/ under the names below. media.json lists
 * the files that exist (import_to_game.py rebuilds it), so a missing clip is never even
 * requested; without media.json the game simply tries every file.
 *
 * Each visit plays `visit.scenes` scenes from `moments`, and a visitor sees every scene once
 * before any repeats (kept in the browser). With `onlyReady`, a scene joins the rotation once
 * its clip or still exists. ?scenes=all plays from every scene, ?scenes=ride,coach plays
 * those, ?fresh forgets which scenes this browser has seen. ?review (or ?all) plays every
 * scene in this file's order in one run, for checking them all, and never touches what this
 * browser has seen; ?review=fence starts at that scene.
 */
window.GAME = {
  baseIQ: 100,
  shotClock: 15,            // seconds per question (a moment can override); Honest Mode: 15
  shuffleAnswers: true,     // answers appear in a new random order every time (A is never predictable)
  hideIQ: true,             // the IQ meter and the +/- points stay hidden until the result
  visit: { scenes: 5, onlyReady: true },

  // The cold open: this clip plays full screen, with its sound, right after KICKOFF and before the
  // host's intro, on the first run after the page loads (not on "Play again", not in review mode).
  // A tap skips it. `seg` is [from, to] in seconds. Remove this line (or the file) and the game
  // opens with the host as before.
  coldOpen: { clip: "clip.mp4", seg: [0, 13.65] },

  // One announcer per visit, picked at random from those whose intro and verdict clips exist.
  // `back` is the "welcome back" intro for a returning visitor; without it they hear the intro.
  // `vo` is the announcer reading each scene card: {key} is "scene1".."scene5" for "Scene N of five",
  // then the moment's id for the card itself. A host without a read uses the first host's.
  hosts: [
    { intro: { clip: "clips/host_intro.mp4" }, verdict: { clip: "clips/host_verdict.mp4" }, intros: [1, 2, 3].map((n) => ({ clip: "clips/host_intro" + n + ".mp4" })), verdicts: [1, 2, 3].map((n) => ({ clip: "clips/host_verdict" + n + ".mp4" })), back: { clip: "clips/host_back.mp4" }, cards: {"walkback": "Saturday, final game. The other side put up eight runs. Your side put up none. Halfway back to the car, your son says something, so quietly you almost miss it.", "ride": "Final drive. Receiver open enough to order lunch, and your son never got him the ball. Now comes the ride home, and it's an awkward one. The next word is yours.", "coach": "Tuesday practice, nothing on the line. Ten straight minutes of the coach riding your son, and now he's in the kid's face, yelling. Your boy doesn't say a word. He just glances your way.", "skating": "Pre-dawn practice at the rink, and your coffee's already cold. The coach hands you next season: private lessons, a new costume, and two competitions in other states. The bill tops the car you drove here in.", "skate": "Your daughter has spent Saturday morning at the skate park, working on dropping into the big bowl. Her last go ends in a hard slam, on the concrete where a boy snapped his arm last month.", "trust": "Every driving range has one. Saturday morning, your daughter rips her first real drive, and a fella in a visor sidles up. Talent like that, he says, needs pro coaching. His. One-twenty an hour, paid in cash.", "bench": "All through this league semifinal, your daughter has sat on the bench for every point. Last set now. The sponsor's kid hasn't sat down once. Funny how that works. There's the final whistle.", "badcall": "Rec league final, all tied up, three ticks to go. The whistle blows, and it's on your son. A foul only the ref saw. The bleachers come unglued, and everybody's on their feet.", "eyesup": "Back of the net. That's goal number one of your daughter's Saturday soccer career. The whole team comes running, but she turns the other way. She's checking the stands for you.", "tryouts": "The tryout results just hit the internet, and you're reading the travel hockey roster for the second time. Top to bottom. Your grandson's name still isn't there. Trouble is, he's been reading over your shoulder.", "teeball": "Here's a five-year-old with wheels. Your son finally makes contact in tee-ball, and he is gone. Down the wrong line, all the way to third. The whole ballpark is hollering directions. Can't fault the hustle.", "xc": "Good news: your daughter just crossed the finish line first at her first cross-country meet. Bad news: an official is on the way over. Disqualified, for cutting inside a flag. Nobody's told her.", "gym": "Twenty hours. That's a normal week of gymnastics for your daughter. There was a time she couldn't get enough of it. Now she's out front, crying, and she says she's not going in.", "wrestling": "Eight twenty, night before weigh-ins, and your son is two pounds heavy. His plan, and I've heard this one a hundred times: no supper, sweatsuit on, out for a run tonight. He's already by the door.", "allstars": "Two best friends, one all-star list. The picks come out after softball practice, and only one of those names made it. It isn't your daughter's. Here she comes, shrugging, with the bravest smile in the parking lot.", "latehit": "Third quarter of a lacrosse game. The ball's long gone when one of their players lays a hit on your son anyway. Late, hard, and no flag. Your boy takes his time getting up, eyes on the stands.", "linecall": "Match point at a junior tennis tournament. No line judges; the kids make the calls. Your daughter rules a ball out. Best seat in the house, and you saw it land in. The other girl looks up at you.", "secondplace": "Would you look at that clock. Your son just ran the fastest four hundred meters of his life. Finished second at this track meet, and he can't stand still. He's headed your way.", "thefall": "Cheer regionals, and your daughter's squad takes third. Good result. Hard day. She's the flyer, and the big stunt is where she fell. She won't look at anybody, and she's walking off the mat toward you.", "fence": "Youth baseball, and the semifinal slips away. Then it gets worse. At the dugout fence, a dad is screaming in his own kid's face. The boy can't stop shaking. You're right there, and your son is watching you.", "shove": "The two dads behind you have been jawing since kickoff. Second quarter, they go toe to toe. One shove, and the ref blows it dead. Every kid on the field turns to stare at the grown-ups. Youth football, folks.", "belttest": "Big day for a seven-year-old: karate belt test. Your son gets midway through his form, and then nothing. The next move is gone. He's frozen in front of everybody, lip trembling, looking straight at you.", "tenth": "Gymnastics meet, beam scores up, and your daughter tops another girl. Barely. That girl's mother storms over, finger out, inches from your nose. Claims your kid wobbled. Claims everyone saw it. Both girls are looking up.", "groupchat": "In my day, this was a snack bar argument. Now it's eleven forty at night, and the parents' group chat is lit up like a pinball machine. Somebody says the coach's son hogs the minutes. Everyone wants your two cents.", "dinner": "Of all the games to miss for work, it had to be this one. Your son scored his first goal today. At family dinner, he's calling the play-by-play himself, nonstop. Kid's got a future in this business."}, vo: "vo/host_{key}.m4a" },
    { intro: { clip: "clips/host_woman_intro.mp4" }, verdict: { clip: "clips/host_woman_verdict.mp4" }, intros: [1, 2, 3].map((n) => ({ clip: "clips/host_woman_intro" + n + ".mp4" })), verdicts: [1, 2, 3].map((n) => ({ clip: "clips/host_woman_verdict" + n + ".mp4" })), back: { clip: "clips/host_woman_back.mp4" }, cards: {"walkback": "Kids save the big stuff for the walk to the car. Saturday's final ended eight to nothing, and your son's team never scored. Halfway down the path, he stops walking. His voice comes out small:", "ride": "Nobody has said a word since the game. Not about the last drive, or the open receiver your son missed. It's so quiet you can hear the turn signal. In the back seat, he stares out the window.", "coach": "For ten minutes at Tuesday practice, your son has been the coach's target. Now the man is yelling right in his face, and your boy just absorbs it, jaw tight. His eyes slide to the fence, to you.", "skating": "At the rink before sunrise, the coach gives you a wish list for next season. A new costume. One-on-one lessons. Two trips out of state to compete. Your car is worth less than all that. Your daughter is beaming.", "skate": "The skate park's big bowl has beaten your daughter all Saturday morning, and she keeps trying to drop in. You remember the boy who broke his arm here last month. Then she wipes out hard, clutching her wrist.", "trust": "A hundred and twenty dollars an hour, cash. That's the rate a stranger quotes you at the driving range this Saturday, after your girl's first real drive. He calls her a natural. He calls it \"pro coaching.\" She's glowing.", "bench": "Your daughter's jersey is still spotless in the last set of the league volleyball semifinal. Not one rally for her. The sponsor's kid has played them all. I've worn that clean jersey. Her hands are red from cheering.", "badcall": "A tied rec league final, three seconds to play, and the whistle goes against your son, for a foul nobody else noticed. The bleachers erupt. Your boy's hands fly up, and he spins toward you.", "eyesup": "Eight years old, Saturday soccer, and your daughter just put the ball in the net for the first time ever. The celebration can wait. Before her teammates get there, she's turning to find you in the crowd.", "tryouts": "In the rink lobby after tryouts, you read the new travel hockey roster on your phone. Twice, in case your eyes skipped a name. Your grandson isn't on it. He's so close you can feel him go quiet.", "teeball": "Finally, wood on the ball. Your five-year-old connects at tee-ball, and he's off like a rocket. Wrong way. He's racing for third base while the bleachers beg him to turn around. He's having far too much fun to listen.", "xc": "You know something your daughter doesn't. She beat everyone to the line in her very first cross-country race. An official's hand goes up: she cut inside a flag. Disqualified. She's still catching her breath, smiling.", "gym": "Once, your daughter loved gymnastics. She's ten now, and she spends twenty hours a week in that gym. Tonight she's outside the doors, hugging her gym bag and wiping her eyes. She won't walk in.", "wrestling": "Hood up, pulled tight. Your fifteen-year-old wrestler is zipping into a sweatsuit to go running in the dark. He weighs in tomorrow, and tonight he's two pounds over the limit. So dinner is off, he says.", "allstars": "Squeals from the dugout: your daughter's best friend just made all-stars. Your daughter's name was never called. After softball practice, she hugs her friend anyway, then holds it together all the way to your car.", "latehit": "Lacrosse gets rough. Not like this. Third quarter, your son takes a cheap shot from a boy on the other team, late and hard. Nobody throws a flag. He gets up slowly, then turns his helmet toward you.", "linecall": "No grown-up calls the lines in junior tennis. The kids do. Match point. Your daughter's finger goes up: out. You had a clear view. It caught the line. That's in. The other girl turns, looking for a grown-up.", "secondplace": "Second place has never looked this good. At the track meet, your son just beat his own best time in the four hundred meters. He finished second, and he's leaping around like it's his birthday.", "thefall": "The flyer is the one her team lifts into the air. At cheer regionals, that's your daughter. In the big stunt, she falls. Third place still goes to her team. She can't lift her eyes off the floor.", "fence": "After your team drops the youth baseball semifinal, another dad at the fence screams into his son's face. The boy's shoulders are shaking. You're close enough to hear every word, and so is your son.", "shove": "Your son pulls off his football helmet in the second quarter. He isn't hurt. The two dads in the row behind you started sniping at kickoff, and now they're chest to chest. One shoves. The ref halts the game.", "belttest": "Halfway through his form at the karate belt test, your son's mind goes blank. He's seven. Grown-ups do it too. He stops cold in front of everyone, eyes wide, chin starting to quiver.", "tenth": "On beam at this gymnastics meet, your daughter squeaks past another girl, and the girl's mother is furious. She's in your face, swearing your daughter \"wobbled\" and that \"everyone saw it.\"", "groupchat": "Everyone in the house is asleep but you. The team parents are at war in the group chat. Does the coach's son get too much playing time? They all want to know whose side you're on.", "dinner": "You were stuck at work when it happened: your son's first goal ever. Now he's acting the whole thing out over dinner with the family, again. And he's just getting to the good part."}, vo: "vo/host_woman_{key}.m4a" },
    { intro: { clip: "clips/host_latino_intro.mp4" }, verdict: { clip: "clips/host_latino_verdict.mp4" }, intros: [1, 2, 3].map((n) => ({ clip: "clips/host_latino_intro" + n + ".mp4" })), verdicts: [1, 2, 3].map((n) => ({ clip: "clips/host_latino_verdict" + n + ".mp4" })), back: { clip: "clips/host_latino_back.mp4" }, cards: {"walkback": "Just past eight on a Saturday night. The final game is in the books: eight to nothing, and not in your favor. A shutout. You and your son are halfway to the car. He stops. Then, very quietly, he speaks.", "ride": "Two drives today. One: the last drive of the game, when the receiver was wide open and your son missed him. Two: this one, the drive home. He's in the back seat, and it's a little awkward in here.", "coach": "You're at the fence for Tuesday football practice. For ten minutes now, the coach has been all over your son. This time it's face to face, full volume. Your son stands there and takes every word.", "skating": "Ten after five in the morning, at the rink. The sun isn't even up. The coach puts next season's plan in your hands. Private lessons. Two out-of-state competitions. A brand-new costume. Total? More than your car.", "skate": "Big bowl, skate park, Saturday morning. Since breakfast, your daughter has been chasing the drop-in. Quick note: last month, a boy left this park with a broken arm. One last try... and down she goes. Hard.", "trust": "Oh, she got all of that one! Your daughter's first real drive sails down the range. Right on cue, a guy strolls over. Says she's got talent. Says he does \"pro coaching.\" A hundred twenty bucks an hour. Cash.", "bench": "Let's check the stat sheet. League semifinal, volleyball, last set. Points played by your daughter: zero. Not one. Points played by the sponsor's kid: every single one. Your girl is on the bench, clapping along.", "badcall": "Three seconds on the clock. Tie game. Rec league basketball final. The ref blows the whistle. Foul, on your son. Nobody else in the gym saw it. And the bleachers go off.", "eyesup": "It's in! Saturday soccer, and that's the first goal your daughter has ever scored. Her teammates are sprinting over, but she's not waiting for them. She spins toward the stands, looking for one face.", "tryouts": "Breaking news from the rink. Tryouts are done, and the travel hockey roster goes up online. You scroll through it. You scroll through it again. No sign of your grandson's name. He's right beside you, reading along.", "teeball": "Batter up at tee-ball. Your five-year-old takes a swing and... finally! The ball pops off the tee. He drops the bat and takes off running. Straight for third base. Every grown-up in the stands is shouting directions.", "xc": "Here comes the leader, and it's your daughter! First cross-country race of her life, and she's first across the line. But here comes an official. She cut inside one of the flags. That's a DQ, and she has no idea.", "gym": "We're outside the gym, right before practice. Your daughter puts in twenty hours a week here. Gymnastics used to be her favorite thing. Not today. She's in tears by the door, and she won't set foot inside.", "wrestling": "The scale has spoken. Two pounds over, with the wrestling weigh-in tomorrow. Your son's skipping dinner to run in a heavy sweatsuit. His plate is ready, and so are his running shoes.", "allstars": "Softball practice just wrapped, and the all-star picks are posted. Your daughter's best friend? She's in. Big hugs. Your daughter? Not on the list. She walks over to you with a smile that isn't really a smile.", "latehit": "Whoa. That's late. Lacrosse, third quarter, and a player from the other team flattens your son after the play. Hard. Not a flag in sight. He's down, and he's slow getting back up.", "linecall": "Quick rules check at this junior tennis tournament: the players make their own line calls. Match point. The ball comes down, and your daughter calls it out. From where you're sitting, that ball was in. Clearly in.", "secondplace": "Down the stretch they come in the four hundred meters. Your son crosses in second. He looks up at the clock. A personal best! Now he's bouncing up and down like he won the whole meet.", "thefall": "Up goes the big stunt at cheer regionals, with your daughter on top as the flyer. Then she falls. The team still finishes third. But she keeps her head down. She won't meet anyone's eyes.", "fence": "Your team came up short in the youth baseball semifinal. By the fence, one of the other dads is screaming at his son, right in his face. The kid is trembling. And you're a few steps away.", "shove": "Second quarter of youth football. Forget the field. The action is in the stands. Right behind you, two dads have been at it all game. Up they jump, chest to chest. And there's the shove. Whistle. The ref stops everything.", "belttest": "Voices down, everybody. It's karate belt test day. Your seven-year-old son is out on the floor, working through his form. Halfway in, the next move just... vanishes. He freezes, with the whole room watching.", "tenth": "Scoreboard update from the gymnastics meet. On beam, your daughter edges out another girl. That girl's mom comes charging over, right into your face. Your girl \"wobbled,\" she says. \"Everyone saw it.\"", "groupchat": "Twenty to midnight. We're live inside the team parent group chat. It is blowing up. One parent is sure the coach's son plays too many minutes. The phone keeps buzzing. Everybody's waiting on your reply.", "dinner": "Work kept you away from today's game. But you're about to get the whole replay at the family dinner table. Your son is still in his jersey, and he cannot stop telling the story of his first goal."}, vo: "vo/host_latino_{key}.m4a" }
  ],
  portraits: "types/{key}.jpg",                  // KSNN's own art for each type
  // Where the action of a clip ends, in seconds. These clips go still (no sound above the background, no
  // movement but breathing) well before the end of the file, and play on to the end the game would hold
  // a frozen frame; playback stops here instead. Measured on 2026-12-17 (last movement or sound + 0.8 s).
  clipEnds: {
    "clips/m4_a.mp4": 7.2,
    "clips/m4_b.mp4": 6.3,
    "clips/coach.mp4": 5.2,
    "clips/trust.mp4": 5.6,
    "clips/badcall.mp4": 4.5,
    "clips/fence.mp4": 4.2,
    "clips/teeball.mp4": 7.1
  },

  // Portraits redrawn from the current reveal clips (same characters as the result screen). The Rage Parent
  // and the Car Coach keep KSNN's own art: their reveal clips are KSNN's own clip and animated card.
  portraitsNew: "types/{key}_v2.jpg",
  portraitsNewKeys: ["phone", "overly", "mellow", "cheerleader", "supporter", "balance", "teamplayer", "grateful"],
  reveals: "clips/reveal_{key}.mp4",             // each type's reveal clip, looped and muted behind the result

  moments: [
    {
      id: "walkback", time: "8:04 PM", title: "The Walk Back", where: "Saturday, after the final game", tone: "dusk",
      setup: "They lost in an 8 to 0 shutout. Halfway to the car and very quietly:",
      shot: "Empty field at dusk, one light on, your kid stops walking.",
      clip: "clips/m4_setup.mp4", credit: "new clips of the same characters",
      q: "\"I think I might want to quit.\" Your first words?",
      // Order and answer C from KSNN's notes of 2026-11-19; C has its own clip (calm nod, a yawn, home hand in hand).
      a: [
        { t: "\"Tell me more. What's stopped being fun?\"", type: "supporter", iq: 8, clip: "clips/m4_b.mp4", quip: "That's a home run. No coaching required." },
        { t: "\"After everything we've paid for?\"", type: "rage", also: "overly", iq: -8, clip: "clips/m4_a.mp4", quip: "The invoice is talking. And it wants a refund." },
        { t: "\"Don't make a rushed decision. Sleep on it.\"", type: "balance", also: "mellow", iq: 6, clip: "clips/m4_c.mp4", quip: "Smart call. Nobody makes big decisions after an 8 to 0." },
        { t: "\"I'll talk to the coach. We'll fix this by Monday.\"", clip: "clips/m4_e.mp4", type: "overly", iq: -6,
          stamp: { label: "OVERRULED", sub: "HE DIDN'T ASK", cls: "yellow" }, quip: "Whoa, Coach Mom. He asked for ears, not a task force." },
        { t: "\"Whatever you choose, I'm still your biggest fan.\"", type: "cheerleader", iq: 6, clip: "clips/m4_d.mp4", quip: "No uniform needed. You're already on their team." }
      ]
    },
    {
      id: "ride", time: "4:35 PM", title: "The Ride Home", where: "After the game", tone: "dusk",
      setup: "On the last drive, your son missed the open receiver. The ride home is a bit awkward.",
      shot: "Dad drives one-handed, replaying the play. In the back seat, his son stares out the window.",
      clip: "clips/ride.mp4", still: "stills/ride.jpg", ambience: "car",
      q: "He's waiting to see what you'll say. You...",
      a: [
        { t: "Go through the last drive, play by play.", clip: "clips/ride_a.mp4", type: "carcoach", iq: -8, focus: [33, 47, 1.5],
          stamp: { label: "POST-GAME SHOW", sub: "NOBODY ASKED", cls: "red" }, quip: "Welcome to the car. Today's analyst has no mute button." },
        { t: "Rant about the ref, the coach and the other team's parents.", clip: "clips/ride_b.mp4", type: "rage", also: "carcoach", iq: -6, focus: [50, 33, 1.3],
          stamp: { label: "FLAG ON THE PLAY", sub: "UNSPORTSMANLIKE", cls: "red" }, quip: "Three complaints, one car ride. What a special team." },
        { t: "\"Tacos or burgers? Your call.\"", clip: "clips/ride_c.mp4", type: "balance", iq: 8, focus: [50, 33, 1.3],
          stamp: { label: "GOOD CALL", sub: "TACOS", cls: "green" }, quip: "Tacos. And he's smiling." },
        { t: "\"I loved watching you out there. Want to talk about it, or nah?\"", clip: "clips/ride_d.mp4", type: "supporter", also: "grateful", iq: 8, focus: [50, 33, 1.3],
          stamp: { label: "SAFE ZONE", sub: "NO PRESSURE", cls: "green" }, quip: "Perfect answer. And 'nah' is a complete sentence." },
        { t: "Remain silent. Surely, the problem will go away.", clip: "clips/ride_e.mp4", type: "mellow", iq: -4, focus: [64, 20, 1.6],
          stamp: { label: "RADIO SILENCE", sub: "AWKWARD", cls: "yellow" }, quip: "Now he's wondering how disappointed you are in him." }
      ]
    },
    {
      id: "coach", time: "6:10 PM", title: "The Yelling Coach", where: "Tuesday practice", tone: "day",
      setup: "The coach has been on your son for ten minutes. Now he's yelling in his face, while your son just takes it.",
      shot: "The coach yells up into your son's face. You're at the fence.",
      clip: "clips/coach.mp4", still: "stills/coach.jpg", ambience: "morning", frame: [50, 50],
      q: "Your son looks over at you. What do you do?",
      a: [
        { t: "Hop the fence and get in the coach's face.", clip: "clips/coach_a.mp4", type: "rage", iq: -6, focus: [31, 27, 1.5],
          stamp: { label: "EJECTED", sub: "TWO-MAN SHOW", cls: "red" }, quip: "Congratulations. Now the kid has two coaches to worry about." },
        { t: "Film it. This is going online tonight.", clip: "clips/coach_b.mp4", type: "phone", also: "overly", iq: -4, focus: [45, 28, 1.35],
          stamp: { label: "GONE VIRAL", sub: "10K VIEWS", cls: "yellow" }, quip: "Ten thousand views by morning. He still has practice tomorrow." },
        { t: "Catch his eye, nod, and talk with him right after practice.", clip: "clips/coach_c.mp4", type: "supporter", iq: 8, focus: [78, 24, 1.5],
          stamp: { label: "I SEE YOU", sub: "STANDING TALL", cls: "green" }, quip: "That little nod said, 'I've got you.'" },
        { t: "\"Coaches yell. It builds character.\"", clip: "clips/coach_d.mp4", type: "mellow", iq: -4, focus: [80, 25, 1.5],
          stamp: { label: "LOOKED AWAY", sub: "WARNING", cls: "yellow" }, quip: "He looked over for a reason." },
        { t: "Talk to the other parents tonight and take it to the league together.", clip: "clips/coach_e.mp4", type: "teamplayer", also: "overly", iq: 6, focus: [80, 24, 1.5],
          stamp: { label: "TEAM MOVE", sub: "ASSIST", cls: "green" }, quip: "A team effort. For once, the adults are acting like a team." }
      ]
    },
    {
      id: "skating", time: "5:10 AM", title: "The Price of the Dream", where: "Practice before Sunrise", tone: "morning",
      setup: "The coach just handed you next season's plan: private lessons, two competitions out of state, a new costume. The total cost is more than your car.",
      shot: "A dark rink at dawn. Your daughter, already in skates, waits for your answer.",
      clip: "clips/skating.mp4", still: "stills/skating.jpg", ambience: "rink",
      q: "\"Coach thinks I can make regionals!\" She's waiting for your answer. You...",
      a: [
        { t: "Book all of it, plus a choreographer.", clip: "clips/skating_a.mp4", type: "overly", also: "cheerleader", iq: -6, focus: [78, 52, 1.6],
          stamp: { label: "ALL IN", sub: "MAXED OUT", cls: "yellow" }, quip: "Dream big. Credit card, brace for impact." },
        { t: "\"Fine. But no more two-footed landings.\"", clip: "clips/skating_b.mp4", type: "carcoach", iq: -6, focus: [40, 52, 1.7],
          stamp: { label: "PRESSURE", sub: "WARNING", cls: "red" }, quip: "Every jump now comes with a financial performance review." },
        { t: "Sit down with the coach and plan what you can really afford.", clip: "clips/skating_c.mp4", type: "balance", also: "supporter", iq: 8, focus: [45, 42, 1.2],
          stamp: { label: "GAME PLAN", sub: "SMART", cls: "green" }, quip: "A realistic plan beats a triple axel on your credit card." },
        { t: "Hug her first. \"Whatever we decide, I love watching you skate.\"", clip: "clips/skating_d.mp4", type: "grateful", also: "supporter", iq: 8, focus: [57, 45, 1.4],
          stamp: { label: "BIG PICTURE", sub: "NICE", cls: "green" }, quip: "She'll remember the hug longer than the scores." },
        { t: "\"It's just skating. Let's see how you feel in the spring.\"", clip: "clips/skating_e.mp4", type: "mellow", iq: -2, focus: [40, 51, 1.55],
          stamp: { label: "PUNTED", sub: "LATER", cls: "yellow" }, quip: "Spring? She asked for an answer, not a weather forecast." }
      ]
    },
    {
      // Reworked 2026-11-12 at Jay's request: the injury worry. The "Who Do You Trust?" version is saved in m1_script.md.
      id: "skate", time: "11:20 AM", title: "One More Try", where: "Saturday at the skate park", tone: "day",
      setup: "All morning your daughter has been trying to drop in on the big bowl. Last month a boy broke his arm here. On her last try, she slams hard.",
      shot: "The bowl. She sits up holding her wrist, grabs her board and looks up at you.",
      clip: "clips/skate.mp4", still: "stills/skate.jpg", ambience: "crowd",
      q: "\"I almost had it. One more?\" She wants one more try. You...",
      a: [
        { t: "\"That's it, no more skateboarding. It's too dangerous.\"", clip: "clips/skate_a.mp4", type: "overly", iq: -6, focus: [37, 42, 1.6],
          stamp: { label: "GROUNDED", sub: "BANNED", cls: "yellow" }, quip: "Safe today. Next year she skates where you can't see her." },
        { t: "\"You leaned back. Shake it off and commit this time.\"", clip: "clips/skate_b.mp4", type: "carcoach", iq: -6, focus: [42, 56, 1.7],
          stamp: { label: "PLAY THROUGH IT", sub: "WARNING", cls: "red" }, quip: "Maybe check the wrist before giving the next TED Talk." },
        { t: "Check her wrist first. If it's fine, wrist guards on and one more on the small bowl.", clip: "clips/skate_c.mp4", type: "balance", also: "supporter", iq: 8, focus: [38, 50, 1.45],
          stamp: { label: "SMART SEND", sub: "SMART", cls: "green" }, quip: "Smart call: safety gear, smaller bowl, bigger confidence." },
        { t: "Ask the older skaters to show her how to fall safely.", clip: "clips/skate_d.mp4", type: "teamplayer", also: "supporter", iq: 8, focus: [66, 30, 1.6],
          stamp: { label: "LEARN TO FALL", sub: "SMART", cls: "green" }, quip: "Learn to fall first. Gravity is undefeated." },
        { t: "\"YOU'VE GOT THIS! SEND IT!\"", clip: "clips/skate_e.mp4", type: "cheerleader", iq: 2, focus: [37, 33, 1.8],
          stamp: { label: "SEND IT", sub: "ALL HEART", cls: "green" }, quip: "Love the enthusiasm. Less hype, more helmet." }
      ]
    },
    // <m2-scenes> written by ksnn-genkit/m2/build_m2_kit.py from m2_data.py: edit there, then run the builder.
    {
      id: "trust", time: "8:40 AM", title: "Who Do You Trust?", where: "Saturday at the driving range", tone: "morning",
      setup: "Your daughter just hit her first real drive at the driving range. A guy walks over: she's got talent, and he does \"pro coaching.\" $120 an hour, cash.",
      shot: "Her drive soars down the range. A golf instructor in a visor steps up to her mom with a business card: \"She's a natural! Private lessons, one-twenty an hour.\" She looks at her mom.",
      clip: "clips/trust.mp4", still: "stills/trust.jpg", ambience: "morning",
      q: "She's looking at you. You...",
      a: [
        { t: "Book him three days a week and start looking for sponsors.", type: "overly", iq: -6, clip: "clips/trust_a.mp4",
          stamp: { label: "SIGNED", sub: "NO QUESTIONS", cls: "yellow" }, quip: "You never asked who he is. She'll be with him every Saturday." },
        { t: "Scream \"THAT'S MY GIRL!\" so the whole range hears it.", type: "cheerleader", iq: 6, clip: "clips/trust_b.mp4",
          stamp: { label: "HYPE", sub: "ALL HEART", cls: "green" }, quip: "Every golfer on the range knows her name now." },
        { t: "Ask the range pros which coaches and junior programs they trust.", type: "teamplayer", also: "supporter", iq: 8, clip: "clips/trust_c.mp4",
          stamp: { label: "LOCAL KNOWLEDGE", sub: "SMART", cls: "green" }, quip: "They point you to a free junior clinic on Sundays." },
        { t: "Point out her grip was off. Then ask about his rates.", type: "carcoach", also: "overly", iq: -6, clip: "clips/trust_d.mp4",
          stamp: { label: "INSTANT REPLAY", sub: "WARNING", cls: "red" }, quip: "She hit her first real drive. You reviewed the grip." },
        { t: "\"Golf's supposed to be fun.\" Thanks, but no thanks.", type: "mellow", also: "balance", iq: 2, clip: "clips/trust_e.mp4",
          stamp: { label: "NO PRESSURE", sub: "CHILL", cls: "green" }, quip: "She's a little bummed, but the range is still her happy place." }
      ]
    },
    {
      id: "bench", time: "7:30 PM", title: "Bench Time", where: "League semifinal", tone: "day",
      setup: "Last set. Your daughter hasn't played a single point. The sponsor's kid hasn't left the court.",
      shot: "The last rally ends and the team celebrates. On the bench, the girl in a clean jersey claps along, then looks up at her moms.",
      clip: "clips/bench.mp4", still: "stills/bench.jpg", ambience: "crowd",
      q: "Final whistle. You...",
      a: [
        { t: "Catch the coach in the parking lot. You have notes.", type: "overly", also: "rage", iq: -8, clip: "clips/bench_a.mp4",
          stamp: { label: "PRESSER", sub: "PARKING LOT", cls: "red" }, quip: "The coach now takes the long way to his car." },
        { t: "Send a long paragraph to the team group chat.", type: "phone", also: "rage", iq: -6, clip: "clips/bench_b.mp4",
          stamp: { label: "SENT", sub: "LONG PARAGRAPH", cls: "red" }, quip: "Seen by 14. Liked by nobody." },
        { t: "Ask her how she feels before you say a word.", type: "supporter", iq: 8, clip: "clips/bench_c.mp4",
          stamp: { label: "LISTENER", sub: "EARS ON", cls: "green" }, quip: "She was mad. Now she's mad and heard." },
        { t: "Tell her you saw her cheering every point from the bench.", type: "teamplayer", also: "cheerleader", iq: 6, clip: "clips/bench_d.mp4",
          stamp: { label: "BENCH MVP", sub: "NOTICED", cls: "green" }, quip: "Loudest kid on the bench. You noticed." },
        { t: "Shrug it off. Ice cream fixes most things.", type: "mellow", also: "balance", iq: 2, clip: "clips/bench_e.mp4",
          stamp: { label: "CHILL", sub: "SOFT SERVE", cls: "yellow" }, quip: "It fixes a lot. Maybe ask her, too." }
      ]
    },
    {
      id: "badcall", time: "6:52 PM", title: "The Bad Call", where: "Rec league final", tone: "day",
      setup: "Tie game, three seconds left. The ref calls a foul on your son that nobody else saw. The bleachers explode.",
      shot: "The whistle, the foul signal, the bleachers erupt. The boy throws his hands up and looks straight at his dad.",
      clip: "clips/badcall.mp4", still: "stills/badcall.jpg", ambience: "crowd",
      q: "Everybody's on their feet. You...",
      a: [
        { t: "Tell the ref exactly what you think. Loudly.", type: "rage", iq: -8, clip: "clips/badcall_a.mp4",
          stamp: { label: "TECHNICAL", sub: "T'D UP", cls: "red" }, quip: "The ref heard. So did your son." },
        { t: "Check the replay on your phone. Twice.", type: "phone", iq: -4, clip: "clips/badcall_b.mp4",
          stamp: { label: "BUFFERING", sub: "STILL LOADING", cls: "yellow" }, quip: "They shot the free throws while you were buffering." },
        { t: "Start a chant for your team to drown out the boos.", type: "cheerleader", iq: 6, clip: "clips/badcall_c.mp4",
          stamp: { label: "CROWD WORK", sub: "LOUD AND PROUD", cls: "green" }, quip: "Your whole side joins in. Even the bench looks up." },
        { t: "Calm down the dad screaming next to you.", type: "teamplayer", iq: 8, clip: "clips/badcall_d.mp4",
          stamp: { label: "PEACEKEEPER", sub: "ASSIST", cls: "green" }, quip: "One less grown-up yelling. The kids notice." },
        { t: "Shrug. Bad calls happen, and there's pizza after.", type: "mellow", also: "balance", iq: 4, clip: "clips/badcall_e.mp4",
          stamp: { label: "UNBOTHERED", sub: "PIZZA AFTER", cls: "green" }, quip: "Unbothered. Pizza's still on." }
      ]
    },
    {
      id: "eyesup", time: "10:15 AM", title: "Eyes Up", where: "Saturday soccer", tone: "morning",
      setup: "Your daughter just scored her first goal ever. Before anyone can reach her, she turns to the stands to find you.",
      shot: "The ball rolls in. She throws her arms up, spins away from her teammates and searches the sideline for her mom.",
      clip: "clips/eyesup.mp4", still: "stills/eyesup.jpg", ambience: "crowd",
      q: "Where are you?",
      a: [
        { t: "On my feet, screaming her name.", type: "cheerleader", iq: 8, clip: "clips/eyesup_a.mp4",
          stamp: { label: "FIRST GOAL", sub: "SHE FOUND YOU", cls: "green" }, quip: "She found you in half a second." },
        { t: "Looking away. Her little brother needs a snack right now.", type: "overly", iq: -8, clip: "clips/eyesup_b.mp4",
          stamp: { label: "MISSED IT", sub: "SNACK BREAK", cls: "red" }, quip: "She waved. Then she stopped waving." },
        { t: "Filming it, so the whole family sees it tonight.", type: "phone", also: "grateful", iq: -2, clip: "clips/eyesup_c.mp4",
          stamp: { label: "ON FILM", sub: "ROLLING", cls: "yellow" }, quip: "Great footage. She was looking for your face, not your phone." },
        { t: "Already yelling at her to get back on defense.", type: "carcoach", also: "rage", iq: -6, clip: "clips/eyesup_d.mp4",
          stamp: { label: "COACH MODE", sub: "GET BACK", cls: "red" }, quip: "She's eight. It was her first goal." },
        { t: "Clapping, eyes on her, hand on your heart.", type: "grateful", iq: 8, clip: "clips/eyesup_e.mp4",
          stamp: { label: "CAUGHT IT", sub: "EYES UP", cls: "green" }, quip: "She'll remember that look." }
      ]
    },
    {
      id: "tryouts", time: "8:05 PM", title: "The List", where: "Travel hockey tryouts", tone: "night",
      setup: "The travel team roster just went up online. You scroll it twice. Your grandson's name isn't there, and he's standing right next to you.",
      shot: "In the rink lobby, grandma scrolls the roster on her phone, then scrolls back up. Reading over her shoulder, the boy's face falls.",
      clip: "clips/tryouts.mp4", still: "stills/tryouts.jpg", ambience: "rink",
      q: "First thing you do?",
      a: [
        { t: "Email the club director before he even finds out.", type: "overly", also: "phone", iq: -6, clip: "clips/tryouts_a.mp4",
          stamp: { label: "ESCALATED", sub: "9:02 PM", cls: "yellow" }, quip: "Sent at 9:02. He found out at 9:03." },
        { t: "Tell him those coaches don't know what they're doing.", type: "rage", iq: -4, clip: "clips/tryouts_b.mp4",
          stamp: { label: "BLAME GAME", sub: "FOUL", cls: "red" }, quip: "Now he won't trust the next coach either." },
        { t: "Hug him first. Ask what he wants to do next.", type: "supporter", iq: 8, clip: "clips/tryouts_c.mp4",
          stamp: { label: "NEXT SEASON", sub: "HUG FIRST", cls: "green" }, quip: "He wants to try again next year. With you." },
        { t: "Rec league with his friends, and free Saturdays. Not bad.", type: "balance", also: "mellow", iq: 6, clip: "clips/tryouts_d.mp4",
          stamp: { label: "NEW PLAN", sub: "FREE SATURDAYS", cls: "green" }, quip: "Turns out free Saturdays are pretty great." },
        { t: "Thank the coaches for the tryout anyway.", type: "grateful", also: "teamplayer", iq: 4, clip: "clips/tryouts_e.mp4",
          stamp: { label: "CLASS ACT", sub: "THANK YOU", cls: "green" }, quip: "They remember families like yours. So does he." }
      ]
    },
    {
      id: "teeball", time: "9:30 AM", title: "Wrong Way", where: "Tee-ball, age five", tone: "morning",
      setup: "Your son finally hits the ball off the tee... and runs straight to third base. The whole crowd is yelling directions.",
      shot: "He whacks the ball, drops the bat and sprints the wrong way while the bleachers yell. He stomps on third and beams at his dads.",
      clip: "clips/teeball.mp4", still: "stills/teeball.jpg", ambience: "crowd",
      q: "He's standing on third, beaming. You...",
      a: [
        { t: "Yell \"FIRST BASE! THE OTHER WAY!\" with everybody else.", type: "rage", also: "carcoach", iq: -4, clip: "clips/teeball_a.mp4",
          stamp: { label: "WRONG WAY", sub: "CROWD NOISE", cls: "red" }, quip: "He's five. He heard twenty adults and chose third." },
        { t: "Cheer like he just hit a grand slam.", type: "cheerleader", iq: 6, clip: "clips/teeball_b.mp4",
          stamp: { label: "GRAND SLAM", sub: "TECHNICALLY NO", cls: "green" }, quip: "Wrong base. Right reaction." },
        { t: "Laugh, wave, and show him first base after the inning.", type: "supporter", also: "balance", iq: 8, clip: "clips/teeball_c.mp4",
          stamp: { label: "SAFE", sub: "AT THIRD", cls: "green" }, quip: "He'll find first base next time. He found you this time." },
        { t: "Sign him up for a base-running clinic tonight.", type: "overly", iq: -6, clip: "clips/teeball_d.mp4",
          stamp: { label: "CLINIC BOOKED", sub: "AGE FIVE", cls: "yellow" }, quip: "Base-running clinic at five. He just wanted the snack." },
        { t: "You missed it. You were taking a photo of the team snacks.", type: "phone", iq: -4, clip: "clips/teeball_e.mp4",
          stamp: { label: "SNACK CAM", sub: "MISSED IT", cls: "yellow" }, quip: "Great snack photo. The best play of the season happened behind it." }
      ]
    },
    {
      id: "xc", time: "11:10 AM", title: "The DQ", where: "First cross-country meet", tone: "day",
      setup: "Your daughter crosses the line first in her first cross-country race. Then an official walks over: disqualified, she cut inside a flag. She doesn't know yet.",
      shot: "Out of breath, she waves at her mom with a huge smile. Behind her, the official's hand stays up.",
      clip: "clips/xc.mp4", still: "stills/xc.jpg", ambience: "crowd",
      q: "She's waving at you from the finish chute. You...",
      a: [
        { t: "March to the officials' tent with the rulebook open on your phone.", type: "overly", also: "rage", iq: -6, clip: "clips/xc_a.mp4",
          stamp: { label: "APPEAL", sub: "DENIED", cls: "yellow" }, quip: "The ruling stands. Your speech gets its own heat." },
        { t: "Wave back big. Talk about the flag later, away from the course.", type: "supporter", iq: 8, clip: "clips/xc_b.mp4",
          stamp: { label: "BIG WAVE", sub: "TALK LATER", cls: "green" }, quip: "She got her moment. The flag can wait till lunch." },
        { t: "Yell \"YOU CUT THE FLAG!\" across the finish area.", type: "carcoach", also: "rage", iq: -6, clip: "clips/xc_c.mp4",
          stamp: { label: "BREAKING NEWS", sub: "WHOLE FINISH AREA", cls: "red" }, quip: "Breaking news, delivered across the whole finish area." },
        { t: "Thank the official. Volunteers make the meet happen.", type: "grateful", also: "teamplayer", iq: 6, clip: "clips/xc_d.mp4",
          stamp: { label: "THANK YOU", sub: "VOLUNTEERS", cls: "green" }, quip: "She sees you thank the official. Lesson learned, no lecture." },
        { t: "Shrug. It's a kids' race, not the Olympics.", type: "mellow", iq: -2, clip: "clips/xc_e.mp4",
          stamp: { label: "NO BIG DEAL", sub: "SHRUG", cls: "yellow" }, quip: "True. She still needs someone to tell her before she sees the board." }
      ]
    },
    {
      id: "gym", time: "4:55 PM", title: "Twenty Hours a Week", where: "Outside the gym", tone: "dusk",
      setup: "Twenty hours a week. Your daughter used to love gymnastics. Tonight, on the bench outside the gym, she's crying and won't go in.",
      shot: "On the bench outside the gym, in her team jacket, she hugs her gym bag and wipes her eyes: \"I don't want to go in.\"",
      clip: "clips/gym.mp4", still: "stills/gym.jpg",
      q: "\"I don't want to go in.\" Practice starts in five minutes. You...",
      a: [
        { t: "\"Tears are part of it. Champions push through.\"", type: "carcoach", iq: -6, clip: "clips/gym_a.mp4",
          stamp: { label: "PUSH THROUGH", sub: "WARNING", cls: "red" }, quip: "Pep talk received. Joy not found." },
        { t: "Skip practice. Get smoothies and ask what's going on.", type: "balance", also: "supporter", iq: 8, clip: "clips/gym_b.mp4",
          stamp: { label: "TIMEOUT", sub: "SMOOTHIE TALK", cls: "green" }, quip: "Twenty hours a week, and one smoothie got the real answer." },
        { t: "Let her skip, no questions. You'll figure it out later.", type: "mellow", iq: -2, clip: "clips/gym_c.mp4",
          stamp: { label: "SKIPPED", sub: "NO QUESTIONS", cls: "yellow" }, quip: "Skipped. The reason is still sitting on that bench." },
        { t: "Sit close and hug her. \"I love you more than any medal.\"", type: "grateful", also: "supporter", iq: 8, clip: "clips/gym_d.mp4",
          stamp: { label: "BIG PICTURE", sub: "NO MEDAL NEEDED", cls: "green" }, quip: "No medal for this one. It's the one she'll keep." },
        { t: "\"You can do hard things! Go show 'em!\"", type: "cheerleader", iq: 2, clip: "clips/gym_e.mp4",
          stamp: { label: "GO GET 'EM", sub: "WRONG MOMENT", cls: "yellow" }, quip: "Big energy, wrong moment. She needed quiet." }
      ]
    },
    {
      id: "wrestling", time: "8:20 PM", title: "Making Weight", where: "Night before weigh-ins", tone: "night",
      setup: "Weigh-ins are tomorrow. Your son is two pounds over and wants to skip dinner and run in a sweatsuit tonight.",
      shot: "He steps off the scale, laces his running shoes by the door and pulls his hood tight: \"Two pounds. I'll run it off.\"",
      clip: "clips/wrestling.mp4", still: "stills/wrestling.jpg",
      q: "\"Two pounds. I'll run it off.\" You...",
      a: [
        { t: "Help him plan it: sauna, spit cup, no water till morning.", type: "overly", also: "carcoach", iq: -8, clip: "clips/wrestling_a.mp4",
          stamp: { label: "CUT PLAN", sub: "DANGER", cls: "red" }, quip: "That's not a plan. That's a trip to urgent care." },
        { t: "\"Eat dinner. Wrestle up a weight class if you have to.\"", type: "balance", also: "supporter", iq: 8, clip: "clips/wrestling_b.mp4",
          stamp: { label: "FUEL UP", sub: "HEALTH FIRST", cls: "green" }, quip: "He's fed, he's fine, and he wrestles tomorrow either way." },
        { t: "Text his coach and ask what's safe.", type: "teamplayer", also: "balance", iq: 6, clip: "clips/wrestling_c.mp4",
          stamp: { label: "ASK THE COACH", sub: "SMART", cls: "green" }, quip: "Turns out the coach has a rule: nobody cuts like that." },
        { t: "Shrug and go back to the game on TV.", type: "mellow", iq: -4, clip: "clips/wrestling_d.mp4",
          stamp: { label: "NOT MY MATCH", sub: "SHRUG", cls: "yellow" }, quip: "He's running laps in a sweatsuit. You're watching overtime." },
        { t: "Run the laps with him, cheering every step.", type: "cheerleader", iq: -2, clip: "clips/wrestling_e.mp4",
          stamp: { label: "TEAM SPIRIT", sub: "WRONG RACE", cls: "yellow" }, quip: "Great energy. Wrong race." }
      ]
    },
    {
      id: "allstars", time: "5:40 PM", title: "All-Stars", where: "After practice", tone: "dusk",
      setup: "All-star picks just came out. Your daughter's best friend made it. Your daughter didn't.",
      shot: "Her best friend squeals and hugs her. She smiles stiffly, walks to her mom by the car and shrugs: \"It's fine.\"",
      clip: "clips/allstars.mp4", still: "stills/allstars.jpg", ambience: "morning",
      q: "\"It's fine.\" It's not fine. You...",
      a: [
        { t: "\"That coach plays favorites. Everybody knows it.\"", type: "rage", iq: -6, clip: "clips/allstars_a.mp4",
          stamp: { label: "FAVORITES", sub: "FOUL BALL", cls: "red" }, quip: "Now she's mad at the coach. And a little at her best friend." },
        { t: "\"Let's text your friend congrats together.\"", type: "teamplayer", also: "grateful", iq: 8, clip: "clips/allstars_b.mp4",
          stamp: { label: "TEAMMATE", sub: "CLASSY", cls: "green" }, quip: "Hardest text she'll send all year. Classiest, too." },
        { t: "\"Want to hit some extra balls this weekend? Only if you want.\"", type: "supporter", also: "balance", iq: 6, clip: "clips/allstars_c.mp4",
          stamp: { label: "YOUR CALL", sub: "NO PRESSURE", cls: "green" }, quip: "She said yes. Then she picked the pizza." },
        { t: "Post a long comment on the league's page about \"politics.\"", type: "phone", also: "rage", iq: -6, clip: "clips/allstars_d.mp4",
          stamp: { label: "POSTED", sub: "40 REPLIES", cls: "red" }, quip: "Forty replies by bedtime. Zero all-star spots." },
        { t: "\"I'm proud of your whole season. Every game.\"", type: "grateful", iq: 8, clip: "clips/allstars_e.mp4",
          stamp: { label: "PROUD", sub: "EVERY GAME", cls: "green" }, quip: "She rolled her eyes. Then she smiled at the window." }
      ]
    },
    {
      id: "latehit", time: "3:20 PM", title: "Late Hit", where: "Lacrosse, third quarter", tone: "day",
      setup: "A kid on the other team hits your son late and hard. No flag. He's slow to get up.",
      shot: "A late hit, no flag. The boy gets up slowly, fixes his helmet and looks toward his dad in the stands.",
      clip: "clips/latehit.mp4", still: "stills/latehit.jpg", ambience: "crowd",
      q: "He's up, looking at the stands. You...",
      a: [
        { t: "Yell at the ref, the kid and the kid's parents, in that order.", type: "rage", iq: -8, clip: "clips/latehit_a.mp4",
          stamp: { label: "HAT TRICK", sub: "OF YELLING", cls: "red" }, quip: "Three targets. Zero penalties. One embarrassed son." },
        { t: "Thumbs up from the stands. \"You okay?\" Wait for his nod.", type: "supporter", iq: 8, clip: "clips/latehit_b.mp4",
          stamp: { label: "CHECK-IN", sub: "THUMBS UP", cls: "green" }, quip: "Thumbs up back. The game goes on, and so does he." },
        { t: "Ask the trainer to check him, even if he says he's fine.", type: "balance", also: "supporter", iq: 8, clip: "clips/latehit_c.mp4",
          stamp: { label: "SAFETY FIRST", sub: "SMART", cls: "green" }, quip: "Better safe than sorry. The trainer agrees." },
        { t: "Start filming in case it happens again.", type: "phone", also: "overly", iq: -4, clip: "clips/latehit_d.mp4",
          stamp: { label: "RECORDING", sub: "EVIDENCE", cls: "yellow" }, quip: "You got great footage. Nobody else did anything." },
        { t: "Tell him at the next break to hit that kid back.", type: "carcoach", also: "rage", iq: -8, clip: "clips/latehit_e.mp4",
          stamp: { label: "PAYBACK", sub: "PENALTY", cls: "red" }, quip: "That's not coaching. That's a penalty with extra steps." }
      ]
    },
    {
      id: "linecall", time: "1:45 PM", title: "The Line Call", where: "Junior tournament", tone: "day",
      setup: "Kids call their own lines. Match point: your daughter calls a ball out. From your seat, it was clearly in.",
      shot: "The ball lands on the line. \"Out!\" The other girl turns and looks straight up at the mom.",
      clip: "clips/linecall.mp4", still: "stills/linecall.jpg", ambience: "morning",
      q: "The other girl looks right at you. You...",
      a: [
        { t: "Stay quiet. Her call, her match.", type: "mellow", iq: -4, clip: "clips/linecall_a.mp4",
          stamp: { label: "NO COMMENT", sub: "LOOKED AWAY", cls: "yellow" }, quip: "Quiet now. Loud in her head on the ride home." },
        { t: "After the match, tell her what you saw, just the two of you.", type: "supporter", also: "balance", iq: 8, clip: "clips/linecall_b.mp4",
          stamp: { label: "STRAIGHT TALK", sub: "JUST US", cls: "green" }, quip: "Hard talk. Good talk. She says sorry to the other girl." },
        { t: "Tell the other girl's parents their daughter played a great match.", type: "grateful", also: "teamplayer", iq: 6, clip: "clips/linecall_c.mp4",
          stamp: { label: "RESPECT", sub: "BOTH SIDES", cls: "green" }, quip: "Class in the stands. Both families noticed." },
        { t: "Call out: \"Sweetie, that was in. Give her the point.\"", type: "teamplayer", also: "overly", iq: 4, clip: "clips/linecall_d.mp4",
          stamp: { label: "FAIR PLAY", sub: "OUT LOUD", cls: "yellow" }, quip: "Point replayed. Respect on both sides. Her cheeks are red." },
        { t: "Rush down and tell the tournament official yourself.", type: "overly", iq: -2, clip: "clips/linecall_e.mp4",
          stamp: { label: "STEPPED IN", sub: "OVERSTEP", cls: "yellow" }, quip: "Honest. Also: her match, her call, and now your scene." }
      ]
    },
    {
      id: "secondplace", time: "2:30 PM", title: "Personal Best", where: "Track meet, 400 meters", tone: "day",
      setup: "Your son runs his best time ever and finishes second. He's jumping up and down.",
      shot: "Past the finish line he stares at the clock, then jumps up and down and jogs to his dad at the fence, beaming.",
      clip: "clips/secondplace.mp4", still: "stills/secondplace.jpg", ambience: "crowd",
      q: "He runs over to you. You...",
      a: [
        { t: "\"Great time! But you went out way too slow.\"", type: "carcoach", iq: -6, clip: "clips/secondplace_a.mp4",
          stamp: { label: "SPLITS", sub: "NOBODY ASKED", cls: "red" }, quip: "He came over with a PR. He left with homework." },
        { t: "Hug him: \"Best time ever! I'm so proud of you!\"", type: "cheerleader", also: "grateful", iq: 8, clip: "clips/secondplace_b.mp4",
          stamp: { label: "PERSONAL BEST", sub: "PROUD DAD", cls: "green" }, quip: "Personal best, personally celebrated." },
        { t: "Pull up the winner's splits on your phone.", type: "phone", also: "carcoach", iq: -4, clip: "clips/secondplace_c.mp4",
          stamp: { label: "SCOUTING", sub: "PHONE OUT", cls: "yellow" }, quip: "He's still celebrating. You're scouting the competition." },
        { t: "Go find the kid who won and congratulate him too.", type: "teamplayer", iq: 6, clip: "clips/secondplace_d.mp4",
          stamp: { label: "GOOD SPORT", sub: "RESPECT", cls: "green" }, quip: "Your son jogs over to shake his hand, too." },
        { t: "\"Second, huh? Ice cream either way.\"", type: "mellow", also: "balance", iq: 2, clip: "clips/secondplace_e.mp4",
          stamp: { label: "SOFT SERVE", sub: "SECOND IS FINE", cls: "yellow" }, quip: "Ice cream's good. \"Best time ever\" would've been better." }
      ]
    },
    {
      id: "thefall", time: "4:10 PM", title: "The Fall", where: "Cheer regionals", tone: "day",
      setup: "Your daughter is the flyer, and she falls during the big stunt. Her team still takes third. She won't look at anyone.",
      shot: "The routine ends. The flyer walks off the mat with her head down, holding back tears, toward her mom in her wheelchair.",
      clip: "clips/thefall.mp4", still: "stills/thefall.jpg", ambience: "crowd",
      q: "She walks off the mat toward you. You...",
      a: [
        { t: "\"Third with a fall. Imagine first without it!\"", type: "carcoach", iq: -4, clip: "clips/thefall_a.mp4",
          stamp: { label: "THE MATH", sub: "BAD TIMING", cls: "red" }, quip: "The math checks out. The timing doesn't." },
        { t: "Wrap her in a hug and say nothing for a while.", type: "supporter", also: "grateful", iq: 8, clip: "clips/thefall_b.mp4",
          stamp: { label: "HUG FIRST", sub: "WORDS LATER", cls: "green" }, quip: "The hug said everything. She'll talk when she's ready." },
        { t: "Lead the whole parent section in a cheer for the team.", type: "cheerleader", also: "teamplayer", iq: 4, clip: "clips/thefall_c.mp4",
          stamp: { label: "HYPE SQUAD", sub: "LOUD", cls: "green" }, quip: "Third place never sounded so loud. She cracks a smile." },
        { t: "Ice pack, pajamas, movie night. Practice can wait till Monday.", type: "balance", also: "mellow", iq: 6, clip: "clips/thefall_d.mp4",
          stamp: { label: "REST DAY", sub: "MOVIE NIGHT", cls: "green" }, quip: "Ice pack, popcorn, rest. She's back on the mat Monday." },
        { t: "Thank her teammates for catching her.", type: "grateful", also: "teamplayer", iq: 8, clip: "clips/thefall_e.mp4",
          stamp: { label: "GOOD CATCH", sub: "BASES", cls: "green" }, quip: "Her bases got a thank-you. They'll catch her again." }
      ]
    },
    {
      id: "fence", time: "5:10 PM", title: "At the Fence", where: "Youth baseball, after the semifinal", tone: "dusk", group: "conflict",
      setup: "Your team just lost the semifinal. At the fence, another dad is screaming in his son's face. The boy is shaking, and you're standing right there.",
      shot: "After the loss, a dad leans over the dugout fence and yells at his son, who wipes his eyes. His teammate, right next to him, turns and looks at his own dad.",
      clip: "clips/fence.mp4", still: "stills/fence.jpg", ambience: "crowd",
      q: "Your son is looking at you. You...",
      a: [
        { t: "Get in his face. See how he likes it.", type: "rage", iq: -8, clip: "clips/fence_a.mp4",
          stamp: { label: "ROUND TWO", sub: "TWO DADS", cls: "red" }, quip: "Now two grown men are yelling. Both boys stare at the dirt." },
        { t: "Step in calmly: \"Hey, coach wants the boys. Give him a minute.\"", type: "teamplayer", also: "supporter", iq: 8, clip: "clips/fence_b.mp4",
          stamp: { label: "TIMEOUT", sub: "COOLED DOWN", cls: "green" }, quip: "He stopped mid-sentence. The boy got a minute to breathe." },
        { t: "Film it. Everyone should see this.", type: "phone", also: "overly", iq: -6, clip: "clips/fence_c.mp4",
          stamp: { label: "RECORDING", sub: "NOT HELPING", cls: "red" }, quip: "Great footage. Nobody helped the boy." },
        { t: "Look away. Not your kid, not your business.", type: "mellow", iq: -4, clip: "clips/fence_d.mp4",
          stamp: { label: "LOOKED AWAY", sub: "NOT MY KID", cls: "yellow" }, quip: "Not your kid. But your kid watched you look away." },
        { t: "Once he's gone, tell the boy: \"Tough game. You played hard.\"", type: "supporter", also: "teamplayer", iq: 6, clip: "clips/fence_e.mp4",
          stamp: { label: "KIND WORDS", sub: "RIGHT ON TIME", cls: "green" }, quip: "One kind grown-up after a bad day. He'll remember who it was." }
      ]
    },
    {
      id: "shove", time: "11:20 AM", title: "The Shove", where: "Youth football, second quarter", tone: "day", group: "conflict",
      setup: "Two dads behind you have argued since kickoff. Now they're up, chest to chest, and one shoves the other. The ref stops the game.",
      shot: "The argument behind her turns into a shove. The whistle blows, the game stops, and her son takes off his helmet and looks up at his mom.",
      clip: "clips/shove.mp4", still: "stills/shove.jpg", ambience: "crowd",
      q: "Every kid on the field is staring at the stands. You...",
      a: [
        { t: "Jump in and pick a side. Red hoodie started it.", type: "rage", also: "overly", iq: -8, clip: "clips/shove_a.mp4",
          stamp: { label: "PILE ON", sub: "THREE NOW", cls: "red" }, quip: "Now it's three grown-ups. The kids are still waiting." },
        { t: "Yell to your son: \"Eyes on the field! Not your problem!\"", type: "carcoach", iq: -4, clip: "clips/shove_b.mp4",
          stamp: { label: "EYES FRONT", sub: "COACH MODE", cls: "yellow" }, quip: "He's ten. The scariest thing here is in the stands." },
        { t: "Get the league official up here, and get the kids' game going again.", type: "teamplayer", also: "balance", iq: 8, clip: "clips/shove_c.mp4",
          stamp: { label: "CALLED IT IN", sub: "GAME ON", cls: "green" }, quip: "Two dads went to the parking lot. The kids got their game back." },
        { t: "Start a cheer for the kids. Drown them out.", type: "cheerleader", also: "teamplayer", iq: 4, clip: "clips/shove_d.mp4",
          stamp: { label: "DROWN IT OUT", sub: "LOUDER", cls: "green" }, quip: "Nobody can hear the dads anymore. The kids hear you." },
        { t: "Catch your son's eye. Calm smile, thumbs-up: keep playing.", type: "balance", also: "mellow", iq: 6, clip: "clips/shove_e.mp4",
          stamp: { label: "STEADY", sub: "EYES ON HIM", cls: "green" }, quip: "Two grown-ups lost it. He saw that you didn't." }
      ]
    },
    {
      id: "belttest", time: "10:45 AM", title: "Belt Test", where: "Karate belt test", tone: "day",
      setup: "Your son, 7, gets halfway through his form, forgets the next move and freezes in front of everyone.",
      shot: "Mid-form he stops, eyes wide, lower lip trembling, and looks over at his mom.",
      clip: "clips/belttest.mp4", still: "stills/belttest.jpg",
      q: "He looks at you, about to cry. You...",
      a: [
        { t: "Mouth the next move and act it out from your seat.", type: "overly", also: "carcoach", iq: -4, clip: "clips/belttest_a.mp4",
          stamp: { label: "PARENT FORM", sub: "JUDGES SAW", cls: "yellow" }, quip: "Helpful? Sure. The judges saw your whole form, too." },
        { t: "Give him a calm nod and a big breath, like you practiced.", type: "supporter", iq: 8, clip: "clips/belttest_b.mp4",
          stamp: { label: "DEEP BREATH", sub: "STEADY", cls: "green" }, quip: "One breath. He remembers the next move." },
        { t: "Film it for grandma. You can always retake it.", type: "phone", iq: -2, clip: "clips/belttest_c.mp4",
          stamp: { label: "FOR GRANDMA", sub: "ROLLING", cls: "yellow" }, quip: "Grandma gets the video. He wanted your face." },
        { t: "Smile. Pass or retest, it's pizza night.", type: "balance", also: "mellow", iq: 6, clip: "clips/belttest_d.mp4",
          stamp: { label: "PIZZA NIGHT", sub: "NO PRESSURE", cls: "green" }, quip: "Pass or retest, pizza's on. He relaxes and finishes." },
        { t: "Thumbs up and a proud smile. It's his first test.", type: "grateful", also: "cheerleader", iq: 6, clip: "clips/belttest_e.mp4",
          stamp: { label: "THUMBS UP", sub: "FIRST TEST", cls: "green" }, quip: "White belt or yellow, he'll remember that thumbs-up." }
      ]
    },
    {
      id: "tenth", time: "2:15 PM", title: "One Tenth", where: "Gymnastics meet, beam scores", tone: "day", group: "conflict",
      setup: "Your daughter's beam score beats her daughter's by one tenth. The other mom storms over and gets right in your face: your girl \"wobbled,\" and \"everyone saw it.\"",
      shot: "The scores go up. Another mom storms over in the stands and points a finger inches from her face. Down on the floor, both girls look up at their moms.",
      clip: "clips/tenth.mp4", still: "stills/tenth.jpg", ambience: "crowd",
      q: "Both girls are watching from the floor. You...",
      a: [
        { t: "Stand up and give it right back. Louder.", type: "rage", iq: -8, clip: "clips/tenth_a.mp4",
          stamp: { label: "REMATCH", sub: "IN THE STANDS", cls: "red" }, quip: "Two moms, one scoreboard, zero winners." },
        { t: "Ignore her and call down to your daughter: \"Arms up on the landing!\"", type: "carcoach", iq: -4, clip: "clips/tenth_b.mp4",
          stamp: { label: "ARMS UP", sub: "NOT NOW", cls: "yellow" }, quip: "She wasn't thinking about landings. She was watching you." },
        { t: "Cheer for BOTH girls so the whole gym hears it.", type: "cheerleader", iq: 4, clip: "clips/tenth_c.mp4",
          stamp: { label: "BOTH GIRLS", sub: "LOUD AND PROUD", cls: "green" }, quip: "Two girls, one big cheer. Even the judges smiled." },
        { t: "Smile: \"Your daughter was beautiful on beam. They both were.\"", type: "grateful", also: "mellow", iq: 8, clip: "clips/tenth_d.mp4",
          stamp: { label: "HIGH BEAM", sub: "CLASS ACT", cls: "green" }, quip: "You took the high beam. She had nothing left to say." },
        { t: "Ask the coach to settle it with her, away from the girls.", type: "teamplayer", iq: 6, clip: "clips/tenth_e.mp4",
          stamp: { label: "COACH'S CALL", sub: "NOT HERE", cls: "green" }, quip: "Settled in the hallway. The girls went back to stretching." }
      ]
    },
    {
      id: "groupchat", time: "11:40 PM", title: "The Group Chat", where: "The team group chat", tone: "night",
      setup: "The team parent group chat explodes: someone thinks the coach's son gets too many minutes. Everyone wants your take.",
      shot: "In bed, lit by her buzzing phone, she scrolls with rising eyebrows while her husband snores.",
      clip: "clips/groupchat.mp4", still: "stills/groupchat.jpg",
      q: "47 unread messages. You...",
      a: [
        { t: "Reply with a color-coded spreadsheet of everyone's minutes.", type: "overly", also: "phone", iq: -6, clip: "clips/groupchat_a.mp4",
          stamp: { label: "SPREADSHEET", sub: "COLOR-CODED", cls: "yellow" }, quip: "Color-coded and unanswerable. The coach just left the chat." },
        { t: "Pile on with a voice message. A long one.", type: "rage", also: "phone", iq: -6, clip: "clips/groupchat_b.mp4",
          stamp: { label: "VOICE MEMO", sub: "4 MINUTES", cls: "red" }, quip: "Four minutes of voice memo. Zero minutes of playing time." },
        { t: "Mute the chat and go to sleep.", type: "mellow", also: "balance", iq: 2, clip: "clips/groupchat_c.mp4",
          stamp: { label: "MUTED", sub: "GOOD NIGHT", cls: "yellow" }, quip: "Peaceful night. By morning, someone forwarded it all to the coach." },
        { t: "Suggest the parents talk to the coach in person, calmly.", type: "teamplayer", iq: 8, clip: "clips/groupchat_d.mp4",
          stamp: { label: "IN PERSON", sub: "CALMLY", cls: "green" }, quip: "One calm meeting, and the chat finally goes quiet." },
        { t: "Post one line: \"Thanks, Coach, for giving up every Saturday.\"", type: "grateful", also: "teamplayer", iq: 6, clip: "clips/groupchat_e.mp4",
          stamp: { label: "THANKS, COACH", sub: "ONE LINE", cls: "green" }, quip: "One thank-you. Then three more. The chat calms down." }
      ]
    },
    {
      id: "dinner", time: "6:45 PM", title: "The One You Missed", where: "Family dinner", tone: "dusk",
      setup: "You missed today's game for work. At dinner, your son can't stop talking about his first goal.",
      shot: "Still in his jersey, he acts out the goal with a dinner roll around the table, \"And then BOOM! Top corner!\", then looks at his dad.",
      clip: "clips/dinner.mp4", still: "stills/dinner.jpg",
      q: "\"And then BOOM! Top corner!\" You...",
      a: [
        { t: "Ask why he didn't pass instead.", type: "carcoach", iq: -6, clip: "clips/dinner_a.mp4",
          stamp: { label: "FILM REVIEW", sub: "AT DINNER", cls: "red" }, quip: "First goal ever, and it got a film review." },
        { t: "Put your fork down and listen to the whole story. Twice.", type: "grateful", also: "cheerleader", iq: 8, clip: "clips/dinner_b.mp4",
          stamp: { label: "ENCORE", sub: "TELL IT AGAIN", cls: "green" }, quip: "The second telling was even better. The goal got bigger." },
        { t: "Check your work email under the table.", type: "phone", iq: -8, clip: "clips/dinner_c.mp4",
          stamp: { label: "INBOX", sub: "UNDER THE TABLE", cls: "red" }, quip: "He saw the glow. The story's over." },
        { t: "Jump up and celebrate like you were there.", type: "cheerleader", iq: 6, clip: "clips/dinner_d.mp4",
          stamp: { label: "GOOOAL!", sub: "LIVING ROOM", cls: "green" }, quip: "Living room goal celebration. The neighbors heard it." },
        { t: "\"Next Saturday, I'll be there.\" Then actually block it off.", type: "balance", iq: 6, clip: "clips/dinner_e.mp4",
          stamp: { label: "SAVE THE DATE", sub: "FRONT ROW", cls: "green" }, quip: "Calendar blocked. Front row next Saturday." }
      ]
    },
    // </m2-scenes>
  ],

  // Used when the shot clock runs out on a moment without its own timeoutPick. `quip` is the line at the bottom.
  timeout: { type: "phone", iq: -4, quip: "Time's Up!" },

  // The email screen before the result: an email shows the result, "No thanks" opens KSNN's
  // article for the player's type. Placeholders (KSNN's home page) until KSNN sends the links.
  articles: {
    rage:        "https://ksnn.net/",
    phone:       "https://ksnn.net/",
    carcoach:    "https://ksnn.net/",
    overly:      "https://ksnn.net/",
    mellow:      "https://ksnn.net/",
    cheerleader: "https://ksnn.net/",
    supporter:   "https://ksnn.net/",
    balance:     "https://ksnn.net/",
    teamplayer:  "https://ksnn.net/",
    grateful:    "https://ksnn.net/"
  },

  // Where the email goes. Empty: nothing leaves the page (demo). Set `endpoint` to KSNN's form or
  // webhook URL. "json" posts {email, type, typeName, iq, band, mix, scenes, page, time};
  // "form" posts the same fields form-encoded, which suits mailing-list signup forms. `extra`
  // adds fixed fields (a list id, a tag). A failed post never blocks the result.
  email: { endpoint: "", format: "json", extra: {} },

  // Names and `desc` come from KSNN's two charts. `line` sits on the card; `tone` colors it.
  types: {
    rage:        { name: "The Rage Parent", tone: "bad",
                   line: "You bring the energy. All of it. To everyone.",
                   desc: "Loud, intense and always “coaching” from the sidelines. Criticizes refs, coaches and other parents. Turns every game into a drama.",
                   plus: "Nobody cares about the game more than you do.", watch: "Your kid can hear you. So can the next field.",
                   reveal: { clip: "clip.mp4", seg: [0, 13.65] } },   // her whole clip, looped and muted behind the card
    phone:       { name: "The Phone Zone Parent", tone: "bad",
                   line: "You've attended every game, in the legal sense.",
                   desc: "More focused on their phone than the game. Scrolling, texting, posting and missing every moment that really matters.",
                   plus: "You show up, week after week, and that counts.", watch: "They look for you after a good play." },
    carcoach:    { name: "The Car Coach", tone: "bad",
                   line: "The post-game analysis is mandatory and has no exit.",
                   desc: "Replays every play, missed opportunity and “what if” on the ride home. A coach in the car, too, usually with a little extra analysis.",
                   plus: "You really do know the game.", watch: "The ride home is the part they remember." },
    overly:      { name: "The Overly Involved Parent", tone: "bad",
                   line: "You have a spreadsheet for the snack schedule. And a backup.",
                   desc: "Schedules, organizes, fundraises, communicates, coordinates and never misses a detail. It's all about being “the best parent”, and sometimes it's just too much.",
                   plus: "Nothing falls through the cracks with you around.", watch: "Sometimes they just need you in the stands." },
    mellow:      { name: "The Mellow Parent", tone: "mid",
                   line: "It's a game, not a recruiting event, and you act like it.",
                   desc: "Shows up, supports and cheers, but keeps it positive and low-key. They know it's just a game, not a college recruiting event. They're there for the journey, not just the scoreboard.",
                   plus: "Your calm keeps the whole sideline calm.", watch: "Low-key is great, until something needs your voice." },
    cheerleader: { name: "The Cheerleader", tone: "good",
                   line: "Positive. Loud. Inspiring!",
                   desc: "Brings the energy, cheers the loudest and believes in their child, no matter the score. They lift everyone up, on and off the field.",
                   plus: "You make the whole team feel seen.", watch: "Sometimes they just need you quiet and close." },
    supporter:   { name: "The Supporter", tone: "good",
                   line: "Present. Patient. Powerful.",
                   desc: "Shows up, listens, encourages and believes in their child, through the wins, the losses and the tough days. They're a steady source of strength.",
                   plus: "Your kid plays with less fear because of you.", watch: "Tell them out loud. They can't read your calm." },
    balance:     { name: "The Balance Builder", tone: "good",
                   line: "Balanced. Real. Smart.",
                   desc: "Knows sports are important, but also keeps life in balance. They encourage rest, school, friends and family, because they know it's a bigger picture.",
                   plus: "Your kid gets to be a whole person.", watch: "Check in sometimes. They may want more than you think." },
    teamplayer:  { name: "The Team Player", tone: "good",
                   line: "Respectful. Helpful. Game focused.",
                   desc: "Supports not just their own child, but the whole team. They respect coaches, other parents and rival teams. They know it's about the kids, not just their own.",
                   plus: "You make the team better without touching the ball.", watch: "Your own kid still wants your eyes on them." },
    grateful:    { name: "The Grateful Parent", tone: "good",
                   line: "Thankful. Positive. Present.",
                   desc: "Sees the big picture. They appreciate the coaches, the opportunities, the community and most of all, the chance to watch their child grow.",
                   plus: "Your kid will remember how you made it feel.", watch: "It's OK to admit when a Saturday was rough." }
  },

  bands: [
    { min: 118, label: "Hall of Fame" },
    { min: 100, label: "Starting Lineup" },
    { min: 84,  label: "Second String" },
    { min: 0,   label: "Red Card" }
  ]
};

// <honest-mode> written by ksnn-genkit/m2/honest_mode/honest_v2.py: edit honest_v2_data.py there, then run it.
// Honest Mode: every answer as a confession (KSNN's notes of 2026-12-08 applied), in content order (a..e);
// the engine shuffles them on screen. clip: null = that reaction is being redone, the answer plays stamp + quip.
(function (G) {
  const H = {"walkback": [{"t": "Full therapist mode: \"Tell me more. What's stopped being fun?\""},
    {"t": "\"After everything we've paid for?\" This money doesn't grow on trees."},
    {"t": "The typical stall: \"Don't make a rushed decision. Sleep on it.\""},
    {"t": "\"I'll talk to the coach. We'll fix this by Monday.\" Email sent."},
    {"t": "Sappy moment: \"Whatever you choose, I'm still your biggest fan.\""}],"ride": [{"t": "Full replay of the last drive, play by play. I can't help it."},
    {"t": "Rant about the ref, the coach, and the parents. Cheaper than therapy."},
    {"t": "Chicken out and change the subject: \"Tacos or burgers? Your call.\""},
    {"t": "\"I loved watching you out there. Want to talk about it, or nah?\" Please say nah."},
    {"t": "Say nothing. If nobody brings it up, it didn't happen."}],"coach": [{"t": "Over the fence and in the coach's face. My knees will regret it."},
    {"t": "Lights, camera, action! This is going online tonight."},
    {"t": "Catch his eye, nod, and save the talk for after practice. Better late than never."},
    {"t": "Say that \"Coaches yell. It builds character.\" It built mine… I think?"},
    {"t": "Rally the troops, aka parents, tonight and take it to the league. It's going down."}],"skating": [{"t": "Book all of it, plus a choreographer. PB&J sandwiches till spring. Whoopee. 😐"},
    {"t": "\"Fine. But no more two-footed landings.\" I'm paying, so I'm judging."},
    {"t": "Coach, calculator, reality check: plan what we can really afford."},
    {"t": "Hug her first to buy time.","type": "mellow","also": "supporter","iq": 2,"stamp": {"label": "BUYING TIME","sub": "HUG FIRST","cls": "yellow"},"quip": "A hug buys about ten seconds. The invoice is still on the floor."},
    {"t": "Punt: \"It's just skating. Let's see how you feel in the spring.\""}],"skate": [{"t": "My heart can't: \"That's it, no more skateboarding. It's too dangerous.\""},
    {"t": "Armchair pro: \"You leaned back. Shake it off and commit this time.\""},
    {"t": "Fun police: wrist check, wrist guards, one more on the small bowl."},
    {"t": "Ask the older skaters to teach her how to fall. They're better at it than me."},
    {"t": "Full hype man: \"YOU'VE GOT THIS! SEND IT!\""}],"trust": [{"t": "He said \"talent.\" Book him three days a week and call sponsors now."},
    {"t": "Can't help it: \"THAT'S MY GIRL!\" The whole range hears it."},
    {"t": "I trust nobody, so I grill the range pros about who they trust."},
    {"t": "Mention her grip was off. Then ask about discounts."},
    {"t": "\"Golf's supposed to be fun.\" Thanks, but no thanks. Also, $120?!"}],"bench": [{"t": "Catch the coach in the parking lot. I have notes. Numbered."},
    {"t": "Send a long paragraph to the team group chat. Drafted it during the last set."},
    {"t": "Bite my tongue and ask how she feels before I say a word."},
    {"t": "Tell her I saw her cheering every point. While quietly fuming."},
    {"t": "Shrug. Ice cream fixes most things."}],"badcall": [{"t": "Somebody has to tell the ref. Loudly. It's always me."},
    {"t": "Check the replay on my phone. Twice. I need proof."},
    {"t": "Start a chant to get back to the game. I was born for this."},
    {"t": "Calm down the dad screaming next to me. Mostly so I can hear."},
    {"t": "Shrug. Bad calls happen, and there's pizza after."}],"eyesup": [{"t": "On my feet, screaming her name. Voice gone. Worth it."},
    {"t": "Looking away. Her little brother needed a snack right then. (He could have waited.)","type": "overly","iq": -8,"stamp": {"label": "MISSED IT","sub": "SNACK BREAK","cls": "red"},"quip": "She waved. Then she stopped waving."},
    {"t": "Filming it so the family sees it tonight. And maybe for the likes."},
    {"t": "Already yelling at her to get back on defense. Someone has to think ahead."},
    {"t": "Clapping, eyes on her, hand on my heart. Total sap."}],"tryouts": [{"t": "Email the club director before he even finds out. Subject: URGENT."},
    {"t": "Tell him those coaches don't know what they're doing. Probably true."},
    {"t": "Hug him so he can't see your face, then ask what he wants to do next."},
    {"t": "Look disappointed while secretly relieved."},
    {"t": "Thank the coaches for the tryout anyway. Through gritted teeth."}],"teeball": [{"t": "Yell \"FIRST BASE! THE OTHER WAY!\" with everybody else. Peer pressure."},
    {"t": "Cheer like he just hit a grand slam. To you, he did."},
    {"t": "Laugh, wave, and show him first base after the inning. He's five."},
    {"t": "Base-running clinic, signed up tonight. He's five. We're behind."},
    {"t": "Missed it. I was taking a photo of the team snacks. Very cute snacks."}],"xc": [{"t": "Off to the officials' tent with the rulebook open on my phone."},
    {"t": "Wave back big. The flag talk can wait. Coward or genius?"},
    {"t": "Yell \"YOU CUT THE FLAG!\" across the finish area. Honesty first."},
    {"t": "Thank the official. Volunteers make the meet. Also, I'm a suck-up."},
    {"t": "Shrug. It's a kids' race, not the Olympics."}],"gym": [{"t": "\"Tears are part of it. Champions push through.\" I saw it on a poster."},
    {"t": "Skip practice, get smoothies, ask what's going on. I needed a smoothie too."},
    {"t": "Let her skip, no questions. We'll figure it out."},
    {"t": "Sit close, hug her, go full Hallmark Channel. \"I love you more than any medal.\""},
    {"t": "Motivational speaker mode: \"You can do hard things! Go show 'em!\""}],"wrestling": [{"t": "I've got a plan: sauna, spit cup, no water till morning."},
    {"t": "\"Eat dinner. Wrestle up a weight class if you have to.\" I made lasagna."},
    {"t": "Text his coach and ask what's safe. I'm not googling it."},
    {"t": "Shrug and go back to the game on TV. It's overtime."},
    {"t": "Run the laps with him, cheering every step. I need it more than he does."}],"allstars": [{"t": "Say it out loud: \"That coach plays favorites. Everybody knows it.\""},
    {"t": "Big ask: \"Let's text your friend congrats together.\""},
    {"t": "Ask her, \"Want to hit some extra balls this weekend? Only if you want.\" I want to."},
    {"t": "Leave a long comment on the league social media about \"politics.\" In quotes."},
    {"t": "Go soft: \"I'm proud of your whole season. Every game.\""}],"latehit": [{"t": "Yell at the ref, the kid and the kid's parents, in that order. Efficient."},
    {"t": "Thumbs up, ask him \"You okay?\" and hold your breath till he nods."},
    {"t": "Make the trainer check him, even if he says he's fine. He'll be mortified."},
    {"t": "Start filming in case it happens again. Evidence."},
    {"t": "At the next break, tell him to hit that kid back. Old school."}],"linecall": [{"t": "Stay quiet. Her call, her match. And I want the win."},
    {"t": "Wait till after the match, then tell her what I saw. Coward's timing."},
    {"t": "Tell the other girl's parents she played a great match. Guilt does that."},
    {"t": "Call out: \"Sweetie, that was in. Give her the point.\" She'll forgive me someday."},
    {"t": "Rush down to the tournament official myself. Justice can't wait."}],"secondplace": [{"t": "Tell him, \"Great time! But you went out way too slow.\" I timed every split."},
    {"t": "Squeeze him too hard: \"Best time ever! I'm so proud of you!\""},
    {"t": "Pull up the winner's splits on my phone. Know thy enemy."},
    {"t": "Go congratulate the kid who won, too. And scope him out."},
    {"t": "Tell him, \"If you promise to do better next time, we'll get ice cream today.\"","type": "carcoach","also": "overly","iq": -4,"stamp": {"label": "TERMS APPLY","sub": "ICE CREAM DEAL","cls": "red"},"quip": "He ran his best time ever and got a contract. With a sprinkles clause."}],"thefall": [{"t": "Do the math out loud: \"Third with a fall. Imagine first without it!\""},
    {"t": "Hug her and say nothing. No idea what to say anyway."},
    {"t": "Lead the whole parent section in a cheer for the team. Distraction works."},
    {"t": "Ice pack, pajamas, movie night. Practice can wait till Monday. So can I."},
    {"t": "Scold her teammates for dropping her. \"That's my baby!!!\"","type": "rage","also": "overly","iq": -6,"stamp": {"label": "MAMA BEAR","sub": "WRONG TARGET","cls": "red"},"quip": "The teammates were already crying. Now they're scared too."}],"fence": [{"t": "Get in the other dad's face. See how he likes it. It's been a long day."},
    {"t": "Lie to break it up. \"Hey, coach wants the boys. Give him a minute.\""},
    {"t": "Film it. Everyone should see this."},
    {"t": "Look away. Not my kid, not my business. Nice shoes, though."},
    {"t": "Wait till he's gone, then tell the boy: \"Tough game. You played hard.\""}],"shove": [{"t": "Jump in and pick a side. Red hoodie started it. I saw everything."},
    {"t": "Yell to your son, \"Eyes on the field, not your problem!\""},
    {"t": "Get the league official up here and the kids' game back on. Not my fight."},
    {"t": "Start a cheer for the kids. Drown them out. You've got lungs, use them."},
    {"t": "Catch your son's eye, calm smile, thumbs up. While screaming inside."}],"belttest": [{"t": "Mouth the next move and act it out from your seat. You know the whole routine."},
    {"t": "Help him relax and focus. \"Wax on, wax off.\""},
    {"t": "Film it for grandma. We can always retake it, right?"},
    {"t": "Smile. Pass or retest, it's pizza night. Already ordered."},
    {"t": "Thumbs up and a proud smile. His first test. I'm melting."}],"tenth": [{"t": "Stand up and give it right back. Louder. She started it."},
    {"t": "Ignore her and call down: \"Arms up on the landing!\" Coaching is how I cope."},
    {"t": "Cheer for BOTH girls so the whole gym hears it. Petty? Loud."},
    {"t": "Kill her with kindness: \"Your daughter was beautiful on beam. They both were.\""},
    {"t": "Pass her off to the judges, away from the girls. Not your job.","stamp": {"label": "JUDGES' CALL","sub": "NOT HERE","cls": "green"}}],"groupchat": [{"t": "Reply with a color-coded spreadsheet of everyone's minutes. But who's counting?"},
    {"t": "Pile on with a voice message. A long one, you had things to say."},
    {"t": "Mute the chat and go to sleep. Best call all week."},
    {"t": "Suggest we talk to the coach in person, so you never have to read 47 messages again."},
    {"t": "Reply one line: \"Thanks, Coach, for giving up every Saturday.\" Mic drop."}],"dinner": [{"t": "Ask why he didn't pass instead. Old habits."},
    {"t": "Fork down, hear the whole story. Twice. Dinner gets cold. Worth it."},
    {"t": "Check my work email under the table. He won't notice. (He notices.)"},
    {"t": "Jump up and celebrate like I was there. The dog is confused."},
    {"t": "Tell him, \"Next Saturday I'll be there, and this time it's on my calendar. I swear.\""}]};
  const CARD = {"xc": {"q": "She's waving at you from the finish line. You..."}, "belttest": {"setup": "Your 7-year-old son gets halfway through his form, forgets the next move and freezes in front of everyone."}, "tenth": {"setup": "Your daughter's beam score beats another girl's score. The other mom storms over and gets right in your face, claiming your girl \"wobbled,\" and \"everyone saw it.\""}};
  for (const m of G.moments) {
    (H[m.id] || []).forEach((o, k) => { const a = m.a[k]; if (!a) return; Object.assign(a, o); if (o.clip === null) delete a.clip; });
    if (CARD[m.id]) Object.assign(m, CARD[m.id]);
  }
})(window.GAME);
// </honest-mode>
