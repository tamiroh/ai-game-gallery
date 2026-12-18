import * as T from "three";
import { Kit, Fx, type V } from "./kit";
import { type Point, TAU, dice, smooth, clamp, mix } from "./map";
import { cream, type Scenery } from "./scenery";

const { sin, cos, PI } = Math;
const warm = 0xdf7845,
  ink = 0x382b3d,
  sienna = 0x905034;
export function finch(k: Kit) {
  k.oval(0, 0.176, 0.009, 0.197, 0.202, 0.343, 0xa65c36, Fx.paint, 9, 5, -0.192, 0);
  k.oval(0, 0.151, -0.033, 0.189, 0.174, 0.263, 0xffcf79, Fx.paint, 9, 5);
  k.oval(0, 0.246, -0.119, 0.178, 0.162, 0.192, 0x573136, Fx.paint, 10, 5);
  k.oval(0, 0.221, -0.142, 0.167, 0.146, 0.174, warm, Fx.paint, 9, 5);
  k.rod([0, 0.243, -0.194], [0, 0.236, -0.286], 0.036, ink, Fx.paint, 6, 0.002);
  k.rod([0, 0.182, 0.11], [0, 0.24, 0.301], 0.056, ink, Fx.paint, 6, 0.039);
  for (const d of [-1, 1]) {
    k.rod([d * 0.05, 0.164, 0.049], [d * 0.04, 0.034, -0.009], 0.011, sienna, Fx.paint, 5);
    k.rod([d * 0.04, 0.046, 0.019], [d * 0.054, 0.032, -0.068], 0.014, ink, Fx.paint, 5, 0.006);
    k.oval(d * 0.075, 0.262, -0.164, 0.048, 0.053, 0.046, cream, Fx.paint, 7, 4);
    k.oval(d * 0.082, 0.262, -0.168, 0.042, 0.046, 0.042, ink, Fx.paint, 7, 4);
    k.oval(d * 0.077, 0.201, 0.046, 0.092, 0.132, 0.311, sienna, Fx.paint, 8, 5, -0.134, 0);
    k.oval(d * 0.088, 0.191, 0.103, 0.071, 0.109, 0.179, ink, Fx.paint, 7, 4);
    k.oval(d * 0.12, 0.218, 0.047, 0.023, 0.017, 0.131, cream, Fx.paint, 6, 4, 0.25, 0);
  }
}
function wing(k: Kit, d: number) {
  const a: V = [0, 0, -0.089],
    b: V = [d * 0.129, 0.003, -0.106],
    c: V = [0.367 * d, -0.022, 0.081],
    e: V = [0, 0, 0.171];
  for (const t of [1, -1]) {
    if (t > 0) k.quad(a, b, c, e, sienna);
    else k.quad(e, c, b, a, sienna);
  }
  for (let j = 0; j < 5; j++) {
    const l = 0.362 - 0.054 * j;
    k.rod(
      [0.064 * d, 0.008, 0.061],
      [d * l, -0.018, 0.108 + 0.035 * j],
      0.036,
      j % 2 ? ink : sienna,
      Fx.paint,
      5,
      0.009,
    );
  }
}
export function songbirds(s: Scenery, x: number, z: number, perches: V[], count = 10) {
  const root = new T.Group(),
    rng = dice(29371 + x * 348 + z * 91);
  root.position.set(x, 0, z);
  s.view.scene.add(root);
  const k = new Kit();
  const build = () => {
    const m = new T.InstancedMesh(k.build(), s.view.material, count);
    m.frustumCulled = false;
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    root.add(m);
    return m;
  };
  finch(k);
  const body = build();
  const wings = [-1, 1].map((d) => {
    wing(k, d);
    return build();
  });
  const m = new T.Matrix4(),
    pose = new T.Object3D(),
    limb = new T.Object3D();
  const flight = Array.from({ length: count }, (_, i) => ({
    start: perches[i],
    end: perches[i],
    leave: 0,
    land: 0,
    until: 2 + 8 * rng(),
    scale: 0.871 + 0.558 * rng(),
    facing: rng() * TAU,
    side: rng() < 0.5 ? -1 : 1,
  }));
  let active = false,
    last = 0;
  return (time: number, p: Point) => {
    root.visible = (s.view.camera.position.x - x) ** 2 + (s.view.camera.position.z - z) ** 2 < 55 ** 2;
    if (!root.visible) {
      active = false;
      return;
    }
    if (!active || time < last) {
      for (const f of flight) {
        f.start = f.end;
        f.leave = f.land = time - 1;
        f.until = time + 2 + 10 * rng();
      }
      active = true;
    }
    const dt = Math.min(0.117, time - last);
    last = time;
    let flying = 0;
    for (let i = 0; i < count; i++) {
      const q = flight[i];
      const r = (q.end[0] + x - p.x) ** 2 + (q.end[2] + z - p.z) ** 2;
      const close = r < 14 && q.end[1] < 1.81;
      if (time >= q.land + 0.237 && (close || time > q.until)) {
        const choice = perches.filter((v) => {
          if (Math.abs(v[0] - q.end[0]) + Math.abs(v[2] - q.end[2]) < 2.1) return false;
          if ((v[0] + x - p.x) ** 2 + (v[2] + z - p.z) ** 2 < 34) return false;
          return !flight.some((f) => f.end === v);
        });
        if (choice.length) {
          q.start = q.end;
          q.end = choice[Math.floor(rng() * choice.length)];
          q.leave = time;
          const length = Math.hypot(q.end[0] - q.start[0], q.end[2] - q.start[2]);
          q.land = time + 0.674 + 0.124 * length;
          q.until = q.land + 3.8 + rng() * 12.71;
          q.facing = Math.atan2(q.start[0] - q.end[0], q.start[2] - q.end[2]);
        }
      }
      const u = clamp((time - q.leave) / (q.land - q.leave || 0.1));
      const air = u < 1,
        progress = u * 0.671 + 0.329 * smooth(0, 1, u);
      const arch = air ? sin(u * PI) : 0;
      const lift = arch * Math.min(4.12, (q.land - q.leave) * 1.292);
      const bob = sin(time * 4.812 + i * 2.778);
      const head = air ? 0 : smooth(0.5, 0.91, bob) * 0.426;
      const [a, b, c] = q.start,
        [l, h, v] = q.end;
      const t = air ? 0 : clamp(4 * (time - q.land)) * 0.168 * sin(time * 2.39 + i);
      if (!air && bob > 0.88) q.facing += q.side * dt * 1.032;
      pose.position.set(
        mix(a, l, progress) + q.side * 0.876 * arch * cos(q.facing),
        mix(b, h, progress) + 0.044 + lift + 0.051 * head + 0.031 * arch * sin(time * 37 + i),
        mix(c, v, progress) - q.side * 0.876 * arch * sin(q.facing),
      );
      pose.rotation.set(air ? 0.281 * cos(PI * u) : -0.94 * head, q.facing + t, air ? 0.245 * arch * q.side : 0, "YXZ");
      pose.scale.setScalar(q.scale);
      pose.updateMatrix();
      body.setMatrixAt(i, pose.matrix);
      if (air) {
        const angle = 0.211 + 1.063 * sin(time * 46.43 + i);
        for (let j = 0; j < 2; j++) {
          const d = j === 0 ? -1 : 1;
          limb.position.set(d * 0.091, 0.224, -0.021);
          limb.rotation.set(-0.073, 0, d * angle);
          limb.updateMatrix();
          wings[j].setMatrixAt(flying, m.multiplyMatrices(pose.matrix, limb.matrix));
        }
        flying++;
      }
    }
    body.instanceMatrix.needsUpdate = true;
    for (const wing of wings) {
      wing.visible = flying > 0;
      wing.count = flying;
      if (flying) wing.instanceMatrix.needsUpdate = true;
    }
  };
}
