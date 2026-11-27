// Manipulative activities share the Solar scene, but never learner progress.
// Laser Blast is the one answer flight; the stations are flown through gates,
// and every gate can also be blasted with the laser. `short` names the mode
// tile; `how` is the one-line instruction (spoken and shown in help).
export const SPACE_MATH_MODES = [
  { id: 'laser', icon: '💥', title: 'Laser Blast', short: 'Blast',
    how: 'Steer to the right answer, then blast it or fly through it.' },
  { id: 'collect', icon: '⭐', title: 'Target Collector', short: 'Collect',
    how: 'Blast or fly through stars to make the target. Undo takes the last star off. Then dock.' },
  { id: 'balance', icon: '⚖️', title: 'Balance the Space Station', short: 'Balance',
    how: 'Load or unload crystals until both sides weigh the same. Then dock.' },
  { id: 'share', icon: '👽', title: 'Alien Sharing Station', short: 'Share',
    how: 'Give every alien the same number of crystals. Deal gives each alien one. Then say how many each.' },
];

// Each station's choices. Gates change with how big the numbers are, so big
// numbers never mean dozens of +1 passes.
export const STATION_LIMITS = { collect: [10, 20, 50], balance: [10, 20, 50], share: [10, 20] };
export const COLLECT_STEPS = { 10: [1, 2, 3], 20: [1, 2, 5], 50: [2, 5, 10] };
export const BALANCE_STEPS = { 10: [1, 2, 3], 20: [1, 2, 5], 50: [1, 5, 10] };
export const BALANCE_OPS = ['+', '−', '×'];
export const ALIEN_CHOICES = [2, 3, 4];
export const DEFAULT_STATION_SETTINGS = { limit: 10, ops: ['+'], aliens: 'mix' };

const integer = (min, max, rng) => min + Math.floor(rng() * (max - min + 1));
const stationLimit = (mode, limit) => ((STATION_LIMITS[mode] ?? [10, 20]).includes(limit) ? limit : 10);

/** The left side's value: `a op b`. Older activities have no `op` and add. */
export const balanceValue = q => (q.op === '−' ? q.a - q.b : q.op === '×' ? q.a * q.b : q.a + q.b);
export const balanceLeft = q => `${q.a} ${q.op ?? '+'} ${q.b}`;

/**
 * A new activity. `options` is the station's settings (`limit`, Balance's
 * `ops`, Share's `aliens`); a bare number is read as the limit.
 */
export function makeSpaceActivity(mode, options = {}, rng = Math.random) {
  const o = typeof options === 'number' ? { limit: options } : options ?? {};
  const limit = stationLimit(mode, o.limit);
  if (mode === 'collect') return { kind: mode, target: integer({ 10: 6, 20: 8, 50: 15 }[limit], limit, rng), steps: COLLECT_STEPS[limit] };
  if (mode === 'balance') {
    const ops = (o.ops ?? []).filter(op => BALANCE_OPS.includes(op));
    const op = (ops.length ? ops : ['+'])[integer(0, Math.max(0, ops.length - 1), rng)];
    let a, b;
    if (op === '−') { a = integer(5, limit, rng); b = integer(1, a - 2, rng); }
    else if (op === '×') {
      const pairs = [];
      for (let x = 2; x <= 10; x++) for (let y = 2; y <= 10; y++) if (x * y <= limit) pairs.push([x, y]);
      [a, b] = pairs[integer(0, pairs.length - 1, rng)];
    } else { const total = integer(5, limit, rng); a = integer(1, total - 1, rng); b = total - a; }
    const q = { kind: mode, a, b, op, limit, steps: BALANCE_STEPS[limit] };
    return { ...q, base: integer(1, balanceValue(q) - 1, rng) };
  }
  const aliens = ALIEN_CHOICES.includes(o.aliens) ? o.aliens : integer(2, 4, rng);
  const most = Math.floor(limit / aliens);
  return { kind: 'share', aliens, total: aliens * integer(Math.min(2, most), most, rng) };
}

