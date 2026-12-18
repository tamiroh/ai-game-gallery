import * as T from "three";
import { Kit, Fx, type V } from "./kit";
import { TAU, clamp, dist, smooth, type Point } from "./map";
import type { View } from "./renderer";

const { cos, sin, PI } = Math;
const ivory = 0xfff8e4,
  slate = 0x9aa9ba,
  cloud = 0xccd5d9,
  ash = 0x282d42,
  beak = 0xffac21;

function breast(k: Kit) {
  k.oval(0, 0, 0, 0.245, 0.212, 0.466, ivory, Fx.paint, 13, 8, -0.083);
  k.oval(0, 0.047, 0.053, 0.236, 0.154, 0.408, slate, Fx.paint, 12, 6, 0.091);
  k.oval(0, 0.054, -0.133, 0.187, 0.229, 0.224, ivory, Fx.paint, 12, 7, -0.598);
  for (let j = -3; j <= 3; j++) {
    const end: V = [0.031 * j, 0.089 - 0.0016 * j * j, 0.392 - Math.abs(j) * 0.011];
    k.rod([0.012 * j, 0.02, 0.133], end, 0.0284, ivory, Fx.paint, 6, 0.012);
  }
}

function face(k: Kit) {
  k.oval(0, 0.031, -0.036, 0.176, 0.164, 0.189, ivory, Fx.paint, 14, 10, -0.1);
  k.rod([0, 0.025, -0.093], [0, 0.017, -0.207], 0.033, beak, Fx.paint, 8, 0.014);
  k.rod([0, 0.018, -0.204], [0, -0.009, -0.213], 0.014, beak, Fx.paint, 7, 0.006);
  k.rod([0, -0.002, -0.108], [0, 0.003, -0.197], 0.018, 0xff8629, Fx.paint, 7, 0.006);
  for (const d of [-1, 1]) {
    k.oval(0.069 * d, 0.045, -0.083, 0.023, 0.039, 0.041, beak, Fx.paint, 8, 6);
    k.oval(0.073 * d, 0.046, -0.084, 0.022, 0.031, 0.032, ash, Fx.paint, 10, 6);
    k.oval(0.082 * d, 0.052, -0.09, 0.007, 0.01, 0.01, ivory, Fx.paint, 6, 4);
    k.rod([0.021 * d, 0.013, -0.15], [0.017 * d, 0.014, -0.166], 0.0023, ash, Fx.paint, 5);
  }
}

function legs(k: Kit) {
  for (const d of [-1, 1]) {
    const x = 0.061 * d;
    k.rod([x, 0.012, -0.027], [x, -0.053, 0.011], 0.024, ivory, Fx.paint, 7, 0.014);
    k.rod([x, -0.05, 0.012], [x, -0.135, -0.016], 0.008, 0xe9802c, Fx.paint, 7, 0.006);
    const heel: V = [x, -0.132, -0.012];
    for (const i of [-1, 0, 1])
      k.rod(heel, [x + 0.027 * i, -0.142, -0.071 + 0.013 * Math.abs(i)], 0.006, beak, Fx.paint, 5, 0.004);
    const p: V = [x - 0.027, -0.141, -0.057],
      q: V = [x + 0.027, -0.141, -0.057];
    k.tri(heel, p, q, 0xff9f25);
    k.tri(heel, q, p, 0xff9f25);
  }
}

