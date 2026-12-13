import { type Kit, Fx, type V } from "./kit";
import type { Scenery } from "./scenery";
import { Grounds } from "./grounds";
import { badge } from "./signs";
import { pennant } from "./beach";
import { regattaQuay, sailColors } from "./regatta";
const { cos, sin, PI } = Math;
const pearl = 0xfff6da,
  blue = 0x174370,
  foam = 0xe4f5ff,
  gold = 0xf8c646,
  orange = 0xfb4c21,
  iron = 0x243949;

function tent(k: Kit) {
  const ridge: V = [0, 3.628, 0];
  for (let i = 0; i < 4; i++) {
    const a = 0.785398 + i * PI * 0.5,
      b = a + PI * 0.5;
    const x = 2.344 * cos(a),
      z = 1.886 * sin(a);
    const u = 2.344 * cos(b),
      v = 1.886 * sin(b);
    k.post(x, 0.066, z, 0.069, 2.72, foam, Fx.chrome, 8);
    k.post(x, 0.056, z, 0.112, 0.337, iron, Fx.paint, 8);
    k.rod([x, 2.612, z], [u, 2.612, v], 0.067, foam, Fx.chrome, 6);
    for (let j = 0; j < 5; j++) {
      const point = (t: number, y: number): V => [x + ((u - x) * t) / 5, y, z + ((v - z) * t) / 5];
      const l = point(j, 2.729),
        r = point(j + 1, 2.729);
      const col = j % 2 ? pearl : blue;
      k.tri(l, r, ridge, col);
      k.tri(r, l, ridge, col);
      const sl = point(j, 2.479),
        sr = point(j + 1, 2.479);
      k.quad(l, r, sr, sl, col);
      k.quad(sl, sr, r, l, col);
      k.rod(sl, sr, 0.041, orange, Fx.paint, 6);
    }
  }
  k.box(0, 0.555, -0.783, 2.771, 0.978, 0.668, blue, Fx.panel);
  k.box(0, 1.069, -0.783, 2.866, 0.092, 0.739, 0xba713e, Fx.deck);
  k.box(0, 0.187, -0.783, 2.823, 0.126, 0.684, foam);
  k.local(0, 0.615, -1.129, PI, () => badge(k, 0, 0, 0, 2.368, 0.617, "regatta"));
  k.box(0, 1.78, 1.259, 2.687, 1.31, 0.069, blue);
  badge(k, 0, 1.781, 1.299, 2.658, 1.143, "regatta");
  k.local(0, 1.781, 1.218, PI, () => badge(k, 0, 0, 0, 2.671, 1.115, "regatta"));
  k.box(0, 2.581, -0.754, 2.642, 0.05, 0.128, 0xffdb99, Fx.lamp);
  k.post(0, 3.61, 0, 0.101, 0.219, gold, Fx.chrome, 8, 0.051);
  pennant(k, 0, 3.611, 0, orange, 0.553);
}

function lifering(k: Kit) {
  const pt = (a: number): V => [0.379 * cos(a), 0.379 * sin(a), 0];
  for (let i = 0; i < 20; i++) {
    const a = PI * i * 0.1,
      b = a + PI * 0.1;
    k.rod(pt(a), pt(b), 0.1, i % 5 === 0 ? pearl : orange, Fx.paint, 8, 0.1, false);
  }
}
export function sailingClub(s: Scenery) {
  const g = new Grounds(s, regattaQuay.x, 1372.027);
  const x = -3.538;
  g.solid(x, 0, 3.426, 2.71, 3.393);
  g.draw((k) => {
    k.local(x, 0, 0, 0, () => tent(k));
    for (const d of [-1, 1]) {
      const u = d * 1.861;
      k.post(u, 0.049, 1.322, 0.226, 0.23, iron, Fx.paint, 8);
      k.post(u, 0.212, 1.322, 0.088, 4.423, blue, Fx.paint, 8, 0.068);
      k.post(u, 1.846, 1.322, 0.094, 0.967, pearl, Fx.paint, 8);
      pennant(k, u, 4.437, 1.322, d < 0 ? blue : orange, 0.794);
      k.box(3.734, 0.683, d * 0.683, 2.177, 0.147, 0.139, 0xc87638, Fx.deck);
      for (let j = 0; j < 5; j++) k.box(2.814 + j * 0.46, 0.669, d * 0.699, 0.117, 1.228, 0.127, foam);
    }
    k.box(0, 4.174, 1.322, 3.857, 1.169, 0.148, gold);
    badge(k, 0, 4.172, 1.401, 3.677, 1.051, "regatta");
    k.local(0, 4.172, 1.243, PI, () => badge(k, 0, 0, 0, 3.677, 1.051, "regatta"));
    k.box(0, 3.589, 1.33, 3.416, 0.04, 0.086, 0xffdf94, Fx.lamp);
    for (let i = 0; i < 4; i++) {
      const u = 3.044 + i * 0.463;
      const col = sailColors[i];
      k.oval(u, 1.347, 0, 0.321, 2.674 + 0.109 * i, 0.794, col, Fx.paint, 9, 8, 0, 0, -0.052, 0.758);
      k.oval(u, 1.347, -0.055, 0.343, 2.291, 0.799, foam, Fx.paint, 9, 8, 0, 0, -0.052, 0.812);
      k.oval(u, 1.347, -0.069, 0.346, 1.647, 0.806, col, Fx.paint, 9, 8, 0, 0, -0.052, 0.812);
    }
    k.box(3.736, 1.091, -0.763, 2.225, 0.142, 0.144, blue, Fx.paint);
    k.local(3.742, 1.076, -0.877, 0, () => lifering(k));
  });
  for (const d of [-1, 1]) g.solid(d * 1.861, 1.322, 0.292, 0.291, 4.373);
  g.solid(3.747, -0.154, 2.353, 1.803, 2.718);
  g.guest(x + 0.462, -0.127, PI - 0.177);
  g.guest(2.212, -1.288, -1.937);
  g.lamp(0, 0.182, 7.978, 0xffcd87, 0.572);
  g.detail(x - 0.586, -0.822, 74, (k) => {
    for (let i = 0; i < 4; i++) {
      k.box(i * 0.173, 1.147, -0.027, 0.137, 0.065, 0.34, sailColors[i], Fx.paint, 0.04, 0.114 * sin(i * 3));
    }
    k.box(0.894, 1.147, 0.036, 0.465, 0.042, 0.32, pearl, Fx.paint, 0, 0.35);
    k.box(0.957, 1.176, -0.042, 0.299, 0.021, 0.018, iron);
    k.post(1.552, 1.116, 0.077, 0.084, 0.227, blue, Fx.paint, 7, 0.098);
    k.post(1.552, 1.326, 0.077, 0.108, 0.031, foam, Fx.paint, 10);
  });
  g.finish(398);
}
