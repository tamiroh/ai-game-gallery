import * as T from "three";
import { type Grounds } from "./grounds";
import { Fx, Kit, tone, type V } from "./kit";
import { TAU } from "./map";

const { PI, sin, cos } = Math;
const jade = 0x13b694,
  sea = 0x20d5cb,
  teal = 0x197188,
  mint = 0x54efc1,
  marine = 0x237acb;
const gold = 0xf5ad39,
  amethyst = 0x793793,
  raspberry = 0xc62768,
  sun = 0xffc150,
  peach = 0xff8652;
const ink = 0x19304f,
  cream = 0xfff1ca,
  pine = 0x276151;
const yaw = -1.038,
  high = 6.414,
  center = -0.913;

function bloom(k: Kit) {
  for (let i = 0; i < 7; i++) {
    k.local(0, 0, 0, (i * TAU) / 7, () => {
      const petal = (u: number, v: number): V => {
        const a = u - 0.5;
        const t = 0.158 + 1.219 * v - 0.278 * a * a * v;
        return [
          sin(a * 2.322) * (0.111 + 0.607 * v) * sin(0.21 + 2.411 * v),
          -0.234 * v + 0.459 * v * v - 0.154 * sin(PI * v) + 0.361 * a * a + 0.101 * sin(3.641 * v + 5 * a),
          t * (1 - 0.424 * a * a),
        ];
      };
      k.sheet(9, 13, petal, (_, v) => tone(i % 2 ? 0xe63862 : 0xff5053, 0.741 + 0.471 * v), Fx.satin);
      for (let j = 0; j < 9; j++) k.rod(petal(j / 9, 1), petal((j + 1) / 9, 1), 0.019, peach, Fx.lamp, 5, 0.019, false);
      for (let j = 0; j < 8; j++)
        k.rod(petal(0.5, j / 8), petal(0.5, (j + 1) / 8), 0.021, raspberry, Fx.lacquer, 5, 0.019, false);
    });
  }
  for (let i = 0; i < 14; i++) {
    const a = (i * TAU) / 14,
      x = 0.323 * cos(a),
      z = 0.328 * sin(a),
      h = 0.239 + 0.071 * sin(2.934 * i);
    k.rod([x * 0.74, -0.033, z * 0.74], [x, h, z], 0.026, peach, Fx.lacquer, 6);
    k.oval(x, h, z, 0.091, 0.106, 0.099, sun, Fx.lamp, 7, 4);
  }
  k.oval(0, 0.03, 0, 0.572, 0.311, 0.572, gold, Fx.chrome, 14, 8);
}
function stem(k: Kit) {
  const path = new T.CatmullRomCurve3([
    new T.Vector3(0, 1.076, 0.28),
    new T.Vector3(-0.083, 2.623, 0.322),
    new T.Vector3(0.194, 3.508, 0.996),
    new T.Vector3(0, 4.621, 1.579),
    new T.Vector3(0, 5.337, 1.656),
    new T.Vector3(0, high - 0.336, center + 2.677),
  ]);
  k.tube(path, (t) => 0.216 - 0.117 * t, pine, Fx.chrome, 39, 10);
  k.rod([0, 1.327, -0.326], [0, high - 0.034, center], 0.149, teal, Fx.chrome, 9, 0.089);
  for (let i = 0; i < 10; i++) {
    const p = path.getPointAt(0.117 + 0.061 * i);
    k.local(p.x, p.y, p.z, PI * 0.763 * i, () => {
      const leaf = (u: number, v: number): V => [
        0.469 * (u - 0.5) * 2 * sin(PI * v),
        0.936 * v + 0.324 * sin(PI * v) + 0.326 * (u - 0.5) ** 2,
        1.947 * v,
      ];
      k.sheet(8, 14, leaf, (u, v) => tone(u > 0.5 ? pine : jade, 0.786 + 0.331 * v), Fx.lacquer);
      for (let j = 0; j < 14; j++)
        k.rod(leaf(0.5, j / 14), leaf(0.5, (j + 1) / 14), 0.024, mint, Fx.chrome, 5, 0.023, false);
    });
  }
  k.local(0, high - 0.383, center + 2.677, 0, () => bloom(k));
}
function throat(k: Kit) {
  k.oval(0, 0, 0, 1.292, 1.348, 2.519, jade, Fx.lacquer, 20, 13, -0.602);
  k.oval(0, 0.176, -0.078, 1.289, 1.007, 2.563, teal, Fx.facet, 20, 14, -0.597);
  k.oval(0, -0.102, 0.229, 1.151, 1.321, 2.177, mint, Fx.lacquer, 21, 13, -0.62);
  k.oval(0, 0.676, 0.792, 1.252, 1.271, 1.337, jade, Fx.lacquer, 22, 13, -0.133);
  k.oval(0, 0.927, 0.865, 1.226, 0.831, 1.184, sea, Fx.facet, 23, 12, -0.165);
  k.oval(0, 0.293, 1.093, 1.117, 1.101, 0.391, raspberry, Fx.satin, 20, 12, -0.368);
  for (let i = -3; i <= 3; i++) {
    for (let j = 0; j < 4; j++) {
      const t = 0.207 * i,
        y = 0.391 - 0.131 * j + 0.034 * i * i;
      k.oval(
        t * 0.661,
        y,
        1.31 - 0.044 * j - 0.014 * i * i,
        0.203,
        0.254,
        0.086,
        j % 2 ? 0xdc4a86 : 0xe7476b,
        Fx.facet,
        8,
        5,
        -0.369,
        t,
        0.074 * i,
      );
    }
  }
  for (const d of [-1, 1]) {
    k.local(0.484 * d, 0.793, 1.159, d * 0.932, () => {
      k.oval(-0.097 * d, 0, 0, 0.781, 0.289, 0.175, ink, Fx.lacquer, 16, 8, 0, 0, 0.263 * d);
      k.oval(-0.153 * d, -0.136, 0.029, 0.534, 0.122, 0.12, cream, Fx.porcelain, 12, 6, 0, 0, -0.148 * d);
      k.oval(0.045 * d, 0.013, 0.042, 0.282, 0.277, 0.166, gold, Fx.chrome, 13, 8);
      k.oval(0.047 * d, 0.017, 0.101, 0.224, 0.222, 0.152, 0x191a2d, Fx.lacquer, 10, 7);
      k.oval(0.018 * d, 0.063, 0.168, 0.051, 0.081, 0.041, cream, Fx.lamp, 7, 5);
    });
    k.oval(0.528 * d, -0.066, -0.022, 0.297, 0.629, 1.458, marine, Fx.lacquer, 14, 9, -0.472);
  }
  k.rod([0, 0.773, 1.202], [0, -0.112, 2.742], 0.159, ink, Fx.bronze, 13, 0.022);
  k.rod([0, 0.749, 1.214], [0, -0.117, 2.714], 0.112, gold, Fx.chrome, 12, 0.016);
  for (let i = -3; i <= 3; i++) {
    k.local(i * 0.084, -0.512, -0.814, -i * 0.106, () => {
      k.oval(
        0,
        -0.593,
        -0.831,
        0.327,
        0.149,
        2.532 - 0.142 * Math.abs(i),
        i % 2 ? marine : teal,
        Fx.facet,
        10,
        7,
        -0.646,
      );
      k.oval(
        0,
        -1.143 + 0.04 * Math.abs(i),
        -1.579 + 0.053 * Math.abs(i),
        0.193,
        0.096,
        0.423,
        i % 2 ? mint : gold,
        Fx.lamp,
        9,
        5,
        -0.646,
      );
    });
  }
}

