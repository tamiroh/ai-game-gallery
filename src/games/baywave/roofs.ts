import { Fx, Kit, pick, tone } from "./kit";
import { dice } from "./map";
import { cream, iron, railColor } from "./scenery";

const zinc = 0xa9acb1,
  enamel = 0xeae4cc,
  shade = 0x353748;
function panels(k: Kit, x: number, y: number, z: number, w: number, d: number, rise: number) {
  const u = Math.round(w / 1.1),
    v = Math.max(1, Math.round(d / 1.73));
  k.quad(
    [x - w * 0.5, y, z + d * 0.5],
    [x + w * 0.5, y, z + d * 0.5],
    [x + w * 0.5, y + rise, z - d * 0.5],
    [x - w * 0.5, y + rise, z - d * 0.5],
    0x163666,
    Fx.solar,
    u,
    v,
  );
}

export function roofRise(depth: number, seed: number) {
  return (1.374 + depth * 0.087) * [1.34, 0.813, 1.19, 1.27, 0.873, 1.06, 0.731][seed % 7];
}
function attic(
  k: Kit,
  x: number,
  y: number,
  z: number,
  b: number,
  rise: number,
  width: number,
  roof: number,
  glass: number,
  paint: number,
) {
  const step = rise * 0.493,
    crown = rise * 0.872;
  const len = (b * crown) / rise;
  const span = width / 2;
  const peak = crown - step;
  const angle = Math.atan2(peak, span);
  const ramp = Math.hypot(peak, span);
  k.local(x, y, z, 0, () => {
    k.box(0, step / 2, -len / 2, width, step, len, paint, Fx.siding);
    k.tri([-span, step, 0.01], [span, step, 0.01], [0, crown, 0.01], cream);
    k.front(0, step * 0.531, 0.048, width * 0.871, step * 0.91, paint, glass);
    k.box(0, step * 0.187, 0.133, width * 0.93, 0.116, 0.228, cream, Fx.woodgrain);
    k.box(0, step * 0.57, 0.093, 0.084, step * 0.756, 0.136, cream);
    for (const d of [-1, 1]) {
      k.box(
        d * span * 0.5,
        step + peak * 0.5,
        -len * 0.5 + 0.075,
        ramp + 0.367,
        0.141,
        len + 0.437,
        roof,
        Fx.roof,
        0,
        0,
        -d * angle,
      );
      k.box(
        d * span * 0.5,
        step + peak * 0.5 - 0.033,
        0.309,
        ramp + 0.452,
        0.143,
        0.115,
        cream,
        Fx.woodgrain,
        0,
        0,
        -d * angle,
      );
    }
    k.box(0, crown + 0.044, -len * 0.5 + 0.147, 0.171, 0.124, len + 0.449, roof);
  });
}
export function gable(
  k: Kit,
  w: number,
  depth: number,
  y: number,
  h: number,
  seed: number,
  roof: number,
  glass: number,
  paint: number,
) {
  const r = dice(seed * 813 + 101);
  if (seed % 7 === 0 || seed % 7 === 3) {
    const pair = w > 11.113 && seed % 3 !== 1;
    const width = pair ? w * 0.238 : Math.min(w * 0.371, 4.044);
    for (const x of pair ? [-w * 0.243, w * 0.243] : [seed % 2 ? w * 0.118 : 0])
      attic(k, x, y + 0.072, depth * 0.469, depth / 2, h, width, roof, glass, paint);
  } else if (r() < 0.267) {
    const d = depth * 0.52;
    panels(k, 0, y + h * 0.21 + 0.085, d * 0.53, w * 0.647, d * 0.53, h * 0.53);
  }
  if (r() > 0.56) {
    const x = w * (r() > 0.5 ? -0.324 : 0.324);
    k.box(x, y + h * 0.89, -depth * 0.189, 0.896, h * 0.797, 0.819, r() > 0.5 ? 0x904c44 : 0xa3928a, Fx.brick);
    k.box(x, y + h * 1.28, -depth * 0.189, 1.057, 0.143, 1.074, iron);
    k.box(x, y + h * 1.28 + 0.072, -depth * 0.189, 0.61, 0.029, 0.569, shade);
  }
}

function mechanical(k: Kit, w: number, d: number, r: () => number) {
  const cols = w > 13.54 ? 2 : 1;
  const rows = Math.min(4, Math.floor(d * 0.27));
  const z = -d * 0.112,
    l = cols * 1.73,
    b = rows * 1.73;
  k.flat(0, 0.024, z, l + 0.663, b + 0.713, shade, Fx.stone);
  k.box(0, 0.617, z, l, 1.191, b, r() < 0.5 ? enamel : zinc, Fx.panel);
  k.flat(0, 1.225, z, l, b, 0xcbd2cd, Fx.fan, cols, rows);
  k.box(l * 0.5 + 0.107, 0.598, z, 0.253, 0.647, b * 0.72, railColor);
  k.box(w * 0.154, 0.27, z, w * 0.316, 0.411, 0.711, railColor);
  for (const side of [-1, 1]) k.box(w * 0.153, 0.426, z + side * 0.246, w * 0.323, 0.217, 0.171, enamel);
}

