import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, lantern, vending, type Scenery } from "./scenery";
import { Vapour } from "./steam";
import { canopy, lattice } from "./timber";
import { tileScene } from "./tile-scene";

const cedar = 0x863c2f,
  cedarDark = 0x4c2831,
  oak = 0xd7954d,
  coral = 0xcc332b;
const tile = 0x367eb5,
  smoke = 0x314253,
  beam = 0x9e3226;
const indigo = 0x22476e,
  ivory = 0xffe7bd,
  lanternGold = 0xffc166;
const { PI, sin, cos } = Math;
function emblem(k: Kit, r: number, c: number) {
  const stroke = (a: V, b: V) => k.rod(a, b, 0.049 * r, c, Fx.lamp, 6, 0.049 * r, false);
  for (let i = 0; i < 24; i++) {
    const point = (j: number): V => [-r * 0.824 * cos((j * PI) / 24), -r * (0.156 + 0.47 * sin((j * PI) / 24)), 0];
    stroke(point(i), point(i + 1));
  }
  for (let j = -1; j <= 1; j++)
    for (let i = 0; i < 9; i++) {
      const point = (n: number): V => [r * (j * 0.391 + sin((n * TAU) / 10) * 0.073), r * (n * 0.089 - 0.164), 0];
      stroke(point(i), point(i + 1));
    }
}
function eaves(k: Kit) {
  const arch = (j: number, depth: number, lift: number): V => {
    const u = j / 16;
    return [5.581 * u, 5.43 + 1.672 * (0.5 + 0.5 * cos(PI * u)) ** 1.637 + 0.134 * u ** 4 + lift, depth];
  };
  for (let i = -16; i < 16; i++) {
    const p = arch(i, 14.318, 0),
      q = arch(i + 1, 14.318, 0);
    k.quad(p, q, arch(i + 1, 10.147, 0), arch(i, 10.147, 0), indigo, Fx.roof);
    k.quad(p, arch(i, 10.147, 0), arch(i + 1, 10.147, 0), q, cedar, Fx.woodgrain);
    k.quad([p[0], 5.027, 14.26], [q[0], 5.027, 14.26], q, p, ivory);
    for (const [offset, c] of [
      [0.076, smoke],
      [-0.156, cedarDark],
      [-0.334, oak],
    ]) {
      k.rod(arch(i, 14.343, offset), arch(i + 1, 14.343, offset), 0.112, c, Fx.paint, 7, 0.112, false);
    }
    k.rod(arch(i, 14.47, 0.123), arch(i, 10.173, 0.123), 0.103, smoke, Fx.roof, 7);
  }
  k.box(0, 5.024, 14.113, 11.102, 0.263, 0.543, cedarDark);
  k.box(0, 4.892, 14.387, 11.191, 0.107, 0.157, oak);
  k.rod([0, 6.077, 14.273], [0, 6.077, 14.436], 0.742, coral, Fx.lacquer, 24);
  k.local(0, 6.09, 14.491, 0, () => emblem(k, 0.621, ivory));
  k.box(0, 4.199, 14.02, 8.221, 1.294, 0.486, cedar);
  for (const d of [-1, 1]) {
    k.box(d * 4.11, 4.223, 14.277, 0.091, 1.391, 0.117, oak);
    k.box(0, 4.223 + d * 0.651, 14.277, 8.274, 0.096, 0.128, oak);
    k.box(d * 4.761, 2.57, 13.583, 0.411, 5.142, 0.438, beam, Fx.woodgrain);
    k.box(d * 4.761, 0.471, 13.583, 0.559, 0.949, 0.557, smoke, Fx.cutStone);
    k.box(d * 4.761, 4.776, 13.558, 0.818, 0.419, 0.759, cedar);
    k.box(d * 4.761, 4.977, 12.057, 0.326, 0.343, 3.874, cedarDark);
    lantern(k, d * 4.752, 3.678, 14.219, coral, 0.451);
    k.rod([d * 4.752, 4.166, 14.219], [d * 4.752, 4.89, 14.219], 0.061, cedarDark);
  }
  raisedLetters(k, "COVE BATHS", 0, 4.191, 14.315, 0.632, ivory, 1.112, Fx.lamp);
  k.box(0, 3.792, 10.934, 8.071, 0.126, 0.223, cedarDark);
  for (let j = -4; j <= 4; j++) {
    const c = j > 0 ? indigo : coral;
    const x = 0.858 * j;
    k.box(x, 3.096, 10.956, 0.823, 1.341, 0.129, c, Fx.silk);
    k.front(x, 2.543, 11.03, 0.821, 0.048, ivory);
    if (j % 3 === 0) k.local(x, 3.139, 11.039, 0, () => emblem(k, 0.368, ivory));
    else
      for (let n = -1; n <= 1; n++)
        k.box(x + 0.174 * n, 3.193, 11.021, 0.058, 0.373, 0.031, ivory, Fx.paint, 0, 0, 0.463);
  }
}
function hall(g: Grounds, steam: Vapour) {
  g.draw((k) => {
    k.flat(0, 0.041, 0, 25.363, 20.529, 0xb7d5c9, Fx.tile);
    k.flat(0, 0.045, 8.166, 25.36, 4.464, 0xb36737, Fx.deck);
    k.flat(0, 0.038, 12.414, 12.671, 4.816, 0x9a826a, Fx.cobble);
    k.box(0, 3.931, -10.296, 25.374, 7.86, 0.432, ivory, Fx.limewash);
    k.box(0, 0.557, -9.967, 25.352, 1.118, 0.447, indigo, Fx.azulejo);
    k.box(0, 4.159, -10.051, 18.039, 5.961, 0.214, cedarDark, Fx.panel);
    for (const side of [-1, 1]) {
      k.box(0, 4.151 + side * 2.792, -9.936, 17.881, 0.112, 0.114, oak);
      k.box(side * 8.866, 4.15, -9.931, 0.118, 5.69, 0.116, oak);
      k.box(0, 7.1, side * 7.766, 25.271, 0.347, 0.332, cedar);
      k.box(0, 7.512, side * 2.622, 25.267, 0.363, 0.401, cedar);
    }
    for (let j = -2; j <= 2; j++) k.box(j * 5.535, 7.163, 0, 0.306, 0.286, 20.181, cedarDark);
    k.box(0, 5.714, 10.197, 25.363, 4.014, 0.39, ivory, Fx.limewash);
    k.box(0, 4.243, 10.413, 25.168, 0.292, 0.367, cedar);
    k.box(0, 7.353, 10.286, 25.429, 0.329, 0.56, cedarDark);
    for (const d of [-1, 1]) {
      k.box(d * 8, 1.988, 10.193, 9.236, 3.981, 0.381, ivory, Fx.limewash);
      k.box(d * 8, 0.514, 10.292, 9.26, 1.159, 0.537, cedar, Fx.deck);
      k.box(d * 3.491, 2.132, 10.486, 0.318, 4.271, 0.443, beam);
      k.box(d * 12.48, 3.866, -4.579, 0.476, 7.811, 11.491, ivory, Fx.limewash);
      k.box(d * 12.48, 3.871, 8.171, 0.478, 7.817, 4.814, ivory, Fx.limewash);
      k.box(d * 12.48, 5.649, 3.375, 0.473, 4.246, 4.908, ivory, Fx.limewash);
      for (const q of [-1, 1]) k.box(12.493 * d, 1.937, 3.448 + q * 2.366, 0.706, 3.874, 0.348, cedar);
      for (const x of [4.931, 7.872, 10.838]) {
        lattice(k, x * d, 2.422, 10.528, 2.556, 2.136, true, cedar);
        lattice(k, x * d, 5.863, 10.515, 2.44, 2.097, x > 6);
        k.box((x + 1.424) * d, 4.118, 10.436, 0.218, 7.218, 0.479, cedarDark);
      }
      k.box(d * 8.848, 3.953, 10.962, 8.905, 0.264, 1.831, smoke, Fx.roof, 0.184);
      k.box(d * 9.141, 3.621, 11.666, 7.713, 0.112, 0.131, cedar);
      k.local(d * 12.75, 0, 0, (d * PI) / 2, () => {
        for (const j of [-8.117, -4.416, -0.729, 2.992, 6.779]) {
          lattice(k, j, 5.783, 0, 3.031, 2.163, j > 0);
          if (-d * j < -0.436 || -d * j > 7.344) lattice(k, j, 2.29, 0, 3.011, 1.728, false);
        }
        k.box(0, 4.084, 0.186, 21.419, 0.323, 0.599, cedar);
        k.box(-3.411 * d, 3.848, 0.687, 6.919, 0.216, 2.406, smoke, Fx.roof, 0.163);
        k.box(-3.411 * d, 3.526, 1.836, 6.828, 0.143, 0.217, cedarDark);
      });
      k.local(d * 6.167, 0, -10.531, PI, () => {
        k.box(0, 1.183, 0, 12.339, 2.421, 0.168, cedar, Fx.deck);
        k.box(0, 4.201, 0.013, 12.342, 0.271, 0.313, cedar);
        for (const j of [-4, -0.04, 3.92]) lattice(k, j, 5.92, 0.113, 3.186, 2.176, j > 0);
      });
    }
    canopy(k, 28.619, 23.861, 7.97, 3.942, smoke);
    k.local(0, 11.492, 0, 0, () => {
      k.box(0, 0, 0, 10.282, 2.416, 3.083, cedar);
      for (const d of [-1, 1]) k.local(0, 0, 0, d > 0 ? 0 : PI, () => lattice(k, 0, 0.321, 1.564, 9.818, 1.15, true));
      canopy(k, 12.16, 4.813, 12.963 - 11.492, 1.748, indigo);
    });
    eaves(k);
    k.local(-14.627, 0, -7.226, 0, () => {
      k.post(0, 0, 0, 1.334, 23.41, 0xaf6243, Fx.brick, 18, 0.771);
      for (let j = 0; j <= 8; j++) {
        k.post(0, 1.017 + 2.722 * j, 0, 1.411 - j * 0.061, 0.189, smoke, Fx.chrome, 18);
      }
      k.post(0, 23.209, 0, 0.97, 0.511, cedarDark, Fx.brick, 18);
      k.post(0, 23.719, 0, 0.713, 0.007, 0x241b28, Fx.paint, 18);
      k.post(0, 23.667, 0, 1.012, 0.078, 0xff953a, Fx.lamp, 18);
    });
  });
  steam.add(g.x - 14.627, g.base + 23.88, g.z - 7.226, 2.317, 15, 1, 1);
  g.structure(0, -10.292, 25.462, 0.592, 8.146);
  g.structure(-14.627, -7.226, 2.665, 2.687, 23.778);
  for (const d of [-1, 1]) {
    g.structure(8.014 * d, 10.198, 9.386, 0.692, 7.838);
    g.structure(12.483 * d, -4.656, 0.487, 11.805, 7.886);
    g.structure(12.483 * d, 8.238, 0.487, 4.976, 7.877);
    g.solid(4.762 * d, 13.582, 0.573, 0.541, 5.477);
    g.lamp(4.763 * d, 13.815, 12.032, lanternGold, 0.561);
  }
}

