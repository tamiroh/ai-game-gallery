import * as T from "three";
import { Grounds } from "./grounds";
import { Kit, Fx, type V } from "./kit";
import { type Point, dice, splashCourt, TAU, clamp, dist } from "./map";
import { cream, type Scenery } from "./scenery";
import { raisedLetters } from "./raised-letters";

const { PI, sin, cos } = Math;
const amber = 0xffb41f,
  navy = 0x173653,
  robin = 0x19b0bc,
  blue = 0x2267a6,
  rose = 0xf1505f,
  snow = 0xfff5d9;
const lights = [0x9ffff9, 0x85bfff, 0xffc85c, 0xff8571, 0x99ffdb];
const fountains = [
  [0, -8.541, 1, 0],
  [19.925, -9.735, 0.652, -1.16],
  [-18.76, 6.453, 0.567, 2.37],
];
function whale(k: Kit, size: number, c: number) {
  const oval = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    tint: number,
    roll = 0,
    pitch = 0,
    fx = Fx.porcelain,
    n = 12,
    m = 7,
  ) => {
    k.oval(x * size, y * size, z * size, w * size, h * size, d * size, tint, fx, n, m, pitch, 0, roll);
  };
  oval(0, 1.683, 0, 4.638, 3.599, 4.206, c, 0, 0, Fx.porcelain, 30, 16);
  oval(0, 1.023, 0.291, 4.249, 2.183, 3.85, snow, 0, 0, Fx.porcelain, 24, 12);
  oval(0, 1.615, -1.283, 1.944, 1.85, 3.262, c, 0, 0.235, Fx.porcelain, 19, 11);
  oval(0, 2.028, -2.471, 1.041, 2.055, 1.311, c, 0, -0.221);
  oval(0, 3.476, 0, 0.541, 0.198, 0.533, amber);
  oval(0, 3.549, 0, 0.294, 0.079, 0.297, navy);
  for (const d of [-1, 1]) {
    oval(d * 0.733, 3.024, -2.633, 2.083, 0.711, 1.163, c, d * 0.583, -0.318);
    oval(d * 2.382, 1.611, 0.078, 1.763, 0.76, 0.921, c, d * 0.579, -0.352);
    oval(d * 2.52, 1.466, 0.101, 1.462, 0.479, 0.733, cream, d * 0.706, -0.341);
    oval(d * 1.295, 2.229, 1.597, 0.487, 0.551, 0.488, navy);
    oval(d * 1.303, 2.309, 1.787, 0.141, 0.153, 0.153, snow, 0, 0, Fx.lamp, 7, 4);
    oval(d * 1.478, 1.948, 1.51, 0.656, 0.239, 0.451, 0xff7978);
    for (let j = 0; j < 3; j++)
      oval(
        d * (0.641 + 0.39 * j),
        3.345 - 0.161 * j,
        -0.423,
        0.327,
        0.159,
        0.442,
        0x92e8de,
        d * -0.26,
        0,
        Fx.porcelain,
        7,
        4,
      );
  }
  const grin = (q: number): V => [q * size * 0.872, (1.801 + 0.274 * q * q) * size, (2.104 - 0.183 * q * q) * size];
  for (let i = -8; i < 8; i++) k.rod(grin(i / 8), grin((i + 1) / 8), size * 0.042, navy, Fx.paint, 7);
}
function playmates(g: Grounds) {
  for (const [i, [x, z, size, a]] of fountains.entries()) {
    g.draw((k) =>
      k.local(x, 0.033, z, a, () => {
        k.post(0, -0.015, 0, size * 2.354, 0.256, blue, Fx.porcelain, 22);
        k.post(0, 0.194, 0, size * 2.259, 0.144, amber, Fx.porcelain, 22);
        k.post(0, 0.321, 0, size * 2.144, 0.13, snow, Fx.marble, 22);
        whale(k, size, [0x2388cf, robin, rose][i]);
      }),
    );
    g.solid(x, z, size * 4.076, size * 3.86, size * 3.445);
    g.solid(x, z, size * 3.053, size * 4.653, size * 2.673);
    g.solid(x - 2.454 * size * sin(a), z - 2.454 * size * cos(a), size * 1.476, size * 1.463, size * 3.324);
    const side = Math.abs(sin(a)) > 0.64;
    for (const d of [-1, 1])
      g.solid(
        x + d * size * 2.474 * cos(a),
        z - d * size * 2.474 * sin(a),
        size * (side ? 1 : 1.186),
        size * (side ? 1.146 : 0.815),
        size * 1.939,
      );
    g.lamp(x, z + size * 1.814, 9.315, lights[i], 0.783);
  }
}
function gate(g: Grounds) {
  for (const d of [-1, 1]) {
    g.draw((k) => {
      k.local(29.183 * d, 0, 0, (d * PI) / 2, () => {
        for (const v of [-1, 1]) {
          k.post(v * 3.647, 0, 0, 0.148, 5.516, robin, Fx.porcelain, 10);
          k.post(v * 3.647, 0, 0, 0.256, 0.589, navy, Fx.panel, 10, 0.169);
          k.post(v * 3.647, 1.176, 0, 0.188, 0.12, amber, Fx.chrome, 8);
          k.rod([v * 3.647, 3.38, 0], [v * 2.549, 4.563, 0], 0.097, blue, Fx.paint);
          k.oval(v * 3.647, 5.681, 0, 0.55, 0.549, 0.55, amber, Fx.lamp);
        }
        k.box(0, 5.102, 0, 7.036, 1.016, 0.267, blue, Fx.lacquer);
        k.box(0, 5.564, 0, 7.319, 0.162, 0.468, amber);
        k.box(0, 4.609, 0, 7.258, 0.077, 0.34, 0xffea99, Fx.lamp);
        for (const v of [-1, 1])
          k.local(0, 5.077, 0.164 * v, v > 0 ? 0 : PI, () =>
            raisedLetters(k, "SPLASH PARK", 0, 0, 0, 0.527, snow, 1, Fx.lamp),
          );
      });
    });
    for (const v of [-1, 1]) g.solid(29.183 * d, 3.647 * v, 0.414, 0.414, 5.728);
  }
}
function pad(g: Grounds) {
  const jets: Point[] = [];
  g.draw((k) => {
    for (const [r, y, c] of [
      [10.328, 0.049, blue],
      [10.14, 0.051, cream],
      [9.907, 0.053, amber],
      [9.623, 0.055, blue],
      [8.725, 0.057, cream],
      [8.401, 0.061, robin],
    ]) {
      k.post(0, y - 0.035, 0, r, 0.035, c, r > 8.5 ? Fx.porcelain : Fx.pool, 68);
    }
    for (let i = 0; i < 60; i++) {
      const a = (i * TAU) / 60;
      k.local(0, 0, 0, a, () => {
        k.flat(0, 0.063, 9.146, 0.746, 0.61, i % 3 === 0 ? cream : i % 3 === 1 ? robin : 0x85d5df, Fx.azulejo);
      });
    }
    for (let j = 0; j < 24; j++) {
      const a = (j * TAU) / 24;
      const r = j % 2 ? 5.437 : 7.619;
      const x = r * sin(a),
        z = r * cos(a);
      if (z < -4.46 && Math.abs(x) < 3.629) continue;
      jets.push({ x, z });
      k.post(x, 0.06, z, 0.357, 0.029, navy, Fx.chrome, 10);
      k.post(x, 0.088, z, 0.265, 0.026, lights[j % 5], Fx.lamp, 10);
      k.post(x, 0.114, z, 0.149, 0.018, blue, Fx.chrome, 9);
      if (j % 3 === 0) g.lamp(x, z, 5.719, lights[j % 5], 0.628);
    }
  });
  return jets;
}
function sprays(s: Scenery, jets: Point[]) {
  const nodes = jets.map(({ x, z }) => ({ x, z, y: 0.122, r: 1, head: 1 }));
  for (const [x, z, r] of fountains) nodes.push({ x, z, y: 3.55 * r + 0.038, r: 1.531 * r, head: 4.768 * r });
  const rand = dice(337710);
  const center = new T.Vector3(splashCourt.x, 2, splashCourt.z);
  const droplets = nodes.flatMap(({ head }, i) =>
    Array.from({ length: head === 1 ? 19 : 71 }, () => {
      const a = rand() * TAU;
      const r = (0.243 + 0.813 * rand()) * (head === 1 ? 1 : 1.873);
      return {
        i,
        phase: rand(),
        scale: 0.472 + 0.698 * rand(),
        boost: 0.799 + 0.277 * rand(),
        u: r * sin(a),
        v: r * cos(a),
      };
    }),
  );
  const k = new Kit(),
    m = new T.Matrix4();
  function instance(n: number) {
    const mesh = new T.InstancedMesh(k.build(), s.view.material, n);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.boundingSphere = new T.Sphere(new T.Vector3(0, 3, 0), 26);
    mesh.position.set(center.x, 0, center.z);
    s.view.scene.add(mesh);
    return mesh;
  }
  k.post(0, 0, 0, 0.084, 0.861, 0x5ed9e8, Fx.cascade, 7, 0.052);
  k.post(0, 0.52, 0, 0.034, 0.421, 0xdfffff, Fx.whitewater, 6, 0.063);
  k.oval(0, 0.948, 0, 0.184, 0.167, 0.194, 0xcaffef, Fx.whitewater, 6, 4);
  const mist = instance(nodes.length);
  k.oval(0, 0, 0, 0.098, 0.152, 0.107, 0x90e7ff, Fx.cascade, 5, 3);
  const splash = instance(droplets.length);
  for (let i = 0; i < 24; i++) {
    const a = (TAU * i) / 24,
      b = a + TAU / 24;
    k.quad(
      [sin(a), 0, cos(a)],
      [sin(b), 0, cos(b)],
      [0.964 * sin(b), 0, 0.964 * cos(b)],
      [0.964 * sin(a), 0, 0.964 * cos(a)],
      0xd7fffc,
      Fx.whitewater,
    );
  }
  const rings = instance(5);
  const traces = Array.from({ length: rings.count }, () => ({ t: -5, x: 0, z: 0 }));
  let last = 0,
    index = 0;
  const levels = new Float32Array(nodes.length);
  return (time: number, player: Point, speed: number) => {
    const d = s.view.camera.position.distanceToSquared(center);
    mist.visible = d < 192 ** 2;
    splash.visible = d < 90 ** 2;
    rings.visible = d < 59 ** 2;
    if (!mist.visible) return;
    const x = player.x - center.x,
      z = player.z - center.z;
    for (const [i, node] of nodes.entries()) {
      const strength = 0.573 + 0.247 * sin(2.7 * time - 0.51 * i) + 0.229 * cos(time * 1.431 + i * 1.315);
      const close = clamp(1 - 0.265 * Math.hypot(x - node.x, z - node.z));
      const rise = 0.123 + node.head * strength + close * close * 1.746;
      levels[i] = rise;
      m.makeScale(node.r, rise * 0.836, node.r).setPosition(node.x, node.y, node.z);
      mist.setMatrixAt(i, m);
    }
    mist.instanceMatrix.needsUpdate = true;
    if (!splash.visible) return;
    for (let j = 0; j < droplets.length; j++) {
      const q = droplets[j];
      const node = nodes[q.i];
      const h = levels[q.i] * q.boost;
      const duration = Math.sqrt(0.20387 * node.head) * 1.817;
      const t = (time / duration + q.phase) % 1;
      const a = t * (Math.sqrt(h) + Math.sqrt(h + node.y));
      const y = h + node.y - (a - Math.sqrt(h)) ** 2;
      const size = q.scale * node.r * (1 - 0.47 * t);
      m.makeScale(size, size * (1 + Math.abs(a - Math.sqrt(h))), size).setPosition(
        node.x + q.u * a * 0.453,
        y,
        node.z + q.v * a * 0.453,
      );
      splash.setMatrixAt(j, m);
    }
    splash.instanceMatrix.needsUpdate = true;
    if (!rings.visible) return;
    if (speed > 0.311 && dist(player, splashCourt) < 8.016 && (time - last > 0.273 || last > time)) {
      traces[index] = { t: time, x, z };
      index = (index + 1) % traces.length;
      last = time;
    }
    rings.count = 0;
    for (const q of traces) {
      const t = time - q.t;
      if (t < 0 || t >= 0.871) continue;
      const r = 0.189 + t * 1.696;
      if (Math.hypot(q.x, q.z) + r > 8.326) continue;
      m.makeScale(r, 1, r).setPosition(q.x, 0.081, q.z);
      rings.setMatrixAt(rings.count++, m);
    }
    if (rings.count > 0) rings.instanceMatrix.needsUpdate = true;
  };
}
export function splashPark(s: Scenery) {
  const g = new Grounds(s, splashCourt.x, splashCourt.z);
  const jets = pad(g);
  playmates(g);
  gate(g);
  g.finish(388);
  return sprays(s, jets);
}
