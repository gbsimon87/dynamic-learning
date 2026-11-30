import AdventureChallenge from "../../../../../components/challenge/adventure/AdventureChallenge";
import { YEAR6_WELLBEING_BUILDERS, YEAR6_WELLBEING_TITLES, YEAR6_WELLBEING_TOPICS } from "../../../../../data/challenges/year6Wellbeing/index.js";
import { isScienceAnswerCorrect } from "../../../../../data/challenges/year5Creative/shared.js";
import Year5WellbeingVisual from "../year5/Year5WellbeingVisual";

const renderVisual = question => question.visual ? <Year5WellbeingVisual question={question} /> : null;

export default function Year6WellbeingGame({ topicId, level, onComplete }) {
  return <AdventureChallenge subject="wellbeing" subjectLabel="Relationships and health" topic={YEAR6_WELLBEING_TOPICS[topicId]} build={YEAR6_WELLBEING_BUILDERS[topicId]} titles={YEAR6_WELLBEING_TITLES} level={level} renderVisual={renderVisual} checkAnswer={isScienceAnswerCorrect} onComplete={onComplete} />;
}
