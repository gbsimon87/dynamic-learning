import AdventureChallenge from "../../../../../components/challenge/adventure/AdventureChallenge";
import { YEAR6_PE_BUILDERS, YEAR6_PE_TITLES, YEAR6_PE_TOPICS } from "../../../../../data/challenges/year6Pe/index.js";
import { isScienceAnswerCorrect } from "../../../../../data/challenges/year5Creative/shared.js";
import Year5PeVisual from "../year5/Year5PeVisual";

const renderVisual = question => question.visual ? <Year5PeVisual question={question} /> : null;

export default function Year6PeGame({ topicId, level, onComplete }) {
  return <AdventureChallenge subject="pe" subjectLabel="PE" topic={YEAR6_PE_TOPICS[topicId]} build={YEAR6_PE_BUILDERS[topicId]} titles={YEAR6_PE_TITLES} level={level} renderVisual={renderVisual} checkAnswer={isScienceAnswerCorrect} onComplete={onComplete} />;
}
