import { clockFace, timepiece } from "./carillon";
import { exhibition } from "./exhibition";
import { Grounds } from "./grounds";
import { Fx, type Kit, type V } from "./kit";
import { civicHalls, TAU } from "./map";
import { cream, vending, type Scenery } from "./scenery";

const stone = 0xf6dfb9,
  shadow = 0xbfa888,
  brass = 0xe8ad52,
  metal = 0x34434b,
  copper = 0x297267,
  warm = 0xffcf72;
const style = [
  { wall: 0xead1ac, surface: Fx.limestone, base: 0x987459, crown: 0x185d5c, spandrel: 0x2a615f, glass: 7 },
  { wall: 0xaf4c35, surface: Fx.brick, base: 0x783a32, crown: 0x323956, spandrel: 0x612433, glass: 4 },
];
type Style = (typeof style)[number];

function clock(k: Kit, id: number, top: number) {
  const { wall, surface, crown, spandrel, glass } = style[id];
  const len = top - 16;
  k.box(0, 16 + len * 0.5, 0, 12.34, len, 12.34, wall, surface);
  for (const [y, w, h, tint] of [
    [16.28, 13.86, 1.13, stone],
    [17.21, 13.11, 0.72, crown],
    [top - 10.35, 13.57, 0.723, stone],
    [top - 9.982, 13.44, 0.141, brass],
    [top - 0.576, 13.392, 0.913, stone],
    [top - 0.089, 14.25, 0.261, brass],
    [top + 0.439, 14.48, 0.78, crown],
  ])
    k.box(0, y, 0, w, h, w, tint);
  for (let i = 0; i < 4; i++)
    k.local(0, 0, 0, (i * TAU) / 4, () => {
      const h = top - 28.51;
      for (const side of [-1, 1]) {
        const x = side * 5.162;
        k.box(x, 16 + len * 0.5, 6.205, 1.123, len, 0.821, stone, Fx.limestone);
        k.box(x, 16 + len * 0.5, 6.65, 0.36, len, 0.185, spandrel, Fx.panel);
        k.box(x, top - 5.381, 6.765, 0.163, 6.824, 0.101, warm, Fx.lamp);
        k.box(x, top + 1.28, 5.162, 1.413, 1.716, 1.413, stone);
        k.post(x, top + 2.138, 5.162, 0.677, 1.382, brass, Fx.chrome, 8, 0.09);
      }
      k.front(0, 17.7 + h * 0.5, 6.201, 8.757, h, wall, Fx.window + glass, 3, id ? 3 : 5);
      for (let j = -1; j <= 1; j += 2) k.box(j * 1.479, 17.7 + h * 0.5, 6.357, 0.328, h + 0.36, 0.513, stone);
      k.box(0, top - 5.344, 6.285, 8.374, 8.593, 0.37, spandrel, Fx.panel);
      k.rod([0, top - 5.33, 6.47], [0, top - 5.33, 6.662], 4.073, stone, Fx.limestone, 40);
      k.local(0, top - 5.33, 6.679, 0, () => clockFace(k, 3.369));
      for (const side of [-1, 1])
        for (const row of [-1, 1]) {
          k.box(side * 3.378, top - 5.3 + row * 3.478, 6.585, 0.684, 0.684, 0.219, brass, Fx.chrome, 0, 0, Math.PI / 4);
        }
    });
  k.local(0, top, 0, Math.PI / 4, () => {
    if (id) {
      k.post(0, 0.78, 0, 9.246, 5.671, crown, Fx.roof, 4, 4.683);
      k.post(0, 6.365, 0, 4.797, 0.379, brass, Fx.chrome, 4, 4.684);
      k.post(0, 6.74, 0, 4.198, 3.956, stone, Fx.limestone, 4);
      k.post(0, 10.6, 0, 4.994, 6.182, crown, Fx.roof, 4, 0.351);
    } else {
      for (let j = 0; j < 4; j++) {
        const w = 11.018 - 1.559 * j;
        k.box(0, 1.504 + j * 1.644, 0, w, 1.751, w, copper, Fx.panel, 0, Math.PI / 4);
        k.box(0, 2.34 + j * 1.644, 0, w + 0.169, 0.131, w + 0.169, brass, Fx.chrome, 0, Math.PI / 4);
      }
      k.post(0, 7.32, 0, 4.111, 3.524, stone, Fx.limestone, 4);
      k.post(0, 10.782, 0, 4.552, 2.733, crown, Fx.chrome, 4, 1.101);
    }
  });
  k.box(0, top + 10.668, 0, 6.732, 0.283, 6.752, brass, Fx.chrome);
  for (let i = 0; i < 4; i++)
    k.local(0, top, 0, (TAU * i) / 4, () => {
      k.front(0, 8.964, 3.002, 4.894, 2.944, metal);
      for (let a = -2; a <= 2; a++) k.front(a * 0.921, 8.966, 3.052, 0.609, 2.622, warm, Fx.lamp);
    });
  const spire = top + (id ? 16.68 : 13.46);
  k.post(0, spire, 0, 0.312, 4.371, brass, Fx.chrome, 10, 0.098);
  k.oval(0, spire + 0.184, 0, 1.416, 1.451, 1.417, brass, Fx.chrome, 12, 6);
  k.oval(0, spire + 4.532, 0, 0.418, 0.479, 0.426, 0xff5133, Fx.neon);
}

