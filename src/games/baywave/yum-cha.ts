import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import { smooth, TAU } from "./map";
import { teaCourt, teaService } from "./square-sites";
import type { Grounds } from "./grounds";
import type { Vapour } from "./steam";

const { sin, cos, PI } = Math;
const tea = 0xc67315,
  pearl = 0xffe5bf,
  cinnabar = 0xe33c2a;
const wood = 0x863f2d,
  pine = 0x125c51,
  jade = 0x209975,
  ink = 0x243a50,
  brass = 0xebad47;
const x = -0.391,
  y = 1.229,
  z = 0.926,
  cx = 0.061,
  cy = 0.927,
  r = 0.092;
const tipX = 0.346,
  tipY = 0.15;

function motif(k: Kit, r: number, h: number, c: number, amount: number) {
  for (let i = 0; i < amount; i++) {
    k.local(0, h, 0, (i * TAU) / amount, () => {
      const size = r * 0.119;
      for (let j = 0; j < 5; j++) {
        const a = (j * TAU) / 5;
        k.oval(size * cos(a), size * sin(a), r, size * 1.871, size * 1.133, 0.008, c, Fx.porcelain, 8, 5, 0, 0, a);
      }
      k.oval(0, 0, r + 0.003, size * 0.911, size * 0.914, 0.008, brass, Fx.chrome, 7, 4);
    });
  }
}
function teapot(k: Kit) {
  k.oval(0, 0, 0, 0.34, 0.231, 0.314, pine, Fx.lacquer, 30, 18, 0, 0, 0, 0.849);
  k.post(0, -0.113, 0, 0.099, 0.026, brass, Fx.chrome, 24, 0.133);
  k.post(0, 0.087, 0, 0.118, 0.017, brass, Fx.chrome, 24);
  k.post(0, 0.1, 0, 0.131, 0.029, jade, Fx.lacquer, 24, 0.074);
  k.post(0, 0.121, 0, 0.047, 0.025, pine, Fx.lacquer, 13, 0.022);
  k.oval(0, 0.157, 0, 0.064, 0.059, 0.065, brass, Fx.chrome, 12, 8);
  const spout = new T.CatmullRomCurve3([
    new T.Vector3(0.133, -0.036, 0),
    new T.Vector3(0.241, 0.029, 0),
    new T.Vector3(0.269, 0.114, 0),
    new T.Vector3(tipX, tipY, 0),
  ]);
  k.tube(spout, (t) => 0.021 + 0.051 * (1 - t) ** 1.75, pine, Fx.lacquer, 25, 10);
  k.rod([0.333, 0.147, 0], [tipX, 0.15, 0], 0.024, brass, Fx.chrome, 12, 0.025);
  k.rod([tipX, 0.15, 0], [tipX + 0.001, 0.15, 0], 0.017, ink, Fx.lacquer, 12);
  const grip = (t: number): V => [-0.141 - 0.109 * sin(PI * t), 0.023 - 0.091 * cos(PI * t), 0];
  for (let j = 0; j < 18; j++)
    k.rod(grip(j / 18), grip((j + 1) / 18), 0.021, j % 3 ? jade : brass, Fx.lacquer, 10, 0.021, false);
  for (const d of [-1, 1]) {
    k.rod([0, 0, 0.126 * d], [0, 0, 0.189 * d], 0.035, brass, Fx.chrome, 13);
    k.rod([0, 0, 0.182 * d], [0, 0, 0.228 * d], 0.023, pine, Fx.lacquer, 12);
    k.oval(0, 0, 0.233 * d, 0.063, 0.064, 0.034, brass, Fx.chrome, 12, 9);
    k.local(0.074 * d, 0, 0.141, -0.034 + 0.413 * d, () => motifPetals(k));
  }
}
function motifPetals(k: Kit) {
  for (let j = 0; j < 6; j++) {
    const a = (TAU * j) / 6;
    k.oval(0.02 * sin(a), 0.022 * cos(a), 0.006, 0.02, 0.038, 0.009, pearl, Fx.porcelain, 8, 5, -0.091, 0.062, -a);
  }
  k.oval(0, 0, 0.011, 0.017, 0.018, 0.008, brass, Fx.chrome, 9, 5);
}
function stand(k: Kit) {
  k.post(x, 0.903, z, 0.204, 0.021, wood, Fx.woodgrain, 22);
  k.post(x, 0.922, z, 0.169, 0.029, brass, Fx.chrome, 24, 0.137);
  for (const d of [-1, 1]) {
    const v = z + 0.198 * d;
    k.rod([x, 0.932, z + d * 0.127], [x, 0.977, v], 0.026, brass, Fx.chrome, 8);
    k.post(x, 0.972, v, 0.016, y - 0.952, brass, Fx.chrome, 10);
    k.post(x, 1.157, v, 0.023, 0.054, wood, Fx.lacquer, 9);
    k.oval(x, y, v, 0.088, 0.093, 0.033, wood, Fx.lacquer, 13, 8);
  }
  k.post(cx, 0.901, z, 0.148, 0.019, jade, Fx.lacquer, 20);
  k.post(cx, 0.916, z, 0.149, 0.008, brass, Fx.chrome, 24);
  k.post(cx, 0.922, z, 0.132, 0.007, ink, Fx.porcelain, 24);
}
function vessel(k: Kit) {
  k.post(0, 0, 0, 0.064, 0.016, pine, Fx.porcelain, 18);
  k.post(0, 0.011, 0, 0.065, 0.011, brass, Fx.chrome, 18);
  const p = (a: number, b: number): V => [
    r * sin(a) * (0.641 + 0.36 * b),
    0.018 + 0.106 * b,
    r * cos(a) * (0.641 + 0.36 * b),
  ];
  k.sheet(
    36,
    4,
    (u, v) => p(u * TAU, v),
    () => pearl,
    Fx.porcelain,
  );
  k.post(0, 0.021, 0, 0.061, 0.005, pearl, Fx.porcelain, 28);
  const ring = (t: number, c: number, d = 0.003) => {
    for (let i = 0; i < 32; i++)
      k.rod(p(((i - 0.034) * TAU) / 32, t), p(((i + 1.034) * TAU) / 32, t), d, c, Fx.chrome, 8, d, false);
  };
  ring(0.233, pine);
  ring(0.813, pine);
  ring(1, brass, 0.005);
  motif(k, 0.077, 0.071, cinnabar, 10);
}

