import * as T from "three";
import { Fx, Kit, tone, type V } from "./kit";
import { TAU } from "./map";
import { person } from "./citizens";
import { fleetPiers, swell, waterLevel } from "./water";
import type { Scenery } from "./scenery";

const { sin, cos, PI, pow } = Math;
const hull = 0x17415a,
  body = 0xfce2af,
  oak = 0xa55835,
  cream = 0xfff2d6,
  gold = 0xffbc43,
  rust = 0xdb4431;
const green = 0x118981,
  marine = 0x14354e,
  steel = 0x8498a3,
  cord = 0x947044;

function hullPoint(t: number, h: number, d: number): V {
  const w = 1.492 * pow(1 - t ** 3.115, 0.886) * (1 - 0.47 * (1 - t) ** 4.219) * (0.446 + 0.622 * pow(h, 0.584));
  const b = -1.261 + 1.093 * t ** 4;
  const top = 1.071 + 0.683 * t ** 4 + 0.081 * (1 - t) ** 3;
  return [d * w, b + (top - b) * h, 10 * (t - 0.5) - 0.923 * (1 - h) * t ** 4];
}

function launch(k: Kit, c: number, id: number) {
  const n = 23;
  const bands = [0, 0.437, 0.492, 0.739, 0.829, 0.941, 1];
  for (let j = 0; j < n; j++) {
    const u = j / n,
      v = (j + 1) / n;
    const board = (t: number, d: number): V => {
      const [x, y, z] = hullPoint(t, 1, d);
      return [x, y - 0.187, z];
    };
    k.quad(board(u, -1), board(v, -1), board(v, 1), board(u, 1), 0xcc8852, Fx.deck);
    for (const d of [-1, 1]) {
      for (let l = 0; l < bands.length - 1; l++) {
        const a = hullPoint(u, bands[l], d),
          b = hullPoint(v, bands[l], d);
        const f = hullPoint(u, bands[l + 1], d),
          g = hullPoint(v, bands[l + 1], d);
        const shade = [0xb63f26, cream, c, body, c, hull][l];
        if (d > 0) k.quad(a, f, g, b, shade, Fx.siding);
        else k.quad(a, b, g, f, shade, Fx.siding);
      }
      const p = hullPoint(u, 1, d),
        q = hullPoint(v, 1, d);
      k.rod(p, q, 0.084, oak, Fx.deck, 7, 0.084, false);
      k.rod(board(u, d), board(v, d), 0.064, c, Fx.paint, 6, 0.062, false);
      if (j > 16 || j < 5) {
        const high = (t: number): V => {
          const [x, y, z] = hullPoint(t, 1, d);
          return [x, y + 0.576, z];
        };
        k.rod(high(u), high(v), 0.031, steel, Fx.chrome, 6, 0.031, false);
        if (j % 2 === 0) k.rod(p, high(u), 0.032, steel, Fx.chrome, 6, 0.032, false);
      }
    }
  }
  k.quad(hullPoint(0, 0, -1), hullPoint(0, 1, -1), hullPoint(0, 1, 1), hullPoint(0, 0, 1), c, Fx.deck);
  k.box(0, 1.656, 0.716, 2.436, 1.791, 2.443, body, Fx.siding);
  k.box(0, 1.497, 0.731, 2.473, 0.117, 2.479, c);
  k.box(0, 2.781, 0.749, 2.834, 0.261, 2.826, c, Fx.panel);
  k.box(0, 2.917, 0.728, 2.713, 0.079, 2.641, cream);
  for (const d of [-1, 1]) {
    k.box(d * 0.593, 2.243, 1.994, 1.118, 0.877, 0.099, marine, Fx.glass, -0.126);
    k.box(d * 1.217, 2.205, 0.74, 0.121, 0.915, 2.071, marine, Fx.glass);
    k.box(d * 1.258, 2.214, 0.764, 0.09, 0.954, 0.082, body);
    k.ring(d * 0.784, 1.866, -0.594, 0.346, 0.083, rust, Fx.white, 15);
    for (let i = 0; i < 4; i++) {
      const [x, y, z] = hullPoint(0.237 + i * 0.159, 1, d);
      k.rod([x, y, z], [x + 0.147 * d, 0.682, z], 0.025, cord, Fx.paint, 5);
      k.oval(x + 0.171 * d, 0.501, z, 0.279, 0.468, 0.287, i % 2 ? cream : 0xff8e2f, Fx.white, 7, 5);
    }
    k.post(d * 1.211, 0.791, -1.093, 0.047, 1.918, steel, Fx.chrome, 6);
  }
  k.box(0, 1.731, -0.546, 0.693, 1.843, 0.102, c, Fx.shutter);
  k.box(0, 2.693, -1.417, 2.774, 0.112, 1.591, cream, Fx.silk);
  k.post(0, 2.916, 0.28, 0.074, 3.033, marine, Fx.chrome, 7, 0.044);
  k.box(0, 4.177, 0.286, 1.672, 0.065, 0.055, steel, Fx.chrome);
  for (const d of [-1, 1]) {
    k.rod([0, 5.473, 0.296], [d * 1.277, 2.83, -0.456], 0.018, marine, Fx.paint, 4);
    k.post(d * 0.688, 4.211, 0.286, 0.096, 0.176, d > 0 ? 0xe9481e : 0x1dca88, Fx.lamp, 8);
  }
  k.oval(0, 5.973, 0.267, 0.217, 0.213, 0.243, 0xffcb68, Fx.lamp, 7, 4);
  k.rod([0, 5.735, 0.316], [0, 1.774, 4.963], 0.024, cord, Fx.paint, 4);
  k.rod([0, 5.386, 0.316], [0, 1.86, -4.779], 0.021, cord, Fx.paint, 4);
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 0.714;
    k.box(x, 1.051, -2.779, 0.688, 0.329, 1.064, green, Fx.panel);
    k.box(x, 1.231, -2.779, 0.612, 0.041, 0.944, marine);
    for (let j = 0; j < 6; j++)
      k.oval(x + ((j % 3) - 1) * 0.163, 1.271, -2.98 + (j % 2) * 0.433, 0.139, 0.172, 0.438, 0x99bbc3, Fx.chrome, 6, 4);
  }
  k.oval(0.767, 1.197, -3.998, 0.646, 0.696, 1.193, cord, Fx.mesh, 9, 7);
  if (id % 2 === 0) k.local(-0.49, 0.93, -3.796, 0.514 + PI, () => person(k, 368 + id, "stand"));
  const shade = tone(c, 1.163);
  k.tri([0, 5.746, 0.304], [0, 5.426, 0.288], [0.959, 5.638, 0.243], shade, Fx.flag);
  k.tri([0, 5.746, 0.304], [0.959, 5.638, 0.243], [0, 5.426, 0.288], shade, Fx.flag);
}

