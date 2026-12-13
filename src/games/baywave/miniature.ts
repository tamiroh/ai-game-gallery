import { Kit, Fx, type V } from "./kit";
import type { Green } from "./links";
import { puttingLevel } from "./links";
import type { Scenery } from "./scenery";
import { badge } from "./signs";

const { PI, sin, cos, abs } = Math;
const ivory = 0xfff4cf,
  scarlet = 0xe33a25,
  brass = 0xf6b43e,
  teal = 0x106663,
  pine = 0x132f3a,
  rose = 0xff517f,
  blue = 0x227ac6,
  dusk = 0x39305d;
const colors = [scarlet, brass, teal, rose, blue];
const full = 2 * PI;
function finial(k: Kit, x: number, y: number, z: number, r: number) {
  k.post(x, y, z, r * 0.66, r * 1.29, brass, Fx.chrome, 8);
  k.oval(x, y + r * 1.48, z, r * 2, r * 2, r * 2, brass, Fx.chrome, 10, 6);
}
function torii(k: Kit) {
  for (const d of [-1, 1]) {
    const x = 2.977 * d;
    k.post(x, 0, 0, 0.64, 0.35, pine, Fx.marble, 16);
    k.post(x, 0.349, 0, 0.551, 0.218, brass, Fx.bronze, 16);
    k.post(x, 0.551, 0, 0.423, 4.733, scarlet, Fx.lacquer, 16, 0.347);
    for (const y of [0.74, 4.677]) k.post(x, y, 0, 0.443, 0.112, brass, Fx.bronze, 16);
    k.post(x, 4.861, 0, 0.473, 0.247, pine, Fx.paint, 16, 0.637);
    for (const a of [-1, 1]) {
      k.rod([x, 1.462, 0.581 * a], [x, 1.671, 0.581 * a], 0.064, brass);
      k.post(x, 1.457, 0.581 * a, 0.124, 0.14, pine);
    }
    const p = d * 3.967;
    k.post(p, 2.728, 0, 0.044, 1.284, pine);
    k.oval(p, 3.161, 0, 0.728, 1.036, 0.728, 0xff682b, Fx.lamp, 14, 9, 0, 0, 0, 0.754);
    for (const y of [-1, 1]) k.post(p, 3.119 + y * 0.418, 0, 0.254, 0.101, pine);
    for (let j = -3; j <= 3; j++)
      k.post(p, 3.153 + j * 0.092, 0, 0.371 - j * j * 0.0036, 0.029, scarlet, Fx.lacquer, 14);
    k.post(p, 2.324, 0, 0.082, 0.413, scarlet, Fx.silk, 8, 0.047);
    k.box(x, 4.184, 0, 0.291, 0.343, 1.194, brass, Fx.bronze);
  }
  k.box(0, 4.174, 0, 9.497, 0.42, 0.34, scarlet, Fx.lacquer);
  k.box(0, 4.816, 0, 0.819, 1.462, 0.48, pine);
  k.box(0, 4.693, 0.274, 0.655, 1.086, 0.064, brass, Fx.bronze);
  k.box(0, 4.693, 0.317, 0.547, 0.978, 0.036, pine);
  k.front(0, 4.693, 0.346, 0.312, 0.371, brass, Fx.lamp);
  for (let j = 0; j < 18; j++) {
    const profile = (n: number, y: number, z: number): V => {
      const t = n / 9 - 1;
      return [5.431 * t, y + 0.669 * t ** 4, z];
    };
    for (const [y, z, t, c] of [
      [5.079, 0.407, 0.373, scarlet],
      [5.441, 0.534, 0.298, pine],
      [5.731, 0.539, 0.047, brass],
    ]) {
      k.rod(profile(j, y + t * 0.5, 0), profile(j + 1, y + t * 0.5, 0), 0.171, c, Fx.paint, 6);
      for (const d of [-1, 1]) {
        k.quad(
          profile(j, y, d * z),
          profile(j + 1, y, d * z),
          profile(j + 1, y + t, d * z),
          profile(j, y + t, d * z),
          c,
        );
        k.quad(
          profile(j, y + t, d * z),
          profile(j + 1, y + t, d * z),
          profile(j + 1, y + t, -d * z),
          profile(j, y + t, -d * z),
          c,
        );
        k.quad(profile(j, y, d * z), profile(j + 1, y, d * z), profile(j + 1, y, -d * z), profile(j, y, -d * z), c);
      }
    }
    const x1 = -2.9 + (5.8 * j) / 18,
      x2 = -2.9 + (5.8 * (j + 1)) / 18;
    const y = (x: number) => 3.413 + 0.0568 * x * x;
    k.rod([x1, y(x1), 0.127], [x2, y(x2), 0.127], 0.051, brass, Fx.wicker);
    if (j % 3 === 0 && abs(x1) < 2.62) {
      for (let h = 0; h < 3; h++)
        k.box(
          x1 + 0.05 * (h % 2),
          y(x1) - 0.071 - 0.142 * h,
          0.129,
          0.144,
          0.167,
          0.045,
          ivory,
          Fx.silk,
          0,
          0,
          0.26 * (h % 2 ? 1 : -1),
        );
    }
  }
}
function beacon(k: Kit) {
  k.post(0, 0, 0, 2.517, 0.377, teal, Fx.panel, 23, 2.41);
  k.post(0, 0.377, 0, 2.451, 0.212, ivory, Fx.concrete, 23, 2.251);
  k.post(0, 0.588, 0, 1.616, 0.486, 0x385b69, Fx.cutStone, 18, 1.421);
  for (let i = 0; i < 5; i++)
    k.post(
      0,
      1.07 + i * 1.052,
      0,
      1.438 - i * 0.101,
      1.056,
      i % 2 ? scarlet : ivory,
      Fx.limewash,
      22,
      1.337 - i * 0.101,
    );
  for (let i = 0; i < 8; i++) {
    k.local(0, 0, 0, (i * PI) / 4, () => {
      const y = 2.351 + (i % 3) * 1.216;
      const r = 1.442 - 0.0964 * (y - 1.07);
      k.box(0, y, r, 0.392, 0.711, 0.113, pine);
      k.front(0, y, r + 0.069, 0.263, 0.541, 0x70becd, Fx.glass);
      k.box(0, y, r + 0.091, 0.289, 0.043, 0.068, ivory);
      k.box(0, y - 0.353, r, 0.434, 0.088, 0.26, ivory);
      k.post(0, 6.774, 1.231, 0.041, 0.657, pine);
    });
  }
  k.post(0, 6.287, 0, 0.914, 0.394, pine, Fx.paint, 23, 1.58);
  k.post(0, 6.647, 0, 1.578, 0.127, scarlet, Fx.paint, 23);
  for (let i = 0; i < 16; i++) {
    const a = (i * PI) / 8,
      b = ((i + 1) * PI) / 8;
    for (const y of [7.113, 7.414])
      k.rod([1.231 * cos(a), y, 1.231 * sin(a)], [1.231 * cos(b), y, 1.231 * sin(b)], 0.04, pine);
  }
  k.post(0, 6.78, 0, 0.766, 1.581, 0xffd96e, Fx.lamp, 12);
  for (let i = 0; i < 8; i++) k.post(cos((i * PI) / 4) * 0.756, 6.76, sin((i * PI) / 4) * 0.756, 0.069, 1.613, pine);
  k.post(0, 8.231, 0, 1.194, 0.881, scarlet, Fx.lacquer, 16, 0.151);
  finial(k, 0, 8.996, 0, 0.21);
  k.box(0, 1.563, 1.463, 0.732, 1.953, 0.189, teal, Fx.panel);
  k.oval(0.173, 1.571, 1.581, 0.171, 0.171, 0.171, brass, Fx.bronze);
}
function wheel(k: Kit) {
  for (const d of [-1, 1]) {
    for (const j of [-1, 1]) {
      k.post(d * 3.317, 0, 1.025 * j, 0.669, 0.479, ivory, Fx.porcelain, 12, 0.571);
      k.rod([d * 3.317, 0.413, 1.025 * j], [0, 6.412, 1.024 * j], 0.318, rose, Fx.lacquer, 9, 0.216);
      k.rod([d * 1.642, 3.431, 1.021 * j], [0, 4.173, j * 1.022], 0.084, brass);
    }
    k.box(0, 4.166, d * 1.021, 2.793, 0.217, 0.231, ivory);
    k.rod([0, 6.411, d * 0.887], [0, 6.411, d * 1.19], 0.781, ivory, Fx.paint, 21);
    k.rod([0, 6.411, d * 1.193], [0, 6.411, d * 1.298], 0.553, brass, Fx.lamp, 21);
  }
  k.rod([0, 6.411, -1.124], [0, 6.411, 1.124], 0.498, blue);
}
function castle(k: Kit) {
  for (const d of [-1, 1]) {
    const x = 3.864 * d;
    k.local(x, 0, 0, 0, () => {
      k.post(0, 0, 0, 1.776, 1.367, 0x74848a, Fx.cutStone, 8, 1.553);
      for (let floor = 0; floor < 3; floor++) {
        const y = 1.34 + floor * 1.332,
          w = 2.649 - floor * 0.361;
        k.box(0, y + 0.574, 0, w, 1.17, w, ivory, Fx.limewash);
        for (let i = 0; i < 4; i++)
          k.local(0, 0, 0, i * PI * 0.5, () => {
            for (const j of [-1, 0, 1]) k.box(j * w * 0.239, y + 0.513, w * 0.498, 0.142, 0.369, 0.098, pine);
            k.box(0, y + 0.167, w * 0.503, w + 0.055, 0.117, 0.11, scarlet);
            k.sheet(
              8,
              3,
              (u, v) => [
                (u - 0.5) * (w + 0.827 - v * 1.524),
                y + 1.041 + 0.718 * v + 0.341 * (u * 2 - 1) ** 6,
                0.5 * (w + 0.827 - v * 1.524),
              ],
              () => (i % 2 ? teal : 0x167a76),
              Fx.pantile,
            );
            for (const j of [-1, 1]) k.box(j * w * 0.469, y + 0.51, w * 0.492, 0.089, 1.07, 0.121, pine);
          });
        k.box(0, y + 1.123, 0, w + 0.634, 0.169, w + 0.673, pine);
      }
      k.post(0, 5.462, 0, 1.126, 0.85, teal, Fx.pantile, 8, 0.068);
      finial(k, 0, 6.114, 0, 0.144);
    });
  }
  k.box(0, 3.23, 0, 5.65, 0.321, 1.423, scarlet);
  for (let j = 0; j < 2; j++) {
    const z = j ? -0.64 : 0.64;
    k.box(0, 4.09, z, 5.74, 0.134, 0.147, scarlet);
    for (let m = -7; m <= 7; m++) k.box(m * 0.382, 3.656, z, 0.091, 0.71, 0.119, scarlet);
  }
}
function mill(k: Kit) {
  for (const d of [-1, 1]) {
    k.post(2.733 * d, 0, 0, 1.58, 0.539, pine, Fx.cutStone, 16, 1.398);
    k.post(2.733 * d, 0.539, 0, 1.413, 3.138, ivory, Fx.limewash, 16, 1.18);
    k.box(2.733 * d, 1.437, 1.328, 0.758, 1.728, 0.184, teal, Fx.shutter);
    finial(k, 2.497 * d, 1.338, 1.458, 0.091);
  }
  k.post(0, 3.263, 0, 3.914, 0.576, ivory, Fx.limewash, 26, 3.496);
  k.post(0, 3.789, 0, 3.53, 4.28, ivory, Fx.limewash, 28, 2.451);
  for (const [y, r, w, col] of [
    [3.284, 3.929, 0.216, teal],
    [4.108, 3.688, 0.283, scarlet],
    [7.796, 2.638, 0.157, teal],
    [7.944, 2.859, 0.232, pine],
  ]) {
    k.post(0, y, 0, r, w, col, Fx.paint, 28);
  }
  k.post(0, 8.139, 0, 3.033, 2.71, scarlet, Fx.pantile, 26, 0.117);
  finial(k, 0, 10.76, 0, 0.197);
  for (let i = 0; i < 9; i++)
    k.local(0, 0, 0, (i * full) / 9, () => {
      k.box(0, 5.636, 3.033, 0.683, 1.031, 0.13, teal, Fx.panel, -0.241);
      k.box(0, 5.646, 3.123, 0.472, 0.796, 0.051, 0x73bdcd, Fx.glass, -0.241);
      k.box(0, 5.183, 3.231, 0.721, 0.096, 0.363, ivory);
    });
  k.rod([0, 6.433, 0], [0, 6.433, 4.161], 0.287, teal, Fx.panel, 12);
}

