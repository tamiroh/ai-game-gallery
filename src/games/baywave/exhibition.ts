import type { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { crossings, TAU, tower, wheel, type City } from "./map";
import { panorama } from "./panorama";
import { badge } from "./signs";

const { sin, cos, PI } = Math;
const ivory = 0xffeec9,
  steel = 0x273650,
  gold = 0xf0b34f,
  jade = 0x20665f,
  amber = 0xffd878,
  wine = 0x71263a;
const vermilion = 0xe95732,
  sea = 0x1f86a2;

function relief(k: Kit, city: City) {
  const scale = 0.00551;
  k.box(0, 0.536, 0, 4.671, 1.021, 4.256, jade, Fx.panel);
  k.box(0, 0.961, 0, 4.76, 0.132, 4.376, gold, Fx.chrome);
  k.box(0, 1.031, 0, 4.675, 0.036, 4.306, 0x317396, Fx.pond);
  for (const b of city.blocks) {
    const { x, z, kind } = b;
    const park = kind === "shrine" || kind === "garden" || kind === "park";
    k.box(x * scale, 1.067, z * scale, 0.379, 0.042, 0.381, park ? 0x8cb55b : 0xe2c38a);
    if (park) {
      for (let j = 0; j < 5; j++)
        k.post(
          x * scale + 0.119 * Math.sin(j * 1.25),
          1.083,
          z * scale + 0.117 * cos(j * 1.25),
          0.034,
          0.113,
          j % 2 ? jade : 0x86ac36,
          Fx.paint,
          5,
          0,
        );
    }
    for (const lot of b.lots) {
      const h = lot.levels * 0.024 + 0.023;
      k.box(
        lot.x * scale,
        1.089 + h * 0.5,
        lot.z * scale,
        lot.w * scale,
        h,
        lot.d * scale,
        lot.levels > 10 ? 0xcd7a43 : lot.style === "depot" ? 0x916876 : ivory,
      );
    }
  }
  k.box(-1.038, 1.052, 0, 2.119, 0.028, 3.769, 0x897e64);
  k.box(1.255, 1.052, -0.835, 1.692, 0.028, 2.111, 0x897e64);
  for (let j = 0; j < 4; j++) {
    k.local(0.426 + j * 0.464, 1.054, 0.721 + 0.74 * sin(j * 4.193), j * 0.726, () => {
      k.box(0, 0, 0, 0.245, 0.043, 0.086, ivory, Fx.paint);
      k.post(0, 0.017, 0, 0.006, 0.236, gold, Fx.chrome, 5);
      const a: V = [0, 0.046, 0],
        b: V = [0.117, 0.056, 0],
        c: V = [0.007, 0.227, 0];
      k.tri(a, b, c, ivory);
      k.tri(b, a, c, ivory);
    });
  }
  for (const z of crossings) k.box(0.206, 1.077, z * scale, 0.548, 0.04, 0.067, vermilion);
  const x = tower.x * scale,
    z = tower.z * scale;
  k.post(x, 1.065, z, 0.059, 1.446, vermilion, Fx.paint, 6, 0.016);
  k.post(x, 1.895, z, 0.098, 0.139, amber, Fx.lamp, 10);
  const u = wheel.x * scale,
    v = wheel.z * scale;
  k.post(u, 1.079, v, 0.024, 0.252, ivory);
  const rim = (i: number): V => [u + 0.179 * sin((TAU * i) / 20), 1.317 + 0.179 * cos((TAU * i) / 20), v];
  for (let i = 0; i < 20; i++) {
    k.rod(rim(i), rim(i + 1), 0.012, gold, Fx.chrome, 5, 0.012, false);
    if (i % 2 === 0) k.rod([u, 1.317, v], rim(i), 0.006, ivory, Fx.paint, 4, 0.006, false);
  }
  for (const side of [-1, 1]) {
    k.box(side * 2.346, 1.057, 0, 0.063, 0.152, 4.373, gold, Fx.chrome);
    k.box(0, 1.057, side * 2.16, 4.75, 0.152, 0.064, gold, Fx.chrome);
    k.local(0, 0.628, side * 2.162, side === 1 ? 0 : PI, () => badge(k, 0, 0, 0, 1.33, 0.436, "city"));
  }
}

export function sculpture(k: Kit, id: number, size: number) {
  const c = [sea, vermilion, gold, wine][id % 4];
  k.post(0, 0, 0, size * 0.433, size * 0.054, steel, Fx.marble, 16, size * 0.391);
  k.post(0, 0.05 * size, 0, size * 0.356, size * 0.075, ivory, Fx.marble, 16, size * 0.257);
  if (id % 4 === 0) {
    for (const sign of [-1, 1]) {
      const wing = (j: number, b: number): V => {
        const u = j / 18,
          a = sign * PI * (0.382 + u * 1.401);
        const r = (0.157 + 0.052 * b) * (0.851 + 0.673 * sin(PI * u));
        return [r * size * sin(a), (0.092 + u * (0.854 + 0.111 * b)) * size, r * size * cos(a)];
      };
      for (let j = 0; j < 18; j++) {
        const a = wing(j, 0),
          b = wing(j, 1),
          d = wing(j + 1, 0),
          e = wing(j + 1, 1);
        k.quad(a, b, e, d, c, Fx.chrome);
        k.quad(a, d, e, b, jade, Fx.chrome);
        k.rod(b, e, 0.021 * size, gold, Fx.chrome, 6, 0.022 * size, false);
        k.rod(a, d, 0.013 * size, jade, Fx.chrome, 5, 0.014 * size, false);
      }
    }
    k.oval(0, size * 0.736, 0, size * 0.33, size * 0.33, size * 0.33, vermilion, Fx.lacquer, 14, 10);
  } else if (id % 4 === 1) {
    for (let j = 0; j < 21; j++) {
      const angle = (j - 3) * 0.164;
      const l = 0.28 + 0.443 * sin((j * PI) / 20);
      k.box(
        0,
        (0.138 + j * 0.042) * size,
        0,
        size * l,
        0.035 * size,
        0.122 * size,
        j % 4 ? c : gold,
        Fx.lacquer,
        0,
        angle,
      );
    }
    k.post(0, size * 0.106, 0, size * 0.044, size * 0.863, steel, Fx.chrome);
  } else if (id % 4 === 2) {
    for (let j = 0; j < 3; j++) {
      const arc = (i: number): V => [
        size * (0.291 - j * 0.046) * sin((i * TAU) / 25),
        size * (0.61 + 0.473 * cos((i * TAU) / 25)),
        0,
      ];
      k.local(0, 0, 0, (PI * j) / 3, () => {
        for (let i = 0; i < 25; i++)
          k.rod(arc(i), arc(i + 1), size * 0.024, j === 1 ? jade : gold, Fx.chrome, 6, size * 0.025, false);
      });
    }
    k.oval(0, size * 0.56, 0, size * 0.37, size * 0.408, size * 0.389, 0xffb948, Fx.lamp, 17, 11);
    k.post(0, size * 0.108, 0, size * 0.02, size * 0.452, steel);
  } else {
    for (const [dx, y, w, h, d, a, color] of [
      [-0.121, 0.427, 0.291, 0.736, 0.289, -0.209, c],
      [0.107, 0.36, 0.224, 0.586, 0.274, 0.321, sea],
      [0.04, 0.698, 0.387, 0.228, 0.309, 0.271, vermilion],
      [-0.053, 0.861, 0.217, 0.219, 0.236, -0.24, gold],
    ]) {
      k.oval(dx * size, y * size, 0, w * size, h * size, d * size, color, Fx.lacquer, 13, 9, 0, 0, a);
    }
  }
}

function display(k: Kit, id: number, college: boolean) {
  k.box(0, 2.737, 0.146, 5.644, 3.263, 0.228, steel, Fx.panel);
  k.box(0, 2.737, 0.265, 5.537, 3.154, 0.069, gold, Fx.chrome);
  k.box(0, 2.737, 0.317, 5.449, 3.067, 0.051, ivory);
  if (college) badge(k, 0, 2.737, 0.354, 5.047, 2.52, 120 + id);
  else k.local(0, 2.737, 0.354, 0, () => panorama(k, id));
  k.rod([0, 4.66, 0], [0, 4.66, 0.823], 0.044, gold, Fx.chrome);
  k.box(0, 4.66, 0.819, 2.016, 0.187, 0.318, steel, Fx.panel, 0.534);
  k.box(0, 4.592, 0.856, 1.791, 0.122, 0.254, amber, Fx.lamp, 0.534);
  k.box(0, 0.87, 0.178, 1.091, 0.216, 0.051, gold, Fx.chrome);
  for (let i = -1; i <= 1; i++) k.front(0, 0.87 + 0.049 * i, 0.207, i ? 0.722 : 0.839, 0.026, steel);
}
function gallery(g: Grounds, college: boolean) {
  for (let j = 0; j < 4; j++) {
    const x = j % 2 ? 1 : -1,
      z = j < 2 ? 1 : -1;
    for (let i = 0; i < 2; i++)
      g.detail(x * (i ? 26.611 : 15.173), z * 4.605, 88, (k) => display(k, j * 2 + i, college), z > 0 ? PI : 0);
    g.seat(x * 20.972, z * 3.53, z > 0 ? PI : 0);
    if (j === 1 || j === 2) g.sitter(x * 20.972, z * 3.53, z > 0 ? PI : 0);
    g.lamp(x * 20.98, z * 2.982, 11.347, amber, 0.402);
    g.draw((k) => {
      k.local(x * 9, 0, z * 9.158, -x * PI * 0.5, () => {
        k.box(0, 3.722, 0.06, 9.147, 7.45, 0.177, college ? 0xbf8667 : 0x90714e, Fx.panel);
        for (let i = -4; i <= 4; i++) k.box(i * 1.047, 3.67, 0.18, 0.108, 7.41, 0.183, gold, Fx.chrome);
        for (const y of [0.323, 6.795]) k.box(0, y, 0.204, 9.142, 0.303, 0.234, college ? steel : jade);
      });
      for (const u of [9.445, 20.97, 32.609]) {
        k.box(x * u, 4.142, z * 4.628, 0.43, 6.671, 0.619, ivory, Fx.limestone);
        k.box(x * u, 7.547, 0, 0.579, 0.461, 9.613, ivory, Fx.limestone);
      }
      for (const y of [0.439, 5.61, 6.847]) k.box(x * 21.169, y, z * 4.516, 24.426, 0.229, 0.267, ivory, Fx.limestone);
      k.box(x * 21.171, 6.241, z * 4.501, 24.417, 1.076, 0.276, college ? wine : jade);
      k.box(x * 21.174, 6.24, z * 4.337, 24.307, 0.123, 0.118, gold, Fx.chrome);
    });
    if (j === 0 && !college) {
      g.detail(-6.06, 9.273, 68, (k) => relief(k, g.s.city));
      g.solid(-6.06, 9.273, 4.76, 4.379, 1.25);
      g.guest(-5.31, 6.213, PI + 0.247);
    } else {
      const u = x * 6.273,
        v = z * 9.196;
      g.draw((k) => {
        k.post(u, 0, v, 1.424, 0.193, steel, Fx.marble, 18, 1.391);
        k.post(u, 0.193, v, 1.13, 0.587, ivory, Fx.limestone, 16, 1.172);
        k.post(u, 0.779, v, 1.238, 0.085, gold, Fx.chrome, 18);
      });
      g.detail(u, v, 99, (k) =>
        k.local(0, 0.864, 0, x * 1.246 + z * 0.384, () => sculpture(k, college ? j : (j + 1) % 4, 3.05)),
      );
      g.solid(u, v, 2.43, 2.43, 3.9);
    }
    g.lamp(x * 5.48, z * 8.981, 10.563, 0xffdaa5, 0.733);
  }
  g.guest(14.339, 3.273, PI - 0.255);
  g.guest(-27.147, -3.344, 0.073);
  g.guest(6.279, 5.962, 3.283);
}

function mosaic(k: Kit, college: boolean) {
  const edge = college ? wine : jade;
  k.flat(0, 0.031, 0, 67.621, 9.381, 0xd5b98e, Fx.tile);
  k.flat(0, 0.041, 0, 18.061, 36.718, 0xeacda6, Fx.tile);
  for (const s of [-1, 1])
    for (const side of [-1, 1]) {
      k.flat(20.511 * s, 0.055, side * 3.271, 26.619, 0.284, edge, Fx.marble);
      k.flat(7.228 * s, 0.053, 10.803 * side, 0.298, 15.459, edge, Fx.marble);
      k.flat(20.611 * s, 0.059, side * 3.052, 26.54, 0.083, gold);
      k.box(s * 5.669, 7.586, side * 9.047, 0.437, 0.596, 9.208, edge, Fx.panel);
      k.box(s * 5.669, 7.206, side * 9.047, 0.137, 0.231, 9.214, gold, Fx.chrome);
    }
  k.post(0, 0.042, 0, 4.127, 0.021, edge, Fx.marble, 48);
  k.post(0, 0.063, 0, 3.863, 0.009, gold, Fx.chrome, 48);
  k.post(0, 0.072, 0, 3.707, 0.009, edge, Fx.marble, 48);
  const p = (i: number, r: number): V => [sin((TAU * i) / 16) * r, 0.089, cos((TAU * i) / 16) * r];
  for (let i = 0; i < 16; i++) {
    const size = i % 2 === 0 ? 3.541 : 2.357;
    k.tri(p(0, 0), p(i - 0.5, 0.984), p(i, size), gold);
    k.tri(p(0, 0), p(i, size), p(i + 0.5, 0.984), ivory);
  }
}

export function exhibition(g: Grounds, id: number) {
  const college = id === 1;
  g.draw((k) => {
    mosaic(k, college);
    for (const x of [-27, -15, 0, 15, 27]) {
      k.post(x, 6.34, 0, 0.075, 1.624, gold, Fx.chrome);
      k.oval(x, 6.227, 0, 1.018, 0.771, 1.029, amber, Fx.lamp);
      k.post(x, 6.402, 0, 0.672, 0.243, steel, Fx.panel, 14, 0.272);
    }
    for (const side of [-1, 1]) k.box(side * 15.722, 7.471, 0, 32.641, 0.174, 1.881, college ? wine : jade, Fx.panel);
  });
  g.detail(0, 0, 103, (k) => {
    k.post(0, 7.122, 0, 4.315, 0.679, steel, Fx.panel, 32);
    k.post(0, 7.081, 0, 3.991, 0.173, gold, Fx.chrome, 32);
    for (let j = 0; j < 20; j++)
      k.local(0, 0, 0, (TAU * j) / 20, () => {
        const r = j % 2 ? 3.488 : 2.373,
          y = j % 2 ? 6.209 : 5.602;
        k.post(0, y, r, 0.032, 7.163 - y, gold, Fx.chrome, 5);
        k.oval(0, y - 0.08, r, 0.361, 0.554, 0.368, j % 2 ? amber : 0xffefa9, Fx.lamp, 8, 5);
        k.post(0, y + 0.12, r, 0.159, 0.137, gold, Fx.chrome);
      });
  });
  gallery(g, college);
  g.lamp(0, 0, 15.227, 0xffe2ac, 0.817);
  g.finish(236);
}
