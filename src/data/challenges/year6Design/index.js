import { buildTopic, CREATIVE_TITLES } from "../year5Creative/shared.js";
import { withVisuals } from "../year5Creative/visuals.js";
import { YEAR6_DESIGN_TOPIC_VISUALS, YEAR6_DESIGN_QUESTION_VISUALS } from "./visuals.js";
import { designing } from "./designing.js";
import { making } from "./making.js";
import { technical } from "./technical.js";
import { food } from "./food.js";

export const YEAR6_DESIGN_TOPICS = withVisuals({ ...designing, ...making, ...technical, ...food }, YEAR6_DESIGN_TOPIC_VISUALS, YEAR6_DESIGN_QUESTION_VISUALS);
export const YEAR6_DESIGN_BUILDERS = Object.fromEntries(Object.entries(YEAR6_DESIGN_TOPICS).map(([id, topic]) => [id, buildTopic(topic)]));
export const YEAR6_DESIGN_TITLES = CREATIVE_TITLES;
