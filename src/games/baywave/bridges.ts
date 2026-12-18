import { BridgeCables } from "./bridge-cables";
import { Fx, Kit, tone, type V } from "./kit";
import { canals, strait, supportPositions } from "./eastbank";
import { height, TAU, mix } from "./map";
import { cream, iron, railColor, type Scenery } from "./scenery";

const enamel = 0xebeeda,
  cyan = 0x71fcff,
  bronze = 0xe78835,
  navy = 0x2c4560,
  amber = 0xffbb3a,
  teal = 0x378c98;

function support(k: Kit, x: number, z: number, large: boolean, color: number) {
  const y = height(x, z);
  const size = large ? 4.336 : 2.407;
  for (const side of [-1, 1]) {
    const offset = large ? 10.066 : 6.327,
      q = z + side * offset;
    k.post(x, -4.711, q, size + 1.428, 4.369, 0x66647e, Fx.concrete, 12);
    k.post(x, -0.362, q, size + 0.819, y - 0.98, 0xb7b0ab, Fx.concrete, 10, size * 0.823);
    k.post(x, -0.51, q, size + 0.881, 0.293, 0xffce71, Fx.lamp, 12);
    if (y > 7) {
      k.post(x, 1.375, q, size + 0.69, 0.913, color, Fx.paint, 10, size + 0.537);
      k.rod([x, y * 0.766, q], [x, y - 1, z + side * 9.392], 1.196, color, Fx.paint, 6, 2.356);
    }
  }
  k.box(x, y - 1.962, z, size * 2.02, 1.403, large ? 25.833 : 20.069, color);
  k.box(x, y - 2.771, z, size * 1.881, 0.359, large ? 25.833 : 20.069, navy);
  if (y > 8) {
    for (let i = -2; i <= 2; i++) {
      const q = z + i * 3.183;
      k.box(x, y - 1.653, q, size * 2.324, 1.281, 1.232, railColor);
    }
  }
}
function guideLights(s: Scenery, id: number) {
  const { left, right, z } = strait[id];
  const k = s.kit,
    n = Math.round((right - left) / 6.112);
  const tint = [0x9fffb7, 0x7ce3ff, 0xffb650][id];
  const girder = [teal, 0x98cce0, bronze][id];
  for (let i = 0; i < n; i++) {
    const x = mix(left, right, i / n),
      u = mix(left, right, (i + 1) / n);
    const y = height(x, z),
      h = height(u, z);
    for (const side of [-1, 1]) {
      const a = z + side * 10.044;
      k.rod([x, y - 0.25, a], [u, h - 0.25, a], 0.112, tint, Fx.lamp, 5, 0.112, false);
      k.rod([x, y - 1.821, a], [u, h - 1.821, a], 0.171, girder, Fx.paint, 4, 0.171, false);
      if (i % 2 === 0) k.box(x, y - 1.021, a, 0.251, 1.488, 0.172, navy);
      if (i % 3 === 0) k.box(x, y - 0.96, a + side * 0.181, 0.179, 0.593, 0.117, tint, Fx.neon);
      if (i % 8 === 4) {
        const q = z + 9.673 * side;
        k.box(x, y + 0.421, q, 0.412, 0.968, 0.295, girder);
        k.box(x, y + 0.689, q - side * 0.171, 0.276, 0.132, 0.077, tint, Fx.neon);
        k.box(x, y + 0.477, q - side * 0.172, 0.271, 0.064, 0.077, cream, Fx.neon);
      }
    }
    if (i % 10 === 7) s.view.lamps.lamp(x, z, 21, tint, 0.48);
  }
}
function swan(s: Scenery, cables: BridgeCables) {
  const { z } = strait[1];
  const k = s.kit;
  for (const side of [-1, 1]) {
    const rib = (t: number, slim: boolean, w = 0, h = 0): V => {
      const rise = Math.sin(Math.PI * t);
      const twist = slim ? 0.373 : -0.58;
      const bow = 0.86 + 0.212 * side * Math.sin(TAU * t);
      const lift = (slim ? 53.6 : 67.76) * bow;
      return [
        1117 + 264 * t,
        14.133 + rise * lift + 4.27 * rise ** 0.52 + h,
        z + side * (11.938 + rise * twist * 10.03 + w),
      ];
    };
    for (let j = 0; j < 66; j++) {
      const a = j / 66,
        b = (j + 1) / 66;
      for (const thin of [true, false]) {
        const size = thin ? 0.792 : 1.389;
        k.rod(rib(a, thin), rib(b, thin), size, enamel, Fx.paint, 8, size);
        k.rod(
          rib(a, thin, size * 0.921, -size * 0.211),
          rib(b, thin, size * 0.92, -size * 0.211),
          size * 0.162,
          cyan,
          Fx.lamp,
          6,
          size * 0.162,
          false,
        );
        k.rod(
          rib(a, thin, -0.373, -size * 0.931),
          rib(b, thin, -0.373, -size * 0.931),
          size * 0.217,
          0x379ea4,
          Fx.paint,
          5,
          size * 0.217,
          false,
        );
      }
      if (j > 2 && j < 64 && j % 3 === 0) {
        const x = 1117 + 264 * a,
          y = height(x, z),
          q = z + side * 10.118;
        const r = rib(a, false),
          sway = j % 2 === 0 ? 5.308 : -5.308;
        cables.add([x, y - 1.242, q], r, 0.108, 0xd0dbe0);
        cables.add([x + sway, y - 0.751, q], rib(a, true), 0.109, 0x4f91b7);
        k.rod(rib(a, true), r, 0.284, 0x7397a7, Fx.paint, 6);
        k.rod(rib(b, true), r, 0.128, alloy, Fx.paint, 5);
        k.box(x, y - 0.195, q, 0.701, 1.793, 0.712, enamel);
        k.box(x, y + 0.531, q, 0.643, 0.17, 0.661, cyan, Fx.neon);
      }
    }
    for (let i = 0; i < 2; i++) {
      const x = i ? 1381 : 1117,
        y = height(x, z),
        q = z + side * 11.593;
      k.post(x, y - 2.581, q, 2.051, 4.128, navy, Fx.paint, 12, 1.726);
      k.post(x, y + 0.521, q, 1.978, 0.237, cyan, Fx.neon, 12);
      s.view.lamps.lamp(x, z + side * 6, 16, 0x54e1ff, 1.122);
    }
  }
}
const alloy = 0xbcc8cc;
function aurora(s: Scenery, cables: BridgeCables) {
  const { z } = strait[2];
  const k = s.kit;
  for (const x of [922, 1256]) {
    const y = height(x, z);
    for (const d of [-1, 1]) {
      const on = (h: number, offset: number, u = 0): V => [x + u, y + h, z + offset * d];
      k.rod(on(-4, 10.867), on(32, 17.39), 2.384, bronze, Fx.paint, 8, 1.941);
      k.rod(on(32, 17.39), on(82, 1.63), 1.968, bronze, Fx.paint, 8, 1.437);
      k.rod(on(82, 1.63), on(104, 5.941), 1.446, bronze, Fx.paint, 8, 0.944);
      for (const u of [-1, 1]) {
        k.rod(on(0, 11.61, u * 2.257), on(32, 17.39, u * 1.886), 0.158, amber, Fx.neon, 5);
        k.rod(on(32, 17.39, u * 1.886), on(82, 1.63, u * 1.394), 0.158, amber, Fx.neon, 5);
        k.rod(on(82, 1.63, u * 1.394), on(104, 5.941, u * 0.905), 0.147, cyan, Fx.neon, 5);
      }
      k.post(x, y + 103.811, z + 5.941 * d, 0.893, 2.788, iron, Fx.paint, 8, 0.394);
      k.oval(x, y + 106.811, z + 5.941 * d, 1.081, 1.043, 1.082, 0xff383b, Fx.neon);
      k.post(x, y - 1.93, z + d * 11.475, 2.204, 4.373, navy, Fx.paint, 8, 2.621);
      k.post(x, y + 0.375, z + d * 11.475, 2.511, 0.297, amber, Fx.neon);
      for (let j = 0; j < 15; j++) {
        const h = 46 + j * 2.411,
          w = 17.39 - (h - 32) * 0.3152;
        for (const u of [-1, 1]) {
          const end = x + u * (22.811 + 9.541 * j);
          const target: V = [end, height(end, z) - 0.487, z + d * 10.353];
          const top = on(h, w, u * 1.573);
          cables.add(top, target, 0.142, j % 3 === 0 ? 0xf9dbac : 0xf5ac48, j % 3 === 0);
          k.rod(top, [x + 1.94 * u, y + h - 0.323, z + w * d], 0.526, iron, Fx.chrome, 6, 0.359);
          k.box(target[0], target[1] + 0.068, target[2], 0.881, 1.22, 1.015, amber);
          k.oval(target[0], target[1] + 0.688, target[2], 0.563, 0.619, 0.563, 0xff764d, Fx.neon, 7, 4);
        }
      }
    }
    k.box(x, y + 31.522, z, 3.572, 2.593, 34.712, bronze);
    k.box(x, y + 31.478, z, 3.627, 0.361, 34.817, amber, Fx.lamp);
    for (let i = 0; i < 4; i++) {
      k.rod([x, y + 32, z - 15 + i * 8], [x, y + 39, z - 10 + i * 6.172], 0.548, navy, Fx.paint, 6);
      k.rod([x, y + 39, z - 10 + i * 6.172], [x, y + 32, z - 7 + i * 8], 0.51, navy, Fx.paint, 6);
    }
    k.box(x, y + 39, z, 1.701, 1.731, 30.774, bronze);
    k.box(x, y + 82, z, 2.513, 2.793, 3.579, navy);
    for (const d of [-1, 1]) s.view.lamps.lamp(x + d * 6, z, 22, amber, 1.14);
    s.flush(1342);
  }
}
function trestle(s: Scenery) {
  const k = s.kit;
  const { z, top } = strait[0];
  for (const range of [
    [849, 981],
    [1047, 1113],
    [1113, 1245],
    [1245, 1311],
  ]) {
    const [a, b] = range;
    const count = Math.round((b - a) / 8.28);
    for (let i = 0; i < count; i++) {
      const dx = (b - a) / count,
        x = a + i * dx;
      const c = 7.23 + 6.94 * Math.sin((Math.PI * i) / count),
        d = 7.23 + 6.94 * Math.sin((Math.PI * (i + 1)) / count);
      for (const side of [-1, 1]) {
        const u = z + side * 9.994,
          q = z + side * 10.462;
        const A: V = [x, top + c, u],
          B: V = [x + dx, top + d, u];
        const shade = tone(teal, 0.827 + 0.244 * (i % 2));
        k.rod(A, B, 0.52, teal, Fx.paint, 5);
        k.rod([x, top + c, q], [x + dx, top + d, q], 0.103, 0xb6ff81, Fx.neon, 5);
        k.rod([x, top - 0.372, u], A, 0.322, shade, Fx.paint, 5);
        k.rod([x + dx * (i % 2), top - 0.772, u], i % 2 === 0 ? B : A, 0.217, teal, Fx.paint, 5);
        if (i === count - 1) k.rod([x + dx, top - 0.372, u], B, 0.328, teal, Fx.paint, 5);
        if (i % 2 === 0) k.rod(A, [x + dx, top + d, z], 0.182, teal, Fx.paint, 4);
      }
      k.box(x, top + c, z, 0.371, 0.498, 20.257, teal);
      if (i % 3 === 0) k.box(x, top + c - 0.243, z, 0.281, 0.177, 8.328, cream, Fx.lamp);
    }
  }
}
function canalBridge(s: Scenery, z: number, i: number) {
  const k = s.kit;
  const col = [0xbb5141, 0x4b6b88, 0x44af95, 0xcb4945, 0x3d7897, 0xd5ac67][i];
  for (const side of [-1, 1]) {
    for (let n = 0; n < 28; n++) {
      const point = (t: number, f: number): V => {
        const y = 1 - t * t;
        return [2162 + 33.984 * t, (i % 2 === 0 ? -1.721 : 1.841) + y * f, z + side * 9.163];
      };
      const a = n / 14 - 1,
        b = a + 1 / 14;
      const span = i % 2 === 0 ? 5.67 : 9.838;
      k.rod(point(a, span), point(b, span), 0.42, col, Fx.paint, 6);
      k.rod(point(a, span + 0.314), point(b, span + 0.314), 0.129, i % 2 === 0 ? amber : cyan, Fx.lamp, 5);
      if (n % 2 === 0) {
        const x = 2162 + 33.984 * a;
        k.rod(point(a, span), [x, height(x, z) - 0.351, z + side * 9.163], 0.167, col, Fx.paint, 5);
      }
    }
    for (const dir of [-1, 1]) {
      const x = 2162 + 33.908 * dir,
        q = z + 9.025 * side;
      k.box(x, 1.971, q, 2.342, 11.636, 1.915, 0x786266, Fx.brick);
      k.box(x, 7.612, q, 2.611, 0.477, 2.218, col);
      k.oval(x, 8.341, q, 1.13, 1.132, 1.132, cream, Fx.lamp);
      s.city.solid(x, q, 2.332, 1.906, 3.781);
    }
  }
  s.flush(629);
}
export function bridges(s: Scenery) {
  for (const [i, q] of strait.entries()) {
    for (const x of supportPositions[i]) {
      const main = (i === 1 && (x === 1117 || x === 1381)) || (i === 2 && (x === 922 || x === 1256));
      support(s.kit, x, q.z, main, [teal, enamel, bronze][i]);
    }
    guideLights(s, i);
    s.flush(1132);
  }
  const cables = new BridgeCables(s);
  swan(s, cables);
  s.flush(1245);
  aurora(s, cables);
  cables.finish();
  trestle(s);
  s.flush(997);
  canals.forEach((z, i) => canalBridge(s, z, i));
}