/** The gates a station shows before Start, for the setup card. */
export function stationGateLabels(mode, settings = {}) {
  const limit = stationLimit(mode, settings.limit);
  if (mode === 'collect') return [...COLLECT_STEPS[limit].map(String), 'Undo', 'Dock'];
  if (mode === 'balance') return [...BALANCE_STEPS[limit].map(n => `+${n}`), ...BALANCE_STEPS[limit].map(n => `−${n}`), 'Dock'];
  return ['Alien', 'Deal', 'Pick up'];
}

export const collectedTotal = cargo => cargo.reduce((sum, value) => sum + value, 0);
export function collectionAccepts(question, value) {
  return Number.isInteger(value) && value > 0 && question.collection.total + value <= question.collection.target;
}
export function collectionWave(activity, cargo) {
  return {
    key: `collect-${activity.target}-${cargo.join('-')}`, kind: 'collect', dressing: 'star',
    prompt: `Make ${activity.target}`, options: [1, 2, 3, 4], answer: null,
    collection: { target: activity.target, total: collectedTotal(cargo) },
  };
}

// A steady shuffle: the same wave always shows the same gates (the reducer
// and the scene both read it), but each new wave looks different.
function wobble(seed, salt) {
  let x = (Math.imul(seed + 1, 0x9e3779b1) ^ Math.imul(salt + 7, 0x85ebca6b)) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b); x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
}
const signed = d => (d > 0 ? `+${d}` : `−${-d}`);

/**
 * Balance: three load gates and Dock, different every wave. One gate always
 * moves towards balance without passing it, so the station can always be
 * balanced; the others may tempt an overshoot that needs unloading.
 */
export function balanceGates(q, cargo, seed) {
  const steps = q.steps ?? [1, 2];
  const need = balanceValue(q) - q.base - cargo;
  const all = [...steps, ...steps.map(n => -n)].filter(d => cargo + d >= 0 && cargo + d <= q.limit);
  const helpful = all.filter(d => need !== 0 && Math.sign(d) === Math.sign(need) && Math.abs(d) <= Math.abs(need));
  const picks = helpful.length ? [helpful[Math.floor(wobble(seed, 1) * helpful.length)]] : [];
  for (const d of [...all].sort((x, y) => wobble(seed, x + 100) - wobble(seed, y + 100))) if (picks.length < 3 && !picks.includes(d)) picks.push(d);
  const gates = picks.sort((x, y) => y - x).map(delta => ({ type: 'cargo', delta }));
  gates.splice(Math.floor(wobble(seed, 2) * 4), 0, { type: 'dock' });
  return gates;
}

/** Share's last step: four numbers for "how many each?", the answer among near misses. */
function shareAnswers(q, seed) {
  const each = q.total / q.aliens;
  const out = [each];
  for (const n of [each + 1, each - 1, q.aliens, each + 2, q.total, each + 3]) if (out.length < 4 && n >= 0 && !out.includes(n)) out.push(n);
  return out.sort((x, y) => wobble(seed, x + 300) - wobble(seed, y + 300));
}

