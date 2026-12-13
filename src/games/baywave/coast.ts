import { Fx, Kit, pick, type V } from "./kit";
import { person } from "./life";
import { dice, pierHead, pierWalk, TAU } from "./map";
import { bench, cream, iron, lantern, type Scenery, vending, wood } from "./scenery";
import { turbines, waterLevel } from "./water";

const blue = 0x1b6680;
const mint = 0x3ba5a4;
const coral = 0xf76b44;
const white = 0xe8eef4;

export function freighter(k: Kit, seed: number) {
  const rng = dice(682 * seed);
  const hull = pick(rng, [0x28436f, 0x973946, 0x13596a]);
  k.oval(0, 0.117, 0, 62, 9.198, 12.45, hull, Fx.paint, 30, 10, 0, 0, 0, 0.46);
  k.oval(0, 0.218, 0, 62.19, 1.224, 12.65, coral, Fx.paint, 26, 6, 0, 0, 0, 0.416);
  k.box(-1.71, 4.274, 0, 50.34, 0.437, 11.51, iron);
  k.box(-21.787, 8.706, 0, 8.441, 8.846, 9.126, cream);
  for (let j = 0; j < 3; j++) {
    k.box(-21.788, 7.765 + j * 2.186, 0, 8.517, 0.864, 9.348, 0x113c57, Fx.glass);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i++)
        k.box(-25.134 + i * 2.121, 7.764 + j * 2.186, 4.726 * side, 0.286, 0.906, 0.109, cream);
    }
  }
  k.box(-21.788, 13.312, 0, 8.961, 0.58, 10.526, white);
  k.post(-21.657, 13.454, 0, 0.152, 5.322, iron);
  k.post(-21.657, 18.773, 0, 0.246, 0.44, 0xff6144, Fx.neon);
  k.box(-24.121, 14.865, 0, 2.68, 2.412, 3.087, coral);
  k.box(-24.121, 16.017, 0, 2.71, 0.589, 3.151, iron);
  k.rod([21.717, 4.281, 0], [21.717, 11.117, 0], 0.124, cream);
  for (const sign of [-1, 1]) {
    k.rod([21.717, 10.994, 0], [25.497, 4.315, 3.011 * sign], 0.071, cream);
    k.box(-18, 13, sign * 5.171, 0.329, 0.361, 0.35, sign > 0 ? 0x7dffc2 : 0xff6541, Fx.neon);
  }
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 4; j++) {
      const x = -13.361 + i * 6.32,
        z = (j - 1.5) * 2.582;
      const rows = rng() < 0.188 ? 1 : rng() < 0.71 ? 2 : 3;
      for (let q = 0; q < rows; q++) {
        const c = pick(rng, [0x2a547f, 0x468097, 0x3e9683, 0x9c493a, 0xe1843a, 0xc6c4c0]);
        k.box(x, 5.665 + q * 2.554, z, 6.13, 2.482, 2.459, c, Fx.panel);
      }
    }
}
function dockSign(s: Scenery, x: number, z: number, w: number, id: number) {
  const { city, kit: k } = s;
  for (const side of [-1, 1]) {
    const dx = x + side * w * 0.5;
    k.post(dx, -0.363, z, 0.182, 6.642, blue);
    k.post(dx, 6.06, z, 0.184, 0.426, 0xffb95d, Fx.neon);
    k.box(dx, 0.621, z, 0.542, 1.414, 0.625, wood);
    city.solid(dx, z, 0.53, 0.59, 6.326, 0);
  }
  k.box(x, 5.176, z, w, 1.941, 0.263, white);
  k.box(x, 6.211, z, w + 1.12, 0.194, 0.692, blue);
  k.box(x, 4.224, z, w + 0.229, 0.178, 0.32, 0xffc483, Fx.neon);
  for (const angle of [0, Math.PI]) {
    k.local(x, 5.176, z, angle, () => k.front(0, 0, 0.139, w - 0.539, 1.765, 0xffffff, Fx.poster + id));
  }
}
function market(k: Kit, seed: number, roof: number, sign: number) {
  k.box(0, 1.78, -2.993, 6.765, 3.624, 0.254, blue, Fx.siding);
  k.front(0, 1.89, -2.826, 5.454, 2.654, white, Fx.shop + 1);
  k.box(0, 0.524, 1.119, 6.742, 0.991, 1.457, blue, Fx.siding);
  k.box(0, 1.03, 1.147, 7.021, 0.147, 1.676, wood);
  k.box(0, 3.316, -0.581, 7.416, 0.246, 6.259, roof, Fx.roof, 0.119);
  k.box(0, 3.046, 2.493, 7.47, 0.169, 0.182, white);
  for (let j = -6; j <= 6; j++) k.box(j * 0.551, 2.831, 2.458, 0.528, 0.342, 0.167, j % 2 ? cream : roof);
  for (const side of [-1, 1]) {
    for (const z of [-2.141, 2.073]) k.post(3.303 * side, 0, z, 0.137, 3.35, cream);
    lantern(k, side * 2.487, 2.584, 2.527, 0xffac54, 0.249);
  }
  k.box(0, 3.719, 1.879, 4.427, 1.59, 0.162, iron);
  k.front(0, 3.717, 1.97, 4.262, 1.461, white, Fx.sign + sign);
  k.local(0.213, 0, -0.117, Math.PI, () => person(k, seed, "serve"));
  const rng = dice(656 * seed + 381);
  for (const side of [-1, 0, 1]) {
    const x = side * 2.156;
    k.box(x, 1.123, 1.194, 1.953, 0.129, 1.01, white);
    for (let j = 0; j < 6; j++) {
      const u = x - 0.732 + 0.294 * j;
      const color = pick(rng, [0x3c6d88, 0xe78553, 0x9da69d, 0xcc6258]);
      k.oval(u, 1.231, 1.283, 0.239, 0.171, 0.613, color, Fx.chrome, 7, 4);
      k.tri([u, 1.271, 1.028], [u - 0.114, 1.207, 0.832], [u + 0.114, 1.217, 0.841], color);
      k.oval(u, 1.294, 1.451, 0.039, 0.041, 0.031, iron, Fx.paint, 5, 3);
    }
  }
}
function angler(k: Kit, seed: number) {
  person(k, seed, "stand");
  k.rod([0.19, 0.672, 0.001], [0.23, 1.115, -0.561], 0.049, wood);
  k.rod([0.23, 1.115, -0.561], [0.232, 2.787, -3.081], 0.028, iron, Fx.paint, 6, 0.017);
  k.rod([0.232, 2.787, -3.081], [0.236, 3.104, -4.776], 0.017, coral, Fx.paint, 5, 0.009);
  k.rod([0.236, 3.104, -4.776], [0.236, -1.826, -5.117], 0.006, white, Fx.paint, 3);
  k.oval(0.236, waterLevel + 0.012, -5.117, 0.134, 0.287, 0.123, coral, Fx.white, 6, 4);
  k.post(-0.571, 0.011, 0.184, 0.169, 0.344, mint, Fx.paint, 9, 0.223);
  k.post(-0.571, 0.324, 0.184, 0.222, 0.051, white);
}
function fishingPier(s: Scenery) {
  const { kit: k, city } = s;
  for (const b of [pierWalk, pierHead]) {
    k.box(b.x, b === pierWalk ? -0.238 : -0.231, b.z, b.w, 0.514, b.d, 0xb87649, Fx.deck);
    for (let z = b.z - b.d * 0.5 + 2; z < b.z + b.d * 0.5; z += 6.863) {
      for (const side of [-1, 1]) {
        const x = b.x + side * (b.w * 0.5 - 0.446);
        k.post(x, -3.536, z, 0.315, 3.579, 0x6f4d47, Fx.paint, 7);
        k.post(x, -0.622, z, 0.383, 0.367, 0x969ab2, Fx.chrome, 7);
      }
      k.box(b.x, -0.558, z, b.w, 0.278, 0.486, wood);
    }
  }
  dockSign(s, -563, 670.587, 9.47, 13);
  for (const side of [-1, 1]) {
    const x = -563 + 6.731 * side;
    city.solid(x, 687, 0.345, 38, 1.18, 0);
    for (let i = 0; i < 10; i++) {
      k.post(x, -0.387, 666.92 + 4.122 * i, 0.119, 1.638, wood, Fx.paint, 6);
    }
    for (const y of [0.48, 1.067]) k.box(x, y, 686.5, 0.121, 0.13, 39.57, cream);
    for (let i = 0; i < 7; i++) {
      const z = 676 + 12 * i;
      const x = -563 + side * 5.94;
      k.post(x, 0, z, 0.115, 4.947, blue, Fx.paint, 7);
      k.post(x, 4.877, z, 0.265, 0.643, 0xffcb83, Fx.lamp, 9);
      k.post(x, 5.514, z, 0.3, 0.386, blue, Fx.paint, 9, 0.046);
      city.solid(x, z, 0.229, 0.23, 5.403, 0);
      s.view.lamps.lamp(x, z, 10.267, 0xffbd77, 0.853);
      if (i === 6) continue;
      if (i % 2 === 0) {
        const bx = -563 + side * 5.324;
        bench(k, bx, 0.03, z + 5.65, (-side * Math.PI) / 2);
        city.solid(bx, z + 5.65, 0.784, 2.32, 1.148, 0);
      }
      for (let j = 0; j < 10; j++) {
        const chord = (n: number): V => [x, 4.857 - 1.012 * Math.sin((n * Math.PI) / 10), z + n * 1.2];
        const v = chord(j);
        k.rod(v, chord(j + 1), 0.02, iron, Fx.wire, 4, 0.02, false);
        if (j > 0) k.post(x, v[1] - 0.226, v[2], 0.071, 0.223, j % 3 ? 0xffb65e : 0x82ffdd, Fx.lamp, 6, 0.026);
      }
    }
    for (let i = 0; i < 2; i++) {
      const xx = -563 + side * 18.56,
        zz = 759.3 + i * 10;
      k.local(xx, 0, zz, (-side * Math.PI) / 2, () =>
        market(
          k,
          302 + i + side,
          [blue, coral, mint, 0xa23646][i + (side > 0 ? 2 : 0)],
          i === 0 ? 7 : side < 0 ? 11 : 3,
        ),
      );
      city.solid(xx, zz, 5.974, 6.931, 3.952, 0);
      s.view.lamps.lamp(xx - 3.16 * side, zz, 9.778, 0xffbd6c, 0.886);
    }
    k.local(-563 + side * 10.86, 0.031, 776.693, Math.PI, () => angler(k, side * 97 + 682));
    k.local(-563 + side * 5.95, 0.028, 729.17, (-side * Math.PI) / 2, () => angler(k, 653 + 19 * side));
    vending(k, -563 + side * 9.64, 0.022, 753.149, 0, side === 1);
    city.solid(-563 + side * 9.64, 753.149, 1.33, 0.858, 2.132, 0);
  }
  s.flush(542);
}
function rotor(k: Kit) {
  k.rod([0, 0, -2], [0, 0, 2.088], 1.951, white, Fx.white, 14, 1.449);
  k.rod([0, 0, 2.088], [0, 0, 4.289], 1.449, cream, Fx.white, 14, 0.148);
  for (let i = 0; i < 3; i++) {
    const a = (TAU * i) / 3;
    const at = (r: number, dx: number, z: number): V => [
      r * Math.sin(a) + dx * Math.cos(a),
      r * Math.cos(a) - dx * Math.sin(a),
      z,
    ];
    k.rod(at(1, 0, 0), at(5, 0, 0), 0.673, white, Fx.paint, 9);
    const sections = [
      [4.2, -0.6, 0.6, 0],
      [9.6, -1.574, 1.211, 0.021],
      [25.817, -0.517, 1.243, 0.48],
      [32.163, 0.074, 1.137, 0.841],
      [34.65, 0.316, 1.113, 0.963],
      [36.839, 0.626, 0.944, 1.287],
    ];
    let prev: V[] = [];
    for (let j = 0; j < sections.length; j++) {
      const [r, x, w, z] = sections[j],
        d = 0.477 * (1 - r / 40);
      const path = [
        at(r, x, z - 0.051),
        at(r, (x + w) * 0.5, z + d),
        at(r, w, z + 0.109),
        at(r, x + 0.31 * (w - x), z - d),
      ];
      if (j > 0) {
        for (let h = 0; h < 4; h++) {
          const next = (h + 1) % 4;
          k.quad(prev[h], prev[next], path[next], path[h], j === 4 ? coral : white, Fx.white);
          k.quad(prev[h], path[h], path[next], prev[next], j === 4 ? coral : white, Fx.white);
        }
      }
      prev = path;
    }
  }
}
function windFarm(s: Scenery) {
  const { kit: k } = s;
  const moving = turbines.map(({ x, z }, i) => {
    const y = i === 1 ? 69 : 61;
    const yaw = 2.566;
    for (let j = -4; j <= 4; j++) {
      const width = j * 9.22;
      s.airspace.reserve(
        x + Math.cos(yaw) * width + Math.sin(yaw) * 7,
        z - Math.sin(yaw) * width + Math.cos(yaw) * 7,
        y + Math.sqrt(37 ** 2 - width ** 2),
      );
    }
    k.post(x, -4.651, z, 5.1, 8.354, 0xdba441, Fx.stone, 18, 4);
    k.post(x, 2.851, z, 5.345, 0.857, 0x5a6276, Fx.chrome, 20);
    k.post(x, 3.609, z, 3.066, y - 3.573, white, Fx.white, 16, 1.282);
    k.post(x, 4.374, z, 3.14, 5.342, 0xefab42, Fx.white, 16, 2.998);
    for (let h = 0; h < 23; h++) {
      const edge = (i: number): V => [
        x + 5.142 * Math.cos((TAU * i) / 23),
        4.927,
        z + 5.142 * Math.sin((TAU * i) / 23),
      ];
      const t = edge(h);
      k.rod([t[0], 3.689, t[2]], t, 0.064, iron, Fx.paint, 4);
      k.rod(t, edge(h + 1), 0.064, cream, Fx.paint, 4, 0.064, false);
      if (h % 6 === 0) k.post(t[0], 4.926, t[2], 0.117, 0.273, coral, Fx.lamp);
    }
    k.local(x, y, z, yaw, () => {
      k.oval(0, 0, 0, 4.633, 4.478, 10.81, white, Fx.white, 12, 7, 0, 0, 0, 0.517);
      k.box(0, 0.211, -3.783, 4.618, 1.02, 0.713, mint);
      k.post(0, 2, -2.86, 0.221, 0.524, 0xff3f2e, Fx.neon);
    });
    const blades = new Kit();
    rotor(blades);
    const mesh = s.view.mesh(blades);
    mesh.rotation.order = "YXZ";
    mesh.rotation.y = yaw;
    mesh.position.set(x + Math.sin(yaw) * 6.65, y, z + Math.cos(yaw) * 6.65);
    return mesh;
  });
  s.flush();
  return (time: number) =>
    moving.forEach((mesh, index) => {
      mesh.rotation.z = index * 0.718 - time * (0.641 + index * 0.022);
    });
}
function promenade(s: Scenery) {
  const { city, kit: k } = s;
  dockSign(s, 799, 639.413, 10.17, 14);
  k.flat(799, 0.013, 646.417, 65.91, 22.87, 0x9f735a, Fx.deck);
  for (const side of [-1, 1]) {
    const x = 799 + side * 18.94,
      z = 646.31;
    k.local(x, 0, z, Math.PI, () => {
      k.box(0, 2.882, 0, 14.223, 5.773, 8.692, side > 0 ? mint : coral, Fx.siding);
      k.box(0, 5.792, 0, 15.2, 0.523, 9.83, white);
      k.box(0, 6.391, 0, 4.711, 1.121, 2.39, iron);
      for (const angle of [0, Math.PI]) {
        k.local(0, 0, 0, angle, () => {
          k.box(0, 2.143, 4.412, 12.34, 3.717, 0.203, iron);
          k.front(0, 2.134, 4.526, 12.13, 3.478, cream, Fx.shop + (side > 0 ? 5 : 1));
          for (let i = -2; i <= 2; i++) k.box(i * 2.077, 1.994, 4.569, 0.072, 4.163, 0.084, white);
          k.box(0, 4.033, 5.132, 13.548, 0.154, 1.78, cream, Fx.roof, 0.15);
          k.front(0, 4.882, 4.377, 6.726, 1.348, white, side > 0 ? Fx.sign : Fx.sign + 33);
          k.box(0, 3.916, 5.847, 13.584, 0.239, 0.174, 0xffc982, Fx.lamp);
        });
      }
    });
    city.solid(x, z, 14.41, 9.11, 5.98);
    s.view.lamps.lamp(x, 641.2, 15.48, 0xffce89, 0.828);
    bench(k, x, 0.013, 653.39);
    city.solid(x, 653.39, 2.366, 0.796, 1.046);
    vending(k, x - side * 7.935, 0, 644.598, Math.PI, true);
    city.solid(x - side * 7.935, 644.598, 1.337, 0.891, 2.104);
    for (let i = 0; i < 5; i++) {
      const px = 799 + side * (5.641 + i * 6.234);
      k.post(px, 0, 656.94, 0.092, 3.687, blue);
      k.post(px, 3.687, 656.94, 0.254, 0.592, 0xffcd81, Fx.lamp);
      k.post(px, 4.278, 656.94, 0.277, 0.233, iron, Fx.paint, 8, 0.033);
      city.solid(px, 656.94, 0.207, 0.221, 3.741);
    }
    for (let i = 0; i < 4; i++) {
      const xx = 799 + side * (27.573 + i * 1.122);
      k.local(xx, 0, 646, 0.127, () => {
        k.oval(
          0,
          1.509,
          0,
          0.86,
          3.57,
          0.231,
          [0xf65f31, 0xffda5f, 0x5bdbe2, 0xe24739][i],
          Fx.white,
          9,
          7,
          0,
          0,
          -0.103,
        );
        k.box(0, 1.509, 0.019, 0.076, 3.429, 0.254, cream, Fx.paint, 0, 0, -0.103);
        k.box(0, 0.647, 0.211, 0.093, 0.394, 0.263, iron);
      });
    }
    city.solid(799 + side * 29.156, 646, 4.511, 0.939, 3.381);
    k.local(799 + side * 8, 0.014, 651, 0.823 + side, () => person(k, 5127 + side, "stand"));
  }
  s.flush(494);
}
export function coast(s: Scenery) {
  fishingPier(s);
  promenade(s);
  return windFarm(s);
}
