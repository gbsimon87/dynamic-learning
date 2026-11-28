import React, { StrictMode } from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, expect, test, vi } from 'vitest';
vi.mock('../../src/data/freePlay/spaceMathActivities.js', async importOriginal => ({
  ...await importOriginal(),
  makeSpaceActivity: vi.fn(mode => mode === 'collect' ? { kind: mode, target: 9 }
    : mode === 'balance' ? { kind: mode, a: 4, b: 3, op: '+', base: 5, limit: 10, steps: [1, 2, 3] }
      : { kind: 'share', aliens: 3, total: 6 }),
}));
vi.mock('../../src/components/celebration/fx/effects.js', () => ({ playEffect: vi.fn() }));
import SpaceArithmeticPanel from '../../src/pages/skills/math/SpaceArithmeticPanel.jsx';
import { makeSpaceActivity } from '../../src/data/freePlay/spaceMathActivities.js';
let api;
const click = name => fireEvent.click(screen.getByRole('button', { name, exact: true }));
const TITLES = { collect: 'Target Collector', balance: 'Balance the Space Station', share: 'Alien Sharing Station' };
const choose = mode => click(TITLES[mode]);
function start(mode, forceStill = false) {
  const ref = React.createRef();
  render(<StrictMode><SpaceArithmeticPanel ref={ref} flightApi={api} forceStill={forceStill} /></StrictMode>);
  choose(mode); click('Start flight');
  return lane => { const [, roundId] = api.prepareRound.mock.calls.at(-1); act(() => ref.current.crossing({ lane, roundId })); return roundId; };
}
const gates = () => api.prepareRound.mock.calls.at(-1)[0].options;
// Balance's gates change every wave: load with the biggest gate that does not pass the target.
function balanceUp(pass, need) {
  while (need > 0) {
    const step = Math.max(...gates().filter(g => g.startsWith('+')).map(Number).filter(n => n <= need));
    pass(gates().indexOf(`+${step}`)); need -= step;
  }
}
beforeEach(() => {
  api = { prepareRound: vi.fn(), setState: vi.fn(), setLane: vi.fn(), setTurbo: vi.fn(), setHot: vi.fn(), setTier: vi.fn(), setMission: vi.fn(), celebrate: vi.fn(), leave: vi.fn() };
});

test('collector collects, undoes and docks through flight gates, continuing straight into the next activity', () => {
  const pass = start('collect');
  pass(2); pass(3);
  expect(screen.getByRole('status', { name: 'Cargo 0 of 9' })).toBeTruthy();
  pass(2); pass(2); pass(2);
  expect(api.prepareRound.mock.calls.at(-1)[0].options).toEqual(['Dock', 'Undo', 'Dock', 'Undo']);
  pass(0);
  expect(screen.getByLabelText('Activities completed: 1')).toBeTruthy();
  expect(api.celebrate).toHaveBeenCalledWith({ kind: 'activity' });
  expect(screen.getByText('3 + 3 + 3 = 9')).toBeTruthy();
  expect(screen.getByRole('status', { name: 'Cargo 0 of 9' })).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Dock', exact: true })).toBeNull();
});

test('balance uses cargo gates and a docking crossing, with no panel-based gameplay', () => {
  const pass = start('balance');
  pass(gates().indexOf('Dock')); expect(screen.getByLabelText('Activities completed: 0')).toBeTruthy();
  expect(screen.getByText('Not yet. Fix it, then dock.')).toBeTruthy();
  balanceUp(pass, 2);
  expect(api.prepareRound.mock.calls.at(-1)[0].station.cargo).toEqual([1, 1]);
  pass(gates().indexOf('Dock')); expect(screen.getByLabelText('Activities completed: 1')).toBeTruthy();
  expect(screen.getByText('4 + 3 = 5 + 2')).toBeTruthy();
  const panel = within(screen.getByRole('region', { name: 'Space Arithmetic' }));
  expect(panel.queryByRole('button', { name: /Add cargo|Remove cargo|Check balance/ })).toBeNull();
});

test('alien bays deliver crystals and pick them back up for redistribution, then "how many each?"', () => {
  const pass = start('share');
  expect(gates()).toEqual(['Alien 1', 'Alien 2', 'Alien 3', 'Deal']);
  for (let i = 0; i < 6; i++) pass(0);
  expect(gates()[0]).toBe('Pick up 1');
  expect(screen.getByText('Not fair yet. Move a crystal.')).toBeTruthy();
  for (const alien of [1, 1, 2, 2]) { pass(0); pass(alien); }
  // The "?" shows as an empty answer slot on the cockpit screen.
  expect(screen.getByRole('heading', { name: /6 ÷ 3 = \?/ }).querySelector('.space-q-slot').textContent).toBe('?');
  expect(screen.getByLabelText('Activities completed: 0')).toBeTruthy();
  pass(gates().indexOf(2));
  expect(screen.getByLabelText('Activities completed: 1')).toBeTruthy();
  expect(screen.getByText('6 ÷ 3 = 2')).toBeTruthy();
  expect(screen.queryByRole('button', { name: /Give a crystal|Take a crystal|Check sharing/ })).toBeNull();
});

test('calm play retains a spaceship in the world and steering controls outside the panel', () => {
  start('collect', true);
  expect(screen.getByRole('img', { name: /Spaceship at gate/ })).toBeTruthy();
  click('Move right'); click('Fly through'); // lane 2: 3 stars
  expect(screen.getByRole('status', { name: 'Cargo 3 of 9' })).toBeTruthy();
  click('Fly through'); click('Fly through'); click('Fly through'); // Dock
  expect(screen.getByLabelText('Activities completed: 1')).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Fire' })).toBeNull();
  expect(within(screen.getByRole('region', { name: 'Space Arithmetic' })).queryByRole('button', { name: 'Fly through' })).toBeNull();
});

