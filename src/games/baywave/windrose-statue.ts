import { Fx, Kit, tone, type V } from "./kit";
import type { Grounds } from "./grounds";
import { TAU } from "./map";
import { raisedLetters } from "./raised-letters";

const { PI, sin, cos } = Math;
const ruby = 0xda463c,
  paper = 0xfff0cf,
  blue = 0x185c89,
  gold = 0xe99a39,
  ink = 0x142949,
  sea = 0x17a9b9,
  lamp = 0xffd36b;

function sail(k: Kit, aft: boolean) {
  const width = aft ? 2.377 : -2.095;
  const top = aft ? 4.582 : 5.211;
  const corner = aft ? 1.241 : 0.743;
  const pos = (u: number, v: number): V => {
    const billow = sin(PI * u) * (0.456 + 0.321 * sin(PI * v));
    const x = (u * width - 0.207 * sin(PI * u)) * (1 - v) - 0.177;
    const y = top * v + (1 - v) * (corner + 0.233 * u);
    const z = (1 - v) * (billow + 0.287 * u * (aft ? -1 : 1)) + 0.059;
    return [x, y, z];
  };
  const color = (u: number, v: number) => {
    const c =
      u < 0.051 || u > 0.95 || v < 0.041 ? gold : v > 0.786 ? ruby : v > 0.64 || v < 0.204 ? (aft ? sea : blue) : paper;
    return tone(c, 0.97 + 0.073 * cos(14.137 * u));
  };
  k.sheet(27, 32, pos, color, Fx.satin);
  for (let j = 0; j < 20; j++) {
    k.rod(pos(j / 20, 0), pos((j + 1) / 20, 0), 0.033, ink, Fx.chrome, 6, 0.033, false);
    k.rod(pos(1, j / 20), pos(1, (j + 1) / 20), 0.033, lamp, Fx.lamp, 6, 0.033, false);
  }
  for (let i = 1; i <= 3; i++) {
    const v = 0.216 + 0.129 * i;
    for (let j = 0; j < 14; j++)
      k.rod(pos(j / 14, v), pos((j + 1) / 14, v), 0.018, aft ? blue : sea, Fx.lacquer, 5, 0.018, false);
  }
  const end = pos(1, 0);
  k.rod(end, [width * 1.091, 0.47, 0.026], 0.026, ink, Fx.chrome, 6);
  k.oval(...end, 0.129, 0.136, 0.126, gold, Fx.chrome, 8, 5);
}

function cutter(k: Kit) {
  const hull = (u: number, v: number): V => {
    const a = u * TAU,
      t = sin(a);
    return [
      2.409 * t * (0.768 + 0.334 * v),
      -0.413 + 0.911 * v + 0.223 * v * t * t,
      0.863 * cos(a) * (0.457 + 0.543 * v) * (1 + 0.18 * t),
    ];
  };
  k.sheet(40, 12, hull, (_, v) => (v > 0.823 ? gold : v > 0.723 ? paper : v < 0.185 ? ruby : blue), Fx.lacquer);
  for (let j = 0; j < 40; j++) {
    const a = j / 40,
      b = (j + 1) / 40;
    k.tri([0, 0.511, 0], hull(a, 1), hull(b, 1), paper, Fx.woodgrain);
    k.tri([0, -0.407, 0], hull(b, 0), hull(a, 0), ruby, Fx.lacquer);
    k.rod(hull(a, 1), hull(b, 1), 0.068, gold, Fx.chrome, 6, 0.068, false);
    if (j % 2 === 0) {
      const p = hull(a, 0.567);
      k.oval(...p, 0.194, 0.194, 0.194, ink, Fx.lacquer, 8, 5);
      k.oval(p[0] * 1.016, p[1], p[2] * 1.074, 0.131, 0.131, 0.146, lamp, Fx.lamp, 8, 5);
    }
  }
  k.box(0.928, 0.593, 0, 1.241, 0.497, 0.977, ruby, Fx.lacquer);
  k.box(0.928, 0.889, 0, 1.429, 0.136, 1.136, paper, Fx.panel);
  for (const d of [-1, 1])
    for (let i = -1; i <= 1; i++) k.box(0.933 + 0.37 * i, 0.68, 0.49 * d, 0.256, 0.175, 0.043, ink, Fx.glass);
  k.post(-0.178, 0.366, 0, 0.072, 5.329, gold, Fx.chrome, 9, 0.054);
  k.oval(-0.178, 5.731, 0, 0.281, 0.264, 0.28, lamp, Fx.lamp, 10, 6);
  k.sheet(
    9,
    3,
    (u, v) => [-0.168 + 1.083 * u, 5.624 - 0.438 * v * (1 - u) - 0.171 * u, 0.128 * sin(TAU * u)],
    () => ruby,
    Fx.satin,
  );
  sail(k, false);
  sail(k, true);
  for (const d of [-1, 1]) {
    k.rod([-0.186, 4.725, -0.181], [2.522 * d, 0.542, -0.181], 0.017, ink, Fx.chrome, 6);
    const a: V = [d * 2.415, 0.7, -0.142];
    k.rod(a, hull(d > 0 ? 0.25 : 0.75, 0.997), 0.042, gold, Fx.chrome, 6);
  }
}

export function windroseStatue(g: Grounds) {
  g.draw((k) => {
    k.post(0, 1.081, 0, 1.838, 0.226, blue, Fx.marble, 32, 1.326);
    k.post(0, 1.283, 0, 1.214, 0.329, gold, Fx.chrome, 32, 0.673);
    k.post(0, 1.611, 0, 0.533, 1.052, sea, Fx.chrome, 18, 0.269);
    k.post(0, 1.776, 0, 1.978, 0.131, ink, Fx.lacquer, 32, 1.849);
    k.post(0, 1.892, 0, 1.931, 0.048, lamp, Fx.lamp, 32);
    for (let j = 0; j < 8; j++) {
      const d = PI + j * PI * 0.25;
      k.local(0, 1.935, 0, d, () => {
        const r = j % 2 ? 1.872 : 2.243;
        const a: V = [0, 0.168, 0.121],
          tip: V = [0, 0.083, r];
        k.tri([-0.31, 0, 0.646], tip, a, j % 2 ? sea : paper, Fx.marble);
        k.tri(a, tip, [0.31, 0, 0.646], j ? gold : ruby, Fx.chrome);
        if (j % 2 === 0) {
          k.local(0, -0.596, 1.684, 0, () => {
            k.box(0, 0, 0, 0.522, 0.508, 0.107, ink, Fx.lacquer);
            raisedLetters(k, ["N", "W", "S", "E"][j / 2], 0, 0, 0.065, 0.286, lamp, 1, Fx.lamp);
          });
        }
      });
    }
  });
  const k = new Kit();
  cutter(k);
  const yacht = g.s.view.mesh(k);
  yacht.name = "Windrose";
  yacht.position.set(g.x, 2.871, g.z);
  return (time: number) => {
    yacht.visible = yacht.position.distanceToSquared(g.s.view.camera.position) < 357 ** 2;
    if (!yacht.visible) return;
    const a = (TAU * time) / 32;
    yacht.rotation.set(0.104 * sin(7 * a), a + 0.44 + 0.186 * sin(2 * a), 0.086 * sin(5 * a + 0.352), "YXZ");
  };
}
