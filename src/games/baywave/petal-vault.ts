import { Fx, Kit, type V } from "./kit";
import { glazing } from "./glasshouse";
import { raisedLetters } from "./raised-letters";
import type { Grounds } from "./grounds";

const { PI, sin, cos } = Math;
const jade = 0x257d70,
  green = 0x143d45,
  gold = 0xe99e4b,
  leaf = 0xa3db68,
  cream = 0xffe9b9;
const ruby = 0xce3462,
  flame = 0xff7852,
  lilac = 0xc76cce;
const h = 4.828,
  outer = 13.674,
  inner = 5.237,
  bay = 6.708,
  end = bay * 1.5;
const colors = [ruby, flame, 0xffcf56, lilac, 0xe9447e];
const vault = (i: number, z: number, r = 1): V => [
  inner * r * cos((i * PI) / 24),
  h + 4.208 * r * sin((i * PI) / 24),
  z,
];

function canopy(k: Kit, panes: Kit) {
  for (let j = 0; j <= 6; j++) {
    const z = ((j - 3) * bay) / 2;
    for (let i = 0; i < 24; i++) {
      const a = vault(i, z),
        b = vault(i + 1, z);
      const thin = j % 2 === 1;
      k.rod(a, b, thin ? 0.053 : 0.124, thin ? gold : green, Fx.chrome, 6, thin ? 0.053 : 0.124, false);
      if (j === 6) continue;
      const next = z + bay / 2;
      const c = vault(i + 1, next),
        d = vault(i, next);
      panes.quad(a, b, c, d, 0xffffff, Fx.glass, 1, 2);
      k.rod(a, d, 0.053, jade, Fx.paint, 5, 0.053, false);
      if (i === 23) k.rod(b, c, 0.059, jade, Fx.paint, 6, 0.059, false);
    }
    for (const side of [-1, 1]) {
      const pos = (i: number, v: number): V => [side * (inner + ((outer - inner) * i) / 6), h - i * 0.153, v];
      k.rod(pos(0, z), pos(6, z), j % 2 ? 0.057 : 0.147, green, Fx.paint, 7);
      if (j === 6) continue;
      for (let i = 0; i < 6; i++) {
        const next = z + bay / 2;
        panes.quad(pos(i, z), pos(i + 1, z), pos(i + 1, next), pos(i, next), 0xffffff, Fx.glass, 1, 2);
        k.rod(pos(i, z), pos(i, next), 0.068, jade, Fx.paint, 6, 0.068, false);
      }
    }
  }
  for (const d of [-1, 1]) {
    for (const [x, y] of [
      [inner, h],
      [outer, h - 0.918],
    ]) {
      k.box(x * d, y - 0.087, 0, 0.326, 0.36, 2 * end + 0.332, green, Fx.panel);
      k.box(x * d, y + 0.14, 0, 0.379, 0.084, 2 * end + 0.413, gold, Fx.chrome);
      k.box(x * d, y - 0.264, 0, 0.378, 0.077, 2 * end + 0.367, jade, Fx.chrome);
    }
    for (let j = 0; j < 4; j++) {
      const z = (j - 1.5) * bay;
      for (const [x, y] of [
        [inner, h],
        [outer, h - 0.918],
      ]) {
        k.post(d * x, 0.019, z, 0.363, 0.28, green, Fx.marble, 8, 0.331);
        k.post(d * x, 0.273, z, 0.297, 0.69, jade, Fx.panel, 8, 0.252);
        k.post(d * x, 0.926, z, 0.282, 0.091, gold, Fx.chrome, 10);
        k.post(d * x, 0.981, z, 0.175, y - 1.263, green, Fx.paint, 10, 0.146);
        k.post(d * x, y - 0.731, z, 0.149, 0.519, jade, Fx.chrome, 10, 0.384);
        k.post(d * x, y - 0.71, z, 0.204, 0.079, gold, Fx.chrome);
        k.post(d * x, y + 0.073, z, 0.133, 0.642, green, Fx.chrome, 8, 0.041);
        k.oval(d * x, y + 0.711, z, 0.232, 0.409, 0.232, cream, Fx.lamp);
      }
    }
  }
}
function daisy(k: Kit, x: number, y: number, z: number, r: number, c: number) {
  k.ring(x, y, z, r, 0.033, gold, Fx.chrome, 24);
  for (let j = 0; j < 8; j++) {
    const a = (j * PI) / 4;
    const p = (v: number, q: number, s: number): V => [x + r * v * cos(a + q), y + r * v * sin(a + q), z + s];
    const tip = p(0.993, 0, 0),
      b = p(0.569, 0.354, 0.052),
      base = p(0.103, 0, 0.101),
      d = p(0.569, -0.354, 0.052);
    for (const [a1, a2] of [
      [b, d],
      [d, b],
    ]) {
      k.tri(base, a2, tip, c, Fx.washi);
      k.tri(base, tip, a1, j % 2 ? c : flame, Fx.washi);
    }
    for (const m of [b, d]) {
      k.rod(base, m, 0.024, gold, Fx.chrome, 4, 0.021, false);
      k.rod(m, tip, 0.022, gold, Fx.chrome, 4, 0.024, false);
    }
  }
  k.oval(x, y, z + 0.06, r * 0.438, r * 0.438, 0.223, cream, Fx.lamp, 10, 6);
}
function head(k: Kit, panes: Kit) {
  for (let i = 0; i < 24; i++) {
    const a = vault(i, 0),
      b = vault(i + 1, 0);
    panes.tri(a, b, [0, h, 0], 0xffffff, Fx.glass);
    k.rod(vault(i, 0, 0.91), vault(i + 1, 0, 0.91), 0.047, gold, Fx.chrome, 6, 0.047, false);
    if (i % 2 === 0) {
      const u = vault(i, 0, 0.33),
        v = vault(i + 2, 0, 0.33),
        p = vault(i + 1, 0, 0.923);
      k.rod(u, a, 0.047, jade, Fx.paint, 6);
      const c = colors[(i / 2) % colors.length];
      const m = vault(i + 1, 0.036, 0.467);
      k.tri(m, p, a, c, Fx.washi);
      k.tri(m, a, p, c, Fx.washi);
      k.tri(m, vault(i + 2, 0), p, i % 4 ? leaf : flame, Fx.washi);
      k.tri(m, p, vault(i + 2, 0), i % 4 ? leaf : flame, Fx.washi);
      k.rod(m, a, 0.033, gold, Fx.chrome, 5);
      k.rod(m, vault(i + 2, 0), 0.033, gold, Fx.chrome, 5);
      k.rod(v, u, 0.042, green, Fx.paint, 5);
    }
  }
  k.box(0, 4.697, 0.038, inner * 2, 0.731, 0.249, green, Fx.panel);
  k.box(0, 4.778, 0.041, inner * 2 - 0.37, 0.892, 0.197, green, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(0, 4.779 + d * 0.457, 0.111, inner * 2 - 0.253, 0.081, 0.294, gold, Fx.chrome);
    k.box(0, 4.782 + d * 0.524, 0.139, inner * 2 - 0.113, 0.064, 0.344, jade, Fx.lacquer);
    daisy(k, d * 4.263, 4.771, 0.303, 0.549, ruby);
    for (let i = 0; i < 3; i++) {
      const x = 2.022 + i * 0.97;
      k.post(d * x, 5.274, 0.022, 0.036, 1.657 - i * 0.468, green, Fx.paint, 6);
      k.oval(d * x, 6.917 - i * 0.467, 0.033, 0.221, 0.324, 0.183, cream, Fx.lamp);
    }
  }
  daisy(k, 0, 6.454, 0.124, 1.225, 0xe859ae);
  k.post(0, 8.995, 0, 0.142, 0.853, gold, Fx.chrome, 10, 0.047);
  k.oval(0, 9.757, 0, 0.286, 0.463, 0.263, cream, Fx.lamp, 9, 6);
  raisedLetters(k, "PETAL PASSAGE", 0, 4.791, 0.221, 0.53, cream, 1.025, Fx.lamp);
  k.local(0, 0, 0, PI, () => {
    raisedLetters(k, "GLASS GARDENS", 0, 4.781, 0.192, 0.49, cream, 1.07, Fx.lamp);
    for (const d of [-1, 1]) {
      k.box(0, 4.772 + d * 0.454, 0.097, inner * 2 - 0.241, 0.069, 0.172, gold, Fx.chrome);
      daisy(k, d * 4.259, 4.771, 0.179, 0.485, lilac);
    }
  });
}
function brace(k: Kit, span: number, depth: number, pendant: boolean) {
  const curve = (t: number): V => [span * 0.5 * cos(PI * t), depth * sin(PI * t), 0];
  for (let i = 0; i < 16; i++) {
    k.rod(curve(i / 16), curve((i + 1) / 16), 0.076, jade, Fx.chrome, 5, 0.076, false);
    if (i % 2 === 1) {
      const [x, y] = curve(i / 16);
      k.post(x, y, 0, 0.033, depth - y + 0.19, gold, Fx.chrome, 5);
    }
  }
  for (const d of [-1, 1]) {
    const c = span * 0.5 - 0.164;
    const curl = (i: number): V => {
      const t = i / 18;
      const a = -3.16 + t * 8.762;
      const r = 0.493 - t * 0.434;
      return [d * (c - 0.485 - r * cos(a)), 0.191 + r * sin(a), 0];
    };
    for (let i = 0; i < 18; i++) k.rod(curl(i), curl(i + 1), 0.038, green, Fx.paint, 5, 0.04, false);
    k.oval(...curl(18), 0.192, 0.177, 0.166, gold, Fx.chrome, 7, 5);
    k.oval(d * (c - 0.543), 0.71, 0, 0.513, 0.154, 0.109, leaf, Fx.lacquer, 7, 4, 0, 0, -d * 0.373);
  }
  if (pendant) {
    k.post(0, depth - 0.435, 0, 0.039, 0.601, gold, Fx.chrome, 7);
    k.oval(0, depth - 0.568, 0, 0.385, 0.413, 0.381, cream, Fx.lamp, 10, 5);
    k.post(0, depth - 0.468, 0, 0.242, 0.175, jade, Fx.chrome, 12, 0.075);
    k.post(0, depth - 0.92, 0, 0.041, 0.175, gold, Fx.chrome, 7, 0.084);
  }
}
export function petalVault(g: Grounds) {
  const panes = new Kit();
  g.draw((k) => {
    canopy(k, panes);
    for (const side of [-1, 1]) {
      const z = side * end;
      k.local(0, 0, z, side < 0 ? PI : 0, () => panes.local(0, 0, z, side < 0 ? PI : 0, () => head(k, panes)));
      for (const x of [-outer, -inner, inner, outer]) {
        for (let j = 0; j < 2; j++) g.solid(x, side * bay * (j + 0.5), 0.645, 0.645, 4.053);
      }
      g.lamp(0, z, 11.6, 0xffdc8b, 0.766);
    }
  });
  g.detail(0, 0, 126, (k) => {
    for (const side of [-1, 1]) {
      for (let j = -1; j <= 1; j++) {
        k.local(side * outer, 2.599, j * bay, PI / 2, () => brace(k, bay, 0.996, true));
        k.local(side * inner, 3.389, j * bay, PI / 2, () => brace(k, bay, 1.126, false));
      }
      for (const u of [-1, 1]) {
        const x = (u * (inner + outer)) / 2;
        k.local(x, 2.654, side * end, 0, () => brace(k, outer - inner, 0.969, true));
      }
      k.local(0, 3.032, side * end, 0, () => brace(k, inner * 2, 1.145, false));
    }
  });
  glazing(g, panes);
}
