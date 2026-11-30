import { toKebabCase } from "../utils/toKebabCase.js";

// DfE / OGL v3.0: docs/curriculum/primary-relationships-and-health-education.md (Year 6 table). Titles are persistent identifiers.
// Approved by the owner 2026-11-30.
const rawCurriculum = [
  { title: "Relationships and respect", topics: [
    { name: "Listening and Balancing Needs", icon: "👂" }, { name: "Being Assertive", icon: "🙋" }, { name: "Friendship Worries", icon: "🤝" }, { name: "Bystanders and Bullying", icon: "🛡️" },
  ] },
  { title: "Mind and feelings", topics: [
    { name: "Feelings in Proportion", icon: "🌡️" }, { name: "Moving Up and Coping With Change", icon: "🎒" }, { name: "Looking After Your Mind", icon: "🧠" },
  ] },
  { title: "Online life", topics: [
    { name: "Thinking Critically Online", icon: "🧐" }, { name: "Online and Offline Friendships", icon: "💬" }, { name: "Why Apps Have Age Limits", icon: "🔞" },
  ] },
  { title: "Body and health", topics: [
    { name: "Planning Healthy Meals", icon: "🥗" }, { name: "Hazards and Fire Safety", icon: "🔥" }, { name: "Common Injuries and First Aid", icon: "🩹" },
  ] },
];

export const year6WellbeingCurriculum = rawCurriculum.map(({ title, topics }) => ({
  id: toKebabCase(title), title,
  topics: topics.map(({ name, icon }) => ({
    id: toKebabCase(name), name, icon,
    challenges: [1, 2, 3, 4].map((id) => ({ id, title: `Challenge ${id}` })),
  })),
}));