function wing(k: Kit, d: number) {
  const leading: V = [3.253 * d, 0.321, -1.188];
  k.rod([0, 0, 0], [1.148 * d, 0.269, -0.216], 0.154, teal, Fx.chrome, 10, 0.109);
  k.rod([1.148 * d, 0.269, -0.216], leading, 0.106, mint, Fx.chrome, 10, 0.035);
  for (let j = 0; j < 11; j++) {
    const p = j / 10,
      h = 2.919 - 1.872 * p;
    const x0 = d * (0.337 + 0.638 * (1 - p)),
      z0 = -0.153 - 0.148 * p;
    const tip: V = [d * (h + 0.354 * (1 - p)), 0.314 - 0.681 * p, -1.24 - 0.664 * sin(2.33 * p)];
    const feather = (u: number, v: number): V => {
      const t = u - 0.5;
      const w = t * (0.061 + 0.439 * sin(v * PI * 0.978));
      return [
        x0 + (tip[0] - x0) * v + w * d * 0.517,
        0.139 + v * (tip[1] - 0.139) + 0.18 * sin(PI * v) + 0.127 * t * t,
        z0 + (tip[2] - z0) * v + w,
      ];
    };
    k.sheet(
      5,
      9,
      feather,
      (_, v) => (v > 0.859 ? mint : v > 0.753 ? ink : j % 3 === 1 ? marine : j % 3 === 0 ? jade : amethyst),
      Fx.facet,
    );
    for (let i = 0; i < 6; i++)
      k.rod(
        feather(0.5, i / 6),
        feather(0.5, (i + 1) / 6),
        0.015,
        j % 3 ? gold : mint,
        j % 3 ? Fx.chrome : Fx.lamp,
        4,
        0.012,
        false,
      );
    k.oval(...tip, 0.061, 0.06, 0.071, cream, Fx.lamp, 6, 4);
  }
  k.oval(0.773 * d, 0.191, -0.397, 1.607, 0.394, 0.793, sea, Fx.lacquer, 15, 9, 0, d * 0.508, 0);
  k.oval(0, 0, 0, 0.477, 0.47, 0.529, teal, Fx.chrome, 10, 7);
  k.rod([0, 0, -0.299], [0, 0, 0.333], 0.109, gold, Fx.chrome, 10);
}

