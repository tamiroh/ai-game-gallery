import * as T from "three";
import { Grounds } from "./grounds";
import type { Scenery } from "./scenery";
import { Kit, Fx, type V } from "./kit";
import { colors } from "./pelican-rail";
import { mascot, pelicanWing } from "./pelican-sign";
import { star } from "./postcard";
import { pelicanPool as pool } from "./coast-walk";
import { TAU } from "./map";

const { teal, lagoon, navy, cream, coral, gold, lemon, copper, white } = colors;
const sky = 0x92fcff,
  sea = 0x1396bb,
  foam = 0xccfcff;
const { PI, sin, cos } = Math;
const rim = 4.674,
  water = 0.721;
function mosaic(k: Kit) {
  k.post(0, 0.013, 0, 5.483, 0.041, 0xe8ad72, Fx.tile, 60);
  k.post(0, 0.039, 0, 5.174, 0.041, cream, Fx.marble, 60);
  k.post(0, 0.066, 0, rim + 0.223, 0.163, navy, Fx.marble, 60);
  k.post(0, 0.197, 0, rim, 0.403, teal, Fx.lacquer, 60);
  k.post(0, 0.554, 0, rim + 0.047, 0.131, lemon, Fx.lamp, 60);
  k.post(0, 0.607, 0, rim + 0.146, 0.118, cream, Fx.marble, 60);
  k.post(0, 0.714, 0, rim + 0.123, 0.033, lagoon, Fx.lacquer, 60);
  k.post(0, 0.707, 0, rim - 0.286, water - 0.707 + 0.039, sea, Fx.pool, 60);
  for (let j = 0; j < 60; j++) {
    k.local(0, 0, 0, (j * TAU) / 60, () => {
      k.box(0, 0.717, rim - 0.049, 0.469, 0.107, 0.372, j % 3 === 1 ? teal : cream, Fx.marble);
      if (j % 5 === 0) {
        k.rod([0, 0.393, rim - 0.051], [0, 0.393, rim + 0.082], 0.236, copper, Fx.chrome, 12);
        k.rod([0, 0.393, rim + 0.059], [0, 0.393, rim + 0.091], 0.196, navy, Fx.lacquer, 12);
        star(k, 0, 0.39, rim + 0.111, 0.159, lemon, Fx.lamp, 5);
        k.post(0, 0.755, 4.136, 0.161, 0.171, copper, Fx.chrome, 10, 0.1);
        k.oval(0, 0.79, 1.653, 0.763, 0.132, 0.678, foam, Fx.whitewater, 9, 5);
      } else k.box(0, 0.396, rim, 0.208, 0.151, 0.081, j % 2 ? coral : gold, Fx.porcelain, 0, 0, 0.208);
    });
  }
  k.post(0, 0.702, 0, 1.187, 0.311, navy, Fx.lacquer, 23, 0.956);
  k.post(0, 0.889, 0, 1.147, 0.116, sky, Fx.lamp, 23);
  k.post(0, 1.001, 0, 1.094, 1.191, teal, Fx.lacquer, 23, 0.537);
  for (let j = 0; j < 8; j++)
    k.local(0, 0, 0, (j * TAU) / 8, () => {
      k.rod([0, 1.102, 1.052], [0, 2.083, 0.581], 0.054, gold, Fx.chrome, 7);
    });
  k.post(0, 2.061, 0, 0.871, 0.225, copper, Fx.chrome, 20, 0.898);
  k.post(0, 2.281, 0, 0.859, 0.083, cream, Fx.lamp, 20);
}
function spout(k: Kit) {
  const p = (t: number): V => [0.167 * sin(PI * t), 0.137 * (1 - t) + 4 * t * (1 - t), 4.128 - 2.483 * t];
  for (let i = 0; i < 14; i++) {
    k.rod(p(i / 14), p((i + 1) / 14), 0.047 + 0.002 * i, foam, Fx.spring, 7, 0.049 + 0.002 * i, false);
    if (i % 3 === 1) {
      const [x, y, z] = p((i + 0.348) / 14);
      k.oval(x - 0.093, y - 0.042, z, 0.052, 0.067, 0.084, sky, Fx.spring, 7, 4);
    }
  }
}