function tank(k: Kit, w: number, d: number, r: () => number) {
  const radius = Math.min(w * 0.088, d * 0.132, 1.673),
    z = -d * 0.213;
  const copper = r() < 0.39;
  const color = copper ? 0xa56947 : enamel;
  const h = 2.6 + r() * 1.132;
  k.box(0, 0.506, z, 2 * radius, 1.041, radius * 2, iron);
  k.post(0, 0.998, z, radius, h, color, copper ? Fx.siding : Fx.panel, 12);
  for (const y of [1.07, 1 + h]) k.post(0, y, z, radius + 0.063, 0.133, iron, Fx.paint, 12);
  k.post(0, h + 1.124, z, radius + 0.153, 0.584, copper ? 0x755448 : railColor, Fx.paint, 12, 0.284);
  k.box(radius + 0.174, (h + 0.764) * 0.5, z, 0.217, h + 0.753, 0.217, zinc);
  k.box(radius, h + 0.764, z, 0.651, 0.227, 0.248, zinc);
}

function terrace(k: Kit, w: number, d: number, r: () => number) {
  const x = w * 0.146;
  k.box(-0.19, 0.118, -d * 0.084, w * 0.35, 0.193, d * 0.654, 0xb78a5f, Fx.deck);
  k.box(-x, 0.297, -d * 0.108, 0.792, 0.571, d * 0.569, 0xf3caa2);
  k.box(-x, 0.693, -d * 0.108, 0.788, 0.641, d * 0.552, pick(r, [0x668837, 0x488059, 0x6a9742]), Fx.leaf);
  k.box(0.841, 0.364, 0.73, 0.916, 0.704, d * 0.24, cream);
  k.box(-0.641, 0.192, 0.611, 0.68, 0.35, d * 0.27, 0x854542);
  k.post(-0.657, 0.215, -1.415, 0.064, 2.26, cream, Fx.paint, 5);
  k.post(-0.657, 2.421, -1.415, 1.427, 0.56, pick(r, [0xff7f58, 0xffb63f, 0x359ab6, 0xf9ebbc]), Fx.paint, 8, 0.184);
}

export function rooftop(k: Kit, w: number, d: number, y: number, storeys: number, seed: number, industrial = false) {
  const r = dice(seed * 33971 + 791);
  const kind = r();
  const coping = tone(zinc, 0.88 + r() * 0.354);
  for (const side of [-1, 1]) {
    k.box((w / 2 - 0.087) * side, y + 0.104, 0, 0.211, 0.217, d + 0.11, coping);
    k.box(0, y + 0.104, (d / 2 - 0.087) * side, w - 0.221, 0.217, 0.211, coping);
  }
  k.local(-w * 0.223, y, 0, 0, () => {
    if (kind < 0.33 || (storeys > 9 && kind < 0.64)) mechanical(k, w, d, r);
    else if (kind < 0.55 || industrial) {
      const l = w * 0.361;
      for (let j = -1; j <= 1; j++) {
        const z = j * d * 0.216 - d * 0.084;
        k.box(0, 0.212, z, l, 0.247, d * 0.173, iron, Fx.paint, 0.098);
        panels(k, 0, 0.391, z, l, d * 0.178, d * 0.021);
      }
    } else if (kind < 0.767) tank(k, w, d, r);
    else if (kind < 0.931 && w > 13 && d > 11) terrace(k, w, d, r);
    else {
      k.box(0, 0.441, -d * 0.264, 1.892, 0.85, 1.891, railColor);
      k.flat(0, 0.872, -d * 0.264, 1.848, 1.848, 0xb9b8af, Fx.fan);
    }
  });
  if (storeys > 8 && r() < 0.64) {
    const x = w * 0.374,
      z = -d * 0.36;
    const h = 2 + r() * 4;
    k.box(x, y + 0.42, z, 0.863, 0.825, 0.84, enamel, Fx.concrete);
    k.box(x, y + h * 0.5, z, 0.141, h, 0.148, iron);
    for (let j = -1; j <= 1; j += 2) k.box(x + j * 0.178, y + h - 0.228, z, 0.173, 1.313, 0.39, enamel);
    k.box(x, y + h + 0.478, z, 0.179, 0.161, 0.179, 0xff4829, Fx.neon);
  }
}