/** Every action is a destination flown through (or blasted) by the rocket. */
export function activityFlightWave(s) {
  const q = s.activity;
  let options, flightActions;
  if (q.kind === 'collect') {
    const full = collectedTotal(s.cargo) === q.target, steps = q.steps ?? [1, 2, 3];
    options = full ? ['Dock', 'Undo', 'Dock', 'Undo'] : [...steps.map(String), 'Undo'];
    flightActions = full ? [{ type: 'dock' }, { type: 'undo' }, { type: 'dock' }, { type: 'undo' }]
      : [...steps.map(value => ({ type: 'collect', value })), { type: 'undo' }];
  } else if (q.kind === 'balance') {
    flightActions = balanceGates(q, s.cargo.length, s.roundId);
    options = flightActions.map(action => (action.type === 'dock' ? 'Dock' : signed(action.delta)));
  } else if (s.stage === 'answer') {
    options = shareAnswers(q, s.roundId);
    flightActions = options.map(value => ({ type: 'answer', value }));
  } else {
    const pickup = collectedTotal(s.loads) === q.total;
    options = Array.from({ length: 4 }, (_, i) => (i < q.aliens ? `${pickup ? 'Pick up' : 'Alien'} ${i + 1}` : pickup ? 'Cruise' : 'Deal'));
    flightActions = options.map((_, i) => (i < q.aliens ? { type: 'share', alien: i, delta: pickup ? -1 : 1 } : pickup ? { type: 'cruise' } : { type: 'deal' }));
  }
  return { key: `activity-${s.roundId}`, kind: 'spaceActivity', options, flightActions, answer: null,
    dressing: q.kind === 'collect' ? 'star' : 'ring',
    station: { ...q, cargo: [...s.cargo], loads: [...s.loads], stage: s.stage ?? 'build' } };
}

export function activityFlightAccepts(wave, lane) {
  const action = wave.flightActions[lane], q = wave.station;
  if (!action) return false;
  if (action.type === 'collect') return collectedTotal(q.cargo) + action.value <= q.target;
  if (action.type === 'undo') return q.cargo.length > 0;
  if (action.type === 'cargo') return q.cargo.length + action.delta >= 0 && q.cargo.length + action.delta <= q.limit;
  if (action.type === 'share') return action.delta > 0 ? collectedTotal(q.loads) < q.total : q.loads[action.alien] > 0;
  if (action.type === 'deal') return q.total - collectedTotal(q.loads) >= q.aliens;
  if (action.type === 'answer') return action.value * q.aliens === q.total;
  if (action.type === 'dock') return q.kind === 'collect' ? collectedTotal(q.cargo) === q.target : q.base + q.cargo.length === balanceValue(q);
  return true;
}

export function createSpaceActivityState(roundId = 0) {
  return { phase: 'setup', roundId, activity: null, cargo: [], loads: [], stage: 'build', paused: false,
    helpOpen: false, assisted: false, hadMiss: false, solved: 0, streak: 0, result: null, resultId: 0 };
}
const fresh = (s, activity) => ({ ...s, phase: 'active', roundId: s.roundId + 1, activity,
  cargo: [], loads: activity.kind === 'share' ? Array(activity.aliens).fill(0) : [], stage: 'build',
  helpOpen: false, assisted: false, hadMiss: false, result: null });
/** Collect and Balance: the target is met. Share: every crystal given out fairly. */
export function spaceActivityCorrect(s) {
  const q = s.activity;
  if (q.kind === 'collect') return collectedTotal(s.cargo) === q.target;
  if (q.kind === 'balance') return q.base + s.cargo.length === balanceValue(q);
  return s.loads.reduce((sum, n) => sum + n, 0) === q.total && s.loads.every(n => n === s.loads[0]);
}
const solvedText = s => (s.activity.kind === 'collect' ? `${s.cargo.join(' + ')} = ${s.activity.target}`
  : s.activity.kind === 'balance' ? `${balanceLeft(s.activity)} = ${s.activity.base} + ${s.cargo.length}`
    : `${s.activity.total} ÷ ${s.activity.aliens} = ${s.loads[0]}`);
// Right first time, back to back, powers the rocket up (as in Laser Blast); any slip starts again.
const result = (s, correct) => {
  const firstTry = !s.hadMiss && !s.assisted;
  return { ...s, phase: correct ? 'solved' : s.phase,
    solved: s.solved + Number(correct), hadMiss: s.hadMiss || !correct, resultId: s.resultId + 1,
    streak: correct && firstTry ? s.streak + 1 : 0,
    result: { id: s.resultId + 1, correct, firstTry, solvedText: correct ? solvedText(s) : null } };
};
const finish = (checked, nextActivity) => (checked.result.correct && nextActivity ? { ...fresh(checked, nextActivity), result: checked.result } : checked);

