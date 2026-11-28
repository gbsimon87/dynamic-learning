import * as THREE from 'three';
import { ARITHMETIC_AREA } from './solarArithmeticArea.js';

// Life around the Arithmetic Area, in every mode: shooting stars far off,
// asteroids tumbling past on the sides, little aliens zipping by in a rocket,
// a flying saucer swooping past, now and then a comet, and soft nebula glows.
// Looks only: nothing here touches an answer, the flight or the score.
// Every path keeps out of the answer corridor near the rocket (tested), and
// the movers stay off the top centre, where the question HUD sits.

const AREA = ARITHMETIC_AREA.spawn;
export const AMBIENT = {
  // Seconds between arrivals [min, max]; the low quality tier waits longer.
  every: { shootingStar: [1.2, 3.2], asteroid: [1.8, 3.8], alienRocket: [9, 15], saucer: [13, 20], comet: [24, 36] },
  max: { standard: { shootingStar: 4, asteroid: 7 }, low: { shootingStar: 2, asteroid: 4 } },
  lowWait: 1.6,
  // The space the answers fly through (near the rocket): visitors stay outside it.
  corridor: { halfX: 26, halfY: 10, near: AREA.z + 10, far: AREA.z - 130 },
  firstIn: { shootingStar: .4, asteroid: 0, alienRocket: 3, saucer: 8, comet: 12 },
};
const KINDS = Object.keys(AMBIENT.every);
const SUN = { x: 0, y: 0, z: 0 };

/** True if `p` is inside the answer corridor near the rocket. */
export function inCorridor(p) {
  const c = AMBIENT.corridor;
  return p.z < c.near && p.z > c.far && Math.abs(p.x) < c.halfX && Math.abs(p.y - AREA.y) < c.halfY;
}

const between = (rng, [a, b]) => a + rng() * (b - a);
/** Seconds until the next visitor of `kind`. */
export function nextWait(kind, rng = Math.random, quality = 'standard') {
  return between(rng, AMBIENT.every[kind]) * (quality === 'low' ? AMBIENT.lowWait : 1);
}

/**
 * Where one visitor goes: start, (optional) bend and end points and how long
 * it takes. `side` is -1 (left) or 1 (right). `aspect` is the view's width
 * over height: narrow (portrait phone) views bring things in from the sides,
 * so they are seen at all.
 */
export function planVisitor(kind, rng = Math.random, side = rng() < .5 ? -1 : 1, aspect = 1.6) {
  const p = (x, y, z) => ({ x, y: AREA.y + y, z: AREA.z + z });
  const wide = Math.min(1, Math.max(.3, aspect / 1.6));
  if (kind === 'shootingStar') {
    // High and far off to one side, streaking outwards and down.
    const from = p(side * (20 + rng() * 280 * wide), 50 + rng() * 130, -380 - rng() * 180);
    return { kind, side, duration: .7 + rng() * .45, from,
      to: { x: from.x + side * (50 + rng() * 70), y: from.y - 30 - rng() * 45, z: from.z } };
  }
  if (kind === 'asteroid') {
    // Out on the sides, from far ahead to behind the rocket. Narrow views
    // have no room at the sides, so there they pass above or (mostly) below.
    const x = aspect < 1 ? side * (4 + rng() * 26) : side * (36 + rng() * 48);
    const y = aspect < 1 ? (rng() < .7 ? -1 : 1) * (14 + rng() * 22) : (rng() - .5) * 70;
    return { kind, side, duration: 7 + rng() * 3, from: p(x, y, -340), to: p(x + side * 10, y + (rng() - .5) * 8, 40),
      size: 1.4 + rng() * 2.8, spin: { x: (rng() - .5) * 2, y: (rng() - .5) * 2 } };
  }
  if (kind === 'alienRocket') {
    // Across the far view, in the gap above the answers and under the question,
    // so it never sits beside the child's own rocket.
    const y = 22 + rng() * 10, z = -260 - rng() * 60;
    return { kind, side, duration: 6 + rng() * 2, from: p(-side * 170, y, z), to: p(side * 170, y + (rng() - .5) * 10, z), bob: 1.5 };
  }
  if (kind === 'saucer') {
    // In from far ahead, swooping past the side of the view and away.
    return { kind, side, duration: 7 + rng() * 2, from: p(side * 70, -18, -300), bend: p(side * (36 + rng() * 8), -12, -90),
      to: p(side * 150, 18, -5), bob: 1 };
  }
  // Comet: a slow crossing of the far sky.
  return { kind, side, duration: 15 + rng() * 4, from: p(-side * 700, 70 + rng() * 50, -720), to: p(side * 700, 90 + rng() * 40, -720) };
}

