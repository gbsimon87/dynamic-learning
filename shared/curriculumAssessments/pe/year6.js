// Year 6 PE knowledge checks. These do not assess movement, fitness or swimming.
import { defineAssessmentBank } from "../../curriculumJourneyAuthoring.js";

export default defineAssessmentBank({ year: 6, subject: "pe", quests: {
  "games-and-tactics": {
    "invasion-game-tactics": { objective: "Knows basic attacking and defending tactics (knowledge check, not a movement assessment).", items: [
      { q: "What is man-to-man marking?", a: "Each defender guards one attacker", d: ["Each defender guards an area", "Nobody guards anyone"], practice: 1, why: "In man-to-man marking each defender follows one attacker." },
      { q: "Sort these into attacking and defending.", sort: { bins: ["Attacking", "Defending"], cards: [["Moving into space", "Attacking"], ["Spreading out wide", "Attacking"], ["Marking a player", "Defending"], ["Intercepting a pass", "Defending"]] }, practice: 2, why: "Attackers make space and width. Defenders mark and intercept." },
      { q: "A netball team has 7 players on court. How many players are on court for 2 teams?", n: 14, practice: 4, why: "2 teams times 7 players is 14." },
    ] },
    "striking-and-fielding-tactics": { objective: "Knows fielding and batting ideas in cricket and rounders (knowledge check).", items: [
      { q: "How many runs is a cricket ball hit over the boundary without bouncing?", a: "Six", d: ["Four", "Two"], practice: 1, why: "A ball over the boundary on the full is a six." },
      { q: "Leo hits 2 fours and 1 six. How many runs is that?", n: 14, practice: 4, why: "2 fours is 8, and 8 plus 6 is 14." },
      { q: "Order these scores, fewest runs first.", order: ["A single", "A two", "A four", "A six"], practice: 3, why: "They are worth 1, 2, 4 and 6 runs." },
    ] },
    "racket-sports-scoring": { objective: "Knows how tennis and badminton are scored (knowledge check).", items: [
      { q: "In tennis, what is the score called when both players have 40?", a: "Deuce", d: ["Love", "Advantage"], practice: 1, why: "At 40-40 the score is deuce." },
      { q: "In badminton the score is 19-21. By how many points has the winner won?", n: 2, practice: 4, why: "21 minus 19 is 2, so the winner is two points clear." },
      { q: "Sort these tennis and badminton ideas.", sort: { bins: ["Tennis", "Badminton"], cards: [["Love, 15, 30, 40", "Tennis"], ["Deuce", "Tennis"], ["Play to 21", "Badminton"], ["Win by 2, up to 30", "Badminton"]] }, practice: 3, why: "Love and deuce belong to tennis. Rally scoring to 21 belongs to badminton." },
    ] },
    "officials-and-rules": { objective: "Knows what officials do and what fair play means (knowledge check).", items: [
      { q: "What does a yellow card mean in football?", a: "A warning", d: ["A goal", "The player is sent off"], practice: 1, why: "A yellow card is a warning. A red card sends a player off." },
      { q: "Sort these into fair play and unfair play.", sort: { bins: ["Fair play", "Unfair play"], cards: [["Shaking hands", "Fair play"], ["Accepting decisions", "Fair play"], ["Cheating", "Unfair play"], ["Shouting at the referee", "Unfair play"]] }, practice: 2, why: "Fair play means respect and following the rules." },
      { q: "Zara disagrees with a decision. What should she do?", a: "Accept it and play on", d: ["Shout at the referee", "Walk off"], practice: 4, why: "Fair players accept decisions politely." },
    ] },
  },
  "athletics-gymnastics-and-dance": {
    "running-pace-and-relays": { objective: "Knows pacing and relay ideas (knowledge check).", items: [
      { q: "Where must the baton be passed in a relay?", a: "Inside the changeover zone", d: ["Anywhere on the track", "Outside the track"], practice: 1, why: "The baton must be passed inside the changeover zone." },
      { q: "Each of 4 relay runners runs 100 metres. How many metres does the team run?", n: 400, practice: 4, why: "4 times 100 is 400 metres." },
      { q: "Sort these races.", sort: { bins: ["Sprint", "Distance"], cards: [["100 metres", "Sprint"], ["60 metres", "Sprint"], ["1 500 metres", "Distance"], ["Marathon", "Distance"]] }, practice: 3, why: "Short, flat out races are sprints. Longer races need pacing." },
    ] },
    "jumping-and-throwing-events": { objective: "Knows the main jumping and throwing events (knowledge check).", items: [
      { q: "Which event is hop, step and jump?", a: "Triple jump", d: ["High jump", "Javelin"], practice: 1, why: "The triple jump has three parts: hop, step and jump." },
      { q: "Sort these into jumping and throwing.", sort: { bins: ["Jumping", "Throwing"], cards: [["Long jump", "Jumping"], ["High jump", "Jumping"], ["Shot put", "Throwing"], ["Discus", "Throwing"]] }, practice: 2, why: "Long and high jump are jumps. Shot put and discus are throws." },
      { q: "Ben throws the shot 4 metres, 5 metres and 6 metres. How many metres altogether?", n: 15, practice: 4, why: "4 plus 5 plus 6 is 15." },
    ] },
    "gymnastic-sequences": { objective: "Knows parts of a gymnastic sequence (knowledge check).", items: [
      { q: "What does flow mean in a sequence?", a: "Moves link smoothly one to the next", d: ["Each move is separated by a long pause", "The sequence is very short"], practice: 1, why: "Flow means smooth links between moves." },
      { q: "Order the parts of a sequence.", order: ["Start position", "A balance", "A roll", "Finish position"], practice: 3, why: "A sequence starts and finishes in a still position, with moves in between." },
      { q: "Mia's sequence has 2 balances, 3 rolls and 4 jumps. How many moves is that?", n: 9, practice: 4, why: "2 plus 3 plus 4 is 9." },
    ] },
    "dance-performance": { objective: "Knows dance words such as motif, canon and unison (knowledge check).", items: [
      { q: "What is canon in dance?", a: "The same move one after another", d: ["The same move together", "Standing still"], practice: 1, why: "In canon dancers start the same move one after another." },
      { q: "Sort these into unison and canon.", sort: { bins: ["Unison", "Canon"], cards: [["All jump together", "Unison"], ["Matching a partner exactly", "Unison"], ["A wave of the same move", "Canon"], ["Starting one beat later", "Canon"]] }, practice: 3, why: "Unison is together. Canon is one after another." },
      { q: "A dance has 4 sections of 8 counts. How many counts is that?", n: 32, practice: 4, why: "4 times 8 is 32." },
    ] },
  },
  "outdoors-and-swimming": {
    "maps-scale-and-compass": { objective: "Knows compass points and map scale (knowledge check).", items: [
      { q: "Which direction is opposite to north-east?", a: "South-west", d: ["North-west", "South-east"], practice: 1, why: "South-west is opposite north-east." },
      { q: "On a map, 1 cm stands for 10 m. A path is 6 cm on the map. How many metres is the real path?", n: 60, say: "On a map, one centimetre stands for ten metres. A path is six centimetres on the map. How many metres is the real path?", practice: 4, why: "6 times 10 is 60 metres." },
      { q: "Order these compass points clockwise from north.", order: ["North", "East", "South", "West"], practice: 3, why: "Clockwise from north is east, south, then west." },
    ] },
    "swimming-strokes": { objective: "Knows the main swimming strokes (knowledge check, not a swimming assessment).", items: [
      { q: "Which stroke is swum on your back?", a: "Backstroke", d: ["Front crawl", "Breaststroke"], practice: 1, why: "Backstroke is swum on your back." },
      { q: "Sort these into face down and on your back.", sort: { bins: ["Face down", "On your back"], cards: [["Front crawl", "Face down"], ["Breaststroke", "Face down"], ["Backstroke", "On your back"], ["Back crawl", "On your back"]] }, practice: 2, why: "Backstroke is the stroke on your back." },
      { q: "Mia swims 4 lengths of a 25 metre pool. How many metres is that?", n: 100, practice: 4, why: "4 times 25 is 100 metres." },
    ] },
    "self-rescue-in-water": { objective: "Knows float to live and the Water Safety Code (knowledge check, not a swimming assessment).", items: [
      { q: "What should you do first if you fall into deep water?", a: "Lean back and float", d: ["Thrash around", "Swim down"], practice: 1, why: "Float to live: lean back and float." },
      { q: "A friend is in trouble in a lake. What should you do?", a: "Shout for help and call 999", d: ["Jump in after them", "Walk away"], practice: 4, why: "Never enter the water to rescue someone. Shout for help and call 999." },
      { q: "Put the Water Safety Code in order.", order: ["Stop and think", "Stay together", "Float to live", "Call 999"], practice: 3, why: "The code is Stop and think, Stay together, Float to live, Call 999." },
    ] },
  },
  "fitness-and-performance": {
    "measuring-personal-bests": { objective: "Compares results and finds improvement (knowledge check).", items: [
      { q: "In a race, which time is better?", a: "A lower time", d: ["A higher time", "They are the same"], practice: 1, why: "Faster means fewer seconds." },
      { q: "Mia's old PB is 15 seconds and her new time is 13 seconds. By how many seconds did she improve?", n: 2, practice: 4, why: "15 minus 13 is 2 seconds." },
      { q: "Sort these jumps against a personal best of 3 metres.", sort: { bins: ["New personal best", "Not a personal best"], cards: [["4 metres", "New personal best"], ["5 metres", "New personal best"], ["3 metres", "Not a personal best"], ["2 metres", "Not a personal best"]] }, practice: 3, why: "A new personal best must be longer than 3 metres." },
    ] },
    "heart-rate-and-exercise": { objective: "Knows what happens to heart rate in exercise and how to count a pulse (knowledge check, no medical advice).", items: [
      { q: "What happens to your heart rate when you exercise?", a: "It rises", d: ["It falls", "It stops"], practice: 1, why: "Your heart beats faster when muscles work harder." },
      { q: "Mia counts 20 beats in 15 seconds. How many beats per minute is that?", n: 80, practice: 4, why: "20 times 4 is 80." },
      { q: "Sort these into raises heart rate and lowers heart rate.", sort: { bins: ["Raises heart rate", "Lowers heart rate"], cards: [["Sprinting", "Raises heart rate"], ["Star jumps", "Raises heart rate"], ["Sitting still", "Lowers heart rate"], ["A slow walk", "Lowers heart rate"]] }, practice: 2, why: "Hard exercise raises it. Rest lowers it." },
    ] },
  },
} });