function wing(k: Kit, side: number, tip: boolean) {
  const surface = (u: number, v: number): V => {
    const chord = tip ? 0.211 * (1 - u ** 2 * 0.962) : 0.228 - 0.017 * u;
    const edge = tip ? -0.143 + 0.296 * u ** 1.63 : -0.062 - 0.081 * u;
    return [
      u * (tip ? 0.379 : 0.298) * side,
      -0.018 * v + 0.021 * sin(PI * v) - (tip ? 0.034 * u * u : 0),
      edge + chord * v,
    ];
  };
  k.sheet(7, 4, surface, (u, v) => (tip && u > 0.59 ? ash : v > 0.86 ? ivory : slate), Fx.paint);
  const n = tip ? 7 : 9;
  for (let i = 0; i < n; i++) {
    const u = i / n;
    const a = surface(u, 0.638),
      b = surface(u + 1.22 / n, 0.636);
    const point = (q: number): V => {
      const p = surface(q, 1);
      p[0] += side * (tip ? 0.064 : 0.026);
      p[1] -= 0.003 * i;
      p[2] += 0.047 * (tip ? 1 - u * 0.657 : 1);
      return p;
    };
    const c = point(u + 1 / n),
      d = point(u);
    const color = tip && u > 0.424 ? ash : i % 2 ? cloud : slate;
    k.quad(a, b, c, d, color);
    k.quad(d, c, b, a, color);
    if (tip && u > 0.44) k.oval(c[0] - 0.018 * side, c[1], c[2] - 0.013, 0.036, 0.007, 0.024, ivory, Fx.paint, 6, 3);
  }
}

const perches = [
  [12, 66, -PI / 2],
  [12, 68.1, -PI / 2],
  [12, 98, -PI / 2],
  [12, 181.3, -PI / 2],
  [12, 182.78, -PI / 2],
  [12, 184.69, -PI / 2],
  [12, 186.94, -PI / 2],
  [12, 218.6, -PI / 2],
  [12, 220.6, -PI / 2],
  [12, 259.4, -PI / 2],
  [12, 271.4, -PI / 2],
  [31, 319.5, 0],
  [36, 319.5, 0],
  [37.7, 319.5, 0],
  [39.4, 319.5, 0],
  [94, 340.5, PI],
  [95.53, 340.5, PI],
  [120.5, 351, PI],
  [124.3, 351, PI],
  [129, 351, PI],
  [130.7, 351, PI],
  [148, 351, PI],
  [158, 341, -PI / 2],
  [158, 338.79, -PI / 2],
  [158, 335.1, -PI / 2],
  [251.253, 994, 0],
  [252.718, 994, 0],
  [297.429, 994, 0],
  [299.017, 994, 0],
  [327.63, 994, 0],
  [383.121, 994, 0],
  [385.427, 994, 0],
  [390.153, 994, 0],
  [442.687, 994, 0],
  [462.383, 994, 0],
  [465.123, 994, 0],
  [522.191, 994, 0],
  [548.113, 994, 0],
  [599.454, 994, 0],
  [601.878, 994, 0],
  [604.113, 994, 0],
  [657.723, 994, 0],
  [660.427, 994, 0],
  [679.133, 994, 0],
  [706, 1023.329, -PI / 2],
  [706, 1061.632, -PI / 2],
  [706, 1065.095, -PI / 2],
  [706, 1096.629, -PI / 2],
  ...[1160.461, 1164.14, 1177.218, 1213.74, 1259.342, 1280.216, 1281.877, 1340.211, 1387.662, 1389.122].map((z) => [
    706,
    z,
    -PI / 2,
  ]),
  ...[
    299.432, 311.993, 376.472, 409.134, 410.522, 441.463, 476.331, 502.884, 505.393, 510.381, 568.928, 574.091, 636.217,
    663.114, 664.226,
  ].map((x) => [x, 1398, PI]),
];
const horizon = 10;
const capacity = horizon + perches.length;
const roost = perches.map(([x, z, angle], i) => ({
  x,
  z,
  angle,
  side: i % 2 === 0 ? -1 : 1,
  size: 0.842 + 0.042 * (i % 7),
  duration: 8.113 + 0.429 * (i % 9),
  reach: 6.144 + 1.611 * sin(i * 81) + (z > 179 && z < 188 ? 2 : 0),
}));

