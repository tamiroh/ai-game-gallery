import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { TAU } from "./map";
import type { Scenery } from "./scenery";

const red = 0xe33637,
  blue = 0x1455ad,
  green = 0x23a888,
  gold = 0xffbe2b,
  cream = 0xffedcc,
  navy = 0x243255;
const { sin, cos, PI } = Math;
function star(k: Kit, x: number, y: number, z: number, r: number, c: number) {
  const at = (i: number): V => {
    const a = (i * TAU) / 10,
      s = i % 2 ? r * 0.457 : r;
    return [x + s * sin(a), y + s * cos(a), z];
  };
  for (let i = 0; i < 10; i++) k.tri([x, y, z], at(i + 1), at(i), c, Fx.lamp);
}
function tower(k: Kit) {
  k.post(0, 2.997, 0, 1.391, 0.276, blue, Fx.lacquer, 24);
  k.post(0, 3.268, 0, 1.292, 1.651, cream, Fx.paint, 24);
  k.post(0, 4.836, 0, 1.337, 0.156, gold, Fx.chrome, 24);
  k.post(0, 4.975, 0, 1.329, 1.613, red, Fx.lacquer, 24, 0.218);
  k.oval(0, 6.556, 0, 0.454, 0.421, 0.454, red, Fx.lacquer, 12, 8);
  k.post(0, 6.49, 0, 0.033, 1.173, navy);
  k.oval(0, 7.652, 0, 0.163, 0.182, 0.163, gold, Fx.chrome, 8, 5);
  const a: V = [0, 7.544, 0],
    b: V = [0, 6.863, 0],
    c: V = [1.383, 7.192, 0];
  k.tri(a, b, c, gold, Fx.flag);
  k.tri(b, a, c, gold, Fx.flag);
  for (let i = 0; i < 4; i++) {
    k.local(0, 0, 0, (i * PI) / 2, () => {
      k.rod([0, 4.081, 1.126], [0, 4.081, 1.321], 0.63, blue, Fx.lacquer, 18);
      k.rod([0, 4.081, 1.32], [0, 4.081, 1.416], 0.521, gold, Fx.chrome, 18);
      k.rod([0, 4.081, 1.416], [0, 4.081, 1.465], 0.443, navy, Fx.glass, 18);
      star(k, 0, 4.081, 1.476, 0.352, cream);
      for (let j = 0; j < 8; j++)
        k.oval(
          0.583 * sin((TAU * j) / 8),
          4.081 + 0.583 * cos((TAU * j) / 8),
          1.319,
          0.069,
          0.069,
          0.056,
          gold,
          Fx.chrome,
          6,
          4,
        );
    });
  }
  k.post(0, 1.963, 0, 1.397, 0.233, red, Fx.lacquer, 18);
  k.post(0, 1.836, 0, 1.332, 0.127, gold, Fx.lacquer, 18);
  for (const d of [-1, 1]) {
    k.local(0, 0, 0, (d * PI) / 2, () => {
      for (const m of [-1, 1]) {
        k.post(m * 0.836, 0.01, 0.922, 0.118, 3.191, blue, Fx.lacquer);
        k.tri([m * 0.202, 2.716, 1.105], [m * 0.202, 1.232, 2.241], [m * 0.202, 0.093, 2.222], red);
        k.tri([m * 0.202, 2.716, 1.105], [m * 0.202, 0.093, 2.222], [m * 0.202, 0.633, 1.095], red);
        k.tri([m * 0.202, 2.716, 1.105], [m * 0.202, 0.633, 1.095], [m * 0.202, 0.093, 2.222], red);
        k.tri([m * 0.202, 2.716, 1.105], [m * 0.202, 0.093, 2.222], [m * 0.202, 1.232, 2.241], red);
      }
      k.quad([-0.202, 2.716, 1.105], [0.202, 2.716, 1.105], [0.202, 1.232, 2.241], [-0.202, 1.232, 2.241], red);
      k.box(0, 0.661, 2.208, 0.407, 1.177, 0.146, red);
      k.box(0, 1.351, 1.163, 0.413, 1.592, 0.17, red);
      k.post(0, 0.041, 2.221, 0.326, 0.192, gold, Fx.lacquer);
      for (let i = -2; i <= 2; i++) k.post(i * 0.343, 2.163, 1.08, 0.052, 0.883, green);
    });
    k.rod([d * 0.638, 0.017, -2.437], [d * 0.638, 2.748, -0.962], 0.074, blue, Fx.lacquer);
    k.rod([d * 0.638, 2.748, -0.962], [d * 0.638, 3.018, -0.812], 0.079, blue, Fx.lacquer);
  }
  for (let j = 0; j < 7; j++) {
    const y = 0.241 + j * 0.304,
      z = -2.439 + 0.543 * y;
    k.rod([-0.659, y, z], [0.659, y, z], 0.069, j % 2 ? gold : red, Fx.lacquer, 8);
  }
}

