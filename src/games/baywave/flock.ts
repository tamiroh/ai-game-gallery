import * as T from "three";
import { Kit, Fx } from "./kit";
import { flockSize, pasture, sheepPose, type Flock } from "./grazing";
import type { Scenery } from "./scenery";

const { PI, sin, cos, atan2, abs, max, min, hypot } = Math;
const ivory = 0xfff1d9,
  black = 0x271e29;
const varieties = [0, 1, 2, 3, 0, 2, 1, 2, 1, 3, 1, 0, 2, 0];

function fleece(k: Kit, color: number, thick: number, fluff: number) {
  k.sheet(
    48,
    25,
    (u, v) => {
      const a = u * 2 * PI,
        b = (v - 0.5) * PI * 0.99999;
      const nx = sin(a) * cos(b),
        ny = sin(b),
        nz = cos(a) * cos(b);
      const curl = sin(19.2 * ny + 2.241 * nz) + sin(nx * 18.1 + 1.57 * ny) + cos(nz * 27.141 + 1.352 * nx);
      const ripple = 0.021 * curl + 0.013 * sin(nx * 9.113 + ny * 6.344 + 17.81 * nz);
      const bulk = (q: number) => Math.sign(q) * abs(q) ** 0.806 * (1 + ripple * fluff);
      return [0.352 * bulk(nx) * thick, 0.387 * bulk(ny) * thick, 0.599 * bulk(nz)];
    },
    () => color,
    Fx.paint,
    1,
  );
}
function anatomy(kind: number) {
  const k = new Kit();
  const wool = [0xffffed, 0xffedd5, 0xfff7e8, 0xd0ba9e][kind];
  const shade = [0xf7ddbc, 0xf7d4ad, 0xe8d7c4, 0xb19074][kind];
  const skin = [0x714132, 0xe0ac77, 0x473438, 0x4b373c][kind];
  const muzzle = [0xb67a5b, 0xffd398, 0x84615b, 0xbc7b59][kind];
  const blush = [0xe08b7e, 0xffaa93, 0xcb7083, 0xd57e6c][kind];
  const collar = [0xee3e22, 0x32829b, 0x17876c, 0xb64e26][kind];
  fleece(k, wool, kind === 3 ? 1.047 : 0.962, kind === 2 ? 0.783 : 1);
  for (const d of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      const r = 0.091 * (j === 0 || j === 4 ? 0.86 : 1);
      k.oval(
        d * (0.175 + 0.074 * sin(j * 0.809)),
        -0.161,
        -0.344 + j * 0.173,
        2 * r,
        2 * r,
        0.263,
        shade,
        Fx.paint,
        8,
        5,
        0,
        0,
        0.39 * d,
      );
    }
  }
  const body = k.build();
  k.oval(0, -0.063, -0.076, 0.144, 0.257, 0.171, shade, Fx.paint, 8, 5, 0.496);
  const tail = k.build();
  k.oval(0, 0.504, 0, 0.447, 1.761, 0.452, shade, Fx.paint, 12, 8);
  k.post(0, 0.652, 0, 0.238, 0.18, collar, Fx.paint, 16, 0.226);
  k.post(0, 0.701, 0, 0.237, 0.027, 0xffbf58, Fx.paint, 16);
  const neck = k.build();
  k.oval(0, -0.042, 0.008, 0.521, 0.495, 0.463, skin, Fx.paint, 20, 13, 0.182, 0, 0, 0.957);
  k.oval(0, -0.114, 0.136, 0.344, 0.278, 0.36, skin, Fx.paint, 14, 8, 0.472);
  k.oval(0, -0.164, 0.259, 0.357, 0.184, 0.207, muzzle, Fx.paint, 14, 9, 0, 0, 0, 0.781);
  k.oval(0, -0.146, 0.337, 0.169, 0.097, 0.069, kind === 1 ? blush : 0x523335, Fx.paint, 11, 8, 0.34);
  k.oval(0, -0.199, 0.36, 0.012, 0.055, 0.008, 0x5b3331, Fx.paint, 6, 4);
  k.oval(0, -0.221, 0.308, 0.25, 0.049, 0.072, 0x4b222b, Fx.paint, 12, 4, 0.317);
  for (const d of [-1, 1]) {
    k.oval(d * 0.043, -0.143, 0.368, 0.046, 0.022, 0.015, black, Fx.paint, 7, 5, 0, d * 0.183, 0.632 * d);
    k.oval(d * 0.159, -0.082, 0.193, 0.093, 0.042, 0.018, blush, Fx.paint, 9, 5, 0.231, d * 0.724, -d * 0.127);
    k.oval(d * 0.149, 0.055, 0.19, 0.082, 0.019, 0.028, black, Fx.paint, 9, 5, -0.174, d * 0.631, -0.221 * d);
    k.oval(d * 0.241, 0.043, -0.056, 0.136, 0.26, 0.253, shade, Fx.paint, 11, 7, 0, 0, 0.261 * d);
  }
  k.oval(0, 0.122, -0.033, 0.546, 0.29, 0.5, wool, Fx.paint, 15, 9);
  for (let j = -2; j <= 2; j++) {
    const z = 0.194 - j * j * 0.022;
    k.oval(
      j * 0.094,
      0.173 - 0.014 * j * j,
      z,
      0.164,
      0.171 + 0.023 * cos(j * 2),
      0.181,
      j === -1 ? ivory : wool,
      Fx.paint,
      10,
      7,
    );
  }
  for (let j = 0; j < 3; j++) k.oval(-0.132 + j * 0.131, 0.219, 0.031, 0.199, 0.172, 0.237, wool, Fx.paint, 9, 6);
  if (kind === 3) {
    for (const d of [-1, 1]) {
      const curve = new T.CatmullRomCurve3(
        Array.from({ length: 18 }, (_, j) => {
          const a = -0.059 + j * 0.337,
            r = 0.247 - j * 0.009;
          return new T.Vector3(d * (0.244 + 0.131 * sin(j * 0.163)), r * cos(a), -0.05 - r * sin(a));
        }),
      );
      k.tube(curve, (t) => 0.089 * (1 - t * 0.938), 0xb28454, Fx.paint, 22, 9);
    }
  }
  const head = k.build();
  for (const d of [-1, 1]) {
    k.oval(d * 0.138, 0, 0.202, 0.086, 0.099, 0.062, kind === 1 ? 0x492733 : 0x39222a, Fx.paint, 10, 8, 0, 0.611 * d);
    k.oval(d * 0.134, 0.004, 0.221, 0.068, 0.084, 0.049, 0x130f1b, Fx.paint, 12, 9, 0, 0.637 * d);
    k.oval(d * 0.131 + 0.011, 0.023, 0.243 - (d > 0 ? 0.006 : 0), 0.022, 0.025, 0.013, 0xfff9dc, Fx.lamp, 7, 5);
    k.oval(d * 0.131 - 0.014, -0.011, 0.241 + (d > 0 ? 0.004 : 0), 0.009, 0.009, 0.009, 0xfee1c3, Fx.paint, 5, 4);
  }
  const eyes = k.build();
  k.oval(0, -0.028, 0, 0.296, 0.099, 0.142, muzzle, Fx.paint, 12, 7, -0.197);
  k.oval(0, -0.004, 0.025, 0.163, 0.05, 0.107, 0xc96161, Fx.paint, 9, 5);
  const mouth = k.build();
  k.oval(0.127, 0, 0, 0.327, 0.141, 0.096, skin, Fx.paint, 12, 7);
  k.oval(0.132, 0, 0.023, 0.249, 0.101, 0.073, blush, Fx.paint, 11, 6);
  const ear = k.build();
  k.rod([0, 0.061, 0], [0, -0.149, 0], 0.099, shade, Fx.paint, 8, 0.079);
  k.post(0, -0.277, 0, 0.046, 0.184, skin, Fx.paint, 7, 0.065);
  k.oval(0, -0.273, 0, 0.111, 0.116, 0.118, skin, Fx.paint, 7, 5);
  const upper = k.build();
  k.post(0, -0.28, 0.006, 0.039, 0.28, skin, Fx.paint, 7, 0.046);
  k.oval(0, -0.261, 0, 0.092, 0.093, 0.091, skin, Fx.paint, 7, 5);
  k.oval(0, -0.279, 0.023, 0.117, 0.102, 0.153, black, Fx.paint, 8, 4, 0, 0, 0, 0.743);
  const lower = k.build();
  k.post(0, -0.047, 0, 0.009, 0.054, 0xb36918, Fx.chrome, 6);
  k.oval(0, -0.069, 0, 0.085, 0.113, 0.083, 0xffbb27, Fx.chrome);
  k.post(0, -0.123, 0, 0.061, 0.063, 0xffba21, Fx.chrome, 11, 0.039);
  k.post(0, -0.127, 0, 0.064, 0.017, 0xffdd56, Fx.chrome, 12);
  k.oval(0, -0.134, 0, 0.03, 0.035, 0.034, 0x664133, Fx.chrome, 7, 4);
  return { body, tail, neck, head, eyes, mouth, ear, upper, lower, bell: k.build() };
}

