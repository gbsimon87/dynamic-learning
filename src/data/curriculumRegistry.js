import { year6MathCurriculum } from "./year6MathCurriculum.js";
import { year6ScienceCurriculum } from "./year6ScienceCurriculum.js";
import { year6EnglishCurriculum } from "./year6EnglishCurriculum.js";
import { year6HistoryCurriculum } from "./year6HistoryCurriculum.js";
import { year6GeographyCurriculum } from "./year6GeographyCurriculum.js";
import { year6ComputingCurriculum } from "./year6ComputingCurriculum.js";
import { year6MusicCurriculum } from "./year6MusicCurriculum.js";
import { year6ArtCurriculum } from "./year6ArtCurriculum.js";
import { year6DesignCurriculum } from "./year6DesignCurriculum.js";
import { year6PeCurriculum } from "./year6PeCurriculum.js";
import { year6WellbeingCurriculum } from "./year6WellbeingCurriculum.js";
import { year6FrenchCurriculum } from "./year6FrenchCurriculum.js";
import { year5ArtCurriculum } from "./year5ArtCurriculum.js";
import { year5ComputingCurriculum } from "./year5ComputingCurriculum.js";
import { year5DesignCurriculum } from "./year5DesignCurriculum.js";
import { year5FrenchCurriculum } from "./year5FrenchCurriculum.js";
import { year5MusicCurriculum } from "./year5MusicCurriculum.js";
import { year5PeCurriculum } from "./year5PeCurriculum.js";
import { year5WellbeingCurriculum } from "./year5WellbeingCurriculum.js";
import { year5MathCurriculum } from "./year5MathCurriculum.js";
import { year5EnglishCurriculum } from "./year5EnglishCurriculum.js";
import { year5ScienceCurriculum } from "./year5ScienceCurriculum.js";
import { year5HistoryCurriculum } from "./year5HistoryCurriculum.js";
import { year5GeographyCurriculum } from "./year5GeographyCurriculum.js";
import { year3GeographyCurriculum } from "./year3GeographyCurriculum.js";
import { year1GeographyCurriculum } from "./year1GeographyCurriculum.js";
import { year2GeographyCurriculum } from "./year2GeographyCurriculum.js";
import { year4GeographyCurriculum } from "./year4GeographyCurriculum.js";
import { year4HistoryCurriculum } from "./year4HistoryCurriculum.js";
import { year2MathCurriculum } from "./year2MathCurriculum.js";
import { year2EnglishCurriculum } from "./year2EnglishCurriculum.js";
import { year3MathCurriculum } from "./year3MathCurriculum.js";
import { year3EnglishCurriculum } from "./year3EnglishCurriculum.js";
import { year3ScienceCurriculum } from "./year3ScienceCurriculum.js";
import { year1ScienceCurriculum } from "./year1ScienceCurriculum.js";
import { year2ScienceCurriculum } from "./year2ScienceCurriculum.js";
import { year4MathCurriculum } from "./year4MathCurriculum.js";
import { year4EnglishCurriculum } from "./year4EnglishCurriculum.js";
import { year4ScienceCurriculum } from "./year4ScienceCurriculum.js";
import { year1EnglishCurriculum } from "./year1EnglishCurriculum.js";
import { year1MathCurriculum } from "./year1MathCurriculum.js";
import { year2HistoryCurriculum } from "./year2HistoryCurriculum.js";
import { year1HistoryCurriculum } from "./year1HistoryCurriculum.js";
import { year3HistoryCurriculum } from "./year3HistoryCurriculum.js";

/**
 * Single source of truth for which curricula exist.
 *
 * To add a new curriculum (e.g. Year 3 Maths):
 *   1. Create the dataset file in src/data/
 *   2. Add an entry below with `available: true` and a `load` function
 * Nothing else in the app needs to change.
 */

/**
 * The one curriculum icon for the whole app — navbar, homepage, 404.
 * It lives here because three copies of an emoji drifted apart once already.
 * A school backpack is a familiar cue for a child's learning adventure.
 */
export const CURRICULUM_ICON = "🎒";

export const CURRICULUM_YEARS = [1, 2, 3, 4, 5, 6];

