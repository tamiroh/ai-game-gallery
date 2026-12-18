import { Fx, type Kit, type V } from "./kit";
import { Grounds } from "./grounds";
import { type Scenery } from "./scenery";
import { peacockPool } from "./iris-cycle";
import { irisJets } from "./iris-jets";
import { peacock } from "./peacock";
import { TAU } from "./map";

const { sin, cos } = Math;
const midnight = 0x102b48,
  sea = 0x1a7373,
  mint = 0x60f9dd,
  brass = 0xe5a452,
  ivory = 0xffe6b8;
const radius = 10.462;
function basin(k: Kit) {
  k.post(0, -0.207, 0, 14.926, 0.231, 0x9fb6af, Fx.marble, 96);
  k.post(0, -0.127, 0, 13.973, 0.155, sea, Fx.marble, 96);
  k.post(0, -0.117, 0, 13.724, 0.15, brass, Fx.chrome, 96);
  k.post(0, -0.106, 0, 13.617, 0.145, 0xb5b199, Fx.tile, 96);
  k.post(0, 0.014, 0, radius, 0.239, midnight, Fx.marble, 96);
  k.post(0, 0.231, 0, radius - 0.073, 0.062, brass, Fx.chrome, 96);
  k.post(0, 0.276, 0, radius - 0.169, 0.198, sea, Fx.marble, 96);
  k.post(0, 0.448, 0, radius - 0.247, 0.087, 0x157488, Fx.pool, 96);
  for (let j = 0; j < 96; j++) {
    const point = (r: number, y: number, i = 0): V => [r * sin((TAU * (j + i)) / 96), y, r * cos((TAU * (j + i)) / 96)];
    const r = radius - 0.687,
      u = radius - 0.16;
    k.quad(point(r, 0.423), point(r, 0.719), point(r, 0.719, 1), point(r, 0.423, 1), sea, Fx.marble);
    k.quad(
      point(r, 0.719),
      point(u, 0.719),
      point(u, 0.719, 1),
      point(r, 0.719, 1),
      j % 3 ? 0xf7ddb3 : 0xa4dad4,
      Fx.marble,
    );
    k.quad(point(u, 0.456), point(u, 0.456, 1), point(u, 0.719, 1), point(u, 0.719), midnight, Fx.marble);
    k.rod(point(u, 0.546), point(u, 0.546, 1), 0.031, mint, Fx.lamp, 4, 0.031, false);
    k.rod(point(u, 0.695), point(u, 0.695, 1), 0.035, brass, Fx.chrome, 4, 0.035, false);
    k.local(0, 0, 0, (TAU * j) / 96, () => {
      if (j % 3 === 0) k.flat(0, 0.084, 11.974, 0.113, 2.757, sea, Fx.marble);
      k.flat(0, 0.068, 14.477, j % 3 ? 0.053 : 0.184, 0.76, ivory, Fx.lamp);
    });
  }
  k.post(0, 0.516, 0, 2.999, 0.149, midnight, Fx.marble, 48, 2.638);
  k.post(0, 0.659, 0, 2.659, 0.089, mint, Fx.lamp, 48);
  k.post(0, 0.746, 0, 2.723, 0.155, sea, Fx.marble, 48, 2.437);
  k.post(0, 0.887, 0, 2.458, 0.108, brass, Fx.chrome, 48);
  k.post(0, 0.994, 0, 2.337, 0.029, midnight, Fx.marble, 48);
  k.post(0, 1.014, -0.729, 0.53, 1.684, midnight, Fx.chrome, 12, 0.374);
  for (const d of [-1, 1]) k.rod([0, 2.657, -0.684], [d * 0.489, 2.992, -1.192], 0.163, brass, Fx.chrome, 10);
}
export function irisPool(s: Scenery) {
  const g = new Grounds(s, peacockPool.x, peacockPool.z);
  g.draw(basin);
  for (let i = 0; i < 12; i++) {
    const a = ((i + 0.5) * Math.PI) / 24;
    g.solid(0, 0, 2 * radius * sin(a), 2 * radius * cos(a), 0.729);
  }
  g.solid(0, 0, 4.081, 5.473, 7.21);
  for (let j = 0; j < 8; j++) {
    const a = (TAU * j) / 8;
    g.lamp(6.41 * sin(a), 6.41 * cos(a), 7.272, j % 2 ? 0x55bfff : mint, 0.481);
  }
  court(g);
  const animate = peacock(g),
    jets = irisJets(g);
  g.finish(419);
  return (time: number) => {
    animate(time);
    jets(time);
  };
}

function court(g: Grounds) {
  for (const d of [-1, 1]) {
    const x = d * 16.536,
      yaw = (-d * Math.PI) / 2;
    for (const e of [-1, 1]) {
      const z = e * 8.361;
      g.tree(x, z + e * 1.817, 8.944, e > 0 ? 4 : 6);
      g.planter(x, z, 2.637, 8.353, midnight, true);
      g.seat(x - 1.947 * d, z - 1.024 * e, yaw);
      if (d === e) g.sitter(x - 1.947 * d, z - 1.024 * e, yaw);
      g.post(x, z - e * 5.411, midnight, ivory, 4.49);
      g.draw((k) => {
        k.box(x, 0.316, z, 2.662, 0.072, 8.374, brass, Fx.chrome);
        k.box(x, 0.113, z, 2.661, 0.054, 8.36, mint, Fx.lamp);
        k.flat(d * 11.287, 0.018, e * 16.664, 6.241, 0.471, sea, Fx.marble);
        k.flat(d * 11.287, 0.045, e * 16.664, 6.244, 0.108, brass, Fx.chrome);
      });
    }
    g.s.city.promenade(g.x + x + d * 3.425, g.z - 23.43, g.x + x + d * 3.425, g.z + 22.965, 2.891, 1.32);
    g.s.city.promenade(g.x - 25.764, g.z + 17.561 * d, g.x + 20.47, g.z + 17.561 * d, 3.389, 1.32);
  }
  g.guest(-8.344, 9.494, -0.736, 0.039, "camera");
  g.guest(-9.469, 9.186, -0.831, 0.041, "admire");
  g.guest(5.886, -11.254, 2.671, 0.051, "camera");
  g.guest(10.735, 6.196, 0.936, 0.042);
  g.guest(9.887, 7.174, 0.801, 0.042, "admire");
}