function crown(k: Kit) {
  k.post(0, 2.293, 0, 0.847, 0.382, lagoon, Fx.lacquer, 20, 0.556);
  k.post(0, 2.666, 0, 0.658, 0.102, gold, Fx.chrome, 20);
  k.post(0, 2.742, 0, 0.37, 1.615, navy, Fx.lacquer, 13, 0.242);
  k.post(0, 3.739, 0, 0.361, 0.126, lemon, Fx.lamp, 13);
  k.post(0, 4.128, 0, 0.357, 0.291, copper, Fx.chrome, 13, 0.522);
  k.oval(0, 4.743, 0, 1.151, 1.153, 1.141, coral, Fx.lacquer, 19, 11);
  for (let j = 0; j < 4; j++) {
    k.local(0, 4.751, 0, (PI / 2) * j, () => {
      k.rod([0, 0, 0.384], [0, 0, 0.566], 0.395, navy, Fx.lacquer, 15);
      star(k, 0, 0, 0.593, 0.352, lemon, Fx.lamp, 5);
    });
  }
  k.post(0, 5.246, 0, 0.196, 0.281, gold, Fx.chrome, 10, 0.058);
  k.oval(0, 5.494, 0, 0.264, 0.359, 0.264, white, Fx.lamp, 10, 5);
}
function spin(g: Grounds) {
  const k = new Kit();
  const root = new T.Group();
  g.s.view.scene.add(root);
  root.position.set(g.x, 0, g.z);
  crown(k);
  for (let i = 0; i < 3; i++)
    k.local(0, 0, 0, (TAU / 3) * i, () => {
      k.rod([0, 2.488, 0.664], [0, 3.164, 2.578], 0.118, copper, Fx.chrome, 9);
      k.rod([0, 2.354, 0.472], [0, 2.955, 1.993], 0.14, teal, Fx.lacquer, 8);
      k.rod([0, 3.173, 0], [0, 3.141, 2.588], 0.081, navy, Fx.lacquer, 8);
      k.post(0, 3.076, 2.565, 0.176, 0.292, gold, Fx.chrome, 12, 0.281);
      k.post(0, 3.211, 2.565, 0.281, 0.082, sky, Fx.lamp, 12);
    });
  g.s.view.mesh(k, root);
  const birds = [coral, lagoon, gold].map((c, i) => {
    const yaw = (i * TAU) / 3;
    mascot(k, c, false);
    const bird = g.s.view.mesh(k, root);
    bird.rotation.order = "YXZ";
    bird.rotation.y = yaw - PI / 2;
    bird.position.set(2.565 * sin(yaw), 3.304, 2.565 * cos(yaw));
    bird.scale.setScalar(0.806);
    return {
      bird,
      wings: [-1, 1].map((d) => {
        pelicanWing(k, d);
        const wing = g.s.view.mesh(k, bird);
        wing.position.set(0.371 * d, 0.693, -0.218);
        return wing;
      }),
    };
  });
  const jets = Array.from({ length: 3 }, (_, n) => {
    for (let i = 0; i < 4; i++) k.local(0, 0, 0, i * PI * 0.5 + (TAU * n) / 12, () => spout(k));
    const jet = g.s.view.mesh(k);
    jet.position.set(g.x, water, g.z);
    return jet;
  });
  return (t: number) => {
    const eye = g.s.view.camera.position;
    const r = (eye.x - g.x) ** 2 + (eye.z - g.z) ** 2;
    root.visible = r < 316 ** 2;
    for (const jet of jets) jet.visible = r < 158 ** 2;
    if (!root.visible) return;
    root.rotation.y = (t * TAU) / 18.616;
    for (let i = 0; i < 3; i++) {
      const { bird, wings } = birds[i];
      const phase = t * 2.949 + i * 2.134;
      bird.rotation.x = 0.072 * sin(phase - 0.736);
      bird.rotation.z = 0.081 + 0.068 * sin(0.624 * phase);
      wings[1].rotation.z = 0.105 + 0.297 * sin(phase);
      wings[0].rotation.z = -wings[1].rotation.z;
      jets[i].scale.y = 0.892 + 1.532 * (0.5 + 0.5 * sin(1.863 * t - (i * TAU) / 3)) ** 2;
    }
  };
}
export function pelicanFountain(s: Scenery) {
  const g = new Grounds(s, pool.x, pool.z);
  g.draw(mosaic);
  const count = 17;
  for (let j = 0; j < count; j++) {
    const z = rim * (((j + 0.5) * 2) / count - 1);
    g.solid(0, z, 2 * Math.sqrt(rim * rim - z * z), (2 * rim) / count, 0.816);
  }
  g.solid(0, 0, 2.22, 2.23, 5.565);
  for (let j = 0; j < 6; j++) {
    const a = (TAU * j) / 6;
    g.lamp(rim * sin(a), rim * cos(a), 7.612, j % 2 ? 0xffc467 : 0x4ddcfe, 0.437);
  }
  g.finish(524);
  return spin(g);
}