export const CURRICULUM_SUBJECTS = [
  { id: "math", name: "Maths", icon: "🧮" },
  { id: "english", name: "English", icon: "📚" },
  { id: "geography", name: "Geography", icon: "🌍" },
  { id: "science", name: "Science", icon: "🔬" },
  { id: "history", name: "History", icon: "🏛️" },
  { id: "art", name: "Art & Design", icon: "🎨" },
  { id: "computing", name: "Computing", icon: "💻" },
  { id: "design", name: "Design & Technology", icon: "🛠️" },
  { id: "french", name: "French", icon: "🥖" },
  { id: "music", name: "Music", icon: "🎵" },
  { id: "pe", name: "PE", icon: "⚽" },
  { id: "wellbeing", name: "Relationships & Health", icon: "💛" },
];

const CURRICULA = [
  // Year 6 (docs/curriculum/year-6-*.md, key-stage-2-history.md), built one subject at a time from 2026-11.
  // The Year 6 award is Maths, English and Science (owner decision 2026-11-04, enabled 2026-11-08 once
  // all three existed). Other Year 6 subjects stay outside the award.
  { year: 6, subject: "math", available: true, load: () => year6MathCurriculum },
  { year: 6, subject: "english", available: true, load: () => year6EnglishCurriculum },
  { year: 6, subject: "science", available: true, load: () => year6ScienceCurriculum },
  { year: 6, subject: "history", available: true, countsTowardYear: false, load: () => year6HistoryCurriculum },
  { year: 6, subject: "geography", available: true, countsTowardYear: false, load: () => year6GeographyCurriculum },
  // Year 6 Computing (key-stage-2-computing.md), staged from 2026-11-09: outside the award.
  { year: 6, subject: "computing", available: true, countsTowardYear: false, load: () => year6ComputingCurriculum },
  // Year 6 French (key-stage-2-languages.md), staged from 2026-11-09: outside the award.
  { year: 6, subject: "french", available: true, countsTowardYear: false, load: () => year6FrenchCurriculum },
  // Year 6 Music (key-stage-2-music.md), staged from 2026-11-30: outside the award.
  { year: 6, subject: "music", available: true, countsTowardYear: false, load: () => year6MusicCurriculum },
  // Year 6 Art, Design & Technology, PE and Relationships & Health (key-stage-2-*.md,
  // primary-relationships-and-health-education.md), staged from 2026-11-30: outside the award.
  { year: 6, subject: "art", available: true, countsTowardYear: false, load: () => year6ArtCurriculum },
  { year: 6, subject: "design", available: true, countsTowardYear: false, load: () => year6DesignCurriculum },
  { year: 6, subject: "pe", available: true, countsTowardYear: false, load: () => year6PeCurriculum },
  { year: 6, subject: "wellbeing", available: true, countsTowardYear: false, load: () => year6WellbeingCurriculum },
  // Year 5 (docs/curriculum/year-5-*.md, key-stage-2-*.md), built 2026-11.
  { year: 5, subject: "math", available: true, load: () => year5MathCurriculum },
  { year: 5, subject: "english", available: true, load: () => year5EnglishCurriculum },
  { year: 5, subject: "science", available: true, load: () => year5ScienceCurriculum },
  // The Year 5 award is Maths, English and Science (owner decision 2026-11-04).
  { year: 5, subject: "history", available: true, countsTowardYear: false, load: () => year5HistoryCurriculum },
  { year: 5, subject: "geography", available: true, countsTowardYear: false, load: () => year5GeographyCurriculum },
  // The other compulsory KS2 subjects (docs/curriculum/key-stage-2-*.md and
  // primary-relationships-and-health-education.md) stay outside year awards.
  { year: 5, subject: "art", available: true, countsTowardYear: false, load: () => year5ArtCurriculum },
  { year: 5, subject: "computing", available: true, countsTowardYear: false, load: () => year5ComputingCurriculum },
  { year: 5, subject: "design", available: true, countsTowardYear: false, load: () => year5DesignCurriculum },
  { year: 5, subject: "french", available: true, countsTowardYear: false, load: () => year5FrenchCurriculum },
  { year: 5, subject: "music", available: true, countsTowardYear: false, load: () => year5MusicCurriculum },
  { year: 5, subject: "pe", available: true, countsTowardYear: false, load: () => year5PeCurriculum },
  { year: 5, subject: "wellbeing", available: true, countsTowardYear: false, load: () => year5WellbeingCurriculum },
  // Geography is excluded from existing overall year awards.
  { year: 1, subject: "geography", available: true, countsTowardYear: false, load: () => year1GeographyCurriculum },
  { year: 2, subject: "geography", available: true, countsTowardYear: false, load: () => year2GeographyCurriculum },
  { year: 3, subject: "geography", available: true, countsTowardYear: false, load: () => year3GeographyCurriculum },
  { year: 4, subject: "geography", available: true, countsTowardYear: false, load: () => year4GeographyCurriculum },
  // All 18 topics built; preserve existing Year 4 awards.
  { year: 4, subject: "history", available: true, countsTowardYear: false, load: () => year4HistoryCurriculum },
  // All 22 topics built; owner approved inclusion in the Year 3 award, 2026-10-12.
  { year: 3, subject: "history", available: true, load: () => year3HistoryCurriculum },
  // All 17 topics built; preserve existing Year 2 awards until owner review.
  { year: 2, subject: "history", available: true, countsTowardYear: false, load: () => year2HistoryCurriculum },
  // Approved 2026-10-12 (docs/curriculum/key-stage-1-history.md); all 14
  // topics built. Counts toward the Year 1 award (owner decision 2026-10-12).
  { year: 1, subject: "history", available: true, load: () => year1HistoryCurriculum },
  { year: 4, subject: "science", available: true, load: () => year4ScienceCurriculum },
  { year: 4, subject: "math", available: true, load: () => year4MathCurriculum },
  { year: 1, subject: "math", available: true, load: () => year1MathCurriculum },
  { year: 2, subject: "english", available: true, load: () => year2EnglishCurriculum },
  {
    // Approved 2026-10-11 (docs/curriculum/year-1-english.md). Year 1 has
    // English and Maths are implemented.
    year: 1,
    subject: "english",
    available: true,
    load: () => year1EnglishCurriculum,
  },
  { year: 3, subject: "science", available: true, load: () => year3ScienceCurriculum },
  // Approved 2026-10-11 (docs/curriculum/year-1-science.md).
  { year: 1, subject: "science", available: true, load: () => year1ScienceCurriculum },
  // Approved 2026-10-11 (docs/curriculum/year-2-science.md).
  { year: 2, subject: "science", available: true, load: () => year2ScienceCurriculum },
  {
    year: 2,
    subject: "math",
    available: true,
    load: () => year2MathCurriculum,
  },
  {
    year: 3,
    subject: "math",
    available: true,
    load: () => year3MathCurriculum,
  },
  {
    // Approved 2026-10-01 (docs/curriculum/year-3-and-4-english.md). Topics
    // show as "Coming soon" until their challenge files exist.
    year: 3,
    subject: "english",
    available: true,
    load: () => year3EnglishCurriculum,
  },
  {
    // Approved 2026-10-01.
    year: 4,
    subject: "english",
    available: true,
    load: () => year4EnglishCurriculum,
  },
];

