import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BALANCE_STEPS, COLLECT_STEPS, activityFlightAccepts, activityFlightWave, balanceValue, collectionAccepts, collectionWave,
  createSpaceActivityState, makeSpaceActivity, reduceSpaceActivity, stationGateLabels,
} from './spaceMathActivities.js';

const start = activity => reduceSpaceActivity(createSpaceActivityState(), { type: 'START', activity });
const send = (s, type, extra = {}) => reduceSpaceActivity(s, { type, roundId: s.roundId, ...extra });

test('every generated activity is solvable with the visible controls, at every range, sum type and RNG boundary', () => {
  for (let i = 0; i <= 100; i++) {
    const rng = () => Math.min(i / 100, .999999999);
    for (const limit of [10, 20, 50]) {
      const collect = makeSpaceActivity('collect', { limit }, rng);
      assert.ok(collect.target >= 6 && collect.target <= limit);
      assert.deepEqual(collect.steps, COLLECT_STEPS[limit]);
      for (const ops of [['+'], ['−'], ['×'], ['+', '−', '×']]) {
        const balance = makeSpaceActivity('balance', { limit, ops }, rng), value = balanceValue(balance);
        const label = JSON.stringify(balance);
        assert.ok(ops.includes(balance.op), label);
        assert.ok(balance.a > 0 && balance.b > 0 && value >= 2 && value <= limit, label);
        assert.ok(balance.base >= 1 && balance.base < value, label);
        assert.deepEqual(balance.steps, BALANCE_STEPS[limit]);
      }
    }
    for (const limit of [10, 20]) for (const aliens of [2, 3, 4, 'mix']) {
      const share = makeSpaceActivity('share', { limit, aliens }, rng);
      assert.ok(share.aliens >= 2 && share.aliens <= 4 && share.total <= limit && share.total >= share.aliens);
      if (aliens !== 'mix') assert.equal(share.aliens, aliens);
      assert.equal(share.total % share.aliens, 0);
    }
  }
  assert.equal(makeSpaceActivity('collect', 20, () => 0).target, 8, 'a bare number is the limit');
  assert.equal(makeSpaceActivity('share', { limit: 50 }, () => .999).total <= 10, true, 'unknown limits fall back to 10');
  assert.deepEqual(stationGateLabels('balance', { limit: 50 }), ['+1', '+5', '+10', '−1', '−5', '−10', 'Dock']);
});

test('balance gates change each wave, always include a step towards balance and stay within the station', () => {
  for (const limit of [10, 20, 50]) for (let i = 0; i < 200; i++) {
    const activity = makeSpaceActivity('balance', { limit, ops: ['+', '−', '×'] });
    let s = start(activity), waves = 0;
    const shapes = new Set();
    while (s.phase === 'active' && waves < 60) {
      const wave = activityFlightWave(s), cargo = s.cargo.length, need = balanceValue(activity) - activity.base - cargo;
      assert.equal(wave.options.length, 4); assert.equal(wave.options.filter(o => o === 'Dock').length, 1);
      assert.equal(new Set(wave.options).size, 4, wave.options.join());
      shapes.add(wave.options.join());
      wave.flightActions.forEach((action, lane) => { if (action.type === 'cargo') assert.ok(activityFlightAccepts(wave, lane), `${wave.options} at ${cargo}`); });
      const lane = need === 0 ? wave.options.indexOf('Dock')
        : wave.flightActions.findIndex(a => a.type === 'cargo' && Math.sign(a.delta) === Math.sign(need) && Math.abs(a.delta) <= Math.abs(need));
      assert.ok(lane >= 0, `a helpful gate at need ${need}: ${wave.options}`);
      s = send(s, 'FLY', { lane }); waves++;
    }
    assert.equal(s.solved, 1, JSON.stringify(activity));
    if (waves > 2) assert.ok(shapes.size > 1, 'gates vary between waves');
  }
});

test('collector accepts different combinations, rejects overshoots, and scores docking only once', () => {
  for (const values of [[2, 3, 4], [4, 4, 1], [3, 3, 3]]) {
    let s = start({ kind: 'collect', target: 9 });
    for (const value of values) {
      const previous = s;
      const wave = collectionWave(s.activity, s.cargo);
      assert.equal(collectionAccepts(wave, value), true);
      s = send(s, 'COLLECT', { lane: value - 1 });
      assert.equal(reduceSpaceActivity(s, { type: 'COLLECT', lane: value - 1, roundId: previous.roundId }), s);
    }
    assert.equal(s.solved, 0);
    s = send(s, 'CHECK');
    assert.equal(s.solved, 1);
    assert.equal(send(s, 'CHECK'), s);
  }
  let s = start({ kind: 'collect', target: 6 });
  s = send(s, 'CHECK'); assert.equal(s.solved, 0);
  s = send(s, 'COLLECT', { lane: 3 });
  const wave = collectionWave(s.activity, s.cargo);
  assert.equal(collectionAccepts(wave, 3), false);
  s = send(s, 'COLLECT', { lane: 2 });
  assert.deepEqual(s.cargo, [4]); assert.equal(s.result.correct, false);
  s = send(s, 'UNDO'); assert.deepEqual(s.cargo, []);
});

