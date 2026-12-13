import { Vector3 } from "three";
import type { Kit, V } from "../kit";
import { TAU, wrap } from "../map";
import { Ink, Stage, fade } from "./stage";
import { Ensemble } from "./ensemble";
import { ivory, butter } from "./relics";
import { shaft } from "./shaft";

const { sin, cos, PI, atan2, hypot, floor, max, min, sqrt } = Math;
const white = 0xe5e4cc,
  scarlet = 0xdd3633,
  rust = 0xa42f35,
  navy = 0x1e2336,
  steel = 0x758699,
  rim = 0xdb7349,
  gold = 0xf9ab56,
  beam = 0xffc366;
const circle = (a: number, r: number, h: number): V => [r * sin(a), h, r * cos(a)];

function beacon(k: Kit) {
  k.post(0, -0.532, 0, 1.21, 0.603, navy, Ink.lacquer, 20, 2.23);
  k.post(0, -0.029, 0, 2.347, 0.613, rust, Ink.lacquer, 32, 2.151);
  for (let i = 0; i < 4; i++) {
    const y = 0.53 + i * 2.314,
      r = 2.121 - i * 0.27;
    k.post(0, y, 0, r, 2.335, i % 2 ? scarlet : white, i % 2 ? Ink.lacquer : Ink.wall, 36, r - 0.27);
    k.post(0, y, 0, r + 0.024, 0.081, navy, Ink.shine, 36);
    for (let j = 0; j < 4; j++) {
      const a = j * PI * 0.5 + i * 0.486;
      k.local(...circle(a, r - 0.12, y + 1.078), a, () => {
        k.box(0, 0, 0.021, 0.623, 1.342, 0.221, navy, Ink.lacquer);
        k.box(0, 0.067, 0.157, 0.373, 0.883, 0.131, i % 3 ? butter : 0x46eeec, Ink.neon);
        k.box(0, 0.068, 0.221, 0.056, 0.961, 0.039, navy);
        k.box(0, -0.59, 0.151, 0.782, 0.116, 0.32, steel, Ink.shine);
      });
    }
  }
  k.post(0, 9.684, 0, 1.167, 0.437, navy, Ink.shine, 32, 1.819);
  k.post(0, 10.116, 0, 2.13, 0.208, scarlet, Ink.lacquer, 32);
  k.post(0, 10.212, 0, 1.186, 0.464, navy, Ink.lacquer, 22);
  k.post(0, 10.634, 0, 0.961, 1.618, 0xffdd9e, Ink.neon, 19);
  k.post(0, 12.226, 0, 1.227, 0.157, navy, Ink.shine, 23);
  k.post(0, 12.369, 0, 1.456, 0.861, scarlet, Ink.lacquer, 23, 0.2);
  k.post(0, 13.228, 0, 0.081, 1.081, steel, Ink.shine);
  k.oval(0, 14.324, 0, 0.241, 0.24, 0.241, 0xff5248, Ink.neon);
  for (let j = 0; j < 20; j++) {
    const a = (TAU * j) / 20,
      b = (TAU * (j + 1)) / 20;
    k.post(...circle(a, 1.961, 10.21), 0.048, 1.256, navy, Ink.lacquer, 5);
    for (const h of [10.77, 11.409]) k.rod(circle(a, 1.961, h), circle(b, 1.961, h), 0.036, navy, Ink.lacquer, 5);
    if (j % 2 === 0) {
      k.post(...circle(a, 1.083, 10.471), 0.067, 1.904, navy, Ink.shine, 6);
      k.rod(circle(a, 1.293, 9.074), circle(a, 2.01, 10.163), 0.081, steel, 0, 5);
      k.rod(circle(a, 1.314, -0.241), circle(a, 1.341, 0.313), 0.131, gold, Ink.shine, 6);
      k.oval(...circle(a, 2.22, 0.448), 0.164, 0.138, 0.162, j % 4 ? ivory : scarlet, Ink.neon);
    }
  }
  for (const d of [-1, 1]) {
    k.rod([2.224, 0.821, 0.283 * d], [1.976, 10.14, 0.283 * d], 0.042, steel, Ink.shine, 5);
  }
  for (let j = 0; j < 26; j++) {
    const x = 2.223 - j * 0.01;
    k.rod([x, 0.787 + j * 0.36, -0.283], [x, 0.787 + j * 0.36, 0.283], 0.036, navy, 0, 5);
  }
  k.post(0, -0.651, 0, 1.201, 0.131, 0xff761b, Ink.neon, 19);
  k.post(0, -0.824, 0, 0.917, 0.241, navy, Ink.lacquer, 19);
  k.oval(0, -0.852, 0, 1.195, 1.141, 1.186, 0xffda96, Ink.neon, 17, 10);
}

