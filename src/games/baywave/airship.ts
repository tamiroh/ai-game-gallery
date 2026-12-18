import * as T from "three";
import { type Grounds } from "./grounds";
import { TAU, rotorAngle } from "./map";
import { Fx, Kit, type V } from "./kit";
import { auroraHull, auroraLug } from "./aurora-hull";

const { sin, cos, PI } = Math;
const gold = 0xe3a247,
  ink = 0x172b47,
  cyan = 0x237389,
  carmine = 0xb7313b;
const light = 0xffdc9c,
  opal = 0xc7ffef;
const height = 11.722,
  dial = 6.194,
  offset = 1.789;

function frame(k: Kit) {
  for (const d of [-1, 1]) {
    const x = d * 9.641;
    k.box(x, 17.354, 0, 0.292, 0.623, 65.514, ink, Fx.panel);
    for (const e of [-1, 1]) {
      k.box(x, 17.354 + e * 0.329, 0, 0.61, 0.111, 65.514, cyan, Fx.lacquer);
      k.rod([x, 17.292, e * 23.612], [x, 13.248, e * 32.353], 0.191, ink, Fx.paint, 8);
      k.rod([x, 17.292, e * 26.472], [x, 14.793, e * 32.353], 0.09, gold, Fx.chrome, 8);
      k.box(x, 16.089, e * 32.171, 0.983, 6.543, 0.624, ink, Fx.lacquer);
      const a: V = [x, 17.231, 2.261 * e];
      k.rod(a, auroraLug(k, x * 0.798, 0.181, e, height), 0.058, gold, Fx.chrome, 8);
      k.rod(a, auroraLug(k, x * 0.628, 0.057, e, height), 0.041, gold, Fx.chrome, 7);
      k.post(x, 16.541, a[2], 0.246, 0.48, gold, Fx.chrome, 12, 0.156);
      for (let j = 0; j < 5; j++) {
        const z = e * (8.677 + j * 4.931);
        k.post(x, 16.742, z, 0.327, 0.368, gold, Fx.chrome, 10, 0.193);
        k.oval(x, 16.573, z, 0.54, 0.633, 0.544, light, Fx.lamp, 12, 6);
      }
    }
  }
}
function watch(k: Kit) {
  k.rod([0, 0, -0.571], [0, 0, 0.166], 1.884, ink, Fx.lacquer, 48);
  k.rod([0, 0, 0.121], [0, 0, 0.247], 1.81, gold, Fx.chrome, 48);
  k.rod([0, 0, 0.225], [0, 0, 0.294], 1.692, cyan, Fx.lacquer, 48);
  k.rod([0, 0, 0.287], [0, 0, 0.314], 1.551, 0xffdf99, Fx.lamp, 48);
  for (let i = 0; i < 60; i++) {
    const angle = (i * TAU) / 60,
      major = i % 5 === 0;
    const p = (r: number): V => [r * sin(angle), r * cos(angle), 0.348];
    k.rod(p(1.456), p(major ? 1.172 : 1.377), major ? 0.061 : 0.021, ink, Fx.paint, 6);
    if (major) {
      k.oval(...p(1.047), 0.111, 0.111, 0.046, carmine, Fx.paint, 8, 4);
      k.oval(...p(1.633), 0.162, 0.121, 0.126, light, Fx.lamp, 8, 4);
    }
  }
  k.ring(0, 0, 0.322, 0.92, 0.019, 0xa96538, Fx.paint, 32);
  k.rod([0, 0, 0.321], [0, 0, 0.624], 0.17, gold, Fx.chrome, 12);
  k.oval(0, 0, 0.595, 0.237, 0.246, 0.187, carmine, Fx.lacquer, 12, 6);
}
function cabin(k: Kit) {
  k.oval(0, 5.832, 0, 11.461, 1.619, 3.116, ink, Fx.lacquer, 24, 13, 0, 0, 0, 0.584);
  k.oval(0, 5.959, 0, 11.62, 0.276, 3.211, gold, Fx.chrome, 24, 9, 0, 0, 0, 0.564);
  k.box(0, 6.774, 0, 10.37, 1.488, 2.746, 0x2d89ad, Fx.glass);
  k.oval(0, 7.571, 0, 11.811, 0.343, 3.37, carmine, Fx.lacquer, 24, 8, 0, 0, 0, 0.464);
  k.oval(0, 7.817, 0, 10.211, 0.672, 2.44, gold, Fx.bronze, 22, 8, 0, 0, 0, 0.561);
  for (const d of [-1, 1]) {
    k.local(0, dial, d * offset, d === 1 ? 0 : PI, () => watch(k));
    const z = d * 1.47;
    for (const e of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const x = e * (2.087 + i * 1.017);
        k.box(x, 6.768, z, 0.121, 1.573, 0.194, gold, Fx.chrome);
        if (i === 3) continue;
        k.box(x + 0.509 * e, 6.786, z, 0.837, 1.269, 0.131, i === 1 ? 0x9cdeed : light, Fx.lamp);
        k.box(x + 0.509 * e, 7.112, z + d * 0.072, 0.872, 0.061, 0.049, cyan, Fx.paint);
      }
      k.rod([e * 4.721, 7.693, z], auroraLug(k, e * 7.311, -0.111, d, height), 0.087, cyan, Fx.chrome, 6);
      k.rod([e * 4.356, 5.968, z], auroraLug(k, e * 8.361, -0.083, d, height), 0.037, gold, Fx.chrome, 6);
      k.rod([e * 1.479, 7.618, z], auroraLug(k, e * 3.71, -0.141, d, height), 0.056, cyan, Fx.chrome, 6);
      k.box(e * 5.187, 6.826, d * 0.744, 0.084, 1.244, 1.25, opal, Fx.lamp);
      k.box(e * 5.244, 6.826, 0, 0.152, 1.332, 0.118, ink);
    }
    k.oval(0, 4.144, 0.841 * d, 0.412, 0.314, 0.397, light, Fx.lamp, 12, 7);
    k.post(0, 4.246, 0.841 * d, 0.073, 0.923, gold, Fx.chrome, 8);
  }
}
function pod(k: Kit, d: number, e: number) {
  const x = 7.347 * d,
    z = 4.112 * e,
    y = 7.568;
  for (const q of [-1, 1]) {
    const u = x + q * 0.857;
    const lug = auroraLug(k, u, -0.071, e, height);
    const root: V = [d * 4.571 + q * 0.398, 5.88, 0.927 * e];
    k.oval(...root, 0.388, 0.352, 0.369, gold, Fx.chrome, 9, 6);
    k.rod(root, [u, y, z], 0.108, ink, Fx.lacquer, 8);
    k.rod(lug, [u, y, z], 0.083, cyan, Fx.lacquer, 7);
    k.rod(lug, [x - q * 0.637, y, z], 0.044, gold, Fx.chrome, 6);
  }
  k.oval(x, y, z, 3.48, 1.357, 1.365, carmine, Fx.lacquer, 20, 9, 0, 0, 0, 0.86);
  k.rod([x + 1.084 * d, y, z], [x + 1.678 * d, y, z], 0.564, ink, Fx.lacquer, 16, 0.369);
  for (let i = 0; i < 6; i++) {
    const a = (TAU * i) / 6;
    const h = y + 0.636 * sin(a),
      v = z + 0.636 * cos(a);
    k.rod([x - 0.891 * d, h, v], [x + 1.094 * d, h, v], 0.112, gold, Fx.chrome, 8);
    k.rod([x - 0.974 * d, h, v], [x - 0.478 * d, h, v], 0.122, light, Fx.lamp, 8);
  }
  for (const u of [-0.331, 0.619]) {
    k.rod([x + u, y, z], [x + u + 0.147, y, z], 0.741, cyan, Fx.paint, 20);
    k.rod([x + u + 0.138, y, z], [x + u + 0.181, y, z], 0.736, gold, Fx.chrome, 20);
  }
  k.rod([x + 1.577 * d, y, z], [x + 1.95 * d, y, z], 0.214, gold, Fx.chrome, 10);
  return [x + 1.947 * d, y, z] as const;
}

