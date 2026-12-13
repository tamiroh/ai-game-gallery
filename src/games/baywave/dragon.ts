import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import { person } from "./citizens";
import { walkingBody } from "./gait";
import { TAU } from "./map";
import { cream, type Scenery } from "./scenery";
import { jadeCircle, procession } from "./visits";
import type { Simulation } from "./simulation";

const red = 0xde241c,
  orange = 0xff6619,
  green = 0x139d91,
  ink = 0x361a34,
  gold = 0xffad23,
  ivory = 0xffdf9b;
function flare(k: Kit, points: V[], r: number, c: number, fx = Fx.paint) {
  const path = new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v)));
  k.tube(path, (t) => r * (1 - 0.967 * t ** 1.346), c, fx, (points.length - 1) * 4, 9);
}
function dragonFace(k: Kit) {
  k.oval(0, 0.062, -0.089, 1.972, 1.711, 1.93, red, Fx.paint, 18, 12);
  k.oval(0, -0.221, -0.887, 1.521, 1.188, 1.44, orange, Fx.paint, 16, 10);
  k.oval(0, -0.18, -1.312, 1.67, 0.542, 1.367, red, Fx.paint, 18, 10, -0.082, 0, 0, 0.672);
  k.oval(0, -0.398, -1.316, 1.596, 0.195, 1.376, 0x691c23, Fx.paint, 16, 9, -0.082, 0, 0, 0.693);
  k.oval(0, 0.137, -1.722, 1.216, 0.489, 0.62, green, Fx.paint, 16, 8, 0, 0, 0, 0.743);
  k.oval(0, 0.731, -0.551, 0.719, 0.511, 0.379, gold, Fx.chrome, 12, 8, 0.616);
  k.oval(0, 0.787, -0.668, 0.371, 0.392, 0.254, 0xff4c1b, Fx.neon, 12, 9, 0.442);
  for (const s of [-1, 1]) {
    const horn: V[] = [
      [0.501 * s, 0.687, 0.025],
      [0.662 * s, 1.125, 0.076],
      [0.751 * s, 1.452, 0.286],
      [0.741 * s, 1.754, 0.62],
      [0.884 * s, 2.062, 0.918],
    ];
    flare(k, horn, 0.171, gold, Fx.chrome);
    flare(
      k,
      [
        [0.711 * s, 1.297, 0.24],
        [0.974 * s, 1.471, 0.267],
        [1.081 * s, 1.621, 0.46],
      ],
      0.096,
      ivory,
      Fx.chrome,
    );
    k.oval(0.526 * s, 0.418, -0.741, 0.801, 0.707, 0.546, green, Fx.paint, 16, 10, 0.045, -0.57 * s, -0.134 * s);
    k.oval(0.541 * s, 0.432, -0.837, 0.712, 0.556, 0.497, gold, Fx.lamp, 14, 10, 0.027, -0.514 * s);
    k.oval(0.572 * s, 0.419, -0.899, 0.554, 0.511, 0.465, cream, Fx.paint, 15, 10, 0, -0.33 * s);
    k.oval(0.635 * s, 0.41, -1.041, 0.291, 0.346, 0.214, ink, Fx.paint, 12, 9, 0, -0.424 * s);
    k.oval(0.653 * s, 0.468, -1.136, 0.091, 0.096, 0.071, 0xfff1bb, Fx.neon);
    k.oval(0.326 * s, 0.249, -1.839, 0.409, 0.281, 0.343, gold, Fx.chrome, 13, 8);
    k.oval(0.346 * s, 0.281, -1.922, 0.259, 0.206, 0.273, ink, Fx.paint, 10, 7, -0.364);
    k.oval(0.774 * s, 0.011, -0.897, 0.486, 0.381, 0.618, gold, Fx.chrome, 12, 8, 0.193, -0.423 * s);
    k.oval(0.161 * s, 0.152, -1.255, 0.27, 0.621, 0.301, gold, Fx.chrome, 10, 7, 0.413, -0.321 * s);
    flare(
      k,
      [
        [0.263 * s, 0.568, -0.992],
        [0.721 * s, 0.768, -0.883],
        [1.096 * s, 0.871, -0.66],
        [1.27 * s, 1.231, -0.524],
      ],
      0.129,
      red,
      Fx.lamp,
    );
    flare(
      k,
      [
        [0.831 * s, 0.581, -0.221],
        [1.238 * s, 0.821, 0.281],
        [1.426 * s, 1.261, 0.718],
      ],
      0.211,
      green,
    );
    flare(
      k,
      [
        [0.524 * s, 0.052, -1.918],
        [0.918 * s, 0.126, -1.844],
        [1.494 * s, 0.411, -1.483],
        [1.829 * s, 0.219, -1.057],
        [1.867 * s, -0.024, -0.511],
      ],
      0.057,
      gold,
      Fx.lamp,
    );
    for (let j = 0; j < 7; j++) {
      const f = j / 6;
      const a: V = [s * (0.37 + 0.431 * Math.sin(f * Math.PI)), 0.521 - 0.99 * f, 0.013];
      const b: V = [s * (0.913 + 0.301 * Math.sin(f * Math.PI)), 1.17 - 2.336 * f, 0.35];
      const c: V = [s * (1.189 + 0.187 * Math.sin(f * Math.PI)), 1.183 - 2.484 * f, 0.621];
      const d: V = [s * (1.163 + 0.292 * Math.sin(f * Math.PI)), 1.431 - 2.841 * f, 1.143];
      flare(k, [a, b, c, d], 0.239, j % 2 === 1 ? gold : orange, j % 2 === 1 ? Fx.chrome : Fx.lamp);
    }
    k.rod([s * 0.637, -0.34, -1.718], [s * 0.625, -0.917, -1.821], 0.121, ivory, Fx.paint, 9, 0);
    for (let j = 0; j < 3; j++) {
      const x = s * (0.122 + j * 0.191),
        z = -1.953 + j * 0.041;
      k.rod([x, -0.341, z], [x, -0.674, z - 0.045], 0.106, ivory, Fx.paint, 8, 0.037);
    }
  }
  flare(
    k,
    [
      [0, 0.683, 0.136],
      [0, 1.277, 0.628],
      [0, 1.432, 1.278],
    ],
    0.219,
    red,
    Fx.lamp,
  );
  k.oval(0, 0.989, 0.014, 0.114, 0.412, 0.272, orange, Fx.chrome);
}
function chin(k: Kit) {
  k.oval(0, 0, -0.781, 1.512, 0.374, 1.602, red, Fx.paint, 16, 9, 0.031, 0, 0, 0.66);
  k.oval(0, 0.139, -0.804, 1.394, 0.208, 1.422, 0xf04b65, Fx.paint, 16, 7, 0.013);
  k.oval(0, -0.137, -0.841, 1.443, 0.211, 1.53, gold, Fx.chrome, 16, 7);
  for (const d of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const x = d * (0.103 + 0.176 * i),
        z = -1.411 + 0.047 * i;
      k.post(x, 0.159, z, 0.089, 0.188, ivory, Fx.paint, 8, 0.014);
      flare(
        k,
        [
          [x, -0.119, z],
          [x * 1.091, -0.441, z + 0.243],
          [x * 0.958, -0.617, z + 0.493],
          [x * 0.896, -0.894 + i * 0.061, z + 0.842],
        ],
        0.052,
        i % 2 === 0 ? gold : green,
        Fx.lamp,
      );
    }
  }
}
function section(k: Kit) {
  k.oval(0, 0, 0, 1.361, 1.294, 1.419, red, Fx.paint, 14, 9);
  k.oval(0, -0.306, 0, 1.183, 0.786, 1.291, gold, Fx.paint, 14, 8);
  k.oval(0, -0.372, -0.154, 1.101, 0.696, 1.083, ivory, Fx.paint, 10, 8);
  for (const side of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      const theta = -0.596 + 0.478 * j;
      const x = side * Math.cos(theta);
      const y = Math.sin(theta);
      const z = j % 2 === 0 ? -0.078 : 0.023;
      const color = [0xff732c, red, 0xc61b27, green][j];
      k.oval(x * 0.674, y * 0.682, z, 0.218, 0.492, 0.943, gold, Fx.chrome, 10, 6, 0, 0, theta * side);
      k.oval(x * 0.703, y * 0.708, z - 0.09, 0.232, 0.428, 0.842, color, Fx.paint, 10, 6, 0, 0, theta * side);
      if (j === 1) k.oval(x * 0.819, y * 0.862, z - 0.019, 0.059, 0.144, 0.308, orange, Fx.lamp, 8, 4);
    }
    k.rod([0.49 * side, -0.391, 0.102], [0.611 * side, -0.887, 0.452], 0.153, gold, Fx.chrome, 7, 0.012);
  }
  k.rod([0, 0.482, -0.211], [0, 1.174, 0.471], 0.262, orange, Fx.lamp, 8, 0.026);
  k.rod([0, 0.531, 0.041], [0, 1.013, 0.478], 0.178, gold, Fx.chrome, 8, 0.03);
}
function fin(k: Kit) {
  for (let j = -3; j <= 3; j++) {
    const q = j / 3;
    flare(
      k,
      [
        [0, 0, 0],
        [0.156 * q, 0.48 * q, 0.169],
        [0.33 * q, 0.981 * q, 0.943],
        [0.131 * q, 0.763 * q, 1.482],
        [0, 1.23 * q, 2.022],
      ],
      0.199,
      j % 2 === 0 ? gold : red,
      Fx.lamp,
    );
  }
}
function pearl(k: Kit) {
  k.oval(0, 0, 0, 0.832, 0.831, 0.833, 0xff9446, Fx.lamp, 16, 9);
  for (let i = 0; i < 4; i++) k.local(0, 0, 0, (i * TAU) / 8, () => k.ring(0, 0, 0, 0.502, 0.031, 0xffe5a2, Fx.neon));
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8;
    const x = Math.sin(a) * 0.49,
      z = Math.cos(a) * 0.49;
    k.rod([x, 0, z], [x * 1.31, 0.781, z * 0.971], 0.086, orange, Fx.lamp, 5, 0.007);
  }
}
function path(angle: number, n: number, pulse: number) {
  const u = angle - n * 0.0668;
  const ripple = u * 3.12 - pulse * 0.6;
  const r = 10.827 + 1.247 * Math.sin(u * 3 + pulse * 0.266);
  const x = r * Math.sin(u),
    z = r * Math.cos(u);
  const y =
    3.777 + 0.481 * Math.sin(ripple) + 0.332 * Math.sin(n * 0.278 - pulse * 0.979) + 0.243 * Math.sin(pulse * 2);
  const yaw = Math.atan2(
    Math.cos(u) * r + Math.sin(u) * 3.741 * Math.cos(u * 3 + pulse * 0.266),
    Math.sin(u) * r - Math.cos(u) * 3.741 * Math.cos(u * 3 + pulse * 0.266),
  );
  return { x, y, z, yaw };
}
export function processionDance(s: Scenery) {
  const show = new T.Group(),
    k = new Kit(),
    pose = new T.Object3D();
  show.position.set(jadeCircle.x, 0.487, jadeCircle.z);
  s.view.scene.add(show);
  const actors = 15,
    count = (actors - 2) * 3 + 1;
  const batch = (n: number, g = k.build()) => {
    const mesh = new T.InstancedMesh(g, s.view.material, n);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.boundingSphere = new T.Sphere(new T.Vector3(0, 3.18, 0), 16.662);
    mesh.layers.enable(1);
    show.add(mesh);
    return mesh;
  };
  const dancers = [976, 713, 17013, 4221, 10384].map((seed) => {
    person(k, seed, "parade");
    return batch(3, walkingBody(k.build()));
  });
  k.post(0, 0, 0, 0.038, 1, 0x93472b, Fx.paint, 7);
  k.post(0, 0.19, 0, 0.044, 0.063, gold, Fx.chrome, 7);
  const poles = batch(actors);
  section(k);
  const body = batch(count);
  pearl(k);
  const fire = s.view.mesh(k, show);
  dragonFace(k);
  const head = s.view.mesh(k, show);
  chin(k);
  const jaw = s.view.mesh(k, head);
  jaw.position.set(0, -0.456, -0.442);
  fin(k);
  const tail = s.view.mesh(k, show);
  return (sim: Simulation, time: number) => {
    show.visible = Math.hypot(sim.p.x - jadeCircle.x, sim.p.z - jadeCircle.z) < (sim.flying ? 347 : 206);
    if (!show.visible) return;
    const phase = sim.trip === "dragon" ? sim.tripTime : sim.seconds;
    const angle = procession(phase);
    const pulse = time * Math.PI;
    const beat = Math.abs(Math.sin(pulse * 2));
    for (let i = 0; i < actors; i++) {
      const j = i === 0 ? -6 : (i - 1) * 3;
      const q = path(angle, j, pulse);
      const { x, z, yaw } = q;
      const y = i === 0 ? q.y + 0.293 * Math.cos(pulse * 2) : q.y;
      pose.position.set(x - 0.442 * Math.sin(yaw), 0.054, z + 0.442 * Math.cos(yaw));
      pose.rotation.set(0, -yaw, 0, "YXZ");
      pose.scale.set(1, 0.966 + 0.011 * ((i * 13) % 7), 1);
      pose.updateMatrix();
      dancers[i % dancers.length].setMatrixAt(Math.floor(i / dancers.length), pose.matrix);
      pose.position.set(x, 0.781, z);
      pose.scale.set(1, y - 0.781, 1);
      pose.updateMatrix();
      poles.setMatrixAt(i, pose.matrix);
      if (i === 0) {
        fire.position.set(x, y, z);
        fire.rotation.y = time * 1.628;
      } else if (i === 1) {
        head.position.set(x, y, z);
        head.rotation.set(
          -0.171 + 0.131 * Math.sin(pulse),
          -yaw - 0.558 * Math.sin(phase * 0.849 + 0.423) - 0.198,
          0.133 * Math.cos(pulse),
          "YXZ",
        );
        jaw.rotation.x = -0.26 - 0.271 * beat;
      }
    }
    for (let j = 0; j < count; j++) {
      const a = path(angle, j, pulse),
        b = path(angle, j + 1, pulse);
      const pitch = Math.atan2(a.y - b.y, Math.hypot(a.x - b.x, a.z - b.z));
      const size = 0.951 - 0.539 * (j / count) ** 4;
      pose.position.set(a.x, a.y, a.z);
      pose.rotation.set(pitch, -a.yaw, 0.169 * Math.cos(j * 0.219 - pulse * 1.479), "YXZ");
      pose.scale.set(size, size, 0.972);
      pose.updateMatrix();
      body.setMatrixAt(j, pose.matrix);
      if (j === count - 1) {
        tail.position.copy(pose.position);
        tail.rotation.copy(pose.rotation);
      }
    }
    for (const group of [body, poles, ...dancers]) group.instanceMatrix.needsUpdate = true;
  };
}