/** Where a planned visitor is at `t` (0…1), written into `out`. */
export function visitorPoint(plan, t, out = { x: 0, y: 0, z: 0 }) {
  const { from, to, bend } = plan;
  const k = plan.kind === 'shootingStar' ? 1 - (1 - t) * (1 - t) : t;
  if (bend) {
    const a = (1 - k) * (1 - k), b = 2 * k * (1 - k), c = k * k;
    out.x = a * from.x + b * bend.x + c * to.x; out.y = a * from.y + b * bend.y + c * to.y; out.z = a * from.z + b * bend.z + c * to.z;
  } else {
    out.x = from.x + (to.x - from.x) * k; out.y = from.y + (to.y - from.y) * k; out.z = from.z + (to.z - from.z) * k;
  }
  if (plan.bob) out.y += Math.sin(t * Math.PI * 6) * plan.bob;
  return out;
}

// ---- Drawing --------------------------------------------------------------

function glowTexture(size = 64) {
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const r = Math.hypot(x + .5 - size / 2, y + .5 - size / 2) / (size / 2), i = (y * size + x) * 4;
    data[i] = data[i + 1] = data[i + 2] = 255; data[i + 3] = Math.round(255 * Math.max(0, 1 - r) ** 1.8);
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}
/** A four-point twinkle: a bright centre with long thin rays. */
function sparkleTexture(size = 64) {
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = Math.abs(x + .5 - size / 2) / (size / 2), v = Math.abs(y + .5 - size / 2) / (size / 2), i = (y * size + x) * 4;
    const ray = Math.max(Math.exp(-u * 3.2) * Math.exp(-v * 26), Math.exp(-v * 3.2) * Math.exp(-u * 26));
    const core = Math.max(0, 1 - Math.hypot(u, v) * 2.4) ** 2;
    data[i] = data[i + 1] = data[i + 2] = 255; data[i + 3] = Math.round(255 * Math.min(1, ray + core));
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}
/** A soft, lumpy cloud (value noise in a round falloff), for nebulae. */
function cloudTexture(seed, size = 128) {
  const hash = (x, y) => { const h = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453; return h - Math.floor(h); };
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, sx = xf * xf * (3 - 2 * xf), sy = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
  };
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size * 4, v = y / size * 4;
    const n = noise(u, v) * .5 + noise(u * 2, v * 2) * .3 + noise(u * 4, v * 4) * .2;
    const r = Math.hypot(x + .5 - size / 2, y + .5 - size / 2) / (size / 2), i = (y * size + x) * 4;
    data[i] = data[i + 1] = data[i + 2] = 255; data[i + 3] = Math.round(255 * Math.max(0, 1 - r) ** 1.4 * Math.max(0, n * 1.6 - .35));
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}
/** Fake sunlight baked into vertex colours (the area has no scene lights). */
function shade(geometry, light = new THREE.Vector3(-.5, .6, .65).normalize()) {
  const normal = geometry.getAttribute('normal'), n = new THREE.Vector3(), colours = [];
  for (let i = 0; i < normal.count; i++) {
    const s = .3 + .7 * Math.max(0, n.fromBufferAttribute(normal, i).dot(light));
    colours.push(s, s, s);
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colours, 3));
  return geometry;
}
/** A lumpy rock: an icosahedron with its corners pushed in and out (shared corners move together). */
function rockGeometry(seed) {
  const geometry = new THREE.IcosahedronGeometry(1, 1), position = geometry.getAttribute('position'), v = new THREE.Vector3();
  const bumps = new Map();
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(position, i);
    const key = `${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`;
    if (!bumps.has(key)) bumps.set(key, .75 + .5 * Math.abs(Math.sin((bumps.size + 1) * 12.9898 * seed) * 43758.5453 % 1));
    v.multiplyScalar(bumps.get(key)); position.setXYZ(i, v.x, v.y, v.z);
  }
  geometry.computeVertexNormals();
  shade(geometry);
  // Craters: a few darker patches around chosen corners.
  const colour = geometry.getAttribute('color'), centres = [];
  for (let k = 0; k < 4; k++) { const a = seed * 2.3 + k * 1.9, b = seed * 1.1 + k * 2.7; centres.push(new THREE.Vector3(Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b))); }
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(position, i).normalize();
    const dark = centres.some(c => v.distanceTo(c) < .38) ? .62 : 1;
    colour.setXYZ(i, colour.getX(i) * dark, colour.getY(i) * dark, colour.getZ(i) * dark);
  }
  return geometry;
}

