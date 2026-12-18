import * as T from "three";
import { Grounds } from "./grounds";
import { Fx, Kit, tone, type V } from "./kit";
import { dice, height, TAU } from "./map";
import { cream, type Scenery } from "./scenery";
const { PI, sin, cos } = Math;
const orange = 0xf08228,
  dahlia = 0xe93359,
  rose = 0xff6494,
  white = 0xfff7da,
  lilac = 0xa467f3,
  blue = 0x5776fa,
  yellow = 0xffcc39;
const jade = 0x226562,
  gold = 0xd89931,
  slate = 0x365066,
  amber = 0xffdf93;

function flower(c: number) {
  const k = new Kit();
  k.rod([0, -0.031, 0], [0.01, 0.59, 0.056], 0.014, 0x609335, Fx.daisy, 3, 0.009, false);
  const h = 0.595;
  for (let i = 0; i < 6; i++) {
    const a = (i * TAU) / 6;
    const point = (t: number, r: number, y: number): V => [0.01 + sin(t) * r, y, 0.056 + cos(t) * r];
    const p = point(a - 0.477, 0.146, h + 0.061),
      q = point(a + 0.477, 0.146, h + 0.061);
    const tip = point(a, 0.189, h + 0.088),
      mid = point(a, 0.029, h);
    const petal = tone(c, 0.941 + 0.094 * sin(i * 2.587));
    k.tri(mid, p, tip, petal, Fx.daisy);
    k.tri(mid, tip, q, petal, Fx.daisy);
    k.tri(tip, p, mid, c, Fx.daisy);
    k.tri(q, tip, mid, c, Fx.daisy);
    k.tri(
      point(a - 0.524, 0.054, h + 0.031),
      point(a + 0.524, 0.054, h + 0.031),
      point(a, 0, h + 0.074),
      0xf4af21,
      Fx.daisy,
    );
    if (i % 2 === 0) {
      const root: V = [0.006, 0.174, 0.018];
      const A = point(a - 0.317, 0.187, 0.384),
        B = point(a + 0.317, 0.187, 0.374),
        C = point(a, 0.24, 0.501);
      k.quad(root, A, C, B, 0x63872f, Fx.daisy);
      k.quad(B, C, A, root, 0x85a939, Fx.daisy);
    }
  }
  return k.build();
}
export class Border {
  private groups = new Map<number, T.Matrix4[]>();
  private r = dice(6145013);
  bed(s: Scenery, z: number, run: number, center: (v: number) => number, width: number, c: number) {
    this.ribbon(s, run, (v, d) => [center(v) + d, z - v * run], width, c);
  }
  ribbon(s: Scenery, run: number, point: (v: number, d: number) => [number, number], width: number, c: number) {
    const k = s.kit,
      r = this.r;
    k.sheet(
      5,
      Math.ceil(run * 1.331),
      (u, v) => {
        const [x, p] = point(v, width * (u - 0.5));
        const hump = sin(PI * u) ** 0.427 * Math.min(1, sin(v * PI) * run * 0.361);
        return [x, height(x, p) - 0.09 + (0.381 + 0.102 * r()) * hump, p];
      },
      () => tone(c, 0.794 + 0.371 * r()),
      Fx.florets,
      1,
    );
    const density = 2.32;
    const n = Math.round(width * density);
    let group = this.groups.get(c);
    if (!group) {
      group = [];
      this.groups.set(c, group);
    }
    for (let j = 0; j < run * density; j++) {
      const v = (j + 0.74 * r()) / (run * density);
      for (let i = 0; i < n; i++) {
        const u = (i + 0.171 + 0.679 * r()) / n;
        const [x, zz] = point(v, width * (u - 0.5)),
          h = height(x, zz);
        const scale = 0.646 + 0.324 * r() + 0.199 * sin(PI * u);
        const m = new T.Matrix4().makeRotationY(r() * TAU);
        m.scale(new T.Vector3(scale, scale, scale));
        m.setPosition(x, h, zz);
        group.push(m);
      }
    }
  }
  finish(s: Scenery) {
    for (const [c, rows] of this.groups) s.instances(flower(c), rows, 39, undefined, 44, false);
  }
}