function stool(k: Kit, c: number) {
  k.post(0, 0.034, 0, 0.28, 0.282, c, Fx.lacquer, 12, 0.216);
  k.post(0, 0.302, 0, 0.286, 0.101, c, Fx.lacquer, 16);
  k.oval(0, 0.398, 0, 0.151, 0.024, 0.264, cedarDark, Fx.paint, 8, 4);
}
function bucket(k: Kit, x: number, y: number, z: number) {
  k.post(x, y, z, 0.244, 0.32, oak, Fx.woodgrain, 14, 0.291);
  for (let j = 0; j < 2; j++) k.post(x, y + 0.072 + j * 0.179, z, 0.271 + 0.022 * j, 0.047, smoke, Fx.chrome, 14);
  k.post(x, y + 0.321, z, 0.243, 0.009, 0x3e6254, Fx.bath, 14);
  k.box(x, y + 0.369, z, 0.596, 0.071, 0.076, cedar, Fx.woodgrain);
}
function washroom(g: Grounds) {
  g.draw((k) => {
    for (const d of [-1, 1]) {
      k.local(d * 12.174, 0, -4.312, (-d * PI) / 2, () => {
        k.box(0, 1.104, 0, 10.721, 2.228, 0.261, tile, Fx.azulejo);
        k.box(0, 2.246, 0.057, 10.723, 0.151, 0.479, indigo, Fx.tile);
        k.box(0, 0.428, 0.151, 10.72, 0.862, 0.949, cream, Fx.tile);
        k.box(0, 0.913, 0.226, 10.717, 0.113, 0.989, indigo);
        for (const x of [-3.876, -1.267, 1.267, 3.876]) {
          k.box(x, 2.384, 0.177, 1.81, 2.114, 0.128, oak, Fx.woodgrain);
          k.front(x, 2.384, 0.246, 1.641, 1.949, 0x73a6b7, Fx.glass);
          k.rod([x - 0.188, 1.216, 0.274], [x - 0.188, 1.216, 0.533], 0.046, cream, Fx.chrome);
          k.rod([x - 0.188, 1.217, 0.533], [x - 0.188, 1.111, 0.59], 0.04, smoke, Fx.chrome);
          k.rod([x, 3.681, 0.183], [x, 3.721, 0.65], 0.043, 0xa4aca5, Fx.chrome);
          k.box(x, 3.579, 0.042, 1.171, 0.118, 0.183, ivory, Fx.lamp);
          for (const e of [-1, 1])
            k.rod(
              [x + 0.249 * e, 1.156, 0.149],
              [x + 0.249 * e, 1.166, 0.261],
              0.075,
              e > 0 ? coral : indigo,
              Fx.lacquer,
              7,
            );
          k.local(x, 0, 1.316, 0, () => stool(k, x > 0 ? lanternGold : coral));
        }
      });
    }
  });
  for (const d of [-1, 1]) {
    g.solid(11.527 * d, -4.334, 1.459, 10.557, 1.167);
    g.detail(
      d * 12.164,
      -4.307,
      69,
      (k) => {
        for (let i = 0; i < 4; i++) {
          const x = -3.876 + i * 2.583;
          for (let j = 0; j < 2; j++) {
            const u = x + 0.529 + j * 0.256;
            k.post(u, 0.969, 0.466, 0.109, 0.306, j ? indigo : ivory, Fx.lacquer, 8, 0.091);
            k.post(u, 1.268, 0.466, 0.057, 0.071, smoke);
            k.box(u + 0.068, 1.361, 0.466, 0.226, 0.044, 0.068, cream);
          }
          k.rod([x, 3.719, 0.653], [x, 3.578, 0.743], 0.048, smoke, Fx.chrome, 8, 0.184);
          k.rod([x, 3.58, 0.742], [x, 3.539, 0.769], 0.167, cream, Fx.chrome, 10);
          for (let j = 0; j < 7; j++)
            k.oval(
              x + 0.126 * sin((TAU * j) / 7),
              3.548 + 0.052 * cos((TAU * j) / 7),
              0.759 + 0.084 * cos((TAU * j) / 7),
              0.024,
              0.031,
              0.027,
              indigo,
            );
          if (i % 2) bucket(k, x - 0.544, 0.977, 0.473);
        }
      },
      (-d * PI) / 2,
    );
  }
}
function carp(k: Kit, base: number) {
  const brass = 0xf1a337;
  k.box(0, base, 0.19, 1.404, 1.61, 0.524, indigo, Fx.azulejo);
  k.oval(0, base + 0.141, 0.553, 0.937, 1.019, 1.136, brass, Fx.bronze, 14, 9);
  for (const d of [-1, 1]) {
    k.oval(0.271 * d, base + 0.27, 0.973, 0.281, 0.281, 0.259, cream, Fx.chrome);
    k.oval(0.271 * d, base + 0.266, 1.069, 0.138, 0.161, 0.132, smoke);
    k.oval(0.493 * d, base - 0.027, 0.521, 0.634, 0.231, 0.419, coral, Fx.lacquer, 8, 4, 0, 0, 0.638 * d);
    k.rod([0.161 * d, base - 0.107, 1.023], [0.526 * d, base - 0.147, 1.181], 0.037, brass, Fx.chrome);
  }
  k.oval(0, base + 0.573, 0.591, 0.179, 0.472, 0.493, coral, Fx.lacquer);
  k.rod([0, base - 0.11, 1.037], [0, base - 0.119, 1.224], 0.233, brass, Fx.bronze, 14, 0.273);
  k.rod([0, base - 0.119, 1.223], [0, base - 0.12, 1.246], 0.218, smoke, Fx.chrome, 12);
  const point = (u: number): V => [0, base - 0.122 - (base - 0.754) * u * u, 1.262 + 1.267 * u];
  for (let i = 0; i < 13; i++) k.rod(point(i / 13), point((i + 1) / 13), 0.101, 0xd4fded, Fx.cascade, 8, 0.106, false);
  k.oval(0, 0.654, 2.513, 0.647, 0.187, 0.711, 0xd5fff5, Fx.cascade);
}
function baths(g: Grounds, steam: Vapour) {
  const z = -6.476;
  g.draw((k) => {
    k.box(0, 0.263, z, 16.639, 0.557, 5.716, indigo, Fx.azulejo);
    k.flat(0, 0.569, z, 15.841, 5.01, 0x2198ac, Fx.bath);
    for (const d of [-1, 1]) {
      k.box(d * 8.113, 0.603, z, 0.556, 0.373, 5.693, ivory, Fx.tile);
      k.box(0, 0.611, z + d * 2.703, 16.423, 0.308, 0.463, cream, Fx.tile);
      k.box(d * 8.137, 0.241, z, 0.761, 0.388, 5.892, tile, Fx.azulejo);
      k.box(0, 0.361, z + d * 2.879, 16.324, 0.376, 0.191, tile, Fx.azulejo);
      k.local(d * 5.837, 0, -9.817, 0, () => carp(k, 1.781));
      k.box(d * 5.493, 0.244, -2.616, 5.043, 0.428, 1.084, 0xaa6a3d, Fx.deck);
      k.box(d * 5.483, 0.486, -2.615, 5.146, 0.087, 1.157, oak, Fx.woodgrain);
      k.box(d * 5.491, 0.247, -1.822, 5.176, 0.289, 0.547, cedar, Fx.woodgrain);
      k.box(d * 5.491, 0.39, -1.822, 5.197, 0.053, 0.568, oak, Fx.deck);
    }
  });
  g.solid(0, z, 16.851, 6.232, 0.867);
  g.detail(0, 0, 72, (k) => {
    for (const d of [-1, 1]) {
      bucket(k, 7.371 * d, 0.549, -2.662);
      bucket(k, 3.654 * d, 0.549, -2.663);
      for (let i = 0; i < 2; i++) {
        k.oval(
          d * 6.167,
          0.609 + i * 0.159,
          -2.496,
          1.46,
          0.197,
          0.617,
          i ? 0xf0cdb4 : ivory,
          Fx.silk,
          10,
          6,
          0,
          0.113 * d,
          0,
          0.374,
        );
      }
    }
    k.oval(0, 0.826, -3.741, 0.626, 0.126, 0.469, ivory, Fx.silk, 8, 4, 0, 0.241, 0, 0.361);
  });
  for (const d of [-1, 1]) {
    g.solid(d * 5.491, -2.31, 5.244, 1.667, 0.689);
    g.lamp(d * 5.671, -6.117, 11.116, 0x98eced, 0.388);
    g.lamp(d * 11.067, -3.61, 7.176, lanternGold, 0.492);
    steam.add(g.x + 5.629 * d, g.base + 0.646, g.z + z, 1.012, 13, 4.516, 3.471);
  }
  steam.add(g.x, g.base + 0.686, g.z + z, 1.467, 9, 7.844, 3.077);
}

