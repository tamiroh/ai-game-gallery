import { Fx, Kit, tone, type V } from "./kit";
import { starHill, TAU, height, dice } from "./map";
import { bench, shrub, foliage, vending, iron, cream, type Scenery } from "./scenery";
import { pot } from "./architecture";
import { person } from "./citizens";

const { x, y } = starHill,
  z = starHill.z - 17.8;
const blue = 0x303452,
  brass = 0xd5923e,
  alloy = 0xc6d1d5,
  milk = 0xfff6e1,
  starlight = 0x6feaff;
const radius = 12.592;
function dome(s: Scenery) {
  const k = new Kit();
  const at = (i: number, j: number, r = radius): V => {
    const a = (i * Math.PI) / 38,
      b = (j * Math.PI) / 30;
    return [Math.sin(a) * r, Math.cos(a) * Math.sin(b) * r, Math.cos(a) * Math.cos(b) * r];
  };
  for (let i = -19; i < 19; i++)
    for (let j = 0; j < 30; j++) {
      if (j < 17 && Math.abs(i + 0.5) < 3) continue;
      const col = j === 0 || j === 29 ? blue : j === 1 || j === 28 ? alloy : (i + j) % 2 ? milk : 0xf8f1de;
      k.quad(at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1), col, Fx.paint);
      if (j < 17 && Math.abs(i + 0.5) < 9) {
        const b = i < 0 ? -3 : 9,
          a = i < 0 ? -9 : 3;
        if (i >= a && i < b) {
          const r = radius + 0.4;
          k.quad(at(i, j, r), at(i + 1, j, r), at(i + 1, j + 1, r), at(i, j + 1, r), j % 2 === 0 ? alloy : 0xd8e1eb);
        }
      }
    }
  for (let i = -17; i <= 17; i++)
    if (i % 3 === 0 || Math.abs(i) === 8) {
      const border = Math.abs(i) === 3;
      for (let j = 0; j < 30; j++) {
        const r = Math.abs(i) <= 9 && j < 18 ? radius + 0.413 : radius;
        if (i === 0 && j < 17) continue;
        k.rod(
          at(i, j, r),
          at(i, j + 1, r),
          border ? 0.26 : 0.062,
          border ? blue : 0x98a8bb,
          Fx.paint,
          5,
          border ? 0.26 : 0.062,
          false,
        );
        if (j < 17 && border)
          k.rod(at(i, j, r + 0.215), at(i, j + 1, r + 0.215), 0.073, 0xffb04f, Fx.lamp, 5, 0.073, false);
      }
    }
  k.post(0, -0.2, 0, 12.641, 0.372, blue, Fx.paint, 56);
  k.post(0, 0.17, 0, 12.705, 0.169, alloy, Fx.paint, 56);
  k.post(0, 0.287, 0, 12.74, 0.049, 0x91edff, Fx.neon, 56);
  const barrel = (d: number, u = 0, v = 0): V => [u, 0.66318 * d + 0.74844 * v, 0.74844 * d - 0.66318 * v];
  const disc = (d: number, dd: number, r: number, c: number, fx = Fx.paint, w = r) => {
    k.rod(barrel(d), barrel(d + dd), r, c, fx, 32, w);
  };
  disc(-4, 12, 2.541, blue);
  disc(7.4, 2.1, 2.676, iron, Fx.paint, 2.303);
  disc(9.5, 10.031, 2.26, cream);
  for (const d of [12.7, 13.1, 16.1, 18.697]) disc(d, 0.263, 2.321, blue);
  disc(16.36, 0.106, 2.354, brass, Fx.lamp);
  disc(18.823, 1.833, 2.409, blue);
  disc(20.306, 0.422, 2.483, brass);
  disc(20.681, 0.147, 2.192, 0x1f213c);
  disc(20.82, 0.038, 1.915, 0x224588, Fx.glass);
  disc(20.85, 0.024, 1.622, 0x385ea5, Fx.windshield);
  for (let i = 0; i < 16; i++) {
    const a = (i * TAU) / 16;
    k.rod(
      barrel(20.684, Math.sin(a) * 2.303, Math.cos(a) * 2.303),
      barrel(20.742, Math.sin(a) * 2.303, Math.cos(a) * 2.303),
      0.078,
      alloy,
    );
    if (i % 2 === 0)
      k.rod(
        barrel(13.36, Math.sin(a) * 2.29, Math.cos(a) * 2.29),
        barrel(18.74, Math.sin(a) * 2.29, Math.cos(a) * 2.29),
        0.061,
        alloy,
      );
  }
  const cap = s.view.mesh(k);
  cap.position.set(x, y + 9.55, z);
  for (let i = 0; i < 20; i++)
    for (const r of [0, 8, 15]) {
      const a = (i * TAU) / 20;
      s.airspace.reserve(x + r * Math.sin(a), z + r * Math.cos(a), y + 25.871);
    }
  return (time: number) => {
    cap.rotation.y = 0.546 + 0.469 * Math.sin(time * 0.0671);
  };
}
function panel(k: Kit, angle: number) {
  k.local(0, 0, 0, angle, () => {
    k.box(0, 4.527, 12.312, 0.205, 7.551, 0.399, 0xd7cbbd);
    for (const h of [2.507, 6.397]) {
      k.box(1.593, h, 12.15, 2.684, 2.361, 0.19, blue, Fx.paint, 0, 0.131);
      k.local(1.593, h, 12.15, 0.131, () => {
        k.front(0, 0, 0.104, 2.51, 2.224, 0x77acdb, Fx.window + 5);
        for (let n = -1; n <= 1; n++) k.box(n * 0.661, 0, 0.168, 0.049, 2.351, 0.082, blue);
        k.box(0, 0.567, 0.19, 2.641, 0.061, 0.07, iron);
        k.box(0, -1.191, 0.169, 2.794, 0.107, 0.472, alloy);
      });
    }
    k.box(0, 8.529, 13.286, 0.141, 1.118, 0.107, blue);
    k.box(1.747, 8.971, 13.061, 3.517, 0.049, 0.049, blue, Fx.paint, 0, 0.131);
    k.box(1.747, 8.563, 13.061, 3.517, 0.042, 0.04, blue, Fx.paint, 0, 0.131);
    k.box(1.747, 8.886, 13.061, 3.517, 0.062, 0.063, starlight, Fx.lamp, 0, 0.131);
    if (Math.sin(angle * 3) > 0.15) {
      k.box(0, 4.436, 12.628, 0.169, 0.528, 0.31, blue);
      k.box(0, 4.432, 12.803, 0.128, 0.411, 0.073, 0xffc479, Fx.neon);
    }
  });
}
function star(k: Kit, x: number, y: number, z: number, r: number) {
  const p = (j: number): V => {
    const a = (j * TAU) / 8,
      q = j % 2 ? 0.327 * r : r;
    return [x + Math.sin(a) * q, y + Math.cos(a) * q, z];
  };
  for (let j = 0; j < 8; j++) k.tri([x, y, z + 0.316 * r], p(j + 1), p(j), 0xffd359, Fx.lamp);
}
function base(s: Scenery) {
  const k = s.kit;
  k.post(0, -0.17, 0, 12.25, 8.16, cream, Fx.concrete, 48);
  k.post(0, -0.15, 0, 12.634, 1.116, 0x545e77, Fx.brick, 48);
  k.post(0, 4.029, 0, 12.545, 0.214, blue, Fx.paint, 48);
  k.post(0, 7.771, 0, 13.632, 0.407, alloy, Fx.paint, 48);
  k.post(0, 8.169, 0, 12.15, 1.366, blue, Fx.paint, 48);
  k.post(0, 9.157, 0, 13.11, 0.312, alloy, Fx.paint, 48);
  for (let i = 1; i < 22; i++) panel(k, (i * TAU) / 24);
  panel(k, (22 * TAU) / 24);
  k.box(0, 2.705, 11.664, 10.972, 5.59, 4.408, blue);
  k.box(0, 3.754, 13.469, 11.388, 0.466, 4.611, alloy);
  k.box(0, 4.228, 13.54, 11.046, 0.494, 3.996, blue);
  k.box(0, 4.551, 13.51, 11.32, 0.162, 4.228, brass);
  k.box(0, 6.07, 13.866, 10.114, 2.993, 2.763, 0x272944);
  k.front(0, 6.08, 15.267, 9.892, 2.736, 0xffffff, Fx.outing + 5);
  k.box(0, 1.699, 13.93, 7.558, 3.412, 0.195, iron);
  for (let i = 0; i < 6; i++) {
    const w = 1.237 * (i - 2.5);
    k.front(w, 1.727, 14.064, 1.151, 3.233, 0x88c0d3, Fx.glass);
    k.box(w, 1.56, 14.077, 1.19, 0.12, 0.031, starlight, Fx.lamp);
    k.box(w, 2.934, 14.086, 1.19, 0.096, 0.027, brass);
    if (i === 2 || i === 3) k.box(w * 0.34, 1.387, 14.157, 0.097, 0.615, 0.172, alloy);
  }
  for (const u of [-1, 1]) {
    k.post(u * 5.153, -0.043, 15.238, 0.21, 3.684, cream);
    k.post(u * 5.153, 0.034, 15.238, 0.273, 0.54, brass);
    k.post(u * 5.153, 3.069, 15.238, 0.211, 0.146, brass, Fx.neon);
    star(k, u * 4.551, 2.16, 13.892, 0.687);
    star(k, u * 4.942, 1.372, 13.892, 0.296);
    star(k, u * 4.175, 2.81, 13.892, 0.211);
    k.box(u * 2.377, 3.486, 14.838, 3.965, 0.095, 0.263, 0xffdfa6, Fx.lamp);
    pot(k, u * 6.615, 0.079, 13.234, 1.366, 8319 + u, true);
    s.city.solid(x + u * 6.61, z + 13.24, 0.882, 0.868, 1.453);
    s.city.solid(x + u * 5.153, z + 15.238, 0.479, 0.473, 4.59);
    s.view.lamps.lamp(x + u * 5.23, z + 15, 11, 0xffb367, 0.68);
  }
  s.city.solid(x, z + 12, 11, 4.05, 7.41);
  for (let i = -6; i <= 6; i++) {
    const d = 2 * Math.sqrt(12.364 ** 2 - Math.min(12, Math.abs(i) * 1.868) ** 2);
    s.city.solid(x + i * 1.868, z, 1.884, d, 22.34);
  }
  s.city.footprints.push({ x, z, w: 21.594, d: 21.594 });
}
function orrery(k: Kit) {
  k.post(0, 0, 0, 1.388, 0.361, blue, Fx.stone, 20);
  k.post(0, 0.35, 0, 1.082, 0.147, brass, Fx.paint, 20);
  k.post(0, 0.48, 0, 0.953, 0.914, iron, Fx.paint, 20, 0.674);
  k.post(0, 1.361, 0, 0.712, 0.063, 0xffbc4d, Fx.neon, 16);
  k.ring(0, 3.431, 0, 2.069, 0.082, brass, Fx.paint, 48);
  k.oval(0, 3.429, 0, 0.79, 0.787, 0.784, 0xffc657, Fx.neon, 20, 14);
  const planets = [0x9ef7e5, 0xf5655e, 0x857ffd, 0x9fcedf];
  for (let i = 0; i < 4; i++)
    k.local(0, 3.43, 0, 0.431 + (i * TAU) / 4, () => {
      const r = 0.91 + i * 0.353;
      k.ring(0, 0, 0, r, 0.03, alloy, Fx.paint, 40);
      const p = 0.979 + i * 1.91;
      k.oval(r * Math.sin(p), r * Math.cos(p), 0, 0.337, 0.337, 0.337, planets[i], Fx.lamp, 10, 7);
    });
}
export function observatory(s: Scenery) {
  const k = s.kit;
  k.local(x, y, z, 0, () => {
    k.post(0, -0.08, 0, 18.31, 0.12, 0xc7bbab, Fx.stone, 60);
    k.flat(0, 0.0425, 17.6, 32.544, 12.548, 0xad9d92, Fx.tile);
    k.flat(0, 0.041, 24.471, 19.431, 2.673, 0xad9d92, Fx.tile);
    k.post(0, 0.043, 20.308, 4.303, 0.01, blue, Fx.paint, 48);
    k.post(0, 0.052, 20.308, 4.173, 0.011, brass, Fx.paint, 48);
    k.post(0, 0.062, 20.308, 4.083, 0.011, blue, Fx.paint, 48);
    for (let i = 0; i < 16; i++)
      k.local(0, 0.077, 20.308, (i * TAU) / 16, () => {
        const r = i % 4 === 0 ? 4.008 : i % 2 ? 2.411 : 3.497;
        k.tri([0, 0, 0], [0, 0, r], [0.632, 0, 1.321], cream);
        k.tri([0, 0, 0], [-0.632, 0, 1.321], [0, 0, r], brass);
        k.flat(0, 0, 3.986, 0.044, 0.161, 0xffec9b, Fx.lamp);
      });
    base(s);
    k.local(-11.733, 0.051, 17.127, 0.628, () => orrery(k));
    s.city.solid(x - 11.733, z + 17.127, 2.561, 2.554, 5.421);
    vending(k, 11.124, 0.051, 13.473, 0.314, true);
    s.city.solid(x + 11.124, z + 13.473, 1.349, 1.274, 1.985);
    for (const d of [-1, 1]) {
      bench(k, 14.661, 0.048, 18.531 + 2.248 * d, -Math.PI / 2);
      s.city.solid(x + 14.661, z + 18.531 + 2.248 * d, 0.764, 2.511, 1.289);
      for (let i = 0; i < 6; i++) {
        const u = i * 0.881;
        shrub(k, d * 15.721, 0.032, 12.198 + u, 1.67, 1.052, 1.412);
      }
      s.city.solid(x + 15.721 * d, z + 14.367, 1.367, 5.827, 1.167);
      k.post(15.716 * d, 0.034, 18.842, 0.111, 3.403, blue);
      k.post(15.716 * d, 3.346, 18.842, 0.291, 0.311, brass, Fx.paint, 8, 0.158);
      k.oval(15.716 * d, 3.882, 18.842, 0.604, 0.683, 0.605, cream, Fx.lamp);
      s.city.solid(x + 15.716 * d, z + 18.842, 0.26, 0.26, 4.13);
    }
  });
  s.flush();
  s.detail(x, z, 86, (k) => {
    for (const [u, v, a, b] of [
      [-8.011, 15.731, 4.479, 846],
      [-9.014, 15.521, 2.12, 2621],
      [10.478, 17.781, 1.531, 49853],
      [9.93, 16.736, 2.512, 9127],
    ]) {
      k.local(x + u, y + 0.062, z + v, a, () => person(k, b, "stand"));
    }
  });
  const r = dice(875);
  for (let i = 0; i < 32; i++) {
    const a = (i * TAU) / 32,
      range = 23 + r() * 10;
    const u = x + Math.sin(a) * range,
      v = z + Math.cos(a) * range;
    if (v > z + 14 || i % 6 === 0) continue;
    const high = 4.261 + r() * 4.377;
    foliage(k, u, height(u, v), v, high, i + 4213, false, tone(i % 7 === 0 ? 0xc8522e : 0x578634, 0.81 + 0.28 * r()));
    s.city.solid(u, v, 0.471, 0.444, high);
  }
  s.flush(376);
  return dome(s);
}
