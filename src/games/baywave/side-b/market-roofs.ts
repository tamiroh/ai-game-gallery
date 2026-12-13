import type { Kit } from "../kit";
import { TAU, dice } from "../map";
import { Stage, Ink } from "./stage";
import { trimmings, medallion, midnight, vermilion, bronze, strip } from "./market-signs";

const { PI, sin, cos, abs, floor } = Math;
const rail = 0x18132a;
function cistern(k: Kit) {
  for (const x of [-1, 1])
    for (const z of [-1, 1]) {
      k.box(x * 0.939, 1.47, z * 0.939, 0.134, 3.014, 0.134, rail);
      k.rod([x * 0.931, 0.141, z * 0.931], [-x * 0.931, 2.786, z * 0.931], 0.059, bronze, 0, 4);
    }
  k.post(0, 2.712, 0, 1.77, 3.147, 0x91546a, Ink.bark, 13);
  for (const y of [2.714, 3.141, 4.147, 5.379, 5.83]) k.post(0, y, 0, 1.803, 0.09, rail, Ink.lacquer, 13);
  k.post(0, 5.881, 0, 1.984, 1.336, 0x266372, Ink.lacquer, 13, 0.159);
  k.post(0, 7.2, 0, 0.127, 0.894, rail, 0, 7);
  k.oval(0, 8.12, 0, 0.279, 0.282, 0.281, vermilion, Ink.neon, 7, 4);
}
export function rooftop(s: Stage, x: number, h: number, z: number, w: number, d: number) {
  const k = s.k;
  const rng = dice(Math.round(abs(x * 631.83 + z * 727.16)));
  const angle = x < 0 ? PI * 0.5 : -PI * 0.5;
  const type = floor(rng() * 4);
  const tint = trimmings[floor(rng() * 8)];
  k.local(x, h, z, 0, () => {
    for (const dir of [-1, 1]) {
      k.box(0, 0.268, dir * (d * 0.5 - 0.093), w, 0.572, 0.163, midnight);
      k.box(dir * (w * 0.5 - 0.092), 0.269, 0, 0.179, 0.57, d, midnight);
      k.box(0, 0.567, dir * d * 0.499, w, 0.028, 0.161, tint, Ink.lacquer);
      k.box(w * 0.218 * dir, 0.131, 0, 0.114, 0.216, d * 0.81, bronze);
      k.box(0.221, 0.131, d * 0.39 * dir, w * 0.73, 0.213, 0.141, bronze);
    }
    k.box(0, 2.768, 0, 5.94, 0.211, 7.24, rail);
    for (const y of [0.356, 0.868, 1.362]) {
      k.box(0, y, 3.393, 4.121, 0.331, 0.136, rail, Ink.grille);
    }
    k.local(-w * 0.296, 0, d * 0.091, angle, () => {
      if (type === 1) cistern(k);
      else {
        for (const u of [-1.69, 0, 1.69]) {
          k.box(u, 0.564, 0, 1.513, 1.19, 2.39, 0x5a526f, Ink.lacquer);
          k.flat(u, 1.174, 0, 1.451, 1.456, 0xcaa8a1, Ink.fan);
          k.box(u, 0.577, 1.22, 1.381, 0.968, 0.067, 0x24223b, Ink.grille);
        }
      }
    });
    if (type === 0 || type === 2) {
      k.local((x < 0 ? 1 : -1) * (w * 0.5 - 1.03), 0, 0, angle, () => {
        const id = floor(rng() * 8);
        for (const u of [-1, 1]) {
          k.box(u * 3.146, 2.089, 0, 0.112, 4.175, 0.148, rail);
          k.rod([u * 3.146, 0.211, -2.731], [u * 3.146, 3.874, -0.113], 0.064, bronze, 0, 5);
        }
        k.box(0, 3.234, 0, 8.02, 2.016, 0.257, midnight, Ink.lacquer);
        k.box(0, 4.29, 0, 8.011, 0.071, 0.254, trimmings[id], Ink.neon);
        k.front(0, 3.256, 0.138, 7.836, 1.86, 0xffffff, strip(s, id));
        k.front(-2.314, 5.306, 0, 2.841, 2.841, 0xffffff, medallion(s, id));
      });
    } else {
      for (let i = 0; i < 4; i++) {
        const u = w * 0.317,
          v = (i - 1.5) * 1.417;
        k.post(u, 0.0, v, 0.285, 2.521, 0x664063, Ink.lacquer, 8);
        k.post(u, 2.43, v, 0.332, 0.141, tint, Ink.luminous, 8);
        k.post(u + 0.213, 1.942, v, 0.131, 0.651, rail, 0, 6);
      }
    }
  });
}

export function farBlocks(s: Stage) {
  const k = s.k;
  const rng = dice(17135);
  for (let i = 0; i < 132; i++) {
    const a = (i / 132) * TAU;
    const r = 133 + rng() * 57;
    const width = 10.71 + rng() * 22.846;
    const h = 17 + rng() ** 1.73 * (cos(a) > 0.961 ? 14 : 75);
    const col = rng() > 0.4 ? 0x3e3561 : 0x413758;
    k.local(-r * sin(a), 0, -r * cos(a), a, () => {
      k.box(0, h * 0.5, -8.067, width, h, 16, col);
      k.front(0, h * 0.5, 0, width - 0.237, h - 0.271, col, Ink.skyline, floor(width / 2.7), floor(h / 3.24));
      k.box(0, h + 0.068, -8, width + 0.449, 0.357, 16.377, rail);
      k.box(0, h + 1.611, -8, 6, 3.12, 7, col);
      if (i % 3 === 0) {
        k.post(0, h + 3.041, -8, 0.124, 10.376, rail, 0, 5);
        k.oval(0, h + 13.428, -8, 0.431, 0.423, 0.448, 0xff3721, Ink.neon, 6, 4);
      }
    });
  }
  s.flush()!.layers.set(1);
}
