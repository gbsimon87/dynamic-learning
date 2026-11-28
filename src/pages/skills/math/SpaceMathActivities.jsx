import { useCallback, useEffect, useImperativeHandle, useMemo, useReducer, useRef, useState } from 'react';
import {
  ALIEN_CHOICES, BALANCE_OPS, DEFAULT_STATION_SETTINGS, SPACE_MATH_MODES, STATION_LIMITS, activityFlightWave, balanceLeft, collectedTotal,
  createSpaceActivityState, makeSpaceActivity, reduceSpaceActivity, stationGateLabels,
} from '../../../data/freePlay/spaceMathActivities.js';
import { streakTier } from '../../../data/freePlay/spaceMissions.js';
import { useAnswerFeedback } from '../../../components/skills/useAnswerFeedback.js';
import AnswerFeedbackLine from '../../../components/skills/AnswerFeedbackLine.jsx';
import SpeakButton from '../../../components/challenge/SpeakButton.jsx';
import { mathToSpeech } from '../../../data/mathSpeech.js';
import SpaceMathFlightView from './SpaceMathFlightView.jsx';
import { FireButton, SpaceArrow, SpaceSetupShell, SpaceTools, SumText, TurboButton } from './SpaceControls.jsx';
import { isTypingTarget, resumeWhenFocused, useSpaceTurbo } from './useSpaceTurbo.js';
import './SpaceMathActivities.css';

// A worked example for each station, as a picture first (spoken label for screen readers).
const EXAMPLES = {
  collect: { picture: <>⭐3 + ⭐3 + ⭐3 <b>→</b> 🎯9</>, label: 'Example: 3 + 3 + 3 makes 9.' },
  balance: { picture: <>4 + 3 <b>⚖️</b> 5 + 2</>, label: 'Example: 4 + 3 balances 5 + 2.' },
  share: { picture: <>💎6 <b>→</b> 👽2 👽2 👽2 <b>→</b> 2 each</>, label: 'Example: 6 crystals shared by 3 aliens is 2 each.' },
};
function Example({ mode }) {
  const example = EXAMPLES[mode];
  return <p className="space-activity-example" role="img" aria-label={example.label}><span aria-hidden="true">{example.picture}</span></p>;
}
function Gates({ mode, settings }) {
  return <ul className="space-activity-gates" aria-label="Gates">{stationGateLabels(mode, settings).map(gate => <li key={gate}>{gate}</li>)}</ul>;
}

/** Where the activity stands, as a picture: the scene's station shows the same. */
function Progress({ s }) {
  const q = s.activity;
  if (q.kind === 'collect') {
    const total = collectedTotal(s.cargo);
    return <div className="space-activity-progress" role="status" aria-label={`Cargo ${total} of ${q.target}`}>
      <span className="space-activity-meter" aria-hidden="true"><span style={{ width: `${Math.min(100, (total / q.target) * 100)}%` }} /></span>
      <span aria-hidden="true">⭐ <strong>{total}</strong> / {q.target}{s.cargo.length > 1 && <small> · {s.cargo.join(' + ')}</small>}</span>
    </div>;
  }
  if (q.kind === 'balance') {
    const right = `${q.base} + ${s.cargo.length}`;
    return <div className="space-activity-progress is-balance" role="status" aria-label={`Station ${balanceLeft(q)} and ${right}`}>
      <span className="space-activity-pan" aria-hidden="true">{balanceLeft(q)}</span><span aria-hidden="true">⚖️</span><span className="space-activity-pan" aria-hidden="true">{right}</span>
    </div>;
  }
  const left = q.total - collectedTotal(s.loads);
  return <div className="space-activity-progress is-share" role="status" aria-label={`Ship ${left}. ${s.loads.map((n, i) => `Alien ${i + 1}: ${n}`).join(', ')}`}>
    <span className="space-activity-pan" aria-hidden="true">🚀 💎{left}</span>
    {s.loads.map((n, i) => <span key={i} className="space-activity-pan" aria-hidden="true">👽 <strong>{n}</strong></span>)}
  </div>;
}

/**
 * Target Collector, Balance the Space Station and Alien Sharing Station. Every
 * action is a gate flown through (or blasted) in the Solar scene; the goal and
 * a picture of progress float over the scene, and the card keeps the score
 * and the icon tools.
 */
