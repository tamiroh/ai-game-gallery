import { viewingTea } from "./pier-teahouse";
import { tideDragon } from "./tide-dragon";
import { treasureShip } from "./treasure-ship";
import { festivalGuest } from "./dance";
import { festivalPath } from "./festival-ways";
import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { festival, TAU, wharf } from "./map";
import { strings, table } from "./quayside";
import { bench, cream, lantern, type Scenery } from "./scenery";

const { sin, cos, PI } = Math;
const sun = 0xffaa27,
  red = 0xcc2c22,
  night = 0x212342,
  light = 0xffd47a;
const shades = [0xea4526, 0x244784, 0x188c89, 0xce2954];
const lane = 1422.429;
function compass(k: Kit) {
  const p = (i: number, r: number, y: number): V => [r * sin((TAU * i) / 160), y, r * cos((TAU * i) / 160)];
  for (const [i, [r, c]] of [
    [12.258, 0x9b4631],
    [12.053, 0xffdc8c],
    [11.943, 0x2b4563],
    [10.873, 0x992f30],
    [10.664, 0xffd671],
    [10.522, 0xb0674a],
    [4.412, 0x25475e],
    [4.216, 0xebaf51],
    [4.109, 0xb5643d],
    [2.642, 0x9f3542],
    [2.421, 0xffcf70],
  ].entries()) {
    k.post(0, 0.046 + 0.0019 * i, 0, r, 0.007, c, Fx.deck, 80);
  }
  for (let i = 0; i < 40; i++) {
    const j = 4 * i,
      a = (TAU * j) / 160;
    const c = i % 2 ? 0xffcb66 : cream;
    k.quad(
      p(j, 11.891, 0.076),
      p(j + 1.59, 11.428, 0.076),
      p(j, 10.941, 0.076),
      p(j - 1.59, 11.428, 0.076),
      c,
      Fx.marking,
    );
    const v = i % 2 === 0 ? 9.967 : 8.514;
    k.tri(
      p(j, 4.798, 0.077),
      p(j - 1.39, v - 0.871, 0.077),
      p(j + 1.39, v - 0.871, 0.077),
      i % 2 ? red : 0xfcad46,
      Fx.deck,
    );
    k.tri(p(j + 1.39, v - 0.871, 0.077), p(j - 1.39, v - 0.871, 0.077), p(j, v, 0.077), c, Fx.deck);
    k.local(sin(a) * (v + 0.31), 0.077, cos(a) * (v + 0.31), a, () => {
      k.post(0, 0, 0, 0.147, 0.021, night, Fx.lacquer, 8);
      k.post(0, 0.02, 0, 0.115, 0.009, i % 3 === 1 ? 0xff4b25 : light, Fx.lamp, 8);
    });
  }
  for (let i = 0; i < 16; i++) {
    const j = i * 10;
    k.quad(
      p(j, 3.902, 0.079),
      p(j + 2.14, 3.32, 0.079),
      p(j, 2.738, 0.079),
      p(j - 2.14, 3.32, 0.079),
      cream,
      Fx.marking,
    );
  }
}
function planks(s: Scenery) {
  const k = s.kit;
  const { x, z, w, d } = festival;
  k.flat(x, 0.018, z, w, d, 0xbd815b, Fx.deck);
  for (let i = 0; i <= 25; i++) {
    const u = x + w * (i / 25 - 0.5);
    k.flat(u, 0.021, z, 0.246, d, 0x855349, Fx.deck);
    k.flat(u + 0.215, 0.021, z, 0.062, d, 0xffd592);
    for (const y of [1403, 1445.14]) {
      k.box(u, 0.027, y, 0.555, 0.019, 0.548, 0x713e32, Fx.woodgrain, 0, 0.785);
      k.post(u, 0.038, y, 0.128, 0.035, sun, Fx.chrome, 8);
    }
  }
  for (const [j, v] of [1405.994, lane, 1438.422].entries()) {
    const broad = j === 1;
    const width = broad ? 9.147 : 4.159;
    k.flat(x, 0.027, v, w, width, broad ? 0xc0774e : 0xc2865e, Fx.deck);
    for (const e of [-1, 1]) {
      k.flat(x, 0.033, v + e * width * 0.5, w, broad ? 0.577 : 0.228, broad ? 0xa4352c : 0x914838, Fx.deck);
      k.flat(x, 0.036, v + e * (width * 0.5 - 0.187), w, 0.077, cream, Fx.marking);
      if (!broad) continue;
      for (let i = 0; i < 93; i++) {
        const u = x + (i - 46) * 3.152;
        k.box(u, 0.038, v + e * 4.473, 0.376, 0.009, 0.382, 0xffac57, Fx.woodgrain, 0, 0.785);
      }
    }
    festivalPath(s, -9.04, v, 280.172, v, broad ? 5.317 : 2.644);
  }
  for (const [u, start, end] of [
    [-7.718, 1405.994, 1438.422],
    [17.927, 1405.994, 1438.422],
    [43.873, 1405.994, 1438.422],
    [69.584, 1405.994, 1438.422],
    [94.896, 1405.994, 1438.422],
    [110.964, 1398, 1438.422],
    [125, 1421, 1446.182],
    [139.036, 1405.994, 1438.422],
    [155.104, 1405.994, 1438.422],
    [180.418, 1405.994, 1438.422],
    [206.128, 1405.994, 1438.422],
    [231.961, 1405.994, 1438.422],
    [249, 1405.994, 1445],
    [277.611, 1405.994, 1438.422],
  ]) {
    festivalPath(s, u, start, u, end, u === 125 ? 4.649 : 2.913);
    if (u !== 125)
      for (const e of [-1, 1])
        k.flat(u + e * 1.942, 0.043, (start + end) * 0.5, 0.072, end - start, 0xf3b879, Fx.marking);
  }
  for (const u of [7, 59, 125, 161, 213, 265]) if (u !== 125) festivalPath(s, u, 1398, u, 1405.994, 2.571);
  k.local(wharf.x, 0, wharf.z, 0, () => compass(k));
  s.flush(768);
}
function railLight(k: Kit, c: number) {
  k.post(0, 0, 0, 0.123, 4.552, night, Fx.lacquer, 8, 0.099);
  k.post(0, 0, 0, 0.206, 0.93, red, Fx.lacquer);
  k.post(0, 0.839, 0, 0.204, 0.151, sun, Fx.chrome);
  k.post(0, 3.776, 0, 0.136, 0.173, sun, Fx.chrome, 10, 0.296);
  k.post(0, 3.943, 0, 0.366, 0.103, night, Fx.lacquer, 10);
  k.oval(0, 4.571, 0, 0.816, 1.204, 0.816, c, Fx.ricePaper, 10, 8, 0, 0, 0, 0.587);
  for (const y of [4.177, 4.952]) k.post(0, y, 0, 0.423, 0.067, cream, Fx.ricePaper, 10);
  k.post(0, 5.166, 0, 0.342, 0.094, night, Fx.lacquer, 10);
  k.post(0, 5.238, 0, 0.448, 0.273, night, Fx.roof, 10, 0.097);
  k.oval(0, 5.541, 0, 0.143, 0.191, 0.147, sun, Fx.chrome, 7, 4);
  for (let j = 0; j < 4; j++)
    k.local(0, 4.593, 0, PI * j * 0.5, () => {
      k.box(0, 0, 0.407, 0.248, 0.252, 0.057, night, Fx.paint, 0, 0, 0.784);
      k.front(0, 0, 0.439, 0.111, 0.114, light, Fx.lamp);
    });
}
function waterfront(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  for (let i = 1; i < 25; i++) {
    const x = -12 + i * 11.8;
    if (Math.abs(x - wharf.x) < 25.5 || Math.abs(x - 249) < 8.313) continue;
    g.draw((k) => k.local(x, 0.019, 1446.827, 0, () => railLight(k, i % 3 === 0 ? 0xff6331 : 0xffac55)));
    g.solid(x, 1446.827, 0.396, 0.396, 5.483);
    g.lamp(x, 1445.414, 11.623, i % 3 === 0 ? 0xff7834 : 0xffbd66, 0.947);
    g.detail(x, 1442.52, 88, (k) => {
      for (const d of [-1, 1]) bench(k, 2.728 * d, 0.026, 0);
    });
    for (const d of [-1, 1]) g.solid(x + d * 2.728, 1442.52, 2.354, 0.808, 1.124);
    if (i % 3 !== 0) g.sitter(x + cos(i * 2.217) * 0.381 + (i % 2 ? -2.728 : 2.728), 1442.52);
    if (i % 2 === 0) g.planter(x, 1442.469, 2.178, 1.261, shades[i % 3], true);
    const v = x + (i % 3 === 1 ? -4.367 : 4.387);
    g.guest(v, 1447.183, PI + 0.17 * sin(i), 0.027, i % 4 === 2 ? "camera" : "admire");
    if (i % 4 === 0) g.guest(v - 0.917, 1447.328, PI - 0.118);
    if (i % 5 === 0) s.flush(284);
  }
  for (const e of [-1, 1]) {
    for (const [i, d] of [6.313, 7.18, 11.787, 12.774, 16.733, 18.84, 19.874].entries()) {
      const x = 125 + d * e;
      const z = 1447.179 + cos(i) * 0.45;
      const angle = PI + e * 0.117;
      if (i === 0 || i === 4) {
        g.detail(x, z, 84, (k) => k.local(0, 0.033, 0, 0, () => festivalGuest(k, (i + e + 2) % 4)), angle);
        g.solid(x, z, 0.56, 0.55, 1.811);
      } else g.guest(x, z, angle, 0.032, i % 3 ? "admire" : "camera");
    }
  }
  for (const d of [-1, 1]) {
    const x = wharf.x + 19.539 * d;
    for (const z of [1412.179, 1432.549]) {
      g.planter(x, z, 2.839, 4.583, d < 0 ? 0xa73b4c : night, true);
      g.lamp(x, z, 14.393, 0xff944c, 0.716);
      g.draw((k) => k.local(x, 0.041, z, 0, () => railLight(k, d < 0 ? 0xff6842 : 0xffb942)));
      for (const e of [-1, 1]) g.seat(x + 2.187 * e, z, PI * e * 0.5);
      if (z < 1420) g.sitter(x - 2.187 * d, z - 0.362, -PI * d * 0.5);
    }
    g.lamp(125 + d * 7.55, 1447.193, 11.331, 0xff9c5c, 0.493);
    g.lamp(125 + d * 18.678, 1447.192, 9.388, 0xffa259, 0.417);
    for (const u of [4.89, 9.62, 14.875, 21.991])
      g.draw((k) => {
        const px = 125 + d * u;
        k.post(px, 0.019, 1448.771, 0.098, 1.376, night, Fx.lacquer);
        k.post(px, 1.273, 1448.771, 0.169, 0.169, sun, Fx.chrome);
        k.oval(px, 1.615, 1448.771, 0.399, 0.432, 0.397, 0xff883e, Fx.ricePaper);
        k.post(px, 1.799, 1448.771, 0.169, 0.113, night, Fx.lacquer);
      });
  }
  g.finish(332);
}

