import { fact as f, sequence as o, sentence as s, measurement as n, groups as g } from "../year5Creative/shared.js";

// Beats are crotchet beats. Every sum below is worked out here, never typed.
const VALUES = [["a minim", 2], ["a crotchet", 1], ["a crotchet rest", 1], ["a minim rest", 2], ["paired quavers", 1], ["a quaver rest", 0.5], ["a quaver", 0.5]];
const beats = (parts) => parts.reduce((sum, [, b]) => sum + b, 0);
const names = (parts) => parts.map(([name]) => name).join(" and ");

/** "How many beats are missing from this part?" for 3/4 and 4/4, whole-beat answers only. */
const missing = [3, 4].flatMap((top) => [
  [VALUES[0]], [VALUES[3]], [VALUES[1], VALUES[2]], [VALUES[0], VALUES[5], VALUES[6]], [VALUES[4], VALUES[2]], [VALUES[3], VALUES[1]],
].filter((parts) => beats(parts) < top && Number.isInteger(top - beats(parts))).map((parts) => n(
  `Part 2 of a score in ${top}/4 has ${names(parts)} so far in one bar. How many crotchet beats are still missing?`,
  top - beats(parts), { maxDigits: 1 })));

const LETTERS = "CDEFGAB";
const stepUp = (from, by) => LETTERS[(LETTERS.indexOf(from) + by + 7) % 7];
/** "A melody moves by step. What comes next?" — letters worked out from the musical alphabet. */
const nextByStep = [["C", 1], ["E", 1], ["G", 1], ["A", -1], ["F", -1], ["B", -1]].map(([start, dir]) => {
  const tune = [0, 1, 2].map((k) => stepUp(start, k * dir));
  const answer = stepUp(start, 3 * dir);
  const wrong = [stepUp(start, 4 * dir), stepUp(start, 2 * dir)];
  return f(`A melody goes ${tune.join(", ")} and keeps moving ${dir > 0 ? "up" : "down"} by step. Which note comes next?`, answer, ...wrong);
});

