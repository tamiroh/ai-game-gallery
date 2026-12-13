import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import { clamp, smooth, TAU } from "./map";
import { bench, cream, iron, railColor, vending, type Scenery } from "./scenery";
import { person } from "./life";

const shell = 0xf4f5ee,
  ink = 0x22304e,
  ocean = 0x267394,
  orange = 0xff6236,
  steel = 0x6f8396;
const runway = 935;
export type Flight = { x: number; y: number; z: number; power: number; speed: number };

function airplane(k: Kit, color: number) {
  const y = 3.636;
  const loft = [
    [-17.43, 0.237, -0.384],
    [-16.472, 1.063, -0.139],
    [-14.761, 1.594, -0.067],
    [-12, 1.876, 0],
    [9, 1.876, 0],
    [12.916, 1.374, 0.426],
    [15.743, 0.763, 0.86],
    [18.77, 0.223, 1.225],
  ];
  for (let j = 1; j < loft.length; j++) {
    const [z, r, h] = loft[j - 1],
      [z1, r1, h1] = loft[j];
    const segments = 24;
    const point = (i: number, z: number, r: number, h: number): V => [
      Math.sin((i * TAU) / segments) * r,
      y + h + Math.cos((i * TAU) / segments) * r,
      z,
    ];
    for (let i = 0; i < segments; i++) {
      const shade = i >= 7 && i <= 16 ? color : i === 6 || i === 17 ? orange : shell;
      k.quad(point(i, z, r, h), point(i, z1, r1, h1), point(i + 1, z1, r1, h1), point(i + 1, z, r, h), shade, Fx.white);
    }
  }
  k.oval(0, y - 0.384, -17.413, 0.473, 0.46, 0.389, shell);
  k.oval(0, y + 0.437, -15.51, 2.769, 1.136, 1.278, ink, Fx.glass, 12, 7, 0.436, 0, 0, 0.68);
  k.box(0, y + 0.833, -16.019, 0.083, 0.616, 0.091, shell, Fx.paint, -0.375);
  for (const side of [-1, 1]) {
    k.local(side * 1.855, y, 0, (side * Math.PI) / 2, () => {
      for (let j = 0; j < 24; j++) {
        const x = -10.389 + j * 0.813;
        k.oval(x, 0.378, 0.017, 0.371, 0.536, 0.123, 0x355572, Fx.glass, 6, 4, 0, 0, 0, 0.74);
      }
      for (const x of [-11.314, 10.401]) {
        k.box(x, -0.099, 0.028, 0.732, 1.757, 0.071, steel);
        k.box(x, -0.082, 0.069, 0.656, 1.617, 0.046, shell);
        k.oval(x, 0.289, 0.103, 0.238, 0.258, 0.036, ink);
      }
      k.front(side * 6.628, 1.035, -0.246, 6.417, 0.769, 0xffffff, Fx.directory + 12);
    });
    const wing = (
      inner: number,
      outer: number,
      root: number,
      tip: number,
      start: number,
      sweep: number,
      w: number,
      end: number,
    ) => {
      const a: V = [inner * side, root, start],
        b: V = [inner * side, root, start + w];
      const c: V = [outer * side, tip, start + sweep + end],
        d: V = [outer * side, tip, start + sweep];
      const p: V = [a[0], a[1] - 0.486, a[2]],
        q: V = [b[0], b[1] - 0.136, b[2]],
        r: V = [c[0], c[1] - 0.087, c[2]],
        s: V = [d[0], d[1] - 0.19, d[2]];
      const panel = (a: V, b: V, c: V, d: V, tint: number) =>
        side > 0 ? k.quad(a, b, c, d, tint) : k.quad(d, c, b, a, tint);
      panel(a, b, c, d, shell);
      panel(p, s, r, q, 0xaeb9c3);
      panel(a, d, s, p, steel);
      panel(b, q, r, c, steel);
      panel(d, c, r, s, color);
    };
    wing(1.243, 17.57, 2.483, 3.976, -4.033, 11.022, 7.389, 1.891);
    wing(0.431, 7.252, 4.25, 4.676, 12.134, 4.271, 4.861, 1.24);
    k.box(17.819 * side, 4.646, 8.267, 0.076, 1.718, 1.431, color, Fx.white, 0.273, 0, -side * 0.36);
    k.oval(side * 18.123, 5.416, 8.467, 0.234, 0.213, 0.334, side < 0 ? 0xff3e39 : 0x45ffd4, Fx.neon, 6, 4);
    const x = side * 5.413;
    k.box(x, 2.696, -1.014, 0.435, 1.751, 2.53, steel, Fx.paint, 0.331);
    k.rod([x, 1.866, -4.682], [x, 1.866, -0.464], 1.21, color, Fx.white, 18, 0.916);
    k.rod([x, 1.866, -4.717], [x, 1.866, -4.441], 1.23, railColor, Fx.chrome, 18);
    k.rod([x, 1.866, -4.745], [x, 1.866, -4.725], 1.047, 0x152334, Fx.paint, 18);
    k.oval(x, 1.866, -4.85, 0.719, 0.719, 0.761, steel, Fx.chrome, 10, 6);
    for (let j = 0; j < 13; j++) {
      const p = (j * TAU) / 13;
      k.rod([x, 1.866, -4.774], [x + 0.96 * Math.sin(p), 1.866 + 0.96 * Math.cos(p), -4.774], 0.03, iron, Fx.paint, 4);
    }
    k.rod([x, 1.866, -1.003], [x, 1.866, 0.686], 0.883, iron, Fx.chrome, 12, 0.464);
    k.oval(side * 2.471, 2.253, -3.396, 0.324, 0.283, 0.325, 0xffe4bd, Fx.neon);
    const fin = [
      [side * 0.165, 4.536, 10.735],
      [side * 0.185, 4.381, 17.67],
      [side * 0.133, 11.087, 18.14],
      [side * 0.146, 11.081, 16.086],
    ] as V[];
    k.quad(fin[0], fin[1], fin[2], fin[3], color);
    k.quad(fin[3], fin[2], fin[1], fin[0], color);
    k.rod([side * 0.164, 5.232, 12.444], [side * 0.149, 10.497, 17.282], 0.317, orange, Fx.paint, 6, 0.206);
  }
  k.box(0, 8.329, 18.067, 0.267, 5.387, 0.114, color, Fx.white, 0.027);
  k.post(0, 5.519, 0, 0.144, 0.207, orange, Fx.neon);
}
function landingGear(k: Kit) {
  for (const x of [0, -3.344, 3.344]) {
    const z = x === 0 ? -10.794 : 2.023;
    k.post(x, 0.499, z, 0.115, 2.118, steel);
    for (const side of [-1, 1])
      k.rod([x + side * 0.057, 0.563, z], [x + side * 0.431, 0.563, z], 0.554, 0x23202b, Fx.rubber, 12);
  }
}
function flightLoop(s: Scenery) {
  const root = new T.Group(),
    k = new Kit();
  airplane(k, 0x1a5ea3);
  s.view.mesh(k, root);
  landingGear(k);
  const gear = s.view.mesh(k, root);
  s.view.scene.add(root);
  const path = new T.CatmullRomCurve3(
    [
      [935, 0.09, -425],
      [935, 4, -503],
      [935, 58, -738],
      [828, 124, -986],
      [531, 162, -1059],
      [269, 181, -862],
      [153, 195, -333],
      [113, 201, 156],
      [111, 194, 687],
      [319, 147, 979],
      [663, 149, 1034],
      [905, 129, 831],
      [935, 113, 603],
      [935, 84, 444],
      [935, 55, 265],
      [935, 23, 89],
      [935, 3, -34],
      [935, 0.09, -112],
    ].map(([x, y, z]) => new T.Vector3(x, y, z)),
  );
  const jet: Flight = { x: 0, y: 0, z: 0, power: 0, speed: 0 };
  s.airspace.aircraft = jet;
  const fly = path.getLength() / 63;
  const period = 16 + fly + 16 + 8 + 39 + 8;
  const update = (t: number) => {
    const u = (t + 14) % period;
    const after = u - 16 - fly;
    let yaw = 0,
      pitch = 0,
      roll = 0;
    let x = runway,
      z = -55,
      y = 0.09;
    let power = 0.32,
      speed = 0;
    if (u < 16) {
      const f = u / 16;
      z = -55 - 370 * f * f;
      power = 0.829 + 0.153 * f;
      speed = 46 * f;
      pitch = smooth(14, 16, u) * 0.049;
    } else if (after < 0) {
      const f = (u - 16) / fly;
      const p = path.getPointAt(f),
        dir = path.getTangentAt(f);
      x = p.x;
      y = p.y;
      z = p.z;
      yaw = Math.atan2(-dir.x, -dir.z);
      pitch = Math.asin(dir.y) + 0.032;
      const next = path.getTangentAt(clamp(f + 0.016));
      roll = clamp((dir.x * next.z - dir.z * next.x) * 1.36, -0.476, 0.476);
      power = 0.713 + 0.122 * Math.sin(3.78 * f);
      speed = 63;
    } else if (after < 16) {
      const f = after / 16;
      z = -112 - 451 * (2 * f - f * f);
      power = 0.641 - 0.324 * f;
      speed = 56 * (1 - f);
      pitch = (1 - smooth(0, 2, after)) * 0.025;
    } else if (after < 24) {
      yaw = (Math.PI * (after - 16)) / 8;
      x = 912 + 23 * Math.cos(yaw);
      z = -563 - 23 * Math.sin(yaw);
      speed = 9;
    } else if (after < 63) {
      const f = (after - 24) / 39;
      x = 889;
      z = mixTaxi(f);
      yaw = Math.PI;
      speed = 13;
    } else {
      yaw = Math.PI + (Math.PI * (after - 63)) / 8;
      x = 912 + 23 * Math.cos(yaw);
      z = -55 - 23 * Math.sin(yaw);
      speed = 9;
    }
    root.position.set(x, y, z);
    root.rotation.set(pitch, yaw, roll, "YXZ");
    gear.scale.y = 1 - smooth(9, 32, y);
    gear.position.y = (1 - gear.scale.y) * 2.98;
    gear.visible = y < 32;
    Object.assign(jet, { x, y, z, power, speed });
  };
  return { jet, update };
}
const mixTaxi = (t: number) => -563 + t * 508;