function mooring(k: Kit, x: number) {
  const poles: number[] = [];
  for (let j = 0; j < 7; j++) {
    const z = 1377.229 + j * 4.28;
    poles.push(z);
    for (const d of [-1, 1]) {
      const h = j === 6 ? 0.832 : j === 0 ? 0.193 : -0.318;
      k.post(x + d * 1.563, -3.3, z, 0.174, 3.3 + h, oak, Fx.deck, 9);
      k.post(x + d * 1.563, h - 0.189, z, 0.185, 0.213, cream, Fx.paint, 9);
      if (j === 6) k.post(x + d * 1.563, h, z, 0.148, 0.251, 0xffc077, Fx.lamp, 8);
    }
  }
  k.box(x, -0.893, 1389.95, 3.202, 0.436, 26.503, oak, Fx.deck);
  k.box(x, -0.158, 1377.402, 2.156, 0.249, 3.467, body, Fx.deck, 0.244);
  for (const d of [-1, 1]) {
    const xp = x + d * 1.534;
    for (let i = 0; i < 6; i++) {
      const z = poles[i];
      k.box(xp, -0.717, z + 2.149, 0.09, 0.09, 4.271, steel, Fx.chrome);
      if (i % 3 !== 2) {
        const end = xp + d * 1.594;
        const near = 1384.646 + 12.657 * (i >= 3 ? 1 : 0);
        k.rod([xp, -0.397, z], [end, -0.86, near + (i % 3 === 0 ? -3.216 : 2.567)], 0.041, cord, Fx.paint, 6);
      }
    }
    k.box(xp, -0.221, 1376.019, 0.116, 0.941, 0.116, steel, Fx.chrome);
  }
  k.post(x - 0.024, -0.67, 1401.694, 0.062, 6.23, cream, Fx.chrome, 8);
  for (let i = 0; i < 6; i++) {
    const angle = (TAU * i) / 6;
    k.oval(
      x + 0.119 * cos(angle),
      4.631 + 0.433 * sin(angle),
      1401.71,
      0.224,
      0.322,
      0.366,
      i % 2 ? gold : rust,
      Fx.lamp,
      7,
      4,
    );
  }
}

export function fishingHarbor(s: Scenery) {
  const k = new Kit();
  const hulls = [green, rust, 0x2072a7, 0xff8e29].map((c, i) => {
    launch(k, c, i);
    return k.build();
  });
  const boats: T.Mesh[] = [];
  fleetPiers.forEach((x, j) => {
    mooring(s.kit, x);
    s.flush(543);
    s.view.lamps.lamp(x, 1372.404, 5.972, 0xffd485, 0.432);
    for (let i = 0; i < 4; i++) {
      const d = i % 2 ? 1 : -1;
      const hull = new T.Mesh(hulls[(i + j) % 4], s.view.material);
      hull.position.set(x + d * 4.115, waterLevel, 1384.648 + (i > 1 ? 12.657 : 0));
      hull.rotation.order = "YXZ";
      hull.layers.enable(1);
      hull.visible = false;
      s.view.scene.add(hull);
      boats.push(hull);
    }
  });
  return (time: number) => {
    const eye = s.view.camera.position;
    for (const [i, b] of boats.entries()) {
      const p = b.position;
      b.visible = (p.x - eye.x) ** 2 + (p.z - eye.z) ** 2 < 521 ** 2;
      if (!b.visible) continue;
      p.y = waterLevel + 0.651 * swell(p.x, p.z, time);
      b.rotation.x = 0.025 * sin(time * 1.512 + i);
      b.rotation.y = i % 3 === 0 ? PI + 0.046 * sin(time * 0.629 + i) : 0.039 * cos(time * 0.663 + i);
      b.rotation.z = 0.053 * cos(time * 1.664 + i * 1.767);
    }
  };
}
