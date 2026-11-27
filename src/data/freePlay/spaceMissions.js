// Laser Blast's question sets: one flight, different things to find. Sums ask
// Arithmetic Practice's questions (spaceArithmeticQuestions.js); Make 10 and
// Count in steps have their own small generators below. Nothing is timed,
// nothing can be lost and nothing is stored: progress comes from the session's
// right answers. Ids are kept from the older missions so best streaks carry on.
import { makeSpaceQuestion } from './spaceArithmeticQuestions.js';

export const MISSIONS = [
  { id: 'blaster', emoji: '➕', title: 'Sums', short: 'Sums', questions: 'practice', dressing: 'ring' },
  { id: 'bonds', emoji: '🔟', title: 'Number bonds', short: 'Bonds', questions: 'bonds', dressing: 'star' },
  { id: 'skip', emoji: '🦘', title: 'Count in steps', short: 'Steps', questions: 'skip', dressing: 'ring' },
];
export const missionById = id => MISSIONS.find(m => m.id === id) ?? MISSIONS[0];

// Number bonds: targets 5, 10, 20 and 100 (in tens), or a mix of every target
// from 5 to 20. Shapes: the missing part in an addition (`3 + ? = 10`,
// `? + 3 = 10`) or a subtraction (`10 − ? = 3`, `10 − 3 = ?`). The missing
// number is always the bond partner, so the same picture helps every shape.
export const BOND_TARGETS = [5, 10, 20, 100];
export const BOND_MIX = 'mix';
export const BOND_SHAPES = ['add', 'take'];
export const SKIP_STEPS = [2, 3, 4, 5, 10];
export const DEFAULT_MISSION_SETTINGS = { mission: 'blaster', bondTarget: 10, bondShapes: ['add'], skipStep: 2 };

const randomInt = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const shuffle = list => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
};
/** Four unique options: the answer, then the first allowed wrong ones in order of preference. */
function options(answer, preferred, allowed) {
  const out = [answer];
  for (const n of preferred) if (out.length < 4 && allowed(n) && !out.includes(n)) out.push(n);
  return shuffle(out);
}
const bondPrompt = (a, target, shape) => ({
  'add-right': `${a} + ? = ${target}`, 'add-left': `? + ${a} = ${target}`,
  'take-gap': `${target} − ? = ${a}`, 'take-end': `${target} − ${a} = ?`,
})[shape];

/**
 * Number bonds to `target` (a number, or 'mix' for any target from 5 to 20).
 * Bonds to 100 use tens (Year 2). `shapes` picks addition, subtraction or
 * both. Wrong options are near misses and `a` itself, the number a child may copy.
 */
export function makeBondQuestion(target = 10, previousKey = null, shapes = ['add']) {
  const kinds = (shapes ?? []).filter(k => BOND_SHAPES.includes(k));
  const pool = (kinds.length ? kinds : ['add']).flatMap(k => (k === 'add' ? ['add-right', 'add-left'] : ['take-gap', 'take-end']));
  let a, total, shape, prompt;
  for (let i = 0; i < 4; i++) {
    total = target === BOND_MIX ? randomInt(5, 20) : target;
    const unit = total === 100 ? 10 : 1;
    a = randomInt(0, total / unit) * unit;
    shape = pool[randomInt(0, pool.length - 1)];
    prompt = bondPrompt(a, total, shape);
    if (prompt !== previousKey) break;
  }
  const unit = total === 100 ? 10 : 1;
  const answer = total - a;
  const near = [answer + unit, answer - unit, a, answer + 2 * unit, answer - 2 * unit, answer + 3 * unit, answer - 3 * unit];
  return {
    key: prompt, prompt, answer, kind: 'bonds', parts: null, bond: { a, target: total, shape },
    options: options(answer, near, n => n >= 0 && n <= total && n % unit === 0),
  };
}

/**
 * Skip counting: four terms counting up in `step` from a multiple of it, with
 * one of the last three missing. The next and previous terms are always
 * tempting wrong options, so the child has to look at where the gap is.
 */
export function makeSkipQuestion(step = 2, previousKey = null) {
  let start, gap, prompt;
  for (let i = 0; i < 4; i++) {
    start = randomInt(0, 8) * step; gap = randomInt(1, 3);
    prompt = Array.from({ length: 4 }, (_, j) => (j === gap ? '?' : String(start + j * step))).join(', ');
    if (prompt !== previousKey) break;
  }
  const answer = start + gap * step;
  const near = [answer + step, answer - step, answer + 1, answer - 1, answer + 2 * step, answer + 2];
  return {
    key: prompt, prompt, answer, kind: 'skip', parts: null, skip: { step, start, gap },
    speech: `Count in ${step}s. ${prompt.replace('?', 'blank')}. What is the missing number?`,
    options: options(answer, near, n => n >= 0),
  };
}

/** The next question for the chosen set, with the thing its answers ride on (`dressing`). */
export function makeMissionQuestion(settings = {}, previousKey = null) {
  const mission = missionById(settings.mission);
  let question;
  if (mission.questions === 'bonds') {
    const target = BOND_TARGETS.includes(settings.bondTarget) || settings.bondTarget === BOND_MIX ? settings.bondTarget : 10;
    question = makeBondQuestion(target, previousKey, settings.bondShapes);
  }
  else if (mission.questions === 'skip') question = makeSkipQuestion(SKIP_STEPS.includes(settings.skipStep) ? settings.skipStep : 2, previousKey);
  else question = makeSpaceQuestion(settings, previousKey);
  // Calculation grids are wide ovals: they always fly in rings.
  return { ...question, dressing: question.reverse ? 'ring' : mission.dressing };
}

/**
 * Streak power-ups: right first time, back to back, and the rocket powers up.
 * Looks only (the speed never changes); any miss or Show me starts again.
 */
export const STREAK_TIERS = [
  { at: 3, id: 'blazing', emoji: '🔥', name: 'Blazing rocket', colour: 0xffb36b },
  { at: 6, id: 'lightning', emoji: '⚡', name: 'Lightning rocket', colour: 0xc6a8ff },
  { at: 10, id: 'rainbow', emoji: '🌈', name: 'Rainbow rocket', colour: null },
];
export const streakTier = streak => STREAK_TIERS.findLast(tier => streak >= tier.at) ?? null;
