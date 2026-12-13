import { CatmullRomCurve3, Vector3 } from "three";
import type { Kit, V } from "../kit";
import { clamp, wrap } from "../map";
import { Stage, Ink, fade, blend } from "./stage";
import { ink, ivory } from "./relics";

const { cos, sin, PI, max, hypot, atan2 } = Math;
const pink = 0xff7169,
  gilt = 0xffb949,
  carmine = 0xca193d;
const colors = [0xde612b, 0x39335c, 0xffe7ba, 0x120e2a];
const pupils = [0x63ffda, 0xffc32b, 0x7fdcff, 0xffbf35];

function ears(k: Kit, d: number, coat: number) {
  const outer = (u: number, v: number): V => {
    const r = (1 - v) * 0.296 + 0.033;
    return [
      d * (0.476 + 0.148 * v) + r * sin(2 * PI * u),
      0.284 + v * 0.56 + 0.017 * cos(u * PI * 2),
      -0.029 + r * cos(2 * PI * u) * 0.682,
    ];
  };
  k.sheet(17, 5, outer, () => coat, Ink.porcelain, 1);
  k.oval(d * 0.624, 0.84, -0.029, 0.072, 0.081, 0.054, coat, Ink.porcelain, 9, 6);
  k.tri([d * 0.324, 0.392, 0.178], [d * 0.704, 0.31, 0.147], [d * 0.62, 0.768, 0.032], pink, Ink.luminous);
  k.tri([d * 0.62, 0.768, 0.032], [d * 0.704, 0.31, 0.147], [d * 0.324, 0.392, 0.178], pink, Ink.luminous);
  for (let i = 0; i < 3; i++) {
    const u = d * (0.695 - i * 0.023),
      v = 0.449 + i * 0.073;
    k.rod([u, v, 0.101], [u + d * 0.019, v, 0.139], 0.031, gilt, Ink.shine, 7);
  }
}

function face(k: Kit, coat: number, index: number) {
  k.oval(0, 0, 0, 1.516, 1.142, 1.138, coat, Ink.gilt, 32, 20, 0, 0, 0, 0.832);
  k.oval(0, -0.232, 0.397, 1.127, 0.534, 0.396, index === 3 ? 0x291c43 : ivory, Ink.porcelain, 21, 11);
  for (const d of [-1, 1]) {
    ears(k, d, coat);
    k.oval(d * 0.47, -0.111, 0.486, 0.19, 0.083, 0.074, pink, Ink.porcelain, 10, 6, 0, -d * 0.153, 0);
    k.oval(d * 0.444, 0.323, 0.377, 0.127, 0.046, 0.053, gilt, Ink.luminous, 10, 6, 0, -d * 0.37, 0.38 * d);
    for (let j = 0; j < 3; j++) {
      const lift = (j - 1) * 0.129;
      k.rod(
        [d * 0.346, -0.205 + lift * 0.347, 0.566],
        [d * 0.901, -0.176 + lift, 0.618],
        0.0094,
        gilt,
        Ink.luminous,
        5,
        0.004,
        false,
      );
    }
    const path = (t: number): V => [d * 0.162 * t, -0.206 - 0.053 * sin(PI * t) + 0.038 * t, 0.604 - 0.008 * t];
    for (let j = 0; j < 6; j++) k.rod(path(j / 6), path((j + 1) / 6), 0.012, index === 3 ? gilt : ink, Ink.lacquer, 5);
    if (index === 0 || index === 2)
      for (let i = 0; i < 2; i++) {
        k.oval(
          d * (0.154 + i * 0.084),
          0.436 - 0.038 * i,
          0.397,
          0.067,
          0.227,
          0.09,
          index === 2 ? 0xed9163 : 0x993e35,
          Ink.porcelain,
          9,
          6,
          -0.44,
          0,
          -d * 0.361,
        );
      }
  }
  k.oval(0, -0.154, 0.611, 0.126, 0.071, 0.047, index === 3 ? pink : 0x3a1625, Ink.lacquer, 10, 6);
  k.rod([0, -0.162, 0.608], [0, -0.217, 0.603], 0.012, index === 3 ? pink : ink, Ink.lacquer, 6);
  k.ring(0, 0.354, 0.479, 0.074, 0.013, gilt, Ink.luminous, 18);
  k.box(0, 0.353, 0.487, 0.052, 0.052, 0.028, gilt, Ink.neon, 0, 0, PI * 0.25);
}

