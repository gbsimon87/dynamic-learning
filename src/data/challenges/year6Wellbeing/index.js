import { buildTopic, CREATIVE_TITLES } from "../year5Creative/shared.js";
import { relationships } from "./relationships.js";
import { mind } from "./mind.js";
import { online } from "./online.js";
import { body } from "./body.js";
import { withFigures } from "../figures.js";
import { TOPIC_VISUALS, FIGURE_RULES } from "./figures.js";

const AUTHORED = { ...relationships, ...mind, ...online, ...body };
// Every topic carries `visual`: its start-screen picture, also copied onto its level 1 questions.
export const YEAR6_WELLBEING_TOPICS = Object.fromEntries(Object.entries(AUTHORED).map(([id, topic]) => [id, { ...topic, visual: TOPIC_VISUALS[id] }]));
export const YEAR6_WELLBEING_BUILDERS = Object.fromEntries(Object.entries(YEAR6_WELLBEING_TOPICS).map(([id, topic]) => [id, withFigures(buildTopic(topic), FIGURE_RULES[id], topic.visual)]));
export { FIGURE_RULES as YEAR6_WELLBEING_FIGURE_RULES };
export const YEAR6_WELLBEING_TITLES = CREATIVE_TITLES;
