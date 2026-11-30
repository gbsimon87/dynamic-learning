import { buildTopic, CREATIVE_TITLES } from "../year5Creative/shared.js";
import { withVisuals } from "../year5Creative/visuals.js";
import { YEAR6_PE_TOPIC_VISUALS, YEAR6_PE_QUESTION_VISUALS } from "./visuals.js";
import { games } from "./games.js";
import { athletics } from "./athletics.js";
import { outdoors } from "./outdoors.js";
import { fitness } from "./fitness.js";

export const YEAR6_PE_TOPICS = withVisuals({ ...games, ...athletics, ...outdoors, ...fitness }, YEAR6_PE_TOPIC_VISUALS, YEAR6_PE_QUESTION_VISUALS);
export const YEAR6_PE_BUILDERS = Object.fromEntries(Object.entries(YEAR6_PE_TOPICS).map(([id, topic]) => [id, buildTopic(topic)]));
export const YEAR6_PE_TITLES = CREATIVE_TITLES;