function screw() {
  const k = new Kit();
  k.oval(0, 0, 0, 0.679, 0.527, 0.527, gold, Fx.chrome, 13, 8);
  for (let j = 0; j < 4; j++)
    k.pitch(0, (PI * j) / 2, () => {
      k.rod([0, 0.137, 0], [0, 1.531, 0.183], 0.065, gold, Fx.chrome, 7, 0.043);
      k.oval(0, 0.919, 0.114, 0.108, 1.383, 0.403, ink, Fx.lacquer, 12, 9, 0.111, -0.331, 0, 0.724);
      k.oval(0, 1.414, 0.169, 0.138, 0.127, 0.346, light, Fx.lamp, 10, 5, 0.111, -0.331, 0, 0.449);
      k.oval(0, 1.239, 0.147, 0.133, 0.169, 0.389, carmine, Fx.lacquer, 10, 5, 0.111, -0.331, 0, 0.477);
    });
  return k.build();
}

export function stationAirship(g: Grounds) {
  const { view } = g.s;
  const prop = screw(),
    rotors: T.Mesh[] = [],
    dials: T.Mesh[] = [];
  const work = new Kit();
  for (const flag of [0, 1]) {
    const h = flag ? 1.156 : 0.772,
      c = flag ? ink : carmine;
    work.box(0, h * 0.4, 0.462 + 0.093 * flag, 0.126 - 0.045 * flag, 1.236 * h, 0.061, c, Fx.paint);
    work.oval(0, h, 0.462 + 0.093 * flag, 0.166 - 0.042 * flag, 0.337, 0.073, c, Fx.paint, 8, 6);
    const geom = work.build();
    for (const side of [-1, 1]) {
      const arm = new T.Mesh(geom, view.material);
      arm.position.set(g.x, dial, g.z + side * offset);
      arm.rotation.order = "YXZ";
      arm.rotation.y = side < 0 ? PI : 0;
      view.scene.add(arm);
      dials.push(arm);
    }
  }
  g.draw((k) => {
    frame(k);
    k.local(0, height, 0, 0, () => auroraHull(k));
    cabin(k);
    for (const d of [-1, 1])
      for (const e of [-1, 1]) {
        const [x, y, z] = pod(k, d, e);
        const m = new T.Mesh(prop, view.material);
        m.position.set(g.x + x, y, g.z + z);
        m.layers.enable(1);
        view.scene.add(m);
        rotors.push(m);
      }
  });
  g.solid(0, 0, 28.471, 9.22, 8.682, 7.75);
  g.solid(0, 0, 11.764, 4.269, 3.672, 4.208);
  return (clock: number, t: number) => {
    const active = view.camera.position.distanceToSquared(dials[0].position) < 326 ** 2;
    for (let i = 0; i < 4; i++) {
      dials[i].visible = rotors[i].visible = active;
      if (!active) continue;
      dials[i].rotation.z = (-TAU * clock) / (i < 2 ? 12 : 1);
      rotors[i].rotation.x = rotorAngle(t, i);
    }
  };
}
