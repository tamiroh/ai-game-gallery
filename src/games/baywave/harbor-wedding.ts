import { person } from "./citizens";
import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { walkway, wildflowers } from "./landscape";
import { dice, TAU } from "./map";
import { type Scenery } from "./scenery";
import { weddingBells } from "./wedding-bells";
import { couple, corsage, honeymoon } from "./wedding-party";
import { bower } from "./wedding-peal";

const { PI, sin } = Math;
const white = 0xffe9ce,
  rose = 0xd93654,
  gold = 0xe5a844,
  sea = 0x275c5f;
function pew(k: Kit) {
  for (const d of [-1, 1]) {
    const x = d * 1.614;
    k.box(x, 0.506, 0, 0.161, 0.986, 0.631, white, Fx.woodgrain, -0.096);
    k.box(x, 0.707, 0, 0.184, 0.069, 0.719, 0xad6841, Fx.woodgrain);
    k.box(x, 0.788, 0, 0.218, 0.037, 0.714, gold, Fx.chrome);
    for (const q of [-1, 1]) {
      k.oval(x + d * 0.104, 0.566, 0.083 * q, 0.083, 0.355, 0.114, 0xff6c79, Fx.satin, 8, 5, -q * 0.317);
    }
    k.local(x + d * 0.114, 0.72, 0, (-PI * d) / 2, () => corsage(k, 0, 0, 0, 0.233, rose));
  }
  k.box(0, 0.467, 0, 3.174, 0.128, 0.563, 0xae613b, Fx.woodgrain);
  k.box(0, 0.547, 0.047, 3.116, 0.046, 0.451, rose, Fx.satin);
  for (const h of [0.704, 0.949]) {
    k.box(0, h, -0.276, 3.287, 0.207, 0.106, white, Fx.woodgrain, 0.083);
  }
  k.box(0, 1.06, -0.289, 3.353, 0.058, 0.148, gold, Fx.chrome);
  for (let i = -6; i <= 6; i++) k.box(i * 0.236, 0.944, -0.341, 0.093, 0.093, 0.023, 0xdf4357, Fx.satin, 0, 0, PI / 4);
}
function guests(g: Grounds) {
  for (let i = 0; i < 4; i++) {
    for (const d of [-1, 1]) {
      const x = d * 4.184,
        z = -7.417 - i * 2.193;
      g.solid(x, z, 3.487, 0.772, 1.128);
      g.detail(x, z, 107, (k) => k.local(0, 0.04, 0, 0, () => pew(k)));
      const seed = 4826 + i * 877 + d * 558;
      const n = i === 0 || (i === 2 && d < 0) ? 2 : i === 3 && d > 0 ? 0 : 1;
      for (let j = 0; j < n; j++) {
        const off = (j * 1.169 - 0.681) * d;
        g.detail(x + off, z, 53, (k) =>
          k.local(0, -0.223, 0.057, PI - d * 0.18, () => person(k, seed + 425 * j, "seated")),
        );
      }
    }
  }
  g.detail(0, 0, 89, (k) => k.local(0, 0.082, 0, 0, () => couple(k)));
  g.solid(0, 0.214, 1.622, 1.135, 1.978);
  g.guest(-2.833, -4.549, -PI + 0.564, 0.043, "camera");
}
function walk(s: Scenery) {
  const tint = 0xe5b689;
  walkway(
    s,
    [
      [695.815, -813.343],
      [695.815, -852.215],
      [695.815, -887.341],
      [696.671, -894.329],
      [693.714, -900.313],
      [687.863, -901.482],
      [681.117, -897.672],
      [678.869, -890.62],
      [674.512, -886.751],
      [670.502, -882.549],
      [667.453, -881.891],
      [658.229, -882.229],
    ],
    3.627,
    Fx.cobble,
    tint,
    0.052,
  );
  walkway(
    s,
    [
      [667.213, -881.783],
      [667.213, -858],
      [667.213, -824.619],
      [667.213, -813.311],
    ],
    3.869,
    Fx.cobble,
    tint,
    0.055,
  );
  for (const [z, lift] of [
    [-858, 0.066],
    [-824.619, 0.064],
  ]) {
    walkway(
      s,
      [
        [657.241, z],
        [681.732, z],
        [695.889, z],
      ],
      4.363,
      Fx.cobble,
      tint,
      lift,
    );
  }
  walkway(
    s,
    [
      [bower.x, -857.744],
      [bower.x, -853.162],
      [bower.x, -847.43],
    ],
    3.27,
    Fx.tile,
    white,
    0.037,
  );
  for (const [a, b] of [
    [667.252, 677.438],
    [686.067, 695.775],
  ])
    walkway(
      s,
      [
        [a, bower.z],
        [(a + b) / 2, bower.z],
        [b, bower.z],
      ],
      3.164,
      Fx.tile,
      white,
      0.042,
    );
  walkway(
    s,
    [
      [bower.x, -835.323],
      [bower.x, -824.619],
    ],
    3.113,
    Fx.tile,
    white,
    0.039,
  );
}
function carpet(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.021, -6.811, 15.821, 25.774, 0xedcaad, Fx.cobble);
    k.flat(0, 0.031, -6.794, 14.932, 25.427, 0xf7debf, Fx.tile);
    k.flat(0, 0.069, -9.479, 2.976, 18.945, 0xf39d98, Fx.satin);
    k.flat(0, 0.073, -9.479, 2.841, 18.943, rose, Fx.satin);
    for (const d of [-1, 1]) {
      k.flat(1.247 * d, 0.077, -9.479, 0.044, 18.847, white, Fx.marking);
      k.flat(6.697 * d, 0.038, -6.841, 0.184, 24.282, 0xfaad79, Fx.stone);
      k.flat(7.031 * d, 0.038, -6.841, 0.031, 24.382, 0xaf653e, Fx.stone);
    }
    k.post(0, 0.072, 0, 3.773, 0.008, 0xe9a954, Fx.limestone, 48);
    k.post(0, 0.076, 0, 3.631, 0.008, 0xe1bea8, Fx.marble, 48);
  });
  g.detail(0, -9, 89, (k) => {
    for (let j = 0; j < 25; j++) {
      for (const d of [-1, 1])
        k.box(d * 1.092, 0.079, -9.051 + j * 0.591, 0.077, 0.006, 0.083, white, Fx.marking, 0, 0, PI / 4);
    }
    const r = dice(8217);
    for (let i = 0; i < 390; i++) {
      const z = 7.526 - 16.231 * r(),
        off = r();
      k.oval(
        (i % 2 ? -1 : 1) * (1.543 + 0.521 * sin(i * 1.713) + 0.447 * off),
        0.088,
        z,
        0.108,
        0.014,
        0.064,
        [white, 0xff6e7c, 0xffbb9a][i % 3],
        Fx.satin,
        5,
        3,
        0,
        r() * TAU,
      );
    }
  });
}
export function harborWedding(s: Scenery) {
  walk(s);
  const g = new Grounds(s, bower.x, bower.z);
  const bells = weddingBells(g);
  carpet(g);
  guests(g);
  const park = new Grounds(s, 0, 0);
  park.draw((k) => {
    k.flat(661.307, 0.031, -839.172, 6.67, 15.614, 0xbaa18d, Fx.cobble);
    k.flat(661.291, 0.033, -832.487, 6.641, 0.973, 0xd6b082, Fx.tile);
  });
  park.detail(661.062, -839.593, 194, (k) => k.local(0, 0.035, 0, 0, () => honeymoon(k)));
  park.solid(661.062, -839.593, 2.114, 4.639, 1.632);
  for (const [x, z] of [
    [661.311, -845.742],
    [661.231, -833.484],
    [672.851, -828.729],
    [689.951, -828.728],
    [674.889, -867.063],
    [682.156, -863.273],
    [688.378, -865.859],
    [672.933, -873.249],
    [682.761, -888.707],
    [661.443, -818.564],
    [671.817, -818.451],
    [681.832, -818.774],
    [691.547, -818.402],
    [672.521, -852.788],
    [672.535, -845.227],
    [672.532, -840.446],
    [691.116, -840.127],
    [691.116, -845.247],
    [691.116, -852.764],
  ]) {
    const n = Math.floor(x * 123 + z * 182);
    park.tree(x, z, 6.161 + 1.417 * sin(n * 3.171), 4);
    wildflowers(s, x, z, 1.436, n, 0.815);
  }
  for (const [x, z, a] of [
    [673.317, -862.074, 0],
    [688.412, -861.886, 0],
    [671.426, -867.44, -PI / 2],
    [661.129, -851.173, PI / 2],
    [661.087, -863.013, PI / 2],
    [686.801, -820.258, PI],
    [691.784, -849.123, PI / 2],
    [691.781, -833.222, PI / 2],
    [677.079, -820.264, PI],
  ]) {
    park.seat(x, z, a);
    if (x > 687 || x < 662) park.sitter(x, z, a);
  }
  for (const [x, z] of [
    [692.174, -829.116],
    [692.466, -842.816],
    [692.153, -862.214],
    [670.864, -862.218],
    [671.247, -851.082],
    [671.328, -832.56],
    [671.319, -821.037],
    [664.213, -872.843],
    [670.821, -877.146],
    [698.553, -880.771],
  ])
    park.post(x, z, sea, 0xffe7aa, 3.666);
  park.guest(698.76, -853.529, -PI / 2, 0.024, "admire");
  park.guest(698.673, -854.328, -1.743, 0.019, "camera");
  park.finish(617);
  return bells;
}