function lounge(g: Grounds) {
  g.draw((k) => {
    k.box(6.839, 0.59, 6.973, 4.577, 1.127, 1.424, cedar, Fx.deck);
    k.box(6.839, 1.207, 6.973, 4.76, 0.116, 1.553, oak, Fx.woodgrain);
    k.box(8.122, 1.564, 6.951, 1.266, 0.721, 0.711, cream, Fx.panel);
    k.box(8.121, 1.872, 6.914, 1.271, 0.211, 0.821, indigo);
    k.local(0, 0, 9.901, PI, () => {
      for (const d of [-1, 1]) {
        k.box(7.872 * d, 0.643, 0, 8.691, 1.116, 0.141, cedar, Fx.deck);
        for (let i = 0; i < 3; i++) lattice(k, (4.892 + 2.856 * i) * d, 4.917, 0, 2.383, 2.119, i === 2);
        k.box(7.921 * d, 3.779, 0.084, 9.279, 0.174, 0.267, cedar);
        k.box(3.614 * d, 2.981, 0, 0.26, 5.961, 0.264, cedarDark);
      }
      k.box(-6.874, 2.412, 0.066, 4.613, 1.828, 0.113, smoke);
      k.front(-6.874, 2.411, 0.128, 4.487, 1.7, ivory);
      raisedLetters(k, "MILK", -7.801, 2.726, 0.148, 0.298, beam, 1.169, Fx.paint);
      for (let j = -2; j <= 2; j++) {
        const x = -6.016 + j * 0.411;
        k.box(x, 2.411, 0.155, 0.071, 1.321, 0.027, indigo);
        for (let i = -2; i <= 2; i++)
          k.box(x + 0.149, 2.434 + i * 0.193, 0.156, 0.148, 0.041, 0.037, i === -2 ? coral : smoke);
      }
      for (let j = -1; j <= 1; j++) k.box(-7.77, 2.064 + j * 0.113, 0.173, 1.452, 0.063, 0.039, smoke);
    });
    for (const d of [-1, 1]) {
      k.local(12.134 * d, 0, -4.816, -d * PI * 0.5, () => {
        for (const i of [-1, 0, 1]) lattice(k, i * 3.488, 5.463, 0, 3.216, 1.746, true);
        k.box(0, 4.344, 0.013, 11.061, 0.326, 0.481, cedar);
      });
    }
    k.box(-6.806, 1.361, 9.844, 6.06, 2.719, 0.586, cedarDark, Fx.deck);
    k.local(-6.767, 1.299, 9.509, PI, () => {
      for (let i = 0; i < 9; i++)
        for (let j = 0; j < 4; j++) {
          const x = (i - 4) * 0.632,
            y = (j - 1.5) * 0.594;
          k.box(x, y, 0, 0.604, 0.559, 0.073, (i + j) % 2 === 0 ? oak : 0xb87346, Fx.woodgrain);
          k.front(x - 0.079, y + 0.057, 0.041, 0.193, 0.076, ivory);
          k.box(x + 0.17, y, 0.072, 0.061, 0.153, 0.058, indigo);
          k.box(x + 0.177, y - 0.094, 0.138, 0.104, 0.156, 0.028, (j + i) % 4 ? tile : coral);
        }
    });
    for (const d of [-1, 1]) {
      k.box(7.689 * d, 6.946, 4.079, 0.039, 1.683, 0.039, cedarDark);
      lantern(k, 7.689 * d, 5.897, 4.079, lanternGold, 0.437);
      k.box(7.689 * d, 6.892, -4.301, 0.031, 1.071, 0.031, cedarDark);
      lantern(k, 7.689 * d, 6.118, -4.301, lanternGold, 0.39);
    }
  });
  g.solid(-6.806, 9.842, 6.123, 0.921, 2.791);
  g.solid(6.839, 6.973, 4.642, 1.513, 1.714);
  g.guest(6.392, 8.252, 0.071);
  g.seat(-7.45, 6.756, PI);
  g.sitter(-7.49, 6.755, PI);
  g.detail(6.837, 6.839, 71, (k) => {
    k.box(-0.27, 1.281, 0, 1.103, 0.03, 0.676, cedar);
    k.box(-0.28, 1.312, 0, 1.017, 0.052, 0.576, cream);
    k.rod([-0.121, 1.34, -0.074], [0.118, 1.348, 0.23], 0.014, coral, Fx.lacquer, 5);
    k.rod([-1.371, 1.273, 0.117], [-1.371, 1.352, 0.117], 0.183, smoke, Fx.chrome);
    k.post(-1.371, 1.348, 0.117, 0.182, 0.119, oak, Fx.bronze, 12, 0.067);
    k.post(-1.371, 1.46, 0.117, 0.046, 0.049, cedarDark);
    for (let i = 0; i < 6; i++)
      k.box(1.04 + (i % 3) * 0.212, 1.64 - 0.141 * Math.floor(i / 3), -0.263, 0.157, 0.124, 0.071, ivory);
  });
  g.detail(-11.516, 8.002, 88, (k) => vending(k, 0, 0, 0, 0, true), PI * 0.5);
  g.solid(-11.516, 8.002, 1.072, 1.462, 2.488);
  g.lamp(6.699, 7.031, 9.355, lanternGold, 0.498);
  g.lamp(-7.429, 6.752, 10.148, lanternGold, 0.561);
}
export function coveBaths(s: Scenery) {
  const g = new Grounds(s, -438.711, 175.446, 28);
  const steam = new Vapour();
  hall(g, steam);
  baths(g, steam);
  washroom(g);
  lounge(g);
  steam.finish(s);
  g.finish(563);
  return tileScene(g);
}