test('pause and help block flight actions, and changing mode clears the activity', () => {
  const pass = start('balance');
  const plus = () => gates().findIndex(g => g.startsWith('+'));
  click('Show me'); pass(plus()); expect(screen.getByRole('region', { name: 'Help' })).toBeTruthy();
  click('Close help'); expect(screen.getByRole('status', { name: 'Station 4 + 3 and 5 + 0' })).toBeTruthy();
  const step = gates()[plus()].slice(1); pass(plus());
  expect(screen.getByRole('status', { name: `Station 4 + 3 and 5 + ${step}` })).toBeTruthy();
  fireEvent.blur(window); pass(0); expect(screen.getByRole('status', { name: `Station 4 + 3 and 5 + ${step}` })).toBeTruthy();
  click('Settings'); choose('share'); click('Start flight');
  expect(screen.queryByRole('button', { name: 'Resume' })).toBeNull();
  expect(screen.getByLabelText('Activities completed: 0')).toBeTruthy();
});

test('setup is one short card: mode tiles, a picture example, the gates and the range, with no paragraphs', () => {
  render(<StrictMode><SpaceArithmeticPanel flightApi={api} /></StrictMode>);
  choose('share');
  const card = screen.getByRole('region', { name: 'Space Arithmetic' });
  expect(card.className).toContain('space-activities is-activity-setup');
  expect(within(card).getByRole('group', { name: 'Maths mode' }).querySelectorAll('button')).toHaveLength(4);
  expect(within(card).getByRole('img', { name: /6 crystals shared by 3 aliens/ })).toBeTruthy();
  expect(within(card).getByRole('list', { name: 'Gates' })).toBeTruthy();
  expect(card.querySelectorAll('p:not(.space-activity-example)')).toHaveLength(0);
  click('Up to 20'); click('Start flight');
  expect(makeSpaceActivity).toHaveBeenLastCalledWith('share', expect.objectContaining({ limit: 20, aliens: 'mix' }));
  click('Settings'); click('Laser Blast');
  expect(screen.getByRole('button', { name: 'Sums' })).toBeTruthy();
});

test('Turbo works in every station mode: Shift or the button, stopped by pause or help', () => {
  for (const mode of ['collect', 'balance', 'share']) {
    const view = render(<StrictMode><SpaceArithmeticPanel flightApi={api} /></StrictMode>);
    choose(mode); click('Start flight');
    fireEvent.keyDown(window, { key: 'Shift' }); expect(api.setTurbo).toHaveBeenLastCalledWith(true);
    fireEvent.keyUp(window, { key: 'Shift' }); expect(api.setTurbo).toHaveBeenLastCalledWith(false);
    const turbo = screen.getByRole('button', { name: 'Hold Turbo to fly faster' });
    fireEvent.pointerDown(turbo, { pointerId: 1 }); expect(api.setTurbo).toHaveBeenLastCalledWith(true);
    click('Show me'); expect(api.setTurbo).toHaveBeenLastCalledWith(false);
    click('Close help'); fireEvent.keyDown(window, { key: 'Shift' }); click('Pause');
    expect(api.setTurbo).toHaveBeenLastCalledWith(false);
    view.unmount();
  }
});

test('calm play has no Turbo (nothing is flying)', () => {
  start('collect', true);
  expect(screen.queryByRole('button', { name: 'Hold Turbo to fly faster' })).toBeNull();
});

test('Deal gives every alien one crystal; a wrong "how many each?" can be tried again', () => {
  const pass = start('share');
  pass(3); pass(3);
  expect(api.prepareRound.mock.calls.at(-1)[0].station.loads).toEqual([2, 2, 2]);
  expect(screen.getByText('Fair! How many each?')).toBeTruthy();
  pass(gates().findIndex(n => n !== 2));
  expect(screen.getByText('Count one alien’s crystals.')).toBeTruthy();
  pass(gates().indexOf(2));
  expect(screen.getByLabelText('Activities completed: 1')).toBeTruthy();
});

test('every station has the laser: Fire, Space or F blasts the gate ahead', () => {
  for (const mode of ['collect', 'balance', 'share']) {
    const flightApi = { ...api, fire: vi.fn() };
    const view = render(<StrictMode><SpaceArithmeticPanel flightApi={flightApi} /></StrictMode>);
    choose(mode); click('Start flight');
    click('Fire'); fireEvent.keyDown(window, { key: ' ' }); fireEvent.keyDown(window, { key: 'f' });
    expect(flightApi.fire).toHaveBeenCalledTimes(3);
    click('Pause'); expect(screen.getByRole('button', { name: 'Fire' }).disabled).toBe(true);
    view.unmount();
  }
});

test('station choices reach the activity: Balance sums, Share aliens and bigger numbers', () => {
  render(<StrictMode><SpaceArithmeticPanel flightApi={api} /></StrictMode>);
  choose('balance');
  click('Times'); click('Adding'); click('Up to 50');
  expect(within(screen.getByRole('list', { name: 'Gates' })).getByText('+10')).toBeTruthy();
  click('Taking away'); click('Taking away'); // the last one stays on
  click('Start flight');
  expect(makeSpaceActivity).toHaveBeenLastCalledWith('balance', expect.objectContaining({ limit: 50, ops: ['×'] }));
  click('Settings'); choose('share'); click('4 aliens'); click('Start flight');
  expect(makeSpaceActivity).toHaveBeenLastCalledWith('share', expect.objectContaining({ aliens: 4 }));
});
