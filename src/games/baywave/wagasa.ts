import * as T from "three";
import { Fx, Kit, tone, type V } from "./kit";
import { TAU } from "./map";
import type { Scenery } from "./scenery";

const { sin, cos, PI } = Math;
const inks = [0xca252b, 0x17796d, 0xed7922, 0xd32e69, 0x1963aa, 0xffcd77];
const rim = 0x332136,
  gold = 0xfcb548,
  blossom = 0xffedc2;
function canopy(id: number, full: boolean) {
  const k = new Kit();
  const base = inks[id];
  const n = full ? 32 : 16;
  const p = (t: number, r: number, up = 0): V => [r * sin(t), -0.312 * r - 0.049 * r * r + up, r * cos(t)];
  for (let i = 0; i < n; i++) {
    const a = (i * TAU) / n,
      b = ((i + 1) * TAU) / n;
    const color = tone(base, i % 2 ? 1 : 0.891);
    function band(u: number, v: number, c: number, fx: number = Fx.ricePaper) {
      const x = p(a, u),
        y = p(b, u),
        z = p(b, v),
        w = p(a, v);
      k.quad(x, y, z, w, c, fx);
      k.quad(w, z, y, x, tone(c, 0.841), fx);
    }
    if (full) {
      const b1 = id % 2 ? 0.723 : 0.784;
      band(0.012, 0.073, rim, Fx.lacquer);
      band(0.073, 0.186, gold);
      band(0.186, 0.212, rim, Fx.silk);
      band(0.212, b1, color);
      band(b1, b1 + 0.087, id === 5 ? inks[0] : blossom);
      band(b1 + 0.087, 0.954, id % 3 === 0 ? color : rim);
      band(0.954, 0.978, gold);
      band(0.978, 1, rim, Fx.lacquer);
      k.rod([0, -0.007, 0], p(a, 1.013, -0.003), 0.0081, rim, Fx.woodgrain, 4, 0.0048, false);
      k.rod([0, -0.514, 0], p(a, 0.661, -0.012), 0.007, 0xb47843, Fx.woodgrain, 4, 0.005, false);
      k.rod(p(a, 0.611, -0.024), p(b, 0.611, -0.024), 0.005, id % 2 ? 0xff7941 : blossom, Fx.silk, 3, 0.005, false);
      k.rod(p(a, 0.986), p(a, 1.013), 0.009, blossom, Fx.chrome, 5);
    } else {
      band(0.006, 0.81, color);
      band(0.81, 0.874, blossom);
      band(0.874, 1, color);
    }
  }
  k.post(0, -0.158, 0, 0.056, 0.231, rim, Fx.lacquer, 11, 0.047);
  k.post(0, 0.043, 0, 0.051, 0.026, gold, Fx.chrome, 10, 0.039);
  k.post(0, 0.051, 0, 0.037, 0.063, rim, Fx.lacquer, 9, 0.032);
  if (full) {
    k.post(0, -0.538, 0, 0.04, 0.095, 0xefad57, Fx.woodgrain, 9);
    const paper = (x: number, z: number, lift = 0.014): V => p(Math.atan2(x, z), Math.hypot(x, z), lift);
    for (let j = 0; j < 8; j++) {
      const a = (j * PI) / 4 + id * 0.27;
      const x = sin(a) * 0.511,
        z = cos(a) * 0.511;
      const color = id === 5 ? 0xd61d2f : blossom;
      if ((j + id) % 2) {
        for (let i = 0; i < 5; i++) {
          const t = (i * TAU) / 5 + a;
          const pt = (dx: number, dz: number) => paper(x + dx * cos(t) + dz * sin(t), z - dx * sin(t) + dz * cos(t));
          const b = pt(0, 0.013),
            u = pt(-0.063, 0.104),
            v = pt(0.063, 0.104),
            h = pt(0, 0.132);
          k.quad(b, u, pt(-0.029, 0.157), h, color, Fx.washi);
          k.quad(b, h, pt(0.029, 0.157), v, color, Fx.washi);
        }
        k.oval(x, paper(x, z, 0.021)[1], z, 0.081, 0.034, 0.08, gold, Fx.chrome, 8, 4);
      } else {
        const band = (u: number, v: number): V => {
          const t = a + (u - 0.5) * 0.654;
          const f = sin(u * PI);
          const r = 0.463 + 0.081 * cos(u * TAU) - 0.052 * sin(u * 3 * TAU) + 0.137 * f * (v - 0.5);
          return p(t, r, 0.022);
        };
        k.sheet(12, 2, band, () => color, Fx.washi);
        for (const j of [0, 1]) {
          const q = p(a + 0.131 + j * 0.097, 0.594 + 0.047 * j, 0.021);
          k.oval(...q, 0.059, 0.035, 0.059, color, Fx.washi, 6, 3);
        }
      }
    }
  }
  return k.build();
}
export function wagasa(s: Scenery) {
  const groups = inks.map(() => [] as T.Matrix4[]);
  function place(x: number, y: number, z: number, r: number, id: number, pitch = 0, yaw = 0, twist = 0) {
    const m = new T.Matrix4().makeRotationFromEuler(new T.Euler(pitch, yaw, twist, "YXZ"));
    m.scale(new T.Vector3(r, r, r));
    m.setPosition(x, y, z);
    groups[id].push(m);
  }
  function finish() {
    for (const [i, g] of groups.entries()) if (g.length) s.instances(canopy(i, true), g, 409, canopy(i, false), 71);
  }
  return { place, finish };
}
export type Parasols = ReturnType<typeof wagasa>;
