import { toKebabCase } from "../utils/toKebabCase.js";

// DfE / OGL v3.0: docs/curriculum/key-stage-2-design-and-technology.md (Year 6 table). Titles are persistent identifiers.
// Approved by the owner 2026-11-30.
const rawCurriculum = [
  { title: "Designing and evaluating", topics: [
    { name: "Writing a Design Brief", icon: "📋" }, { name: "Exploded and Cross Section Diagrams", icon: "📐" }, { name: "Analysing Existing Products", icon: "🔍" }, { name: "Design Milestones", icon: "🏭" },
  ] },
  { title: "Making", topics: [
    { name: "Tools for Accurate Making", icon: "📏" }, { name: "Textiles and Pattern Pieces", icon: "🧵" },
  ] },
  { title: "Technical knowledge", topics: [
    { name: "Frame and Shell Structures", icon: "🌉" }, { name: "Gears and Speed", icon: "⚙️" }, { name: "Cranks and Automata", icon: "🎠" }, { name: "Switches and Circuit Control", icon: "🔌" }, { name: "Programming a Product", icon: "🤖" },
  ] },
  { title: "Cooking and nutrition", topics: [
    { name: "Planning a Balanced Meal", icon: "🍽️" }, { name: "Cooking Techniques", icon: "🍳" }, { name: "From Farm to Fork", icon: "🚜" },
  ] },
];

export const year6DesignCurriculum = rawCurriculum.map(({ title, topics }) => ({
  id: toKebabCase(title), title,
  topics: topics.map(({ name, icon }) => ({
    id: toKebabCase(name), name, icon,
    challenges: [1, 2, 3, 4].map((id) => ({ id, title: `Challenge ${id}` })),
  })),
}));