/** Returns the registry entry for a year/subject, or undefined. */
export function findCurriculum(year, subject) {
  const y = Number(year);
  return CURRICULA.find(
    (entry) => entry.year === y && entry.subject === subject && entry.available
  );
}

/** True when a curriculum exists for this year/subject pair. */
export function isCurriculumAvailable(year, subject) {
  return Boolean(findCurriculum(year, subject));
}

/**
 * True when this curriculum is part of its year's award (the year certificate
 * and the "finished the year" milestone). A curriculum still being built is
 * registered with `countsTowardYear: false`: children can play it, but a year
 * they had already finished is not taken away from them.
 */
export function countsTowardYear(year, subject) {
  return entryCountsTowardYear(findCurriculum(year, subject));
}

/** The rule itself, for one registry entry (exported for tests). */
export function entryCountsTowardYear(entry) {
  return Boolean(entry) && entry.countsTowardYear !== false;
}

/** The subject ids a year's award needs, optionally leaving one out. */
export function yearAwardSubjectIds(year, except) {
  return CURRICULUM_SUBJECTS.map((s) => s.id).filter((id) => id !== except && countsTowardYear(year, id));
}

/** True when at least one subject is available for this year. */
export function isYearAvailable(year) {
  return CURRICULUM_SUBJECTS.some((s) => isCurriculumAvailable(year, s.id));
}

/** Returns the curriculum data array, or null when unavailable. */
export function loadCurriculum(year, subject) {
  const entry = findCurriculum(year, subject);
  return entry ? entry.load() : null;
}

/** Display name for a subject id, falling back to the raw id. */
export function getSubjectName(subjectId) {
  return CURRICULUM_SUBJECTS.find((s) => s.id === subjectId)?.name ?? subjectId;
}