function airfield(s: Scenery) {
  const { kit: k, city } = s;
  const road = 0x484e5b;
  k.flat(918, 0.011, -342, 153, 636, 0x8aa158, Fx.grass);
  k.flat(runway, 0.032, -342, 37.4, 614, road, Fx.road);
  k.flat(887, 0.022, -323, 17.318, 573, 0x70747a, Fx.road);
  k.flat(868, 0.039, -315, 47, 381, 0xa4a09c, Fx.concrete);
  for (const z of [-566, -459, -177, -59]) k.flat(908, 0.027, z, 58.225, 19.61, 0x717881, Fx.road);
  for (let i = 0; i < 51; i++) {
    const z = -642 + i * 12;
    if (i % 2 === 0) k.flat(runway, 0.057, z, 0.573, 8, shell);
    for (const side of [-1, 1]) {
      k.post(runway + side * 18.63, 0.012, z, 0.168, 0.104, i % 4 ? 0xfffccc : 0x61c6ff, Fx.lamp, 6);
      if (i < 3 || i > 47) {
        for (let j = 0; j < 4; j++) k.flat(runway + side * (2.415 + j * 3.64), 0.056, z, 2.039, 11, cream);
      }
    }
  }
  for (const side of [-1, 1]) {
    k.flat(runway + side * 17.56, 0.049, -342, 0.355, 612, cream);
    k.flat(888 + side * 6.145, 0.066, -323, 0.153, 552, 0xfbbc33);
    k.flat(910, 0.022, -338 + side * 334, 71, 5.24, road);
  }
  for (let j = 0; j < 11; j++) {
    const z = -661 + j * 61;
    k.box(976, 6.222, z, 31.63, 12.44, 51.73, 0xbdc1c5, Fx.panel);
    k.box(976, 12.627, z, 33.81, 0.519, 53.265, ocean);
    k.local(960.117, 5.761, z, -Math.PI / 2, () => {
      k.front(0, 0, 0, 38, 10.655, 0x778695, Fx.panel);
      k.front(0, 4.161, 0.15, 13.53, 2.074, 0xffffff, Fx.directory + 12);
    });
    city.solid(976, z, 31.7, 51.77, 13);
    city.footprints.push({ x: 976, z, w: 31.7, d: 51.77 });
  }
  for (const side of [-1, 1]) {
    const x = 878 + (side === 1 ? 81 : 0);
    for (let i = 0; i <= 79; i++) {
      const z = -650 + i * 7.63;
      k.post(x, 0.007, z, 0.063, 1.78, steel, Fx.paint, 4);
    }
    k.box(x, 1.761, -349, 0.064, 0.069, 603, steel);
    k.box(x, 0.75, -349, 0.066, 0.065, 603, steel);
  }
  for (const z of [-651, -47]) k.box(918, 0.47, z, 82.012, 0.931, 0.791, railColor, Fx.concrete);
  city.solid(918, -349, 82, 604, 1.771);
  s.flush(872);
}
function control(s: Scenery) {
  const { kit: k, city } = s;
  const x = 854,
    z = -415;
  k.post(x, 0, z, 5.277, 39.97, shell, Fx.concrete, 12, 2.822);
  k.post(x, 25, z, 4.22, 9.2, ocean, Fx.panel, 12, 3.839);
  k.post(x, 38.681, z, 3.51, 3.762, steel, Fx.concrete, 12, 7.57);
  k.post(x, 42.441, z, 7.976, 0.577, shell, Fx.paint, 12);
  k.post(x, 43, z, 6.344, 5.2, 0x2d6781, Fx.glass, 12, 8.313);
  k.post(x, 48.1, z, 8.645, 0.666, ink, Fx.paint, 12);
  k.post(x, 48.716, z, 8.325, 0.234, 0x75edff, Fx.neon, 12);
  k.post(x, 48.918, z, 5.434, 0.983, shell, Fx.paint, 12);
  k.post(x, 49.789, z, 0.145, 6.12, iron);
  k.post(x, 55.824, z, 0.244, 0.669, 0xfd393d, Fx.neon);
  for (let j = 0; j < 12; j++) {
    const a = (j * TAU) / 12;
    k.rod(
      [x + 6.33 * Math.sin(a), 43, z + 6.33 * Math.cos(a)],
      [x + 8.361 * Math.sin(a), 48.18, z + 8.361 * Math.cos(a)],
      0.147,
      ink,
    );
  }
  city.solid(x, z, 10.43, 10.517, 51);
}
function terminal(s: Scenery) {
  const { kit: k, city } = s;
  const x = 845,
    z = -288;
  const columns = [-77, -65, -51, -39, -26, -12, 12, 26, 39, 51, 65, 77];
  k.local(x, 0, z, -Math.PI / 2, () => {
    k.flat(0, 0.063, 0, 159, 38.44, 0xaabac3, Fx.tile);
    k.box(0, 10.895, 0, 161.117, 1.272, 43.451, shell, Fx.concrete);
    k.box(0, 9.95, 0, 156.88, 0.889, 38.275, steel, Fx.panel);
    k.box(0, 11.517, 0, 161.439, 0.274, 43.769, ocean);
    for (const side of [-1, 1]) {
      k.box(side * 78.4, 5.042, 0, 1.87, 10.455, 38.371, shell, Fx.concrete);
      k.box(0, 7.861, 18.648 * side, 156.174, 4.451, 0.227, 0x367ba2, Fx.glass);
      for (const xx of columns) {
        k.post(xx, 0.065, side * 18.656, 0.319, 9.813, steel, Fx.paint, 7);
        k.rod([xx, 0.075, side * 18.689], [xx + 4.51, 9.841, side * 20.19], 0.156, shell, Fx.paint, 5);
      }
      for (const dir of [-1, 1]) {
        k.box(dir * 44.61, 2.845, side * 18.631, 63.82, 5.732, 0.174, 0x28628b, Fx.glass);
        k.box(dir * 44.61, 0.515, side * 18.631, 63.88, 1.12, 0.393, ink);
        k.box(dir * 44.61, 3.672, side * 18.631, 63.9, 0.123, 0.268, shell);
        for (let j = 0; j < 12; j++) {
          const u = dir * (14.39 + j * 5.433);
          k.box(u, 4.643, side * 18.638, 0.103, 9.255, 0.342, ink);
        }
        k.box(dir * 41.12, 2.831, side * 9.256, 42, 5.481, 4.132, ocean, Fx.panel);
        k.front(dir * 41.12, 3.096, side * 9.256 + 2.125, 40.006, 4.625, 0xffffff, Fx.shop + 4, 5, 1);
        k.local(dir * 41.12, 3.096, side * 9.256 - 2.125, Math.PI, () =>
          k.front(0, 0, 0, 39.88, 4.625, 0xffffff, Fx.shop + 1, 5),
        );
      }
    }
    for (let i = -8; i <= 8; i++) {
      const u = i * 9.481;
      k.box(u, 9.601, 0, 0.266, 0.299, 38.474, cream);
      for (const side of [-1, 1]) k.box(u, 9.382, side * 6.688, 0.136, 0.157, 12.98, 0xffecaa, Fx.lamp);
    }
    for (let j = -13; j <= 13; j++) {
      const u = j * 5.683;
      k.box(u, 10.834, 21.834, 0.217, 4.312, 0.219, ocean);
      k.box(u, 12.84, 6.068, 0.231, 0.47, 31.627, ink, Fx.paint, -0.076);
      if (j % 2 === 0) k.box(u, 12.481, 0.139, 4.87, 0.146, 18.23, 0x24708a, Fx.glass, -0.076);
    }
    k.box(0, 12.107, 22.131, 35.82, 6.214, 1.044, ink);
    k.front(0, 12.09, 22.689, 34.931, 5.883, 0xffffff, Fx.directory + 2);
    k.box(0, 6.414, 21.081, 46.119, 0.371, 6.219, ocean);
    for (const side of [-1, 1]) {
      k.front(side * 9.65, 5.244, 22.33, 16.239, 2.657, 0xffffff, Fx.directory + (side < 0 ? 15 : 1));
      k.post(side * 20.162, 0.021, 21.452, 0.236, 6.453, steel);
      k.local(0, 6.276, 17.86 * side, side > 0 ? Math.PI : 0, () => {
        k.box(0, 1.176, 0, 14.579, 2.812, 0.389, ink);
        k.front(0, 1.176, 0.209, 14.431, 2.573, 0xffffff, Fx.directory + (side > 0 ? 15 : 1));
      });
      for (const dir of [-1, 1]) {
        for (let j = 0; j < 4; j++) bench(k, dir * 10.197, 0.07, side * (5.73 + j * 2.776), (-dir * Math.PI) / 2);
      }
    }
  });
  for (const side of [-1, 1]) {
    city.solid(x, z + side * 78.4, 38.396, 1.961, 10.46);
    city.solid(x - 21.452, z + side * 20.162, 0.545, 0.541, 6.45);
    for (const dir of [-1, 1]) {
      city.solid(x + dir * 18.628, z + side * 44.61, 0.622, 64.248, 10.11);
      city.solid(x + dir * 9.256, z + side * 41.12, 4.154, 42, 5.58);
      city.solid(x + dir * 9.87, z + side * 10.197, 10.6, 0.817, 1.167);
    }
  }
  city.footprints.push({ x, z, w: 38.4, d: 158 });
  vending(k, 830, 0.09, z - 11.45, Math.PI / 2, true);
  for (let i = 0; i < 8; i++) {
    const pz = z + (i % 2 === 0 ? 1 : -1) * (5.805 + 1.181 * i),
      px = x + 10.713 * Math.sin(i * 4.511);
    k.local(px, 0.069, pz, i * 2.385, () => person(k, 7851 * i, "stand"));
  }
  s.flush(788);
}
export function airport(s: Scenery) {
  airfield(s);
  control(s);
  terminal(s);
  const k = s.kit;
  for (let i = 0; i < 3; i++) {
    const z = i === 0 ? -162 : i === 1 ? -117 : -489;
    k.local(854, 0, z, Math.PI / 2, () => {
      airplane(k, [orange, 0x43717e, 0x483d80][i]);
      landingGear(k);
    });
    s.city.solid(854, z, 37.14, 12.11, 6);
  }
  s.flush(680);
  return flightLoop(s);
}