type Ribbon = (t: number) => number;
function path(k: Kit, start: number, run: number, line: Ribbon, width: number, c: number, y: number, fx = Fx.tile) {
  k.sheet(
    1,
    Math.ceil(run * 1.41),
    (u, v) => {
      const x = line(v) + (u - 0.5) * width,
        z = start - v * run;
      return [x, height(x, z) + y, z];
    },
    () => c,
    fx,
    1,
  );
}
export function pergola(g: Grounds, flower: number) {
  g.draw((k) => {
    for (const d of [-1, 1]) {
      const x = 4.015 * d;
      k.post(x, -0.251, 0, 0.157, 3.892, jade, Fx.paint, 9, 0.124);
      k.post(x, -0.17, 0, 0.317, 1.028, slate, Fx.stone, 8, 0.286);
      k.post(x, 0.756, 0, 0.303, 0.186, gold, Fx.bronze, 8);
      k.post(x, 3.256, 0, 0.164, 0.381, gold, Fx.bronze, 9, 0.319);
      k.rod([x, 2.493, 0], [x * 0.786, 5.279, 0], 0.081, jade, Fx.paint, 6);
      for (const side of [-1, 1]) {
        k.post(x, 2.293, side * 0.431, 0.181, 0.611, amber, Fx.lamp, 8);
        k.post(x, 2.862, side * 0.431, 0.241, 0.177, slate, Fx.paint, 8, 0.124);
        k.rod([x, 3.166, 0], [x, 3.038, side * 0.431], 0.042, slate, Fx.paint, 5);
      }
    }
    const node = (i: number, b: number, d: number): V => [
      cos((PI * i) / 24) * (4.01 + b),
      3.638 + sin((PI * i) / 24) * (2.663 + b),
      d,
    ];
    for (let i = 0; i < 24; i++) {
      const at = node(i, 0.117, 0);
      k.rod(node(i, 0, 0), node(i + 1, 0, 0), 0.123, jade, Fx.paint, 6, 0.123, false);
      k.rod(node(i, 0.113, 0), node(i + 1, 0.113, 0), 0.109, gold, Fx.bronze, 6, 0.109, false);
      k.rod(node(i, -0.117, 0), node(i + 1, -0.117, 0), 0.038, white, Fx.lamp, 5, 0.038, false);
      k.oval(at[0], at[1] + 0.063, 0, 0.756, 0.645, 0.65, 0x48833f, Fx.leaf, 7, 4, 0.476, i, 0.267, 0.81);
      for (let j = 0; j < 3; j++) {
        const [x, h] = node(i + j * 0.31, 0.081 + 0.216 * cos(3.417 * i + j), 0);
        k.oval(
          x,
          h,
          (j % 2 ? 0.295 : -0.3) + 0.084 * sin(i),
          0.343,
          0.274,
          0.314,
          i % 4 ? flower : white,
          Fx.leaf,
          6,
          4,
          0.273,
          i - j,
          0.134,
        );
      }
    }
  });
  for (const sign of [-1, 1]) {
    g.solid(4.015 * sign, 0, 0.537, 0.551, 3.481, -0.2);
    g.lamp(4.015 * sign, 0, 9.676, amber, 0.514);
  }
}