function span(k: Kit) {
  for (const i of [-1, 1]) {
    const z = 4.114 * i,
      x = -1.262 * i;
    for (const d of [-1, 1]) {
      const px = x + 2.681 * d;
      k.post(px, 0, z, 0.756, 0.45, ivory, Fx.concrete, 12, 0.684);
      k.box(px, 3.246, z, 0.81, 5.881, 0.666, scarlet, Fx.panel);
      k.box(px, 3.621, z, 0.944, 4.983, 0.259, 0xbc2e20);
      k.box(px, 6.229, z, 0.913, 0.173, 0.775, brass, Fx.lamp);
      finial(k, px, 6.313, z, 0.197);
      const a = Math.atan2(-1.262, 4.114);
      k.local(2.681 * d, 0, 0, a, () => {
        for (let j = 0; j < 16; j++) {
          const chord = (t: number): V => [0, 1.948 + 4.288 * (t / 8) ** 2, (4.301 * t) / 8];
          if (i === 1) {
            k.rod(chord(j - 8), chord(j - 7), 0.082, scarlet, Fx.lacquer);
            if (j > 0) k.rod(chord(j - 8), [0, 0.522, ((j - 8) * 4.301) / 8], 0.032, ivory);
          }
        }
        k.rod([0, 6.177, 4.304 * i], [0, 0.478, 8.378 * i], 0.083, scarlet);
        k.post(0, 0, 8.378 * i, 0.277, 0.515, pine);
      });
    }
    k.box(x, 4.731, z, 5.384, 0.342, 0.385, scarlet, Fx.lacquer);
    k.box(x, 5.844, z, 5.384, 0.218, 0.419, scarlet, Fx.lacquer);
    for (let j = -2; j <= 2; j++)
      for (const d of [-1, 1]) k.rod([x + j - 0.498 * d, 4.763, z], [x + j + 0.498 * d, 5.844, z], 0.064, scarlet);
  }
}
function brassClub(k: Kit) {
  for (const d of [-1, 1]) {
    const x = d * 5.152;
    k.post(x, 0, 0, 1.869, 0.378, brass, Fx.bronze, 18, 1.816);
    k.post(x, 0.364, 0, 1.716, 3.031, dusk, Fx.panel, 18);
    for (const i of [1.041, 2.541]) {
      k.rod([x, i, 1.573], [x, i, 1.789], 0.637, 0x130f2d, Fx.rubber, 18, 0.732);
      k.rod([x, i, 1.79], [x, i, 1.829], 0.586, 0x675486, Fx.paint, 18, 0.433);
      k.rod([x, i, 1.813], [x, i, 1.934], 0.241, brass, Fx.chrome, 16, 0.091);
    }
    k.post(x, 3.351, 0, 1.811, 0.233, brass, Fx.chrome, 18);
    for (let j = 0; j < 4; j++) {
      const px = x + (j - 1.42) * 0.645,
        h = 4.74 + 1.491 * abs(j - 1.418);
      k.post(px, 3.576, 0, 0.201, h - 3.576, brass, Fx.bronze, 10);
      k.rod([px, h, 0], [px, h + 0.134, 0.693], 0.217, brass, Fx.bronze, 10, 0.406);
      k.rod([px, h + 0.135, 0.689], [px, h + 0.149, 0.744], 0.366, dusk, Fx.paint, 10);
    }
  }
  k.box(0, 4.611, 0, 9.677, 1.864, 0.79, brass, Fx.chrome);
  k.box(0, 4.611, 0, 9.451, 1.616, 0.876, dusk);
  for (const i of [0, PI])
    k.local(0, 4.611, 0, i, () => {
      badge(k, 0, 0, 0.464, 4.512, 1.589, "brass");
      for (const d of [-1, 1]) {
        for (let j = 0; j < 7; j++)
          k.box(
            d * (2.6 + j * 0.241),
            0,
            0.469,
            0.131,
            0.3 + 1.213 * abs(sin(j * 0.817)),
            0.093,
            colors[j % 5],
            Fx.lamp,
          );
      }
    });
}
function shells(k: Kit, g: Green) {
  for (let j = 0; j < 3; j++) {
    const { x, z, r } = g.rails[j];
    k.post(x, 0, z, r, 0.437, 0x1486a3, Fx.acrylic, 18, r * 0.984);
    k.post(x, 0.417, z, r * 0.953, 0.233, ivory, Fx.concrete, 18, r * 0.892);
    k.local(x, 0.649, z, j === 2 ? -0.55 : 0.669, () => {
      for (let pass = 0; pass < 3; pass++) {
        const radius = r * (0.869 - 0.091 * pass);
        k.local(0, 0, r * (pass - 1) * 0.49, 0, () => {
          for (let i = 0; i < 11; i++) {
            const t = (i - 5) / 5;
            const px = radius * t;
            const h = radius * 1.938 * (1 - t * t) + 0.038;
            k.box(px, h * 0.5, 0, radius * 0.194, h, 0.179, i % 2 ? 0x1b657c : 0x279498, Fx.glass);
          }
          for (const d of [-1, 1]) {
            k.sheet(
              11,
              12,
              (u, v) => {
                const m = sin(u * PI * 0.5),
                  n = cos(u * PI * 0.5);
                const width = radius * (1 - 0.971 * v * v);
                return [
                  d * m * width,
                  2.148 * radius * n * (1 - 0.37 * v) + width * 0.183 * sin(v * PI),
                  radius * (v - 0.18) - radius * 0.43 * n * (1 - v),
                ];
              },
              (u) => (u > 0.919 ? brass : ivory),
              Fx.porcelain,
            );
          }
        });
      }
    });
  }
}
function skyline(k: Kit) {
  for (const j of [-1, 0, 1]) {
    const x = j * 5.914,
      z = j ? 1.617 : 0;
    const r = j ? 1.451 : 2.246,
      h = j === -1 ? 6.13 : j ? 8.61 : 12.893;
    k.post(x, 0, z, r, 0.326, pine, Fx.marble, 16);
    const tint = j ? 0x3480ae : 0x177b82;
    k.post(x, 0.324, z, r * 0.916, h, tint, Fx.glass, 20, r * 0.646);
    for (let i = 0; i < h * 1.53; i++) {
      const y = 0.367 + i * 0.631;
      const width = r * (0.991 - (0.279 * y) / h);
      k.post(x, y, z, width, 0.136, i % 4 === 0 ? brass : ivory, i % 4 === 0 ? Fx.lamp : Fx.concrete, 20);
    }
    for (let i = 0; i < 12; i++) {
      const a = (i * PI) / 6;
      k.rod(
        [x + cos(a) * r * 0.94, 0.323, z + sin(a) * r * 0.94],
        [x + cos(a) * r * 0.711, h + 0.304, z + sin(a) * r * 0.711],
        0.049,
        teal,
      );
    }
    k.post(x, h, z, r * 0.781, 0.475, ivory, Fx.porcelain, 18, r * 0.917);
    if (!j) {
      k.post(x, h + 0.475, z, r, 0.279, brass, Fx.lamp, 24);
      k.post(x, h + 0.752, z, r * 0.891, 1.131, 0x1496b7, Fx.glass, 24);
      k.post(x, h + 1.833, z, r, 0.229, ivory, Fx.porcelain, 24);
      k.post(x, h + 2.058, z, r * 0.693, 1.074, teal, Fx.chrome, 18, 0.389);
      k.post(x, h + 3.129, z, 0.187, 2.462, brass, Fx.chrome, 12, 0.071);
      finial(k, x, h + 5.38, z, 0.184);
    }
  }
}
export function attraction(k: Kit, g: Green, id: number) {
  if (id === 0) k.local(0, 0, 0.21, 0, () => torii(k));
  if (id === 1) k.local(-1.216, 0, 0.117, 0, () => beacon(k));
  if (id === 2) wheel(k);
  if (id === 3) castle(k);
  if (id === 4) mill(k);
  if (id === 5) span(k);
  if (id === 6) brassClub(k);
  if (id === 7) shells(k, g);
  if (id === 8) skyline(k);
}
function sails(k: Kit) {
  for (let i = 0; i < 4; i++) {
    const a = PI * i * 0.5;
    const pt = (x: number, y: number, z = 0): V => [x * cos(a) - y * sin(a), y * cos(a) + x * sin(a), z];
    k.rod(pt(0, 0), pt(0, 5.327), 0.074, pine, Fx.paint, 8, 0.062);
    const w = 0.862;
    for (let j = 0; j < 8; j++) {
      const y = 1.331 + j * 0.499;
      k.quad(pt(0, y), pt(w, y), pt(w, y + 0.5), pt(0, y + 0.5), j % 4 < 2 ? ivory : scarlet, Fx.silk);
      k.quad(pt(w, y), pt(0, y), pt(0, y + 0.5), pt(w, y + 0.5), j % 4 < 2 ? ivory : scarlet, Fx.silk);
      k.rod(pt(0, y), pt(w, y), 0.023, pine);
    }
    k.rod(pt(w, 1.33), pt(w, 5.33), 0.036, pine);
  }
  k.rod([0, 0, -0.16], [0, 0, 0.234], 0.324, brass, Fx.chrome, 14);
}
function spokes(k: Kit) {
  const f = (i: number, r: number, z: number): V => [cos((i * PI) / 16) * r, sin((i * PI) / 16) * r, z];
  for (let i = 0; i < 32; i++) {
    for (const d of [-1, 1]) {
      for (const j of [4.657, 4.215]) k.rod(f(i, j, 0.428 * d), f(i + 1, j, 0.428 * d), 0.078, ivory, Fx.lamp, 6);
      k.rod(f(i, 4.657, 0.424 * d), f(i + 1, 4.215, 0.424 * d), 0.063, colors[Math.floor(i / 2) % 5]);
      if (i % 2 === 1) k.rod(f(i, 0.291, 0.424 * d), f(i, 4.656, 0.424 * d), 0.056, brass);
    }
    if (i % 2 === 0) k.rod(f(i, 4.43, 0.761), f(i, 4.43, -0.761), 0.08, pine);
  }
}
export function mechanicalToys(s: Scenery, carnival: Green, mistral: Green) {
  const k = new Kit();
  sails(k);
  const rotor = s.view.mesh(k);
  rotor.position.set(mistral.x, puttingLevel + 6.433, mistral.z + 4.148);
  spokes(k);
  const circle = s.view.mesh(k);
  circle.position.set(carnival.x, puttingLevel + 6.411, carnival.z);
  const gondolas = Array.from({ length: 16 }, (_, i) => {
    const c = colors[i % 5];
    k.box(0, -0.671, 0, 0.946, 0.598, 1.026, c);
    k.oval(0, -0.308, 0, 0.86, 0.556, 0.927, 0x4083a6, Fx.glass, 8, 5, 0, 0, 0, 0.392);
    k.box(0, -0.116, 0, 1.033, 0.146, 1.119, c);
    k.box(0, -0.481, 0, 0.957, 0.121, 1.05, ivory, Fx.lamp);
    const car = s.view.mesh(k, circle);
    car.position.set(4.438 * cos((i * PI) / 8), 4.438 * sin((i * PI) / 8), 0);
    return car;
  });
  return (t: number) => {
    const view = s.view.camera.position;
    rotor.visible = view.distanceToSquared(rotor.position) < 382 ** 2;
    circle.visible = view.distanceToSquared(circle.position) < 408 ** 2;
    if (rotor.visible) rotor.rotation.z = -t * 0.71;
    if (circle.visible) {
      circle.rotation.z = t * 0.211;
      for (const pod of gondolas) pod.rotation.z = -circle.rotation.z;
    }
  };
}