function torso(k: Kit, index: number, coat: number) {
  k.oval(0, 0.587, -0.066, 1.198, 1.272, 0.926, coat, Ink.gilt, 24, 15, 0, 0, 0, 0.793);
  k.oval(0, 0.461, 0.252, 0.724, 0.87, 0.376, index === 3 ? 0x352858 : ivory, Ink.porcelain, 20, 13);
  k.oval(0, 0.964, -0.008, 1.284, 0.213, 0.938, carmine, Ink.porcelain, 24, 9);
  k.oval(0, 0.93, 0.378, 1.076, 0.063, 0.213, gilt, Ink.luminous, 17, 7);
  for (const d of [-1, 1]) {
    k.oval(0.429 * d, 0.126, 0.302, 0.362, 0.269, 0.486, coat, Ink.porcelain, 14, 8);
    k.oval(0.428 * d, 0.116, 0.466, 0.351, 0.228, 0.228, ivory, Ink.porcelain, 14, 8);
    for (const n of [-1, 1]) k.box(0.429 * d + n * 0.066, 0.12, 0.576, 0.015, 0.071, 0.012, 0x8f4d41);
  }
  const path = new CatmullRomCurve3(
    [
      [0.28, 0.168, -0.261],
      [0.74, 0.171, -0.453],
      [1.016, 0.572, -0.437],
      [1.08, 0.852, -0.398],
      [1.289, 1.121, -0.43],
      [1.467, 1.013, -0.42],
    ].map((v) => new Vector3(...v)),
  );
  k.tube(path, (t) => 0.115 - 0.039 * t, coat, Ink.gilt, 22, 9);
  k.oval(1.462, 1.007, -0.42, 0.157, 0.182, 0.158, gilt, Ink.shine, 12, 8);
  for (let j = 0; j < 4; j++) {
    const t = 0.492 + 0.083 * j;
    const pt = path.getPointAt(t),
      next = path.getPointAt(t + 0.022);
    k.rod(pt.toArray() as V, next.toArray() as V, 0.121 - 0.039 * t, gilt, Ink.luminous, 9);
  }
}
function paw(k: Kit, index: number, coat: number) {
  k.oval(0, 0.193, 0, 0.338, 0.684, 0.332, coat, Ink.gilt, 13, 10);
  k.oval(0, 0.482, 0.028, 0.391, 0.434, 0.331, ivory, Ink.porcelain, 14, 9);
  k.oval(0, 0.436, 0.186, 0.151, 0.121, 0.031, pink, Ink.luminous, 11, 6);
  for (const i of [-1, 0, 1]) {
    const y = 0.592 - 0.052 * Math.abs(i),
      x = 0.107 * i;
    k.oval(x, y, 0.033, 0.164, 0.163, 0.169, index === 3 ? gilt : ivory, Ink.porcelain, 9, 6);
    k.oval(x, y - 0.018, 0.173, 0.054, 0.073, 0.053, pink, Ink.luminous, 8, 5);
  }
}