export function slide(k: Kit) {
  const at = (i: number, d: number, h = 0): V => {
    const t = i / 29;
    const x = 1.303 * (1 - cos(t * PI)),
      z = 0.843 + t * 5.771;
    const a = Math.atan((2.045 * sin(t * PI)) / 5.771);
    return [x + 0.639 * d * cos(a), 2.213 - 1.869 * (t - sin(t * TAU) / TAU) + h, z - 0.639 * d * sin(a)];
  };
  for (let i = 0; i < 29; i++) {
    k.quad(at(i, 1), at(i, -1), at(i + 1, -1), at(i + 1, 1), gold, Fx.lacquer);
    k.quad(at(i, -1), at(i, 1), at(i + 1, 1), at(i + 1, -1), red);
    for (const d of [-1, 1]) {
      k.rod(at(i, d, 0.041), at(i + 1, d, 0.041), 0.121, red, Fx.lacquer, 8, 0.121, false);
      k.rod(at(i, d, 0.15), at(i + 1, d, 0.15), 0.052, cream, Fx.paint, 6, 0.052, false);
    }
  }
  for (const i of [4, 16, 26]) {
    const [x, y, z] = at(i, 0);
    k.post(x, 0, z, 0.116, y - 0.043, blue);
    k.post(x, 0.014, z, 0.217, 0.101, green);
  }
}
function spinner(g: Grounds) {
  const x = 0.332,
    z = 15.738;
  g.draw((k) => {
    k.post(x, 0.027, z, 2.073, 0.096, 0xaa5041, Fx.rubber, 24);
    k.post(x, 0.1, z, 0.411, 0.319, blue, Fx.lacquer, 12);
  });
  g.solid(x, z, 3.322, 3.322, 1.188);
  const k = new Kit();
  k.post(0, 0.314, 0, 1.831, 0.133, gold, Fx.lacquer, 24);
  k.post(0, 0.458, 0, 0.115, 1.149, red, Fx.lacquer);
  k.oval(0, 1.629, 0, 0.318, 0.318, 0.318, green, Fx.lacquer);
  for (let j = 0; j < 6; j++)
    k.local(0, 0, 0, (j * PI) / 3, () => {
      const c = j % 2 ? green : blue;
      k.post(0, 0.422, 1.561, 0.052, 0.784, c, Fx.lacquer);
      k.rod([0, 1.197, 1.561], [0, 1.197, 0], 0.061, c, Fx.lacquer, 7);
      k.oval(0, 1.197, 1.561, 0.153, 0.15, 0.15, red, Fx.chrome);
      k.tri([0, 0.457, 0.156], [-0.593, 0.457, 1.58], [0.611, 0.457, 1.59], cream);
    });
  const mesh = g.s.view.mesh(k);
  mesh.position.set(g.x + x, g.base, g.z + z);
  return (time: number) => {
    mesh.visible = g.s.view.camera.position.distanceToSquared(mesh.position) < 185 * 185;
    if (mesh.visible) mesh.rotation.y = time * 0.393 + 0.219 * sin(time * 0.894);
  };
}

function hopscotch(g: Grounds) {
  g.detail(-3.83, 6.633, 75, (k) => {
    for (let i = 0; i < 8; i++) {
      const tint = [0x2584b3, 0x62be76, 0xe3466a, 0xefa53b][i % 4];
      for (const d of i % 2 ? [0] : [-1, 1]) {
        const x = d * 0.361,
          z = -0.733 * i;
        k.flat(x, 0.042, z, 0.704, 0.712, cream);
        k.flat(x, 0.047, z, 0.587, 0.592, tint);
        for (let j = 0; j < 10; j++) {
          const a = (l: number): V => [
            x + 0.228 * sin((l * PI) / 5) * (l % 2 ? 0.472 : 1),
            0.053,
            z - 0.228 * cos((l * PI) / 5) * (l % 2 ? 0.472 : 1),
          ];
          k.tri([x, 0.053, z], a(j + 1), a(j), cream);
        }
      }
    }
  });
}
export function rocketYard(s: Scenery) {
  const g = new Grounds(s, -431.928, -245.789, 28);
  g.draw((k) => {
    k.post(0, 0.026, 0, 3.484, 0.021, 0xb9654d, Fx.rubber, 32);
    k.post(0, 0.048, 0, 3.231, 0.008, 0x347e9c, Fx.rubber, 32);
    tower(k);
    slide(k);
    for (let i = 0; i < 17; i++) {
      const a = (TAU * i) / 17;
      k.post(2.777 * sin(a), 0.054, 2.777 * cos(a), 0.149, 0.017, i % 2 ? gold : cream, Fx.paint, 7);
    }
  });
  g.solid(0, 0, 2.37, 2.273, 6.693);
  g.solid(0, 0, 4.732, 0.546, 2.234);
  g.solid(0, -1.758, 1.388, 1.479, 2.104);
  for (const [x, z] of [
    [0.172, 1.721],
    [0.838, 3.096],
    [1.712, 4.237],
    [2.406, 5.445],
    [2.573, 6.368],
  ])
    g.solid(x, z, 1.658, 1.418, 1.178);
  g.lamp(0, 0, 11.824, 0xffdf88, 0.72);
  g.post(-3.756, -7.872, blue);
  g.post(3.166, 11.638, blue);
  g.tree(3.522, -7.616, 6.419, 4);
  g.tree(-3.844, 11.774, 6.345, 2);
  g.seat(1.711, -8.333);
  g.sitter(1.712, -8.333);
  hopscotch(g);
  const rotate = spinner(g);
  g.finish(412);
  return rotate;
}
