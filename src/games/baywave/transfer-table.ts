import { Kit, type V, Fx } from "./kit";
import { Grounds } from "./grounds";
import { TAU } from "./map";
import { heritageCar } from "./heritage-car";
import { raisedLetters } from "./raised-letters";
import { pivot, indexPlate } from "./turntable-drive";
import { trolley } from "./rail-sidings";
import { person } from "./citizens";
import type { Scenery } from "./scenery";

const { PI, sin, cos, sqrt } = Math;
const beam = 0x16394a,
  bluish = 0x537589,
  brass = 0xe29637,
  red = 0xc43a28,
  ivory = 0xffedbd,
  amber = 0xffb237;
const { r, rail } = pivot;
const edge = r + 0.682;
function base(k: Kit) {
  k.post(0, -0.017, 0, r + 0.13, 0.091, beam, Fx.panel, 96);
  const p = (i: number, rad: number, h: number): V => [sin((i * TAU) / 96) * rad, h, cos((i * TAU) / 96) * rad];
  for (let i = 0; i < 96; i++) {
    const a = p(i, r + 0.099, 0.131),
      b = p(i + 1, r + 0.099, 0.131);
    const c = p(i + 1, edge, 0.108),
      d = p(i, edge, 0.108);
    k.quad(a, d, c, b, i % 2 ? beam : amber, Fx.paint);
    k.quad(d, p(i, edge, 0.017), p(i + 1, edge, 0.017), c, beam, Fx.panel);
    const v = p(i, edge - 0.139, 0.113);
    k.rod([v[0], 0.046, v[2]], v, 0.061, brass, Fx.chrome, 6);
  }
  for (let i = 0; i < 48; i++) {
    const a = (i * TAU) / 48,
      b = ((i + 1) * TAU) / 48;
    const point = (q: number, h: number): V => [edge * sin(q), h, edge * cos(q)];
    const support = i % 2 === 0;
    const u = point(a, 0);
    if (support) {
      k.post(u[0], 0, u[2], 0.142, 0.238, beam, Fx.chrome, 8);
      k.post(u[0], 0.227, u[2], 0.079, 0.768, beam, Fx.chrome, 8);
      k.oval(u[0], 1.011, u[2], 0.242, 0.242, 0.242, i % 4 ? brass : amber, i % 4 ? Fx.chrome : Fx.lamp, 9, 6);
    }
    const crossing = cos(a + PI / 48) < 0.472 && cos(a + PI / 48) > -0.472 && sin(a) > 0;
    if (!crossing) {
      for (const h of [0.402, 0.919])
        k.rod(point(a, h), point(b, h), h > 0.5 ? 0.049 : 0.028, h > 0.5 ? brass : beam, Fx.chrome, 6);
    }
  }
  for (const d of [-1, 1]) {
    k.local(d * 7.116, 0, 9.437, 0.646 * d, () => {
      k.post(0, 0, 0, 0.121, 1.046, beam, Fx.chrome, 8);
      k.box(0, 1.329, 0, 4.289, 0.962, 0.219, beam, Fx.lacquer);
      raisedLetters(k, d < 0 ? "TURNTABLE" : "LINE 21", 0, 1.329, 0.132, 0.384, ivory, 1.039, Fx.lamp);
      for (const y of [0.883, 1.792]) k.box(0, y, 0.121, 4.342, 0.067, 0.083, brass, Fx.chrome);
    });
  }
}
function platform(k: Kit) {
  k.post(0, 0.069, 0, r, 0.047, bluish, Fx.panel, 96);
  for (const d of [-1, 1]) {
    const z = d * rail;
    k.box(0, 0.13, z, 18.921, 0.044, 3.523, beam, Fx.panel);
    for (const b of [-1, 1]) {
      const h = z + b * 0.845;
      const w = sqrt(r * r - h * h) * 2 - 0.047;
      k.box(0, 0.151, h, w, 0.074, 0.112, 0xa19c95, Fx.chrome);
      k.box(0, 0.146, z + 1.789 * b, 18.816, 0.108, 0.128, amber, Fx.paint);
    }
    for (let i = -12; i <= 12; i++) {
      k.box(i * 0.744, 0.158, z, 0.238, 0.031, 3.484, 0x895040, Fx.deck);
      for (const f of [-1, 1]) k.post(i * 0.744, 0.17, z + f * 1.456, 0.053, 0.024, brass, Fx.chrome, 6);
    }
    for (let j = 0; j < 4; j++)
      k.box(
        0,
        0.122,
        d * (5.427 + j * 0.591),
        2 * sqrt(r * r - (5.723 + j * 0.591) ** 2),
        0.026,
        0.569,
        beam,
        Fx.panel,
      );
    for (const sign of [-1, 1])
      k.local(5.92 * sign, 0, d * 6.374, 0, () => {
        k.box(0, 0.228, 0, 1.241, 0.224, 1.214, beam, Fx.panel);
        k.box(0, 0.444, 0, 1.136, 0.262, 1.093, red, Fx.lacquer);
        k.post(0, 0.547, 0, 0.294, 0.181, brass, Fx.chrome, 10);
        k.oval(0, 0.714, 0, 0.391, 0.368, 0.391, amber, Fx.lamp, 10, 6);
      });
  }
  k.post(0, 0.121, 0, 1.282, 0.063, brass, Fx.chrome, 32);
  k.post(0, 0.173, 0, 1.047, 0.084, beam, Fx.panel, 32);
  k.local(0, 0.282, 0, 0, () => k.pitch(0, -PI / 2, () => raisedLetters(k, "21", 0, 0, 0, 0.784, ivory, 1)));
}
function trackCrew(k: Kit) {
  for (const d of [-1, 1]) {
    k.local(2.401 * d, 0, 0, d < 0 ? 0 : PI, () => trolley(k, d < 0 ? red : brass));
    k.local(d * 6.451, 0, 0, 0, () => {
      k.box(0, 0.911, 0, 2.841, 1.439, 2.116, beam, Fx.panel);
      k.box(0, 1.614, 0, 2.822, 0.129, 2.087, brass, Fx.chrome);
      k.box(0, 2.261, 0, 2.691, 1.157, 2.031, bluish, Fx.glass);
      k.box(0, 2.882, 0, 3.112, 0.136, 2.34, red, Fx.lacquer);
      for (const f of [-1, 1]) {
        for (let i = -1; i <= 1; i++) k.box(i * 1.336, 2.248, 1.011 * f, 0.099, 1.236, 0.154, beam, Fx.chrome);
        k.local(0, 1.015, 1.068 * f, f < 0 ? PI : 0, () => raisedLetters(k, "WORKS", 0, 0, 0, 0.302, ivory, 1.211));
      }
      k.oval(0, 3.009, 0, 0.381, 0.301, 0.377, amber, Fx.lamp, 9, 6);
    });
  }
  k.local(4.581, 0.127, -0.317, PI * 0.414, () => person(k, 7261, "stand", false, "crew"));
}
export function transferTable(s: Scenery) {
  const { x, z } = pivot;
  const g = new Grounds(s, x, z);
  g.detail(0, 0, 205, base);
  for (let i = -12; i <= 12; i++) {
    const dx = (i * edge * 2) / 25;
    const half = sqrt(edge ** 2 - dx * dx);
    g.solid(dx, 0, (edge * 2) / 25 + 0.002, half * 2, Math.abs(dx) < 9 ? 8.437 : 1.062);
  }
  for (const d of [-1, 1]) {
    for (const i of [-2, -1, 0, 1, 2]) g.solid((7.116 + i * 0.686) * d, 9.437 - i * 0.516, 0.767, 0.638, 1.828);
    g.lamp(7.866 * d, 8.137, 13.44, 0xffb854, 0.49);
  }
  const k = new Kit();
  platform(k);
  k.local(0, 0, rail, 0, () => heritageCar(k));
  k.local(0, 0, -rail, 0, () => trackCrew(k));
  const table = s.view.mesh(k);
  table.position.set(x, 0, z);
  return (time: number) => {
    table.visible = table.position.distanceToSquared(s.view.camera.position) < 204 * 204;
    if (table.visible) table.rotation.y = indexPlate(time).angle;
  };
}
