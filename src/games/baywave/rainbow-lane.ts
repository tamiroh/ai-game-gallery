import * as T from "three";
import { Grounds } from "./grounds";
import { Fx, Kit, tone, type V } from "./kit";
import { height, TAU, dice } from "./map";
import { raisedLetters } from "./raised-letters";
import type { Scenery } from "./scenery";
const { PI, cos, sin } = Math;
const rose = 0xeb3457,
  amber = 0xffb322,
  jade = 0x1dc5a7,
  peach = 0xff6840,
  sky = 0x3984d9,
  plum = 0x8e6dd7;
const milk = 0xffe6b4,
  pine = 0x196060,
  dark = 0x203852,
  gold = 0xf8a541;
const inks = [rose, peach, amber, jade, sky, plum];
const x = -437.122,
  z = -522.342,
  step = 2.311;
type Hanger = { x: number; y: number; z: number; phase: number; scale: number };

function umbrella(color: number) {
  const k = new Kit();
  const p = (i: number, r: number): V => {
    const a = (i * TAU) / 10;
    const edge = Math.sin(i * PI) ** 2;
    return [r * sin(a), -0.141 - 0.403 * r * r + 0.069 * edge * r, r * cos(a)];
  };
  for (let j = 0; j < 10; j++) {
    const shade = tone(color, j % 2 ? 1 : 0.86);
    for (const i of [j, j + 0.5]) {
      const b = p(i, 0.557),
        c = p(i + 0.5, 0.557),
        mid = p(i, 0.973),
        end = p(i + 0.5, 0.973);
      const u = p(i, 1),
        v = p(i + 0.5, 1),
        tip = p(j, 0);
      k.tri(tip, c, b, shade, Fx.washi);
      k.tri(tip, b, c, shade, Fx.washi);
      k.quad(b, c, end, mid, shade, Fx.washi);
      k.quad(c, b, mid, end, shade, Fx.washi);
      k.quad(mid, end, v, u, milk, Fx.lamp);
      k.quad(end, mid, u, v, milk, Fx.lamp);
    }
    k.rod([0, -0.36, 0], p(j, 0.55), 0.013, milk, Fx.chrome, 4, 0.012, false);
    k.rod(p(j, 0.55), p(j, 1), 0.013, dark, Fx.chrome, 4, 0.011, false);
  }
  k.post(0, -1.174, 0, 0.026, 1.186, dark, Fx.chrome, 7);
  k.post(0, -0.42, 0, 0.049, 0.11, gold, Fx.chrome, 7);
  k.post(0, -0.14, 0, 0.039, 0.154, milk, Fx.paint, 7);
  k.oval(0, -0.211, 0, 0.186, 0.171, 0.187, 0xffd583, Fx.lamp);
  const handle = (i: number): V => [0.121 - 0.121 * cos((i * PI) / 8), -1.2 - 0.125 * sin((i * PI) / 8), 0];
  k.rod([0, -1.053, 0], handle(0), 0.045, 0x8e442f, Fx.woodgrain, 7);
  for (let j = 0; j < 8; j++) k.rod(handle(j), handle(j + 1), 0.044, 0x9d5133, Fx.woodgrain, 7, 0.044, false);
  k.oval(...handle(8), 0.108, 0.105, 0.104, gold, Fx.chrome, 8, 4);
  return k.build();
}
function arches(s: Scenery) {
  const g = new Grounds(s, x, z);
  let prev: V[] = [];
  for (const j of [-9, -3, 3, 9]) {
    const pz = step * j,
      base = height(x, z + pz);
    const pair: V[] = [];
    for (const dir of [-1, 1]) {
      const px = dir * 6.212;
      const a: V = [px, base + 6.512, pz];
      g.draw((k) => {
        k.post(px, base - 0.216, pz, 0.151, 6.721, pine, Fx.panel, 8, 0.104);
        k.post(px, base - 0.101, pz, 0.365, 0.857, 0xba6943, Fx.brick, 8, 0.308);
        k.post(px, base + 0.75, pz, 0.332, 0.164, milk, Fx.cutStone, 8, 0.262);
        k.post(px, base + 5.781, pz, 0.23, 0.147, gold, Fx.chrome, 8);
        k.post(px, base + 6.331, pz, 0.168, 0.192, dark, Fx.panel, 8, 0.216);
        k.oval(...a, 0.338, 0.436, 0.338, gold, Fx.lamp);
        k.rod([px, base + 4.212, pz], [px - dir * 1.306, base + 6.275, pz], 0.087, pine, Fx.panel, 6);
        k.rod([px, base + 3.861, pz], [px - dir * 0.942, base + 4.719, pz], 0.087, dark, Fx.chrome, 6);
        k.rod([px, base + 4.71, pz], [px - dir * 0.988, base + 4.71, pz], 0.055, dark, Fx.chrome, 6);
        k.post(px - dir * 0.941, base + 4.179, pz, 0.022, 0.553, dark, Fx.paint, 6);
        k.oval(px - dir * 0.941, base + 4.033, pz, 0.523, 0.597, 0.523, 0xffe79d, Fx.lamp, 8, 4);
        k.post(px - dir * 0.941, base + 4.266, pz, 0.331, 0.176, dark, Fx.panel, 8, 0.213);
        k.post(px - dir * 0.941, base + 3.725, pz, 0.208, 0.096, dark, Fx.panel, 8);
        if (prev.length) k.rod(prev[pair.length], a, 0.063, dark, Fx.paint, 6);
      });
      pair.push(a);
      g.solid(px, pz, 0.619, 0.621, 6.533, base - 0.063);
      g.lamp(px - dir, pz, 10.053, inks[(j + 13 + dir) % 6], 0.432);
    }
    g.draw((k) => {
      k.rod([-6.259, base + 6.263, pz], [6.259, base + 6.263, pz], 0.143, pine, Fx.panel);
      if (Math.abs(j) === 9)
        k.local(0, base, pz, j > 0 ? 0 : PI, () => {
          k.box(0, 6.139, 0.213, 11.272, 1.286, 0.291, pine, Fx.panel);
          for (const d of [-1, 1]) {
            k.box(0, 6.139 + 0.561 * d, 0.348, 11.381, 0.102, 0.184, gold, Fx.chrome);
            for (let i = 0; i < 3; i++)
              k.box(
                d * (4.447 + 0.362 * i),
                6.149,
                0.381,
                0.211,
                0.211,
                0.039,
                inks[i + (d > 0 ? 3 : 0)],
                Fx.lamp,
                0,
                0,
                PI / 4,
              );
          }
          raisedLetters(k, "RAINBOW LANE", 0, 6.139, 0.437, 0.676, milk, 1.036, Fx.lamp);
        });
    });
    prev = pair;
  }
  g.finish(526);
}
export function rainbowLane(s: Scenery) {
  arches(s);
  const rng = dice(3171),
    k = s.kit;
  const clouds = inks.map(() => [] as Hanger[]);
  for (let j = -8; j <= 8; j++) {
    const pz = z + j * step;
    const start = j < -3 ? -9 : j < 3 ? -3 : 3;
    const a = height(x, z + start * step),
      b = height(x, z + (start + 6) * step);
    const base = a + ((b - a) * (j - start)) / 6;
    const wire = (px: number): V => [x + px, base + 5.948 + 0.564 * (px / 6.212) ** 2, pz];
    let tip = wire(-6.212);
    for (let i = -2; i <= 2; i++) {
      const px = i * 2.177 + 0.141 * sin(j * 1.76) + 0.137 * (rng() - 0.5);
      const p = wire(px);
      k.rod(tip, p, 0.027, dark, Fx.paint, 5, 0.027, false);
      const ordinal = (j + 8) * 5 + (i + 2);
      const end = p[1] - 0.163 - 0.524 * rng();
      k.post(p[0], end - 0.034, p[2], 0.018, p[1] - end + 0.079, dark, Fx.chrome, 5);
      k.oval(p[0], p[1], p[2], 0.145, 0.146, 0.145, milk, Fx.lamp, 6, 3);
      const id = (18 + i * 2 + j + Math.round(rng() * 1.739)) % 6;
      clouds[id].push({ x: p[0], y: end, z: p[2], phase: rng() * TAU + ordinal, scale: 0.868 + 0.183 * rng() });
      tip = p;
    }
    k.rod(tip, wire(6.212), 0.027, dark, Fx.paint, 5, 0.027, false);
  }
  s.flush(273);
  const bunches = clouds.map((points, i) => {
    const mesh = new T.InstancedMesh(umbrella(inks[i]), s.view.material, points.length);
    mesh.boundingSphere = new T.Sphere(new T.Vector3(x, height(x, z) + 5, z), 22.6);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.layers.enable(1);
    s.view.scene.add(mesh);
    return { points, mesh };
  });
  const m = new T.Object3D();
  m.rotation.order = "ZXY";
  const center = new T.Vector3(x, height(x, z) + 4.755, z);
  return (time: number, wet: number) => {
    const d = s.view.camera.position.distanceToSquared(center);
    for (const { points, mesh } of bunches) {
      const idle = mesh.visible && d > 112 ** 2;
      mesh.visible = d < 326 ** 2;
      if (!mesh.visible || (idle && mesh.instanceMatrix.version > 0)) continue;
      for (let j = 0; j < points.length; j++) {
        const p = points[j],
          a = p.phase;
        const wind = 0.047 * sin(time * 1.87 + p.z * 0.27) + 0.062 * sin(time * 1.254 + p.x * 0.31 + p.z * 0.179);
        const swing = (0.074 + 0.066 * wet) * sin(time * 2.176 + a);
        m.position.set(p.x, p.y, p.z);
        m.rotation.set(
          -0.052 + wind * 0.54 + swing * 0.926,
          a + 0.103 * sin(time * 0.673 + a),
          0.078 + wind * (0.961 + wet) + swing * 0.411,
        );
        m.scale.setScalar(p.scale);
        m.updateMatrix();
        mesh.setMatrixAt(j, m.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
  };
}
