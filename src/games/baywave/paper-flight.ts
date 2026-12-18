import * as T from "three";
import { Grounds } from "./grounds";
import { Fx, Kit, tone, type V } from "./kit";
import { TAU } from "./map";

const gold = 0xf6b03a,
  teal = 0x0f6d7d,
  rose = 0xed423c,
  paper = 0xfff5cd,
  ink = 0x293954;
const { PI, sin, cos } = Math;
const colors = [rose, paper, gold, 0x50dfc1, 0xff7372, paper];
export function crane(k: Kit, size: number, c: number, wings: number) {
  const p = (x: number, y: number, z: number): V => [size * x, size * y, size * z];
  const fold = (a: V, b: V, e: V, f: number) => {
    k.tri(a, b, e, tone(c, f), Fx.washi);
    k.tri(a, e, b, tone(c, 0.917 * f), Fx.washi);
  };
  const front = p(0, 0.024, -0.474),
    tail = p(0, -0.019, 0.431),
    hump = p(0, 0.456, 0.031),
    keel = p(0, -0.137, 0);
  const peak = p(0, 0.88, -0.863),
    snout = p(0, 0.61, -1.281),
    tip = p(0, 0.754, 1.409);
  for (const s of [-1, 1]) {
    const flank = p(0.319 * s, 0.09, 0.024),
      chest = p(0.119 * s, 0.13, -0.271);
    const neck = p(0.036 * s, 0.766, -0.737),
      pin = p(0.155 * s, 0.081, 0.317);
    const shoulder = p(0.442 * s, 0.148, -0.216),
      wing = p(1.523 * s, wings, 0.472),
      elbow = p(0.439 * s, -0.021, 0.43);
    fold(front, chest, keel, 0.662);
    fold(chest, flank, keel, 0.774);
    fold(flank, pin, keel, 0.819);
    fold(pin, tail, keel, 0.66);
    fold(chest, hump, flank, 1.012);
    fold(pin, flank, hump, 0.869);
    fold(front, hump, chest, 0.788);
    fold(tail, pin, hump, 0.677);
    fold(flank, shoulder, chest, 0.98);
    fold(pin, elbow, flank, 0.943);
    fold(shoulder, flank, wing, 1.083);
    fold(elbow, wing, flank, 0.867);
    fold(chest, shoulder, wing, 0.888);
    fold(pin, wing, elbow, 1.063);
    fold(front, neck, chest, 1.071);
    fold(peak, neck, front, 0.844);
    fold(peak, snout, neck, 0.957);
    fold(tail, pin, tip, 1.108);
    fold(tip, hump, pin, 0.941);
    for (const [a, b] of [
      [flank, wing],
      [peak, snout],
      [neck, chest],
      [pin, tip],
    ]) {
      k.rod(a, b, 0.0042 * size, paper, Fx.paint, 4, 0.0019 * size, false);
    }
  }
}

export function foldedMonument(g: Grounds, x: number, z: number, angle: number, size: number, c: number) {
  const foot = size * 0.703;
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      k.post(0, 0, 0, foot, 0.33, 0xcbb59f, Fx.marble, 22, foot * 0.956);
      k.post(0, 0.297, 0, foot * 0.784, 0.741, jade, Fx.marble, 22, foot * 0.684);
      k.post(0, 0.994, 0, foot * 0.717, 0.212, gold, Fx.chrome, 22, foot * 0.682);
      k.post(0, 1.148, 0, foot * 0.696, 0.107, paper, Fx.lamp, 22, foot * 0.683);
      k.post(0, 1.253, 0, foot * 0.61, size * 0.417, ink, Fx.bronze, 9, 0.167);
      k.local(0, 1.261 + size * 0.437, 0, 0, () => crane(k, size, c, 1.176));
    }),
  );
  g.solid(x, z, foot * 1.783, foot * 1.783, 1.311 + size);
  g.lamp(x, z, foot + 8.06, 0xffcb6c, 0.754);
}

