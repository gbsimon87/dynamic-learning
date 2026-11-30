import { toKebabCase } from "../utils/toKebabCase.js";

// DfE / OGL v3.0: docs/curriculum/key-stage-2-music.md and key-stage-2-music-model-curriculum.md (Year 6).
// Titles are persistent identifiers. Approved by the owner 2026-11-30.
const rawCurriculum = [
  { title: "Rhythm and reading", topics: [
    { name: "Rhythms in Four Parts", icon: "🥁" }, { name: "Syncopation", icon: "🎷" },
    { name: "Reading a Four Bar Phrase", icon: "🎼" },
  ] },
  { title: "Pitch and harmony", topics: [
    { name: "The Pentatonic Scale", icon: "🎹" }, { name: "Major and Minor Keys", icon: "🔑" },
    { name: "Chords and Bass Lines", icon: "🎸" }, { name: "Melody and Accompaniment", icon: "🎶" },
  ] },
  { title: "Composing and performing", topics: [
    { name: "Repetition and Contrast", icon: "🧩" }, { name: "Grooves and Improvising", icon: "🔁" },
    { name: "Rounds and Part Singing", icon: "🎤" }, { name: "Music Technology", icon: "💻" },
  ] },
  { title: "Listening and history", topics: [
    { name: "Classical Music Through Time", icon: "🎻" }, { name: "Popular Music Through the Decades", icon: "📻" },
    { name: "Folk Music and Dance", icon: "💃" },
  ] },
];

export const year6MusicCurriculum = rawCurriculum.map(({ title, topics }) => ({
  id: toKebabCase(title), title,
  topics: topics.map(({ name, icon }) => ({
    id: toKebabCase(name), name, icon,
    challenges: [1, 2, 3, 4].map((id) => ({ id, title: `Challenge ${id}` })),
  })),
}));