function pillar(k: Kit, x: number, z: number, h: number, r: number) {
  k.post(x, 0.414, z, r, h - 0.962, stone, Fx.limestone, 12, r * 0.819);
  k.box(x, 0.316, z, r * 2.761, 0.62, r * 2.761, shadow, Fx.stone);
  k.post(x, 0.562, z, r * 1.227, 0.178, stone, Fx.marble, 12);
  k.post(x, h - 0.711, z, r * 0.851, 0.481, stone, Fx.limestone, 12, r * 1.318);
  k.post(x, h - 0.942, z, r * 0.946, 0.177, brass, Fx.chrome, 12);
  k.box(x, h - 0.214, z, r * 2.821, 0.432, r * 2.821, stone, Fx.limestone);
}

function arch(k: Kit, x: number, y: number, z: number, r: number, rise: number, tint: number) {
  const point = (n: number, w: number): V => [
    x + (r + w) * Math.cos((Math.PI * n) / 16),
    y + (rise + w) * Math.sin((Math.PI * n) / 16),
    z,
  ];
  for (let i = 0; i < 16; i++) {
    k.quad(point(i, 0.239), point(i + 1, 0.239), point(i + 1, 0), point(i, 0), tint, Fx.limestone);
    k.rod(point(i, 0.009), point(i + 1, 0.009), 0.043, brass, Fx.chrome, 5, 0.043, false);
  }
  k.box(x, y + rise + 0.138, z, 0.426, 0.483, 0.142, stone);
}

function upper(k: Kit, id: number) {
  const { wall, surface, crown, glass } = style[id];
  k.box(0, 12.4, 0, 66.8, 9.2, 27.6, wall, surface);
  for (const [y, dx, h, tint] of [
    [7.788, 0.587, 0.422, stone],
    [8.053, 0.239, 0.142, shadow],
    [15.913, 0.234, 0.239, shadow],
    [16.42, 0.412, 0.769, stone],
    [16.89, 0.81, 0.241, crown],
    [17.129, 0.886, 0.252, stone],
  ])
    k.box(0, y, 0, 66.8 + dx * 2, h, 27.6 + dx * 2, tint, Fx.limestone);
  k.flat(0, 17.261, 0, 67, 27.866, crown, Fx.roof);
  for (const a of [0, Math.PI])
    k.local(0, 0, 0, a, () => {
      k.front(0, 11.96, 13.837, 65.311, 7.11, wall, Fx.window + glass, 16, 2);
      k.box(0, 12.014, 13.915, 65.761, 0.412, 0.297, shadow);
      for (let i = -8; i <= 8; i += 2) {
        const x = i * 4.075;
        k.box(x, 11.899, 13.944, 0.612, 7.87, 0.49, stone, Fx.limestone);
        k.box(x, 15.734, 13.97, 0.813, 0.42, 0.56, cream);
      }
      if (id) {
        k.box(0, 17.698, 9.944, 66.917, 0.43, 8.294, crown, Fx.roof, 0.22);
        k.box(0, 18.486, 3.522, 66.764, 0.26, 5.012, crown, Fx.roof, 0.145);
      } else {
        for (const y of [17.52, 17.87]) k.box(0, y, 13.642, 66.984, 0.167, 0.431, stone);
        for (let j = -4; j <= 4; j++) k.box(j * 8.2, 17.68, 13.642, 0.368, 1.111, 0.403, stone, Fx.limestone);
      }
      k.local(0, 0, 0, Math.PI / 2, () => {
        k.front(0, 11.998, 33.437, 26.981, 7.12, wall, Fx.window + glass, 6, 2);
        for (const x of [-13.201, -4.47, 4.47, 13.201])
          k.box(x, 11.825, 33.492, 0.623, 7.8, 0.521, stone, Fx.limestone);
      });
    });
}

