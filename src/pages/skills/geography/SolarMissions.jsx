import { useEffect, useId, useRef, useState } from 'react';
import Dialog from '../../../components/ui/Dialog.jsx';
import { speak, stopNarrationOf } from '../../../utils/speech.js';
import { isMuted } from '../../../components/celebration/sound/player.js';
import { MISSIONS, missionMatches, loadMissionStamps, saveMissionStamps } from './solarMissions.js';
import './SolarMissions.css';

// Each mission's stamp: the world's picture and a short name a child can read.
const STAMPS = {
  red: { icon: '🔴', name: 'Red planet' }, rings: { icon: '🪐', name: 'Bright rings' }, home: { icon: '🌍', name: 'Our home' },
  largest: { icon: '🟠', name: 'A giant planet' }, geysers: { icon: '💦', name: 'Icy geysers' }, moon: { icon: '🌙', name: 'Earth’s companion' },
};
const GLYPHS = {
  speaker: <><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /></>,
  close: <path d="M6 6l12 12M18 6L6 18" />,
};
const Glyph = ({ name }) => <svg className="solar-missions__glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{GLYPHS[name]}</svg>;

export default function SolarMissions({ enabled, body, onStart, onOpen }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const [completed, setCompleted] = useState(loadMissionStamps);
  const [saved, setSaved] = useState(true);
  const [found, setFound] = useState(false);
  const [picked, setPicked] = useState(undefined);
  const [about, setAbout] = useState(false);
  const narration = useRef('');
  const root = useRef(null);
  useEffect(() => {
    const element = root.current;
    const parent = element?.parentElement;
    if (!element || !parent || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => parent.style.setProperty('--solar-mission-height', `${element.getBoundingClientRect().height}px`));
    observer.observe(element);
    return () => { observer.disconnect(); parent.style.removeProperty('--solar-mission-height'); };
  }, []);
  useEffect(() => () => stopNarrationOf(narration.current), []);
  useEffect(() => {
    if (!enabled) { setOpen(false); stopNarrationOf(narration.current); }
  }, [enabled]);
  useEffect(() => {
    if (!enabled || found || !missionMatches(active, body)) return;
    setFound(true);
    setCompleted(previous => previous.includes(active.id) ? previous : [...previous, active.id]);
  }, [enabled, active, body, found]);
  useEffect(() => { setSaved(saveMissionStamps(completed)); }, [completed]);
  const read = text => { if (!isMuted()) { narration.current = text; speak(text); } };
  const close = () => { setOpen(false); setPicked(undefined); setAbout(false); stopNarrationOf(narration.current); };
  const detailId = useId();
  // One stamp's clue at a time: the first not yet collected unless the child picks another.
  const openId = about ? null : picked === undefined ? MISSIONS.find(mission => !completed.includes(mission.id))?.id ?? null : picked;
  const mission = MISSIONS.find(m => m.id === openId) ?? null;
  return <div ref={root} className="solar-missions" hidden={!enabled}>
    <button className="solar-missions__launcher" type="button" aria-label={`Missions ${completed.length}/${MISSIONS.length}`} onClick={() => { onOpen(); setOpen(true); }}>
      <span aria-hidden="true">🎯</span> Missions <span className="solar-missions__count" aria-hidden="true">{completed.length}/{MISSIONS.length}</span>
    </button>
    {active && <div className={`solar-missions__task${found ? ' is-found' : ''}`}>
      <span role="status">{found ? `✅ Found it! ${active.answer}` : `🎯 ${active.clue}`}</span>
      <button type="button" onClick={() => read(found ? active.answer : active.clue)} aria-label="Read mission aloud"><Glyph name="speaker" /></button>
      <button type="button" onClick={() => { stopNarrationOf(narration.current); setActive(null); }} aria-label="Put mission away"><Glyph name="close" /></button>
    </div>}
    {open && <Dialog label="Space missions" className="solar-missions-dialog" onClose={close}>
      <header><span className="solar-missions-dialog__badge" aria-hidden="true">🎯</span><div><h2>Space missions</h2><span className="solar-missions-dialog__eyebrow">Find each world to collect its stamp</span></div></header>
      <p className="solar-missions-dialog__intro">{completed.length} of {MISSIONS.length} stamps collected</p>
      {!saved && <p role="status">Your browser cannot save stamps right now. You can still play.</p>}
      <div className="solar-missions-dialog__list">
        <ul className="solar-missions-dialog__stamps" aria-label="Mission stamps">
          {MISSIONS.map((m, index) => {
            const done = completed.includes(m.id);
            return <li key={m.id}><button type="button" className={`solar-missions-stamp${done ? ' is-done' : ''}`} data-tone={index % 5}
              aria-expanded={openId === m.id} aria-controls={detailId} aria-label={`${STAMPS[m.id]?.name ?? m.target}${done ? ' collected' : ''}`}
              onClick={() => { setAbout(false); setPicked(openId === m.id ? null : m.id); }}>
              <span className="solar-missions-stamp__face" aria-hidden="true">{STAMPS[m.id]?.icon ?? '🌟'}</span>
              <span className="solar-missions-stamp__name" aria-hidden="true">{STAMPS[m.id]?.name ?? m.target}</span>
              {done && <span className="solar-missions-stamp__tick" aria-hidden="true">✓</span>}
            </button></li>;
          })}
        </ul>
        {mission && <div className="solar-missions-dialog__detail" id={detailId}>
          <p className="solar-missions-dialog__clue">{mission.clue}</p>
          <div className="solar-missions-dialog__actions">
            <button type="button" onClick={() => read(mission.clue)} aria-label={`Read ${mission.id} clue aloud`}><Glyph name="speaker" /></button>
            <button type="button" onClick={() => { close(); onStart(); setFound(false); setActive(mission); }}>{completed.includes(mission.id) ? 'Explore again' : 'Try this mission'}</button>
          </div>
        </div>}
        <button type="button" className="solar-missions-dialog__about" aria-expanded={about} onClick={() => setAbout(value => !value)}>About your stamps</button>
        {about && <p className="solar-missions-dialog__about-text">Saved in this browser, shared by everyone using it. Replay a mission whenever you like.</p>}
      </div>
    </Dialog>}
  </div>;
}
