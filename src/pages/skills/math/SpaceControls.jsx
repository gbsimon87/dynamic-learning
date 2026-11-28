import { Fragment } from 'react';
import { SPACE_MATH_MODES } from '../../../data/freePlay/spaceMathActivities.js';
import SpeakButton from '../../../components/challenge/SpeakButton.jsx';

// Pieces shared by every Space Arithmetic mode: the mode tiles, the one-screen
// setup card, the icon tools, Fire and Turbo. Words stay short; Hear reads the rest.

// Line icons drawn in the text colour, so they suit both themes.
const GLYPHS = {
  help: <><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" /></>,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  pause: <path d="M9 5v14M15 5v14" />,
  play: <path d="M8 5.5v13l10-6.5-10-6.5Z" />,
  settings: <><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2.2" /><circle cx="10" cy="17" r="2.2" /></>,
  left: <path d="M15 5l-7 7 7 7" />,
  right: <path d="M9 5l7 7-7 7" />,
  up: <path d="M5 15l7-7 7 7" />,
  down: <path d="M5 9l7 7 7-7" />,
  planet: <><circle cx="12" cy="12" r="5" /><path d="M4.5 15.5C2 17.6 1.6 19.3 2.6 20c1.6 1.1 6.4-1 11-4.6s7.6-7.8 6.8-9.6c-.5-1-2.3-1-4.9.2" /></>,
};
export function SpaceGlyph({ name }) {
  return <svg className="space-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{GLYPHS[name]}</svg>;
}

/** A big steering arrow (named by its button). */
export function SpaceArrow({ dir }) {
  return <svg className="space-glyph space-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{GLYPHS[dir]}</svg>;
}

/**
 * A sum as it reads on the cockpit screen: each "?" is a glowing empty slot,
 * so the child sees where the answer goes. Screen readers still hear "?".
 */
export function SumText({ text }) {
  const parts = String(text).split('?');
  return parts.map((part, i) => <Fragment key={i}>{part}{i < parts.length - 1 && <span className="space-q-slot">?</span>}</Fragment>);
}

/** Four big mode tiles: an icon and one short word each. */
export function SpaceModeTiles({ mode, onChange }) {
  return <div className="space-mode-tiles" role="group" aria-label="Maths mode">
    {SPACE_MATH_MODES.map(m => <button key={m.id} type="button" className="skill-btn space-mode-tile" data-mode={m.id} aria-label={m.title} title={m.title}
      aria-pressed={mode === m.id} onClick={() => { if (mode !== m.id) onChange(m.id); }}>
      <span className="space-mode-icon" aria-hidden="true">{m.icon}</span>
      <span className="space-mode-name" aria-hidden="true">{m.short}</span>
    </button>)}
  </div>;
}

/**
 * The way out of Space Arithmetic, named for where it goes: the rocket flies
 * on into the Solar System. It sits beside Start, never as a "back" arrow,
 * so it never looks like going back one menu.
 */
export function SpaceExitButton({ onExit }) {
  return <button type="button" className="skill-btn space-arithmetic-exit" onClick={onExit}
    aria-label="Leave Space Arithmetic and explore the Solar System" title="Leave Space Arithmetic and explore the Solar System">
    <SpaceGlyph name="planet" /><span>Solar System</span>
  </button>;
}

/**
 * The setup card: the mode's name, best and Hear, the mode tiles, that mode's
 * few choices, then Start (and the way out) fixed at the bottom. It fits the
 * screen without scrolling.
 */
export function SpaceSetupShell({ mode, onModeChange, onBack, className = '', badge = null, onStart, children }) {
  const info = SPACE_MATH_MODES.find(m => m.id === mode) ?? SPACE_MATH_MODES[0];
  return <section className={`space-arithmetic solar-arithmetic-panel is-setup ${className}`.trim()} data-mode={info.id} aria-label="Space Arithmetic">
    <header className="space-arithmetic-bar">
      <h1 className="space-setup-title"><span className="space-setup-badge" aria-hidden="true">{info.icon}</span>{info.title}</h1>
      {badge}
      <SpeakButton compact text={`${info.title}. ${info.how}`} label="Hear how to play" />
      <SpaceModeTiles mode={mode} onChange={onModeChange} />
    </header>
    <div className="space-arithmetic-setup-body">
      {children}
    </div>
    <footer className="space-arithmetic-setup-foot">
      <SpaceExitButton onExit={onBack} />
      <button className="skill-btn space-arithmetic-start" onClick={onStart}><span aria-hidden="true">🚀 </span>Start flight</button>
    </footer>
  </section>;
}

/** This browser's best streak: a flame with "Best", never a trophy (trophies live in the Trophy Room). */
export function BestChip({ best, isNew = false }) {
  return <span className={`space-arithmetic-best${isNew ? ' is-new' : ''}`} aria-label={`Best streak ${best}`} title="Your best streak">
    <span className="space-best-word" aria-hidden="true">Best</span><span aria-hidden="true"> 🔥{best}</span>
  </span>;
}

/**
 * Show me, Pause/Resume and Settings as three icon buttons (named for screen
 * readers). While help is open the help button closes it, so help adds no row.
 */
export function SpaceTools({ helpRef, locked, paused, helpOpen = false, onHelp, onPause, onResume, onSettings }) {
  const icon = (label, glyph, props) => <button className="skill-btn space-tool" aria-label={label} title={label} {...props}><SpaceGlyph name={glyph} /></button>;
  return <div className="space-arithmetic-tools">
    {helpOpen
      ? icon('Close help', 'close', { ref: helpRef, disabled: paused, onClick: onHelp, className: 'skill-btn space-tool is-on' })
      : icon('Show me', 'help', { ref: helpRef, disabled: locked, onClick: onHelp })}
    {paused ? icon('Resume', 'play', { onClick: onResume, className: 'skill-btn space-tool is-resume' }) : icon('Pause', 'pause', { onClick: onPause })}
    {icon('Settings', 'settings', { onClick: onSettings })}
  </div>;
}
/** Hold to fly faster: `turbo` comes from `useSpaceTurbo`. */
export function TurboButton({ turbo, disabled }) {
  return <button className={`skill-btn space-arithmetic-turbo${turbo.boosting ? ' is-on' : ''}`} aria-label="Hold Turbo to fly faster" title="Hold to fly faster · Shift" disabled={disabled} {...turbo.handlers}>
    <span aria-hidden="true">⚡</span><span className="space-turbo-word" aria-hidden="true">Turbo</span>
  </button>;
}
/** The laser: shoots whatever is ahead in the rocket's lane (Space or F). */
export function FireButton({ disabled, onFire }) {
  return <button className="skill-btn space-arithmetic-fire" aria-label="Fire" disabled={disabled} onClick={onFire} title="Fire · Space">
    <span aria-hidden="true">💥</span>
  </button>;
}
