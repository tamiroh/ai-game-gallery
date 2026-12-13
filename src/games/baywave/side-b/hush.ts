import type { Group } from "three";
import type { Kit } from "../kit";
import { Stage, Ink, fade, blend } from "./stage";
import { ink, ivory, butter } from "./relics";
import { paperWind } from "./paper-wind";
const { sin, cos, hypot, atan2, sqrt } = Math;
const iron = 0x21203b,
  red = 0xbd2833,
  coral = 0xff5027,
  cloth = 0x77224e,
  blue = 0x1d1a39;
const center = -139,
  z = -84,
  high = 30.77,
  length = 20.842;
function bones(s: Stage) {
  const k = s.k;
  k.rod([center - 33, high, z], [center + 33, high, z], 0.623, red, Ink.lacquer, 13);
  k.rod([center - 33, high + 0.457, z + 0.421], [center + 33, high + 0.457, z + 0.421], 0.11, coral, Ink.neon, 7);
  for (const d of [-1, 1]) {
    const x = center + d * 30.81;
    k.rod([x, high, z - 1.01], [x, high, z + 1.027], 1.26, iron, Ink.shine, 12);
    k.ring(x, high, z + 1.1, 0.858, 0.199, butter, Ink.neon, 20);
    k.rod([x, 11.927, z - 7.5], [x, 11.927, z + 7.5], 0.347, iron, Ink.lacquer, 8);
    for (const j of [-1, 1]) {
      const bottom = z + 12.41 * j;
      k.rod([x, 0, bottom], [x, high, z], 0.437, red, Ink.lacquer, 10, 0.348);
      k.rod([x, 0.071, bottom + 0.381 * j], [x, high + 0.3, z + 0.275 * j], 0.088, coral, Ink.neon, 6);
      k.post(x, 0, bottom, 0.837, 2.322, iron, Ink.bricks, 12, 0.717);
      k.post(x, 0.56, bottom, 0.861, 0.173, butter, Ink.neon, 12);
      s.post(x, bottom, 0.83);
      s.light(x, 2, bottom, 8.697, coral, 3.274);
    }
  }
  for (let i = -10; i <= 10; i++)
    k.oval(center + 2.816 * i, high - 0.14, z + 0.619, 0.57, 0.524, 0.546, i % 2 ? coral : butter, Ink.neon, 7, 5);
  s.flush();
}
function head(k: Kit) {
  k.oval(0, 0.369, -0.16, 7.064, 7.421, 6.967, blue, Ink.lacquer, 28, 16, 0, 0, 0, 0.865);
  k.oval(0, -0.292, 1.532, 6.65, 6.411, 5.546, ivory, Ink.porcelain, 36, 20);
  k.oval(0, -1.496, 4.061, 0.218, 0.716, 0.079, red, Ink.lacquer, 14, 8, 0.273);
  k.oval(0, -0.736, 4.229, 0.377, 0.519, 0.299, 0xffebc6, Ink.porcelain, 12, 7);
  for (const d of [-1, 1]) {
    k.oval(3.297 * d, 0.283, 0.132, 1.173, 2.564, 2.491, red, Ink.lacquer, 18, 12);
    k.rod([3.526 * d, 0.253, 0.167], [3.996 * d, 0.253, 0.167], 0.821, iron, Ink.shine, 14);
    k.oval(2.267 * d, -0.854, 3.488, 1.267, 0.553, 0.279, 0xff5842, Ink.luminous, 14, 9, 0, d * 0.734);
    k.oval(2.528 * d, 2.421, -0.912, 2.62, 2.578, 2.621, iron, Ink.lacquer, 16, 9);
    k.oval(2.734 * d, 2.639, -0.883, 2.551, 0.542, 2.472, coral, Ink.neon, 14, 6, 0, 0, d * 0.376);
  }
  k.post(0, 3.792, 0, 1.133, 0.36, red, Ink.lacquer, 15, 0.94);
  k.post(0, 4.108, 0, 0.696, 1.717, ivory, Ink.porcelain, 14, 0.282);
  k.oval(0, 5.788, 0, 0.618, 0.671, 0.623, coral, Ink.neon, 10, 7);
  for (let i = -4; i <= 4; i++) {
    const x = 0.631 * i;
    const f = cos(i * 0.31);
    k.oval(
      x,
      2.581 - 0.267 * f,
      1.588 + 1.272 * f,
      0.864,
      2.307,
      1.339,
      iron,
      Ink.lacquer,
      10,
      7,
      0.201,
      0.27 * i,
      0.081 * i,
      0.646,
    );
  }
}
function doll(s: Stage, parent: Group) {
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.oval(0, 3.75, 0, 6.39, 8.269, 4.684, cloth, Ink.damask, 26, 16);
      k.post(0, 1, 0, 3.434, 5.793, cloth, Ink.damask, 22, 2.651);
      k.post(0, 6.904, 0, 2.344, 1.072, red, Ink.lacquer, 19, 1.092);
      for (let i = 0; i < 3; i++) {
        k.oval(0, 2.126 + 1.518 * i, 3.286 - 0.186 * i, 0.351, 0.351, 0.211, butter, Ink.neon);
      }
      for (const d of [-1, 1]) {
        k.rod([2.063 * d, 5.811, 0.036], [3.491 * d, 4.459, 1.273], 0.857, cloth, Ink.damask, 12, 0.724);
        k.rod([3.511 * d, 4.411, 1.231], [4.231 * d, 6.829, 0.258], 0.731, cloth, Ink.damask, 10, 0.512);
        k.oval(4.244 * d, 6.944, 0.19, 1.14, 1.377, 1.098, ivory, Ink.porcelain, 14, 9);
        k.oval(1.487 * d, 0.789, 2.43, 2.114, 1.953, 6.662, blue, Ink.damask, 14, 8);
        k.oval(3.511 * d, 4.429, 1.227, 1.487, 1.523, 1.426, cloth, Ink.damask, 9, 6);
      }
    },
    0,
    parent,
  );
  const mask = s.draw(0, 10.191, 0.195, head, 0, parent);
  const eyes = [-1, 1].map((d) =>
    s.draw(
      1.276 * d,
      0.008,
      4.074,
      (k) => {
        k.oval(0, 0, 0, 1.444, 1.96, 0.286, ink, Ink.black, 16, 9);
        k.oval(0.049 * d, 0.062, 0.115, 0.446, 0.654, 0.175, coral, Ink.neon, 12, 8);
        k.oval(-0.181, 0.337, 0.169, 0.193, 0.271, 0.136, ivory, Ink.neon, 8, 5);
      },
      d * 0.421,
      mask,
    ),
  );
  const legs = [-1, 1].map((d) =>
    s.draw(
      d * 1.517,
      0.607,
      4.751,
      (k) => {
        k.post(0, -5.367, 0, 0.512, 5.368, ivory, Ink.porcelain, 12, 0.692);
        k.post(0, -4.978, 0, 0.569, 1.742, red, Ink.cloth, 12);
        k.oval(0, -5.113, 0.357, 1.74, 1.49, 2.871, red, Ink.lacquer, 14, 8, 0, 0, 0, 0.679);
        k.oval(0, -5.743, 0.395, 1.77, 0.443, 2.866, iron, Ink.lacquer, 14, 6, 0, 0, 0, 0.671);
      },
      d * 0.105,
      parent,
    ),
  );
  let watch = 0;
  s.each(({ p, t, dt, focus }) => {
    const dx = p.x - center,
      dz = p.z - z;
    const d = hypot(dx, dz);
    watch = blend(watch, fade(82, 28, d), 1.061, dt);
    mask.rotation.y = watch * 1.15 * Math.tanh(atan2(dx, Math.max(1, dz)));
    mask.rotation.x = 0.076 + watch * atan2(17.3, Math.max(16, d)) * 0.751;
    mask.rotation.z = 0.134 * sin(t * 0.543) + 0.166 * watch;
    const beat = fade(-0.991, -0.881, sin(t * 1.273));
    eyes.forEach((o) => {
      o.scale.y = 0.061 + (0.16 + 0.783 * watch) * beat;
    });
    legs.forEach((o, i) => {
      o.rotation.x = -0.172 + 0.347 * sin(t * 1.367 + i * 0.827) - focus * 0.218;
    });
  });
}