// Mostly rock colours, and now and then a sparkly crystal one.
const ROCK_TINTS = [0xb9a48f, 0x9a9aa6, 0xc29a78, 0x8f8579, 0x8fd6ff, 0xc9a8ff];
const ROCKET_COLOURS = [0xff6b9a, 0x5fe0b0, 0xffa24a, 0xa77bff, 0x5fb8ff];
const STAR_TINTS = [0xffffff, 0xfff1c2, 0xd4ecff, 0xffd0ec];
const ROCKET_SCALE = 3.6;
const SAUCER_LIGHTS = [0xff6b9a, 0xffd166, 0x67dfff, 0xb4ff9a];

export function createSolarArithmeticAmbient({ scene, isVisible, quality = 'standard', isCalm = () => false, getBoost = () => 0, getAspect = () => 1.6, rng = Math.random }) {
  const group = new THREE.Group(); group.name = 'solar-arithmetic-ambient'; group.visible = false;
  scene.add(group);
  const glow = glowTexture(), twinkle = sparkleTexture();
  const owned = { geometries: [], materials: [] };
  const geo = g => { owned.geometries.push(g); return g; };
  const mat = m => { owned.materials.push(m); return m; };
  const basic = (color, extra = {}) => mat(new THREE.MeshBasicMaterial({ color, ...extra }));
  const additive = (color, opacity = 1) => ({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });
  const sprite = (color, size, opacity = 1, map = glow) => {
    const s = new THREE.Sprite(mat(new THREE.SpriteMaterial({ map, ...additive(color, opacity) })));
    s.scale.setScalar(size); return s;
  };
  const mesh = (parent, geometry, material, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geometry, material); m.position.set(x, y, z); parent.add(m); return m;
  };

  // Nebula glows: big, faint and far, always there; they breathe slowly.
  const clouds = [1, 2, 3].map(seed => cloudTexture(seed));
  const nebulae = [[-380, 150, -1100, 0x8a5cff, 760, 0], [-300, 210, -1150, 0xff5ca8, 520, 1], [430, 60, -1200, 0xff5ca8, 640, 2],
    [500, 120, -1250, 0xffa24a, 420, 0], [60, 300, -1400, 0x3fd6c6, 860, 1], [-40, 340, -1450, 0x5c8aff, 560, 2]].map(([x, y, z, colour, size, cloud]) => {
    const s = sprite(colour, size, .3, clouds[cloud]); s.name = 'nebula'; s.position.set(AREA.x + x, AREA.y + y, AREA.z + z); s.renderOrder = -3;
    s.material.rotation = x * .01; group.add(s);
    return s;
  });

  // Shooting stars: a bright head and a fading tail.
  const stars = Array.from({ length: AMBIENT.max.standard.shootingStar }, () => {
    const line = new THREE.BufferGeometry();
    line.setAttribute('position', new THREE.Float32BufferAttribute(new Array(6).fill(0), 3));
    line.setAttribute('color', new THREE.Float32BufferAttribute([1, 1, 1, 0, 0, 0], 3));
    geo(line);
    const material = mat(new THREE.LineBasicMaterial({ vertexColors: true, ...additive(0xffffff) }));
    const tail = new THREE.Line(line, material); tail.frustumCulled = false;
    const head = sprite(0xffffff, 9, 1, twinkle);
    const holder = new THREE.Group(); holder.name = 'shooting-star'; holder.visible = false; holder.add(tail, head); group.add(holder);
    return { holder, tail, head, material, plan: null, age: 0 };
  });

  // Asteroids: a few lumpy rocks, tumbling.
  const rockShapes = [1, 2, 3].map(seed => geo(rockGeometry(seed)));
  const rocks = Array.from({ length: AMBIENT.max.standard.asteroid }, (_, i) => {
    const material = basic(ROCK_TINTS[i % ROCK_TINTS.length], { vertexColors: true, transparent: true, opacity: 0 });
    const rock = new THREE.Mesh(rockShapes[i % rockShapes.length], material); rock.name = 'asteroid'; rock.visible = false; group.add(rock);
    return { rock, material, plan: null, age: 0 };
  });

  // The alien rocket: a cartoon rocket, nose along +x, with an alien at the window.
  const rocket = (() => {
    const holder = new THREE.Group(); holder.name = 'alien-rocket'; holder.visible = false;
    const body = new THREE.Group(); holder.add(body);
    const hull = basic(ROCKET_COLOURS[0]);
    mesh(body, geo(new THREE.CylinderGeometry(1.1, 1.1, 4.4, 18).rotateZ(-Math.PI / 2)), hull);
    mesh(body, geo(new THREE.ConeGeometry(1.1, 2, 18).rotateZ(-Math.PI / 2)), basic(0xffffff), 3.2);
    const fin = new THREE.Shape(); fin.moveTo(-2.2, .7); fin.lineTo(-.9, .7); fin.lineTo(-2.6, 2.4); fin.closePath();
    const finGeometry = geo(new THREE.ShapeGeometry(fin)), finMaterial = basic(0xffffff, { side: THREE.DoubleSide });
    mesh(body, finGeometry, finMaterial);
    mesh(body, finGeometry, finMaterial).scale.y = -1;
    mesh(body, geo(new THREE.CircleGeometry(.8, 24)), basic(0x9fe9ff), .5, 0, 1.1);
    mesh(body, geo(new THREE.TorusGeometry(.8, .13, 8, 24)), basic(0xffffff), .5, 0, 1.12);
    const alien = basic(0x7be37b), dark = basic(0x12243b), white = basic(0xffffff);
    mesh(body, geo(new THREE.SphereGeometry(.48, 14, 10)), alien, .5, -.05, 1.15);
    const eye = geo(new THREE.SphereGeometry(.17, 10, 8)), pupil = geo(new THREE.SphereGeometry(.08, 8, 6));
    for (const x of [.33, .67]) { mesh(body, eye, white, x, .08, 1.52); mesh(body, pupil, dark, x + .03, .08, 1.67); }
    // A stripe round the middle and a glowing window.
    mesh(body, geo(new THREE.CylinderGeometry(1.14, 1.14, .45, 18).rotateZ(-Math.PI / 2)), white, -1.4);
    const windowGlow = sprite(0x9fe9ff, 3, .35); windowGlow.position.set(.5, 0, 1.3); body.add(windowGlow);
    const flame = mesh(body, geo(new THREE.ConeGeometry(.75, 2.6, 12).rotateZ(Math.PI / 2)), mat(new THREE.MeshBasicMaterial(additive(0xffa24a, .9))), -3.5);
    const flare = sprite(0xffb36b, 4.5, .8); flare.position.x = -3.4; body.add(flare);
    holder.scale.setScalar(ROCKET_SCALE); group.add(holder);
    // Exhaust puffs left behind, fading as they drift.
    const puffs = Array.from({ length: 12 }, () => { const s = sprite(0xffc58a, 3, 0); s.name = 'puff'; group.add(s); return { s, age: 1 }; });
    return { holder, body, hull, flame, puffs, nextPuff: 0, plan: null, age: 0, roll: false };
  })();

  // The flying saucer: a silver disc, a glass dome with an alien in it, blinking lights.
  const saucer = (() => {
    const holder = new THREE.Group(); holder.name = 'flying-saucer'; holder.visible = false;
    const disc = new THREE.Group(); holder.add(disc);
    mesh(disc, geo(shade(new THREE.SphereGeometry(4, 28, 12))), basic(0xcdd6e6, { vertexColors: true })).scale.y = .28;
    mesh(disc, geo(new THREE.TorusGeometry(4, .28, 8, 36).rotateX(Math.PI / 2)), basic(0xa77bff));
    const alien = basic(0x7be37b), dark = basic(0x12243b), white = basic(0xffffff);
    mesh(disc, geo(new THREE.SphereGeometry(.85, 16, 10)), alien, 0, 1.45);
    const eye = geo(new THREE.SphereGeometry(.3, 10, 8)), pupil = geo(new THREE.SphereGeometry(.14, 8, 6));
    for (const x of [-.34, .34]) { mesh(disc, eye, white, x, 1.62, .6); mesh(disc, pupil, dark, x, 1.62, .86); }
    mesh(disc, geo(new THREE.TorusGeometry(.26, .06, 6, 12, Math.PI)), dark, 0, 1.25, .78).rotation.z = Math.PI; // a smile
    const stalk = geo(new THREE.CylinderGeometry(.06, .06, .8, 6)), tip = geo(new THREE.SphereGeometry(.16, 8, 6));
    for (const x of [-.4, .4]) { mesh(disc, stalk, alien, x, 2.5).rotation.z = -x * .5; mesh(disc, tip, alien, x * 1.45, 2.9); }
    mesh(disc, geo(new THREE.SphereGeometry(1.9, 22, 10, 0, Math.PI * 2, 0, Math.PI / 2)),
      basic(0x9fe9ff, { transparent: true, opacity: .35, depthWrite: false }), 0, .7);
    const lightGeometry = geo(new THREE.SphereGeometry(.34, 8, 6));
    const lights = Array.from({ length: 8 }, (_, i) => {
      const material = basic(SAUCER_LIGHTS[i % SAUCER_LIGHTS.length]), a = i / 8 * Math.PI * 2;
      mesh(disc, lightGeometry, material, Math.cos(a) * 3.4, -.15, Math.sin(a) * 3.4);
      return material;
    });
    const under = sprite(0x67dfff, 9, .35); under.position.y = -1.4; disc.add(under);
    // A soft tractor beam it switches on now and then.
    const beamMaterial = mat(new THREE.MeshBasicMaterial({ ...additive(0x9ffcff, 0), side: THREE.DoubleSide }));
    const beam = mesh(disc, geo(new THREE.CylinderGeometry(.9, 3.2, 7, 20, 1, true)), beamMaterial, 0, -4.6);
    holder.scale.setScalar(2.2); group.add(holder);
    return { holder, disc, lights, beam, beamMaterial, plan: null, age: 0 };
  })();

  // The comet: a glowing head with its tail pointing away from the Sun, as real ones do.
  const comet = (() => {
    const holder = new THREE.Group(); holder.name = 'comet'; holder.visible = false;
    const head = sprite(0xe8fdff, 46); holder.add(head);
    const tail = Array.from({ length: 14 }, (_, i) => { const s = sprite(0x9fd8ff, 40 - i * 2, .55 * (1 - i / 14)); holder.add(s); return s; });
    const dust = Array.from({ length: 10 }, (_, i) => { const s = sprite(0xffe2a0, 44 - i * 2.5, .35 * (1 - i / 10)); holder.add(s); return s; });
    holder.children.forEach(s => { s.userData.base = s.material.opacity; });
    group.add(holder);
    return { holder, tail, dust, plan: null, age: 0 };
  })();

  const singles = { alienRocket: rocket, saucer, comet };
  let disposed = false, clock = 0;
  const timers = {};
  const point = { x: 0, y: 0, z: 0 }, away = new THREE.Vector3();
  const caps = () => AMBIENT.max[quality === 'low' ? 'low' : 'standard'];
  const begin = (item, kind) => { item.plan = planVisitor(kind, rng, rng() < .5 ? -1 : 1, getAspect()); item.age = 0; };

  function spawn(kind) {
    if (kind === 'shootingStar' || kind === 'asteroid') {
      const pool = kind === 'shootingStar' ? stars : rocks;
      const free = pool.slice(0, caps()[kind]).find(item => !item.plan);
      if (!free) return null;
      begin(free, kind);
      if (kind === 'shootingStar') {
        free.material.color.setHex(STAR_TINTS[Math.floor(rng() * STAR_TINTS.length)]);
        free.head.material.color.copy(free.material.color);
      } else {
        free.rock.scale.setScalar(free.plan.size);
        free.rock.rotation.set(rng() * 6, rng() * 6, 0);
      }
      return free;
    }
    const item = singles[kind];
    if (item.plan) return null;
    begin(item, kind);
    if (kind === 'alienRocket') {
      item.hull.color.setHex(ROCKET_COLOURS[Math.floor(rng() * ROCKET_COLOURS.length)]);
      item.holder.scale.x = ROCKET_SCALE * item.plan.side; // mirrored, so the nose leads and the window faces us
      item.roll = false;
    }
    return item;
  }
  const finish = item => { item.plan = null; };

  function restart() {
    [...stars, ...rocks, rocket, saucer, comet].forEach(finish);
    rocket.puffs.forEach(p => { p.age = 1; p.s.visible = false; });
    KINDS.forEach(kind => { timers[kind] = AMBIENT.firstIn[kind]; });
    if (isCalm()) return;
    // A few rocks already on their way, so the area is alive at once.
    for (let i = 0; i < Math.min(3, caps().asteroid); i++) { const rock = spawn('asteroid'); if (rock) rock.age = rock.plan.duration * (.15 + i * .25); }
  }
  restart();

  function draw(time) {
    stars.forEach(s => {
      s.holder.visible = Boolean(s.plan);
      if (!s.plan) return;
      const t = s.age / s.plan.duration;
      visitorPoint(s.plan, t, point);
      const dx = s.plan.to.x - s.plan.from.x, dy = s.plan.to.y - s.plan.from.y, len = Math.hypot(dx, dy), tail = 40 * Math.min(1, t * 3);
      s.tail.geometry.getAttribute('position').array.set([point.x, point.y, point.z, point.x - dx / len * tail, point.y - dy / len * tail, point.z]);
      s.tail.geometry.getAttribute('position').needsUpdate = true;
      s.head.position.copy(point);
      const fade = Math.min(1, t / .1) * (1 - Math.max(0, (t - .6) / .4));
      s.material.opacity = fade; s.head.material.opacity = fade;
    });
    rocks.forEach(r => {
      r.rock.visible = Boolean(r.plan);
      if (!r.plan) return;
      const t = r.age / r.plan.duration;
      r.rock.position.copy(visitorPoint(r.plan, t, point));
      r.material.opacity = Math.min(1, t / .15);
    });
    rocket.holder.visible = Boolean(rocket.plan);
    if (rocket.plan) {
      const t = rocket.age / rocket.plan.duration;
      rocket.holder.position.copy(visitorPoint(rocket.plan, t, point));
      rocket.body.rotation.z = Math.cos(t * Math.PI * 6) * .12; // nose follows the bob
      rocket.body.rotation.x = rocket.roll ? t * Math.PI * 4 : 0;
      rocket.flame.scale.set(1 + .25 * Math.sin(time * 40), 1, 1 + .15 * Math.sin(time * 33));
    }
    rocket.puffs.forEach(p => {
      p.s.visible = p.age < 1;
      if (!p.s.visible) return;
      p.s.material.opacity = .55 * (1 - p.age);
      p.s.scale.setScalar(3 + p.age * 7);
    });
    saucer.holder.visible = Boolean(saucer.plan);
    if (saucer.plan) {
      const t = saucer.age / saucer.plan.duration;
      saucer.holder.position.copy(visitorPoint(saucer.plan, t, point));
      saucer.disc.rotation.z = -saucer.plan.side * (.12 + .1 * Math.sin(time * 2.2));
      saucer.disc.rotation.x = .25;
      const step = Math.floor(time * 6);
      saucer.lights.forEach((m, i) => m.color.setHex(SAUCER_LIGHTS[(i + step) % SAUCER_LIGHTS.length]));
      // The beam glows in the middle of its swoop.
      saucer.beamMaterial.opacity = .22 * Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (t - .15) / .5))));
      saucer.beam.scale.y = .9 + .1 * Math.sin(time * 5);
    }
    comet.holder.visible = Boolean(comet.plan);
    if (comet.plan) {
      const t = comet.age / comet.plan.duration;
      visitorPoint(comet.plan, t, point);
      comet.holder.position.copy(point);
      away.set(point.x - SUN.x, point.y - SUN.y, point.z - SUN.z).normalize();
      comet.tail.forEach((s, i) => s.position.copy(away).multiplyScalar(10 + i * 13));
      // The dust tail bends back along the comet's path.
      const back = -Math.sign(comet.plan.to.x - comet.plan.from.x);
      comet.dust.forEach((s, i) => { s.position.copy(away).multiplyScalar(8 + i * 10); s.position.x += back * i * i * 1.1; });
      const fade = Math.min(1, t / .1, (1 - t) / .1);
      comet.holder.children.forEach(s => { s.material.opacity = s.userData.base * fade; });
    }
  }

  const api = {
    /** Clear every visitor and start the arrivals again (leaving, or back at setup). */
    reset: restart,
    /** A cheer for a finished activity or a record: an alien rocket zooms by doing barrel rolls. */
    cheer() {
      if (isCalm()) return;
      const item = rocket.plan ? rocket : spawn('alienRocket');
      if (item) item.roll = true;
    },
    /** `getBoost()` (0…1, the warp intensity) speeds up what flies past, like Turbo. */
    update(dt = 0) {
      const boost = getBoost(), time = (clock += dt);
      group.visible = isVisible();
      if (!group.visible || !(dt > 0)) return;
      nebulae.forEach((s, i) => { s.material.opacity = .26 + .07 * Math.sin(time * .3 + i * 2); s.material.rotation += dt * .004 * (i % 2 ? 1 : -1); });
      const calm = isCalm();
      if (!calm) KINDS.forEach(kind => {
        timers[kind] -= dt;
        if (timers[kind] > 0) return;
        spawn(kind);
        timers[kind] = nextWait(kind, rng, quality);
      });
      const pass = 1 + 2.2 * boost, drift = 1 + .6 * boost;
      const age = (item, rate) => {
        if (!item.plan) return;
        item.age += dt * rate;
        if (calm || item.age >= item.plan.duration) finish(item);
      };
      stars.forEach(s => age(s, 1));
      rocks.forEach(r => { age(r, pass); if (r.plan) { r.rock.rotation.x += r.plan.spin.x * dt; r.rock.rotation.y += r.plan.spin.y * dt; } });
      age(rocket, drift); age(saucer, drift); age(comet, 1);
      rocket.puffs.forEach(p => { p.age += dt * 1.1; });
      if (rocket.plan && (rocket.nextPuff -= dt) <= 0) {
        rocket.nextPuff = .09;
        const free = rocket.puffs.find(p => p.age >= 1);
        if (free) {
          free.age = 0;
          free.s.position.set(rocket.holder.position.x - rocket.plan.side * 13, rocket.holder.position.y + (rng() - .5) * 1.5, rocket.holder.position.z);
        }
      }
      draw(time);
    },
    /** How many visitors are out right now, by kind (for tests and the debug readout). */
    get counts() {
      return { shootingStar: stars.filter(s => s.plan).length, asteroid: rocks.filter(r => r.plan).length,
        alienRocket: rocket.plan ? 1 : 0, saucer: saucer.plan ? 1 : 0, comet: comet.plan ? 1 : 0 };
    },
    dispose() {
      if (disposed) return; disposed = true;
      group.removeFromParent();
      owned.geometries.splice(0).forEach(g => g.dispose()); owned.materials.splice(0).forEach(m => m.dispose());
      glow.dispose(); twinkle.dispose(); clouds.forEach(c => c.dispose());
    },
  };
  return api;
}