function wings(k: Kit, p: Style) {
  for (const side of [-1, 1]) {
    const x = side * 21.2;
    k.box(x, 3.756, 9.2, 24.4, 7.842, 9.2, p.wall, p.surface);
    k.box(x, 0.478, 9.2, 24.567, 0.97, 9.378, p.base, Fx.stone);
    k.box(x, 1.078, 9.2, 24.668, 0.21, 9.456, stone, Fx.limestone);
    for (let i = -2; i <= 2; i++) {
      const u = x + i * 4.316;
      k.front(u, 3.743, 13.833, 3.332, 5.287, p.wall, Fx.window + p.glass, 1, 1);
      k.box(u, 1.32, 13.924, 3.761, 0.369, 0.338, stone);
      k.box(u, 4.827, 13.928, 3.486, 0.151, 0.244, p.spandrel);
      k.box(u, 3.123, 13.907, 0.095, 3.356, 0.169, p.spandrel);
      arch(k, u, 5.631, 13.996, 1.587, 0.952, stone);
      for (const d of [-1, 1]) k.box(u + d * 1.72, 3.526, 13.929, 0.237, 4.193, 0.173, stone, Fx.limestone);
    }
    for (const dx of [-11.587, 11.587]) {
      k.box(x + dx, 4.184, 13.992, 0.95, 6.898, 0.583, stone, Fx.limestone);
      k.box(x + dx, 0.684, 13.992, 1.223, 1.37, 0.728, shadow, Fx.limestone);
    }
    k.local(side * 33.4, 0, 9.2, (side * Math.PI) / 2, () => {
      k.front(0, 3.993, 0.047, 7.897, 5.639, p.wall, Fx.window + p.glass, 2, 1);
      for (const a of [-4.214, 0, 4.214]) k.box(a, 4.241, 0.114, 0.436, 6.874, 0.417, stone);
    });
  }
}
function portico(k: Kit, id: number) {
  const { crown, spandrel } = style[id];
  k.box(0, 7.628, 16.44, 26.817, 0.726, 6.381, stone, Fx.limestone);
  k.box(0, 8.963, 18.738, 25.971, 2.17, 1.272, spandrel, Fx.panel);
  k.box(0, 8.121, 16.144, 26.332, 0.26, 6.196, crown);
  k.box(0, 10.149, 16.736, 26.683, 0.36, 5.986, stone);
  k.box(0, 10.436, 16.923, 27.111, 0.233, 6.184, crown);
  for (const y of [8.046, 9.921]) k.box(0, y, 19.419, 25.963, 0.138, 0.202, brass, Fx.chrome);
  k.front(0, 8.964, 19.433, 10.119, 1.791, 0xffffff, Fx.directory + (id ? 11 : 10));
  for (const sign of [-1, 1]) {
    for (let j = 0; j < 3; j++) pillar(k, sign * (5.161 + j * 3.515), 18.113, 7.309, 0.537);
    for (let j = 0; j < 8; j++) k.box(sign * (6.267 + j * 0.806), 9, 19.412, 0.199, 0.988, 0.167, brass);
    k.box(sign * 2.316, 7.23, 16.417, 3.774, 0.134, 0.136, warm, Fx.lamp);
  }
  arch(k, 0, 5.511, 18.642, 4.699, 1.675, stone);
  if (id) {
    k.tri([-13.41, 10.554, 19.352], [13.41, 10.554, 19.352], [0, 14.592, 19.352], style[id].wall, Fx.brick);
    k.tri([13.41, 10.554, 19.347], [-13.41, 10.554, 19.347], [0, 14.592, 19.347], style[id].wall, Fx.brick);
    for (const d of [-1, 1])
      k.box(d * 6.777, 12.552, 16.689, 14.496, 0.377, 6.131, stone, Fx.limestone, 0, 0, -d * 0.29);
    k.rod([0, 12.194, 19.327], [0, 12.194, 19.591], 1.243, stone, Fx.marble, 28);
    k.rod([0, 12.194, 19.585], [0, 12.194, 19.681], 1.043, spandrel, Fx.panel, 28);
    for (const d of [-1, 1]) k.box(d * 0.29, 12.192, 19.706, 0.533, 0.857, 0.057, brass, Fx.chrome, 0, 0, d * 0.154);
  } else {
    for (const d of [-1, 1]) {
      k.box(d * 10.293, 10.684, 16.585, 5.488, 0.534, 5.711, stone);
      k.box(d * 7.814, 11.184, 16.585, 1.283, 1.132, 5.616, stone);
      for (let i = 0; i < 4; i++)
        k.box(d * (1.58 + 1.16 * i), 11.462 - 0.104 * i, 19.099, 0.551, 2.138 - i * 0.301, 0.391, brass, Fx.chrome);
    }
    k.rod([0, 11.672, 19.188], [0, 11.672, 19.632], 2.081, stone, Fx.limestone, 28);
    k.rod([0, 11.672, 19.626], [0, 11.672, 19.735], 1.678, copper, Fx.panel, 28);
    k.box(0, 11.687, 19.729, 1.979, 1.979, 0.071, brass, Fx.chrome, 0, 0, Math.PI / 4);
    k.rod([0, 11.654, 19.744], [0, 11.654, 19.843], 0.767, warm, Fx.lamp, 24);
  }
}

