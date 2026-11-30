import { buildTopic, CREATIVE_TITLES } from "../year5Creative/shared.js";
import { withVisuals } from "../year5Creative/visuals.js";
import { YEAR6_MUSIC_TOPIC_VISUALS, YEAR6_MUSIC_QUESTION_VISUALS } from "./visuals.js";
import { rhythm } from "./rhythm.js";
import { pitch } from "./pitch.js";
import { composing } from "./composing.js";
import { listening } from "./listening.js";

export const YEAR6_MUSIC_TOPICS = withVisuals({ ...rhythm, ...pitch, ...composing, ...listening }, YEAR6_MUSIC_TOPIC_VISUALS, YEAR6_MUSIC_QUESTION_VISUALS);
export const YEAR6_MUSIC_BUILDERS = Object.fromEntries(Object.entries(YEAR6_MUSIC_TOPICS).map(([id, topic]) => [id, buildTopic(topic)]));
export const YEAR6_MUSIC_TITLES = CREATIVE_TITLES;