function feedingTray() {
  const k = new Kit();
  for (let j = 0; j < 36; j++) {
    const a = 138.172 * j;
    k.oval(
      0.223 * sin(a),
      0.028 * sin(j * 2.382),
      0.088 * cos(a),
      0.133,
      0.082,
      0.038,
      j % 3 === 0 ? 0xbddb5a : j % 3 === 1 ? 0x548c22 : 0x6fb323,
      Fx.paint,
      6,
      4,
      j * 0.234,
      a,
      j * 0.978,
    );
  }
  for (let j = 0; j < 4; j++)
    k.rod(
      [0.124 * (j - 1.84), 0.047, -0.074],
      [0.124 * (j - 1.657), 0.041, 0.083],
      0.032,
      0xff8f21,
      Fx.paint,
      7,
      0.009,
    );
  return k.build();
}
export function flock(s: Scenery) {
  const root = new T.Group();
  root.position.set(pasture.x, pasture.y, pasture.z);
  root.visible = false;
  s.view.scene.add(root);
  const meshes: T.InstancedMesh[] = [];
  const batch = (g: T.BufferGeometry, n = flockSize, material: T.Material = s.view.material) => {
    const m = new T.InstancedMesh(g, material, n);
    m.boundingSphere = new T.Sphere(new T.Vector3(0, 1.2, 11), 18);
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    if (material === s.view.material) m.layers.enable(1);
    root.add(m);
    meshes.push(m);
    return (mat: T.Matrix4) => m.setMatrixAt(m.count++, mat);
  };
  const coats = Array.from({ length: 4 }, (_, j) => {
    const a = anatomy(j);
    const n = varieties.filter((i) => i === j).length;
    return {
      body: batch(a.body, n),
      tail: batch(a.tail, n),
      neck: batch(a.neck, n),
      head: batch(a.head, n),
      ear: batch(a.ear, n * 2),
      eyes: batch(a.eyes, n),
      mouth: batch(a.mouth, n),
      bell: batch(a.bell, n),
      upper: batch(a.upper, n * 4),
      lower: batch(a.lower, n * 4),
    };
  });
  const k = new Kit();
  k.flat(0, 0.041, 0, 1.582, 2.261, 0xffffff);
  const shadow = batch(
    k.build(),
    flockSize,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec2 uvShadow;
      void main(){
        uvShadow=position.xz/vec2(.791,1.131);
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
      fragmentShader: `varying vec2 uvShadow;
      void main(){
        float x=length(uvShadow);
        gl_FragColor=vec4(.065,.041,.046,.446*(1.-smoothstep(.0,.912,x)));
      }`,
    }),
  );
  const feed = batch(feedingTray(), 7);
  const pivot = new T.Matrix4(),
    face = new T.Matrix4(),
    parent = new T.Matrix4();
  const part = new T.Object3D();
  part.rotation.order = "YXZ";
  const at = (x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, width = 1, height = 1, depth = 1) => {
    part.position.set(x, y, z);
    part.rotation.set(rx, ry, rz);
    part.scale.set(width, height, depth);
    part.updateMatrix();
    return part.matrix;
  };
  const put = (
    base: T.Matrix4,
    x: number,
    y: number,
    z: number,
    rx = 0,
    ry = 0,
    rz = 0,
    width = 1,
    height = 1,
    depth = 1,
  ) => at(x, y, z, rx, ry, rz, width, height, depth).premultiply(base);
  const animate = (state: Flock) => {
    const camera = s.view.camera.position;
    const range = (camera.x - pasture.x) ** 2 + (camera.z - pasture.z - 11) ** 2 + (camera.y - pasture.y) ** 2;
    root.visible = range < 181 ** 2;
    if (!root.visible) return;
    const close = range < 64 ** 2;
    for (const m of meshes) m.count = 0;
    const t = state.clock;
    for (let i = 0; i < flockSize; i++) {
      const q = sheepPose(i, t, state.age, state.call),
        seed = i * 4.262;
      const { cycle, size, motion, chewing, low, attentive } = q;
      const bounce = 0.005 * sin(t * 2.411 + seed) + 0.029 * motion * (abs(sin(cycle)) - 0.465);
      const lift = 0.018 * sin(2.736 * t + seed) + 0.48 * bounce + 0.011 * q.jaw;
      const b = coats[varieties[i]];
      pivot.copy(at(q.x, 0.018, q.z, 0, q.yaw, 0, size, size, size));
      shadow(pivot);
      b.body(put(pivot, 0, 0.651 + bounce, 0, 0.025 * motion * sin(cycle) + 0.054 * low));
      const y = 0.923 + lift - 0.603 * low - 0.244 * chewing + 0.076 * attentive;
      const z = 0.557 + 0.197 * low + 0.149 * chewing + 0.03 * cos(seed + t * 0.717);
      const a = atan2(z - 0.283, y - 0.692);
      const neck = hypot(y - 0.692, z - 0.283);
      b.neck(put(pivot, 0, 0.692, 0.283, a, 0, 0, 1, neck));
      const nod =
        0.162 + 0.052 * sin(0.795 * t + seed) + 0.927 * low + 0.44 * chewing - 0.237 * attentive - 0.043 * q.jaw;
      face.copy(put(pivot, 0, y, z, nod, q.glance, 0.068 * sin(0.693 * t + seed) + 0.164 * attentive * cos(seed)));
      b.head(face);
      for (const d of [-1, 1]) {
        const wriggle = sin(t * 14.522 + seed + 2.179 * d);
        const flick = (0.091 + 0.13 * motion + 0.078 * attentive) * wriggle;
        const droop = 0.313 + flick + 0.094 * sin(t * 3.28 + seed) - 0.37 * attentive;
        b.ear(put(face, d * 0.206, 0.044, 0.019, 0, d * 0.163, d === 1 ? -droop : PI + droop));
        for (const end of [-1, 1]) {
          const phase = cycle + (end === d ? 0 : PI);
          const dz = 0.193 * motion * cos(phase);
          const raised = 0.093 * motion * max(0, sin(phase));
          const hip = 0.551 + bounce;
          const delta = hip - 0.052 - raised;
          const span = hypot(delta, dz);
          const flex = Math.acos(min(1, span / 0.551));
          const upper = -atan2(dz, delta) - end * flex * 0.896;
          const kz = -0.273 * sin(upper),
            ky = hip - 0.273 * cos(upper);
          const lower = atan2(kz - dz, ky - 0.052 - raised);
          const length = hypot(kz - dz, ky - 0.052 - raised);
          const x = d * 0.184,
            u = 0.328 * end;
          b.upper(put(pivot, x, hip, u, upper));
          b.lower(put(pivot, x, ky, u + kz, lower, 0, 0, 1, length / 0.277));
        }
      }
      if (!close) continue;
      b.eyes(put(face, 0, -0.01, 0, 0, 0, 0, 1, 1 - 0.946 * q.blink));
      b.mouth(put(face, 0, -0.211 - 0.036 * q.jaw, 0.259 + 0.014 * q.jaw, 0.183 * q.jaw));
      b.tail(
        put(
          pivot,
          0,
          0.734 + bounce,
          -0.528,
          0.261 * motion,
          0.424 * sin(t * 7.242 + seed) * (0.218 + motion + attentive),
        ),
      );
      const bob = 0.462 * sin(1.839 * t + seed) * (0.14 + motion);
      parent.copy(
        put(
          pivot,
          -0.163,
          0.692 + 0.671 * (y - 0.692),
          0.283 + 0.671 * (z - 0.283),
          bob,
          -0.41,
          0.132 + 0.227 * sin(5.57 * t + seed),
        ),
      );
      b.bell(parent);
      if (i < 7) {
        const fall = max(0, min(1, (state.age - i * 0.071) / 0.614)),
          fade = max(0, min(1, (8.117 + i * 0.094 - state.age) * 0.39));
        const w = fade * fall;
        if (w > 0.001) {
          const x = [0, -1.846, 1.927, -4.71, 4.624, -7.539, 7.452][i] * fall;
          feed(
            at(
              x,
              0.327 + 0.92 * (1 - fall) + 0.643 * sin(fall * PI),
              -0.222 + fall * 0.731,
              (1 - fall) * 4.47,
              0.196 * sin(i),
              0,
              w,
              w,
              w,
            ),
          );
        }
      }
    }
    for (const m of meshes) if (m.count) m.instanceMatrix.needsUpdate = true;
  };
  return animate;
}