function grip(k: Kit) {
  const skin = 0xffb678,
    shade = 0xf29a62;
  k.oval(0.143, 0.067, 0.026, 0.111, 0.143, 0.164, skin, Fx.paint, 14, 9, 0.137, -0.114, 0.136);
  k.rod([0.111, 0.093, 0.061], [0.087, 0.086, 0.093], 0.031, skin, Fx.paint, 8, 0.026);
  k.oval(0.067, 0.089, 0.098, 0.083, 0.044, 0.043, skin, Fx.paint, 11, 6, 0, -0.062, -0.109);
  k.oval(0.052, 0.091, 0.117, 0.031, 0.028, 0.008, 0xffd3a7, Fx.paint, 8, 4);
  for (let i = 0; i < 4; i++) {
    const y = 0.11 - 0.028 * i,
      z = -0.044 + 0.002 * i;
    const a: V = [0.144, y, z],
      b: V = [0.086, y - 0.014, z - 0.049],
      end: V = [0.026 + 0.007 * i, y - 0.014, z - 0.059 + 0.007 * i];
    k.rod(a, b, 0.019, skin, Fx.paint, 7, 0.017);
    k.oval(...b, 0.035, 0.037, 0.039, shade, Fx.paint, 7, 5);
    k.rod(b, end, 0.017, skin, Fx.paint, 8, 0.014);
    k.oval(...end, 0.029, 0.029, 0.032, skin, Fx.paint, 7, 5);
  }
  const p = (u: number): V => [0.131 + 0.281 * u, 0.059 - 0.23 * u, 0.083 + 0.345 * u];
  k.rod(p(-0.043), p(0.231), 0.046, skin, Fx.paint, 14, 0.054);
  k.oval(...p(0.026), 0.099, 0.096, 0.102, skin, Fx.paint, 14, 8);
  k.rod(p(0.188), p(0.289), 0.062, ink, Fx.paint, 14, 0.073);
  k.rod(p(0.211), p(0.226), 0.067, 0x496290, Fx.paint, 14);
  k.rod(p(0.264), p(1), 0.081, 0xff521f, Fx.paint, 14, 0.112);
  k.rod(p(0.34), p(0.391), 0.087, pearl, Fx.paint, 14, 0.089);
}

