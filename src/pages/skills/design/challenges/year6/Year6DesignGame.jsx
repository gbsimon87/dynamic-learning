import AdventureChallenge from "../../../../../components/challenge/adventure/AdventureChallenge";
import { YEAR6_DESIGN_BUILDERS, YEAR6_DESIGN_TITLES, YEAR6_DESIGN_TOPICS } from "../../../../../data/challenges/year6Design/index.js";
import { isScienceAnswerCorrect } from "../../../../../data/challenges/year5Creative/shared.js";
import Year5DesignVisual from "../year5/Year5DesignVisual";

const renderVisual = question => question.visual ? <Year5DesignVisual question={question} /> : null;

export default function Year6DesignGame({ topicId, level, onComplete }) {
  return <AdventureChallenge subject="design" subjectLabel="Design and technology" topic={YEAR6_DESIGN_TOPICS[topicId]} build={YEAR6_DESIGN_BUILDERS[topicId]} titles={YEAR6_DESIGN_TITLES} level={level} renderVisual={renderVisual} checkAnswer={isScienceAnswerCorrect} onComplete={onComplete} />;
}
