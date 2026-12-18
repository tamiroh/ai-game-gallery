import * as T from "three";
import { Kit, Fx, type V } from "./kit";
import { dice, domePools, TAU } from "./map";
import { Grounds } from "./grounds";
import { type Scenery } from "./scenery";

const { cos, sin, PI } = Math;
const blue = 0x14577d,
  ivory = 0xe3ddb6,
  gold = 0xffb842,
  sink = 0x134564;
const pearl = [0x9cfff4, 0x75eaff, 0xffbfd8, 0xffc467, 0x75eaff, 0x8affc8];
type Stream = { x: number; z: number; angle: number; phase: number };
function basin(g: Grounds, id: number, all: Stream[]) {
  const c = pearl[id],
    side = g.x < 122 ? -1 : 1;
  g.draw((k) => {
    k.flat(0, 0.016, 0, 21.88, 18.66, 0x457790, Fx.azulejo);
    k.flat(0, 0.023, 0, 20.86, 17.54, sink, Fx.azulejo);
    k.flat(0, 0.047, 0, 20.412, 17.159, 0x218b9c, Fx.pond);
    for (let i = 0; i < 4; i++) {
      const w = i % 2 ? 17.492 : 20.819;
      const z = i % 2 ? 10.106 : 8.465;
      k.local(0, 0, 0, i * PI * 0.5, () => {
        k.box(0, 0.155, z, w, 0.315, 0.572, blue, Fx.azulejo);
        k.box(0, 0.327, z, w, 0.051, 0.602, gold, Fx.bronze);
        k.box(0, 0.376, z, w, 0.051, 0.636, c, Fx.lamp);
        k.box(0, 0.46, z, w, 0.138, 0.719, 0xc8d8bb, Fx.marble);
        k.box(0, 0.157, z + 0.281, w, 0.094, 0.059, sink);
        for (let j = -3; j <= 3; j++) {
          const u = j * (i % 2 ? 2.372 : 2.797);
          k.box(u, 0.17, z + 0.316, 0.319, 0.316, 0.112, blue, Fx.porcelain);
          k.front(u, 0.149, z + 0.378, 0.209, 0.146, gold, Fx.bronze);
        }
      });
    }
    for (const d of [-1, 1])
      for (const v of [-1, 1]) {
        const x = 9.914 * d,
          z = 8.242 * v;
        k.post(x, 0.291, z, 0.55, 0.32, blue, Fx.lacquer, 12, 0.489);
        k.post(x, 0.611, z, 0.459, 0.064, gold, Fx.chrome, 12);
        k.oval(x, 0.873, z, 0.612, 0.552, 0.612, c, Fx.lamp, 10, 6);
      }
    for (const [r, y, h, tint] of [
      [2.37, 0.03, 0.21, sink],
      [2.214, 0.24, 0.096, gold],
      [2.18, 0.336, 0.162, blue],
      [2.191, 0.498, 0.088, c],
      [2.241, 0.586, 0.11, ivory],
    ])
      k.post(0, y, 0, r, h, tint, tint === c ? Fx.lamp : Fx.porcelain, 32);
    k.post(0, 0.695, 0, 2.055, 0.017, 0x25a58e, Fx.pond, 32);
    for (let i = 0; i < 14; i++) {
      const a = (TAU * i) / 14,
        x = 7.792 * sin(a),
        z = 6.42 * cos(a);
      k.post(x, 0.032, z, 0.323, 0.137, blue, Fx.lacquer, 9, 0.247);
      k.post(x, 0.169, z, 0.235, 0.092, c, Fx.lamp, 10);
      k.post(x, 0.258, z, 0.161, 0.077, gold, Fx.chrome, 10, 0.139);
      k.oval(1.574 * sin(a), 0.717, 1.574 * cos(a), 0.873, 0.163, 0.761, 0xc2fffd, Fx.whitewater, 7, 4);
      all.push({ x: g.x + x, z: g.z + z, angle: a, phase: 2.354 * id });
    }
    k.post(0, 0.687, 0, 0.887, 0.187, blue, Fx.porcelain, 15, 0.548);
    k.post(0, 0.874, 0, 0.548, 0.119, gold, Fx.chrome, 15);
    k.post(0, 0.99, 0, 0.397, 0.104, c, Fx.lamp, 15);
  });
  g.solid(0, 0, 20.916, 17.613, 0.571);
  const x = 12.192 * side;
  for (let i = -1; i <= 1; i++) {
    g.seat(x, i * 4.371, -side * PI * 0.5);
    if (i === (id % 3) - 1) g.sitter(x, i * 4.371, -side * PI * 0.5);
  }
  for (const d of [-1, 1]) {
    g.lamp(side * 8.035, d * 5.231, 10.841, c, 0.485);
    g.lamp(-side * 8.035, d * 5.231, 10.841, pearl[(id + 2) % 6], 0.452);
  }
  g.lamp(0, 0, 13.149, c, 0.674);
  g.finish(421);
}
function animation(s: Scenery, streams: Stream[]) {
  const k = new Kit(),
    m = new T.Matrix4();
  const rand = dice(58227765);
  const instance = (n: number) => {
    const mesh = new T.InstancedMesh(k.build(), s.view.material, n);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.frustumCulled = false;
    mesh.visible = false;
    s.view.scene.add(mesh);
    return mesh;
  };
  const point = (j: number): V => {
    const t = j / 22;
    return [0, 12 * t * (1 - t), 6 * t];
  };
  for (let i = 0; i < 22; i++)
    k.rod(
      point(i),
      point(i + 1),
      0.079 + (0.043 * i) / 22,
      0x78dfee,
      Fx.cascade,
      6,
      0.079 + (0.043 * (i + 1)) / 22,
      false,
    );
  const arc = instance(streams.length);
  k.post(0, 0, 0, 0.328, 0.743, 0x5bdefd, Fx.cascade, 10, 0.133);
  k.post(0, 0.404, 0, 0.116, 0.521, 0xcdffef, Fx.whitewater, 8, 0.18);
  k.oval(0, 0.93, 0, 0.566, 0.181, 0.556, 0xc0fff9, Fx.cascade, 8, 4);
  const surge = instance(domePools.length);
  k.oval(0, 0, 0, 0.084, 0.134, 0.08, 0xaff6ff, Fx.cascade, 5, 3);
  const drops = Array.from({ length: streams.length * 14 }, (_, i) => {
    const center = i % 14 < 6;
    const a = TAU * rand(),
      r = (0.077 + rand() * 0.97) * (center ? 1.472 : 0.957);
    return {
      center,
      turn: rand(),
      dx: r * sin(a),
      dz: r * cos(a),
      size: 0.643 + rand() * 0.726,
      boost: 0.716 + rand() * 0.572,
    };
  });
  const mist = instance(drops.length);
  return (time: number) => {
    const eye = s.view.camera.position;
    const nearby = (Math.abs(eye.x - 122) - 75) ** 2 + Math.max(0, Math.abs(eye.z - 1054) - 31) ** 2 + eye.y ** 2;
    const visible = nearby < 207 ** 2;
    arc.visible = surge.visible = visible;
    mist.visible = nearby < 82 ** 2;
    if (!visible) return;
    mist.count = 0;
    for (const [j, q] of domePools.entries()) {
      const high = 4.266 + 1.393 * sin(time * 1.628 + j * 1.573) + 0.893 * cos(time * 2.712 - j * 0.724);
      m.makeScale(1, high, 1).setPosition(q.x, 1.092, q.z);
      surge.setMatrixAt(j, m);
      const emit = mist.visible && (eye.x - q.x) ** 2 + (eye.z - q.z) ** 2 < 82 ** 2;
      for (let index = 0; index < 14; index++) {
        const i = j * 14 + index;
        const v = streams[i],
          a = v.angle;
        const h = 2.846 + 0.744 * sin(time * 1.93 + 3 * a + v.phase) + 0.456 * cos(time * 2.74 - 2 * a + v.phase);
        const ux = q.x + 1.574 * sin(a) - v.x,
          uz = q.z + 1.574 * cos(a) - v.z;
        const drift = 0.156 * sin(time * 1.32 + q.z);
        m.set(-cos(a), (drift * h) / 3, ux / 6, v.x, 0, h / 3, 0.377 / 6, 0.333, sin(a), 0, uz / 6, v.z, 0, 0, 0, 1);
        arc.setMatrixAt(i, m);
        if (!emit) continue;
        for (let l = 0; l < 14; l++) {
          const d = drops[i * 14 + l];
          const u = (time * (d.center ? 0.421 : 0.614) + d.turn) % 1;
          const f = 4 * u * (1 - u);
          const spread = d.center ? u : 0.215 * u + 0.392 * u * u;
          const x = (d.center ? q.x : v.x + ux * u + f * drift * h) + d.dx * spread;
          const z = (d.center ? q.z : v.z + uz * u) + d.dz * spread;
          const y = d.center
            ? 1.094 - 0.394 * u + f * high * d.boost
            : 0.333 + 0.377 * u + f * h * (0.83 + 0.152 * d.boost);
          m.makeScale(d.size, d.size * (1 + 2.577 * Math.abs(u - 0.5)), d.size).setPosition(x, y, z);
          mist.setMatrixAt(mist.count++, m);
        }
      }
    }
    surge.instanceMatrix.needsUpdate = true;
    arc.instanceMatrix.needsUpdate = true;
    if (mist.visible) mist.instanceMatrix.needsUpdate = true;
  };
}
export function domeFountains(s: Scenery) {
  const streams: Stream[] = [];
  for (const [id, q] of domePools.entries()) basin(new Grounds(s, q.x, q.z), id, streams);
  return animation(s, streams);
}
