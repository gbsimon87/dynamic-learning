// Year 6 Music knowledge checks. Vocabulary and notation facts; no item depends on hearing a sound.
import { defineAssessmentBank } from "../../curriculumJourneyAuthoring.js";

export default defineAssessmentBank({ year: 6, subject: "music", quests: {
  "rhythm-and-reading": {
    "rhythms-in-four-parts": { objective: "Reads notes and rests in a four-part score (knowledge check, not a performance assessment).", items: [
      { q: "How many beats does a minim rest last?", n: 2, practice: 1, why: "A minim rest is a silence as long as a minim: two crotchet beats." },
      { q: "In a score, when are the parts played?", a: "All at the same time", d: ["One after another", "Only when the top part rests"], practice: 2, why: "The parts are written one above another because they sound together." },
      { q: "Mia's part in 4/4 has a minim and a minim rest. How many beats of sound does she make?", n: 2, say: "Mia's part in four four time has a minim and a minim rest. How many beats of sound does she make?", practice: 4, why: "The minim sounds for 2 beats and the rest is silent for 2 beats." },
      { q: "Put these rests in order from the shortest to the longest.", order: ["Quaver rest", "Crotchet rest", "Minim rest", "Semibreve rest"], practice: 3, why: "They last half, one, two and four beats." },
    ] },
    "syncopation": { objective: "Knows strong beats, off-beats and syncopation (knowledge check).", items: [
      { q: "What is syncopation?", a: "Accenting a weak beat or between the beats", d: ["Playing every note at the same loudness", "Slowing down at the end"], practice: 1, why: "Syncopation puts the stress where we do not expect it." },
      { q: "Sort these beats in 4/4.", sort: { bins: ["Strong beat", "Weak beat"], cards: [["Beat 1", "Strong beat"], ["Beat 3", "Strong beat"], ["Beat 2", "Weak beat"], ["Beat 4", "Weak beat"]] }, say: "Sort these beats in four four time.", practice: 2, why: "In 4/4 beats 1 and 3 are strong and beats 2 and 4 are weaker." },
      { q: "In a bar of 4/4 counted in quavers, how many quavers are there?", n: 8, say: "In a bar of four four time counted in quavers, how many quavers are there?", practice: 4, why: "Each of the 4 beats holds 2 quavers: 4 x 2 = 8." },
    ] },
    "reading-a-four-bar-phrase": { objective: "Reads note names, steps and leaps and counts the beats in a phrase (knowledge check).", items: [
      { q: "How many crotchet beats are in a four-bar phrase in 3/4?", n: 12, say: "How many crotchet beats are in a four bar phrase in three four time?", practice: 4, why: "4 bars x 3 beats = 12 beats." },
      { q: "A melody goes from C to D. How does it move?", a: "By step", d: ["By leap", "It does not move"], practice: 2, why: "C and D are neighbours, so the move is a step." },
      { q: "Put these notes in order from the lowest to the highest.", order: ["Middle C", "D", "E", "F"], practice: 3, why: "Notes climb through the musical alphabet from Middle C." },
    ] },
  },
  "pitch-and-harmony": {
    "the-pentatonic-scale": { objective: "Knows the notes of the C pentatonic scale (knowledge check).", items: [
      { q: "How many notes does a pentatonic scale have?", n: 5, practice: 1, why: "Penta means five." },
      { q: "Which notes make the C pentatonic scale?", a: "C D E G A", d: ["C D E F G", "C E G B D"], practice: 1, why: "It is the C major scale without F and B." },
      { q: "Sort these notes by whether they are in C pentatonic.", sort: { bins: ["In C pentatonic", "Not in C pentatonic"], cards: [["D", "In C pentatonic"], ["G", "In C pentatonic"], ["F", "Not in C pentatonic"], ["B", "Not in C pentatonic"]] }, practice: 2, why: "F and B are the two notes left out of C pentatonic." },
      { q: "How many crotchet beats are in 4 bars of 4/4?", n: 16, say: "How many crotchet beats are in four bars of four four time?", practice: 4, why: "4 bars x 4 beats = 16 beats, a 16-beat phrase." },
    ] },
    "major-and-minor-keys": { objective: "Knows G major, E minor and key signatures (knowledge check).", items: [
      { q: "How many sharps does G major have?", n: 1, practice: 1, why: "G major has one sharp, F sharp." },
      { q: "Which key shares its key signature with G major?", a: "E minor", d: ["G minor", "C minor"], practice: 2, why: "E minor has the same key signature as G major." },
      { q: "Sort these keys by their key signature.", sort: { bins: ["One sharp", "No sharps or flats"], cards: [["G major", "One sharp"], ["E minor", "One sharp"], ["C major", "No sharps or flats"], ["A minor", "No sharps or flats"]] }, practice: 3, why: "G major and E minor share one sharp; C major and A minor have none." },
    ] },
    "chords-and-bass-lines": { objective: "Knows triads, I IV V in C and bass lines (knowledge check).", items: [
      { q: "Which notes make the C major triad?", a: "C, E and G", d: ["C, D and E", "C, F and A"], practice: 1, why: "A triad is three notes built up from the root." },
      { q: "In the key of C, chords I, IV and V are which chords?", a: "C, F and G", d: ["C, D and E", "C, E and G"], practice: 2, why: "Chord I is built on C, chord IV on F and chord V on G." },
      { q: "A triad has 3 notes. Leo plays 4 triads. How many notes is that?", n: 12, practice: 4, why: "4 x 3 = 12 notes." },
      { q: "Put these in order by number of notes, fewest first.", order: ["A single bass note", "Two notes together", "A triad", "A four-note chord"], practice: 3, why: "They have one, two, three and four notes." },
    ] },
    "melody-and-accompaniment": { objective: "Tells melody from accompaniment and knows ensemble habits (knowledge check).", items: [
      { q: "What is the melody?", a: "The main tune", d: ["The steady beat only", "The quietest part"], practice: 1, why: "The melody is the tune you hum along to." },
      { q: "Sort these into melody and accompaniment.", sort: { bins: ["Melody", "Accompaniment"], cards: [["The sung tune", "Melody"], ["The recorder tune", "Melody"], ["Strummed chords", "Accompaniment"], ["A bass line", "Accompaniment"]] }, practice: 2, why: "The accompaniment supports the tune." },
      { q: "A quartet has 4 players and 2 play the melody. How many play the accompaniment?", n: 2, practice: 4, why: "4 - 2 = 2 players." },
    ] },
  },
  "composing-and-performing": {
    "repetition-and-contrast": { objective: "Knows binary, ternary and rondo forms (knowledge check).", items: [
      { q: "Which pattern is ternary form?", a: "A B A", d: ["A B", "A B A C A"], practice: 1, why: "Ternary has three sections and A returns." },
      { q: "How many times is section A played in A B A C A?", n: 3, practice: 2, why: "A is the first, third and fifth section." },
      { q: "Order the sections of a ternary piece.", order: ["Section A", "Section B", "Section A again", "The end"], practice: 3, why: "A, then a contrast, then A returns." },
    ] },
    "grooves-and-improvising": { objective: "Knows groove, ostinato, improvising and call and response (knowledge check).", items: [
      { q: "What is an ostinato?", a: "A short pattern repeated again and again", d: ["A tune that is never repeated", "A silent bar"], practice: 1, why: "An ostinato repeats; a riff is a similar idea." },
      { q: "Sort these into the groove and the improvised part.", sort: { bins: ["Groove", "Improvised part"], cards: [["Drum loop", "Groove"], ["Bass riff", "Groove"], ["A solo made up on the spot", "Improvised part"], ["A made-up answer phrase", "Improvised part"]] }, practice: 2, why: "The groove repeats; the improviser makes up new notes on top." },
      { q: "A leader plays 2 bars and the group answers with 2 bars. They do this 3 times. How many bars is that?", n: 12, practice: 4, why: "Each round is 4 bars and 3 x 4 = 12." },
    ] },
    "rounds-and-part-singing": { objective: "Knows how a round works and the four choir parts (knowledge check, not a singing assessment).", items: [
      { q: "What do all groups sing in a round?", a: "The same tune, starting at different times", d: ["Different tunes at the same time", "Only the beat"], practice: 1, why: "A round is one tune, started one group after another." },
      { q: "Put these choir parts in order from the highest to the lowest.", order: ["Soprano", "Alto", "Tenor", "Bass"], practice: 2, why: "Soprano is highest and bass is lowest." },
      { q: "In a four-part round each group starts 2 bars after the one before. How many bars after group 1 does group 4 start?", n: 6, practice: 4, why: "Group 4 is three entries after group 1: 3 x 2 = 6 bars." },
    ] },
    "music-technology": { objective: "Knows the words for recording and editing music on a computer or app (knowledge check).", items: [
      { q: "What is a track in a music app?", a: "One layer of sound, such as a voice or drums", d: ["The whole album", "A kind of cable"], practice: 1, why: "A piece can have many tracks layered together." },
      { q: "A loop is 2 bars long and repeats 6 times. How many bars is that?", n: 12, practice: 4, why: "2 x 6 = 12 bars." },
      { q: "Sort these into hardware and software.", sort: { bins: ["Hardware", "Software"], cards: [["Microphone", "Hardware"], ["Headphones", "Hardware"], ["A DAW", "Software"], ["A music app", "Software"]] }, practice: 3, why: "Hardware is a thing you can touch; software is a program." },
    ] },
  },
  "listening-and-history": {
    "classical-music-through-time": { objective: "Places composers and pieces in periods (knowledge check, not a listening test).", items: [
      { q: "Which period is Handel's Hallelujah from?", a: "Baroque", d: ["Romantic", "20th Century"], practice: 1, why: "Handel was a Baroque composer." },
      { q: "Who composed Mars from The Planets?", a: "Holst", d: ["Ravel", "Mozart"], practice: 2, why: "Holst wrote The Planets, including Mars." },
      { q: "Put these periods in order, earliest first.", order: ["Early", "Baroque", "Classical", "Romantic"], practice: 3, why: "Music history runs Early, Baroque, Classical, Romantic." },
      { q: "Sort these pieces by period.", sort: { bins: ["Classical", "Romantic"], cards: [["Rondo alla Turca", "Classical"], ["Symphony No. 5", "Classical"], ["1812 Overture", "Romantic"], ["Night on a Bare Mountain", "Romantic"]] }, practice: 4, why: "Mozart and Beethoven are Classical; Tchaikovsky and Mussorgsky are Romantic." },
    ] },
    "popular-music-through-the-decades": { objective: "Matches popular songs to artists, styles and decades (knowledge check, not a listening test).", items: [
      { q: "Who sang Hound Dog?", a: "Elvis Presley", d: ["The Beatles", "Chic"], practice: 1, why: "Elvis Presley sang Hound Dog in the 1950s." },
      { q: "Which style is Le Freak by Chic?", a: "Disco", d: ["Blues", "Indie"], practice: 2, why: "Chic made the disco track Le Freak." },
      { q: "Order these songs by when they were hits, earliest first.", order: ["Hound Dog", "With a Little Help from My Friends", "Le Freak", "Wonderwall"], practice: 3, why: "They are from the 1950s, 1960s, 1970s and 1990s." },
    ] },
    "folk-music-and-dance": { objective: "Links folk music and dance to places (knowledge check, not a listening test).", items: [
      { q: "Which country was Chopin from?", a: "Poland", d: ["Argentina", "Brazil"], practice: 1, why: "Chopin wrote mazurkas based on Polish dances." },
      { q: "Sort these into Poland and Argentina.", sort: { bins: ["Poland", "Argentina"], cards: [["Mazurka", "Poland"], ["Chopin", "Poland"], ["Tango", "Argentina"], ["Piazzolla", "Argentina"]] }, practice: 2, why: "Chopin and the mazurka are Polish; Piazzolla and the tango are Argentinian." },
      { q: "A mazurka bar has 3 beats. A piece has 8 bars. How many beats is that?", n: 24, practice: 4, why: "8 x 3 = 24 beats." },
    ] },
  },
} });
