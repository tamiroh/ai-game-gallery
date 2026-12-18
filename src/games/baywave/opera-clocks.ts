import * as T from "three";
import { Kit, Fx, tone, type V } from "./kit";
import { TAU } from "./map";
import { star } from "./funfair";
import type { Grounds } from "./grounds";

const { PI, sin, cos } = Math;
const y = 6.393;
const blue = 0x1c548e,
  night = 0x1d254f,
  azure = 0x76cfff,
  lemon = 0xffc654;
const gold = 0xf7a73a,
  wine = 0x882c27,
  scarlet = 0xe7462b,
  pearl = 0xffebca;

function dial(k: Kit, sun: boolean) {
  const dark = sun ? wine : night,
    lit = sun ? lemon : azure;
  k.rod([0, 0, -0.037], [0, 0, 0.299], 2.158, dark, Fx.marble, 48);
  k.rod([0, 0, 0.264], [0, 0, 0.418], 2.019, sun ? gold : blue, Fx.chrome, 48);
  k.rod([0, 0, 0.387], [0, 0, 0.471], 1.96, sun ? 0xffdd8c : 0x25255d, Fx.lacquer, 48);
  k.ring(0, 0, 0.462, 1.884, 0.036, lit, Fx.lamp, 48);
  k.ring(0, 0, 0.468, 1.06, 0.032, gold, Fx.chrome, 40);
  k.ring(0, 0, 0.469, 0.436, 0.033, lit, Fx.lamp, 28);
  for (let i = 0; i < 60; i++) {
    const a = (TAU * i) / 60;
    const p = (r: number, z = 0.509): V => [r * sin(a), r * cos(a), z];
    if (i % 5) {
      k.rod(p(1.724), p(1.809), 0.027, sun ? dark : pearl, Fx.lacquer, 6);
      continue;
    }
    const c = sun ? dark : pearl;
    const side = i % 15 === 0;
    k.rod(p(1.339), p(1.749), side ? 0.102 : 0.067, c, sun ? Fx.lacquer : Fx.lamp, 6, side ? 0.137 : 0.096);
    k.oval(...p(1.217), 0.117, 0.121, 0.08, side ? scarlet : gold, Fx.chrome, 8, 5);
    const dx = 0.183 * cos(a),
      dy = -0.183 * sin(a);
    for (const d of [-1, 1]) {
      const v = p(0.539);
      k.tri(p(0.173), p(0.954), [v[0] + dx * d, v[1] + dy * d, 0.553], sun ? gold : blue, Fx.facet);
      k.tri(p(0.954), p(0.173), [v[0] + dx * d, v[1] + dy * d, 0.553], sun ? gold : blue, Fx.facet);
    }
    k.oval(...p(2.091, 0.263), 0.19, 0.198, 0.182, lit, Fx.lamp, 8, 5);
  }
  k.rod([0, 0, 0.41], [0, 0, 0.954], 0.197, gold, Fx.chrome, 12, 0.176);
  k.oval(0, 0, 0.964, 0.231, 0.232, 0.118, sun ? scarlet : azure, Fx.lamp, 10, 6);
}

function rays(k: Kit) {
  for (let i = 0; i < 18; i++) {
    const r = i % 2 ? 3.644 : 4.092;
    const at = (u: number, v: number): V => {
      const offset = v * 0.657 + 0.42 * sin(PI * v);
      const a = (TAU * (i + 0.384 * u + offset)) / 18;
      const len = 2.113 + (r - 2.113) * v - 0.117 * u * u * v;
      return [len * sin(a), len * cos(a), 0.194 * sin(PI * u) * sin(PI * v)];
    };
    k.sheet(8, 16, at, (u, v) => tone(u < 0.5 ? gold : scarlet, 0.924 + 0.114 * cos(11 * v)), Fx.lacquer);
    for (const u of [0, 0.51, 1])
      for (let j = 0; j < 16; j++)
        k.rod(
          at(u, j / 16),
          at(u, (j + 1) / 16),
          u === 0 ? 0.041 : 0.023,
          u === 0 ? lemon : gold,
          u === 0 ? Fx.lamp : Fx.chrome,
          6,
          undefined,
          false,
        );
    k.oval(...at(0.494, 0.947), 0.243, 0.248, 0.265, i % 2 ? pearl : lemon, Fx.lamp, 9, 5);
  }
  k.ring(0, 0, 0, 2.186, 0.112, gold, Fx.chrome, 60);
  k.ring(0, 0, 0, 2.59, 0.051, wine, Fx.chrome, 60);
}

