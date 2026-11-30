// Figures for the Year 6 PE bank, drawn by Year5PeVisual. A figure draws what a question describes
// and never prints its answer. Players are circles (team A) or squares (team B).
const blocks = (count, each, unit, item, plural) => ({ type: "blocks", count, each, unit, item, ...(plural ? { plural } : {}) });
const bars = (unit, ...rows) => ({ type: "bars", unit, rows: rows.map(([label, value]) => ({ label, value })) });
const a = (x, y, t = "A", name) => ({ at: [x, y], team: "a", t, name });
const b = (x, y, t = "D", name) => ({ at: [x, y], team: "b", t, name });
const pitch = (sport, extra = {}) => ({ type: "pitch", sport, ...extra });
const compass = (show, facing) => ({ type: "orienteering", kind: "compass", show: [show], facing });
const dancers = (alt, ...poses) => ({ type: "poses", row: true, alt, items: poses.map((pose) => ({ pose })) });

export const YEAR6_PE_TOPIC_VISUALS = {
  "invasion-game-tactics": pitch("football", { players: [a(34, 30, "A"), a(60, 72, "A"), a(46, 52, "A"), b(44, 42, "D"), b(72, 48, "D")], caption: "Circles attack. Squares defend." }),
  "striking-and-fielding-tactics": pitch("cricket", { players: [a(50, 50, "Bat"), b(34, 50, "B"), b(66, 50, "WK"), b(18, 28, "F"), b(82, 74, "F"), b(30, 82, "F")], caption: "Circle: batting team. Square: fielding team." }),
  "racket-sports-scoring": pitch("tennis", { players: [a(6, 30, "A"), b(94, 70, "B")], ball: [66, 52], caption: "Tennis: win points, then games, then sets." }),
  "officials-and-rules": { type: "fairplay" },
  "running-pace-and-relays": { type: "athletics", kind: "relay" },
  "jumping-and-throwing-events": { type: "athletics", kind: "pit" },
  "gymnastic-sequences": dancers("Three gymnasts, each in a different shape.", "balance", "toeTouch", "plank"),
  "dance-performance": dancers("Three dancers in different poses.", "star", "reach", "stand"),
  "maps-scale-and-compass": { type: "orienteering", kind: "course", caption: "Follow the line from control to control with your map and compass." },
  "swimming-strokes": blocks(2, 25, "metres", "length"),
  "self-rescue-in-water": { type: "water", kind: "river" },
  "measuring-personal-bests": { type: "measure" },
  "heart-rate-and-exercise": { type: "fitness" },
};

export const YEAR6_PE_QUESTION_VISUALS = {
  "invasion-game-tactics": [
    ["Ben's team all crowd round the ball. What is the problem?", pitch("football", { players: [a(45, 38), a(55, 48), a(42, 60), a(53, 62), a(34, 48)], ball: [47, 50] })],
    ["Ravi sees a pass heading for an attacker. What should he do?", pitch("football", { players: [a(18, 72, "A", "the passer"), a(76, 26, "A", "the attacker"), b(46, 50, "R", "Ravi")], arrows: [{ from: [24, 66], to: [70, 31], kind: "pass" }] })],
    ["Mia's team makes 5 passes in each of 4 attacks. How many passes is that?", blocks(4, 5, "passes", "attack")],
  ],
  "striking-and-fielding-tactics": [
    ["Mia scores 3 fours. How many runs is that?", blocks(3, 4, "runs", "four", "fours")],
    ["An over has 6 balls. How many balls are in 3 overs?", blocks(3, 6, "balls", "over")],
  ],
  "racket-sports-scoring": [
    ["Ben wins 2 sets of 6 games each. How many games has he won?", blocks(2, 6, "games", "set")],
  ],
  "running-pace-and-relays": [
    ["Each of 4 relay runners runs 100 metres. How many metres does the team run?", blocks(4, 100, "metres", "runner")],
    ["A track lap is 400 metres. How many metres is 3 laps?", blocks(3, 400, "metres", "lap")],
  ],
  "jumping-and-throwing-events": [
    ["Asha jumps 2 metres on each of 3 jumps. How many metres is that?", blocks(3, 2, "metres", "jump")],
  ],
  "gymnastic-sequences": [
    ["Asha does 4 rolls in each of 3 sequences. How many rolls is that?", blocks(3, 4, "rolls", "sequence")],
  ],
  "dance-performance": [
    ["A dance has 4 sections of 8 counts. How many counts is that?", blocks(4, 8, "counts", "section")],
  ],
  "maps-scale-and-compass": [
    ["Mia faces north and turns right to face east. She turns right again. Which way does she face?", compass("N", "E")],
    ["On a map, 1 cm stands for 100 m. A route is 4 cm on the map. How many metres is the real route?", blocks(4, 100, "metres", "centimetre")],
  ],
  "swimming-strokes": [
    ["Mia swims 4 lengths of a 25 metre pool. How many metres is that?", blocks(4, 25, "metres", "length")],
  ],
  "self-rescue-in-water": [
    ["Zara falls into a river by mistake. What should she do first?", { type: "water", kind: "river" }],
    ["Ben sees a friend struggling in a lake. What should he do?", { type: "water", kind: "lake" }],
  ],
  "measuring-personal-bests": [
    ["Mia's old PB is 15 seconds and her new time is 13 seconds. By how many seconds did she improve?", bars("seconds", ["old PB", 15], ["new time", 13])],
  ],
  "heart-rate-and-exercise": [
    ["Ravi's pulse is 70 beats per minute resting and 130 after jogging. By how many beats did it rise?", bars("beats a minute", ["resting", 70], ["after jogging", 130])],
  ],
};
