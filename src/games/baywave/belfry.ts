import { bonsho } from "./bell";
import { Kit, Fx, type V } from "./kit";
import { TAU } from "./map";
import { baluster } from "./mizu";
import { lantern, type Scenery } from "./scenery";
import { brackets, crest, pillar, upturned, plate, wood, darkRed, night } from "./temple-craft";
import type { Simulation } from "./simulation";
const { PI, sin, cos } = Math;
const verdigris = 0x537665,
  copper = 0xa37c44,
  bronze = 0x897141,
  shadow = 0x22222c;
function bell(k: Kit) {
  const contour = [
    [0.712, 1.545],
    [0.79, 1.608],
    [0.912, 1.597],
    [0.972, 1.545],
    [1.311, 1.447],
    [1.682, 1.413],
    [2.464, 1.341],
    [3.483, 1.242],
    [3.774, 1.183],
    [3.916, 1.071],
    [3.998, 0.838],
    [4.024, 0.566],
    [4.073, 0.417],
  ];
  for (let j = 0; j < contour.length - 1; j++) {
    const [y, r] = contour[j],
      [v, l] = contour[j + 1];
    k.sheet(
      44,
      1,
      (a, b) => [sin(a * TAU) * (b ? l : r), b ? v : y, cos(a * TAU) * (b ? l : r)],
      () => (j < 3 || j > 9 ? bronze : verdigris),
      Fx.bronze,
      1,
    );
    if (j < 4)
      k.sheet(
        44,
        1,
        (a, b) => [sin(-a * TAU) * (b ? l - 0.17 : r - 0.17), b ? v : y, cos(-a * TAU) * (b ? l - 0.17 : r - 0.17)],
        () => shadow,
        Fx.bronze,
        1,
      );
  }
  k.post(0, 1.937, 0, 1.263, 0.011, night, Fx.paint, 34);
  k.post(0, 3.959, 0, 0.572, 0.164, bronze, Fx.bronze, 19, 0.231);
  k.sheet(
    44,
    1,
    (a, b) => [sin(a * TAU) * (b ? 1.374 : 1.545), 0.712, cos(a * TAU) * (b ? 1.374 : 1.545)],
    () => copper,
    Fx.bronze,
    2,
  );
  for (const [h, r] of [
    [0.823, 1.61],
    [1.104, 1.517],
    [1.22, 1.488],
    [2.342, 1.376],
    [2.457, 1.373],
    [3.687, 1.23],
    [3.796, 1.202],
    [3.978, 0.861],
  ]) {
    k.sheet(
      48,
      6,
      (u, v) => {
        const w = r + 0.045 * cos(v * TAU);
        return [w * sin(TAU * u), h + 0.049 * sin(TAU * v), w * cos(TAU * u)];
      },
      () => copper,
      Fx.bronze,
      1,
    );
  }
  for (let i = 0; i < 8; i++) {
    k.local(0, 0, 0, i * PI * 0.25, () => {
      for (const d of [-1, 1]) {
        const x = d * 0.099;
        k.rod([x, 1.186, 1.471], [x, 3.72, 1.221], 0.036, copper, Fx.bronze, 6);
      }
      if (i % 2 === 0) {
        k.rod([0, 1.707, 1.352], [0, 1.707, 1.488], 0.367, bronze, Fx.bronze, 18);
        k.ring(0, 1.707, 1.49, 0.341, 0.034, plate, Fx.bronze);
        crest(k, 0, 1.707, 1.484, 0.307, 0xc1985b);
      } else {
        k.rod([0, 1.987, 1.381], [0, 1.987, 1.436], 0.217, bronze, Fx.bronze, 15);
        k.ring(0, 1.987, 1.436, 0.166, 0.036, copper, Fx.bronze, 12);
      }
      for (let j = 0; j < 4; j++)
        for (let n = 0; n < 4; n++) {
          const a = 0.185 + n * 0.143,
            h = 2.64 + 0.266 * j,
            r = 1.359 - 0.027 * j;
          k.oval(sin(a) * r, h, cos(a) * r, 0.139, 0.141, 0.159, j === 3 ? copper : bronze, Fx.bronze, 8, 5);
        }
      for (let j = 0; j < 6; j++) {
        const a = 0.193 + j * 0.092;
        k.oval(
          sin(a) * 1.426,
          1.654,
          cos(a) * 1.426,
          0.091,
          0.549,
          0.1,
          bronze,
          Fx.bronze,
          6,
          5,
          0.083,
          a,
          (j - 2.5) * 0.084,
        );
      }
    });
  }
  for (const d of [-1, 1]) {
    k.local(0.164 * d, 4.229, 0, d * PI * 0.5, () => {
      k.ring(0, 0.17, 0, 0.381, 0.119, bronze, Fx.bronze);
      k.rod([0, 0.271, 0], [0.44, -0.173, 0.0], 0.129, verdigris, Fx.bronze, 8);
      k.oval(0.424, -0.113, 0, 0.467, 0.374, 0.411, bronze, Fx.bronze, 7, 5);
      k.post(0, 0.483, 0, 0.087, 0.742, night);
    });
  }
}
const pivot = 5.008,
  drop = pivot - 1.692,
  back = 1.587,
  length = 3.35;