const flock = [
  [-18.79, 6, 9, 19, 0.351, 1.07],
  [16, -21, 11, 15, 2.732, 1.331],
  [-28, -61, 21, 13, -0.519, 1.694],
  [18, -89, 17, 18, 3.311, 0.917],
  [-22, -113, 13, 19, 1.662, 0.764],
  [47, 23, 13, 22, 2.119, 0.697],
  [-47, 49, 22, 16, -0.531, 1.491],
  [55, -64, 19, 27, 2.819, 1.868],
  [-83, -24, 26, 26, 3.115, 2.171],
  [9, -174, 21, 17, 2.113, 2.574],
  [-46, -176, 29, 27, 0.611, 1.881],
];

export function herons(s: Stage) {
  const n = flock.length * 4;
  const arm = new Ensemble(s, n * 2, (k) => {
    k.post(0, 0, 0, 1, 0.388, scarlet, Ink.lacquer, 9, 0.797);
    k.post(0, 0.378, 0, 0.874, 0.171, navy, Ink.lacquer, 9);
    k.post(0, 0.542, 0, 0.562, 0.433, steel, Ink.shine, 9, 0.479);
    k.post(0, 0.801, 0, 0.698, 0.101, gold, Ink.shine, 9);
    k.post(0, 0.934, 0, 0.639, 0.068, navy, Ink.shine, 9);
  });
  const ball = new Ensemble(s, n * 3, (k) => {
    k.oval(0, 0, 0, 0.927, 0.927, 0.927, navy, Ink.lacquer, 14, 10);
    k.rod([0, 0, -0.487], [0, 0, 0.487], 0.351, rim, Ink.shine, 9);
    for (const d of [-1, 1]) k.rod([0, 0, d * 0.47], [0, 0, d * 0.543], 0.149, ivory, Ink.luminous, 7);
  });
  const sole = new Ensemble(s, n, (k) => {
    k.post(0, 0, 0, 0.64, 0.291, scarlet, Ink.lacquer, 9, 0.414);
    for (let i = 0; i < 3; i++) {
      k.rod(circle((TAU * i) / 3, 0.211, 0.231), circle((TAU * i) / 3, 1.181, 0.061), 0.17, navy, Ink.shine, 7, 0.117);
    }
  });
  const template = s.draw(0, 0, 0, beacon);
  let called = -18;
  for (const [index, [cx, cz, rx, rz, offset, size]] of flock.entries()) {
    const group = s.group(0, 0, 0);
    group.scale.setScalar(size);
    const house = index ? s.add(template.geometry, group) : template;
    if (!index) group.add(template);
    const pivot = s.group(0, 11.352, 0, 0, group);
    const light = shaft(s, pivot, 72, 1.061, 8.817, beam, 1.079);
    light.position.z = 0.723;
    const loc = s.light(cx, 13, cz, 17 * size, 0xffb74c, 6.121, 0.061);
    const signal = s.light(cx, 2, cz, 9 * size, 0xf95c1c, 4.687, 0.044);
    const hum = s.hum(cx, cz, size * 29, 35 + (index % 5), "motor", 0.714);
    const press = s.hum(cx, cz, 18 * size, 62, "bell", 0.553);
    const dir = index % 2 === 0 ? 1 : -1;
    const rate = (dir * 1.377 * size) / max(rx, rz);
    const period = 2.814;
    let head = offset,
      clock = 0;
    const hip = new Vector3(),
      ankle = new Vector3(),
      out = new Vector3(),
      span = new Vector3(),
      knee = new Vector3();
    const steps = Array.from({ length: 4 }, () => -Infinity);
    s.each((a) => {
      const dist = hypot(group.position.x - a.p.x, group.position.z - a.p.z);
      const focus = fade(46, 14, dist) * a.focus;
      clock += a.dt * (1 - 0.831 * focus);
      const angle = offset + rate * clock;
      const move = clock / period + index * 0.314,
        beat = TAU * move;
      const elevation = 5.873 + 0.228 * sin(2 * beat);
      const x = cx + rx * sin(angle),
        z = cz + rz * cos(angle);
      const cycle = offset + dir * 0.567 * a.t;
      const look = atan2(a.p.x - x, a.p.z - z);
      const wanted = cycle + focus * wrap(look - cycle);
      head += wrap(wanted - head) * min(1, a.dt * 2.84);
      group.position.set(x, elevation * size, z);
      house.rotation.z = 0.039 * cos(beat);
      house.rotation.x = 0.026 * sin(beat);
      house.rotation.y = angle;
      pivot.rotation.y = head;
      pivot.rotation.x = 0.131 + focus * atan2(size * 15, dist + 2);
      light.material.uniforms.gain.value = 0.907 + 0.39 * focus;
      loc.x = x + size * 4.61 * sin(head);
      loc.y = (elevation + 11.3) * size;
      loc.z = z + size * 4.61 * cos(head);
      hum.x = signal.x = x;
      hum.z = signal.z = z;
      signal.y = (elevation - 3.27) * size;
      press.x = loc.x;
      press.z = loc.z;
      const face = cos(look - head);
      press.gain = 0.19 + 0.813 * fade(0.893, 0.998, face);
      if (face > 0.992 && dist < 31 && a.age - called > 7.749) {
        a.sound("horn", x, z, 0.829 + index * 0.074, 0.769);
        called = a.age;
      }
      for (let i = 0; i < 4; i++) {
        const periodNow = move + (i % 2) * 0.5,
          step = floor(periodNow),
          phase = periodNow - step;
        const up = fade(0.562, 1, phase);
        const u = (step + 0.281 - (i % 2) * 0.5 - move) * period;
        const leg = i * PI * 0.5 + 0.778;
        const axis = angle + leg;
        const first = angle + rate * u,
          second = first + rate * period;
        const foot = (theta: number) => [
          cx + rx * sin(theta) + size * 3.971 * sin(theta + leg),
          cz + rz * cos(theta) + size * 3.971 * cos(theta + leg),
        ];
        const [x1, z1] = foot(first),
          [x2, z2] = foot(second);
        const lift = sin(up * PI) * 1.56;
        ankle.set(x1 + (x2 - x1) * up, (lift + 0.177) * size, z1 + (z2 - z1) * up);
        hip.set(x + size * 1.619 * sin(axis), elevation * size, z + size * 1.619 * cos(axis));
        span.subVectors(ankle, hip);
        const mid = span.lengthSq() * 0.25;
        const h = sqrt(max(0.01, (size * 4.161) ** 2 - mid));
        span.normalize();
        out.set(sin(axis), 0.11, cos(axis));
        out.addScaledVector(span, -out.dot(span)).normalize();
        knee.addVectors(hip, ankle).multiplyScalar(0.5).addScaledVector(out, h);
        arm.limb(hip.toArray() as V, knee.toArray() as V, 0.283 * size);
        arm.limb(knee.toArray() as V, ankle.toArray() as V, 0.209 * size);
        for (const v of [hip, knee, ankle]) ball.put(v.x, v.y, v.z, size, size, size, axis);
        sole.put(ankle.x, lift * size, ankle.z, size, size, size, axis);
        if (steps[i] !== step) {
          steps[i] = step;
          if (a.age > 0.451 && dist < 31) {
            s.ripple(ankle.x, ankle.z, a.t, 1.616);
            a.sound("splash", ankle.x, ankle.z, 0.487 / size, 0.511);
            if (i < 2) a.sound("bump", ankle.x, ankle.z, 0.733 / size, 0.681);
          }
        }
      }
    });
  }
  s.each(() => {
    arm.flush();
    ball.flush();
    sole.flush();
  });
}
