import * as T from "three";
import { Kit, Fx } from "./kit";
import { clamp, mix, smooth, TAU } from "./map";
import { type Scenery } from "./scenery";
import { jetty, waterline, type Angling } from "./fishing";
import { catchModel } from "./catch";

const ebony = 0x1d2739,
  silver = 0xd7e6ea,
  gold = 0xf1a440,
  red = 0xc62624;
const ivory = 0xfff8ca,
  blue = 0x116380;
const up = new T.Vector3(0, 1, 0);
const axis = new T.Vector3();

function tackleBox(k: Kit) {
  k.post(0, -0.177, 0, 0.032, 0.481, 0xc48a55, Fx.deck, 18, 0.029);
  for (let j = 0; j < 25; j++) k.post(0, -0.116 + 0.014 * j, 0, 0.033, 0.0021, 0x8c5434, Fx.paint, 14, 0.032);
  k.post(0, 0.254, 0, 0.031, 0.246, ebony, Fx.chrome, 18, 0.023);
  k.post(0, 0.328, 0, 0.031, 0.029, red, Fx.chrome, 18);
  for (let i = 0; i < 3; i++) k.post(0, 0.265 + 0.012 * i, 0, 0.032, 0.006, gold, Fx.chrome, 16);
  k.rod([0.012, 0.168, 0], [0.086, 0.174, 0.003], 0.016, silver, Fx.chrome, 9);
  k.rod([0.069, 0.176, 0], [0.069, 0.263, 0], 0.018, ebony, Fx.chrome, 12);
  k.oval(0.069, 0.22, 0, 0.086, 0.101, 0.112, blue, Fx.chrome, 18, 14, 0, 0, 0, 0.768);
  k.post(0.073, 0.24, 0, 0.036, 0.11, ebony, Fx.chrome, 18);
  for (let i = 0; i < 2; i++) k.post(0.073, 0.267 + i * 0.053, 0, 0.053, 0.016, gold, Fx.chrome, 22);
  k.post(0.073, 0.278, 0, 0.045, 0.046, ivory, Fx.paint, 25);
  for (let i = 0; i < 8; i++) k.post(0.073, 0.282 + i * 0.005, 0, 0.046, 0.002, 0xb7aa8a, Fx.paint, 24);
  k.rod([0.048, 0.222, 0.049], [0.074, 0.366, 0.067], 0.0036, silver, Fx.chrome);
  k.rod([0.074, 0.366, 0.067], [0.077, 0.363, -0.054], 0.0036, silver, Fx.chrome);
  k.rod([0.077, 0.363, -0.054], [0.087, 0.221, -0.042], 0.0036, silver, Fx.chrome);
  k.rod([0.067, 0.218, 0], [0.162, 0.218, 0], 0.021, gold, Fx.chrome, 14, 0.012);
}
function float(k: Kit) {
  k.post(0, -0.17, 0, 0.022, 0.481, ebony, Fx.chrome, 11, 0.018);
  k.oval(0, 0.069, 0, 0.261, 0.244, 0.261, ivory, Fx.lamp, 21, 12);
  k.oval(0, 0.109, 0, 0.255, 0.207, 0.255, 0xff3523, Fx.lamp, 21, 12);
  k.post(0, 0.073, 0, 0.136, 0.028, ebony, Fx.chrome, 19);
  k.post(0, 0.269, 0, 0.018, 0.224, 0xff3828, Fx.lamp, 10);
  k.post(0, 0.288, 0, 0.019, 0.037, ivory, Fx.lamp, 10);
  k.post(0, 0.408, 0, 0.021, 0.052, 0xffdb4b, Fx.neon, 10);
  k.oval(0, 0.489, 0, 0.096, 0.105, 0.096, red, Fx.neon);
}
function ripple(k: Kit, r: number, width: number, c: number) {
  k.sheet(
    40,
    1,
    (u, v) => {
      const a = TAU * u;
      const rad = r + 0.007 * Math.sin(6 * a) + width * (1 + 0.173 * Math.cos(12 * a)) * v;
      return [rad * Math.cos(a), 0, rad * Math.sin(a)];
    },
    () => c,
    Fx.lamp,
    1,
  );
}
function carbon(k: Kit, j: number, n: number) {
  const r = mix(0.0235, 0.0076, j / n),
    end = mix(0.0235, 0.0076, (j + 1) / n);
  k.post(0, 0, 0, r, 1.015, j < 2 ? red : ebony, Fx.chrome, 11, end);
  k.post(0, 0.041, 0, r + 0.0007, 0.052, j % 3 === 1 ? red : gold, Fx.chrome, 9);
  if (j % 3 === 1 || j === n - 1) {
    k.post(0, 0.861, 0, end + 0.0013, 0.111, red, Fx.chrome);
    k.post(0, 0.881, 0, end + 0.0021, 0.026, gold, Fx.chrome);
    const x = 0.0127 + end * 1.238;
    for (const d of [-1, 1]) k.rod([0, 0.826, 0], [x, 0.931, 0.014 * d], 0.0042, silver, Fx.chrome, 7);
    k.ring(x, 0.932, 0, 0.015, 0.0039, ebony, Fx.chrome, 11);
  }
}
function beam(m: T.Object3D, a: T.Vector3, b: T.Vector3, r = 1) {
  axis.copy(b).sub(a);
  const l = axis.length();
  m.position.copy(a);
  m.scale.set(r, l, r);
  if (l > 0.00001) m.quaternion.setFromUnitVectors(up, axis.multiplyScalar(1 / l));
}
function jump(f: Angling) {
  return (
    smooth(0, 0.573, f.elapsed) +
    0.078 * Math.sin(f.elapsed * 7.776) * smooth(0.032, 0.29, f.elapsed) * smooth(1.59, 0.36, f.elapsed)
  );
}
export function tackle(s: Scenery) {
  const k = new Kit(),
    v = s.view,
    root = new T.Group();
  const mesh = (parent: T.Object3D = root) => {
    const part = v.mesh(k, parent);
    part.layers.set(0);
    return part;
  };
  root.position.set(jetty.x, 0, jetty.z);
  root.visible = false;
  const pivot = new T.Group();
  root.add(pivot);
  tackleBox(k);
  mesh(pivot);
  k.rod([0, 0, 0], [0.019, 0.072, 0], 0.007, gold, Fx.chrome, 8);
  k.rod([0.018, 0.071, 0], [0.056, 0.071, 0], 0.007, ebony, Fx.chrome, 8);
  k.oval(0.058, 0.072, 0, 0.046, 0.033, 0.033, ebony, Fx.paint, 14, 9);
  const crank = mesh(pivot);
  crank.position.set(0.157, 0.218, 0);
  const segments = 14;
  const parts = Array.from({ length: segments }, (_, i) => {
    carbon(k, i, segments);
    return mesh();
  });
  float(k);
  const bobber = mesh();
  k.post(0, 0.159, 0, 0.051, 0.294, 0xffbd24, Fx.neon, 10, 0.083);
  k.oval(0, 0.051, 0, 0.124, 0.128, 0.124, 0xffb722, Fx.neon, 11, 7);
  const biteCue = mesh();
  k.post(0, 0, 0, 1, 1, 0xf5ecca, Fx.lamp, 5);
  const wire = mesh();
  const line = Array.from({ length: 14 }, (_, i) => {
    const l = i === 0 ? wire : wire.clone();
    if (i) root.add(l);
    return l;
  });
  const rings = Array.from({ length: 4 }, (_, j) => {
    ripple(k, 1, j === 0 ? 0.119 : 0.043, j % 2 == 0 ? 0x85dcca : ivory);
    return mesh();
  });
  k.oval(0, 0, 0, 1, 1.421, 1, 0xa6edff, Fx.lamp, 6, 5);
  const drop = mesh();
  const spray = Array.from({ length: 26 }, (_, i) => {
    const m = i === 0 ? drop : drop.clone();
    if (i) root.add(m);
    return m;
  });
  const school = new Map<number, T.Mesh>();
  const start = new T.Vector3(),
    base = new T.Vector3(),
    tip = new T.Vector3(),
    hook = new T.Vector3(),
    ball = new T.Vector3();
  const a = new T.Vector3(),
    b = new T.Vector3();
  const trophy = new T.Group();
  root.add(trophy);
  v.scene.add(root);
  let spin = 0,
    last = 0,
    landed = -1;
  return (show: boolean, f: Angling, t: number) => {
    root.visible = show;
    if (!show) return;
    const dt = clamp(t - last, 0, 0.124);
    last = t;
    const time = f.elapsed,
      q = f.phase;
    const cast = q === "cast",
      fight = q === "fight",
      bite = q === "bite",
      caught = q === "catch",
      aim = q === "aim",
      wait = q === "wait";
    const onWater = wait || fight || bite;
    const progress = cast ? clamp(time / f.flight) : 0;
    const rise = caught ? jump(f) : 0;
    const target = 6.79 + 16.413 * f.aiming;
    if (!caught && !fight && !bite && q !== "miss") {
      v.light.wake.value.set(jetty.x, jetty.z - target, wait ? 0.43 : 0.937, -2);
    }
    const aspect = v.camera.aspect;
    const tall = smooth(1.123, 0.411, aspect);
    const wave = 0.041 * Math.sin(t * 2.731) + 0.019 * Math.sin(t * 4.149);
    const strain = fight ? f.tension : 0;
    const swing = aim ? smooth(0, 0.274, time) : cast ? 1 - smooth(0, 0.178, time) : 0;
    const throwLine = cast ? Math.sin(Math.PI * clamp(time / 0.459)) : 0;
    const jerk = fight ? Math.exp(-5.221 * time) * Math.sin(time * 16.568) : 0;
    const hookY = bite ? 0.367 * Math.sin(19.3 * time) : 0;
    const angle = 0.316 + 0.396 * swing - 0.229 * throwLine + jerk * 0.314 + 0.381 * strain + rise * 0.341;
    const shake = fight ? (0.014 + 0.012 * strain) * Math.sin(time * 17.388) : 0.001;
    const grip = mix(0.446, 0.149, tall) + shake + rise * mix(0.237, 0.694, tall);
    base.set(grip, 1.626 + wave * 0.21 + throwLine * 0.072, -0.573);
    pivot.position.copy(base);
    pivot.rotation.set(-Math.PI / 2 + angle, -0.102 + 0.041 * tall, -0.041, "YXZ");
    spin += f.reeling ? dt * (23 - f.tension * 8.116) : cast ? -dt * 16 : 0;
    crank.rotation.x = spin;
    const bend = 0.322 + 0.59 * throwLine + strain * 1.624 + rise * 0.464 + 0.105 * hookY;
    const drift = fight ? 0.331 * Math.sin(time * 3.613) : 0;
    const reach = 3.13 - 0.392 * rise - 0.171 * swing;
    pivot.updateMatrix();
    a.set(0, 0.491, 0).applyMatrix4(pivot.matrix);
    start.copy(a);
    for (let j = 0; j < segments; j++) {
      const u = (j + 1) / segments,
        l = reach * u;
      b.set(
        start.x + (0.139 - 0.051 * tall) * l + drift * u * u + 0.023 * Math.sin(3.417 * t) * u,
        start.y + Math.sin(angle) * l - bend * u * u + shake * u,
        start.z - Math.cos(angle) * l + bend * 0.116 * u * u,
      );
      beam(parts[j], a, b);
      a.copy(b);
    }
    tip.copy(a);
    tip.x += 0.024;
    const slack = 0.813 + 0.122 * Math.sin(t * 3.06);
    const length = cast ? progress : fight ? f.line : onWater ? 1 : 0;
    const distance = mix(2.923, f.distance, length);
    const side = fight
      ? 0.421 * Math.sin(time * 4.17) + 1.612 * f.line * Math.sin(time * 2.711)
      : 0.204 * Math.sin(time * 2.252);
    const jitter = 0.042 * Math.sin(4.647 * t) + 0.014 * Math.sin(7.724 * t);
    const sink = wait ? 0.242 * f.nudge : bite ? 0.21 + hookY * 0.364 : fight ? 0.114 * Math.sin(18.27 * time) : 0;
    const floatY = waterline + 0.029 + jitter - sink;
    const rest = tip.y - slack - 0.439;
    const scale = clamp(0.714 + 0.066 * distance, 0.69, 2.26);
    const u = cast ? progress : 1;
    ball.set(mix(tip.x, side, u), mix(rest, floatY, u) + 4 * u * (1 - u) * 2.487, -distance);
    if (!onWater && !cast) {
      ball.set(tip.x - 0.16 * tall + 0.076 * Math.sin(3.57 * t), rest, tip.z + 0.143 * Math.cos(t * 2.286));
    }
    hook.copy(ball);
    hook.y += 0.476 * scale;
    bobber.position.copy(ball);
    bobber.scale.setScalar(scale);
    bobber.rotation.z = 0.073 * Math.sin(t * 2.126) + (bite || fight ? 0.263 * Math.sin(time * 13.712) : 0);
    bobber.visible = !caught;
    biteCue.visible = bite;
    if (bite) {
      biteCue.position.set(side, 0.782 + 0.016 * distance + 0.079 * Math.sin(time * 16.391), -distance);
      biteCue.rotation.z = 0.069 * Math.sin(time * 19.368);
      biteCue.scale.setScalar(scale * (1 + 0.277 * smooth(0.2, 0, time)));
    }
    trophy.visible = caught;
    if (caught) {
      const id = f.species;
      if (!school.has(id)) {
        catchModel(k, id);
        school.set(id, mesh(trophy));
      }
      if (landed !== id) {
        for (const [i, m] of school) m.visible = i === id;
        landed = id;
      }
      const size = 0.303 + 0.67 * f.length * 0.01;
      const d = Math.max((id === 7 ? 2.316 : 1.696) * size, (size * 1.276) / Math.max(0.2, aspect * 1.172));
      const bob = 0.033 * Math.sin(time * 3.724);
      trophy.position.set(
        (-0.061 + 0.042 * tall) * d + 0.021 * Math.sin(time * 1.87),
        mix(0.127, jetty.y - d * 0.151 + bob, rise),
        -mix(2.921, d, rise),
      );
      trophy.scale.setScalar(size);
      trophy.rotation.set(
        0.134 * Math.cos(time * 4.073),
        -0.216 + 0.31 * Math.sin(time * 2.317),
        0.314 + 0.071 * Math.sin(time * 6.371) + (1 - rise) * 0.673,
        "ZYX",
      );
      trophy.updateMatrix();
      hook.set(0.451, 0, 0).applyMatrix4(trophy.matrix);
    }
    const sag = onWater ? 0.292 * (1 - strain) : cast ? 0.35 : 0;
    a.copy(tip);
    for (let i = 0; i < line.length; i++) {
      const u = (i + 1) / line.length;
      b.copy(tip).lerp(hook, u);
      b.y -= sag * 4 * u * (1 - u);
      beam(line[i], a, b, clamp(0.000867 * -b.z, 0.002, 0.017));
      a.copy(b);
    }
    const splash = wait
      ? 1 - smooth(0, 0.434, time)
      : fight
        ? 0.546 + 0.32 * Math.sin(time * 9.311)
        : bite
          ? 0.824
          : caught
            ? 1 - smooth(0.064, 0.692, time)
            : 0;
    const shakeY = wait ? f.nudge : 0;
    for (let j = 0; j < rings.length; j++) {
      const obj = rings[j];
      const r = (time * (fight || bite ? 1.716 : 1.16) + 0.317 * j) % 1;
      const width = (0.196 + 1.136 * r) * (0.546 + 0.74 * splash + shakeY * 0.421);
      obj.visible = (onWater || (caught && time < 0.637)) && r < 0.938;
      obj.position.set(caught ? 0 : ball.x, waterline + 0.018 + 0.002 * j, caught ? -2.921 : ball.z);
      obj.scale.setScalar(width);
    }
    for (let j = 0; j < spray.length; j++) {
      const obj = spray[j];
      const r = (time * (1.924 + 0.317 * Math.sin(j)) + j * 0.381) % 1;
      const angle = (j * TAU) / 13.74;
      const arc = 0.313 + 0.929 * (splash + shakeY * 0.51);
      const x = Math.cos(angle) * r * arc,
        z = Math.sin(angle) * r * arc;
      const d =
        (0.026 + 0.054 * (0.56 + 0.44 * Math.sin(1.413 * j))) * Math.sin(r * Math.PI) * (splash + shakeY * 0.461);
      obj.visible = d > 0.006;
      if (!obj.visible) continue;
      obj.position.set(
        (caught ? 0 : ball.x) + x,
        waterline + 4 * r * (1 - r) * (0.223 + 0.738 * splash) * (0.639 + 0.367 * Math.sin(j * 5.622)),
        (caught ? -2.921 : ball.z) + z,
      );
      obj.rotation.z = angle + 0.826 * r;
      obj.scale.setScalar(d);
    }
  };
}
