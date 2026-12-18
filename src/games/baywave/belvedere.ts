import { glazing } from "./glasshouse";
import { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { TAU } from "./map";
import { cream, type Scenery } from "./scenery";
import { arch } from "./arcades";

const { sin, cos, PI } = Math;
const enamel = 0x196463,
  dusk = 0x1a4055,
  jade = 0x5ac4ac,
  brass = 0xe39f32,
  amber = 0xffd680,
  shell = 0xffefd0;

function lanternRoof(g: Grounds) {
  const windows = new Kit();
  const peak = (a: number, b: number): V => {
    const radius = 13.912 * cos(b);
    return [sin(a) * radius, 6.817 + 9.844 * sin(b), cos(a) * radius];
  };
  const start = (a: number): V => peak(a, 0);
  g.draw((k) => {
    for (let j = 0; j < 32; j++) {
      const a = (TAU * j) / 32,
        b = a + TAU / 32;
      const p = start(a),
        q = start(b);
      const band = (y: number, width: number, c: number, fx = Fx.paint) => {
        k.rod([p[0], y, p[2]], [q[0], y, q[2]], width, c, fx, 6, width, false);
      };
      band(6.117, 0.226, dusk);
      band(6.482, 0.149, brass, Fx.bronze);
      band(6.717, 0.276, enamel);
      band(5.979, 0.046, amber, Fx.lamp);
      const n = 9;
      for (let i = 0; i < n; i++) {
        const u = i * 0.148,
          v = u + 0.148;
        const A = peak(a, u),
          B = peak(b, u),
          C = peak(b, v),
          D = peak(a, v);
        if (i !== 0 && i !== n - 1) windows.quad(A, B, C, D, cream);
        else {
          k.quad(A, B, C, D, i === 0 ? (j % 2 === 0 ? jade : enamel) : brass, Fx.panel);
          k.quad(D, C, B, A, dusk, Fx.panel);
        }
        k.rod(A, D, j % 2 ? 0.066 : 0.118, j % 2 ? enamel : dusk, Fx.paint, 6, j % 2 ? 0.066 : 0.118, false);
        if (i % 3 === 0) k.rod(A, B, 0.061, brass, Fx.bronze, 5, 0.061, false);
        if (j % 4 === 0)
          k.rod([A[0], A[1] + 0.113, A[2]], [D[0], D[1] + 0.113, D[2]], 0.044, amber, Fx.lamp, 5, 0.044, false);
      }
      if (j % 8 !== 3 && j % 8 !== 5) continue;
      const [x, , z] = p;
      k.post(x, 0.01, z, 0.143, 6.343, enamel, Fx.paint, 8, 0.108);
      k.post(x, 0.01, z, 0.346, 0.894, dusk, Fx.cutStone, 8, 0.247);
      k.post(x, 0.83, z, 0.263, 0.168, brass, Fx.bronze, 8);
      k.post(x, 5.607, z, 0.157, 0.478, brass, Fx.bronze, 8, 0.483);
      k.post(x, 5.928, z, 0.487, 0.221, shell, Fx.paint, 8);
      for (const c of [a + TAU / 32, a - TAU / 32]) {
        const [u, , v] = peak(c, 0);
        k.rod([x, 4.013, z], [u, 6.271, v], 0.069, jade, Fx.paint, 6);
      }
      g.solid(x, z, 0.517, 0.517, 6.539);
    }
    k.post(0, 16.162, 0, 3.558, 0.413, dusk, Fx.paint, 24, 3.471);
    k.post(0, 16.517, 0, 3.107, 1.816, amber, Fx.lamp, 24, 2.682);
    for (let i = 0; i < 16; i++) {
      const a = (i * TAU) / 16,
        x = sin(a),
        z = cos(a);
      k.rod([3.146 * x, 16.514, 3.146 * z], [2.732 * x, 18.434, 2.732 * z], 0.126, enamel, Fx.paint, 6);
    }
    k.post(0, 18.217, 0, 3.584, 1.017, jade, Fx.panel, 24, 1.347);
    k.post(0, 19.177, 0, 1.517, 1.547, enamel, Fx.panel, 16, 0.156);
    k.post(0, 20.632, 0, 0.109, 1.841, brass, Fx.bronze, 8);
    k.oval(0, 21.627, 0, 1.214, 1.229, 1.223, brass, Fx.bronze, 11, 6);
    for (let i = 0; i < 4; i++) {
      const a = PI * (i + 0.5) * 0.5;
      const r = 13.97;
      const x = sin(a) * r,
        z = cos(a) * r;
      k.local(x, 0, z, a, () => {
        k.box(0, 0.489, 0, 4.971, 0.973, 0.682, dusk, Fx.cutStone);
        k.box(0, 1.025, 0, 5.042, 0.169, 0.753, brass);
        for (let n = -3; n <= 3; n++) {
          k.box(0.621 * n, 3.547, 0, 0.075, 4.911, 0.114, enamel);
          k.box(0.621 * n, 4.744, 0, 0.441, 0.441, 0.121, jade, Fx.panel, 0, 0, PI / 4);
        }
        k.box(0, 4.739, 0, 5.061, 0.104, 0.167, brass);
        k.box(0, 5.766, 0, 5.121, 0.099, 0.197, brass, Fx.bronze);
      });
      windows.local(x, 0, z, a, () => windows.front(0, 3.546, 0, 4.942, 5.138, cream));
      for (let n = -2; n <= 2; n++) {
        const h = (TAU * n) / 87;
        g.solid(x + r * cos(a) * h, z - r * sin(a) * h, 0.998, 0.981, 6.17);
      }
      k.local(0, 0, 0, a - PI * 0.25, () => {
        k.local(0, 0, 13.716, 0, () => {
          arch(k, 3.11, 2.843, 0.803, 0.47, cream, enamel, Fx.panel);
          k.box(0, 6.682, 0, 7.526, 0.239, 1.251, brass, Fx.bronze);
          for (const d of [-1, 1]) {
            k.post(d * 3.359, 0.124, 0.514, 0.129, 3.313, enamel, Fx.paint, 9);
            k.oval(d * 3.359, 3.708, 0.514, 0.547, 0.738, 0.547, amber, Fx.lamp, 8, 6);
            k.post(d * 3.359, 4.019, 0.514, 0.333, 0.28, brass, Fx.bronze, 8, 0.072);
          }
        });
      });
      for (const d of [-1, 1]) {
        const angle = a - 0.25 * PI;
        g.solid(
          13.724 * sin(angle) + 3.353 * d * cos(angle),
          13.724 * cos(angle) - 3.353 * d * sin(angle),
          0.765,
          0.821,
          3.581,
        );
      }
    }
  });
  glazing(g, windows);
}
function swifts(g: Grounds) {
  const k = new Kit();
  for (let i = 0; i < 27; i++) {
    const a = i * TAU * 0.3819,
      r = 3.9 + 3.382 * sin(i * 3.21 + 0.82) ** 2;
    const h = 6.213 + 2.571 * cos(a * 0.352) + 1.122 * sin(2.51 * i);
    k.local(sin(a) * r, h + 0.771, cos(a) * r, a, () => {
      const c = [amber, jade, 0xff7647, cream, 0x6fe6f2][i % 5];
      const beak: V = [0.612, 0.207, 0],
        tail: V = [-0.468, 0.062, 0],
        root: V = [-0.166, -0.151, 0];
      for (const d of [-1, 1]) {
        const shoulder: V = [0.076, 0.067, d * 0.193],
          wing: V = [-0.466, 0.296 + 0.389 * sin(a), 0.924 * d];
        const a1 = d > 0 ? shoulder : root,
          b1 = d > 0 ? root : shoulder;
        k.tri(beak, a1, b1, c);
        k.tri(tail, b1, a1, c);
        k.tri(shoulder, tail, wing, c, i % 5 === 0 ? Fx.lamp : Fx.paint);
        k.tri(shoulder, wing, tail, c);
        k.tri(shoulder, wing, beak, c);
        k.tri(shoulder, beak, wing, c);
      }
      k.post(0, 0.096, 0, 0.012, 13.57 - h, brass, Fx.bronze, 4);
      k.rod([0, 13.572 - h, 0], [0, 13.572 - h, 7.312 - r], 0.033, enamel, Fx.paint, 4);
    });
  }
  for (let j = 0; j < 26; j++) {
    const p = (i: number): V => [sin((i * TAU) / 26) * 7.312, 14.408, cos((i * TAU) / 26) * 7.312];
    k.rod(p(j), p(j + 1), 0.057, brass, Fx.bronze, 5, 0.057, false);
    if (j % 3 === 0) k.rod(p(j), [0, 16.386, 0], 0.044, enamel, Fx.paint, 5);
  }

  const birds = g.s.view.mesh(k);
  birds.position.set(g.x, 0, g.z);
  return (t: number) => {
    const p = g.s.view.camera.position;
    birds.visible = Math.abs(p.z - g.z) < 156 && Math.abs(p.x - g.x) < 154;
    if (birds.visible) birds.rotation.y = t * 0.0831;
  };
}
export function belvedere(s: Scenery) {
  const g = new Grounds(s, 37, -831.621);
  lanternRoof(g);
  g.draw((k) => {
    k.post(0, -0.014, 0, 14.447, 0.076, 0xbea386, Fx.tile, 40);
    for (let i = 0; i < 40; i++) {
      const a = (i * TAU) / 40,
        b = ((i + 1) * TAU) / 40;
      for (const radius of [4.611, 11.887, 14.207]) {
        const p = (t: number, r: number): V => [r * sin(t), 0.073, r * cos(t)];
        k.quad(p(b, radius), p(b, radius - 0.14), p(a, radius - 0.14), p(a, radius), brass, Fx.bronze);
      }
      const r = i % 5 ? 2.044 : 4.612;
      k.tri(
        [sin(a) * r, 0.076, cos(a) * r],
        [sin(a + 0.163) * 1.35, 0.076, cos(a + 0.163) * 1.35],
        [sin(a - 0.163) * 1.35, 0.076, cos(a - 0.163) * 1.35],
        i % 2 ? jade : dusk,
        Fx.paint,
      );
    }
    k.post(0, 0.062, 0, 1.362, 0.023, dusk, Fx.paint, 32);
    k.post(0, 0.083, 0, 1.157, 0.006, brass, Fx.bronze, 32);
    k.post(0, 0.088, 0, 0.963, 0.004, jade, Fx.paint, 16);
    k.flat(0, 0.049, 0, 6.607, 42.209, 0xd2b599, Fx.tile);
    k.flat(0, 0.049, 0.131, 65.99, 5.823, 0xd2b599, Fx.tile);
  });
  for (const d of [-1, 1]) {
    for (const side of [-1, 1]) {
      const x = d * 7.816,
        z = side * 7.562;
      const a = Math.atan2(-d, -side);
      g.seat(x, z, a);
      if (side === d) g.sitter(x, z, a);
      g.planter(d * 10.621, side * 5.886, 1.714, 2.961, dusk, true);
      g.planter(d * 6.077, side * 10.686, 2.868, 1.689, enamel, true);
      g.lamp(d * 6.781, side * 6.648, 13.45, amber, 0.834);
      for (let i = 0; i < 3; i++) {
        const u = d * (17.467 + 5.946 * i),
          v = side * (i % 2 ? 13.127 : 7.677);
        if (g.tree(u, v, 6.571 + i, side > 0 ? 4 : 3)) g.planter(u, v, 3.164, 2.911, 0x915138, true);
      }
      g.post(17.386 * d, 3.961 * side, enamel, amber);
      g.seat(26.711 * d, 4.068 * side, side > 0 ? PI : 0);
    }
  }
  s.city.promenade(37, -812, 37, -850, 4.572);
  s.city.promenade(6, -831.62, 68, -831.62, 3.722);
  g.finish(718);
  return swifts(g);
}
