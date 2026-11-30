import AdventureChallenge from "../../../../../components/challenge/adventure/AdventureChallenge";
import { YEAR6_MUSIC_BUILDERS, YEAR6_MUSIC_TITLES, YEAR6_MUSIC_TOPICS } from "../../../../../data/challenges/year6Music/index.js";
import { isScienceAnswerCorrect } from "../../../../../data/challenges/year5Creative/shared.js";
import Year5MusicVisual from "../year5/Year5MusicVisual";

const renderVisual = question => question.visual ? <Year5MusicVisual question={question} /> : null;

export default function Year6MusicGame({ topicId, level, onComplete }) {
  return <AdventureChallenge subject="music" subjectLabel="Music" topic={YEAR6_MUSIC_TOPICS[topicId]} build={YEAR6_MUSIC_BUILDERS[topicId]} titles={YEAR6_MUSIC_TITLES} level={level} renderVisual={renderVisual} checkAnswer={isScienceAnswerCorrect} onComplete={onComplete} />;
}