export function teaMoment(t: number) {
  const lift = smooth(teaService.take, 7.814, t) - smooth(9.276, teaService.set, t);
  const sip = smooth(teaService.drink, 8.631, t) - smooth(8.997, 9.734, t);
  const serve = smooth(teaService.pour, 1.794, t) - smooth(4.349, teaService.stop, t);
  const fill = smooth(1.63, 4.674, t) * (1 - 0.893 * smooth(7.644, 9.188, t));
  return { lift, sip, serve, fill };
}

export function yumCha(g: Grounds, steam: Vapour) {
  const k = new Kit(),
    view = g.s.view,
    root = new T.Group();
  root.name = "Jasmine tea";
  root.position.set(teaCourt.x, 0, teaCourt.z);
  root.rotation.y = PI / 2;
  view.scene.add(root);
  stand(k);
  view.mesh(k, root);
  teapot(k);
  const pot = view.mesh(k, root);
  pot.position.set(x, y, z);
  vessel(k);
  const cup = view.mesh(k, root);
  k.post(0, -0.006, 0, 1, 0.006, tea, Fx.lacquer, 24);
  const drink = view.mesh(k, cup);
  grip(k);
  const hand = view.mesh(k, cup);
  const strands = Array.from({ length: 10 }, () => {
    k.post(0, 0, 0, 0.008, 1, 0xe88925, Fx.lacquer, 7);
    return view.mesh(k, root);
  });
  const axis = new T.Vector3(0, 1, 0),
    ray = new T.Vector3(),
    end = new T.Vector3();
  steam.add(teaCourt.x + z, y + 0.177, teaCourt.z - x, 0.131, 12);
  steam.add(teaCourt.x + z, cy + 0.131, teaCourt.z - cx, 0.119, 7);
  return (t: number, atTable: boolean) => {
    root.visible = root.position.distanceToSquared(view.camera.position) < 63 ** 2;
    if (!root.visible) return;
    const u = atTable ? t % teaService.cycle : 0;
    const { serve, lift, sip, fill } = teaMoment(u);
    const angle = -0.627 * (smooth(0.521, 1.842, u) - smooth(4.422, 5.497, u));
    pot.rotation.z = angle;
    const level = atTable ? fill : 0.766;
    const fillHeight = 0.027 + 0.081 * level;
    const taper = (r * 0.36) / 0.106,
      radius = r * 0.641 + (fillHeight - 0.018) * taper;
    const tilt = Math.min(0.344 * sip, (fillHeight - 0.026) / radius, (0.121 - fillHeight) / radius);
    const m = taper * Math.tan(tilt),
      cross = radius / (1 - m * m);
    const offset = m * cross;
    drink.scale.set(Math.sqrt(radius * cross), 1, cross / cos(tilt));
    drink.position.set(0, fillHeight + offset * Math.tan(tilt), offset);
    cup.position.set(cx - 0.053 * lift, cy + 0.341 * lift + 0.019 * sip, z + 0.462 * lift + 0.037 * sip);
    cup.rotation.x = 0.344 * sip;
    drink.rotation.x = -tilt;
    const approach = smooth(5.332, 6.313, u) - smooth(10.851, 11.77, u);
    hand.visible = approach > 0.001;
    hand.position.set(0.62 * (1 - approach), -0.067 * (1 - approach), 0.862 * (1 - approach));
    const start = x + tipX * cos(angle) - tipY * sin(angle);
    const height = y + tipX * sin(angle) + tipY * cos(angle);
    const reach = height - cy - drink.position.y;
    const point = (p: T.Vector3, f: number) => {
      const a = f * serve;
      return p.set(
        start + (cx - start) * a,
        height - (0.28 * a + 0.72 * a * a) * reach,
        z + 0.0022 * sin(t * 19 - f * 4),
      );
    };
    for (let j = 0; j < strands.length; j++) {
      const m = strands[j];
      m.visible = serve > 0.021;
      if (!m.visible) continue;
      point(m.position, j / strands.length);
      point(end, (j + 1) / strands.length);
      ray.subVectors(end, m.position);
      const width = 0.874 + 0.119 * sin(15 * t - j * 0.384);
      m.scale.set(width, ray.length() * 1.04, width);
      m.quaternion.setFromUnitVectors(axis, ray.normalize());
    }
  };
}
