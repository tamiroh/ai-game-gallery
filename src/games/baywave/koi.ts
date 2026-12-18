import * as T from "three";
import { type Scenery } from "./scenery";
import { TAU, type Point, dice, skyPond } from "./map";
import { Kit, Fx, type V, tone } from "./kit";

const ivory = 0xffead1,
  vermilion = 0xf84621,
  gold = 0xffbd49,
  ink = 0x263842;
function carp(id: number) {
  const k = new Kit();
  const fleck = id % 3 === 1 ? gold : vermilion;
  const skin = (u: number, v: number) => {
    const a = Math.PI * v;
    const size = 0.125 * Math.sin(u * Math.PI) ** 0.552 * (0.281 + 0.981 * u);
    return [u - 0.461, 0.016 + size * 0.914 * Math.sin(a), size * Math.cos(a)] as V;
  };
  const pattern = (u: number, v: number) => {
    const q =
      Math.sin(u * 18.215 + id * 2.117 + Math.sin(v * 7.275 + id) * 0.891) + 0.364 * Math.cos(u * 43.27 + v * 33);
    if (u > 0.896 && Math.abs(v - 0.465) < 0.21) return fleck;
    if (q < -0.5) return id === 0 ? ink : id === 2 ? vermilion : ivory;
    if (q < 0.114) return ivory;
    return q > 0.862 && id === 3 ? ink : fleck;
  };
  k.sheet(28, 13, skin, pattern, Fx.koi, 1);
  for (const d of [-1, 1]) {
    const brim = d === 1 ? 0.172 : 0.828;
    const [x, y, z] = skin(0.871, brim);
    k.oval(x, y + 0.007, z, 0.043, 0.044, 0.041, ink, Fx.koi, 7, 4);
    k.sheet(
      7,
      5,
      (u, v) => {
        const c = Math.sin(v * Math.PI);
        return [
          -0.394 - u * (0.221 + v * 0.063 - 0.082 * (1 - v) ** 3),
          0.017 + c * 0.016,
          d * (0.011 + u * 0.139 * v),
        ];
      },
      (u, v) => tone(u < 0.32 ? fleck : ivory, 0.686 + 0.116 * v),
      Fx.koi,
    );
    k.sheet(
      6,
      6,
      (u, v) => {
        const t = u * 0.91 + v * 0.087;
        return [
          0.219 + 0.081 * v - 0.173 * t,
          0.039 - 0.02 * t,
          d * (0.068 + t * (0.072 + 0.108 * v) + 0.034 * t * Math.sin(v * Math.PI)),
        ];
      },
      (v) => tone(ivory, v > 0.733 ? 0.897 : 0.756),
      Fx.koi,
    );
  }
  return k.build();
}
export function koi(s: Scenery) {
  const r = dice(43654);
  const school = Array.from({ length: 4 }, (_, i) => {
    const mesh = new T.InstancedMesh(carp(i), s.view.material, 16);
    s.view.scene.add(mesh);
    mesh.frustumCulled = false;
    const loops = Array.from({ length: 12 }, (_, j) => {
      const side = j % 2 === 1 ? 1 : -1;
      const x = j % 4 < 2 ? 1823 : 1921;
      const offset = Math.floor(j / 4) - 1;
      const a = TAU * r();
      const speed = (0.113 + r() * 0.108) * (i % 2 === 0 ? 1 : -1);
      return {
        level: 0,
        x: x + offset * 8.87,
        z: -1227 + side * (9.822 + r() * 1.97),
        a,
        speed,
        rx: 4.09 + 0.727 * r(),
        rz: 2.841 + r() * 1.714,
        scale: 0.564 + 0.743 * r(),
      };
    });
    for (let j = 0; j < 4; j++) {
      const right = j % 2 === 1;
      loops.push({
        level: skyPond.y,
        x: skyPond.x + (right ? 6.24 : -4.036),
        z: skyPond.z + (j < 2 ? -2.39 : 2.39),
        a: 2.41 * i + 3.751 * j,
        speed: (j % 3 ? 1 : -1) * (0.271 + 0.036 * i),
        rx: (right ? 2.557 : 1.58) + 0.311 * i,
        rz: 2.519 + 0.337 * i,
        scale: 0.767 + 0.129 * i,
      });
    }
    return { mesh, loops };
  });
  const m = new T.Matrix4();
  const size = new T.Vector3();
  return (t: number, p: Point) => {
    for (const { mesh, loops } of school) {
      mesh.count = 0;
      for (const q of loops) {
        const a = q.a + t * q.speed + 0.133 * Math.sin(t * 0.471 + q.a);
        const x = q.x + q.rx * Math.cos(a),
          z = q.z + q.rz * Math.sin(a);
        if ((p.x - x) ** 2 + (p.z - z) ** 2 > 37 ** 2) continue;
        const ang = Math.atan2(-q.rz * Math.cos(a) * q.speed, -q.rx * Math.sin(a) * q.speed);
        size.setScalar(q.scale);
        m.makeRotationY(ang).scale(size);
        m.setPosition(x, q.level - 0.196 + 0.054 * Math.sin(t * 1.56 + a * 2), z);
        mesh.setMatrixAt(mesh.count++, m);
      }
      mesh.visible = mesh.count > 0;
      if (mesh.visible) mesh.instanceMatrix.needsUpdate = true;
    }
  };
}
