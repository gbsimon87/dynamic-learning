import { toKebabCase } from "../utils/toKebabCase.js";

// DfE / OGL v3.0: docs/curriculum/key-stage-2-physical-education.md (Year 6 table). Titles are persistent identifiers.
// Approved by the owner 2026-11-30.
const rawCurriculum = [
  { title: "Games and tactics", topics: [
    { name: "Invasion Game Tactics", icon: "⚽" }, { name: "Striking and Fielding Tactics", icon: "🏏" }, { name: "Racket Sports Scoring", icon: "🎾" }, { name: "Officials and Rules", icon: "🧑‍⚖️" },
  ] },
  { title: "Athletics gymnastics and dance", topics: [
    { name: "Running Pace and Relays", icon: "🏃" }, { name: "Jumping and Throwing Events", icon: "🥏" }, { name: "Gymnastic Sequences", icon: "🤸" }, { name: "Dance Performance", icon: "💃" },
  ] },
  { title: "Outdoors and swimming", topics: [
    { name: "Maps Scale and Compass", icon: "🧭" }, { name: "Swimming Strokes", icon: "🏊" }, { name: "Self Rescue in Water", icon: "🛟" },
  ] },
  { title: "Fitness and performance", topics: [
    { name: "Measuring Personal Bests", icon: "⏱️" }, { name: "Heart Rate and Exercise", icon: "❤️" },
  ] },
];

export const year6PeCurriculum = rawCurriculum.map(({ title, topics }) => ({
  id: toKebabCase(title), title,
  topics: topics.map(({ name, icon }) => ({
    id: toKebabCase(name), name, icon,
    challenges: [1, 2, 3, 4].map((id) => ({ id, title: `Challenge ${id}` })),
  })),
}));
