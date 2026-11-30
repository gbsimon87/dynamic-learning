import { rule } from "../figures.js";

// Pictures for Year 6 Relationships and health, drawn by Year5WellbeingVisual. Gentle and generic:
// emoji faces and everyday things, never harm, injury or bodies. A topic visual sets the scene for
// the start screen and level 1, and never shows an answer.
const spread = (emojis) => {
  const n = emojis.length;
  const size = n === 1 ? 100 : n === 2 ? 86 : 72;
  const xs = n === 1 ? [200] : n === 2 ? [130, 270] : [90, 200, 310];
  return emojis.map((e, i) => [e, xs[i], 118, size]);
};
const scene = (alt, emojis, extra = {}) => ({ type: "scene", backdrop: "plain", alt, items: spread(emojis), caption: "", ...extra });

export const TOPIC_VISUALS = {
  "listening-and-balancing-needs": scene("Two children talking and listening to each other.", ["🧒", "💬", "🧒"], { backdrop: "meadow", caption: "Listening to each other." }),
  "being-assertive": scene("A child with a hand raised, ready to speak.", ["🙋"], { backdrop: "room", caption: "Speaking up calmly." }),
  "friendship-worries": scene("A child thinking about a friendship.", ["🧒", "💭"], { backdrop: "meadow", caption: "Thinking about friendships." }),
  "bystanders-and-bullying": scene("A group of children and a shield.", ["🧒", "🛡️", "🧒"], { backdrop: "meadow", caption: "Everyone can help." }),
  "feelings-in-proportion": scene("A thermometer and a thinking face.", ["🌡️", "🤔"], { caption: "How big is the feeling?" }),
  "moving-up-and-coping-with-change": scene("A school bag and a school building.", ["🎒", "🏫"], { backdrop: "street", caption: "Moving up." }),
  "looking-after-your-mind": scene("A sun, a tree and a book.", ["☀️", "🌳", "📖"], { backdrop: "meadow", caption: "Looking after your mind." }),
  "thinking-critically-online": scene("A laptop and a magnifying glass.", ["💻", "🔍"], { backdrop: "room", caption: "Think before you trust." }),
  "online-and-offline-friendships": scene("A tablet and two friends.", ["📱", "🧑‍🤝‍🧑"], { backdrop: "room", caption: "Friends online and in person." }),
  "why-apps-have-age-limits": scene("A phone and a padlock.", ["📱", "🔒"], { backdrop: "room", caption: "Keeping safe on apps." }),
  "planning-healthy-meals": scene("A plate of food and a bowl of fruit.", ["🍽️", "🍎"], { backdrop: "room", caption: "Planning meals." }),
  "hazards-and-fire-safety": scene("A house and a smoke alarm.", ["🏠", "🚨"], { backdrop: "street", caption: "Staying safe at home." }),
  "common-injuries-and-first-aid": scene("A first aid kit and a plaster.", ["🧰", "🩹"], { backdrop: "room", caption: "Simple first aid." }),
};

const scale = (low, high, alt) => ({ type: "scale", low, high, label: "", alt, caption: "" });

// Feeling-size orders get an arrow from mild to strong; other questions keep the topic picture.
export const FIGURE_RULES = {
  ...Object.fromEntries(Object.keys(TOPIC_VISUALS).map((id) => [id, []])),
  "feelings-in-proportion": [
    rule(/^Order these (feeling words )?from mildest to strongest/, scale("mild", "strong", "An arrow from mild on the left to strong on the right.")),
  ],
  "looking-after-your-mind": [
    rule(/^Order these from calmest to most worried/, scale("calm", "very worried", "An arrow from calm on the left to very worried on the right.")),
  ],
};
