import { buildTopic, CREATIVE_TITLES } from "../year5Creative/shared.js";
import { withVisuals } from "../year5Creative/visuals.js";
import { YEAR6_ART_TOPIC_VISUALS, YEAR6_ART_QUESTION_VISUALS } from "./visuals.js";
import { ideas } from "./ideas.js";
import { techniques } from "./techniques.js";
import { history } from "./history.js";

export const YEAR6_ART_TOPICS = withVisuals({ ...ideas, ...techniques, ...history }, YEAR6_ART_TOPIC_VISUALS, YEAR6_ART_QUESTION_VISUALS);
export const YEAR6_ART_BUILDERS = Object.fromEntries(Object.entries(YEAR6_ART_TOPICS).map(([id, topic]) => [id, buildTopic(topic)]));
export const YEAR6_ART_TITLES = CREATIVE_TITLES;