export const rhythm = {
  "rhythms-in-four-parts": {
    rule: "A rhythm score can have up to four parts, one line above another, and all the parts play at the same time. Every part's bar holds the same number of beats, and rests count too: a semibreve rest can fill a whole bar, a minim rest lasts 2 beats, a crotchet rest 1 beat and a quaver rest half a beat.",
    hint: "Count each part on its own. Add the notes and the rests: every bar must match the time signature.",
    facts: [
      f("In a rhythm score with four parts, when are the parts played?", "All at the same time", "One after another", "Only when the top part rests"),
      f("What is a score?", "Music that shows all the parts together, one above another", "One player's own part, written out on its own page", "The words of a song"),
      f("In a score in 4/4, how many crotchet beats must every part have in each bar?", "Four", "Three", "It depends on the part"),
      f("How long is a minim rest?", "Two beats", "One beat", "Four beats"),
      f("How long is a quaver rest?", "Half a beat", "One whole beat", "Two whole beats"),
      f("How long is a semiquaver rest?", "A quarter of a beat", "Half a beat", "One beat"),
      f("Which rest sits on top of the middle line, like a hat?", "Minim rest", "Semibreve rest", "Crotchet rest"),
      f("Which rest hangs down from a line, like a hole?", "Semibreve rest", "Minim rest", "Quaver rest"),
      f("A part has a semibreve rest in a bar of 3/4. What does the player do?", "Rest for the whole bar", "Rest for four beats and play one", "Play one long note"),
      f("Why do players keep counting while their part rests?", "So they come back in at the right time", "So the rest sounds louder", "So they can skip the next bar of music"),
      f("What is an ensemble?", "A group of musicians playing together", "A very long note", "A sign that shows the end of a piece"),
      f("All four parts clap exactly the same rhythm together. What is this called?", "Unison", "A round", "A solo"),
      f("Which bar of Part 3 is played with bar 2 of Part 1?", "Bar 2, straight below it", "The last bar of Part 3", "The first bar of Part 3"),
      f("Which note lasts as long as a minim rest?", "A minim", "A crotchet", "A semibreve"),
      f("What is a rest?", "A silence with a set length", "A very quiet note", "A note that is held on"),
    ],
    sorts: [
      g("Sort these rests by how long they last.", ["One beat or more", "Less than one beat"], [["Semibreve rest", 0], ["Minim rest", 0], ["Crotchet rest", 0], ["Quaver rest", 1], ["Semiquaver rest", 1], ["A rest of half a beat", 1]]),
      g("Sort these bars of 4/4.", ["Full bar of 4 beats", "Not full yet"], [["Minim and minim rest", 0], ["Four crotchets", 0], ["Semibreve rest", 0], ["Minim and crotchet", 1], ["Three crotchet rests", 1], ["Crotchet and minim rest", 1]]),
      g("Sort these bars of 3/4.", ["Full bar of 3 beats", "Not full yet"], [["Minim and crotchet", 0], ["Three crotchets", 0], ["Crotchet rest and minim", 0], ["One minim", 1], ["Crotchet and paired quavers", 1], ["One crotchet rest", 1]]),
      g("Sort these rests by how they look.", ["Hangs below a line", "Sits on top of a line"], [["Semibreve rest", 0], ["Four-beat rest", 0], ["Whole-bar rest", 0], ["Minim rest", 1], ["Two-beat rest", 1], ["Half-bar rest in 4/4", 1]]),
      g("Sort these by how long they last.", ["Half a beat", "A quarter of a beat"], [["Quaver", 0], ["Quaver rest", 0], ["Half a crotchet", 0], ["Semiquaver", 1], ["Semiquaver rest", 1], ["Half a quaver", 1]]),
      g("Sort these silences.", ["Same as a minim rest", "Same as a crotchet rest"], [["Two crotchet rests", 0], ["Four quaver rests", 0], ["Two beats of silence", 0], ["Two quaver rests", 1], ["Four semiquaver rests", 1], ["One beat of silence", 1]]),
    ],
    structures: [
      o("Order these rests from the longest to the shortest.", ["Semibreve rest", "Minim rest", "Crotchet rest", "Quaver rest"]),
      o("Order these rests from the shortest to the longest.", ["Semiquaver rest", "Quaver rest", "Crotchet rest", "Minim rest"]),
      o("Order the steps for playing your part in a four-part score.", ["Find your own line", "Count in with the group", "Play and count your rests", "Stop together at the end"]),
      o("Order these bars of 4/4 by how many beats of sound they have, fewest first.", ["Semibreve rest", "Crotchet and three crotchet rests", "Minim and minim rest", "Four crotchets"]),
      s("Build a sentence about a score.", "In a score all the parts play at the same time."),
      s("Build a sentence about rests.", "A minim rest is two beats of silence."),
      s("Build a sentence about bars.", "Every part has the same number of beats in a bar."),
      g("Which statements are true?", ["True", "False"], [["A quaver rest is half a beat", 0], ["Parts in a score play together", 0], ["A semibreve rest can fill a whole bar", 0], ["A minim rest is four beats", 1], ["A crotchet rest makes a sound", 1], ["A quaver rest is two beats", 1]]),
      g("Sort these into the right part of a score.", ["Notes", "Rests"], [["Crotchet", 0], ["Minim", 0], ["Paired quavers", 0], ["Crotchet rest", 1], ["Minim rest", 1], ["Quaver rest", 1]]),
    ],
    enquiries: [
      ...missing,
      n("A four-part score in 3/4 is 4 bars long. How many crotchet beats does the piece last?", 12, { maxDigits: 2 }),
      n("A four-part score has 2 bars in each part. How many bars are written in the score altogether?", 8, { maxDigits: 1 }),
      n("Part 2 plays a minim and a minim rest in a bar of 4/4. For how many beats does Part 2 make a sound?", 2, { maxDigits: 1 }),
      f("Amir's part has a semibreve rest in bar 2. What does Amir do in bar 2?", "Stays silent for the whole bar", "Plays one long note for the whole bar", "Plays four quick notes"),
      f("Priya's part has 3 beats in a bar of 4/4. What is wrong?", "One beat is missing", "There is one beat too many", "Nothing is wrong"),
      f("Leo comes in a beat late after his rest. What should he do next time?", "Keep counting during the rest", "Play louder when he comes back in", "Skip the rest"),
      o("Order these one-bar parts from the fewest notes to the most notes.", ["A semibreve", "Two minims", "Four crotchets", "Four pairs of quavers"]),
      s("Build Zara's tip for a four-part score.", "Keep counting while your part rests."),
      g("Sort the bars in Leo's 4/4 part.", ["Full bar", "Needs more beats"], [["Two minim rests", 0], ["Minim rest and two crotchets", 0], ["Four pairs of quavers", 0], ["Minim rest and crotchet", 1], ["Two crotchets", 1], ["Quaver rest and minim", 1]]),
      o("Order these silences from the longest to the shortest.", ["Four-beat rest", "Two-beat rest", "One-beat rest", "Half-beat rest"]),
      o("Order Leo's bars of 4/4 by beats of sound, most first.", ["Four crotchets", "Three crotchets and a crotchet rest", "Minim and minim rest", "Semibreve rest"]),
      s("Build Mia's tip for rests.", "A rest still counts as a beat."),
      g("Sort Asha's bars of 2/4.", ["Full bar of 2 beats", "Not full yet"], [["Minim", 0], ["Two crotchets", 0], ["Crotchet and crotchet rest", 0], ["One crotchet", 1], ["Quaver rest and quaver", 1], ["Crotchet rest", 1]]),
    ],
  },

  syncopation: {
    rule: "In 4/4 the strong beats are 1 and 3, and beats 2 and 4 are weaker. Counting quavers as '1 and 2 and' shows the off-beats, halfway between the beats. Syncopation puts the accent on a weak beat or an off-beat, like the pattern quaver, crotchet, quaver.",
    hint: "Count '1 and 2 and 3 and 4 and'. A note that starts on an 'and' and is held over the next beat is syncopated.",
    facts: [
      f("What is syncopation?", "Accenting a weak beat or between the beats", "Playing every note at exactly the same loudness", "Slowing down at the end"),
      f("In 4/4, which beat is the strongest?", "Beat 1", "Beat 2", "Beat 4"),
      f("In 4/4, which two beats are usually strong?", "Beats 1 and 3", "Beats 2 and 4", "Beats 3 and 4"),
      f("In 4/4, which two beats are usually weak?", "Beats 2 and 4", "Beats 1 and 3", "Beats 1 and 2"),
      f("When we count quavers as '1 and 2 and', where does each 'and' fall?", "Halfway between two beats", "Exactly on the strong beats", "At the very end of the bar"),
      f("What is an off-beat?", "A note between the main beats", "A wrong note", "The first and strongest beat of a bar"),
      f("Which rhythm is a well-known syncopated pattern?", "Quaver, crotchet, quaver", "Four crotchets", "A semibreve"),
      f("What does an accent mark (>) above a note tell you?", "Play that note with extra stress", "Play that note very quietly and smoothly", "Leave that note out"),
      f("Which style is famous for its syncopated rhythms?", "Ragtime", "Gregorian chant", "A slow drone"),
      f("What do we call accents on beats 2 and 4 in pop and rock music?", "The backbeat", "The pulse", "The coda"),
      f("What is the pulse?", "The steady beat underneath the music", "The loudest note", "The highest note in the whole tune"),
      f("What does syncopation usually make a rhythm feel?", "Bouncy and off-beat", "Slow, still and calm", "Silent"),
      f("In the pattern quaver, crotchet, quaver starting on beat 1, when does the crotchet start?", "On the 'and' after beat 1", "On beat 2", "On beat 3, after a rest"),
      f("Which is the only strong beat in 3/4?", "Beat 1", "Beat 2", "Beat 3"),
      f("What happens to the pulse in syncopated music?", "It carries on steadily underneath", "It stops for the whole piece", "It gets faster each bar"),
    ],
    sorts: [
      g("Sort these beats.", ["Strong beat", "Weak beat"], [["Beat 1 in 4/4", 0], ["Beat 3 in 4/4", 0], ["Beat 1 in 3/4", 0], ["Beat 2 in 4/4", 1], ["Beat 4 in 4/4", 1], ["Beat 3 in 3/4", 1]]),
      g("Sort these counts.", ["On the beat", "Off the beat"], [["Counted 1", 0], ["Counted 2", 0], ["Counted 3", 0], ["The 'and' after 1", 1], ["The 'and' after 2", 1], ["The 'and' after 3", 1]]),
      g("Sort these rhythms.", ["Syncopated", "Not syncopated"], [["Quaver, crotchet, quaver", 0], ["Accents on every 'and'", 0], ["A long note starting between beats", 0], ["Four crotchets, accent on beat 1", 1], ["A steady march on every beat", 1], ["A semibreve on beat 1", 1]]),
      g("Sort these words.", ["About rhythm", "About pitch"], [["Syncopation", 0], ["Off-beat", 0], ["Accent", 0], ["Treble clef", 1], ["High and low", 1], ["Scale", 1]]),
      g("Sort these by how long they last.", ["One beat", "Two beats"], [["Paired quavers", 0], ["Crotchet", 0], ["Quaver rest and quaver", 0], ["Quaver, crotchet, quaver", 1], ["Minim", 1], ["Crotchet and crotchet rest", 1]]),
      g("Sort what a player does.", ["Stresses a weak beat", "Stresses a strong beat"], [["Claps loudly on beat 2", 0], ["Accents beat 4", 0], ["Stresses the 'and' after 3", 0], ["Claps loudly on beat 1", 1], ["Accents beat 3 in 4/4", 1], ["Stresses the first beat of each bar", 1]]),
    ],
    structures: [
      o("Order the counts in one bar of 4/4 counted in quavers.", ["1 and", "2 and", "3 and", "4 and"]),
      o("Order the notes of the pattern starting on beat 1.", ["Quaver on beat 1", "Crotchet on the 'and' of 1", "Quaver on the 'and' of 2", "Next note on beat 3"]),
      o("Order these from the shortest to the longest.", ["Semiquaver", "Quaver", "Crotchet", "Minim"]),
      s("Build a sentence about syncopation.", "Syncopation puts the accent off the beat."),
      s("Build a sentence about strong beats.", "In 4/4 beats one and three are strong.", { alternatives: ["In 4/4 beats three and one are strong."] }),
      s("Build a sentence about off-beats.", "An off-beat note falls between two beats."),
      g("Which statements are true?", ["True", "False"], [["Beat 1 is strong in 4/4", 0], ["An 'and' falls between beats", 0], ["Ragtime uses syncopation", 0], ["Beat 2 is the strongest in 4/4", 1], ["Syncopation means playing slower", 1], ["An accent means play quietly", 1]]),
      g("Sort the parts of the pattern quaver, crotchet, quaver.", ["Half a beat", "One beat"], [["The first quaver", 0], ["The last quaver", 0], ["A quaver rest", 0], ["The crotchet in the middle", 1], ["Paired quavers together", 1], ["A crotchet rest", 1]]),
      s("Build a sentence about the backbeat.", "The backbeat stresses beats two and four."),
    ],
    enquiries: [
      n("How many quavers are counted in one bar of 4/4?", 8, { maxDigits: 1 }),
      n("The pattern quaver, crotchet, quaver lasts how many crotchet beats?", 2, { maxDigits: 1 }),
      n("A bar of 4/4 has the pattern quaver, crotchet, quaver twice. How many notes is that?", 6, { maxDigits: 1 }),
      n("How many 'and' counts are there in one bar of 3/4 counted in quavers?", 3, { maxDigits: 1 }),
      f("Mia claps on every 'and'. What is she clapping?", "The off-beats", "The strong beats", "The rests"),
      f("Ben's drum part stresses beats 2 and 4. What is this called?", "A backbeat", "Ternary form", "A crescendo"),
      f("Jo's long note starts halfway through beat 1 and is held over beat 2. Why is it syncopated?", "It starts off the beat and is held", "It is very quiet", "It is written in the treble clef"),
      f("Ravi wants his tune to sound like ragtime. What should he add?", "Syncopated rhythms", "Only semibreves", "Long silences between notes"),
      o("Order Asha's counting from the start of the bar.", ["1", "and of 1", "2", "and of 2"]),
      s("Build Sam's tip for syncopation.", "Count in quavers to find the off-beats."),
      g("Sort Zara's claps in 4/4.", ["On a strong beat", "On a weak beat or off-beat"], [["Beat 1", 0], ["Beat 3", 0], ["The first beat of the bar", 0], ["Beat 2", 1], ["Beat 4", 1], ["The 'and' after 1", 1]]),
      n("In one bar of 4/4, how many strong beats are there usually?", 2, { maxDigits: 1 }),
      o("Order Jo's counts after beat 3.", ["3", "and of 3", "4", "and of 4"]),
      s("Build Leo's rule for the backbeat.", "Accent beats two and four for a backbeat.", { alternatives: ["Accent beats four and two for a backbeat.", "For a backbeat accent beats two and four."] }),
      g("Sort Priya's rhythms.", ["Often syncopated", "Not often syncopated"], [["Ragtime piano", 0], ["A funk bass line", 0], ["Accents on weak beats", 0], ["A steady march", 1], ["A slow drone", 1], ["A single held note", 1]]),
    ],
  },

  "reading-a-four-bar-phrase": {
    rule: "A phrase is a short musical idea, like a sentence. To read a four-bar phrase, check the clef and time signature, then name each note (lines E G B D F, spaces F A C E, Middle C below the stave) and its length. Moving to the next line or space is a step; jumping further is a leap.",
    hint: "Check the time signature first: four bars of 4/4 last 16 beats. Then read the notes from left to right.",
    facts: [
      f("What is a phrase in music?", "A short musical idea, like a sentence", "One single note held for a whole bar", "The name of a song"),
      f("What should you check first before reading a phrase?", "The clef and the time signature", "The last note", "The title only"),
      f("What does a double bar line at the end show?", "The end of the piece", "A rest of two beats", "Play louder"),
      f("What does a repeat sign tell you?", "Play that section again", "Stop playing at the end of the line", "Play an octave higher"),
      f("A melody moves from a line to the very next space. How does it move?", "By step", "By leap", "It does not move"),
      f("A melody jumps from the bottom line to the top line. How does it move?", "By leap", "By step", "It stays the same"),
      f("Which note is one step above E on the bottom line?", "F", "G", "D"),
      f("Which note is one step below C in the third space?", "B", "D", "A"),
      f("Which note sits on the second line of the treble stave?", "G", "E", "B"),
      f("Where is Middle C written on the treble stave?", "On a ledger line just below the stave", "On the top line", "In the middle space"),
      f("In C major, which note usually makes a phrase sound finished?", "C, the home note", "B, the note below it", "F"),
      f("What do the bar lines in a phrase show?", "Where each bar begins and ends", "Which notes are loud", "Where to breathe every time"),
      f("A note with an open head and a stem lasts how long?", "Two beats, it is a minim", "One beat, it is a crotchet", "Four beats, it is a semibreve"),
      f("A note with a filled-in head and a stem lasts how long?", "One beat, it is a crotchet", "Two beats, it is a minim", "Half a beat, it is a quaver"),
      f("What is a ledger line?", "A short extra line for notes above or below the stave", "A line that joins two bars together", "A line that shows a repeat"),
    ],
    sorts: [
      g("Sort these treble clef notes.", ["On a line", "In a space"], [["E on the bottom line", 0], ["G on the second line", 0], ["D on the fourth line", 0], ["F in the bottom space", 1], ["A in the second space", 1], ["C in the third space", 1]]),
      g("Sort these moves.", ["Step", "Leap"], [["C to D", 0], ["G to A", 0], ["F to E", 0], ["C to G", 1], ["E to C above", 1], ["D to A", 1]]),
      g("Sort these signs.", ["About rhythm", "About pitch"], [["Time signature", 0], ["Crotchet rest", 0], ["Bar line", 0], ["Treble clef", 1], ["Ledger line", 1], ["Note on the top line", 1]]),
      g("Sort these by how long they last.", ["One beat", "Two beats or more"], [["Crotchet", 0], ["Paired quavers", 0], ["Crotchet rest", 0], ["Minim", 1], ["Semibreve", 1], ["Minim rest", 1]]),
      g("Sort these phrase lengths.", ["16 crotchet beats", "12 crotchet beats"], [["Four bars of 4/4", 0], ["Sixteen crotchets", 0], ["Eight bars of 2/4", 0], ["Four bars of 3/4", 1], ["Six bars of 2/4", 1], ["Three bars of 4/4", 1]]),
      g("Sort these melodies.", ["Moves up", "Moves down"], [["C D E F", 0], ["E G B", 0], ["G A B C", 0], ["F E D C", 1], ["B G E", 1], ["C B A G", 1]]),
    ],
    structures: [
      o("Order the steps for reading a phrase.", ["Check the clef", "Read the time signature", "Name each note", "Play it bar by bar"]),
      o("Order these notes from the lowest to the highest.", ["Middle C", "D", "E", "F"]),
      o("Order these notes from the highest to the lowest.", ["F on the top line", "D on the fourth line", "B on the middle line", "G on the second line"]),
      o("Order the parts of a four-bar phrase.", ["Bar 1", "Bar 2", "Bar 3", "Bar 4 and the double bar line"]),
      s("Build a sentence about a phrase.", "A phrase is like a musical sentence."),
      s("Build a sentence about steps.", "A step moves to the very next note."),
      s("Build a sentence about the end.", "A double bar line shows the end."),
      g("Which statements are true?", ["True", "False"], [["Four bars of 4/4 last 16 beats", 0], ["The spaces spell FACE", 0], ["C to D is a step", 0], ["A repeat sign means stop", 1], ["C to G is a step", 1], ["A minim lasts one beat", 1]]),
      s("Build a sentence about leaps.", "A leap jumps over some notes."),
    ],
    enquiries: [
      ...nextByStep,
      n("How many crotchet beats are in a four-bar phrase in 4/4?", 16, { maxDigits: 2 }),
      n("How many crotchet beats are in a four-bar phrase in 3/4?", 12, { maxDigits: 2 }),
      n("A four-bar phrase in 2/4 has how many crotchet beats?", 8, { maxDigits: 1 }),
      n("A phrase has four bars. How many bar lines are there between the bars, not counting the end?", 3, { maxDigits: 1 }),
      f("Mia's phrase ends on C in C major. How does it sound?", "Finished, like coming home", "Unfinished, like a question", "Silent"),
      o("Order Ravi's notes as they climb by step from Middle C.", ["Middle C", "D", "E", "F"]),
      s("Build Asha's tip for reading.", "Check the time signature before you play."),
      g("Sort Jo's note moves.", ["Step", "Leap"], [["E to F", 0], ["A to B", 0], ["D to C", 0], ["E to B", 1], ["G to D above", 1], ["F to C above", 1]]),
      o("Order Mia's notes from the lowest to the highest.", ["Middle C", "E", "G", "A"]),
      s("Build Leo's tip for a phrase.", "Read the notes bar by bar."),
      g("Sort Priya's notes on the treble stave.", ["On a line", "In a space"], [["B on the middle line", 0], ["F on the top line", 0], ["G on the second line", 0], ["E in the top space", 1], ["C in the third space", 1], ["A in the second space", 1]]),
    ],
  },
};
