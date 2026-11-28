import * as THREE from 'three';
import { expect, test } from 'vitest';
import { AMBIENT, createSolarArithmeticAmbient, inCorridor, planVisitor, visitorPoint } from '../../src/pages/skills/geography/solarArithmeticAmbient.js';

const seeded = (seed = 7) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const run = (ambient, seconds, dt = 1 / 30) => { for (let t = 0; t < seconds; t += dt) ambient.update(dt); };

test('no visitor ever flies through the answer corridor near the rocket', () => {
  const rng = seeded();
  for (const aspect of [.45, 1, 1.6, 2.2]) for (const kind of Object.keys(AMBIENT.every)) for (let n = 0; n < 300; n++) {
    const plan = planVisitor(kind, rng, rng() < .5 ? -1 : 1, aspect);
    for (let t = 0; t <= 1; t += .01) expect(inCorridor(visitorPoint(plan, t)), `${kind} at t=${t.toFixed(2)}, aspect ${aspect}`).toBe(false);
  }
});

test('visitors arrive, fly past and clear themselves; nothing shows outside the area', () => {
  const scene = new THREE.Scene();
  let visible = false;
  const ambient = createSolarArithmeticAmbient({ scene, isVisible: () => visible, rng: seeded(3) });
  try {
    ambient.update(1 / 30);
    expect(scene.getObjectByName('solar-arithmetic-ambient').visible).toBe(false);
    visible = true;
    expect(ambient.counts.asteroid).toBeGreaterThan(0); // already on their way
    run(ambient, 25);
    const seen = { ...ambient.counts };
    let saw = { shootingStar: 0, alienRocket: 0, saucer: 0 };
    for (let i = 0; i < 30 * 40; i++) {
      ambient.update(1 / 30);
      for (const kind of Object.keys(saw)) saw[kind] = Math.max(saw[kind], ambient.counts[kind]);
    }
    expect(saw).toEqual({ shootingStar: expect.any(Number), alienRocket: 1, saucer: 1 });
    expect(saw.shootingStar).toBeGreaterThan(0);
    expect(seen.asteroid).toBeLessThanOrEqual(AMBIENT.max.standard.asteroid);
    ambient.reset();
    expect(ambient.counts.alienRocket + ambient.counts.saucer + ambient.counts.comet + ambient.counts.shootingStar).toBe(0);
  } finally { ambient.dispose(); }
  expect(scene.children).toHaveLength(0);
});

test('reduced motion: no visitors at all, and a cheer does nothing', () => {
  const scene = new THREE.Scene();
  let calm = false;
  const ambient = createSolarArithmeticAmbient({ scene, isVisible: () => true, isCalm: () => calm, rng: seeded(5) });
  run(ambient, 5);
  calm = true;
  ambient.update(1 / 30);
  ambient.cheer();
  run(ambient, 30);
  expect(Object.values(ambient.counts).every(n => n === 0)).toBe(true);
  ambient.dispose();
});

test('a cheer sends an alien rocket by doing barrel rolls; the low tier sends fewer rocks', () => {
  const scene = new THREE.Scene();
  const ambient = createSolarArithmeticAmbient({ scene, isVisible: () => true, rng: seeded(9) });
  ambient.cheer(); ambient.update(1 / 30);
  expect(ambient.counts.alienRocket).toBe(1);
  run(ambient, 1);
  expect(Math.abs(scene.getObjectByName('alien-rocket').children[0].rotation.x)).toBeGreaterThan(0);
  ambient.dispose();
  const low = createSolarArithmeticAmbient({ scene, isVisible: () => true, quality: 'low', rng: seeded(9) });
  let most = 0;
  for (let i = 0; i < 30 * 60; i++) { low.update(1 / 30); most = Math.max(most, low.counts.asteroid); }
  expect(most).toBeLessThanOrEqual(AMBIENT.max.low.asteroid);
  low.dispose();
});