export class Gulls {
  private parts: T.InstancedMesh[] = [];
  private perch = roost.map((place) => ({ ...place, step: -1, orbit: 0, returned: false }));
  private pose = new T.Matrix4();
  private arm = new T.Matrix4();
  private local = new T.Matrix4();
  private pivot = new T.Euler(0, 0, 0, "YXZ");
  private stretch = new T.Vector3();
  private count = 0;
  readonly call = { id: 0, x: 0, z: 0, time: -10 };
  constructor(private view: View) {
    const k = new Kit();
    const part = () => {
      const mesh = new T.InstancedMesh(k.build(), view.material, capacity);
      mesh.frustumCulled = false;
      mesh.layers.enable(1);
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      mesh.visible = false;
      view.scene.add(mesh);
      this.parts.push(mesh);
    };
    breast(k);
    part();
    face(k);
    part();
    legs(k);
    part();
    for (const d of [-1, 1]) {
      wing(k, d, false);
      part();
      wing(k, d, true);
      part();
    }
  }
  private bird(
    x: number,
    y: number,
    z: number,
    yaw: number,
    pitch: number,
    bank: number,
    scale: number,
    spread: number,
    beat: number,
    vigor: number,
    look: number,
    nod: number,
  ) {
    const i = this.count++;
    const { pose, parts, pivot, local, stretch, arm } = this;
    pose
      .makeRotationFromEuler(pivot.set(pitch, yaw, bank))
      .scale(stretch.setScalar(scale))
      .setPosition(x, y, z);
    parts[0].setMatrixAt(i, pose);
    local
      .makeRotationFromEuler(pivot.set(nod, look, -bank * 0.76))
      .setPosition(0, 0.108 - 0.041 * spread, -0.143 - 0.054 * spread);
    parts[1].setMatrixAt(i, local.premultiply(pose));
    local.makeRotationX(-1.236 * spread).setPosition(0, -0.078, 0.029 + 0.051 * spread);
    parts[2].setMatrixAt(i, local.premultiply(pose));
    const lift = vigor * sin(beat),
      fold = 1 - spread;
    for (let j = 0; j < 2; j++) {
      const d = j ? 1 : -1;
      const sweep = 0.034 + 0.093 * lift;
      arm.makeRotationFromEuler(
        pivot.set(-0.284 * fold, -d * (1.564 * fold + sweep * spread), d * (spread * (0.239 + lift) + fold * 0.083)),
      );
      arm
        .scale(stretch.set(1 - 0.332 * fold, 1 - 0.459 * fold, 1 - 0.657 * fold))
        .setPosition(d * 0.084, 0.039, -0.076);
      arm.premultiply(pose);
      parts[3 + j * 2].setMatrixAt(i, arm);
      local.makeRotationFromEuler(
        pivot.set(0, -d * (0.059 * fold + 0.073), d * (-0.32 * spread + 0.367 * vigor * sin(beat - 0.83))),
      );
      local.setPosition(0.298 * d, 0, 0);
      parts[4 + j * 2].setMatrixAt(i, local.premultiply(arm));
    }
  }
  tick(dt: number, t: number, player: Point) {
    this.count = 0;
    const eye = this.view.camera.position;
    if (
      eye.y < 173 &&
      ((eye.x > -172 && eye.x < 334 && eye.z > -112 && eye.z < 534) ||
        (eye.x > 87 && eye.x < 869 && eye.z > 832 && eye.z < 1258))
    ) {
      if (Math.hypot(eye.x - 53, eye.z - 207) < 221)
        for (let i = 0; i < horizon; i++) {
          const a = t * 0.214 + i * 0.193;
          const r = 28 + i * 1.76;
          const beat = t * 12.02 + i * 1.7;
          const vigor = 0.093 + 0.502 * smooth(0.111, 0.768, sin(t * 1.131 + i));
          this.bird(
            63 + r * sin(a),
            12.52 + sin(a * 2.9 + i) * 2.9 + i * 0.581 - 0.094 * vigor * cos(beat),
            207 + r * cos(a),
            a - PI / 2,
            cos(a * 2.9 + i) * 0.128,
            0.21,
            0.994,
            1,
            beat,
            vigor,
            0.19 * sin(a * 3.3),
            -0.097,
          );
        }
      for (const [i, p] of this.perch.entries()) {
        if (dist(p, eye) > (this.view.low ? 96 : 147)) {
          p.step = -1;
          p.orbit = 0;
          continue;
        }
        const distance = dist(player, p);
        if (p.step < 0 && distance <= p.reach && dt > 0) {
          p.step = 0;
          if (t - this.call.time > 0.47 || t < this.call.time) {
            Object.assign(this.call, { id: this.call.id + 1, time: t, x: p.x, z: p.z });
          }
        }
        const drift = t * 0.783 + i * 7.753;
        const restYaw = p.angle + 0.319 * p.side + (p.returned ? PI : 0);
        if (p.step < 0) {
          const look = 0.746 * sin(drift) + 0.287 * Math.tanh(7 * sin(drift * 2.368));
          const nod = -0.511 * smooth(0.823, 0.974, cos(drift * 1.167)) + 0.032 * sin(3.11 * drift);
          this.bird(p.x, 1.169 + 0.217 * p.size, p.z, restYaw, 0, 0, p.size, 0, 0, 0, look, nod);
          continue;
        }
        if (p.step >= 0.5 && p.step < 0.501 && (distance < 11.32 || p.orbit)) {
          p.step = 0.5;
          p.orbit += dt / (p.duration * 0.677);
          if (p.orbit >= 1) {
            p.orbit = 0;
            if (distance >= 11.32) p.step = 0.501;
          }
        } else {
          const next = p.step + dt / p.duration;
          p.step = p.step < 0.5 && next >= 0.5 ? 0.5 : next;
        }
        const u = clamp(p.step);
        const ease = u - 0.056 * sin(u * TAU);
        const a = ease * PI;
        const s = sin(a),
          c = cos(a);
        const r = p.duration * 2.479;
        let along = r * s,
          side = r * 0.442 * s * sin(2 * a),
          dx = r * c,
          dz = r * 0.442 * (2 * s * cos(2 * a) + sin(2 * a) * c);
        let y = 7.832 * s + 1.674 * s * s * sin(3 * a + i);
        if (p.orbit) {
          const q = p.orbit * TAU;
          along = r * (0.64 + 0.36 * cos(q));
          side = -r * 0.398 * sin(q);
          dx = -0.36 * sin(q);
          dz = -0.398 * cos(q);
          y += 0.587 * sin(q * 2);
        }
        const f = smooth(0, 0.032, u) * smooth(1, 0.949, u);
        const glide = smooth(0.05, 0.218, u) * smooth(0.94, 0.78, u);
        const beat = t * (17.741 + (i % 5) * 0.453) + i * 3.784;
        const vigor = f * (0.932 - glide * (0.696 + 0.153 * sin(beat * 0.087 + i)));
        let angle = p.angle - Math.atan2(dz * p.side, dx);
        angle += Math.atan2(sin(restYaw - angle), cos(restYaw - angle)) * (1 - smooth(0, 0.025, u));
        angle += p.side * 0.319 * smooth(0.965, 1, u);
        const pitch = f * (0.183 * c + 0.497 * smooth(0.874, 0.989, u));
        const bank = -0.339 * p.side * glide;
        const x = p.x - along * sin(p.angle) + side * cos(p.angle) * p.side;
        const z = p.z - along * cos(p.angle) - side * sin(p.angle) * p.side;
        this.bird(
          x,
          1.169 + 0.217 * p.size + y - 0.084 * vigor * cos(beat),
          z,
          angle,
          pitch,
          bank,
          p.size,
          f,
          beat,
          vigor,
          0.138 * sin(drift),
          -pitch * 0.754,
        );
        if (u >= 1) {
          p.returned = true;
          p.step = -1;
        }
      }
    }
    for (const part of this.parts) {
      part.visible = this.count > 0;
      if (!part.visible) continue;
      part.count = this.count;
      part.instanceMatrix.needsUpdate = true;
    }
  }
}