export function hummingbird(g: Grounds) {
  g.draw((k) => {
    k.post(0, 1.056, 0, 1.876, 0.309, teal, Fx.marble, 24, 1.633);
    k.post(0, 1.356, 0, 1.794, 0.093, mint, Fx.lamp, 24);
    k.post(0, 1.431, 0, 1.764, 0.266, pine, Fx.marble, 24, 0.879);
    k.local(0, 0, 0, yaw, () => stem(k));
  });
  const v = g.s.view,
    root = new T.Group(),
    k = new Kit();
  root.name = "Hummingbird";
  root.position.set(g.x + center * sin(yaw), high, g.z + center * cos(yaw));
  v.scene.add(root);
  throat(k);
  v.mesh(k, root);
  const wings = [-1, 1].map((d) => {
    wing(k, d);
    const model = v.mesh(k, root);
    model.position.set(d * 0.548, 0.201, -0.044);
    return { d, model };
  });
  return (t: number) => {
    root.visible = root.position.distanceToSquared(v.camera.position) < 343 ** 2;
    if (!root.visible) return;
    const a = (t * TAU) / 8;
    const phase = 10 * a + 0.496 * sin(2 * a);
    root.rotation.set(-0.081 + 0.067 * cos(a), yaw + 0.063 * sin(2 * a), 0.016 * sin(phase), "YXZ");
    for (const { d, model } of wings) {
      const angle = 0.354 + 0.666 * sin(phase - 0.068 * d);
      model.rotation.set(-0.216 + 0.229 * cos(phase), d * (0.211 + 0.194 * cos(phase)), d * angle, "ZXY");
    }
  };
}