function hall(s: Scenery, id: number) {
  const { x, z } = civicHalls[id],
    g = new Grounds(s, x, z);
  const top = id ? 39 : 47;
  g.draw((k) => {
    upper(k, id);
    clock(k, id, top);
    for (const a of [0, Math.PI])
      k.local(0, 0, 0, a, () => {
        wings(k, style[id]);
        portico(k, id);
        k.local(0, 0, 0, Math.PI / 2, () => {
          arch(k, 0, 5.143, 33.84, 4.197, 2.448, stone);
          for (const d of [-1, 1]) pillar(k, d * 4.54, 33.534, 7.76, 0.448);
        });
      });
  });
  for (const d of [-1, 1]) {
    for (const side of [-1, 1]) {
      g.structure(d * 21.2, side * 9.2, 24.4, 9.2, 17);
      g.solid(d * 33.534, side * 4.54, 1.13, 1.13, 7.83);
      for (let j = 0; j < 3; j++) g.solid(d * (5.161 + j * 3.515), side * 18.113, 1.431, 1.431, 7.4);
      g.planter(d * 23.5, side * 20, 15.116, 2.568, shadow, true);
      g.seat(d * 23.5, side * 21.929, side > 0 ? 0 : Math.PI);
    }
    g.lamp(0, d * 17, 12.682, warm, 0.78);
    g.lamp(d * 31, 0, 8.834, warm, 0.56);
  }
  if (!id) {
    vending(s.kit, 210, 0, -543, Math.PI / 2);
    s.city.solid(210, -543, 1, 1.8, 2.3);
  }
  g.finish(893);
  exhibition(g, id);
  return timepiece(s, top - 5.33, 3.369, 6.679, { x, z });
}
export function townClocks(s: Scenery) {
  const clocks = civicHalls.map((_, i) => hall(s, i));
  return (hour: number) => {
    for (const update of clocks) update(hour);
  };
}