export default function SpaceMathActivities({ mode, onModeChange, flightApi, forceStill, roundSequence, ref }) {
  const [s, dispatch] = useReducer(reduceSpaceActivity, roundSequence.current, createSpaceActivityState);
  const [settings, setSettings] = useState(DEFAULT_STATION_SETTINGS), [lane, setLane] = useState(1);
  const [reduced, setReduced] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);
  const [moment, setMoment] = useState(null);
  const latest = useRef(s), prepared = useRef(null), reported = useRef(null), heading = useRef(null), help = useRef(null), wasHelp = useRef(false), shownTier = useRef(0);
  const fb = useAnswerFeedback();
  const { answer, clear } = fb;
  const info = SPACE_MATH_MODES.find(m => m.id === mode), q = s.activity;
  const still = forceStill || reduced, playing = s.phase === 'active';
  const locked = s.paused || s.helpOpen || !playing;
  const wave = useMemo(() => (s.activity ? activityFlightWave(s) : null), [s]);
  const send = (type, extra = {}) => dispatch({ type, roundId: s.roundId, ...extra });
  useEffect(() => { latest.current = s; roundSequence.current = Math.max(roundSequence.current, s.roundId); }, [s, roundSequence]);
  useEffect(() => {
    const pause = () => dispatch({ type: 'PAUSE' });
    const hidden = () => { if (document.hidden) pause(); };
    const query = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const changed = () => setReduced(query.matches);
    window.addEventListener('blur', pause); document.addEventListener('visibilitychange', hidden); query?.addEventListener('change', changed);
    return () => { window.removeEventListener('blur', pause); document.removeEventListener('visibilitychange', hidden); query?.removeEventListener('change', changed); };
  }, []);
  useEffect(() => {
    flightApi?.setHot?.(false); flightApi?.setTier?.(null); flightApi?.setMission?.(null);
    return () => { flightApi?.setState?.({ blocked: true, phase: 'setup' }); flightApi?.setHot?.(false); flightApi?.setTier?.(null); };
  }, [flightApi]);
  // Turbo and the laser work here as in Laser Blast: the gates close in faster, or get blasted early.
  const turbo = useSpaceTurbo({ flying: playing && !still, locked, flightApi });
  // Streak power-ups, as in Laser Blast: activities done right first time in a row.
  const flying = playing && !still, hot = flying && s.streak >= 3, tier = flying ? streakTier(s.streak) : null;
  useEffect(() => { flightApi?.setHot?.(hot); }, [hot, flightApi]);
  useEffect(() => {
    flightApi?.setTier?.(tier?.id ?? null);
    const at = tier?.at ?? 0;
    if (at > shownTier.current) setMoment(`${tier.emoji} ${tier.name}!`);
    shownTier.current = at;
  }, [tier, flightApi]);
  useEffect(() => {
    if (!moment) return undefined;
    const timer = window.setTimeout(() => setMoment(null), 2600);
    return () => window.clearTimeout(timer);
  }, [moment]);
  useEffect(() => {
    if (playing && !still && prepared.current !== s.roundId) {
      prepared.current = s.roundId; flightApi?.prepareRound?.(wave, s.roundId);
    }
  }, [playing, still, s.roundId, wave, flightApi]);
  useEffect(() => { flightApi?.setState?.({ blocked: still || locked, phase: playing ? 'choosing' : 'setup' }); }, [playing, still, locked, s.roundId, flightApi]);
  useEffect(() => { if (playing) flightApi?.setLane?.(lane); }, [lane, playing, s.roundId, flightApi]);
  const fly = useCallback(({ lane: chosen, roundId }) => {
    const now = latest.current;
    if (now.phase !== 'active' || now.paused || now.helpOpen || now.roundId !== roundId) return;
    dispatch({ type: 'FLY', lane: chosen, roundId, nextActivity: makeSpaceActivity(mode, settings) });
  }, [mode, settings]);
  const crossing = useCallback(event => { if (!still) fly(event); }, [still, fly]);
  useImperativeHandle(ref, () => ({ crossing, stardust() {} }), [crossing]);
  useEffect(() => {
    if (locked) return undefined;
    const down = event => {
      if (isTypingTarget(event.target) || event.ctrlKey || event.metaKey || event.altKey) return;
      const key = event.key.toLowerCase();
      const direction = ['arrowleft', 'a'].includes(key) ? -1 : ['arrowright', 'd'].includes(key) ? 1 : 0;
      if (direction) { event.preventDefault(); setLane(n => Math.max(0, Math.min(3, n + direction))); }
      if (!event.repeat && [' ', 'f'].includes(key) && !event.target?.closest?.('button, a')) {
        event.preventDefault();
        if (still) fly({ lane, roundId: s.roundId }); else flightApi?.fire?.();
      }
    };
    window.addEventListener('keydown', down); return () => window.removeEventListener('keydown', down);
  }, [locked, still, lane, s.roundId, fly, flightApi]);
  // A finished activity: feedback, and fireworks in the scene.
  useEffect(() => {
    if (s.result && reported.current !== s.result.id) {
      reported.current = s.result.id; answer(s.result.correct, { firstTry: s.result.firstTry });
      if (s.result.correct) flightApi?.celebrate?.({ kind: 'activity' });
    } else if (!s.result) clear();
  }, [s.result, answer, clear, flightApi]);
  useEffect(() => { if (playing && !s.paused) heading.current?.focus({ preventScroll: true }); }, [playing, s.paused]);
  useEffect(() => {
    if (wasHelp.current && !s.helpOpen && !s.paused) help.current?.focus();
    wasHelp.current = s.helpOpen;
  }, [s.helpOpen, s.paused]);

  if (!playing) {
    const row = (id, label, content) => <div className="space-arithmetic-row">
      <h2 className="space-arithmetic-label" id={id}>{label}</h2>{content}
    </div>;
    const segmented = (id, buttons) => <div className="space-arithmetic-segmented" role="group" aria-labelledby={id}>{buttons}</div>;
    const set = (key, value) => () => setSettings(prev => ({ ...prev, [key]: value }));
    const toggleOp = op => () => setSettings(prev => {
      const ops = prev.ops.includes(op) ? prev.ops.filter(o => o !== op) : [...prev.ops, op];
      return ops.length ? { ...prev, ops: BALANCE_OPS.filter(o => ops.includes(o)) } : prev;
    });
    const limits = STATION_LIMITS[mode];
    const limit = limits.includes(settings.limit) ? settings.limit : 10;
    return <SpaceSetupShell mode={mode} onModeChange={onModeChange} onBack={() => flightApi?.leave?.()} className="space-activities is-activity-setup"
      onStart={() => { setMoment(null); shownTier.current = 0; dispatch({ type: 'START', activity: makeSpaceActivity(mode, settings) }); }}>
      <Example mode={mode} />
      {row('space-activity-gates', 'Gates', <Gates mode={mode} settings={settings} />)}
      {mode === 'balance' && row('space-activity-ops', 'Sums', segmented('space-activity-ops', BALANCE_OPS.map(op =>
        <button key={op} className="skill-btn space-arithmetic-op" aria-label={{ '+': 'Adding', '−': 'Taking away', '×': 'Times' }[op]} aria-pressed={settings.ops.includes(op)} onClick={toggleOp(op)}>
          <span aria-hidden="true">{op}</span>
        </button>)))}
      {mode === 'share' && row('space-activity-aliens', 'Aliens', segmented('space-activity-aliens', [...ALIEN_CHOICES.map(n =>
        <button key={n} className="skill-btn" aria-label={`${n} aliens`} aria-pressed={settings.aliens === n} onClick={set('aliens', n)}>{n}</button>),
        <button key="mix" className="skill-btn" aria-label="Mix: 2 to 4 aliens" title="2 to 4 aliens" aria-pressed={!ALIEN_CHOICES.includes(settings.aliens)} onClick={set('aliens', 'mix')}><span aria-hidden="true">🎲</span></button>]))}
      {row('space-activity-range', 'Up to', segmented('space-activity-range', limits.map(n =>
        <button key={n} className="skill-btn" aria-label={`Up to ${n}`} aria-pressed={limit === n} onClick={set('limit', n)}>{n}</button>)))}
    </SpaceSetupShell>;
  }

  const answering = q.kind === 'share' && s.stage === 'answer';
  const goal = q.kind === 'collect' ? `Make ${q.target}` : q.kind === 'balance' ? `${balanceLeft(q)} = ${q.base} + ?`
    : answering ? `${q.total} ÷ ${q.aliens} = ?` : `Share ${q.total} fairly`;
  const speech = answering ? `Fair shares! ${q.total} shared by ${q.aliens}. How many does each alien get?` : `${mathToSpeech(goal)}. ${info.how}`;
  const miss = s.result && !s.result.correct;
  const missText = answering ? 'Count one alien’s crystals.' : mode === 'share' ? 'Not fair yet. Move a crystal.' : 'Not yet. Fix it, then dock.';
  // The goal, progress, help and feedback: over the scene in flight, in the card in still play.
  const board = <>
    <h2 className="space-arithmetic-sum is-long" ref={heading} tabIndex={-1}><span aria-hidden="true">{info.icon} </span><SumText text={goal} /></h2>
    {moment && <p className="space-arithmetic-moment" role="status">{moment}</p>}
    {s.helpOpen ? <section className="space-arithmetic-help space-activities-help" aria-label="Help">
      <p>{answering ? 'Every alien has the same. Count the crystals one alien has.' : info.how}</p>
      <Example mode={mode} />
    </section> : <Progress s={s} />}
    {s.result?.correct && <p className="space-arithmetic-last"><span aria-hidden="true">✓ </span>{s.result.solvedText}</p>}
    {answering && !miss && <p className="space-arithmetic-last is-fair"><span aria-hidden="true">⚖️ </span>Fair! How many each?</p>}
    {miss && <p className="space-activity-miss"><span aria-hidden="true">🔁 </span>{missText}</p>}
    <AnswerFeedbackLine feedback={fb.feedback} ref={fb.feedbackRef} />
    {s.paused && <p className="space-arithmetic-paused" role="status"><span aria-hidden="true">⏸ </span>Paused</p>}
  </>;
  return <>
    <section className={`space-arithmetic solar-arithmetic-panel space-activities is-flying${still ? '' : ' is-hud'}`} data-mode={mode} aria-label="Space Arithmetic">
      <header className="space-arithmetic-bar">
        <span className="space-arithmetic-count">
          <span className="space-arithmetic-solved" aria-label={`Activities completed: ${s.solved}`}><span aria-hidden="true">✅ </span>{s.solved}</span>
          {s.streak >= 2 && <span className={`space-arithmetic-streak${hot ? ' is-hot' : ''}${tier ? ` is-${tier.id}` : ''}`} aria-label={`${s.streak} right first time in a row`}>{tier?.emoji ?? '🔥'} {s.streak}</span>}
        </span>
        {!s.paused && <SpeakButton compact text={speech} label="Hear the question" />}
      </header>
      {still && board}
      <SpaceTools helpRef={help} locked={locked} paused={s.paused} helpOpen={s.helpOpen} onHelp={() => send('HELP')}
        onPause={() => dispatch({ type: 'PAUSE' })} onResume={resumeWhenFocused(() => dispatch({ type: 'RESUME' }))}
        onSettings={() => onModeChange(mode)} />
    </section>
    {!still && <section className="space-arithmetic space-arithmetic-hud space-activities" data-mode={mode} aria-label="Question">{board}</section>}
    {still && <SpaceMathFlightView state={s} wave={wave} lane={lane} />}
    <div className={`space-arithmetic-steer space-math-flight-controls${still ? '' : ' has-fire'}`} data-mode={mode} role="group" aria-label="Steer the rocket">
      <button className="skill-btn" disabled={locked || lane === 0} aria-label="Move left" onClick={() => setLane(n => Math.max(0, n - 1))}><SpaceArrow dir="left" /></button>
      <span className="space-arithmetic-lane" aria-live="polite">Gate: {wave.options[lane]}</span>
      <button className="skill-btn" disabled={locked || lane === 3} aria-label="Move right" onClick={() => setLane(n => Math.min(3, n + 1))}><SpaceArrow dir="right" /></button>
      {still
        ? <button className="skill-btn space-math-advance" disabled={locked} onClick={() => fly({ lane, roundId: s.roundId })}>Fly through</button>
        : <><FireButton disabled={locked} onFire={() => flightApi?.fire?.()} /><TurboButton turbo={turbo} disabled={locked} /></>}
    </div>
  </>;
}
