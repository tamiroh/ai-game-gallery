import * as T from "three";
import { Fx, Kit, tone, type V } from "./kit";
import { TAU, clamp } from "./map";
import type { Grounds } from "./grounds";

const { sin, cos } = Math;
const coal = 0x321f2c,
  ink = 0x171328,
  belly = 0xffdda5,
  milk = 0xfff6d8;
const chestnut = [0xbd5824, 0x78342b, 0xe88534];
const hazel = [0x976043, 0x523438, 0xd28849];
const amber = [0xe8883a, 0x8a3f2b, 0xf2ac63];
function tail(k: Kit, [fur, dark, tip]: number[]) {
  const path = new T.CatmullRomCurve3([
    new T.Vector3(0, 0, 0),
    new T.Vector3(0, 0.068, -0.19),
    new T.Vector3(-0.057, 0.231, -0.36),
    new T.Vector3(-0.143, 0.521, -0.348),
    new T.Vector3(-0.214, 0.61, -0.217),
    new T.Vector3(-0.186, 0.637, -0.091),
  ]);
  const ring = path.computeFrenetFrames(26, false);
  const shape = (t: number, a: number): V => {
    const j = Math.round(t * 26);
    const r = (0.035 + 0.097 * sin(Math.PI * t) + 0.041 * sin(Math.PI * t * t)) * (1 - 0.061 * sin(13 * a));
    return path
      .getPointAt(t)
      .addScaledVector(ring.normals[j], r * cos(a))
      .addScaledVector(ring.binormals[j], r * sin(a) * 0.858)
      .toArray();
  };
  const paint = (f: number, t: number) => {
    const a = cos(f * TAU * 2 - 0.456 * t);
    return t > 0.82 + 0.029 * a ? belly : a < -0.471 ? dark : a < 0.364 ? fur : tip;
  };
  k.sheet(18, 26, (f, t) => shape(t, TAU * f), paint, Fx.paint, 1);
  k.oval(...path.getPointAt(1).toArray(), 0.083, 0.067, 0.089, belly, Fx.paint, 8, 5);
  for (let j = 0; j < 39; j++) {
    const a = j * 2.411,
      t = 0.171 + 0.681 * ((j * 13.581) % 1);
    k.rod(shape(t, a), shape(t + 0.123, a), 0.028, paint(a / TAU, t), Fx.paint, 5, 0.002, false);
  }
}
function face(k: Kit, [fur, dark, tip]: number[]) {
  k.oval(0, 0, 0, 0.337, 0.311, 0.308, fur, Fx.paint, 17, 11, -0.114);
  k.oval(0, -0.043, 0.039, 0.342, 0.228, 0.318, tip, Fx.paint, 16, 11);
  k.oval(0, -0.077, 0.023, 0.327, 0.149, 0.311, belly, Fx.paint, 13, 8);
  for (const d of [-1, 1]) {
    k.oval(d * 0.114, 0.149, -0.045, 0.109, 0.213, 0.089, dark, Fx.paint, 11, 7, -0.416, 0.381 * d, -d * 0.218);
    k.oval(d * 0.118, 0.151, -0.019, 0.081, 0.171, 0.065, 0xe6a473, Fx.paint, 10, 6, -0.44, 0.288 * d, -d * 0.218);
    for (let i = -1; i <= 1; i++)
      k.rod(
        [0.127 * d, 0.18, -0.081],
        [d * (0.129 + i * 0.035), 0.281 - 0.017 * i * i, -0.089 + i * 0.012],
        0.024,
        dark,
        Fx.paint,
        6,
        0.002,
      );
    k.oval(d * 0.094, 0.025, 0.13, 0.11, 0.134, 0.067, belly, Fx.paint, 12, 7, 0, 0.54 * d, 0.042);
    k.oval(d * 0.097, 0.022, 0.137, 0.096, 0.117, 0.065, coal, Fx.paint, 12, 7, 0, 0.54 * d, 0.042);
    k.oval(d * 0.102, 0.028, 0.144, 0.081, 0.096, 0.061, ink, Fx.lacquer, 12, 7, 0, 0.532 * d, 0.04);
    k.oval(d * 0.102, 0.053, 0.173, 0.027, 0.031, 0.019, milk, Fx.porcelain, 8, 5);
    k.oval(d * 0.134, -0.036, 0.126, 0.059, 0.028, 0.021, 0xf3a37d, Fx.paint, 8, 6, 0, 0.891 * d);
    k.oval(d * 0.032, -0.047, 0.173, 0.091, 0.077, 0.083, belly, Fx.paint, 10, 7);
    k.box(d * 0.014, -0.096, 0.173, 0.026, 0.041, 0.023, milk, Fx.porcelain, 0.084);
    for (let j = -1; j <= 1; j++) {
      k.rod(
        [d * 0.041, -0.052, 0.19],
        [d * (0.213 - 0.027 * j * j), -0.043 + j * 0.036, 0.204 + j * 0.025],
        0.0034,
        coal,
        Fx.paint,
        4,
        0.0017,
        false,
      );
    }
  }
  k.oval(0, -0.021, 0.202, 0.061, 0.043, 0.046, coal, Fx.lacquer, 9, 6, -0.213);
}
export function acorn(k: Kit) {
  k.oval(0, 0, 0, 0.114, 0.157, 0.119, 0xcf7934, Fx.paint, 11, 7);
  k.oval(0, 0.042, 0, 0.14, 0.082, 0.14, 0x754239, Fx.wicker, 11, 5);
  k.rod([0, 0.066, 0], [0.013, 0.104, 0.009], 0.011, 0x632a1b, Fx.bark, 6, 0.008);
  k.oval(0.048, 0.092, 0.013, 0.087, 0.023, 0.048, 0x729535, Fx.leaf, 6, 5, 0.202, 0, 0.161);
}