function pendulum(s: Scenery) {
  const k = new Kit();
  k.rod([0, 0, 0], [0, 0, length], 0.233, 0x894b25, Fx.bark, 16, 0.239);
  k.rod([0, 0, -0.019], [0, 0, 0.021], 0.21, 0x59372a, Fx.deck, 17);
  k.rod([0, 0, length], [0, 0, length + 0.013], 0.219, 0xcc9155, Fx.deck, 18);
  for (const d of [0, length - 0.073]) {
    k.rod([0, 0, d], [0, 0, d + 0.066], 0.255, copper, Fx.bronze, 15);
  }
  const gear = [0.406, length - 0.412];
  for (const z of gear) {
    k.rod([0, 0, z - 0.146], [0, 0, z + 0.146], 0.269, 0x3e2e2d, Fx.paint, 16);
    for (let j = -3; j <= 3; j++) k.ring(0, 0, z + j * 0.042, 0.261, 0.025, 0xbd884b, Fx.deck, 12);
    k.post(0, 0.183, z, 0.043, 0.261, copper, Fx.bronze, 6);
  }
  for (const a of [-1, 1]) {
    k.rod([0, 0, length - 1.093], [0, -0.723, length - 0.974 + a * 0.161], 0.039, 0xead29b, Fx.paint, 6);
  }
  k.rod([0, -0.73, length - 1.126], [0, -0.73, length - 0.821], 0.049, wood, Fx.deck, 7);
  const log = s.view.mesh(k);
  const ropes = gear.map((z) => {
    k.post(0, -drop, 0, 0.041, drop, 0xb3874b, Fx.deck, 8);
    k.post(0, -0.269, 0, 0.067, 0.247, wood, Fx.deck, 8);
    const mesh = s.view.mesh(k);
    mesh.position.set(bonsho.x, bonsho.y + pivot, bonsho.z + back + z);
    return mesh;
  });
  return (angle: number) => {
    for (const rope of ropes) rope.rotation.x = -angle;
    log.position.set(bonsho.x, bonsho.y + pivot - drop * cos(angle), bonsho.z + back + drop * sin(angle));
  };
}
function room(s: Scenery) {
  const k = s.kit,
    { x, y, z } = bonsho;
  k.local(x, y, z, 0, () => {
    k.box(0, -0.371, 1.147, 13.371, 0.719, 14.633, wood, Fx.deck);
    k.flat(0, 0.009, 1.149, 13.279, 14.506, 0xa47349, Fx.deck);
    for (const d of [-1, 1]) {
      const u = d * 4.497;
      for (const a of [-1, 1]) {
        const v = 1.197 + a * 5.235;
        pillar(k, u, v, 0, 5.233, 0.433, wood);
        brackets(k, u, 5.266, v, 2.281, 1.009, 2.218, darkRed);
        k.rod([u, 3.21, v], [u - d * 1.581, 5.213, v], 0.134, wood, Fx.deck, 8);
        k.rod([u, 3.21, v], [u, 5.213, v - 1.436 * a], 0.134, wood, Fx.deck, 8);
        lantern(k, u * 0.792, 3.683, v, 0xff9933, 0.493);
        k.post(u * 0.792, 4.116, v, 0.033, 1.412, night, Fx.paint, 6);
        s.city.solid(x + u, z + v, 0.983, 1.004, 5.893);
      }
      k.box(0, 5.292, 1.197 + d * 5.235, 10.333, 0.446, 0.457, wood);
      k.box(u, 5.423, 1.197, 0.466, 0.521, 12.247, wood);
      k.box(d * 0.363, 5.421, 1.197, 0.441, 0.651, 12.271, wood);
      k.box(0, 5.117, back + (d === -1 ? 0.391 : length - 0.412), 1.342, 0.224, 0.171, copper, Fx.bronze);
    }
    k.box(0, 5.71, 0, 10.412, 0.549, 1.62, wood);
    k.box(0, 6.201, 1.146, 11.579, 0.249, 12.77, wood);
    k.local(0, 0, 1.147, PI * 0.5, () => upturned(k, 15.817, 13.791, 6.731, 3.176, 0x365353));
    bell(k);
  });
  s.city.solid(x, z, 3.171, 3.173, 4.87);
  s.city.solid(x, z + 4.1, 0.771, 5.61, 2.31);
  s.city.footprints.push({ x, z: z + 1.143, w: 12, d: 14 });
  s.flush(721);
}
function deck(s: Scenery) {
  const k = s.kit;
  const b = bonsho.y - 0.02;
  k.box(3004.817, b - 0.722, -960, 34.431, 1.34, 50.031, wood);
  k.flat(3004.821, b, -960, 34.437, 50.033, 0x915738, Fx.deck);
  for (let i = 0; i < 10; i++) {
    const z = -984.763 + i * 5.51;
    for (let j = 0; j < 5; j++) {
      const x = 2988.726 + j * 7.69;
      k.box(x, b - 21, z, 0.597, 41.814, 0.643, wood);
      k.box(x, b - 1, z, 7.61, 0.622, 0.613, wood);
      for (let m = 0; m < 5; m++) {
        const y = b - 2.371 - m * 7;
        k.box(x, y, z, 0.738, 0.171, 0.759, darkRed);
        if (j === 0 && i > 0) {
          k.box(x, y, z - 2.752, 0.412, 0.438, 5.817, wood);
          k.rod([x, y, z], [x, y - 6.959, z - 5.514], 0.291, wood, Fx.deck, 6);
        }
      }
    }
  }
  const rail = (a: number, c: number, u: number, v: number, n: number) => {
    const at = (i: number, h: number): V => [a + ((u - a) * i) / n, b + h, c + ((v - c) * i) / n];
    for (let j = 0; j <= n; j++) {
      const [x, , z] = at(j, 0);
      baluster(k, x, b, z, 1.093, j % 4 === 0, darkRed);
    }
    for (const h of [0.18, 0.729, 1.076])
      k.rod(at(0, h), at(n, h), h > 1 ? 0.104 : 0.081, h > 1 ? night : darkRed, Fx.paint, 7);
    s.city.solid((u + a) * 0.5, (c + v) * 0.5, Math.abs(u - a) + 0.221, Math.abs(v - c) + 0.221, 5, b - 3);
  };
  rail(2987.972, -984.717, 2987.972, -935.281, 47);
  rail(2987.972, -984.717, 3021.476, -984.717, 31);
  rail(2987.972, -935.281, 3016.713, -935.281, 27);
  s.flush(584);
}
export function belfry(s: Scenery) {
  deck(s);
  room(s);
  const strike = pendulum(s);
  return (sim: Simulation) => strike(sim.trip === "temple" ? sim.bell.angle : 0.044);
}
