import type { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { cream, iron, railColor } from "./scenery";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";

const { PI, sin, cos } = Math;
const gold = 0xd4953c,
  lamp = 0xffcb72,
  wood = 0x794739,
  plum = 0x3f2739,
  navy = 0x22314e;

function fence(g: Grounds, x: number, z: number, w: number, rotate = false) {
  const a = rotate ? PI * 0.5 : 0;
  g.draw((k) =>
    k.local(x, 0, z, a, () => {
      const n = Math.ceil(w / 2.538);
      for (let i = 0; i <= n; i++) {
        const u = (i / n - 0.5) * w;
        k.post(u, 0.071, 0, 0.182, 0.067, iron, Fx.panel, 9, 0.152);
        k.post(u, 0.128, 0, 0.061, 0.908, gold, Fx.chrome, 7, 0.041);
        k.oval(u, 1.034, 0, 0.209, 0.214, 0.217, gold, Fx.chrome, 8, 5);
        if (!i) continue;
        const p = (t: number): V => [u - (t * w) / n, 0.991 - 0.246 * sin(PI * t), 0];
        for (let j = 0; j < 6; j++) k.rod(p(j / 6), p((j + 1) / 6), 0.047, 0x9a2932, Fx.paint, 6, 0.046, false);
      }
    }),
  );
  g.solid(x, z, rotate ? 0.224 : w + 0.091, rotate ? w + 0.091 : 0.224, 1.139);
}
function sailplane(g: Grounds) {
  const y = 7.972;
  g.draw((k) =>
    k.local(0, y, 0, -PI / 2, () => {
      for (const d of [-1, 1]) {
        const p = (x: number, z: number, h: number): V => [x * d, 0.121 * x + h - 0.215 * z, z];
        const canvas = (a: V, b: V, c: V, f: V, color: number) => {
          k.quad(a, b, c, f, color, Fx.white);
          k.quad(f, c, b, a, color, Fx.white);
        };
        for (let i = 0; i < 9; i++) {
          const x = i * 0.746;
          const w = 1.563 - x * 0.087;
          const a = p(x, -0.638, 0),
            b = p(x + 0.746, -0.638, 0),
            e = p(x + 0.746, w - 0.052, 0.031),
            f = p(x, w, 0.031);
          const u = p(x, 0.064, 0.237),
            v = p(x + 0.746, 0.064, 0.237);
          const cloth = i === 6 || i === 7 ? 0xe24a35 : cream;
          canvas(a, b, v, u, cloth);
          canvas(u, v, e, f, cloth);
          k.rod(a, b, 0.071, wood, Fx.deck, 6);
          k.rod(e, f, 0.064, wood, Fx.deck, 6);
          k.rod(u, a, 0.046, gold, Fx.deck, 6);
          k.rod(u, f, 0.046, gold, Fx.deck, 6);
          if (i === 8) k.rod(b, e, 0.091, wood, Fx.deck, 6);
        }
        k.rod(p(0.337, -0.41, -1.362), p(4.14, -0.59, 0), 0.034, railColor, Fx.wire, 5);
        k.rod(p(0.337, -0.398, -1.338), p(5.8, 0.823, 0), 0.034, iron, Fx.wire, 5);
        k.rod(p(0.269, 3.876, -0.136), p(4.724, 0.972, 0.036), 0.03, iron, Fx.wire, 5);
        k.rod(p(0.293, -1.695, -0.536), p(0.115, 4.336, 0), 0.077, wood, Fx.woodgrain, 8);
        k.rod(p(0.362, -0.561, -1.382), p(0.235, -0.396, 0.208), 0.056, wood, Fx.woodgrain, 8);
        k.rod(p(0.361, -0.539, -1.355), p(0.539, 0.806, 0.026), 0.066, wood, Fx.woodgrain, 8);
        k.rod(p(0.36, -0.512, -1.392), p(0.335, 3.964, -0.079), 0.033, iron, Fx.wire, 7);
        canvas(p(0, 3.227, 0.088), p(1.588, 3.249, 0.098), p(1.671, 4.341, 0.113), p(0, 4.362, 0.118), cream);
        k.rod(p(5.884, -0.406, 0), [5.884 * d, 2.203, 0], 0.021, iron, Fx.wire, 5);
      }
      k.box(0, 2.171, 4.154, 26.951, 0.211, 0.194, iron, Fx.panel);
      k.box(0, -1.339, -0.522, 1.223, 0.104, 0.473, wood, Fx.deck);
      k.box(0, -0.183, -1.671, 0.911, 0.135, 0.166, wood, Fx.deck);
      k.box(0, -0.13, -1.667, 0.412, 0.111, 0.193, cream);
      k.box(0, -0.149, 4.216, 0.07, 1.316, 0.982, 0xe94937, Fx.paint, -0.157);
      k.rod([0, -0.749, 4.181], [0, 2.269, 4.142], 0.021, iron, Fx.wire, 5);
    }),
  );
}
function radial(g: Grounds) {
  const z = -20.764;
  const y = 3.349;
  g.draw((k) => {
    k.box(0, 0.279, z, 6.531, 0.433, 3.157, plum, Fx.panel);
    k.box(0, 0.521, z, 6.625, 0.122, 3.238, gold, Fx.chrome);
    k.box(0, 0.652, z, 6.268, 0.167, 2.917, wood, Fx.deck);
    for (const d of [-1, 1]) {
      k.rod([d * 0.976, 0.693, z - 0.523], [d * 0.111, y, z], 0.119, iron, Fx.chrome, 7);
      k.rod([d * 0.976, 0.693, z + 0.622], [d * 0.111, y, z], 0.119, iron, Fx.chrome, 7);
    }
    k.rod([0, y, z - 0.993], [0, y, z + 0.61], 0.643, navy, Fx.panel, 16);
    k.rod([0, y, z + 0.527], [0, y, z + 0.792], 0.626, gold, Fx.chrome, 18, 0.375);
    for (let j = 0; j < 9; j++) {
      const a = (TAU * j) / 9;
      const point = (r: number, d = 0, f = 0): V => [r * sin(a) + d * cos(a), y + r * cos(a) - d * sin(a), z + f];
      k.rod(point(0.398), point(1.327), 0.262, iron, Fx.chrome, 8, 0.338);
      k.rod(point(1.217), point(1.436), 0.318, gold, Fx.chrome, 9, 0.257);
      for (const t of [-1, 1])
        k.rod(point(0.544, 0.096 * t, 0.368), point(1.321, 0.196 * t, 0.331), 0.041, cream, Fx.chrome, 6);
      for (let n = 0; n < 7; n++) {
        const r = 0.679 + 0.086 * n;
        k.rod(point(r), point(r + 0.042), 0.361, railColor, Fx.chrome, 10);
      }
    }
    k.rod([0, y, z + 0.766], [0, y, z + 0.937], 0.216, iron, Fx.chrome, 12);
  });
  g.solid(0, z, 6.574, 3.188, 3.786);
  g.lamp(0, z + 1.663, 12.42, 0xffbd65, 0.733);
  const k = new Kit();
  for (const d of [-1, 1]) {
    k.oval(d * 1.163, 0, 0, 2.587, 0.379, 0.214, 0xa95a34, Fx.woodgrain, 14, 7, 0.362, 0, 0.09, 0.781);
    k.oval(d * 2.18, d * 0.193, 0.043, 0.273, 0.285, 0.193, cream, Fx.white, 8, 5, 0.36, 0, 0.09, 0.761);
    k.oval(d * 0.571, d * 0.031, 0.054, 0.666, 0.244, 0.157, wood, Fx.deck, 9, 5);
  }
  k.oval(0, 0, 0.077, 0.673, 0.673, 0.668, gold, Fx.chrome, 16, 9);
  const prop = g.s.view.mesh(k);
  prop.position.set(g.x, y, g.z + z + 1.003);
  return (t: number) => {
    prop.visible = prop.position.distanceToSquared(g.s.view.camera.position) < 154 ** 2;
    prop.rotation.z = t * 0.513;
  };
}
export function airMuseum(g: Grounds) {
  sailplane(g);
  const animate = radial(g);
  for (const d of [-1, 1]) {
    const x = d === 1 ? -1.73 : 1.145,
      z = d === 1 ? 10.403 : -10.812;
    g.draw((k) => {
      k.flat(x, 0.079, z, 13.244, 14.474, d === 1 ? 0x496975 : 0x8e4339, Fx.tile);
      for (const dir of [-1, 1]) {
        k.flat(x, 0.086, z + dir * 6.966, 12.827, 0.144, gold);
        k.flat(x + dir * 6.384, 0.087, z, 0.146, 13.96, gold);
      }
    });
    fence(g, x, z - 7.525 * d, 9.226);
    fence(g, x, z + 7.312 * d, 9.262);
    fence(g, x - d * 6.833, z, 9.247, true);
    g.lamp(x, z, 16.991, 0xf6bd72, 0.845);
    g.guest(x - d * 8.354, z + 5.162 * d, -1.294 * d, 0.076);
    g.seat(11.393 * d, 10.763 * d, (-d * PI) / 2);
    g.sitter(11.393 * d, 10.818 * d, (-d * PI) / 2);
    g.seat(11.393 * d, 14.173 * d, (-d * PI) / 2);
    g.guest(12.099 * d, -5.678 * d, 1.137 * d, 0.076);
    for (const e of [-1, 1]) {
      const u = e * 10.197,
        v = d * 21.898;
      g.planter(u, v, 2.174, 2.633, 0x894739, true);
      g.draw((k) =>
        k.local(u, 0, v + d * 1.851, d === 1 ? PI : 0, () => {
          k.box(0, 2.89, 0, 5.191, 2.114, 0.363, plum, Fx.panel);
          k.front(0, 2.89, 0.211, 4.938, 1.918, 0xffffff, Fx.directory + (e * d > 0 ? 2 : 12));
          for (const side of [-1, 1]) k.post(side * 1.744, 0.071, 0, 0.112, 2.462, iron, Fx.chrome, 7);
        }),
      );
      g.solid(u, v + d * 1.851, 4.131, 0.316, 3.898);
    }
  }
  g.guest(2.066, -17.972, 0.617, 0.075);
  g.guest(-1.719, -17.281, -0.369, 0.075);
  for (const x of [-4.569, 0.322, 4.94]) g.seat(x, 22.629, PI);
  g.sitter(-4.244, 22.629, PI);
  g.detail(
    0,
    23.864,
    151,
    (k) => {
      k.box(0, 3.591, 0, 15.39, 3.184, 0.441, plum, Fx.woodgrain);
      raisedLetters(k, "HIBIKI", 0, 4.265, 0.296, 0.831, cream, 1.387, Fx.lamp);
      raisedLetters(k, "AIR MUSEUM", 0, 2.934, 0.321, 1.1, lamp, 1.11, Fx.lamp);
    },
    PI,
  );
  return animate;
}