export function hush(s: Stage) {
  paperWind(s);
  bones(s);
  const chime = s.hum(center, z, 74, 31, "motor", 0.433);
  s.hum(center + 17, z + 11, 41, 60, "breath", 0.566);
  const glow = s.light(center, 12, z, 24, 0xffad77, 12.631);
  for (let i = -1; i <= 1; i++) {
    const x = center + i * 19.6;
    const swing = s.group(x, high, z);
    const scale = i === 0 ? 1 : 0.727;
    const chain = i === 0 ? length : length + 5.016;
    const seat = s.group(0, -chain, 0, 0, swing);
    seat.scale.setScalar(scale);
    s.draw(
      0,
      0,
      0,
      (k) => {
        for (const d of [-1, 1]) {
          const u = d * 4.237 * scale;
          k.rod([u, -chain, 0], [u, 0, 0], 0.119, iron, Ink.shine, 6);
          k.rod([u - 0.537, 0, 0], [u + 0.537, 0, 0], 0.862, iron, Ink.shine, 9);
          for (let j = 0; j < 32; j++) {
            const y = (-chain * j) / 32;
            k.post(u, y, 0, 0.163, 0.183, j % 7 ? 0xa06f61 : butter, j % 7 ? Ink.shine : Ink.neon, 6);
          }
        }
        k.box(0, -chain, 0, 9.714 * scale, 0.571, 4.193 * scale, red, Ink.bark);
        k.box(0, -chain - 0.293, 0, 9.883 * scale, 0.186, 4.316 * scale, coral, Ink.neon);
      },
      0,
      swing,
    );
    if (i === 0) doll(s, seat);
    let previous = 0;
    s.each(({ p, t, focus, sound }) => {
      const phase = sqrt(9.81 / chain) * t + i * 1.867;
      const swingAngle = (i ? 0.513 : 0.321) * sin(phase);
      swing.rotation.x = swingAngle;
      seat.rotation.x = -0.256 * swingAngle;
      if (i === 0) {
        const stress = Math.abs(cos(phase));
        glow.z = chime.z = z - chain * sin(swingAngle) + 6.437;
        glow.gain = 8.13 + 3.216 * stress + 3.44 * focus;
        chime.gain = 0.281 + 0.416 * stress;
        if (previous * cos(phase) < 0 && hypot(p.x - center, p.z - z) < 54) sound("hinge", x, z, 0.649, 0.421);
        previous = cos(phase);
      }
    });
  }
}
