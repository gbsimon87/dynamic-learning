import AdventureChallenge from "../../../../../components/challenge/adventure/AdventureChallenge";
import { YEAR6_ART_BUILDERS, YEAR6_ART_TITLES, YEAR6_ART_TOPICS } from "../../../../../data/challenges/year6Art/index.js";
import { isScienceAnswerCorrect } from "../../../../../data/challenges/year5Creative/shared.js";
import Year5ArtVisual from "../year5/Year5ArtVisual";

const renderVisual = question => question.visual ? <Year5ArtVisual question={question} /> : null;

export default function Year6ArtGame({ topicId, level, onComplete }) {
  return <AdventureChallenge subject="art" subjectLabel="Art and design" topic={YEAR6_ART_TOPICS[topicId]} build={YEAR6_ART_BUILDERS[topicId]} titles={YEAR6_ART_TITLES} level={level} renderVisual={renderVisual} checkAnswer={isScienceAnswerCorrect} onComplete={onComplete} />;
}