export function squirrel(g: Grounds, style: number) {
  const root = new T.Group(),
    k = new Kit(),
    v = g.s.view;
  root.name = "Squirrel";
  v.scene.add(root);
  const coat = [chestnut, hazel, amber][style % 3];
  const [fur, dark, tip] = coat;
  for (const d of [-1, 1]) {
    k.oval(d * 0.107, 0.139, -0.026, 0.153, 0.224, 0.251, fur, Fx.paint, 12, 8, -0.691);
    k.oval(d * 0.108, 0.043, 0.054, 0.112, 0.073, 0.218, dark, Fx.paint, 10, 7);
    for (let j = -1; j <= 1; j++) {
      k.oval(d * (0.11 + j * 0.031), 0.033, 0.135 - j * j * 0.009, 0.039, 0.043, 0.083, tip, Fx.paint, 8, 4);
    }
  }
  const feet = v.mesh(k, root);
  k.oval(0, 0.091, -0.027, 0.317, 0.406, 0.317, fur, Fx.paint, 17, 12, 0.327);
  k.oval(0, 0.097, 0.034, 0.277, 0.364, 0.254, belly, Fx.paint, 15, 11, 0.231);
  for (const d of [-1, 1]) {
    const h: V = [0.081 * d, 0.137, 0.181];
    k.rod([0.091 * d, 0.207, 0.028], [0.129 * d, 0.102, 0.113], 0.054, fur, Fx.paint, 8, 0.042);
    k.rod([0.128 * d, 0.102, 0.108], h, 0.042, tone(fur, 0.931), Fx.paint, 8, 0.034);
    k.oval(...h, 0.082, 0.091, 0.109, dark, Fx.paint, 8, 6, 0, -d * 0.111);
    for (let j = -1; j <= 1; j++)
      k.oval(
        0.067 * d,
        0.138 + j * 0.017,
        0.212 - 0.006 * j * j,
        0.056,
        0.021,
        0.068,
        tip,
        Fx.paint,
        7,
        4,
        0,
        0.612 * d,
      );
  }
  k.local(0, 0.148, 0.213, 0, () => acorn(k));
  const body = v.mesh(k, root);
  body.position.y = 0.167;
  face(k, coat);
  const head = v.mesh(k, body);
  head.position.set(0, 0.317, 0.089);
  tail(k, coat);
  const plume = v.mesh(k, root);
  plume.position.set(0, 0.149, -0.109);
  function pose(time: number, yaw: number, alert: number, run: number, phase: number) {
    const chew = 0.5 + 0.5 * cos(24 * time);
    const talk = (1 - alert) * (1 - run);
    const sway = sin(time * 3.273);
    const beat = sin(phase * TAU);
    feet.rotation.x = run * beat * 0.24;
    body.rotation.x = 0.091 + 0.538 * run + 0.049 * sway + 0.126 * chew * talk - 0.177 * alert;
    body.position.y = 0.167 + 0.007 * sin(time * 5) + 0.012 * alert;
    head.rotation.set(0.212 + 0.113 * talk * chew - 0.54 * alert - 0.44 * run, clamp(yaw, -1.16, 1.16), 0.089 * sway);
    plume.rotation.set(
      -0.032 - 0.373 * run - 0.139 * alert + 0.071 * sin(5 * time) + 0.047 * beat,
      0.341 * sin(1.773 * time),
      0.153 * sin(5.321 * time),
    );
  }
  return { root, pose };
}