function garden(s: Scenery, b: Border, upper: boolean) {
  const k = s.kit;
  const z = upper ? -1023.56 : -863.07,
    run = upper ? 138.816 : 146.981;
  const rise = (z: number) => height(37, z);
  const n = upper ? 124 : 111;
  const grove = new Grounds(s, 0, 0);
  const start = z - 5.232;
  const axis = 37;
  const r = dice(upper ? 11387 : 69543);
  const tints = upper ? [lilac, white, blue, rose, orange, yellow] : [dahlia, orange, yellow, white, rose, lilac];
  path(k, z, run, () => axis, 7.513, 0xd9b58e, 0.059);
  path(k, z, run, () => axis, 0.42, 0xb68c72, 0.073, Fx.cobble);
  for (const d of [-1, 1]) {
    const side = (t: number) => axis + d * (15.591 + sin(t * TAU * 1.62 + 0.792) * 3.322);
    const X = (t: number, u: number) =>
      37 + d * u + (side(t) - axis - d * 14) * Math.max(0, 1 - Math.abs(u - 14) * 0.106);
    const border = axis + d * 3.27;
    path(k, z, run, () => border, 0.343, slate, 0.073, Fx.cobble);
    path(k, z, run, () => border - d * 0.341, 0.05, cream, 0.074, Fx.marking);
    path(k, start, n, side, 3.435, 0xc49067, 0.048, Fx.cobble);
    for (const dir of [-1, 1]) path(k, start, n, (v) => side(v) + dir * 1.559, 0.116, cream, 0.068, Fx.marking);
    for (let j = 0; j < 4; j++) {
      const distance = n / 4;
      const f = (t: number) => (j * distance + 2.142 + t * (distance - 4.284)) / n;
      const block = start - j * distance - 2.142;
      const bed = (index: number, center: Ribbon, w: number) => {
        const hue = tints[(index + j * 2 + (d === 1 ? 0 : 2)) % tints.length];
        b.bed(s, block, distance - 4.284, (v) => center(f(v)), w, hue);
      };
      bed(0, (t) => X(t, 5.91), 1.935);
      bed(1, (t) => X(t, 8.837), 2.431);
      bed(2, (t) => X(t, 10.828), 1.211);
      bed(3, (t) => X(t, 18.493), 2.638);
      bed(4, (t) => X(t, 21.714), 2.982);
      for (let i = 0; i < 2; i++) {
        const dz = block - (distance - 4.284) * (0.26 + i * 0.476);
        const x = axis + d * (25.012 + 1.841 * r());
        const h = 6.141 + r() * 2.231;
        grove.tree(x, dz, h, upper ? (j % 2 ? 5 : 0) : j % 2 ? 3 : 4);
        if ((i + j) % 2 === 0) grove.tree(x + d * 2.41, dz - 3.121, h * 0.811, upper ? 1 : 4);
      }
      for (const u of [4.416, 28.157]) {
        const p = block - distance * 0.392;
        const g = new Grounds(s, 37 + d * u, p, rise(p));
        g.post(0, 0, jade, amber, u > 20 ? 3.271 : 4.494);
      }
    }
    for (const t of [0.25, 0.5, 0.75]) {
      const p = start - n * t;
      const offset = 37 + d * 15.558;
      path(k, p + 1.712, 3.424, () => offset, 25.262, 0xc9a489, 0.051);
      const g = new Grounds(s, 37 + 22.753 * d, p, rise(p));
      g.draw((k) => {
        k.box(0, -0.213, 0, 2.741, 0.528, 1.021, 0x897b74, Fx.stone);
      });
      g.seat(0, 0, 0);
      if (t === 0.5 || (d === -1 && t === 0.75)) g.sitter(0, 0, 0);
      g.lamp(0, 0, 7.157, 0xffab71, 0.354);
    }
    for (const h of [0, n]) {
      path(k, start - h + 1.917, 3.834, () => 37 + 14.924 * d, 25.829, 0xc9a489, 0.053);
    }
  }
  for (let i = 0; i < 3; i++) {
    const t = start - 1.627 - ((n - 3.254) * i) / 2;
    const g = new Grounds(s, axis, t, rise(t));
    pergola(g, tints[2 * i]);
  }
  if (!upper) {
    const g = new Grounds(s, axis, -998.411, rise(-998.411));
    g.draw((k) => k.flat(0, 0.037, 0, 23.661, 20.998, 0xb98869, Fx.cobble));
    for (const d of [-1, 1]) {
      g.planter(6.517 * d, 0, 1.51, 8.918, slate, true);
      g.seat(5.234 * d, 2.796, (-PI * d) / 2);
      g.seat(5.234 * d, -2.462, (-PI * d) / 2);
      g.sitter(5.234 * d, -2.598, (-PI * d) / 2);
      g.post(6.517 * d, 5.679, slate, amber, 5.351);
      g.tree(6.517 * d, -6.331, 7.583, 4);
      g.tree(9.084 * d, 0.817, 6.448, 0);
    }
    g.finish(433);
  }
  s.city.promenade(axis, z - 2.733, axis, z - run + 2.731, 4.836);
  grove.finish(687);
}
export function flowerHills(s: Scenery) {
  const b = new Border();
  garden(s, b, false);
  garden(s, b, true);
  b.finish(s);
}
