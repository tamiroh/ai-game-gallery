import * as T from "three";
import { Grounds } from "./grounds";
import { Kit, Fx } from "./kit";
import { puttingLevel, cupRadius, ballRadius, type Green, type Rail } from "./links";
import { attraction } from "./miniature";
import { clamp } from "./map";
import type { Simulation } from "./simulation";
import type { Scenery } from "./scenery";

const { PI, sin, cos, hypot, atan2, sqrt } = Math;
const dark = 0x163d3f,
  green = 0x0c7049,
  gold = 0xffbe32,
  cream = 0xfff7d6,
  pink = 0xff504c;
function barrier(k: Kit, q: Rail, g: Green, i: number) {
  const { x, z, dx, dz, r } = q;
  if (q.kind === "kerb" || q.kind === "rail") {
    const out = q.kind === "kerb";
    const l = sqrt(q.l2),
      h = out ? 0.274 : 0.422;
    const c = out ? 0x73514b : g.color;
    k.local(x, 0, z, atan2(-dz, dx), () => {
      k.box(l * 0.5, (h - 0.158) * 0.5, 0, l + 0.012, h + 0.158, r * 2, c, out ? Fx.woodgrain : Fx.lacquer);
      k.post(0, -0.147, 0, r, h + 0.147, c, Fx.paint, 9);
      if (!out) k.post(l, -0.147, 0, r, h + 0.147, c, Fx.paint, 9);
      k.box(l * 0.5, h + 0.023, 0, l + 0.021, 0.068, r * 1.98, out ? 0xf8e3b1 : cream, Fx.concrete);
      k.post(0, h - 0.008, 0, r, 0.066, cream, Fx.paint, 10);
      k.box(l * 0.5, h + 0.058, 0, l - 0.041, 0.017, r * 1.147, out && i % 4 === 1 ? cream : g.color, Fx.paint);
      if (l > 3)
        for (let j = 0; j < 4; j++)
          k.box(l * (j + 0.504) * 0.25, h + 0.066, 0, 0.281, 0.026, r * 0.744, cream, Fx.lamp);
      if (!out) k.post(l, h - 0.008, 0, r, 0.066, cream, Fx.paint, 10);
    });
  } else if (q.kind === "rock") {
    k.oval(x, 0.077, z, 2.062 * r, 1.827 * r, r * 1.915, 0x677576, Fx.basalt, 10, 7, 0.137, i, 0.09, 0.693);
    k.oval(x - 0.114, 0.771 * r, z + 0.136, 1.337 * r, 0.524 * r, 1.215 * r, 0x708d35, Fx.grass, 8, 5, 0, i, 0.122);
  } else if (q.kind === "drum") {
    const c = [pink, green, 0x5892ed, gold, 0xcf608d][i % 5];
    k.post(x, 0.018, z, r, 0.613, c, Fx.paint, 21, r * 0.954);
    for (const y of [0.064, 0.577]) k.post(x, y, z, r * 1.014, 0.096, cream, Fx.lamp, 22);
    k.post(x, 0.664, z, r * 0.922, 0.046, dark, Fx.lacquer, 22);
    k.post(x, 0.706, z, r * 0.814, 0.056, c, Fx.lacquer, 22);
    k.oval(x, 0.77, z, 1.347 * r, 0.177, 1.347 * r, cream, Fx.porcelain, 16, 5);
    for (let j = 0; j < 9; j++) {
      const a = (j * PI * 2) / 9,
        b = a + PI / 9;
      for (const m of [a, a + (PI * 2) / 9])
        k.rod(
          [x + r * cos(m), 0.165, z + r * sin(m)],
          [x + 0.963 * r * cos(b), 0.592, z + 0.963 * r * sin(b)],
          0.039,
          gold,
          Fx.chrome,
        );
    }
  }
}
export function hole(s: Scenery, g: Green, id: number) {
  const ground = new Grounds(s, g.x, g.z, puttingLevel),
    [x, z] = g.cup;
  const color = id % 2 ? 0x409e53 : 0x3d9a5a;
  ground.draw((k) => {
    for (let i = 0; i < g.outline.length; i++) {
      const a = g.outline[i],
        b = g.outline[(i + 1) % g.outline.length];
      k.tri([0, 0, 0], [b[0], 0, b[1]], [a[0], 0, a[1]], color, Fx.fairway);
    }
    for (const [p, q, w, d] of g.sand) k.oval(p, 0.001, q, w * 2, 0.047, d * 2, 0xf4ce82, Fx.sand, 28, 6);
    k.post(x, -0.051, z, cupRadius + 0.119, 0.071, cream, Fx.lamp, 28);
    k.post(x, 0.012, z, cupRadius, 0.017, 0x0b1c24, Fx.rubber, 28);
    for (let j = 0; j < 9; j++) k.post(x, 0.019 + j * 0.416, z, 0.043, 0.421, j % 2 ? cream : pink, Fx.lacquer, 8);
    k.oval(x, 3.789, z, 0.191, 0.191, 0.191, gold, Fx.chrome);
    k.sheet(
      10,
      5,
      (u, v) => [x + 0.042 + 1.682 * u, 3.686 - v * (1 - u * 0.423) * 0.93 - 0.096 * u, 0.139 * sin(u * 5.396) + z],
      (u) => (u < 0.163 ? cream : g.color),
      Fx.flag,
    );
    k.post(g.tee[0], 0.003, g.tee[1], 0.595, 0.012, 0xf3fcee, Fx.paint, 24);
    k.post(g.tee[0], 0.013, g.tee[1], 0.532, 0.007, 0x1c7449, Fx.paint, 24);
    for (const d of [-1, 1]) k.flat(g.tee[0] + d * 0.694, 0.018, g.tee[1], 0.144, 0.549, cream, Fx.paint);
    for (let i = 0; i < g.rails.length; i++) barrier(k, g.rails[i], g, i);
  });
  for (const q of g.rails) {
    if (q.kind === "kerb") continue;
    const r = q.r * 0.93;
    if (q.kind === "rail") {
      const n = Math.ceil(Math.sqrt(q.l2) / 0.637);
      for (let j = 0; j <= n; j++) ground.solid(q.x + (q.dx * j) / n, q.z + (q.dz * j) / n, r * 2, r * 2, 0.4);
    } else {
      const h = q.kind === "tower" ? 6 : q.kind === "rock" ? 1.137 : 0.821;
      ground.solid(q.x, q.z, 1.83 * r, 1.51 * r, h);
      ground.solid(q.x, q.z, 1.51 * r, 1.83 * r, h);
    }
  }
  ground.solid(x, z, 0.101, 0.101, 3.611);
  for (let i = 0; i < 3; i++) ground.lamp(i === 1 ? -4.681 : 4.613, i * 11.291 - 11.291, 16.454, 0xffe7ac, 0.741);
  ground.finish(412);
  ground.draw((k) => attraction(k, g, id));
  s.flush(632);
}
export function puttingKit(s: Scenery) {
  const parent = new T.Group();
  s.view.scene.add(parent);
  const k = new Kit(),
    diam = ballRadius * 2;
  k.oval(0, 0, 0, diam, diam, diam, 0xfff9e5, Fx.dimple, 32, 23);
  const ball = s.view.mesh(k, parent);
  k.box(0, 0.159, 0, 0.763, 0.277, 0.221, dark, Fx.chrome);
  k.box(0, 0.157, -0.111, 0.671, 0.211, 0.044, cream, Fx.paint);
  for (const d of [-1, 1]) {
    k.oval(d * 0.342, 0.148, 0.136, 0.166, 0.263, 0.426, dark, Fx.chrome, 11, 7, 0, 0, 0, 0.528);
    k.box(d * 0.172, 0.299, 0, 0.026, 0.012, 0.19, cream);
  }
  k.box(0, 0.309, 0, 0.03, 0.012, 0.196, pink, Fx.lamp);
  k.rod([-0.314, 0.172, 0.04], [-1.012, 2.331, 0.133], 0.044, 0xe3e5e9, Fx.putter, 9, 0.032);
  k.rod([-0.978, 2.238, 0.128], [-1.231, 3.02, 0.165], 0.069, dark, Fx.grip, 12, 0.088);
  k.rod([-1.232, 3.012, 0.165], [-1.243, 3.047, 0.172], 0.087, pink, Fx.grip, 11);
  const club = s.view.mesh(k, parent);
  k.post(0, 0, 0, 0.113, 0.036, cream, Fx.lamp, 9, 0.124);
  const dots = new T.InstancedMesh(k.build(), s.view.material, 84);
  parent.add(dots);
  dots.frustumCulled = false;
  const matrix = new T.Matrix4();
  k.post(0, 0, 0, 0.261, 0.059, gold, Fx.lamp, 16, 0.243);
  const target = s.view.mesh(k, parent);
  const axes = new T.Vector3();
  const contact = new T.Quaternion();
  const from = new T.Vector2();
  let last = -1;
  return (sim: Simulation, t: number, photo: boolean) => {
    parent.visible = sim.golfing;
    if (!sim.golfing) return;
    const q = sim.golf,
      g = q.green,
      b = q.ball;
    parent.position.set(g.x, puttingLevel, g.z);
    ball.visible = q.phase !== "score" && q.phase !== "finish" && q.ballY > -0.327;
    ball.position.set(b.x, ballRadius + 0.012 + q.ballY, b.z);
    if (q.phase === "rolling") {
      const dx = b.x - from.x,
        dz = b.z - from.y,
        d = hypot(dx, dz);
      if (d > 0.0001 && d < 2.631) {
        axes.set(dz / d, 0, -dx / d);
        contact.setFromAxisAngle(axes, d / ballRadius);
        ball.quaternion.premultiply(contact);
      }
    }
    from.set(b.x, b.z);
    if (ball.visible) s.view.contacts.stamp(g.x + b.x, g.z + b.z, 0, 0.529, 0.532, 0.974, puttingLevel + 0.018);
    const yaw = q.yaw;
    club.visible = sim.seat !== 1 && (q.aiming || q.phase === "swing" || (q.phase === "rolling" && q.since < 0.151));
    const lift = 0.033 + q.power * 0.146;
    const stroke =
      q.phase === "swing" ? clamp(q.since / 0.103) : q.phase === "rolling" ? 1 + clamp(q.since / 0.145) : 0;
    const gap = 0.29 + (0.331 + 0.787 * q.power) * (1 - stroke);
    club.position.set(b.x - sin(yaw) * gap, lift * (1 - stroke) ** 2 + 0.048, b.z + cos(yaw) * gap);
    club.rotation.set(0.217 * gap, -yaw, 0, "YXZ");
    dots.visible = !photo && q.aiming;
    target.visible = dots.visible && q.phase === "charge";
    if (dots.visible) {
      const key = q.hole * 1000 + q.strokes * 10 + q.yaw + q.power * 100;
      if (last !== key || q.phase === "charge") {
        const line = q.preview();
        dots.count = Math.min(line.length, dots.instanceMatrix.count);
        for (let i = 0; i < dots.count; i++) {
          const [x, z] = line[i];
          matrix.makeTranslation(x, 0.057, z);
          dots.setMatrixAt(i, matrix);
        }
        dots.instanceMatrix.needsUpdate = true;
        const end = line.at(-1);
        if (end) target.position.set(end[0], 0.123, end[1]);
        last = key;
      }
      target.scale.setScalar(1 + 0.124 * sin(t * 9.344));
    } else last = -1;
  };
}
