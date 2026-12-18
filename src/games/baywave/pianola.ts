import { Group, DynamicDrawUsage, InstancedMesh, Matrix4, Vector3 } from "three";
import { Kit, Fx } from "./kit";
import { type Grounds } from "./grounds";
import { keyCount, lowest, paperRoll } from "./piano-roll";
import { brassDuration, pianola } from "./tide-swing";
import { workshop, keyboard, pivot, walnutCase, tracker, margin } from "./walnut-case";
import { clamp } from "./map";

const { ebony, light, ivory, gold, oak } = workshop;
const keys = Array.from({ length: keyCount }, (_, i) => [1, 3, 6, 8, 10].includes(i % 12));
const width = 0.0593;
const gap = 0.0227;
const speed = 0.289;
const rollerRadius = 0.05;
const { PI, sin, cos } = Math;
function spools(g: Grounds, root: Group) {
  const k = new Kit();
  const barrels = [-1, 1].map((d) => {
    k.rod([-0.75, 0, 0], [0.75, 0, 0], rollerRadius, ivory, Fx.washi, 20);
    for (const dir of [-1, 1]) {
      const x = dir * 0.741;
      k.rod([x, 0, 0], [x + dir * 0.058, 0, 0], 0.071, oak, Fx.woodgrain, 15);
      k.rod([x + dir * 0.026, 0, 0], [x + dir * 0.041, 0, 0], 0.074, light, Fx.chrome, 15);
      for (let i = 0; i < 7; i++) {
        const a = (i * PI * 2) / 7;
        k.rod(
          [x + dir * 0.011, 0.071 * cos(a), 0.071 * sin(a)],
          [x + dir * 0.052, 0.073 * cos(a), 0.073 * sin(a)],
          0.008,
          gold,
          Fx.chrome,
          6,
        );
      }
    }
    const drum = g.s.view.mesh(k, root);
    drum.position.set(0, tracker + d * (margin + 0.031), 0.199);
    return drum;
  });
  return (t: number) => {
    for (const drum of barrels) drum.rotation.x = (t * speed) / rollerRadius;
  };
}
function action(g: Grounds, root: Group) {
  const k = new Kit();
  const batch = (name: string, count: number) => {
    const m = new InstancedMesh(k.build(), g.s.view.material, count);
    m.name = name;
    m.frustumCulled = false;
    m.instanceMatrix.setUsage(DynamicDrawUsage);
    root.add(m);
    return m;
  };
  k.box(0, 0, 0.218, 0.0567, 0.039, 0.429, ivory, Fx.lacquer);
  k.box(0, -0.004, 0.434, 0.0566, 0.047, 0.017, ivory, Fx.porcelain);
  const white = batch("Naturals", 36);
  k.box(0, 0, 0.137, 0.035, 0.048, 0.272, ebony, Fx.lacquer);
  k.box(0, 0.024, 0.137, 0.029, 0.008, 0.269, 0x3e3437, Fx.lacquer);
  const black = batch("Accidentals", 25);
  k.front(0, 0, 0, 0.0157, 1, ebony);
  const slots = batch("Perforations", 48);
  k.box(0, 0, 0, 0.017, 0.02, 0.012, light, Fx.lamp);
  const valves = batch("Tracker bar", keyCount);
  const level = new Float32Array(keys.length);
  const m = new Matrix4();
  const skew = new Vector3();
  return (t: number) => {
    level.fill(0);
    let n = 0,
      lit = 0;
    const cursor = t % brassDuration;
    for (const note of paperRoll) {
      let elapsed = cursor - note.at;
      if (elapsed > brassDuration / 2) elapsed -= brassDuration;
      if (elapsed < -brassDuration / 2) elapsed += brassDuration;
      const start = clamp(-elapsed * speed, -margin, margin);
      const end = clamp((note.length - elapsed) * speed, -margin, margin);
      if (end - start < 0.0004) continue;
      const x = (note.key - lowest - 30) * gap;
      slots.setMatrixAt(n++, m.makeScale(1, end - start, 1).setPosition(x, tracker + 0.5 * (start + end), 0.189));
      if (elapsed >= -1e-7 && elapsed < note.length) {
        valves.setMatrixAt(lit++, m.makeTranslation(x, tracker, 0.201));
      }
      const v = Math.min(clamp(1 + elapsed / 0.038), clamp(1 + (note.length - elapsed) / 0.058));
      const i = note.key - lowest;
      level[i] = Math.max(level[i], v * v * (3 - 2 * v));
    }
    let w = 0,
      b = 0;
    for (let i = 0; i < keys.length; i++) {
      const dark = keys[i];
      const x = (w - 17.5 - (dark ? 0.5 : 0)) * width;
      m.makeRotationX((dark ? 0.128 : 0.087) * level[i]);
      m.setPosition(skew.set(x, keyboard + (dark ? 0.062 : 0), pivot));
      if (dark) black.setMatrixAt(b++, m);
      else white.setMatrixAt(w++, m);
    }
    slots.count = n;
    valves.count = lit;
    for (const batch of [slots, valves, white, black]) batch.instanceMatrix.needsUpdate = true;
  };
}
export function rollPiano(g: Grounds) {
  const piano = new Group();
  piano.name = "Pianola";
  piano.rotation.y = PI / 2;
  piano.position.set(pianola.x, 0.037, pianola.z);
  g.s.view.scene.add(piano);
  const turn = spools(g, piano);
  const run = action(g, piano);
  g.detail(pianola.x - g.x, pianola.z - g.z, 88, (k) => k.local(0, 0.037, 0, 0, () => walnutCase(k)), PI / 2);
  g.solid(pianola.x - g.x + 0.071, pianola.z - g.z, 1.119, 2.771, 2.451);
  return (t: number) => {
    piano.visible = piano.position.distanceToSquared(g.s.view.camera.position) < 54 ** 2;
    if (!piano.visible) return;
    turn(t);
    run(t);
  };
}