export function reduceSpaceActivity(s, a) {
  if (a.type === 'START') return s.phase === 'setup' ? { ...fresh(s, a.activity), streak: 0 } : s;
  if (a.type === 'NEXT') return s.phase === 'solved' && !s.paused ? fresh(s, a.activity) : s;
  if (a.type === 'PAUSE') return s.phase !== 'setup' ? { ...s, paused: true } : s;
  if (a.type === 'RESUME') return { ...s, paused: false };
  if (s.paused || s.phase !== 'active' || a.roundId !== s.roundId) return s;
  if (a.type === 'HELP') return { ...s, helpOpen: !s.helpOpen, assisted: true, streak: 0 };
  if (s.helpOpen) return s;
  switch (a.type) {
    case 'FLY': {
      if (!Number.isInteger(a.lane) || a.lane < 0 || a.lane > 3) return s;
      const wave = activityFlightWave(s), action = wave.flightActions[a.lane];
      let next = { ...s, roundId: s.roundId + 1, result: null };
      // Empty undo, pick-up and deal bays are harmless: keep flying and keep the work.
      if (!activityFlightAccepts(wave, a.lane)) return ['undo', 'share', 'deal'].includes(action.type) ? next : result(next, false);
      if (action.type === 'answer') return finish(result(next, true), a.nextActivity);
      if (action.type === 'collect') next.cargo = [...s.cargo, action.value];
      if (action.type === 'undo') next.cargo = s.cargo.slice(0, -1);
      if (action.type === 'cargo') next.cargo = Array(s.cargo.length + action.delta).fill(1);
      if (action.type === 'share') next.loads = s.loads.map((n, i) => n + (i === action.alien ? action.delta : 0));
      if (action.type === 'deal') next.loads = s.loads.map(n => n + 1);
      if (action.type === 'dock') return finish(result(next, spaceActivityCorrect(next)), a.nextActivity);
      // Every crystal given out: fair shares move on to "how many each?"; unfair ones need fixing.
      if (['share', 'deal'].includes(action.type) && action.delta !== -1 && collectedTotal(next.loads) === s.activity.total) {
        return spaceActivityCorrect(next) ? { ...next, stage: 'answer' } : result(next, false);
      }
      return next;
    }
    case 'CHECK': return result(s, spaceActivityCorrect(s));
    case 'COLLECT': {
      if (s.activity.kind !== 'collect' || !Number.isInteger(a.lane) || a.lane < 0 || a.lane > 3) return s;
      const wave = collectionWave(s.activity, s.cargo), value = wave.options[a.lane];
      if (collectedTotal(s.cargo) === s.activity.target) return s;
      const next = { ...s, roundId: s.roundId + 1 };
      return collectionAccepts(wave, value) ? { ...next, cargo: [...s.cargo, value], result: null } : result(next, false);
    }
    case 'UNDO': return s.activity.kind === 'collect' && s.cargo.length ? { ...s, cargo: s.cargo.slice(0, -1), roundId: s.roundId + 1, result: null } : s;
    case 'CARGO': {
      if (s.activity.kind !== 'balance' || ![1, -1].includes(a.delta)) return s;
      const count = s.cargo.length + a.delta;
      return count >= 0 && count <= s.activity.limit ? { ...s, cargo: Array(count).fill(1), result: null } : s;
    }
    case 'SHARE': {
      if (s.activity.kind !== 'share' || !Number.isInteger(a.alien) || a.alien < 0 || a.alien >= s.loads.length || ![1, -1].includes(a.delta)) return s;
      const remaining = s.activity.total - collectedTotal(s.loads);
      if ((a.delta > 0 && remaining === 0) || (a.delta < 0 && s.loads[a.alien] === 0)) return s;
      return { ...s, loads: s.loads.map((n, i) => n + (i === a.alien ? a.delta : 0)), result: null };
    }
    case 'RESET': return { ...s, cargo: [], loads: s.loads.map(() => 0), stage: 'build', roundId: s.roundId + 1, result: null };
    default: return s;
  }
}
