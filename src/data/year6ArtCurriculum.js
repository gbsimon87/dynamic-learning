import { toKebabCase } from "../utils/toKebabCase.js";

// DfE / OGL v3.0: docs/curriculum/key-stage-2-art-and-design.md (Year 6 table). Titles are persistent identifiers.
// Approved by the owner 2026-11-30.
const rawCurriculum = [
  { title: "Developing ideas", topics: [
    { name: "Developing an Idea in a Sketchbook", icon: "📓" }, { name: "Annotating and Reviewing Work", icon: "📝" }, { name: "Composition and Focal Point", icon: "🖼️" }, { name: "Light Shadow and Form", icon: "🌗" },
  ] },
  { title: "Materials and techniques", topics: [
    { name: "Charcoal Pastel and Ink", icon: "🖍️" }, { name: "Watercolour and Acrylic", icon: "🎨" }, { name: "Collage and Mixed Media", icon: "✂️" }, { name: "Sculpture Methods", icon: "🗿" }, { name: "Printing in Layers", icon: "🖨️" },
  ] },
  { title: "Art through history", topics: [
    { name: "Art Movements", icon: "🏛️" }, { name: "Art From Around the World", icon: "🌍" }, { name: "Modern and Contemporary Artists", icon: "🌀" }, { name: "Great Designers", icon: "✏️" }, { name: "Architectural Styles", icon: "🏰" },
  ] },
];

export const year6ArtCurriculum = rawCurriculum.map(({ title, topics }) => ({
  id: toKebabCase(title), title,
  topics: topics.map(({ name, icon }) => ({
    id: toKebabCase(name), name, icon,
    challenges: [1, 2, 3, 4].map((id) => ({ id, title: `Challenge ${id}` })),
  })),
}));