function crescent(k: Kit) {
  const curve = (u: number, v: number): V => {
    const a = (v - 0.5) * 4.123 + 0.227;
    const edge = 0.019 + sin(v * PI) ** 0.913;
    const r = 2.343 + edge * (0.073 + 1.452 * u);
    return [-r * cos(a), r * sin(a), 0.126];
  };
  for (const d of [-1, 1]) {
    const form = (u: number, v: number): V => {
      const [x, y] = curve(u, v);
      return [x, y, d * (0.048 + 0.381 * sin(u * PI) * sin(PI * v))];
    };
    k.sheet(11, 53, form, (u, v) => tone(u < 0.271 ? azure : 0x528ae8, 0.847 + 0.217 * cos(10 * v)), Fx.facet);
    for (let j = 0; j < 14; j++) {
      const [x, y, z] = form(0.469, (j + 0.5) / 14);
      k.oval(x, y, z, 0.131, 0.133, 0.109, j % 2 ? pearl : lemon, Fx.lamp, 8, 5);
    }
  }
  for (const u of [0, 1])
    for (let j = 0; j < 50; j++) {
      const edge = (i: number): V => {
        const [x, y] = curve(u, i / 50);
        return [x, y, 0];
      };
      k.rod(edge(j), edge(j + 1), 0.087, u ? azure : lemon, u ? Fx.lamp : Fx.chrome, 6, 0.087, false);
    }
  k.ring(0, 0, 0, 2.237, 0.116, gold, Fx.chrome, 55);
  k.ring(0, 0, 0, 3.363, 0.051, blue, Fx.lacquer, 67);
  for (let i = 0; i < 17; i++) {
    const a = (i - 8) * 0.129;
    k.rod(
      [2.181 * cos(a), 2.181 * sin(a), 0],
      [3.322 * cos(a + 0.29), 3.322 * sin(a + 0.29), 0],
      0.019,
      gold,
      Fx.chrome,
      6,
    );
  }
}

function pedestal(k: Kit, sun: boolean) {
  const c = sun ? wine : night,
    edge = sun ? scarlet : blue;
  k.post(0, 1.08, 0, 1.88, 0.273, c, Fx.marble, 28, 1.71);
  k.post(0, 1.327, 0, 1.657, 0.319, gold, Fx.chrome, 28, 1.487);
  k.post(0, 1.621, 0, 1.467, 0.326, edge, Fx.marble, 28, 1.278);
  for (const d of [-1, 1]) {
    k.post(0, 1.831, 0.809 * d, 0.272, 2.992, c, Fx.lacquer, 10, 0.139);
    for (let j = 0; j < 4; j++)
      k.post(
        0,
        2.226 + j * 0.448,
        0.809 * d,
        0.268 - 0.021 * j,
        0.12,
        j % 2 ? gold : lemon,
        j % 2 ? Fx.chrome : Fx.lamp,
        10,
      );
    k.rod([0, 4.468, 0.818 * d], [0, 4.649, 0.178 * d], 0.211, gold, Fx.chrome, 8);
    for (const s of [-1, 1]) {
      k.rod([0, 3.106, 0.81 * d], [0.813 * s, 4.597, 0.518 * d], 0.063, edge, Fx.chrome, 8);
      k.oval(0.813 * s, 4.597, 0.508 * d, 0.197, 0.201, 0.211, lemon, Fx.lamp, 8, 5);
    }
  }
}

function satellites(k: Kit, sun: boolean) {
  const r = sun ? 4.127 : 3.083;
  k.ring(0, 0, 0, r, 0.027, gold, Fx.chrome, 84);
  for (let j = 0; j < 12; j++) {
    const a = (j * PI) / 6;
    const x = r * sin(a),
      z = r * cos(a);
    if (sun) {
      k.oval(x, z, 0, 0.167, 0.17, 0.16, pearl, Fx.lamp, 8, 6);
    } else {
      k.local(x, z, 0, 0, () => {
        for (const angle of [0, PI]) {
          k.local(0, 0, 0, angle, () => {
            star(k, 0, 0, 0, j % 3 ? 0.263 : 0.528, j % 3 ? azure : lemon, Fx.lamp);
          });
        }
      });
    }
  }
}
export function operaClock(g: Grounds, sun: boolean) {
  g.draw((k) => {
    pedestal(k, sun);
    for (const a of [0, PI]) k.local(0, y, 0, a, () => dial(k, sun));
    if (!sun) k.local(0, y, 0, 0, () => crescent(k));
  });
  const k = new Kit(),
    v = g.s.view,
    root = new T.Group();
  root.name = sun ? "Sun" : "Moon";
  root.position.set(g.x, y, g.z);
  v.scene.add(root);
  const hands: { d: number; i: number; mesh: T.Mesh }[] = [];
  for (const d of [-1, 1])
    for (let i = 0; i < 2; i++) {
      const h = i === 0 ? 0.943 : 1.593,
        w = i === 0 ? 0.199 : 0.116;
      const z = d * (0.642 + i * 0.137);
      k.box(0, h * 0.373, z, w, h * 1.289, 0.091, sun ? night : gold, Fx.lacquer);
      k.oval(0, h, z, w * 1.17, w * 1.693, 0.098, sun ? wine : pearl, sun ? Fx.lacquer : Fx.lamp, 9, 6);
      k.oval(0, -h * 0.237, z, 0.256, 0.254, 0.093, sun ? wine : lemon, Fx.lacquer, 11, 7);
      hands.push({ d, i, mesh: v.mesh(k, root) });
    }
  satellites(k, sun);
  const orbit = v.mesh(k, root);
  orbit.position.z = sun ? 0.054 : 0.64;
  if (sun) rays(k);
  const flame = sun ? v.mesh(k, root) : null;
  return (time: number, hour: number) => {
    root.visible = root.position.distanceToSquared(v.camera.position) < 581 ** 2;
    if (!root.visible) return;
    for (const { d, i, mesh } of hands) mesh.rotation.z = (-d * hour * TAU) / (i ? 1 : 12);
    orbit.rotation.z = (TAU * time) / 32;
    if (flame) flame.rotation.z = (-TAU * time) / 64;
  };
}
