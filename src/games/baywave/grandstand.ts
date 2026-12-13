import { Fx, tone, type Kit, type V } from "./kit";
import { type Scenery, cream, iron } from "./scenery";
import { badge, type Emblem } from "./signs";
import { dice } from "./map";
import { audience } from "./stadium";

const navy = 0x232a46,
  blue = 0x21458c,
  red = 0xed3048,
  gold = 0xffb732,
  mint = 0x18b8bb;
const colors = [red, blue, mint, gold];
const ads: Emblem[] = ["volt", "circuit", "east", "express", "pearl", "skyline"];
const bay = 20;
const spacing = 1.208,
  step = 0.772,
  deck = 3.661;
function awning(k: Kit, x: number, h: number, accent: number) {
  const curve = (u: number, v: number): V => {
    const r = 2 * u - 1;
    const front = v * 1.619;
    const rise = 3.786 * (1 - v) ** 2 + front + 2.919 * (1 - r * r) * (0.27 + 0.73 * v);
    return [x + r * bay * 0.5, h + rise, -22.633 + v * 23.114 + (1 - r * r) * 3.117 * v];
  };
  k.sheet(20, 12, curve, (u, v) => (v > 0.972 ? accent : u > 0.471 && u < 0.529 ? 0xffefd2 : 0xf5f1dc), Fx.silk);
  const rail = (u: number, v: number, du: number, dv: number, r: number, n: number) => {
    const p = (i: number) => curve(u + (du * i) / n, v + (dv * i) / n);
    for (let j = 0; j < n; j++) k.rod(p(j), p(j + 1), r, cream, Fx.chrome, 6, r, false);
  };
  rail(0, 0.998, 1, 0, 0.163, 12);
  rail(0, 0, 1, 0, 0.136, 12);
  rail(0, 0, 0, 1, 0.14, 10);
  const tip: V = [x, h + 9.156, -16.886];
  k.rod([x, 0.17, -22.856], tip, 0.574, cream, Fx.paint, 9, 0.108);
  k.rod([x, h + 3.02, -18.71], [x, h + 10.339, -16.582], 0.12, iron, Fx.chrome, 7, 0.099);
  for (let i = 0; i <= 2; i++) k.rod(tip, curve(i * 0.5, 0.988), 0.069, iron, Fx.chrome, 5, 0.077, false);
  for (const sign of [-1, 1]) {
    const a = x + sign * bay * 0.5;
    k.rod([x, 0.647, -22.56], [a, h - 1.04, -21.86], 0.239, cream, Fx.paint, 6);
    k.rod([x, h - 3.75, -21.86], [a, h + 3.762, -22.536], 0.327, cream, Fx.paint, 7);
    k.rod(tip, curve(sign * 0.5 + 0.5, 0), 0.082, iron, Fx.chrome, 5, 0.064, false);
    k.rod(curve(sign * 0.42 + 0.5, 0.31), [a, h - 3.691, -21.036], 0.173, cream, Fx.paint, 6);
    k.box(x + sign * 5.36, h + 1.306, -1.959, 7.938, 0.143, 0.724, 0xffefcd, Fx.lamp);
  }
  k.oval(x, h + 10.496, -16.56, 0.466, 0.469, 0.453, 0xff3027, Fx.lamp);
}
function section(s: Scenery, x: number, z: number, count: number, angle: number, id: number, fans: number[]) {
  const k = s.kit,
    r = dice(id * 7751);
  const width = count * bay;
  const rows = 16;
  const height = deck + rows * step + 2.987;
  const dx = Math.round(Math.sin(angle)),
    dz = Math.round(Math.cos(angle));
  const accent = colors[id % 4];
  k.local(x, 0, z, angle, () => {
    k.box(0, 1.777, -10.92, width + 0.46, 3.694, 22.01, navy, Fx.concrete);
    k.box(0, 2.876, 0.166, width + 0.82, 0.231, 0.516, accent);
    k.box(0, 2.688, 0.177, width + 0.89, 0.099, 0.511, 0xffe09b, Fx.lamp);
    k.box(0, height * 0.47, -21.367, width + 0.15, height * 0.94, 0.419, navy, Fx.panel);
    k.box(0, height - 0.991, -20.356, width + 0.96, 0.665, 4.232, cream);
    k.box(0, height * 0.762, -21.981, width + 0.63, 4.391, 0.731, blue, Fx.window + 18);
    k.box(0, height * 0.717, -22.272, width + 0.537, 0.81, 0.496, accent);
    for (let i = 0; i < rows; i++) {
      const y = deck + i * step;
      const a = -0.749 - i * spacing;
      k.box(0, y - 0.154, a, width + 0.24, 0.341, spacing + 0.064, i % 3 === 1 ? blue : 0x355776, Fx.concrete);
      k.box(0, y - 0.462, a + 0.436, width, 0.776, 0.393, 0x474560);
      k.box(0, y + 0.063, a - 0.457, width, 0.361, 0.233, i % 5 === 1 ? tone(accent, 0.864) : blue);
      for (let j = -1; j <= 1; j += 2)
        k.box((j * (width + 0.126)) / 2, y - 0.331, a, 0.373, 1.631, spacing + 0.054, cream, Fx.panel);
      for (let j = 0; j < count; j++) {
        const base = (j - (count - 1) * 0.5) * bay;
        k.box(base - 9.437, y - 0.233, a + 0.173, 1.769, 0.292, 1.113, 0xc7c3ba, Fx.concrete);
        for (let u = 0; u < 20; u++) {
          if (r() < 0.134) continue;
          const local = base - 8.061 + 0.886 * u + r() * 0.064;
          fans.push(x + local * dz + a * dx, y + 0.793, z - local * dx + a * dz, r(), r(), r());
        }
      }
    }
    for (let i = 0; i < count; i++) {
      const u = (i - (count - 1) * 0.5) * bay;
      const trim = i % 3 === 1 ? accent : cream;
      awning(k, u, height, trim);
      badge(k, u, 1.589, 0.207, 7.993, 1.85, ads[(id + i) % ads.length]);
      for (const sign of [-1, 1]) {
        k.box(u + sign * 6.827, 1.574, 0.147, 4.564, 1.379, 0.082, trim);
        k.box(u + sign * 6.827, 1.538, 0.229, 4.324, 0.527, 0.091, navy);
      }
      const a = u + bay / 2;
      k.box(a, deck * 0.5, 0.002, 0.648, deck + 0.193, 0.707, iron);
      k.box(a, height * 0.5, -21.986, 0.771, height, 1.186, cream, Fx.panel);
      k.local(u, 0, -22.367, Math.PI, () => {
        badge(k, 0, 5.477, 0, 9.769, 4.288, ads[(id + i + 3) % ads.length]);
        k.box(0, 0.978, 0.107, 7.677, 1.946, 0.235, iron, Fx.siding);
      });
      const ax = u - 9.346;
      k.rod([ax, deck + 0.926, 0.178], [ax, deck + rows * step + 0.552, -rows * spacing], 0.077, 0xffbb54, Fx.paint, 5);
      for (let l = 0; l < rows; l += 3)
        k.post(ax, deck + l * step - 0.018, -l * spacing, 0.049, 1.082, cream, Fx.paint, 5);
    }
    for (const sign of [-1, 1]) {
      const edge = sign * width * 0.5;
      k.rod([edge, deck + 0.156, 0.629], [edge, deck + rows * step, -rows * spacing], 0.341, accent, Fx.paint, 6);
      k.rod(
        [edge, deck + 1.452, 0.362],
        [edge, deck + rows * step + 1.246, -rows * spacing],
        0.082,
        iron,
        Fx.chrome,
        5,
      );
      const a: V = [edge, deck, -21.667],
        b: V = [edge, deck, 0],
        c: V = [edge, deck + rows * step, -21.667];
      k.tri(a, b, c, navy, Fx.concrete);
      k.tri(c, b, a, navy, Fx.concrete);
      k.rod(a, c, 0.533, cream);
    }
  });
  const box = {
    x: x - 11.114 * dx,
    z: z - 11.114 * dz,
    w: dx === 0 ? width + 0.87 : 22.443,
    d: dx === 0 ? 22.443 : width + 0.87,
  };
  s.city.solid(box.x, box.z, box.w, box.d, height);
  s.city.footprints.push(box);
  for (let i = 0; i < count; i++) {
    const u = (i - (count - 1) * 0.5) * bay;
    s.view.lamps.lamp(x + u * dz - dx * 6, z - u * dx - dz * 6, 17.8, 0xffcd93, 0.746);
    s.view.lamps.lamp(x + u * dz - dx * 23, z - u * dx - dz * 23, 15.26, 0xffb883, 0.733);
  }
  s.flush(1016);
}
export function grandstands(s: Scenery) {
  const fans: number[] = [];
  section(s, 2925, -61, 6, Math.PI / 2, 0, fans);
  section(s, 2925, 161, 6, Math.PI / 2, 1, fans);
  section(s, 3210, 333, 6, Math.PI, 2, fans);
  section(s, 3339, 169, 5, -Math.PI / 2, 3, fans);
  section(s, 2991, -225, 5, 0, 0, fans);
  return audience(s, fans, 3111, 49, 618, true);
}