test('balance checks both expressions, allows removal, and resets manipulative state for the next activity', () => {
  let s = start({ kind: 'balance', a: 4, b: 3, base: 5, limit: 10 });
  s = send(s, 'CHECK'); assert.equal(s.result.correct, false);
  for (let i = 0; i < 3; i++) s = send(s, 'CARGO', { delta: 1 });
  s = send(s, 'CARGO', { delta: -1 });
  s = send(s, 'CHECK'); assert.equal(s.solved, 1); assert.equal(s.result.firstTry, false);
  s = reduceSpaceActivity(s, { type: 'NEXT', activity: { kind: 'share', aliens: 3, total: 6 } });
  assert.deepEqual(s.cargo, []); assert.deepEqual(s.loads, [0, 0, 0]);
  assert.equal(s.result, null); assert.equal(s.hadMiss, false); assert.equal(s.solved, 1);
});

test('sharing preserves every crystal, rejects unequal and incomplete groups, and supports correction', () => {
  let s = start({ kind: 'share', aliens: 3, total: 6 });
  s = send(s, 'CHECK'); assert.equal(s.solved, 0);
  for (let i = 0; i < 6; i++) s = send(s, 'SHARE', { alien: 0, delta: 1 });
  assert.equal(send(s, 'SHARE', { alien: 1, delta: 1 }), s);
  s = send(s, 'CHECK'); assert.equal(s.solved, 0);
  for (const alien of [1, 1, 2, 2]) {
    s = send(s, 'SHARE', { alien: 0, delta: -1 });
    s = send(s, 'SHARE', { alien, delta: 1 });
  }
  assert.deepEqual(s.loads, [2, 2, 2]);
  s = send(s, 'CHECK'); assert.equal(s.solved, 1);
});

test('paused/help states reject answers; stale and invalid events cannot change cargo or allocations', () => {
  let s = start({ kind: 'collect', target: 9 });
  for (const lane of [-1, 4, NaN, .5]) assert.equal(send(s, 'COLLECT', { lane }), s);
  assert.equal(reduceSpaceActivity(s, { type: 'COLLECT', roundId: 0, lane: 1 }), s);
  s = send(s, 'HELP'); assert.equal(send(s, 'COLLECT', { lane: 1 }), s);
  s = reduceSpaceActivity(s, { type: 'PAUSE' }); assert.equal(send(s, 'HELP'), s);
  s = reduceSpaceActivity(s, { type: 'RESUME' }); s = send(s, 'HELP');
  assert.equal(s.assisted, true);
  s = send(s, 'COLLECT', { lane: 0 }); s = send(s, 'RESET'); assert.deepEqual(s.cargo, []);
});

test('share: Deal gives everyone one, a fair share asks "how many each?", and only the right number completes it', () => {
  let s = start({ kind: 'share', aliens: 3, total: 6 });
  assert.deepEqual(activityFlightWave(s).options, ['Alien 1', 'Alien 2', 'Alien 3', 'Deal']);
  s = send(s, 'FLY', { lane: 0 }); s = send(s, 'FLY', { lane: 3 });
  assert.deepEqual(s.loads, [2, 1, 1]);
  s = send(s, 'FLY', { lane: 3 }); assert.deepEqual(s.loads, [2, 1, 1], 'Deal with too few crystals is harmless');
  assert.equal(s.result, null);
  s = send(s, 'FLY', { lane: 1 }); s = send(s, 'FLY', { lane: 2 });
  assert.equal(s.stage, 'answer'); assert.equal(s.solved, 0);
  const wave = activityFlightWave(s);
  assert.equal(new Set(wave.options).size, 4); assert.ok(wave.options.includes(2));
  s = send(s, 'FLY', { lane: wave.options.findIndex(n => n !== 2) });
  assert.equal(s.result.correct, false); assert.equal(s.stage, 'answer');
  s = send(s, 'FLY', { lane: activityFlightWave(s).options.indexOf(2), nextActivity: { kind: 'share', aliens: 2, total: 4 } });
  assert.equal(s.solved, 1); assert.equal(s.result.solvedText, '6 ÷ 3 = 2'); assert.equal(s.stage, 'build');
  assert.deepEqual(s.loads, [0, 0]);
});

test('streak: activities right first time in a row count up; a miss or help starts again', () => {
  const next = { kind: 'collect', target: 3, steps: [1, 2, 3] };
  let s = start(next);
  s = send(s, 'FLY', { lane: 2 }); s = send(s, 'FLY', { lane: 0, nextActivity: next }); assert.equal(s.streak, 1);
  s = send(s, 'FLY', { lane: 2 }); s = send(s, 'FLY', { lane: 0, nextActivity: next }); assert.equal(s.streak, 2);
  s = send(s, 'FLY', { lane: 1 }); s = send(s, 'FLY', { lane: 1 }); assert.equal(s.result.correct, false); assert.equal(s.streak, 0);
  s = send(s, 'HELP'); assert.equal(s.streak, 0);
});
