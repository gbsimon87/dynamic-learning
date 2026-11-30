// Figures for the Year 6 Music bank, drawn by Year5MusicVisual. A figure never prints the answer
// to the question it sits on: it draws what the question describes, not what it asks for.
const c = "crotchet";
const bar = (time, ...bars) => ({ type: "rhythm", time, bars });
const keys = (extra) => ({ type: "keyboard", ...extra });
const chordOf = (...notes) => ({ type: "stave", chord: true, notes });
const blocks = (...b) => ({ type: "structure", blocks: b });
const place = (...names) => ({ type: "traditions", places: names, legend: names.length > 1 }); // several labels collide over Europe, so they use the numbered key

export const YEAR6_MUSIC_TOPIC_VISUALS = {
  "rhythms-in-four-parts": { type: "rhythm", rows: [
    { time: "4/4", bars: [[c, c, c, c]] }, { time: "4/4", bars: [["minim", "minimRest"]] },
    { time: "4/4", bars: [["quavers", "quavers", "crotchetRest", c]] }, { time: "4/4", bars: [["semibreve"]] },
  ], caption: "Four parts, one above another, all played at the same time. Each bar holds four beats." },
  syncopation: { type: "rhythm", time: "4/4", bars: [["quaver", c, "quaver", c, c]], counts: true, caption: "Quaver, crotchet, quaver: the crotchet starts on the 'and', between beats 1 and 2." },
  "the-pentatonic-scale": keys({ names: true, caption: "One octave of white keys, from C up to the next C." }),
  "major-and-minor-keys": keys({ from: "G", names: true, caption: "G major climbs from G to the next G. Its F is played as F sharp, the black key just above F." }),
  "chords-and-bass-lines": { type: "texture", layers: [{ label: "Tune", kind: "tune" }, { label: "Chords", kind: "tune2" }, { label: "Bass line", kind: "flat" }] },
  "melody-and-accompaniment": { type: "texture", layers: [{ label: "Singer", kind: "tune" }, { label: "Guitar", kind: "tune2" }] },
  "repetition-and-contrast": { type: "structure", rows: [{ title: "Binary form", blocks: ["A", "B"] }, { title: "Rondo", blocks: ["A", "B", "A", "C", "A"] }], caption: "Music is built from sections. Matching colours are matching music." },
  "grooves-and-improvising": { type: "icons", names: ["drum", "guitar", "sax"], caption: "Drums and guitar keep the groove. A saxophone can improvise on top." },
  "rounds-and-part-singing": { type: "pictogram", unit: "singer", rows: [{ label: "group 1", count: 5 }, { label: "group 2", count: 5 }, { label: "group 3", count: 5 }, { label: "group 4", count: 5 }], caption: "A choir can split into groups to sing in parts." },
  "music-technology": { type: "icons", names: ["notes", "synth"], caption: "Music software and keyboards help us record and layer sounds." },
  "classical-music-through-time": { type: "timeline" },
  "popular-music-through-the-decades": { type: "styles" },
  "folk-music-and-dance": { type: "icons", names: ["drum", "violin"], caption: "Folk music is passed on by people who sing, play and dance." },
  "reading-a-four-bar-phrase": { type: "stave", notes: ["C4", "D4", "E4", "F4", "G4", "E4", "D4", "C4"], caption: "A phrase that climbs by step and comes home to C." },
};

export const YEAR6_MUSIC_QUESTION_VISUALS = {
  "rhythms-in-four-parts": [
    ["Part 2 plays a minim and a minim rest in a bar of 4/4. For how many beats does Part 2 make a sound?", bar("4/4", ["minim", "minimRest"])],
    ["Amir's part has a semibreve rest in bar 2. What does Amir do in bar 2?", bar("4/4", [c, c, c, c], ["semibreveRest"])],
  ],
  syncopation: [
    ["The pattern quaver, crotchet, quaver lasts how many crotchet beats?", bar("4/4", ["quaver", c, "quaver", "minimRest"])],
  ],
  "reading-a-four-bar-phrase": [
    ["Which note is one step above E on the bottom line?", { type: "stave", notes: ["E4"] }],
  ],
  "the-pentatonic-scale": [
    ["Ravi takes the F and B bars off a xylophone of 8 bars, C D E F G A B C. How many bars are left?", keys({ names: true })],
    ["Asha's tune uses C, D, F and G. Which note is not in C pentatonic?", { type: "stave", notes: ["C4", "D4", "F4", "G4"] }],
  ],
  "chords-and-bass-lines": [
    ["Priya plays C, E and G together on the piano. What is she playing?", chordOf("C4", "E4", "G4")],
    ["Amir plays G, B and D together. Which chord is this?", chordOf("G4", "B4", "D5")],
  ],
  "repetition-and-contrast": [
    ["Ben plays a quick section, then a slow one, then the quick one again. Which form is this?", blocks("Quick", "Slow", "Quick")],
    ["Priya's piece goes A, B, A, C, A. Which form is it?", blocks("A", "B", "A", "C", "A")],
    ["How many times is section A played in A B A C A?", blocks("A", "B", "A", "C", "A")],
  ],
  "folk-music-and-dance": [
    ["Leo learns about England, Poland, Argentina and the Middle East. How many places is that?", place("england", "poland", "argentina", "middleEast")],
  ],
};