const jade = 0x11645b;
function canopy(g: Grounds) {
  for (const d of [-1, 1])
    for (const side of [-1, 1]) {
      const x = d * 9.671,
        z = side * 9.671;
      g.draw((k) => {
        const foot: V = [x, 1.274, z],
          mid: V = [x * 0.943, 10.431, z * 0.943],
          crown: V = [0, 14.618, 0];
        k.post(x, 0, z, 1.286, 0.421, 0xce977b, Fx.stone, 12, 1.037);
        k.post(x, 0.419, z, 0.881, 1.216, jade, Fx.panel, 12, 0.595);
        k.post(x, 1.592, z, 0.677, 0.173, gold, Fx.chrome, 12);
        k.rod(foot, mid, 0.243, teal, Fx.panel, 10, 0.147);
        k.rod(mid, crown, 0.167, teal, Fx.panel, 9, 0.117);
        k.rod([x * 0.956, 8.056, z * 0.956], crown, 0.053, gold, Fx.chrome, 6);
        if (d > 0) k.rod(mid, [x * -0.943, 10.431, z * 0.943], 0.043, ink, Fx.chrome, 5, 0.043, false);
        if (side > 0) k.rod(mid, [x * 0.943, 10.431, z * -0.943], 0.041, ink, Fx.chrome, 5, 0.041, false);
        k.oval(...mid, 0.641, 0.671, 0.641, gold, Fx.lamp);
      });
      g.solid(x, z, 1.944, 1.944, 10.677);
      g.lamp(x, z, 9.04, 0xffac54, 0.824);
    }
}

export function paperFlight(g: Grounds) {
  canopy(g);
  g.draw((k) => {
    k.post(0, 13.282, 0, 0.083, 1.573, gold, Fx.chrome);
    k.post(0, 12.698, 0, 0.324, 0.842, jade, Fx.chrome, 10);
    k.oval(0, 12.674, 0, 0.482, 0.479, 0.483, 0xffbd6e, Fx.lamp);
  });
  const tree = new T.Group(),
    ring = new Kit();
  tree.position.set(g.x, 12.63, g.z);
  g.s.view.scene.add(tree);
  const orbits = [2.721, 6.46].map((r, layer) => {
    const at = (j: number): V => [sin((TAU * j) / 48) * r, 0, cos((TAU * j) / 48) * r];
    const drop = layer * 1.403;
    for (let i = 0; i < 48; i++) {
      ring.rod(at(i), at(i + 1), 0.033, gold, Fx.chrome, 5, 0.033, false);
      if (i % 12 === 0) ring.rod([0, drop, 0], at(i), 0.051, teal, Fx.chrome, 6);
    }
    const count = layer ? 13 : 6;
    for (let j = 0; j < count; j++) {
      const a = (TAU * j) / count;
      const x = r * sin(a),
        z = r * cos(a),
        y = -3.316 + sin(j * 1.821) * 1.374 + cos(j * 0.471) * 0.493;
      ring.rod([x, 0, z], [x, y, z], 0.012, 0xcdbba6, Fx.chrome, 4);
      ring.oval(x, y + 1.01, z, 0.153, 0.153, 0.153, 0xffbf55, Fx.lamp);
      ring.local(x, y, z, a + (layer ? 1 : -1) * PI * 0.5, () =>
        crane(ring, 0.724 + 0.303 * cos(j * 3.1), colors[(j + layer) % colors.length], 0.613 + 0.442 * sin(j * 2.419)),
      );
    }
    const circle = g.s.view.mesh(ring, tree);
    circle.position.y = -drop;
    return circle;
  });
  g.lamp(0, 0, 14.226, 0xffe5a3, 0.756);
  return (t: number) => {
    const p = g.s.view.camera.position;
    tree.visible = (p.x - g.x) ** 2 + (p.z - g.z) ** 2 < 252 ** 2;
    if (tree.visible) {
      orbits[0].rotation.y = 0.181 * t + 0.074 * sin(0.258 * t);
      orbits[1].rotation.y = -0.092 * t;
    }
  };
}