function firework(k: Kit, c: number) {
  for (let j = 0; j < 32; j++) {
    const a = (TAU * j) / 32;
    const r = j % 2 === 0 ? 2.54 : 2.078;
    const point = (s: number): V => [s * sin(a), s * cos(a), 0];
    k.rod(point(0.513), point(r), 0.041, night, Fx.chrome, 5);
    k.rod(point(0.643), point(r - 0.377), 0.052, j % 2 ? c : light, Fx.ricePaper, 6, 0.09);
    k.oval(...point(r), 0.271, 0.273, 0.264, j % 2 ? cream : c, Fx.ricePaper, 7, 4);
    k.oval(...point(1.02), 0.21, 0.21, 0.321, light, Fx.lamp, 6, 4);
  }
  k.rod([0, 0, -0.187], [0, 0, 0.19], 0.707, sun, Fx.chrome, 18);
  k.oval(0, 0, 0, 1.196, 1.181, 0.847, c, Fx.ricePaper, 14, 9);
  k.ring(0, 0, 0, 1.821, 0.047, night, Fx.lacquer, 28);
}
function gate(s: Scenery, x: number, d: number) {
  const g = new Grounds(s, x, lane);
  g.draw((k) =>
    k.local(0, 0, 0, PI / 2, () => {
      for (const e of [-1, 1]) {
        const u = e * 6.087;
        k.post(u, 0.012, 0, 0.719, 0.273, night, Fx.stone, 10, 0.615);
        k.post(u, 0.238, 0, 0.494, 6.763, red, Fx.lacquer, 10, 0.367);
        k.post(u, 0.277, 0, 0.533, 0.912, night, Fx.lacquer, 10, 0.512);
        for (const y of [1.149, 5.827, 6.822]) k.post(u, y, 0, y < 2 ? 0.523 : 0.439, 0.163, sun, Fx.chrome, 10);
        k.rod([u, 5.124, 0], [u - e * 1.918, 6.798, 0], 0.174, red, Fx.lacquer);
        k.box(u, 6.889, 0, 1.929, 0.254, 1.986, cream, Fx.paint);
        k.box(u, 7.144, 0, 2.426, 0.259, 2.354, night, Fx.roof);
        k.post(u, 7.316, 0, 1.264, 0.827, night, Fx.roof, 8, 0.193);
        k.oval(u, 8.194, 0, 0.388, 0.432, 0.389, sun, Fx.chrome);
        for (const sign of [-1, 1]) {
          k.post(u, 5.612, sign * 0.928, 0.058, 1.346, night, Fx.wire, 5);
          lantern(k, u, 5.584, sign * 0.928, 0xff803a, 0.474);
        }
        g.solid(0, u, 1.317, 1.317, 8.177);
        g.lamp(0, u, 14.773, 0xffbc55, 1.13);
      }
      k.box(0, 6.703, 0, 12.363, 0.435, 0.822, red, Fx.lacquer);
      k.box(0, 7, 0, 12.652, 0.181, 0.922, sun, Fx.chrome);
      for (const side of [-1, 1]) {
        const path = (u: number, y: number): V => [6.07 * side * u, 7.048 + y + 1.351 * cos(PI * 0.5 * u), 0];
        for (let i = 0; i < 10; i++) {
          k.rod(path(i / 10, 0), path((i + 1) / 10, 0), 0.111, red, Fx.lacquer, 6);
          k.rod(path(i / 10, 0.257), path((i + 1) / 10, 0.257), 0.083, night, Fx.lacquer, 6);
          k.rod(path(i / 10, 0), path(i / 10, 0.251), 0.059, sun, Fx.chrome, 6);
        }
      }
      for (let i = -6; i <= 6; i++) {
        const u = i * 0.846;
        const h = 5.314 + 0.017 * i * i;
        k.post(u, h, 0, 0.027, 6.673 - h, night, Fx.wire, 4);
        lantern(k, u, h, 0, i % 2 === 0 ? 0xff4421 : light, 0.337);
      }
      k.local(0, 9.287, 0, 0, () => firework(k, d === -1 ? 0xff5474 : 0x2cd6fb));
    }),
  );
  g.finish(477);
}
function vendors(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  for (const d of [-1, 1]) {
    const arch = 125 + d * 23.43;
    gate(s, arch, d);
    for (const [i, dx] of [42.573, 68.263, 93.953].entries()) {
      const x = 125 + d * dx;
      const hue = shades[(i + d + 1) % 4];
      const z = 1415.129;
      table(g, x, 1412.614, hue);
      table(g, x, 1431.323, shades[(i + 1) % 4], 0, i % 2 === 0);
      g.draw((k) => {
        k.post(x, 0.018, z, 0.093, 5.786, night, Fx.lacquer);
        k.post(x, 0.016, z, 0.193, 0.846, red, Fx.lacquer);
        k.post(x, 0.816, z, 0.191, 0.124, sun, Fx.chrome);
        k.oval(x, 5.687, z, 0.413, 0.586, 0.417, light, Fx.ricePaper, 9, 6);
      });
      g.solid(x, z, 0.346, 0.346, 5.677);
      g.lamp(x, z, 13.337, light, 0.973);
      if (i > 0) g.draw((k) => strings(k, { x: x - d * 25.69, z }, { x, z }, 5.416, 0.77, i % 2 ? hue : 0xff4731));
      g.planter(x + d * 0.127, 1434.109, 2.336, 1.234, hue, true);
      g.guest(x - 1.987 * d, 1431.614, -0.487 * d);
    }
    const far = [125 + 36.15 * d, 125 + 61.84 * d, 125 + 87.53 * d];
    for (const [i, x] of far.entries()) {
      const hue = shades[(i + d + 2) % 4];
      for (const side of [-1, 1]) {
        const u = x + side * 3.318;
        g.draw((k) => {
          k.post(u, 0, 1432.693, 0.131, 5.412, red, Fx.lacquer);
          k.post(u, 0, 1432.693, 0.21, 0.837, night, Fx.paint, 8);
          k.oval(u, 5.478, 1432.693, 0.311, 0.297, 0.321, sun, Fx.chrome);
          lantern(k, u, 4.714, 1432.693, 0xff8938, 0.413);
        });
        g.solid(u, 1432.693, 0.392, 0.392, 5.432);
      }
      g.lamp(x, 1432.693, 11.348, 0xffc170, 0.948);
      g.draw((k) => strings(k, { x: x - 3.318, z: 1432.693 }, { x: x + 3.318, z: 1432.693 }, 5.252, 0.446, hue, true));
      g.seat(x, 1433.984);
      g.sitter(x - 0.367, 1433.984);
    }
    g.s.flush(328);
  }
  g.finish(354);
}
export function hanabiPier(s: Scenery) {
  planks(s);
  waterfront(s);
  vendors(s);
  treasureShip(s);
  tideDragon(s);
  viewingTea(s);
}