export function counterCat(s: Stage, x: number, y: number, z: number, yaw: number, size: number, index: number) {
  const coat = colors[index],
    eye = pupils[index],
    giant = size > 4;
  const root = s.group(x, y, z, yaw);
  root.scale.setScalar(size);
  const body = s.draw(0, 0, 0, (k) => torso(k, index, coat), 0, root);
  const head = s.draw(0, 1.431, 0.041, (k) => face(k, coat, index), 0, body);
  const pay = s.draw(
    0,
    0.724,
    0.505,
    (k) => {
      k.oval(0, 0, 0, 0.344, 0.318, 0.314, gilt, Ink.shine, 16, 12);
      k.oval(0, 0.027, 0.013, 0.364, 0.043, 0.343, gilt, Ink.luminous, 18, 7);
      k.box(0, -0.073, 0.154, 0.027, 0.117, 0.025, ink);
      k.oval(0, -0.047, 0.161, 0.068, 0.071, 0.012, ink);
    },
    0,
    body,
  );
  const arm = [-1, 1].map((d) => s.draw(d * 0.562, 0.671, 0.282, (k) => paw(k, index, coat), d * 0.173, body));
  const lids = s.group(0, 0.061, 0, 0, head);
  const pupilsGroup = s.group(0, 0, 0, 0, lids);
  s.draw(
    0,
    0,
    0,
    (k) => {
      for (const d of [-1, 1]) {
        k.oval(0.306 * d, 0, 0.517, 0.367, 0.392, 0.1, ink, Ink.black, 20, 11, 0, 0.293 * d, 0);
        k.oval(0.306 * d, 0, 0.531, 0.306, 0.335, 0.104, eye, Ink.neon, 20, 11, 0, 0.293 * d, 0);
      }
    },
    0,
    lids,
  );
  const eyes = s.draw(
    0,
    0,
    0,
    (k) => {
      for (const d of [-1, 1]) {
        k.oval(0.322 * d, 0, 0.589, 0.111, 0.302, 0.028, ink, Ink.black, 16, 9, 0, 0.293 * d, 0);
        k.oval(0.322 * d - 0.032, 0.068, 0.608, 0.056, 0.061, 0.022, ivory, Ink.neon, 10, 7);
      }
    },
    0,
    pupilsGroup,
  );
  const sleep = s.draw(
    0,
    0,
    0,
    (k) => {
      for (const d of [-1, 1]) {
        const line = (t: number): V => [
          d * (0.164 + t * 0.292),
          0.037 - 0.044 * sin(PI * t),
          0.576 - 0.103 * t + 0.023 * sin(PI * t),
        ];
        for (let j = 0; j < 8; j++) k.rod(line(j / 8), line((j + 1) / 8), 0.016, gilt, Ink.luminous, 6, 0.014, false);
      }
    },
    0,
    head,
  );
  let pat = -12,
    look = 0,
    wake = 0;
  s.each((a) => {
    const { p, t } = a;
    const d = hypot(p.x - x, p.z - z);
    root.visible = d < 91 || giant;
    if (!root.visible) return;
    const power = giant ? max(fade(43, 16, d), a.focus) : Number(!!(s.memory.tolls & (1 << index)));
    wake = blend(wake, power, 1.794, a.dt);
    const near = giant ? 1 : fade(16.7, 3, d);
    const yawTo = wrap(atan2(p.x - x, p.z - z) - yaw);
    const phase = t * 0.978 + index * 2.716;
    const beat = a.age - pat;
    const hit = fade(2.21, 0.297, beat);
    const open = giant ? max(0.018, wake) : 1;
    const pulse = sin(phase * 2.36);
    look = blend(look, clamp(yawTo, -1, 1) * near, 3.748, a.dt);
    body.scale.y = 1 + 0.021 * pulse + 0.092 * hit * sin(beat * 10);
    head.rotation.y = look * 0.601 + 0.096 * sin(phase);
    head.rotation.z = 0.049 * cos(phase * 1.338) + hit * 0.186 * sin(beat * 5.17);
    head.rotation.x = giant ? 0.188 + 0.124 * (1 - wake) : -0.056 + 0.058 * pulse;
    const blink = fade(0.03, 0.117, Math.abs(sin(phase * 0.983)));
    sleep.visible = open < 0.127 || blink < 0.094;
    lids.visible = !sleep.visible;
    lids.scale.y = max(0.033, blink * open);
    eyes.position.x = look * 0.031;
    eyes.position.y = 0.013 * sin(phase * 0.4);
    arm[0].rotation.x = 0.509 + 0.377 * sin(phase * 2.221) + 0.441 * hit;
    arm[0].rotation.z = 0.067 - 0.081 * cos(phase * 2.1);
    arm[1].rotation.x = 1.746 - wake * 0.986 + hit * 0.47 * sin(beat * 8);
    pay.rotation.z = 0.241 * pulse + hit * 0.611 * sin(13 * beat);
  });
  return {
    root,
    tap: (time: number) => {
      pat = time;
    },
  };
}
