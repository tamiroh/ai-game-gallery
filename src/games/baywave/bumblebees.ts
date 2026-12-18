import { mobileRadius, mobilePhase } from "./square-sites";
import type { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { TAU } from "./map";

const { sin, cos, PI } = Math;
const honey = 0xffb21c,
  wax = 0xf28c28,
  bark = 0x442638,
  dark = 0x211d32,
  gold = 0xf2a142,
  pearl = 0xffe7a5;
const turquoise = 0x258d8c,
  mint = 0xadf5d1;
const eye = (k: Kit, d: number) => {
  k.oval(0.708, -0.042, 0.161 * d, 0.101, 0.141, 0.094, dark, Fx.lacquer, 11, 7, -0.073, 0.519 * d, 0.096);
  k.oval(0.742, -0.006, 0.187 * d, 0.036, 0.052, 0.033, pearl, Fx.lamp, 7, 5);
  k.oval(0.66, -0.153, 0.212 * d, 0.119, 0.071, 0.062, 0xe56541, Fx.paint, 8, 4, 0.128, 0.773 * d);
};
function bee(k: Kit, c: number) {
  const pos = (u: number, a: number): V => [
    -0.239 - 0.592 * cos(PI * u),
    0.404 * sin(PI * u) * sin(a),
    0.414 * sin(PI * u) * cos(a),
  ];
  for (let i = 0; i < 7; i++) {
    k.sheet(
      17,
      4,
      (u, t) => pos((i + t) / 7, u * TAU),
      () => (i % 2 ? honey : bark),
      i % 2 ? Fx.lacquer : Fx.paint,
      2,
    );
  }
  k.rod([-0.973, -0.049, 0], [-0.753, 0, 0], 0.018, gold, Fx.chrome, 9, 0.133);
  k.oval(0.366, 0, 0, 0.769, 0.786, 0.804, honey, Fx.lacquer, 18, 11);
  k.rod([0.097, 0.008, 0], [0.193, 0.008, 0], 0.36, c, Fx.satin, 19, 0.336);
  k.oval(0.705, -0.182, 0, 0.061, 0.053, 0.097, bark, Fx.paint, 9, 4);
  for (const d of [-1, 1]) {
    eye(k, d);
    k.rod([0.52, 0.257, 0.121 * d], [0.681, 0.538, 0.298 * d], 0.031, bark, Fx.paint, 7, 0.024);
    k.oval(0.687, 0.549, 0.312 * d, 0.134, 0.132, 0.132, c, Fx.lacquer, 9, 6);
    for (let j = 0; j < 3; j++) {
      const x = 0.127 - j * 0.239;
      const knee: V = [x - 0.078, -0.316, 0.311 * d];
      k.rod([x, -0.161, 0.154 * d], knee, 0.034, bark, Fx.paint, 5);
      k.rod(knee, [x - 0.206, -0.472, 0.253 * d], 0.027, bark, Fx.paint, 6);
      k.oval(x - 0.226, -0.474, 0.253 * d, 0.181, 0.093, 0.096, dark, Fx.paint, 8, 4, 0, 0, 0.199);
    }
  }
  k.oval(0.258, 0.316, 0, 0.579, 0.116, 0.556, c, Fx.lacquer, 12, 5, -0.087, 0, 0.143);
  k.oval(0.277, 0.393, -0.01, 0.423, 0.281, 0.423, c, Fx.paint, 12, 6);
  k.oval(0.233, 0.527, 0, 0.118, 0.098, 0.116, gold, Fx.chrome, 7, 5);
}
function wing(k: Kit, d: number) {
  for (let l = 0; l < 2; l++) {
    const len = l ? 0.711 : 1.193;
    const p = (t: number, s: number): V => {
      const h = 0.5 + 0.5 * cos(t);
      return [-(l ? 0.719 : 0.313) * h + s * 0.264 * (l ? 0.61 : 1) * sin(t), 0.113 * h, d * len * h];
    };
    k.sheet(
      21,
      4,
      (u, v) => p(u * PI, 2 * v - 1),
      (u, v) => (u + v * 0.3 > 0.81 ? turquoise : mint),
      Fx.facet,
    );
    for (let j = 0; j < 20; j++) {
      const a = (TAU * j) / 20,
        b = (TAU * (j + 1)) / 20;
      k.rod(p(a, 1), p(b, 1), 0.019, gold, Fx.chrome, 5, 0.021, false);
      if (j === 0 || j === 3 || j === 16) k.rod(p(a, 1), [0, 0, 0], 0.015, pearl, Fx.lamp, 4, 0.015, false);
    }
  }
}
function hive(k: Kit) {
  k.post(0, 6.126, 0, 0.087, 2.935, turquoise, Fx.chrome);
  k.oval(0, 7.674, 0, 0.941, 0.943, 0.912, turquoise, Fx.facet, 12, 7);
  for (let j = 0; j < 7; j++) {
    const w = 1.976 - 0.088 * (j - 3) ** 2;
    k.oval(0, 5.227 + j * 0.242, 0, w, 0.46, w, j % 2 ? honey : wax, Fx.washi, 24, 7);
  }
  k.post(0, 4.921, 0, 0.346, 0.181, gold, Fx.chrome, 14, 0.541);
  k.oval(0, 4.893, 0, 0.423, 0.437, 0.423, pearl, Fx.lamp, 12, 7);
  for (let j = 0; j < 4; j++) {
    k.local(0, 5.686, 0, (j * PI) / 2, () => {
      k.oval(0, 0, 0.942, 0.537, 0.483, 0.154, bark, Fx.paint, 13, 7);
      k.ring(0, 0, 1.024, 0.248, 0.033, gold, Fx.chrome, 18);
      k.oval(0, 0, 1.025, 0.217, 0.217, 0.111, pearl, Fx.lamp, 9, 5);
    });
  }
}
export function bumblebees(g: Grounds) {
  const k = new Kit();
  const view = g.s.view;
  const span = mobileRadius;
  k.post(0, 6.908, 0, 0.384, 0.279, turquoise, Fx.lacquer, 16, 0.289);
  k.post(0, 7.085, 0, 0.339, 0.104, pearl, Fx.lamp, 16);
  const dyes = [0xc92a50, 0x178681, 0x57469a];
  for (let j = 0; j < 3; j++)
    k.local(0, 0, 0, (TAU * j) / 3, () => {
      k.rod([0, 7.064, 0], [0, 6.773, span], 0.049, gold, Fx.chrome, 8, 0.039);
      k.rod([0, 6.409, 0.321], [0, 6.773, span], 0.043, turquoise, Fx.paint, 7);
      k.oval(0, 6.791, span, 0.227, 0.229, 0.237, dyes[j], Fx.chrome, 9, 6);
      k.oval(0, 6.558, span, 0.139, 0.212, 0.153, pearl, Fx.lamp, 9, 5);
      for (let u = 0; u < 6; u++) {
        const f = (u + 0.5) / 6;
        k.post(0, 6.386 + 0.396 * f, span * 0.105 + span * f * 0.806, 0.024, 0.635 - 0.563 * f, gold, Fx.chrome, 5);
      }
    });
  const rotor = view.mesh(k);
  rotor.position.set(g.x, 0, g.z);
  rotor.name = "Honey mobile";
  const swarm = dyes.map((c, j) => {
    const yaw = (TAU * j) / 3;
    bee(k, c);
    const body = view.mesh(k, rotor);
    body.name = "Clockwork bee";
    body.position.set(span * sin(yaw), 4.277, span * cos(yaw));
    const wings = [-1, 1].map((d) => {
      wing(k, d);
      const winglet = view.mesh(k, body);
      winglet.position.set(-0.097, 0.214, d * 0.192);
      winglet.name = "Opal wing";
      return winglet;
    });
    k.post(0, -1, 0, 0.016, 1, gold, Fx.chrome, 6);
    const wire = view.mesh(k, rotor);
    wire.position.set(body.position.x, 6.762, body.position.z);
    return { yaw, body, wings, wire };
  });
  g.draw(hive);
  g.lamp(0, 0, 8.263, 0xffd08a, 0.428);
  return (t: number) => {
    rotor.visible = view.camera.position.distanceToSquared(rotor.position) < 115 ** 2;
    if (!rotor.visible) return;
    rotor.rotation.y = mobilePhase(t);
    for (const { yaw, body, wings, wire } of swarm) {
      const a = (t * TAU) / 4 + yaw;
      body.position.y = 4.202 + 0.426 * sin(a) + 0.117 * cos(a * 3);
      body.rotation.set(0.118 * sin(a), yaw + 0.124 * cos(2 * a), -0.247 + 0.141 * cos(a), "YXZ");
      wire.scale.y = 6.707 - body.position.y;
      const flap = 0.39 + 0.591 * sin(a * 7);
      wings[0].rotation.x = flap;
      wings[1].rotation.x = -flap;
    }
  };
}
