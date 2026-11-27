import * as THREE from 'three';
import { ARITHMETIC_AREA } from './solarArithmeticArea.js';
import { createSolarLabel } from './solarLabel.js';
import { arithmeticLanePoint } from './solarArithmeticRunner.js';
import { balanceLeft, balanceValue, collectedTotal } from '../../../data/freePlay/spaceMathActivities.js';

// Physical teaching models in the explorer's existing scene and animation loop.
// The goal and the totals also float in the question HUD over the top of the
// view, so the models carry their labels underneath, where the HUD never sits.
// Narrow (portrait phone) views shrink the models to stay on screen.
export function createSolarMathStation({ scene, isVisible, getAspect = () => 1.6 }) {
  const root = new THREE.Group();
  root.name = 'space-maths-station'; root.visible = false;
  root.position.set(0, ARITHMETIC_AREA.spawn.y + 16, -75); scene.add(root);
  let question = null, disposed = false;
  const clear = () => {
    root.traverse(object => {
      if (object.isMesh) object.geometry.dispose();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.filter(Boolean).forEach(material => { material.map?.dispose(); material.dispose(); });
    });
    root.clear();
  };
  const mesh = (parent, geometry, colour, x, y, z = 0) => {
    const object = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color: colour }));
    object.position.set(x, y, z); parent.add(object); return object;
  };
  const label = (parent, text, x, y, width = 28) => {
    const object = createSolarLabel(text, 96, '#ffffff', 'arithmetic');
    object.scale.multiplyScalar(Math.min(1.4, width / object.scale.x));
    object.position.set(x, y, 1); parent.add(object);
  };
  // Up to 20 crystals stand one by one; bigger loads stack whole tens as rods
  // (ten crystals long) under the ones, so 50 never towers off screen.
  const crystals = (parent, count, x, y, columns = 5) => {
    const tens = count > 20 ? Math.floor(count / 10) : 0, ones = count - tens * 10;
    for (let i = 0; i < tens; i++) mesh(parent, new THREE.BoxGeometry(6.6, .7, .7), 0x67dfff, x, y + i * .95, .5);
    const y0 = y + tens * .95;
    for (let i = 0; i < ones; i++) mesh(parent, new THREE.OctahedronGeometry(.55), 0x67dfff,
      x + ((i % columns) - (Math.min(ones, columns) - 1) / 2) * 1.35, y0 + Math.floor(i / columns) * 1.3, .5);
  };
  return {
    setQuestion(wave) {
      clear(); question = wave?.station ?? null;
      if (!question) return;
      const q = question;
      if (q.kind === 'balance') {
        mesh(root, new THREE.ConeGeometry(3, 7, 3), 0xc6a8ff, 0, -4);
        const beam = new THREE.Group(); root.add(beam);
        const left = balanceValue(q), right = q.base + q.cargo.length;
        beam.rotation.z = THREE.MathUtils.degToRad(Math.max(-12, Math.min(12, (left - right) * 3)));
        mesh(beam, new THREE.BoxGeometry(34, .6, 1), 0xc6a8ff, 0, 0);
        for (const x of [-13, 13]) {
          mesh(beam, new THREE.BoxGeometry(.25, 6, .25), 0xffffff, x, -3);
          mesh(beam, new THREE.BoxGeometry(11, .6, 6), 0xc6a8ff, x, -6);
        }
        crystals(beam, left, -13, -5);
        crystals(beam, right, 13, -5);
        label(beam, balanceLeft(q), -13, -9.5, 13);
        label(beam, `${q.base} + ${q.cargo.length}`, 13, -9.5, 13);
      } else if (q.kind === 'share') {
        const remaining = q.total - collectedTotal(q.loads), most = Math.max(...q.loads);
        crystals(root, remaining, 0, 8, 10);
        q.loads.forEach((count, i) => {
          const x = arithmeticLanePoint(i).x;
          // Aliens glow gold once the share is fair; one with fewer than the rest turns orange.
          const mood = q.stage === 'answer' ? 0xffd166 : count < most && !remaining ? 0xff9f5a : 0xb4ff9a;
          mesh(root, new THREE.SphereGeometry(2.3, 12, 8), mood, x, 1);
          for (const offset of [-.8, .8]) mesh(root, new THREE.SphereGeometry(.5, 8, 6), 0x12243b, x + offset, 1.3, 2);
          mesh(root, new THREE.BoxGeometry(9, .5, 5), 0xc6a8ff, x, -5);
          crystals(root, count, x, -4, 4);
          label(root, `Alien ${i + 1}: ${count}`, x, -8, 10);
        });
      } else {
        label(root, `Target ${q.target} · Cargo ${collectedTotal(q.cargo)}`, 0, -10);
        const dock = mesh(root, new THREE.TorusGeometry(8, .5, 8, 40), 0xffd166, 0, 0);
        dock.name = 'collector-dock';
        crystals(root, collectedTotal(q.cargo), 0, -3, 5);
      }
    },
    follow(x) { root.position.x = x; },
    update() {
      root.visible = Boolean(question) && isVisible();
      root.scale.setScalar(Math.max(.62, Math.min(1, getAspect() + .25)));
    },
    dispose() { if (disposed) return; disposed = true; clear(); root.removeFromParent(); },
  };
}
